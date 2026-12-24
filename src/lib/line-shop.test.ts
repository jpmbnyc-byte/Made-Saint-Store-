import assert from "node:assert/strict";
import test from "node:test";
import { CAMPAIGN_BLOCKS, COLLECTION_LOOKS, FEATURED, JERSEY_COLORWAYS, LIGA_RETRO_COLORWAYS, catalogDiagnostics, customerMaterial, customerName, customerStatus, jerseyColorway, jerseyHref, ligaRetroColorway, ligaRetroHref, lineAssetManifest, publishedLooks } from "./line-shop";
import { lineByRef } from "./line";
import { listedLine } from "./imagery";
import { studioImage } from "./studio-image";
import { listPriceFor } from "./pricing";
// lineByRef used for R010 customer copy assertions

test("the printed jersey collection links each registered color to its own enquiry", () => {
  const jersey = lineByRef("R010")!;
  assert.deepEqual(JERSEY_COLORWAYS.map((way) => way.label.toLowerCase()), jersey.colors.toLowerCase().split("; "));
  for (const way of JERSEY_COLORWAYS) {
    const href = new URL(jerseyHref(way), "https://madesaint.store");
    assert.equal(href.pathname, "/line/r010");
    assert.equal(jerseyColorway(href.searchParams.get("color")), way);
    if (way.look) assert.equal(href.searchParams.get("from"), way.look);
  }
  assert.equal(jerseyColorway("Sage"), null);
  assert.equal(jerseyColorway("Sage, burgundy, and pink"), null);
  assert.equal(jerseyColorway("Oxblood"), null);
});

test("Liga Retro is registered as a six-colour enquiry piece, never a checkout product", () => {
  const product = lineByRef("R068");
  assert.ok(product);
  assert.equal(product.status, "preview");
  assert.deepEqual(LIGA_RETRO_COLORWAYS.map((way) => way.color), product.colors.split("; "));
  assert.equal(new Set(LIGA_RETRO_COLORWAYS.map((way) => way.image)).size, 6);
  assert.equal(customerStatus(product).buyable, false);
  assert.equal(customerStatus(product).price, null);
  assert.equal(listPriceFor("R068"), null);
  assert.equal(listPriceFor("R010"), 390);
  assert.match(customerStatus(product).label, /made to order/i);
  for (const way of LIGA_RETRO_COLORWAYS) {
    const href = new URL(ligaRetroHref(way), "https://madesaint.store");
    assert.equal(href.pathname, "/line/r068");
    assert.equal(href.searchParams.get("color"), way.color);
    assert.equal(ligaRetroColorway(href.searchParams.get("color")), way);
    assert.match(way.hex ?? "", /^#[0-9a-f]{6}$/i);
  }
  assert.equal(ligaRetroColorway("Oxblood")?.hex, "#6B0F1A");
});

test("published looks only list pieces already named on the frames", () => {
  const cobalt = COLLECTION_LOOKS.find((look) => look.slug === "cobalt");
  assert.deepEqual(cobalt?.pieces.map((item) => item.ref), ["R027"]);
  const stripe = COLLECTION_LOOKS.find((look) => look.slug === "stripe");
  assert.deepEqual(stripe?.pieces.map((item) => item.ref), ["R031", "R032"]);
  for (const look of COLLECTION_LOOKS) {
    for (const item of look.pieces) assert.ok(lineByRef(item.ref), item.ref);
  }
  assert.ok(COLLECTION_LOOKS.some((look) => look.slug === "velvet" && look.pieces.length === 0));
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "solene")?.pieces.map((item) => item.ref), ["R010"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "sage")?.pieces.map((item) => item.ref), ["N014"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "olive")?.pieces.map((item) => item.ref), []);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "forerunner")?.pieces.map((item) => item.ref), ["N005", "N006"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "duffel")?.pieces.map((item) => item.ref), ["R067"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "amara")?.pieces.map((item) => item.ref), ["R010"]);
  assert.equal(COLLECTION_LOOKS[0]?.slug, "solene");
  assert.equal(COLLECTION_LOOKS[1]?.slug, "sage");
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "parachute")?.pieces.map((item) => item.ref), ["R010"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "olive-wool")?.pieces.map((item) => item.ref), ["R046"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "rust")?.pieces.map((item) => item.ref), ["N014"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "camel")?.pieces.map((item) => item.ref), ["N005", "N006"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "midnight")?.pieces.map((item) => item.ref), ["N005", "N006"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "onyx")?.pieces.map((item) => item.ref), ["N005", "N006"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "mauve-nylon")?.pieces.map((item) => item.ref), ["N003"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "butter-mock")?.pieces.map((item) => item.ref), ["N014"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "blue-jersey")?.pieces.map((item) => item.ref), ["R010"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "sand-jersey")?.pieces.map((item) => item.ref), ["R010"]);
  assert.equal(COLLECTION_LOOKS.find((look) => look.slug === "sand-jersey")?.pieces[0]?.color, "Sand");
  assert.equal(COLLECTION_LOOKS.find((look) => look.slug === "blue-jersey")?.pieces[0]?.color, "Blue");
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "triangle-cap")?.pieces.map((item) => item.ref), ["R042"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "blue-jersey-denim")?.pieces.map((item) => item.ref), ["R010"]);
  assert.deepEqual(COLLECTION_LOOKS.find((look) => look.slug === "sand-jersey-denim")?.pieces.map((item) => item.ref), ["R010"]);
  assert.match(customerName(lineByRef("R010")!), /integrated dress shirt jersey/i);
  assert.match(customerMaterial(lineByRef("R010")!), /polyester jersey/i);
  assert.equal(/cotton woven collar/i.test(customerMaterial(lineByRef("R010")!) ?? ""), false);
  assert.equal(COLLECTION_LOOKS.find((look) => look.slug === "jersey")?.listed, false);
  assert.ok(COLLECTION_LOOKS.some((look) => look.slug === "malik"));
  assert.equal(publishedLooks().some((look) => look.slug === "jersey"), false);
  const courtyard = COLLECTION_LOOKS.filter((look) => look.series === "courtyard");
  assert.equal(courtyard.length, 11);
  for (const look of courtyard) {
    assert.ok(
      look.image.startsWith("/collection/") || look.image === studioImage(`/collection/${look.slug}.webp`),
      look.slug,
    );
    for (const offer of look.offers ?? []) {
      if (offer.kind === "runner") {
        assert.match(offer.href, /^\/shop\/ms-runner-/);
        assert.equal(offer.price, offer.href.includes("-1101-") ? "$550" : "Archive study");
      } else {
        assert.equal(offer.href, "/wardrobe#introduction");
        assert.equal(offer.price, "Enquire");
      }
    }
  }
});

test("styling-only frames are not assigned a product", () => {
  for (const asset of lineAssetManifest()) {
    if (asset.mapping === "styling-only") assert.equal(asset.productIds.length, 0);
  }
});

test("a garment price stays an enquiry", () => {
  const product = lineByRef("R027");
  assert.ok(product);
  const status = customerStatus(product);
  assert.equal(status.buyable, false);
  assert.match(status.label, /enquire/i);
  assert.match(status.detail, /confirmed with your quotation/i);
  assert.equal(status.label.includes("Development"), false);
  const n001 = lineByRef("N001");
  assert.ok(n001);
  assert.equal(/goatskin/i.test(customerMaterial(n001)), false);
  assert.equal(/goatskin/i.test(customerName(n001)), false);
  const mule = lineByRef("R046");
  assert.ok(mule);
  assert.equal(listedLine(mule), false);
});

test("catalog diagnostics count hidden records without publishing them as shopper copy", () => {
  const report = catalogDiagnostics();
  assert.ok(report.shown > 0);
  assert.ok(report.hidden >= 0);
  assert.equal(report.hidden, report.hiddenRefs.length);
});

test("editorial stills stay shoppable without inventing a tee sku", () => {
  const stills = [...FEATURED, ...CAMPAIGN_BLOCKS].filter((block) => block.kind === "still");
  assert.ok(stills.length >= 4);
  for (const still of stills) {
    assert.ok(still.href, still.src);
    assert.ok(still.name, still.src);
  }
  const runner = stills.find((still) => still.src.includes("navy-ivory-worn"));
  assert.equal(runner?.href, "/shop/ms-runner-chalk-navy#gallery");
  assert.equal(runner?.price, "Archive study");
  for (const still of stills.filter((block) => block.src.includes("tee-"))) {
    assert.equal(still.href, "/wardrobe#introduction");
    assert.equal(still.cta, "Enquire");
  }
  assert.equal(stills.some((still) => still.src.includes("/mules/")), false);
  assert.equal(
    [...FEATURED, ...CAMPAIGN_BLOCKS].some(
      (block) => block.kind === "product" && (block.ref === "R046" || block.ref === "N015" || block.ref === "R049"),
    ),
    false,
  );
  const knit = stills.find((still) => still.src.includes("turtleneck-iconic"));
  assert.equal(knit?.href, "/line/n014");
  assert.equal(knit?.price, "$995");
  const grids = [...FEATURED, ...CAMPAIGN_BLOCKS].filter((block) => block.kind === "look");
  assert.equal(grids.some((block) => block.slug === "jersey"), false);
  assert.ok(grids.some((block) => block.slug === "malik"));
});
