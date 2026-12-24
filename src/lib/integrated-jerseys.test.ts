import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { INTEGRATED_JERSEYS } from "./integrated-jerseys";

test("the rail holds three Gen 1 and six Gen 2 jerseys with their images and full specs", () => {
  assert.deepEqual(INTEGRATED_JERSEYS.map((item) => item.gen), [1, 1, 1, 2, 2, 2, 2, 2, 2]);
  assert.equal(new Set(INTEGRATED_JERSEYS.map((item) => item.id)).size, 9);
  for (const item of INTEGRATED_JERSEYS) {
    for (const src of [item.image, item.cuff, item.back]) if (src) assert.ok(existsSync(`public${src}`), src);
    assert.ok(item.body && item.shirt, item.id);
    assert.equal(item.price, item.gen === 1 ? "$390" : "On enquiry");
  }
});
