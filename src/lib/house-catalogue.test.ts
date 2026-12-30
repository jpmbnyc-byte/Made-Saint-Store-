import { imageAlt } from "@/lib/image-words";
import assert from "node:assert/strict";
import test from "node:test";
import { existsSync } from "node:fs";
import path from "node:path";
import { LAUNCH_ASSORTMENT, LAUNCH_SUIT_COLORS, LAUNCH_SUIT_PRICE, formatCollectionPrice } from "./launch-assortment";
import { HOUSE_CATEGORIES, HOUSE_PRODUCTS, framesForColor, productImages } from "@/lib/house-catalogue";
import { COLLECTION_SETS, collectionSet, collectionSetHref, setEnquiryHref, setHrefForPiece, toneSlug } from "./collection-sets";
import { estimatedApparelTotal, lookBySlug, lookNumber, piecesForLook, setHrefForLook, WARDROBE_LOOKS } from "./pieces";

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

test("collection prices follow the Revision E list, opening assortment and archive knitwear benchmark", () => {
  const list: Record<string, number> = {
    "1101-runner": 550, "saint-fold-sneaker": 450, "0101-genesis-leather": 550, "0101-genesis-textile": 420,
    "made-saint-jeans": 320, "carrot-trouser": 350, "column-trouser": 390, "corduroy-column-trouser": 390, "knit-column-trouser": 390, "straight-leg-trouser": 390, "leisure-column-trouser": 320, "relaxed-trouser": 320,
    "smooth-turtleneck": 248, "cable-turtleneck": 298, "saint-art-rugby": 188, "open-weave-polo": 650, "gabriel-denim": 637.50, "textured-blouson": 850, "oversized-jacket": 890,
    "saint-fold-jacket": 790, "saint-fold-trouser": 350, "forerunner-jacket": 1450, "forerunner-trouser": 1095, "saint-art-suit": 2545,
    "tonal-leisure-jacket": 562.50, "tonal-leisure-trouser": 397.50, "fine-gauge-roll-neck": 292.50,
    "black-crushed-nylon-trouser": 367.50, "sculpted-runner-black-bone": 550, "butter-crescent-sling": 337.50,
    "kildare-jacket": 1150, "kildare-trouser": 450,
    "mantle-cap": 195, "brooklyn-heritage-cap": 195, "tailors-tape": 50, "essential-shirt": 145,
  };
  for (const p of HOUSE_PRODUCTS) assert.equal(p.priceUsd, list[p.id], p.id);
  const price = (id: string) => HOUSE_PRODUCTS.find((p) => p.id === id)!.priceUsd!;
  assert.equal(price("saint-fold-jacket") + price("saint-fold-trouser"), 1140);
  assert.equal(price("forerunner-jacket") + price("forerunner-trouser"), 2545);
});

test("the opening buy and separate suit prices reconcile", () => {
  assert.equal(LAUNCH_ASSORTMENT.reduce((total, piece) => total + piece.unitShare, 0), 100);
  assert.deepEqual(LAUNCH_SUIT_COLORS.map(({ name, buyShare }) => [name, buyShare]), [["Carbon", 65], ["Olive", 35]]);
  assert.equal(LAUNCH_SUIT_PRICE, 960);
  assert.equal(formatCollectionPrice(562.5), "$562.50");
  assert.equal(formatCollectionPrice(LAUNCH_SUIT_PRICE), "$960");
});

test("matching set pages cover each paired product color with a complete look and the correct total", () => {
  const totals: Partial<Record<string, number>> = { kildare: 1600, "signature-leisure-suit": 960, forerunner: 2545, "saint-fold": 1140 };
  const paths = new Set<string>();
  for (const { id } of COLLECTION_SETS) {
    const set = collectionSet(id);
    assert.ok(set);
    for (const color of set.colors) {
      const variant = collectionSet(id, toneSlug(color));
      assert.ok(variant?.hero);
      assert.equal(variant.total, totals[id]);
      assert.equal(variant.views[variant.openWith ? 1 : 0].label, "Complete look");
      if (variant.openWith) assert.equal(variant.views[0].label, variant.openWith);
      for (const frame of variant.views) assert.ok(exists(frame.src), frame.src);
      for (const piece of variant.pieces) assert.ok(piece.image && exists(piece.image), piece.id);
      paths.add(collectionSetHref(id, color));
    }
  }
  assert.equal(paths.size, 13);
  for (const product of HOUSE_PRODUCTS.filter(({ pairWith }) => pairWith)) {
    for (const color of product.colors) assert.ok(paths.has(setHrefForPiece(product, color) ?? ""), product.id);
  }
  assert.equal(collectionSet("signature-leisure-suit", "blue"), undefined);
});

test("a set enquiry carries separate jacket and trouser fit preferences", () => {
  const set = collectionSet("signature-leisure-suit", "olive");
  assert.ok(set);
  const { searchParams } = new URL(setEnquiryHref(set, [" 42 Long ", "W34, L32"]), "https://www.madesaint.store");
  assert.equal(searchParams.get("scope"), "look");
  assert.match(searchParams.get("note") ?? "", /Signature Leisure Jacket · Fit preference: 42 Long/);
  assert.match(searchParams.get("note") ?? "", /Pleated Leisure Trouser · Fit preference: W34, L32/);
  assert.equal(searchParams.get("match"), "Signature Leisure Jacket — Olive|Pleated Leisure Trouser — Olive");
});

test("editorial looks link to set shopping when they show both matching pieces", () => {
  assert.equal(setHrefForLook(lookBySlug("tonal-olive")!), "/collection/sets/signature-leisure-suit/olive");
  assert.equal(setHrefForLook(lookBySlug("forerunner-coast")!), "/collection/sets/forerunner/camel");
  assert.equal(setHrefForLook(lookBySlug("forerunner-city")!), undefined);
});

test("the terrace sets carry the approved main fabric and quote both pieces on enquiry", () => {
  for (const [id, color] of [["burgundy-check", "burgundy-check"], ["cream-petrol", "cream-petrol"]]) {
    const set = collectionSet(id, color);
    assert.ok(set);
    assert.equal(set.mainFabric, "25% mohair, 75% virgin wool");
    assert.equal(set.total, undefined);
    for (const piece of set.pieces) {
      const product = HOUSE_PRODUCTS.find((candidate) => candidate.id === piece.id);
      assert.ok(product, piece.id);
      assert.ok(product.details?.includes(`Composition: ${set.mainFabric}`), piece.id);
      assert.equal(product.status, "enquiry");
      assert.equal(product.priceUsd, undefined);
    }
  }
});

test("Looks 08 through 15 have studio views and estimates for both garments", () => {
  const looks = WARDROBE_LOOKS.slice(7, 15);
  assert.equal(looks.length, 8);
  for (const [index, look] of looks.entries()) {
    assert.equal(lookNumber(look), String(index + 8).padStart(2, "0"));
    assert.ok(look.studioHero && exists(look.studioHero), look.slug);

    const pieces = piecesForLook(look);
    assert.equal(pieces.length, 2, look.slug);
    for (const piece of pieces) {
      assert.ok(piece.studio, piece.slug);
      assert.ok(exists(piece.studio.src), piece.studio.src);
      assert.ok(piece.studio.estimateUsd > 0 && piece.studio.composition.includes("%"), piece.slug);
    }
    assert.notEqual(estimatedApparelTotal(pieces), null, look.slug);
  }
});

test("Downtown Denim products have a front and back in the linked colour", async () => {
  const { CAPSULE_PRODUCTS } = await import("./capsules");
  const products = CAPSULE_PRODUCTS["downtown-denim"];
  assert.equal(products?.length, 5);
  for (const { id, color } of products ?? []) {
    const product = HOUSE_PRODUCTS.find((item) => item.id === id);
    assert.ok(product?.colors.includes(color), `${id}: ${color}`);
    assert.ok(product);
    const views = framesForColor(product, color);
    assert.deepEqual(views.slice(0, 2).map(({ label, color }) => ({ label, color })), [
      { label: "Front", color },
      { label: "Back", color },
    ]);
  }
  const jacket = HOUSE_PRODUCTS.find((product) => product.id === "gabriel-denim");
  assert.equal(jacket?.image, "/house-products/source-views/made-saint-gabriel-zip-denim-jacket-washed-indigo-front.webp");
  assert.ok(!exists("/house-products/gabriel-denim-back.webp"));
});


test("mineral blue suede shorts are an independent enquiry product linked to Amara", async () => {
  const { catalogueHref, enquiryHref, houseProductById, framesForColor } = await import("./house-catalogue");
  const { lookBySlug: collectionLook } = await import("./line-shop");
  const shorts = houseProductById("mineral-blue-suede-shorts");
  assert.ok(shorts);
  assert.equal(shorts.status, "enquiry");
  assert.equal(shorts.priceUsd, undefined);
  assert.deepEqual([...shorts.colors], ["Mineral Blue"]);
  assert.equal(framesForColor(shorts, "Mineral Blue").length, 2);
  assert.equal(catalogueHref(shorts.id), "/collection/mineral-blue-suede-shorts");
  assert.match(enquiryHref(shorts, "Mineral Blue", "W32"), /house=mineral-blue-suede-shorts&color=Mineral\+Blue&size=W32/);
  assert.ok(collectionLook("amara")?.offers?.some((offer) => offer.href.startsWith(catalogueHref(shorts.id))));
});

test("1212 Runner has eight color-specific views per pair", () => {
  const runner = HOUSE_PRODUCTS.find(p => p.id === "sculpted-runner-black-bone")!;
  assert.equal(runner.colors.length, 7);
  for (const color of runner.colors) {
    const views = framesForColor(runner, color).filter(f => f.label !== "Panel detail");
    assert.deepEqual(views.map(f => f.label), [
      "Outer profile", "Inner profile", "Front three-quarter", "Rear three-quarter",
      "Front", "Heel", "Top", "Outsole",
    ]);
    assert.equal(new Set(views.map(f => f.src)).size, 8);
    assert.equal(views[0].src, `/footwear/lineup/1212-${color.toLowerCase()}.webp`);
    assert.equal(views[0].aspect, "5 / 3");
    assert.ok(exists(views[0].src), views[0].src);
    for (const view of views.slice(1)) {
      assert.ok(view.src.startsWith(`/footwear/1212/1212-${color.toLowerCase()}-`));
      assert.ok(exists(view.src), view.src);
    }
  }
});


test("Essential Shirt is a three-colour made-to-order listing at the existing line price", async () => {
  const { houseProductById, catalogueHref, enquiryHref } = await import("./house-catalogue");
  const { lineByRef } = await import("./line");
  const shirt = houseProductById("essential-shirt");
  assert.ok(shirt);
  assert.equal(shirt.category, "Essentials");
  assert.equal(shirt.status, "enquiry");
  assert.equal(shirt.priceUsd, lineByRef("R020")?.retail);
  assert.deepEqual([...shirt.colors], ["Washed Black", "Washed Indigo", "Butter Yellow"]);
  for (const color of shirt.colors) assert.equal(framesForColor(shirt, color)[0]?.label, "Front");
  assert.equal(framesForColor(shirt, "Washed Indigo").length, 3);
  assert.equal(catalogueHref(shirt.id), "/collection/essential-shirt");
  assert.match(enquiryHref(shirt, "Washed Black", "M"), /house=essential-shirt&color=Washed\+Black&size=M/);
});


test("every catalogue picture has its own searchable description", () => {
  for (const product of HOUSE_PRODUCTS) {
    for (const picture of productImages(product)) {
      const alt = imageAlt(product, picture.color, picture.label);
      assert.ok(alt.length > 25 && alt.length <= 140, alt);
      assert.doesNotMatch(alt, /visualization|reference|archive/i, alt);
    }
  }
});
