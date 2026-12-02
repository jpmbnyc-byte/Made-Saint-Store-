import { notFound, permanentRedirect } from "next/navigation";
import { WARDROBE_PIECES, lookForPiece, lookHref } from "@/lib/pieces";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return WARDROBE_PIECES.map((piece) => ({ slug: piece.slug }));
}

/** Pieces are presented within their look; old piece URLs land there. */
export default async function PiecePage({ params }: Props) {
  const look = lookForPiece((await params).slug);
  if (!look) notFound();
  permanentRedirect(lookHref(look.slug));
}
