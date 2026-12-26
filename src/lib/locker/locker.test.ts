import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import test from "node:test";
import sharp from "sharp";
import type { Candidate } from "@/lib/style-edit";
import { stylingCatalogue } from "@/lib/style-edit-catalogue";
import { layoutLocker, LOCKER } from "./locker";
import { cutoutFor, SIZES } from "./pieces";

const rack = stylingCatalogue(), of = (r: string) => rack.filter(p => p.role === r);

test("every piece on the rack can hang in the locker, each from its own photograph", () => {
  assert.deepEqual(rack.filter(p => !cutoutFor(p.image)).map(p => `${p.name} ${p.color}`), []);
  assert.equal(new Set(rack.map(p => cutoutFor(p.image))).size, new Set(rack.map(p => p.image)).size);
});
test("cut-outs are the size the layout believes, and none are left over", async () => {
  for (const [id, [w, h]] of Object.entries(SIZES)) { const m = await sharp(`public/locker/${id}.webp`).metadata(); assert.deepEqual([m.width, m.height, m.hasAlpha], [w, h, true], id); }
  assert.deepEqual(readdirSync("public/locker").map(f => f.replace(".webp", "")).sort(), Object.keys(SIZES).sort());
  assert.deepEqual(Object.keys(SIZES).filter(id => !rack.some(p => cutoutFor(p.image) === id)), []);
});
test("every combination hangs inside the locker, in proportion, with nothing covering anything", () => {
  let n = 0;
  for (const top of of("top")) for (const layer of [undefined, ...of("layer")]) for (const bottom of of("bottom")) for (const acc of [undefined, ...of("accessory")]) {
    const shoe = of("shoe")[n++ % of("shoe").length], look = [top, bottom, shoe, layer, acc].filter((p): p is Candidate => Boolean(p));
    const l = layoutLocker(look); assert.equal(l.hung.length, look.length); assert.equal(l.missing.length, 0);
    for (const p of l.hung) {
      const [w, h] = SIZES[p.id]; assert.ok(Math.abs(p.w / p.h - w / h) < 0.001);
      assert.ok(p.x >= 64 && p.x + p.w <= 936 && p.y > 100 && p.y + p.h < LOCKER.h - 90, `${p.id} outside`); assert.ok(p.w >= 120 && p.h >= 60, `${p.id} too small`);
      for (const q of l.hung) if (q !== p) assert.ok(p.x + p.w <= q.x + 1 || q.x + q.w <= p.x + 1 || p.y + p.h <= q.y + 1 || q.y + q.h <= p.y + 1, `${p.id} covers ${q.id}`);
    }
  }
  assert.ok(n > 5000);
});
test("a piece with no cut-out is reported, not dropped", () => {
  const p = { ...rack[0], image: "/nowhere.webp" }; const l = layoutLocker([p]); assert.deepEqual(l.missing, [p]); assert.equal(l.hung.length, 0);
});
