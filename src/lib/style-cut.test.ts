import assert from "node:assert/strict";
import test from "node:test";
import { cutoutFor } from "@/lib/locker/pieces";
import { cutLooks, CUT } from "@/lib/style-cut";
import { stylingCatalogue } from "@/lib/style-edit-catalogue";
import { curate, keyOf, type Brief } from "@/lib/style-edit";
import { readLook } from "@/lib/style-reading";

test("a capsule leads with a short, varied cut that still wears every piece", () => {
  const catalogue = stylingCatalogue(); let cut = 0;
  for (const palette of ["earth", "dark", "open", "light"] as const) for (const occasion of ["arrival", "everyday", "dinner"] as const) for (const minimum of [5, 6, 7, 8]) {
    const brief: Brief = { budget: 9750, occasion, direction: "minimal", fit: "balanced", palette, minimum, single: false, capsule: true };
    const edit = curate(catalogue, brief)[0]; if (!edit) continue;
    const { looks, lead } = cutLooks(edit.looks, brief), first = looks.slice(0, lead), label = `${palette} ${occasion} ${minimum}`;
    assert.equal(new Set(looks).size, edit.looks.length, label);
    if (edit.looks.length <= CUT) { assert.deepEqual(looks, edit.looks); continue; }
    cut++;
    assert.equal(lead, CUT, label);
    for (const p of edit.pieces) assert.ok(first.some(l => l.some(q => keyOf(q) === keyOf(p))), `${label}: ${keyOf(p)}`);
    const mean = (l: typeof looks) => l.reduce((n, x) => n + readLook(x, brief).score, 0) / l.length;
    assert.ok(mean(first) >= mean(looks) - 0.02, `${label}: ${mean(first)} against ${mean(looks)}`);
    // Neighbours differ by more than one garment wherever the capsule allows it.
    const change = (a: (typeof looks)[number], b: (typeof looks)[number]) => b.filter(p => !a.includes(p)).length + a.filter(p => !b.includes(p)).length;
    assert.ok(first.slice(1).filter((l, i) => change(first[i], l) >= 3).length >= 3, label);
  }
  assert.ok(cut > 10);
});
test("every piece can be drawn in the small flat-lay", () => { for (const c of stylingCatalogue()) assert.ok(cutoutFor(c.image), keyOf(c)); });
