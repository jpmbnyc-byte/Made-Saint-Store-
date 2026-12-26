import { withStore } from "@/lib/api-store";
import { wornStore } from "@/lib/worn/store";

export const dynamic = "force-dynamic";
async function handleGET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const image = /^[a-f0-9]{32}$/.test(id) ? await wornStore().image(id) : null;
  if (!image) return new Response("Not found.", { status: 404 });
  return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable", "X-Robots-Tag": "noindex" } });
}
export const GET = withStore(handleGET);
