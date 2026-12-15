import assert from "node:assert/strict";
import test from "node:test";
import { addPiece, addToBag, createGroup, decideBag, emptyBag, emptyCloset, hasPiece, loadCloset, readJson, removeBagItem, removePiece, restorePiece, saveLook, saveMixedLook, type Store } from "./closet";

function memory(): Store {
  const map = new Map<string, string>();
  return { getItem: (key) => map.get(key) ?? null, setItem: (key, value) => map.set(key, value) };
}

test("the retired jeans preview resolves to the catalogue pair without duplicating a saved selection", () => {
  const store = memory();
  const saved = addPiece(emptyCloset(), {
    productRef: "integrated-denim", kind: "house", color: "Dark Wash", size: "34", lookId: "home", groupId: "preview",
  }, "t1");
  const data = addPiece(saved, {
    productRef: "made-saint-jeans", kind: "house", color: "Oxblood", size: "34", lookId: "home", groupId: "catalogue",
  }, "t2");
  store.setItem("ms.closet.v1", JSON.stringify(data));

  const loaded = loadCloset(store);
  assert.equal(loaded.pieces.length, 1);
  assert.ok(hasPiece(loaded, { productRef: "made-saint-jeans", color: "Oxblood", size: "34", lookId: "home" }));
  assert.deepEqual(loaded.pieces[0].groupIds, ["preview", "catalogue"]);
});

test("saved Look 01 jerseys resolve to the Oxblood Sash Liga Retro product", () => {
  const store = memory();
  const saved = addPiece(emptyCloset(), {
    productRef: "integrated-jersey-black-cream", kind: "house", color: "Black / Cream", size: "", lookId: "integrated-jersey-look-01", groupId: "look-integrated-jersey-look-01",
  }, "t1");
  store.setItem("ms.closet.v1", JSON.stringify(saved));

  const [jersey] = loadCloset(store).pieces;
  assert.equal(jersey.productRef, "R068");
  assert.equal(jersey.kind, "line");
  assert.equal(jersey.color, "Bitter Yellow");
  assert.deepEqual(jersey.groupIds, ["look-integrated-jersey-look-01"]);
});

test("a saved piece survives reload and does not duplicate", () => {
  const store = memory();
  const once = addPiece(emptyCloset(), { productRef: "R027", kind: "line", color: "Cobalt", size: "", lookId: "" }, "t1");
  const twice = addPiece(once, { productRef: "R027", kind: "line", color: "Cobalt", size: "", lookId: "" }, "t2");
  assert.equal(twice.pieces.length, 1);
  store.setItem("ms.closet.v1", JSON.stringify(twice));
  const loaded = loadCloset(store);
  assert.equal(loaded.pieces[0]?.size, "");
  assert.equal(loaded.pieces.length, 1);
});

test("saving a look keeps the group and does not duplicate on a second save", () => {
  const look = { slug: "cobalt", title: "Cobalt", pieces: [{ ref: "R027", color: "Cobalt" }] };
  const once = saveLook(emptyCloset(), look, "t1");
  const twice = saveLook(once, look, "t2");
  assert.equal(twice.groups.length, 1);
  assert.equal(twice.pieces.length, 1);
  assert.equal(twice.pieces[0]?.groupIds.length, 1);
});

test("a mixed catalogue look saves line, house and runner products in one Closet group", () => {
  const look = {
    slug: "integrated-jersey-r010",
    title: "Integrated Jersey Look",
    pieces: [
      { ref: "R010", kind: "line" as const, color: "Sand" },
      { ref: "made-saint-jeans", kind: "house" as const, color: "Rinse Indigo" },
      { ref: "ms-runner-1101-butter", kind: "runner" as const, color: "Brown Mesh" },
      { ref: "R042", kind: "line" as const, color: "Ivory" },
    ],
  };
  const once = saveMixedLook(emptyCloset(), look, "t1");
  const twice = saveMixedLook(once, look, "t2");
  assert.equal(twice.groups.length, 1);
  assert.equal(twice.pieces.length, 4);
  assert.deepEqual(twice.pieces.map((piece) => piece.kind), ["line", "house", "runner", "line"]);
  assert.ok(twice.pieces.every((piece) => piece.groupIds.includes("look-integrated-jersey-r010")));
  assert.equal(twice.pieces[0]?.updatedAt, "t2");
});

test("a different size is a separate selection, and undo restores a removal", () => {
  let data = addPiece(emptyCloset(), { productRef: "R027", kind: "line", color: "Cobalt", size: "M", lookId: "" }, "t1");
  data = addPiece(data, { productRef: "R027", kind: "line", color: "Cobalt", size: "L", lookId: "" }, "t2");
  assert.equal(data.pieces.length, 2);
  const removed = removePiece(data, "R027", "Cobalt", "M", "");
  assert.equal(removed.data.pieces.length, 1);
  assert.ok(removed.removed);
  const restored = restorePiece(removed.data, removed.removed!);
  assert.equal(restored.pieces.length, 2);
});

test("a wardrobe group can be created beside a saved look", () => {
  const data = createGroup(saveLook(emptyCloset(), { slug: "stripe", title: "Grouped stripe", pieces: [] }, "t1"), "Travel week", "t2");
  assert.equal(data.groups.length, 2);
  assert.equal(data.groups[1]?.name, "Travel week");
});

test("creating a group names it, attaches selected pieces, and refuses a blank name", () => {
  const withPiece = addPiece(emptyCloset(), { productRef: "R027", kind: "line", color: "Cobalt", size: "M", lookId: "" }, "t1");
  const blank = createGroup(withPiece, "   ", "t2", withPiece.pieces);
  assert.equal(blank.groups.length, 0);
  const named = createGroup(withPiece, "Travel week", "t2", withPiece.pieces);
  assert.equal(named.groups.length, 1);
  assert.equal(named.groups[0]?.id, "group-t2-1");
  assert.deepEqual(named.pieces[0]?.groupIds, ["group-t2-1"]);
  const second = createGroup(named, "Evening", "t2", []);
  assert.equal(second.groups[1]?.id, "group-t2-2");
  assert.equal(hasPiece(named, { productRef: "R027", color: "Cobalt", size: "M", lookId: "" }), true);
});

test("launched runners need a size; priced line styles can enter the bag for quotation", () => {
  const unpriced = decideBag({ productRef: "R027", kind: "line", size: "M", launch: false, priced: false });
  const priced = decideBag({ productRef: "R027", kind: "line", size: "M", launch: false, priced: true });
  const bare = decideBag({ productRef: "ms-runner-1101-butter", kind: "runner", size: "", launch: true });
  const pair = decideBag({ productRef: "ms-runner-1101-butter", kind: "runner", size: "9", launch: true });
  assert.equal(unpriced.ok, false);
  assert.equal(priced.ok, true);
  assert.equal(bare.ok, false);
  assert.equal(pair.ok, true);
  const first = addToBag(emptyBag(), [unpriced, bare, pair]);
  assert.deepEqual(first.added, ["ms-runner-1101-butter"]);
  assert.equal(first.blocked.length, 2);
  const withLine = addToBag(first.bag, [priced], { kind: "line", color: "Cobalt" });
  assert.deepEqual(withLine.added, ["R027"]);
  const second = addToBag(withLine.bag, [pair]);
  assert.deepEqual(second.added, []);
  assert.deepEqual(second.alreadyThere, ["ms-runner-1101-butter"]);
  assert.equal(second.bag.items.length, 2);
});

test("removing one jersey colourway leaves the other colourway in the bag", () => {
  const bag = {
    version: 1 as const,
    items: [
      { productId: "R010", kind: "line" as const, size: "M", qty: 1, color: "Sand" },
      { productId: "R010", kind: "line" as const, size: "M", qty: 1, color: "Blue" },
    ],
  };
  const next = removeBagItem(bag, "R010", "M", "line", "Sand");
  assert.equal(next.items.length, 1);
  assert.equal(next.items[0]?.color, "Blue");
});

test("a corrupt or old closet record opens empty", () => {
  assert.equal(readJson("nope", emptyCloset(), 1).pieces.length, 0);
  assert.equal(readJson(JSON.stringify({ version: 0, pieces: [{ productRef: "R027" }] }), emptyCloset(), 1).pieces.length, 0);
  const store = memory();
  store.setItem("ms.closet.v1", "{");
  assert.equal(loadCloset(store).pieces.length, 0);
});
