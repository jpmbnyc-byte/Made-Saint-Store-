import { test } from "node:test";
import assert from "node:assert/strict";
import { confirmationState, type ConfirmationDeps } from "@/lib/payment-verify";

const deps = (over: Partial<ConfirmationDeps> = {}): ConfirmationDeps => ({
  stripeEnabled: () => true,
  getCheckout: async () => ({ payment_status: "paid", metadata: { reservation: "r1" } }),
  findReservation: async () => undefined,
  ...over,
});

test("a session_id alone never confirms payment", async () => {
  assert.equal(await confirmationState({ sessionId: "cs_1" }, deps()), "unverified");
  assert.equal(await confirmationState({ reservationId: "r1", sessionId: "cs_1" }, deps({ stripeEnabled: () => false })), "unverified");
});

test("payment is confirmed only when Stripe reports this reservation paid", async () => {
  assert.equal(await confirmationState({ reservationId: "r1", sessionId: "cs_1" }, deps()), "paid");
  assert.equal(
    await confirmationState({ reservationId: "r1", sessionId: "cs_1" }, deps({ getCheckout: async () => ({ payment_status: "unpaid", metadata: { reservation: "r1" } }) })),
    "unpaid",
  );
  assert.equal(
    await confirmationState({ reservationId: "r2", sessionId: "cs_1" }, deps()),
    "unverified",
    "a paid session for another reservation must not confirm this one",
  );
  assert.equal(
    await confirmationState({ reservationId: "r1", sessionId: "cs_1" }, deps({ getCheckout: async () => { throw new Error("network"); } })),
    "unverified",
  );
});

test("a webhook-confirmed reservation is paid; interest and unknown records are not", async () => {
  assert.equal(await confirmationState({ reservationId: "r1" }, deps({ findReservation: async () => ({ kind: "preorder", status: "paid" }) })), "paid");
  assert.equal(await confirmationState({ reservationId: "r1" }, deps({ findReservation: async () => ({ kind: "waitlist", status: "reserved" }) })), "interest");
  assert.equal(await confirmationState({ reservationId: "r1" }, deps({ findReservation: async () => ({ kind: "preorder", status: "pending" }) })), "unpaid");
  assert.equal(await confirmationState({ reservationId: "r1" }, deps({ findReservation: async () => ({ kind: "request", status: "reserved" }) })), "requested");
  assert.equal(await confirmationState({ reservationId: "nope" }, deps()), "unknown");
  assert.equal(await confirmationState({}, deps()), "unknown");
});
