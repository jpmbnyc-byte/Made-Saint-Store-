import { withStore } from "@/lib/api-store";
import { after, NextResponse, type NextRequest } from "next/server";
import { announce } from "@/lib/house-mail";
import { CAMPAIGN, SIZES } from "@/lib/business";
import { footwearOrderById } from "@/lib/footwear-orders";
import { createReservation, findReservation, listReservations, tally, updateReservation } from "@/lib/preorders";
import { createCheckout, stripeEnabled } from "@/lib/stripe";
import { isAdmin } from "@/lib/admin";
import { siteOrigin } from "@/lib/site";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** House-only: counts and records. Production tallies are not published. */
async function handleGET(req: NextRequest) {
  if (!isAdmin(req.nextUrl.searchParams.get("token"))) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
  const rows = await listReservations();
  return NextResponse.json({ ...tally(rows), reservations: rows });
}

async function handlePOST(req: NextRequest) {
  let input: { kind?: string; productId?: string; size?: string; email?: string; name?: string; note?: string };
  try {
    input = await req.json();
  } catch {
    return NextResponse.json({ error: "Send the reservation as JSON." }, { status: 400 });
  }
  const product = footwearOrderById(input.productId ?? "");
  const email = (input.email ?? "").trim().toLowerCase();
  const name = (input.name ?? "").trim().slice(0, 120) || undefined;
  const note = typeof input.note === "string" ? input.note.trim().slice(0, 400) || undefined : undefined;
  if (!product) return NextResponse.json({ error: "That colorway does not exist." }, { status: 400 });
  if (!EMAIL.test(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });

  const tell = (r: { id: string }, kind: string, interest = false) => after(() => announce({
    id: r.id, kind, name, email, interest,
    rows: [["Piece", product.name], ["Size", input.size ? `US ${input.size}` : ""], ["Price", interest ? "" : `$${product.usd}`], ["Note", note]],
    clientRows: [["Piece", product.name], ["Size", SIZES.includes(input.size as (typeof SIZES)[number]) ? `US ${input.size}` : ""], ["Price", interest ? "" : `$${product.usd}, before tax and delivery`]],
  }));

  // Interest only. Stored as kind "waitlist" so existing records keep their meaning. No payment, no hold.
  if (input.kind === "waitlist" || input.kind === "interest" || !product.available) {
    const r = await createReservation({ kind: "waitlist", productId: product.id, email, name, note, amountUsd: 0, status: "reserved" });
    tell(r, "Footwear interest", true);
    return NextResponse.json({ ok: true, mode: "interest", id: r.id });
  }

  if (!SIZES.includes(input.size as (typeof SIZES)[number])) return NextResponse.json({ error: "Choose a size." }, { status: 400 });

  // Order by request: Client Services confirms size, total price and delivery, then sends a
  // secure payment link. No card is charged on the site unless LEGACY_CHECKOUT_ENABLED is set.
  if (process.env.LEGACY_CHECKOUT_ENABLED !== "1") {
    const r = await createReservation({ kind: "request", productId: product.id, size: input.size, email, name, note, amountUsd: product.usd, status: "reserved" });
    tell(r, "Footwear order request");
    return NextResponse.json({ ok: true, mode: "request", id: r.id, redirect: `/shop/confirmed?r=${r.id}` });
  }
  const amountUsd = product.usd * CAMPAIGN.depositShare;

  if (!stripeEnabled()) {
    const r = await createReservation({ kind: "preorder", productId: product.id, size: input.size, email, name, note, amountUsd, status: "reserved" });
    tell(r, "Footwear order request");
    return NextResponse.json({ ok: true, mode: "unpaid", id: r.id, redirect: `/shop/confirmed?r=${r.id}` });
  }

  const r = await createReservation({ kind: "preorder", productId: product.id, size: input.size, email, name, note, amountUsd, status: "pending" });
  try {
    const base = siteOrigin(req);
    const session = await createCheckout({
      reservationId: r.id,
      name: `MADE SAiNT ${product.name}, US ${input.size}`,
      description: product.offer,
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
    return NextResponse.json({ error: e instanceof Error ? e.message : "Checkout could not start." }, { status: 502 });
  }
}

/** Check availability without creating an order or returning customer records. */
export async function HEAD() {
  try {
    await findReservation("order-service-readiness");
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 503 });
  }
}

export const GET = withStore(handleGET);

export const POST = withStore(handlePOST);
