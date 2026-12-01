/**
 * Decides what the order confirmation page may say. Pure, so it can be tested without
 * Stripe: the page passes in the Stripe lookup and the reservation store.
 *
 * "paid" is only returned when Stripe itself reports the session paid for this exact
 * reservation, or when the signed webhook has already marked the reservation paid.
 * A `session_id` in the URL proves nothing on its own.
 */
export type ConfirmationState = "paid" | "unpaid" | "unverified" | "requested" | "interest" | "unknown";

export type ConfirmationDeps = {
  stripeEnabled: () => boolean;
  getCheckout: (sessionId: string) => Promise<{ payment_status: string; metadata?: Record<string, string> }>;
  findReservation: (id: string) => Promise<{ kind: string; status: string } | undefined>;
};

export async function confirmationState(
  input: { reservationId?: string; sessionId?: string },
  deps: ConfirmationDeps,
): Promise<ConfirmationState> {
  const reservationId = input.reservationId?.trim() || "";
  const sessionId = input.sessionId?.trim() || "";
  const reservation = reservationId ? await deps.findReservation(reservationId).catch(() => undefined) : undefined;

  if (reservation?.status === "paid") return "paid";

  if (sessionId) {
    if (!reservationId || !deps.stripeEnabled()) return "unverified";
    try {
      const session = await deps.getCheckout(sessionId);
      if (session.metadata?.reservation !== reservationId) return "unverified";
      return session.payment_status === "paid" ? "paid" : "unpaid";
    } catch {
      return "unverified";
    }
  }

  if (reservation) {
    if (reservation.kind === "request") return "requested";
    return reservation.kind === "waitlist" ? "interest" : "unpaid";
  }
  return "unknown";
}
