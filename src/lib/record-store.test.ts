import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { StoreUnavailableError, closeStore, recordStore, storeMode } from "@/lib/record-store";

type Row = { id: string; n?: number; note?: string };

test("store mode: Postgres with DATABASE_URL, never a file on serverless hosts", () => {
  assert.equal(storeMode({ DATABASE_URL: "postgres://x" }), "postgres");
  assert.equal(storeMode({ DATABASE_URL: "postgres://x", VERCEL: "1" }), "postgres");
  assert.equal(storeMode({ VERCEL: "1" }), "unavailable");
  assert.equal(storeMode({ VERCEL_ENV: "production" }), "unavailable");
  assert.equal(storeMode({ NETLIFY: "true" }), "unavailable");
  assert.equal(storeMode({ AWS_LAMBDA_FUNCTION_NAME: "ssr" }), "unavailable");
  assert.equal(storeMode({ DATABASE_URL: "postgres://x", NETLIFY: "true" }), "postgres");
  assert.equal(storeMode({}), "file");
});

async function exercise(store: ReturnType<typeof recordStore<Row>>) {
  const a = await store.insert((all) => ({ id: "a", n: all.length + 1 }));
  const b = await store.insert((all) => ({ id: "b", n: all.length + 1 }));
  assert.deepEqual([a.n, b.n], [1, 2]);
  assert.deepEqual((await store.list()).map((r) => r.id), ["a", "b"]);
  const changed = await store.update("a", (row) => {
    row.note = "confirmed";
  });
  assert.equal(changed?.note, "confirmed");
  assert.equal((await store.get("a"))?.note, "confirmed");
  assert.equal(await store.update("missing", () => {}), undefined);
  assert.equal(await store.get("missing"), undefined);
  // Concurrent inserts must not hand out the same number.
  const many = await Promise.all(Array.from({ length: 8 }, (_, i) => store.insert((all) => ({ id: `c${i}`, n: all.length + 1 }))));
  assert.equal(new Set(many.map((r) => r.n)).size, 8);
}

test("file store round trip", async () => {
  const prev = { url: process.env.DATABASE_URL, vercel: process.env.VERCEL };
  delete process.env.DATABASE_URL;
  delete process.env.VERCEL;
  try {
    const file = path.join(mkdtempSync(path.join(tmpdir(), "ms-store-")), "rows.json");
    await exercise(recordStore<Row>("reservations", file));
  } finally {
    if (prev.url) process.env.DATABASE_URL = prev.url;
    if (prev.vercel) process.env.VERCEL = prev.vercel;
  }
});

test("hosted without a database refuses instead of losing records", async () => {
  const prev = { url: process.env.DATABASE_URL, vercel: process.env.VERCEL };
  delete process.env.DATABASE_URL;
  process.env.VERCEL = "1";
  try {
    const store = recordStore<Row>("reservations", "/nonexistent/rows.json");
    await assert.rejects(store.insert(() => ({ id: "x" })), StoreUnavailableError);
    await assert.rejects(store.list(), StoreUnavailableError);
  } finally {
    if (prev.url) process.env.DATABASE_URL = prev.url;
    else delete process.env.DATABASE_URL;
    if (prev.vercel) process.env.VERCEL = prev.vercel;
    else delete process.env.VERCEL;
  }
});

const TEST_DB = process.env.TEST_DATABASE_URL;
test("Postgres store round trip", { skip: !TEST_DB && "set TEST_DATABASE_URL to run against Postgres" }, async () => {
  const prev = process.env.DATABASE_URL;
  process.env.DATABASE_URL = TEST_DB;
  try {
    const store = recordStore<Row>("commissions", "/unused.json");
    // Start clean: this collection is reserved for the test database.
    const postgres = (await import("postgres")).default;
    const sql = postgres(TEST_DB!, { max: 1 });
    await sql`create table if not exists ms_records (collection text not null, id text not null, data jsonb not null, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), primary key (collection, id))`;
    await sql`delete from ms_records where collection = 'commissions'`;
    await sql.end();
    await exercise(store);
  } finally {
    if (prev) process.env.DATABASE_URL = prev;
    else delete process.env.DATABASE_URL;
  }
});

after(() => closeStore());
