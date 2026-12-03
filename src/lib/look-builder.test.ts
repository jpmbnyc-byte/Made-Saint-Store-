import assert from "node:assert/strict";
import test from "node:test";
import { existsSync } from "node:fs";
import path from "node:path";
import { DEFAULT_STATE, SLOTS, builderCatalogueComplete, decodeState, encodeState, enquiryHrefFor, imageFor, optionsFor, selected } from "@/lib/look-builder";

test("every builder option is a collection product with an image in each colour", () => {
  assert.ok(builderCatalogueComplete());
  for (const slot of SLOTS) for (const p of optionsFor(slot.id)) for (const c of p.colors) {
    const src = imageFor(p, c);
    assert.ok(src, `${p.id} ${c}`);
    assert.ok(existsSync(path.join(process.cwd(), "public", src!)), src);
  }
});

test("look state round-trips through the URL and drops invalid values", () => {
  const state = { start: "bone-set", slots: { trouser: { id: "made-saint-jeans", color: "Olive" }, runner: { id: "1101-runner", color: "Teal" } } };
  assert.deepEqual(decodeState(encodeState(state)), state);
  const bad = decodeState("look=nope&trouser=made-saint-jeans~Neon&knit=1101-runner~Teal");
  assert.equal(bad.start, DEFAULT_STATE.start);
  assert.deepEqual(bad.slots, {});
  assert.deepEqual(decodeState(""), DEFAULT_STATE);
});

test("the enquiry carries every selected piece and colour", () => {
  const href = enquiryHrefFor(DEFAULT_STATE);
  const note = new URL(href, "https://x").searchParams.get("note")!;
  for (const p of selected(DEFAULT_STATE)) assert.ok(note.includes(`${p.product.name}, ${p.color}`), note);
  assert.ok(href.endsWith("#introduction"));
});

test("the campaign's Forerunner link opens the builder with all four pieces", () => {
  const state = decodeState("look=forerunner-set&trouser=forerunner-trouser~Camel&knit=smooth-turtleneck~Light+Grey&runner=saint-fold-sneaker~Espresso&layer=forerunner-jacket~Camel");
  assert.equal(state.start, "forerunner-set");
  assert.deepEqual(selected(state).map((p) => p.id), ["forerunner-trouser", "smooth-turtleneck", "saint-fold-sneaker", "forerunner-jacket"]);
});

test("reset returns to the default look, which stays the Ivory and Forest set", () => {
  assert.equal(DEFAULT_STATE.start, "ivory-forest");
  assert.deepEqual(decodeState(encodeState(DEFAULT_STATE)), DEFAULT_STATE);
});

test("every builder option shows the chosen colour", () => {
  for (const slot of SLOTS) {
    for (const p of optionsFor(slot.id)) {
      const srcs = new Set(p.colors.map((c) => imageFor(p, c)));
      if (p.colors.length > 1) assert.equal(srcs.size, p.colors.length, `${p.id} repeats an image across colours`);
    }
  }
});
