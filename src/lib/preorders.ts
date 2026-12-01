import "server-only";
import { randomBytes } from "node:crypto";
import path from "node:path";
import { recordStore } from "@/lib/record-store";

/**
 * Footwear records: order requests, payments and registered interest. Stored in Postgres
 * when DATABASE_URL is set (see record-store.ts).
 */
export type Reservation = {
  id: string;
  /** request: an order request awaiting confirmation and a payment link. preorder: card checkout. waitlist: interest only. */
  kind: "request" | "preorder" | "waitlist";
  productId: string;
  size?: string;
  email: string;
  name?: string;
  /** Optional sizing note or message from the enquiry form. */
  note?: string;
  amountUsd: number;
  /** reserved: recorded without payment (no Stripe key). pending: sent to Stripe. paid: Stripe confirmed. */
  status: "reserved" | "pending" | "paid" | "refunded" | "cancelled";
  number?: number;
  stripeSession?: string;
  createdAt: string;
  paidAt?: string;
};

const store = recordStore<Reservation>("reservations", process.env.PREORDER_DB ?? path.join(process.cwd(), "data", "preorders.json"));

export const counts = (r: Reservation) => r.kind === "preorder" && r.status === "paid";

function nextNumber(rows: Reservation[], productId: string) {
  return rows.filter((r) => r.productId === productId && r.number).reduce((m, r) => Math.max(m, r.number ?? 0), 0) + 1;
}

export const listReservations = () => store.list();
export const findReservation = (id: string) => store.get(id);

export function createReservation(input: Omit<Reservation, "id" | "createdAt" | "number">) {
  return store.insert((rows) => {
    const r: Reservation = {
      ...input,
      id: `MS-${randomBytes(4).toString("hex").toUpperCase()}`,
      createdAt: new Date().toISOString(),
    };
    if (counts(r)) r.number = nextNumber(rows, r.productId);
    return r;
  });
}

export function updateReservation(id: string, patch: Partial<Reservation>) {
  return store.update(id, (r) => {
    Object.assign(r, patch);
  });
}

/** Idempotent: a webhook and the confirmation page may both report the same payment. */
export function markPaid(id: string, session?: string) {
  return store.update(id, (r, rows) => {
    if (r.status !== "paid") {
      r.status = "paid";
      r.paidAt = new Date().toISOString();
      if (session) r.stripeSession = session;
      r.number ??= nextNumber(rows, r.productId);
    }
  });
}

export type Tally = { pairs: Record<string, number>; waitlist: Record<string, number>; bySize: Record<string, Record<string, number>> };

export function tally(rows: Reservation[]): Tally {
  const t: Tally = { pairs: {}, waitlist: {}, bySize: {} };
  for (const r of rows) {
    if (counts(r)) {
      t.pairs[r.productId] = (t.pairs[r.productId] ?? 0) + 1;
      const s = (t.bySize[r.productId] ??= {});
      if (r.size) s[r.size] = (s[r.size] ?? 0) + 1;
    } else if (r.kind === "waitlist" && r.status !== "cancelled") {
      t.waitlist[r.productId] = (t.waitlist[r.productId] ?? 0) + 1;
    }
  }
  return t;
}
