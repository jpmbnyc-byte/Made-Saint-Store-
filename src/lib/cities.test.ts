import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { CITY_JERSEYS, cityJerseyFacts } from "./cities";
import { lineByRef } from "./line";

test("seven cities run 11 to 77 with their images, at the registered price", () => {
  assert.deepEqual(CITY_JERSEYS.map((city) => city.number), [11, 22, 33, 44, 55, 66, 77]);
  assert.deepEqual(CITY_JERSEYS.map((city) => city.name), lineByRef("R011")!.colors.split("; "));
  for (const city of CITY_JERSEYS) for (const src of [city.back, city.front]) if (src) assert.ok(existsSync(`public${src}`), src);
  assert.equal(cityJerseyFacts().price, "$350");
  assert.doesNotMatch(cityJerseyFacts().material ?? "", /design brief|TBC/i);
});
