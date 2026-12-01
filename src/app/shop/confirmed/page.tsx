import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { offerLine, productById } from "@/lib/business";
import { findReservation } from "@/lib/preorders";
import { getCheckout, stripeEnabled } from "@/lib/stripe";
import { confirmationState, type ConfirmationState } from "@/lib/payment-verify";
import { ShopFooter, ShopHeader } from "@/components/shop/chrome";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Order status", robots: { index: false, follow: false } };

const STATE_COPY: Record<Exclude<ConfirmationState, "unknown">, { kicker: string; heading: string; payment: string; body: string }> = {
  paid: {
    kicker: "Payment confirmed",
    heading: "Thank you.",
    payment: "Confirmed",
    body: "Your payment has been verified. Client Services will confirm production and your estimated delivery window by email.",
  },
  unpaid: {
    kicker: "Payment not completed",
    heading: "Your payment is not complete.",
    payment: "Not completed",
    body: "Stripe has not confirmed this payment, so your order has not been placed. If you were charged, contact Client Services and we will resolve it.",
  },
  unverified: {
    kicker: "Awaiting verification",
    heading: "Thank you.",
    payment: "Not yet verified",
    body: "We could not verify this payment just now, so it is not confirmed on this page. Your Stripe receipt and our confirmation email are the record. Client Services can help with any question.",
  },
  requested: {
    kicker: "Order request received",
    heading: "Thank you.",
    payment: "Not yet requested",
    body: "Client Services will confirm your size, total price and estimated delivery window, then send a secure payment link. Nothing has been charged. Production begins once payment is confirmed.",
  },
  interest: {
    kicker: "Interest recorded",
    heading: "Thank you.",
    payment: "No payment taken",
    body: "Your interest has been sent to MADE SAiNT. Nothing has been charged and nothing is held. We will be in touch.",
  },
};

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function Confirmed({ searchParams }: { searchParams: Search }) {
  const sp = await searchParams;
  const reservationId = one(sp.r);
  const state = await confirmationState(
    { reservationId, sessionId: one(sp.session_id) },
    { stripeEnabled, getCheckout, findReservation },
  );
  const reservation = reservationId ? await findReservation(reservationId).catch(() => undefined) : undefined;
  const product = productById(reservation?.productId ?? one(sp.product));
  const size = reservation?.size ?? one(sp.size);

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-[#1c1a17]">
      <ShopHeader />
      <main className="mx-auto max-w-[1000px] px-5 py-16 md:px-8">
        {state === "unknown" ? (
          <div className="py-20 text-center">
            <h1 className="font-serif text-5xl">We could not find that order</h1>
            <p className="mt-4 text-sm text-[#1c1a17]/65">If you completed a payment, your Stripe receipt is the record. Client Services can help.</p>
            <Link href="/wardrobe#introduction" className="mt-8 inline-block border-b border-[#1c1a17] pb-1 text-[11px] tracking-[0.18em] uppercase">
              Contact Client Services
            </Link>
          </div>
        ) : (
          <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr]">
            {product && (
              <div className="relative aspect-[2/3] overflow-hidden bg-[#ebebeb]">
                <Image src={product.image} alt={product.name} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
              </div>
            )}
            <div>
              <p className="text-sm text-[#1c1a17]/60">{STATE_COPY[state].kicker}</p>
              <h1 className="mt-4 font-serif text-5xl leading-[1.02] md:text-6xl">{STATE_COPY[state].heading}</h1>
              <dl className="mt-8 divide-y divide-[#1c1a17]/12 border-y border-[#1c1a17]/12 text-sm">
                {[
                  ["Piece", product?.name ?? "As recorded"],
                  ["Size", size ? `US ${size}` : "As selected"],
                  ["Reference", reservationId || "We will confirm by email"],
                  ["Payment", STATE_COPY[state].payment],
                  ["Status", product ? offerLine(product.series) : "Recorded"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 py-3">
                    <dt className="text-[#1c1a17]/55">{k}</dt>
                    <dd className="text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-sm leading-relaxed text-[#1c1a17]/70">{STATE_COPY[state].body}</p>
              <Link href="/collection" className="mt-8 inline-block border-b border-[#1c1a17] pb-1 text-[11px] tracking-[0.18em] uppercase">
                Return to the collection
              </Link>
            </div>
          </div>
        )}
      </main>
      <ShopFooter />
    </div>
  );
}
