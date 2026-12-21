import test from "node:test";
import assert from "node:assert/strict";
import { galleryExperience } from "@/lib/footwear-experience";
import { decodeState, selected } from "@/lib/look-builder";

test("all 13 available footwear variants and 14 look combinations resolve", () => {
  const models = galleryExperience();
  assert.deepEqual(models.map(m => m.colors.length), [6,5,2]);
  assert.deepEqual(models.map(m => m.fromUsd), [550,420,450]);
  const all = models.flatMap(model => model.colors);
  assert.equal(new Set(all.map(color => color.asset)).size, 13);
  assert.equal(all.flatMap(color => color.looks).length, 14);
  assert.deepEqual(all.flatMap(c => c.looks.map(l => l.totalUsd)), [3095,1802.5,1240,1550,1162.5,1555,1240,1802.5,1690,1690,1102.5,1590,1590,2995]);
  for (const color of all) for (const look of color.looks) {
    assert.equal(look.pieces.reduce((n,p) => n + p.priceUsd,0), look.totalUsd);
    const state = decodeState(new URL("https://example.com" + look.href).searchParams);
    const pieces = selected(state);
    assert.equal(pieces.length, look.pieces.length);
    assert.equal(pieces.find(p => p.slot === "runner")?.color, color.color);
  }
});
