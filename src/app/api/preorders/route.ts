import { NextResponse, type NextRequest } from "next/server";
import { CAMPAIGN, SIZES, campaignStatus, offerLine, productById } from "@/lib/business";
import { createReservation, listReservations, tally, updateReservation } from "@/lib/preorders";
import { createCheckout, stripeEnabled } from "@/lib/stripe";
import { isAdmin } from "@/lib/admin";
import { siteOrigin } from "@/lib/site";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function GET(req: NextRequest) {
  const rows = await listReservations();
  const body: Record<string, unknown> = { ...tally(rows), threshold: CAMPAIGN.threshold, status: campaignStatus(), payments: stripeEnabled() && process.env.LEGACY_CHECKOUT_ENABLED === "1" ? "stripe" : "mock" };
  if (isAdmin(req.nextUrl.searchParams.get("token"))) body.reservations = rows;
  return NextResponse.json(body);
}

export async function POST(req: NextRequest) {
  let input: { kind?: string; productId?: string; size?: string; email?: string; name?: string; note?: string };
  try {
    input = await req.json();
  } catch {
    return NextResponse.json({ error: "Send the reservation as JSON." }, { status: 400 });
  }
  if (!input || typeof input !== "object") return NextResponse.json({error:"Invalid request."},{status:400});
  const product = productById(typeof input.productId === "string" ? input.productId : "");
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase().slice(0,160) : "";
  const name = typeof input.name === "string" ? input.name.trim().slice(0,120) || undefined : undefined;
  const note = typeof input.note === "string" ? input.note.trim().slice(0, 400) || undefined : undefined;
  if (!product) return NextResponse.json({ error: "That colorway does not exist." }, { status: 400 });
  if (!EMAIL.test(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });

  if (input.kind === "waitlist" || !product.launch) {
    const r = await createReservation({ kind: "waitlist", productId: product.id, email, name, note, amountUsd: 0, status: "reserved" });
    return NextResponse.json({ ok: true, mode: "waitlist", id: r.id });
  }

  if (!SIZES.includes(input.size as (typeof SIZES)[number])) return NextResponse.json({ error: "Choose a size." }, { status: 400 });

  // Legacy products require an individually confirmed quotation; no direct payment until production is approved.
  if (process.env.LEGACY_CHECKOUT_ENABLED !== "1") {
    const r = await createReservation({ kind: "waitlist", productId: product.id, size: input.size, email, name, note, amountUsd: 0, status: "reserved" });
    return NextResponse.json({ ok: true, mode: "enquiry", id: r.id, redirect: `/shop/confirmed?r=${r.id}&product=${encodeURIComponent(product.id)}&size=${encodeURIComponent(input.size ?? "")}` });
  }
  const amountUsd = product.usd * CAMPAIGN.depositShare;

  if (!stripeEnabled()) {
    const r = await createReservation({ kind: "preorder", productId: product.id, size: input.size, email, name, note, amountUsd, status: "reserved" });
    return NextResponse.json({ ok: true, mode: "mock", id: r.id, redirect: `/shop/confirmed?r=${r.id}` });
  }

  const r = await createReservation({ kind: "preorder", productId: product.id, size: input.size, email, name, note, amountUsd, status: "pending" });
  try {
    const base = siteOrigin(req);
    const session = await createCheckout({
      reservationId: r.id,
      name: `MADE SAiNT ${product.name}, US ${input.size}`,
      description: offerLine(product.series),
      amountUsd,
      image: base + product.image,
      email,
      successUrl: `${base}/shop/confirmed?r=${r.id}&session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${base}/shop?cancelled=${product.id}`,
    });
    await updateReservation(r.id, { stripeSession: session.id });
    return NextResponse.json({ ok: true, mode: "stripe", id: r.id, redirect: session.url });
  } catch (e) {
    await updateReservation(r.id, { status: "cancelled" });
    return NextResponse.json({ error: "Checkout could not start. Please contact Client Services." }, { status: 502 });
  }
}
