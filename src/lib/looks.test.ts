import assert from "node:assert/strict";
import test from "node:test";
import { LOOKS, OCCASIONS, offerFor, orderTotal, resolvePiece } from "./looks";

test("looks price only orderable pairs; archived runners carry no price", () => {
  for (const look of LOOKS) {
    assert.ok(OCCASIONS.some((occasion) => occasion.id === look.occasion), look.id);
    for (const piece of look.pieces) {
      resolvePiece(piece.id);
      const offer = offerFor(piece.id);
      if (!piece.shown) assert.notEqual(offer.kind, "commission", `${look.id} offers ${piece.id} beside the photograph`);
    }
  }

  assert.equal(orderTotal(LOOKS.find((look) => look.id === "arrival")!), 0);
  assert.equal(orderTotal(LOOKS.find((look) => look.id === "off-duty")!), 0);
  assert.equal(orderTotal(LOOKS.find((look) => look.id === "transit")!), 0);
  assert.equal(orderTotal(LOOKS.find((look) => look.id === "course")!), 0);
  assert.equal(orderTotal(LOOKS.find((look) => look.id === "saint-john")!), 0);

  assert.equal(offerFor("rn02").kind, "archive");
  assert.equal(offerFor("rn01").kind, "archive");
  assert.equal(offerFor("p01").kind, "commission");
  // Every runner series is archived, so no look carries a price.
  assert.equal(LOOKS.reduce((sum, look) => sum + orderTotal(look), 0), 0);
});
