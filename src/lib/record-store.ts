import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import postgres from "postgres";

/**
 * Durable storage for client records (order requests, interest, commissions).
 *
 * - DATABASE_URL set: Postgres. One table of JSON documents keyed by collection and id,
 *   so record shapes can grow without migrations. Writes take a per-collection
 *   transaction lock, so numbering and read-modify-write stay consistent.
 * - Local development without DATABASE_URL: a JSON file under data/ (gitignored).
 * - Serverless hosting without DATABASE_URL: refuses with StoreUnavailableError. The
 *   filesystem there does not persist, and silently losing a client's request is worse
 *   than an error the form can show.
 */
export type Collection = "reservations" | "commissions";

export interface RecordStore<T extends { id: string }> {
  list(): Promise<T[]>;
  get(id: string): Promise<T | undefined>;
  /** `build` sees every existing record, e.g. to assign the next number. */
  insert(build: (all: T[]) => T): Promise<T>;
  /** Atomic read-modify-write of one record. Returns undefined when the id is unknown. */
  update(id: string, change: (row: T, all: T[]) => void): Promise<T | undefined>;
}

export class StoreUnavailableError extends Error {
  constructor() {
    super("Client records cannot be saved: no database is configured (DATABASE_URL).");
    this.name = "StoreUnavailableError";
  }
}

export type StoreMode = "postgres" | "file" | "unavailable";

export function storeMode(env: Record<string, string | undefined> = process.env): StoreMode {
  if (env.DATABASE_URL) return "postgres";
  if (env.VERCEL || env.VERCEL_ENV || env.NETLIFY || env.AWS_LAMBDA_FUNCTION_NAME) return "unavailable";
  return "file";
}

/* ── Postgres ─────────────────────────────────────────────────────────── */

let sql: ReturnType<typeof postgres> | null = null;
let ready: Promise<unknown> | null = null;

function db() {
  if (!sql) {
    // prepare:false keeps the client compatible with pooled (PgBouncer) connection strings.
    sql = postgres(process.env.DATABASE_URL!, { max: 3, prepare: false, idle_timeout: 20 });
  }
  ready ??= sql`
    create table if not exists ms_records (
      collection text not null,
      id text not null,
      data jsonb not null,
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now(),
      primary key (collection, id)
    )`.catch((e) => {
    ready = null;
    throw e;
  });
  return { sql, ready };
}

/** Test helper: close the shared connection so a test process can exit. */
export async function closeStore() {
  if (sql) await sql.end({ timeout: 2 });
  sql = null;
  ready = null;
}

function postgresStore<T extends { id: string }>(collection: Collection): RecordStore<T> {
  const all = async (q: postgres.Sql | postgres.TransactionSql) =>
    (await q<{ data: T }[]>`select data from ms_records where collection = ${collection} order by created_at, id`).map((r) => r.data);

  const locked = async <R>(fn: (tx: postgres.TransactionSql) => Promise<R>): Promise<R> => {
    const { sql, ready } = db();
    await ready;
    return sql.begin(async (tx) => {
      await tx`select pg_advisory_xact_lock(hashtext(${"ms_records:" + collection}))`;
      return fn(tx);
    }) as Promise<R>;
  };

  return {
    async list() {
      const { sql, ready } = db();
      await ready;
      return all(sql);
    },
    async get(id) {
      const { sql, ready } = db();
      await ready;
      const rows = await sql<{ data: T }[]>`select data from ms_records where collection = ${collection} and id = ${id}`;
      return rows[0]?.data;
    },
    insert(build) {
      return locked(async (tx) => {
        const row = build(await all(tx));
        await tx`insert into ms_records (collection, id, data) values (${collection}, ${row.id}, ${tx.json(row as never)})`;
        return row;
      });
    },
    update(id, change) {
      return locked(async (tx) => {
        const rows = await all(tx);
        const row = rows.find((r) => r.id === id);
        if (!row) return undefined;
        change(row, rows);
        await tx`update ms_records set data = ${tx.json(row as never)}, updated_at = now() where collection = ${collection} and id = ${id}`;
        return row;
      });
    },
  };
}

/* ── JSON file (local development) ────────────────────────────────────── */

function fileStore<T extends { id: string }>(file: string): RecordStore<T> {
  let queue: Promise<unknown> = Promise.resolve();

  const load = async (): Promise<T[]> => {
    try {
      return JSON.parse(await readFile(file, "utf8")) as T[];
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
      throw e;
    }
  };
  const save = async (rows: T[]) => {
    await mkdir(path.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.tmp`;
    await writeFile(tmp, JSON.stringify(rows, null, 2));
    await rename(tmp, file);
  };
  const mutate = <R>(fn: (rows: T[]) => R): Promise<R> => {
    const run = queue.then(async () => {
      const rows = await load();
      const out = fn(rows);
      await save(rows);
      return out;
    });
    queue = run.catch(() => undefined);
    return run;
  };

  return {
    async list() {
      await queue;
      return load();
    },
    async get(id) {
      await queue;
      return (await load()).find((r) => r.id === id);
    },
    insert(build) {
      return mutate((rows) => {
        const row = build(rows);
        rows.push(row);
        return row;
      });
    },
    update(id, change) {
      return mutate((rows) => {
        const row = rows.find((r) => r.id === id);
        if (row) change(row, rows);
        return row;
      });
    },
  };
}

function unavailableStore<T extends { id: string }>(): RecordStore<T> {
  const fail = async (): Promise<never> => {
    throw new StoreUnavailableError();
  };
  return { list: fail, get: fail, insert: fail, update: fail };
}

/** Resolved per call, so a deploy that adds DATABASE_URL takes effect without code changes. */
export function recordStore<T extends { id: string }>(collection: Collection, file: string): RecordStore<T> {
  const pg = postgresStore<T>(collection);
  const local = fileStore<T>(file);
  const unavailable = unavailableStore<T>();
  const current = () => ({ postgres: pg, file: local, unavailable })[storeMode()];
  return {
    list: () => current().list(),
    get: (id) => current().get(id),
    insert: (build) => current().insert(build),
    update: (id, change) => current().update(id, change),
  };
}
