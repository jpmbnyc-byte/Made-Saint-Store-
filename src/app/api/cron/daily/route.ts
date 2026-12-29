import { NextResponse, type NextRequest } from "next/server";
import { alertRecipients, sendMail, summaryMail } from "@/lib/house-mail";
import { listCommissions } from "@/lib/commissions";
import { listReservations } from "@/lib/preorders";

export const dynamic = "force-dynamic";

/** Vercel calls this each morning. It writes to the house only when something came in. */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const since = Date.now() - 24 * 60 * 60 * 1000;
  const [wardrobe, footwear] = await Promise.all([listCommissions(), listReservations()]);
  const items = [
    ...wardrobe.map((r) => ({ ...r, kind: "Private Wardrobe" })),
    ...footwear.map((r) => ({ ...r, kind: r.kind === "waitlist" ? "Interest" : "Footwear" })),
  ].filter((r) => Date.parse(r.createdAt) >= since);
  const sent = items.length > 0 && (await sendMail(summaryMail(items, alertRecipients(), new Date().toISOString().slice(0, 10))));
  return NextResponse.json({ requests: items.length, sent });
}
