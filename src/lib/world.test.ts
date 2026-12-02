import assert from "node:assert/strict";
import test from "node:test";
import { ASSET_MANIFEST } from "@/lib/asset-manifest";
import { offerLine } from "@/lib/business";
import { FOUNDER, IMPACT } from "@/lib/impact";

test("the house names the founder", () => {
  assert.equal(FOUNDER.name, "Jean Pierre Bobo");
  assert.equal(FOUNDER.role, "Founder");
});

test("the pledge names a rate and stays a promise until a year is reported", () => {
  assert.equal(IMPACT.publishEnabled, true);
  assert.equal(IMPACT.nameLogoPermission, true);
  assert.equal(IMPACT.rateOrAmount, "5% of annual net profits");
  assert.equal(IMPACT.relationshipStatus, "pledged");
  assert.equal(IMPACT.verifiedReportUrl, null);
});

test("research references stay out of the site and campaign frames are marked as concept", () => {
  const refs = ASSET_MANIFEST.filter((asset) => asset.representation === "reference");
  assert.equal(refs.length, 9);
  for (const asset of refs) {
    assert.equal(asset.deployable, false);
    assert.equal(asset.path.startsWith("reference_only/"), true);
    assert.equal(asset.path.startsWith("/"), false);
  }
  const haiti = ASSET_MANIFEST.filter(
    (asset) => asset.path.startsWith("/world/") && !asset.path.startsWith("/world/azores/"),
  );
  assert.equal(haiti.length, 7);
  assert.ok(haiti.some((asset) => asset.path === "/world/milot.webp"));
  assert.ok(haiti.some((asset) => asset.path === "/world/coastline.webp"));
  for (const asset of haiti) {
    assert.equal(asset.deployable, true);
    assert.equal(asset.representation, "concept");
    assert.match(asset.location, /not a documented site/);
  }
  const azores = ASSET_MANIFEST.filter((asset) => asset.path.startsWith("/world/azores/"));
  assert.ok(azores.length >= 3);
  for (const asset of azores) {
    assert.equal(asset.deployable, true);
    assert.match(asset.location, /São Miguel|Azores|Ponta Delgada/);
    assert.match(asset.rightsStatus, /CC BY-SA 4\.0/);
  }
});

test("1101 is live; the other previous runner series are archive studies", () => {
  assert.match(offerLine("1101"), /Made to order/);
  for (const series of ["0106", "1213", "0929"] as const) {
    assert.match(offerLine(series), /Archive study · not currently offered/);
  }
});
