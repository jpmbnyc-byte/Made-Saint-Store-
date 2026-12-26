import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import postgres from "postgres";
import { storeMode, StoreUnavailableError } from "@/lib/record-store";

/**
 * Pictures already made, and the limits on making more. Every picture costs the house money, so a
 * place is claimed, and its cost set aside, before anything is sent to the image service.
 */
export type WornRow = { id: string; status: "working" | "ready" | "failed"; client: string; cost: number; at: number };
export type Claim = "claimed" | "working" | "ready" | "client-limit" | "house-limit";
export const PER_CLIENT = 3;
/** Set aside for each picture until its real cost is known. */
export const RESERVE_USD = 0.35;
export const STALE_MS = 6 * 60_000;
const DAY = 86_400_000;
export const dailyLimit = (env: Record<string, string | undefined> = process.env) => {
  const n = Number(env.WORN_DAILY_LIMIT_USD);
  return env.WORN_DAILY_LIMIT_USD !== undefined && env.WORN_DAILY_LIMIT_USD !== "" && Number.isFinite(n) && n >= 0 ? n : 10;
};
/** One decision for every kind of storage. `rows` are the last day's, plus the row for this picture. */
export function decide(rows: WornRow[], id: string, client: string, now: number, limitUsd: number): Claim {
  const own = rows.find(r => r.id === id);
  if (own?.status === "ready") return "ready";
  if (own?.status === "working" && now - own.at < STALE_MS) return "working";
  const today = rows.filter(r => now - r.at < DAY);
  if (today.reduce((n, r) => n + r.cost, 0) + RESERVE_USD > limitUsd + 1e-9) return "house-limit";
  if (today.filter(r => r.client === client && r.status !== "failed" && r.id !== id).length >= PER_CLIENT) return "client-limit";
  return "claimed";
}
export const leftFor = (rows: WornRow[], client: string, now: number) => Math.max(0, PER_CLIENT - rows.filter(r => r.client === client && r.status !== "failed" && now - r.at < DAY).length);

export interface WornStore {
  claim(id: string, client: string): Promise<Claim>;
  finish(id: string, image: Buffer, cost: number): Promise<void>;
  fail(id: string, cost: number): Promise<void>;
  status(id: string): Promise<WornRow["status"] | null>;
  image(id: string): Promise<Buffer | null>;
  state(client: string): Promise<{ left: number; open: boolean }>;
}
const openWith = (rows: WornRow[], now: number) => rows.filter(r => now - r.at < DAY).reduce((n, r) => n + r.cost, 0) + RESERVE_USD <= dailyLimit() + 1e-9;

let sql: ReturnType<typeof postgres> | null = null;
let ready: Promise<unknown> | null = null;
async function db() {
  sql ??= postgres(process.env.DATABASE_URL!, { max: 3, prepare: false, idle_timeout: 20 });
  ready ??= sql`create table if not exists ms_worn (
    id text primary key, status text not null, client text not null, cost double precision not null default 0,
    image bytea, at timestamptz not null default now())`.catch(e => { ready = null; throw e; });
  await ready;
  return sql;
}
type Raw = { id: string; status: WornRow["status"]; client: string; cost: number; at: Date };
const toRow = (r: Raw): WornRow => ({ ...r, cost: Number(r.cost), at: new Date(r.at).getTime() });
const pg: WornStore = {
  async claim(id, client) {
    const q = await db();
    return q.begin(async tx => {
      await tx`select pg_advisory_xact_lock(hashtext('ms_worn'))`;
      const rows = (await tx<Raw[]>`select id, status, client, cost, at from ms_worn where id = ${id} or at > now() - interval '1 day'`).map(toRow);
      const answer = decide(rows, id, client, Date.now(), dailyLimit());
      if (answer === "claimed") await tx`insert into ms_worn (id, status, client, cost) values (${id}, 'working', ${client}, ${RESERVE_USD})
        on conflict (id) do update set status = 'working', client = excluded.client, cost = excluded.cost, at = now(), image = null`;
      return answer;
    }) as Promise<Claim>;
  },
  async finish(id, image, cost) { const q = await db(); await q`update ms_worn set status = 'ready', image = ${image}, cost = ${cost} where id = ${id}`; },
  async fail(id, cost) { const q = await db(); await q`update ms_worn set status = 'failed', cost = ${cost} where id = ${id}`; },
  async status(id) {
    const q = await db();
    const [r] = await q<Raw[]>`select id, status, client, cost, at from ms_worn where id = ${id}`;
    return r ? (r.status === "working" && Date.now() - toRow(r).at > STALE_MS ? "failed" : r.status) : null;
  },
  async image(id) { const q = await db(); const [r] = await q<{ image: Buffer | null }[]>`select image from ms_worn where id = ${id} and status = 'ready'`; return r?.image ?? null; },
  async state(client) {
    const q = await db();
    const rows = (await q<Raw[]>`select id, status, client, cost, at from ms_worn where at > now() - interval '1 day'`).map(toRow);
    return { left: leftFor(rows, client, Date.now()), open: openWith(rows, Date.now()) };
  },
};

/** Local development only: files under data/ (gitignored). */
const root = () => process.env.WORN_DIR ?? path.join(process.cwd(), "data", "worn");
let queue: Promise<unknown> = Promise.resolve();
const load = async (): Promise<WornRow[]> => { try { return JSON.parse(await readFile(path.join(root(), "rows.json"), "utf8")); } catch { return []; } };
const change = <T>(fn: (rows: WornRow[]) => T | Promise<T>): Promise<T> => {
  const run = queue.then(async () => {
    const rows = await load(), out = await fn(rows), file = path.join(root(), "rows.json");
    await mkdir(root(), { recursive: true });
    await writeFile(file + ".tmp", JSON.stringify(rows)); await rename(file + ".tmp", file);
    return out;
  });
  queue = run.catch(() => undefined);
  return run;
};
const file: WornStore = {
  claim: (id, client) => change(rows => {
    const answer = decide(rows, id, client, Date.now(), dailyLimit());
    if (answer === "claimed") {
      const row: WornRow = { id, status: "working", client, cost: RESERVE_USD, at: Date.now() }, i = rows.findIndex(r => r.id === id);
      if (i < 0) rows.push(row); else rows[i] = row;
    }
    return answer;
  }),
  finish: (id, image, cost) => change(async rows => { await mkdir(root(), { recursive: true }); await writeFile(path.join(root(), `${id}.webp`), image); const r = rows.find(x => x.id === id); if (r) { r.status = "ready"; r.cost = cost; } }),
  fail: (id, cost) => change(rows => { const r = rows.find(x => x.id === id); if (r) { r.status = "failed"; r.cost = cost; } }),
  async status(id) { const r = (await load()).find(x => x.id === id); return r ? (r.status === "working" && Date.now() - r.at > STALE_MS ? "failed" : r.status) : null; },
  async image(id) { try { return await readFile(path.join(root(), `${id}.webp`)); } catch { return null; } },
  async state(client) { const rows = await load(); return { left: leftFor(rows, client, Date.now()), open: openWith(rows, Date.now()) }; },
};
export function wornStore(): WornStore {
  const mode = storeMode();
  if (mode === "unavailable") throw new StoreUnavailableError();
  return mode === "postgres" ? pg : file;
}
