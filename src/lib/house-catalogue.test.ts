import assert from "node:assert/strict";
import test from "node:test";
import { existsSync } from "node:fs";
import path from "node:path";
import { HOUSE_CATEGORIES, HOUSE_PRODUCTS, framesForColor, productImages } from "@/lib/house-catalogue";

const exists = (src: string) => existsSync(path.join(process.cwd(), "public", src));

test("house product ids are unique and every category is listed", () => {
  assert.equal(new Set(HOUSE_PRODUCTS.map((p) => p.id)).size, HOUSE_PRODUCTS.length);
  for (const p of HOUSE_PRODUCTS) assert.ok((HOUSE_CATEGORIES as readonly string[]).includes(p.category), `${p.id}: ${p.category}`);
});

test("every catalogue image and worn look exists", () => {
  for (const p of HOUSE_PRODUCTS) {
    if (p.image) assert.ok(exists(p.image), p.image);
    for (const frame of productImages(p)) assert.ok(exists(frame.src), frame.src);
    for (const look of p.looks ?? []) assert.ok(exists(look.src), look.src);
  }
});

test("gallery and look colours are colours the product offers", () => {
  for (const p of HOUSE_PRODUCTS) {
    for (const frame of p.gallery ?? []) if (frame.color) assert.ok(p.colors.includes(frame.color), `${p.id}: ${frame.color}`);
    for (const look of p.looks ?? []) assert.ok(p.colors.includes(look.color), `${p.id}: ${look.color}`);
  }
});

test("jeans: six washes, each pictured at least once", () => {
  const jeans = HOUSE_PRODUCTS.find((p) => p.id === "made-saint-jeans")!;
  assert.equal(jeans.category, "Denim");
  assert.equal(jeans.colors.length, 6);
  for (const wash of jeans.colors) assert.ok(jeans.gallery!.some((f) => f.color === wash), wash);
});

test("paired pieces point at each other and share their colours", () => {
  for (const p of HOUSE_PRODUCTS) {
    if (!p.pairWith) continue;
    const pair = HOUSE_PRODUCTS.find((q) => q.id === p.pairWith);
    assert.ok(pair, `${p.id} pairs with missing ${p.pairWith}`);
    assert.equal(pair!.pairWith, p.id, `${pair!.id} does not pair back`);
    assert.deepEqual([...pair!.colors], [...p.colors], `${p.id} and ${pair!.id} colours differ`);
  }
});

test("Saint Fold: three colourways, each with its own front view", () => {
  for (const id of ["saint-fold-jacket", "saint-fold-trouser"]) {
    const p = HOUSE_PRODUCTS.find((q) => q.id === id)!;
    assert.deepEqual([...p.colors], ["Ivory Oxblood", "Ink Slate", "Olive Cacao"]);
    for (const c of p.colors) assert.ok(p.gallery!.some((f) => f.color === c && f.label === "Front"), `${id} ${c}`);
  }
});

test("every colour of every multi-colour product has its own image", () => {
  for (const p of HOUSE_PRODUCTS) {
    if (p.colors.length < 2) continue;
    for (const c of p.colors) assert.equal(framesForColor(p, c)[0]?.color, c, `${p.id} ${c}`);
  }
});

test("collection prices follow the Revision E price list (5 Dec 2026)", () => {
  const list: Record<string, number> = {
    "1101-runner": 550, "saint-fold-sneaker": 450, "0101-genesis-leather": 550, "0101-genesis-textile": 420,
    "made-saint-jeans": 320, "carrot-trouser": 350, "column-trouser": 390, "relaxed-trouser": 320,
    "smooth-turtleneck": 350, "cable-turtleneck": 620, "open-weave-polo": 650, "gabriel-denim": 790, "textured-blouson": 850, "oversized-jacket": 890,
    "saint-fold-jacket": 790, "saint-fold-trouser": 350, "forerunner-jacket": 1450, "forerunner-trouser": 1095, "saint-art-suit": 1250,
    "mantle-cap": 195, "tailors-tape": 250,
  };
  for (const p of HOUSE_PRODUCTS) assert.equal(p.priceUsd, list[p.id], p.id);
  const price = (id: string) => HOUSE_PRODUCTS.find((p) => p.id === id)!.priceUsd!;
  assert.equal(price("saint-fold-jacket") + price("saint-fold-trouser"), 1140);
  assert.equal(price("forerunner-jacket") + price("forerunner-trouser"), 2545);
});
