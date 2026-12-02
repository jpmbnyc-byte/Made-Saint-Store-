import "server-only";
import { randomBytes } from "node:crypto";
import path from "node:path";
import type { CommissionDraft, CommissionReview } from "@/lib/commission";
import { recordStore } from "@/lib/record-store";

export type CommissionRecord = CommissionDraft &
  CommissionReview & {
    id: string;
    lookName: string;
    pieceNames: string[];
    lineName: string;
    createdAt: string;
  };

const store = recordStore<CommissionRecord>(
  "commissions",
  process.env.COMMISSION_DB ?? path.join(process.cwd(), "data", "commissions.json"),
);

export const listCommissions = () => store.list();

export function createCommission(input: Omit<CommissionRecord, "id" | "createdAt">) {
  return store.insert(() => ({
    ...input,
    id: `MC-${randomBytes(4).toString("hex").toUpperCase()}`,
    createdAt: new Date().toISOString(),
  }));
}
