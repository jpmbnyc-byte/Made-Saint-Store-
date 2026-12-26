import { NextResponse } from "next/server";
import { withStore } from "@/lib/api-store";
import { wornStore } from "@/lib/worn/store";

export const dynamic = "force-dynamic";
async function handleGET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const status = /^[a-f0-9]{32}$/.test(id) ? await wornStore().status(id) : null;
  return status ? NextResponse.json({ id, status }, { headers: { "Cache-Control": "no-store" } }) : NextResponse.json({ error: "Not found." }, { status: 404 });
}
export const GET = withStore(handleGET);
