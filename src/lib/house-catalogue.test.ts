import assert from "node:assert/strict";
import test from "node:test";
import { existsSync } from "node:fs";
import path from "node:path";
import { HOUSE_CATEGORIES, HOUSE_PRODUCTS, productImages } from "@/lib/house-catalogue";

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
