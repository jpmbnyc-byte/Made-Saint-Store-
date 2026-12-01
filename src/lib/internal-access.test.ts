import { test } from "node:test";
import assert from "node:assert/strict";
import { isInternalPath, passwordFrom, safeEqual } from "@/lib/internal-access";

test("internal paths are matched on segment boundaries", () => {
  for (const p of ["/launch", "/studio", "/package", "/wardrobe/study", "/admin/visual-atelier", "/ms-tm01/pdf/MS-TM01-P001-technical-package.pdf"]) {
    assert.equal(isInternalPath(p), true, p);
  }
  for (const p of ["/", "/wardrobe", "/wardrobe/capsules", "/launches", "/studios", "/packaged", "/collection", "/saint-fold/"]) {
    assert.equal(isInternalPath(p), false, p);
  }
});

test("basic auth password is read from any username", () => {
  assert.equal(passwordFrom("Basic " + btoa("house:s3cret:x")), "s3cret:x");
  assert.equal(passwordFrom("Basic " + btoa(":s3cret")), "s3cret");
  assert.equal(passwordFrom("Basic !!notbase64"), null);
  assert.equal(passwordFrom("Bearer s3cret"), null);
  assert.equal(passwordFrom(null), null);
});

test("token comparison", () => {
  assert.equal(safeEqual("abc", "abc"), true);
  assert.equal(safeEqual("abc", "abd"), false);
  assert.equal(safeEqual("abc", "abcd"), false);
  assert.equal(safeEqual("", "a"), false);
});
