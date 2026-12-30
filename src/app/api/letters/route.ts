import { NextResponse, type NextRequest } from "next/server";
import { joinLetters, mailReady } from "@/lib/house-mail";

export const dynamic = "force-dynamic";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Joins the house letters. Only ever called by someone typing their own address and pressing the button. */
export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as { email?: unknown; company?: unknown };
  // A field people never see. Only a script fills it in.
  if (body.company) return NextResponse.json({ ok: true });
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 160) : "";
  if (!EMAIL.test(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  if (!mailReady()) return NextResponse.json({ error: "We can’t add you just now. Please try again later." }, { status: 503 });
  try {
    await joinLetters(email);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Letters sign-up failed:", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "We can’t add you just now. Please try again later." }, { status: 502 });
  }
}
