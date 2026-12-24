import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { INTEGRATED_JERSEYS } from "./integrated-jerseys";

test("the rail holds two Gen 1 and six Gen 2 jerseys with their images and full specs", () => {
  assert.deepEqual(INTEGRATED_JERSEYS.map((item) => item.gen), [1, 1, 2, 2, 2, 2, 2, 2]);
  assert.equal(new Set(INTEGRATED_JERSEYS.map((item) => item.id)).size, 8);
  assert.deepEqual(INTEGRATED_JERSEYS.filter((item) => item.gen === 1).map((item) => item.color), ["Sand", "Blue"]);
  assert.ok(INTEGRATED_JERSEYS.some((item) => item.gen === 2 && item.short === "Sage Fleur"));
  for (const item of INTEGRATED_JERSEYS) {
    for (const src of [item.image, item.cuff, item.back]) if (src) assert.ok(existsSync(`public${src}`), src);
    assert.ok(item.body && item.shirt, item.id);
    assert.equal(item.price, item.gen === 1 ? "$390" : "On enquiry");
  }
});
