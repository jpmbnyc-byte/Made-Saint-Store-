import test from "node:test";
import assert from "node:assert/strict";
import { galleryExperience } from "@/lib/footwear-experience";
import { decodeState, selected } from "@/lib/look-builder";

test("all 20 available footwear variants and 14 look combinations resolve", () => {
  const models = galleryExperience();
  assert.deepEqual(models.map(m => m.colors.length), [6,5,2,7]);
  assert.deepEqual(models.map(m => m.fromUsd), [550,420,450,550]);
  const all = models.flatMap(model => model.colors);
  assert.equal(new Set(all.map(color => color.asset)).size, 20);
  const runner = models.find(m => m.id === "1212")!;
  for (const variant of runner.colors) {
    assert.equal(variant.priceUsd, 550);
    assert.equal(variant.orderId, "sculpted-runner-black-bone--" + variant.slug);
  }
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

test("all 1212 colours use the original aligned profile and retain their own gallery views", () => {
  for (const c of galleryExperience().find(m => m.id === "1212")!.colors) {
    assert.equal(c.photos[0].src, "/footwear/lineup/" + c.asset + ".webp");
    assert.equal(c.photos.length, c.color === "Chocolate" ? 9 : 8);
    assert.ok(c.photos.slice(1).every(p => p.src.includes("1212-" + c.slug + "-")));
  }
});

test("every footwear product photograph is transparent and exists", async () => {
  const { existsSync } = await import("node:fs");
  const { cutoutFor, isCutout } = await import("@/lib/footwear-cutouts");
  const scenes = ["Worn", "In motion", "In daylight", "In the studio", "In the atelier", "Panel detail"];
  for (const model of galleryExperience()) for (const color of model.colors) for (const photo of color.photos) {
    assert.ok(existsSync("public" + photo.src), photo.src);
    if (!scenes.includes(photo.label)) assert.ok(isCutout(photo.src), color.asset + ": " + photo.src);
    assert.equal(cutoutFor(photo.src), photo.src);
  }
});
