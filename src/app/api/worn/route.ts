import { after, NextResponse } from "next/server";
import { withStore } from "@/lib/api-store";
import { clientOf, makeWorn, readRequest, wornConfigured, wornId, wornMissing } from "@/lib/worn/make";
import { wornStore } from "@/lib/worn/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 300;

/** `show` is false on the live site until the service is set up, so clients never meet a door that doesn't open. */
export async function GET(request: Request) {
  const live = process.env.VERCEL_ENV === "production";
  if (!wornConfigured()) return NextResponse.json({ show: !live, open: false, left: 0, ...(live ? {} : { missing: wornMissing() }) });
  try {
    const state = await wornStore().state(clientOf(request));
    return NextResponse.json({ show: true, ...state });
  } catch (e) {
    console.error("worn state:", e);
    return NextResponse.json({ show: !live, open: false, left: 0, ...(live ? {} : { missing: ["DATABASE_URL is set, but the database did not answer"] }) });
  }
}

const SAID = {
  "client-limit": "That’s three pictures today. Looks you’ve already seen still open, and three more are yours tomorrow.",
  "house-limit": "The dressing room is full for today. It opens again tomorrow.",
} as const;
async function handlePOST(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  const req = readRequest(await request.json().catch(() => null));
  if (!req) return NextResponse.json({ error: "That look can’t be shown. Compose it again and try once more." }, { status: 400 });
  if (!wornConfigured()) return NextResponse.json({ error: "The dressing room isn’t open yet." }, { status: 503 });
  const id = wornId(req), claim = await wornStore().claim(id, clientOf(request));
  if (claim === "client-limit" || claim === "house-limit") return NextResponse.json({ error: SAID[claim], limit: true }, { status: 429 });
  if (claim === "claimed") after(() => makeWorn(id, req));
  return NextResponse.json({ id, status: claim === "ready" ? "ready" : "working" }, { status: claim === "ready" ? 200 : 202 });
}
export const POST = withStore(handlePOST);
