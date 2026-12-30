import { withStore } from "@/lib/api-store";
import { after, NextResponse, type NextRequest } from "next/server";
import { alertMail, alertRecipients, sendMail } from "@/lib/house-mail";
import { footwearOrderById } from "@/lib/footwear-orders";
import { markPaid, updateReservation } from "@/lib/preorders";
import { verifyWebhook } from "@/lib/stripe";

export const dynamic = "force-dynamic";

type Event = { type: string; data: { object: { id: string; payment_status?: string; metadata?: { reservation?: string } } } };

async function handlePOST(req: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "STRIPE_WEBHOOK_SECRET is not set." }, { status: 501 });
  const payload = await req.text();
  if (!verifyWebhook(payload, req.headers.get("stripe-signature"), secret)) {
    return NextResponse.json({ error: "Bad signature." }, { status: 400 });
  }
  const event = JSON.parse(payload) as Event;
  const obj = event.data.object;
  const id = obj.metadata?.reservation;
  if (id) {
    if (event.type === "checkout.session.completed" && obj.payment_status === "paid") {
      const paid = await markPaid(id, obj.id);
      if (paid) after(() => sendMail(alertMail({ id: paid.id, kind: "Payment received", name: paid.name, email: paid.email, rows: [["Piece", footwearOrderById(paid.productId)?.name], ["Size", paid.size ? `US ${paid.size}` : ""], ["Paid", `$${paid.amountUsd}`]] }, alertRecipients())));
    }
    if (event.type === "checkout.session.expired") await updateReservation(id, { status: "cancelled" });
  }
  return NextResponse.json({ received: true });
}

export const POST = withStore(handlePOST);
