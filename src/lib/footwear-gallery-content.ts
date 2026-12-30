import { runner1212Colors } from "@/lib/launch-assortment";
import { collectionSetHref } from "@/lib/collection-sets";
import { footwearOrderById, footwearVariantId } from "@/lib/footwear-orders";
import { houseProductById } from "@/lib/house-catalogue";
import { seriesStory } from "@/lib/series-story";
import type { GalleryModel } from "@/lib/footwear-gallery";

type Model = GalleryModel["id"];
type Piece = readonly [id: string, color: string];
type DraftLook = {
  pieces: readonly Piece[];
  editorial?: { src: string; alt: string };
};
type ColorwayDraft = { shoeId: string; looks: readonly DraftLook[] };

/** Approved founder words; draft content only until the static gallery is approved. */
export const GALLERY_FOUNDER_COPY = {
  "1212": { text: "A sweeping line connects the mesh upper to the sculpted sole. Choose from seven colors, each made to order." },
  "1101": { text: seriesStory("1101").quote },
  genesis: { text: "Genesis is a coming into being. Each color is a step into the unknown beauty of creation." },
  "saint-fold": {
    text: "Saint Fold is the companion to the Saint Fold set. Its mark is one continuous voice, a procession walked together in unity and in faith.",
    link: { label: "Explore the Saint Fold Set", href: collectionSetHref("saint-fold", "Ink Slate") },
  },
} as const;

const draft = (shoeId: string, pieces: readonly Piece[], editorial?: DraftLook["editorial"]): ColorwayDraft =>
  ({ shoeId, looks: [{ pieces, ...(editorial ? { editorial } : {}) }] });

/** Only exact-shoe editorial frames are attached; no inferred or mismatched outfit imagery. */
export const GALLERY_LOOK_DRAFTS = {
  "1212": Object.fromEntries(runner1212Colors.map(color => [color, {
    shoeId: footwearVariantId("sculpted-runner-black-bone", color), looks: [],
  }])),
  "1101": {
    "Taupe": draft("ms-runner-1101-taupe", [["forerunner-jacket","Camel"],["forerunner-trouser","Camel"]], { src: "/house-products/forerunner/made-saint-pleated-cashmere-wool-trouser-camel-coast.webp", alt: "Forerunner in Camel with 1101 in Taupe — Look 06" }),
    "Brown Mesh": draft("ms-runner-1101-butter", [["tonal-leisure-jacket","Olive"],["tonal-leisure-trouser","Olive"],["fine-gauge-roll-neck","Butter"]]),
    "Teal": draft("ms-runner-1101-teal", [["fine-gauge-roll-neck","Graphite"],["tonal-leisure-trouser","Carbon"]]),
    "Navy": draft("ms-runner-1101-navy", [["open-weave-polo","Navy"],["saint-fold-trouser","Ink Slate"]]),
    "Blush": draft("ms-runner-1101-blush", [["fine-gauge-roll-neck","Graphite"],["relaxed-trouser","Dusty Rose"]]),
    "Onyx": draft("ms-runner-1101-onyx", [["gabriel-denim","Washed Black"],["black-crushed-nylon-trouser","Black"]]),
  },
  "genesis": {
    "Butter Yellow": draft(footwearVariantId("0101-genesis-leather", "Butter Yellow"), [["fine-gauge-roll-neck","Butter"],["tonal-leisure-trouser","Olive"]]),
    "Vintage Black": draft(footwearVariantId("0101-genesis-leather", "Vintage Black"), [["tonal-leisure-jacket","Carbon"],["tonal-leisure-trouser","Carbon"],["fine-gauge-roll-neck","Graphite"]]),
    "Oxblood": draft(footwearVariantId("0101-genesis-leather", "Oxblood"), [["saint-fold-jacket","Ivory Oxblood"],["saint-fold-trouser","Ivory Oxblood"]]),
    "Midnight Navy": draft(footwearVariantId("0101-genesis-leather", "Midnight Navy"), [["saint-fold-jacket","Ink Slate"],["saint-fold-trouser","Ink Slate"]]),
    "Onyx / Ivory": draft(footwearVariantId("0101-genesis-textile", "Onyx / Ivory"), [["fine-gauge-roll-neck","Butter"],["column-trouser","Black"]]),
  },
  "saint-fold": {
    "Santorini Navy": draft(footwearVariantId("saint-fold-sneaker", "Santorini Navy"), [["saint-fold-jacket","Ink Slate"],["saint-fold-trouser","Ink Slate"]]),
    Espresso: { shoeId: footwearVariantId("saint-fold-sneaker", "Espresso"), looks: [
      { pieces: [["saint-fold-jacket","Olive Cacao"],["saint-fold-trouser","Olive Cacao"]] },
      { pieces: [["forerunner-jacket","Camel"],["forerunner-trouser","Camel"]], editorial: { src: "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-front-worn.webp", alt: "Forerunner in Camel with Saint Fold in Espresso — Look 04" } },
    ] },
  },
} satisfies Record<Model, Record<string, ColorwayDraft>>;

/** Resolve prices and availability from the existing catalogue, never hardcoded totals.
 * Unavailable looks are omitted; nearest-tone replacement belongs to the later look-builder gate.
 */
export function galleryLookDrafts(model: Model, color: string) {
  const entry = (GALLERY_LOOK_DRAFTS[model] as Record<string, ColorwayDraft>)[color];
  if (!entry) return [];
  const shoe = footwearOrderById(entry.shoeId);
  if (!shoe?.available) return [];
  return entry.looks.flatMap((look) => {
    const pieces = [{ id: shoe.id, name: shoe.name, color, priceUsd: shoe.usd }];
    for (const [id, tone] of look.pieces) {
      const product = houseProductById(id);
      if (!product || product.status === "development" || !product.colors.includes(tone) || product.priceUsd == null) return [];
      pieces.push({ id, name: product.name, color: tone, priceUsd: product.priceUsd });
    }
    return [{ pieces, totalUsd: pieces.reduce((sum, piece) => sum + piece.priceUsd, 0), editorial: look.editorial }];
  });
}
