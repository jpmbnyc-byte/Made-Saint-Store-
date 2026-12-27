import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import test from "node:test";
import sharp from "sharp";
import type { Candidate } from "@/lib/style-edit";
import { stylingCatalogue } from "@/lib/style-edit-catalogue";
import { curate } from "@/lib/style-edit";
import { DEFAULT_BRIEF } from "@/lib/style-link";
import { JOINERY, layoutLocker, layoutWardrobe, SCALE, sizeOf } from "./locker";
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
test("every combination hangs inside the locker, to one scale, with nothing covering anything", () => {
  let n = 0;
  for (const top of of("top")) for (const layer of [undefined, ...of("layer")]) for (const bottom of of("bottom")) for (const acc of [undefined, ...of("accessory")]) {
    const shoe = of("shoe")[n++ % of("shoe").length], look = [top, bottom, shoe, layer, acc].filter((p): p is Candidate => Boolean(p));
    const l = layoutLocker(look); assert.equal(l.hung.length, look.length); assert.equal(l.missing.length, 0);
    for (const p of l.hung) {
      const s = sizeOf(p.id); assert.deepEqual([p.w, p.h], [s.w, s.h]);
      assert.ok(p.x >= JOINERY.x0 && p.x + p.w <= JOINERY.x1 && p.y > JOINERY.top && p.y + p.h <= JOINERY.base, `${p.id} outside ${Math.round(p.x)},${Math.round(p.y + p.h)}`);
      if (p.how === "hanger") assert.ok(p.x + p.w < JOINERY.mid - 7, `${p.id} crosses the upright`); if (p.how === "clip") assert.ok(p.x > JOINERY.mid + 7);
      for (const q of l.hung) if (q !== p) assert.ok(p.x + p.w <= q.x + 1 || q.x + q.w <= p.x + 1 || p.y + p.h <= q.y + 1 || q.y + q.h <= p.y + 1, `${p.id} covers ${q.id}`);
    }
  }
  assert.ok(n > 5000);
});
test("pieces of a kind share a centre line and a hanging height, whatever they are", () => {
  const [t0, b0, s0] = [of("top")[0], of("bottom")[0], of("shoe")[0]], at = (l: ReturnType<typeof layoutLocker>, r: string) => { const p = l.hung.find(x => x.piece.role === r)!; return [Math.round(p.x + p.w / 2), Math.round(p.how === "stand" ? p.y + p.h : p.y)]; };
  for (const [role, look] of [["top", (p: Candidate) => [p, b0, s0]], ["bottom", (p: Candidate) => [t0, p, s0]], ["shoe", (p: Candidate) => [t0, b0, p]], ["layer", (p: Candidate) => [t0, b0, s0, p]], ["accessory", (p: Candidate) => [t0, b0, s0, p]]] as const)
    assert.equal(new Set(of(role).map(p => at(layoutLocker(look(p)), role).join())).size, 1, role);
});
test("sizes are believable in centimetres", () => {
  for (const p of rack) { const s = sizeOf(cutoutFor(p.image)!), w = s.w / SCALE, h = s.h / SCALE, name = `${p.name} ${p.color} ${w.toFixed(0)}x${h.toFixed(0)}cm`;
    const [w0, w1, h0, h1] = { top: [50, 84, 68, 80], layer: [55, 84, 60, 80], bottom: [32, 58, 95, 110], shoe: [30, 32, 9, 22], accessory: [20, 34, 14, 30] }[p.role]; assert.ok(w >= w0 && w <= w1 && h >= h0 && h <= h1, name); }
});
test("a piece with no cut-out is reported, not dropped", () => {
  const p = { ...rack[0], image: "/nowhere.webp" }; const l = layoutLocker([p]); assert.deepEqual(l.missing, [p]); assert.equal(l.hung.length, 0);
});
test("the largest builds hang whole: every piece once, to the same scale, none over another", () => {
  for (const [budget, minimum] of [[15000, 16], [15000, 13], [15000, 10], [8000, 8], [5000, 6], [3000, 4]] as const) {
    const edits = curate(rack, { ...DEFAULT_BRIEF, capsule: true, budget, minimum }); assert.ok(edits.length, `${minimum} pieces at $${budget}`);
    for (const e of edits) {
      const l = layoutWardrobe(e.pieces); assert.deepEqual(l.hung.map(h => h.piece).sort((a, b) => a.name.localeCompare(b.name) || a.color.localeCompare(b.color)), [...e.pieces].sort((a, b) => a.name.localeCompare(b.name) || a.color.localeCompare(b.color)));
      for (const p of l.hung) {
        const s = sizeOf(p.id); assert.deepEqual([p.w, p.h], [s.w, s.h]); assert.ok(p.x >= JOINERY.x0 && p.x + p.w <= l.w - 50 && p.y > JOINERY.top && p.y + p.h <= JOINERY.base + 8, `${p.id} outside`);
        for (const q of l.hung) if (q !== p) assert.ok(p.x + p.w <= q.x + 1 || q.x + q.w <= p.x + 1 || p.y + p.h <= q.y + 1 || q.y + q.h <= p.y + 1, `${p.id} covers ${q.id}`);
      }
      for (const look of e.looks ?? []) assert.equal(layoutLocker(look).hung.length, look.length);
    }
  }
});
