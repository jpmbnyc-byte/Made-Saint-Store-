import { withStore } from "@/lib/api-store";
import { after, NextResponse, type NextRequest } from "next/server";
import { announce } from "@/lib/house-mail";
import { isAdmin } from "@/lib/admin";
import { parseCommission, reviewCommission } from "@/lib/commission";
import { createCommission, listCommissions } from "@/lib/commissions";
import { capsuleBySlug, capsuleOutfit } from "@/lib/capsules";
import { lineByRef } from "@/lib/line";
import { customerName, lookBySlug } from "@/lib/line-shop";
import { lookById } from "@/lib/looks";
import { pieceById } from "@/lib/private-client";

export const dynamic = "force-dynamic";

async function handleGET(req: NextRequest) {
  if (!isAdmin(req.nextUrl.searchParams.get("token"))) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
  return NextResponse.json({ commissions: await listCommissions() });
}

async function handlePOST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Send the commission as JSON." }, { status: 400 });
  }
  const parsed = parseCommission(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const draft = parsed.value;
  const look = draft.lookId ? lookById(draft.lookId) : undefined;
  const cast = draft.collectionLook ? lookBySlug(draft.collectionLook) : undefined;
  const capsule = draft.capsuleSlug ? capsuleBySlug(draft.capsuleSlug) : undefined;
  const line = draft.lineRef ? lineByRef(draft.lineRef) : undefined;
  const pieces = draft.pieceIds.map((id) => pieceById(id)!);
  const review = reviewCommission(draft.fit);
  const lineLabel = line
    ? [line.ref, customerName(line), draft.lineColor, draft.lineSize ? `size ${draft.lineSize}` : ""]
        .filter(Boolean)
        .join(" · ")
    : "";
  const capsuleLabel = capsule
    ? `Capsule ${capsule.number} · ${capsule.title} · ${draft.capsuleSide === "women" ? "Women" : "Men"}`
    : "";
  const record = await createCommission({
    ...draft,
    ...review,
    lookName: capsuleLabel || (cast ? cast.title : look?.name ?? ""),
    pieceNames: [
      ...pieces.map((piece) => piece.name),
      ...(capsule && draft.capsuleSide ? [capsuleOutfit(capsule, draft.capsuleSide)] : []),
      ...draft.matchingPieces,
    ],
    lineName: lineLabel,
  });
  const chosen = [record.lookName, record.lineName, ...record.pieceNames].filter(Boolean).join("\n");
  after(() => announce({
    id: record.id, kind: "Private Wardrobe request", name: record.name, email: record.email,
    rows: [["Pieces", chosen], ["Note", record.note], ["Delivery to", record.settings], ["Dates", record.desiredDates], ["Ordering for", record.role === "stylist" ? "Someone else" : ""], ["Fit help", record.remoteFitting ? "Asked for" : ""]],
    // Free text a client typed is never mailed back out.
    clientRows: [["Pieces", [record.lookName, record.lineName, ...pieces.map((piece) => piece.name)].filter(Boolean).join("\n")]],
  }));
  return NextResponse.json({ ok: true, id: record.id });
}

export const GET = withStore(handleGET);

export const POST = withStore(handlePOST);
