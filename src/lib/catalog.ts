import { studioImage } from "./studio-image";
import { PRODUCTS, type Product } from "@/lib/business";

/** Approved store views. The overhead photograph is the pair. */
export type ViewId = "product" | "threequarter" | "reverse" | "detail" | "hero" | "study";

export type CatalogView = {
  id: ViewId;
  src: string;
  label: string;
  alt: string;
};

const overhead = (p: Product): CatalogView => ({
  id: "product",
  src: p.image,
  label: "Overhead",
  alt: `${p.name}, overhead`,
});

const worn = "Worn study. Not a client.";

const EXTRA: Record<string, CatalogView[]> = {
  "ms-runner-0106-rust-espresso": [
    { id: "threequarter", src: "/runners/0106/rust-espresso.webp", label: "Board", alt: "MADE SAiNT 0106 Runner — Rust / Espresso, product board" },
    { id: "reverse", src: "/runners/0106/rust-espresso-alt.webp", label: "Profile", alt: "MADE SAiNT 0106 Runner — Rust / Espresso, alternate board" },
    { id: "study", src: "/looks/set12/made-saint-straight-leg-corduroy-trouser-rust-worn.webp", label: "Worn", alt: `MADE SAiNT 0106 Runner — Rust / Espresso. ${worn}` },
  ],
  "ms-runner-0106-ochre-forest": [
    { id: "threequarter", src: "/runners/0106/ochre-forest.webp", label: "Board", alt: "MADE SAiNT 0106 Runner — Ochre / Forest, product board" },
  ],
  "ms-runner-0106-forest-stone": [
    { id: "threequarter", src: "/runners/0106/forest-stone.webp", label: "Board", alt: "MADE SAiNT 0106 Runner — Forest / Stone, product board" },
    { id: "study", src: "/looks/set12/made-saint-high-waisted-column-trouser-forest-worn.webp", label: "Worn", alt: `MADE SAiNT 0106 Runner — Forest / Stone. ${worn}` },
  ],
  "ms-runner-0106-cobalt-ivory": [
    { id: "threequarter", src: "/runners/0106/cobalt-ivory.webp", label: "Board", alt: "MADE SAiNT 0106 Runner — Cobalt / Ivory, product board" },
    { id: "study", src: "/looks/set12/made-saint-high-waisted-column-trouser-cobalt-worn.webp", label: "Worn", alt: `MADE SAiNT 0106 Runner — Cobalt / Ivory. ${worn}` },
  ],
  "ms-runner-0106-rose-taupe": [
    { id: "threequarter", src: "/runners/0106/rose-taupe.webp", label: "Board", alt: "MADE SAiNT 0106 Runner — Rose / Taupe, product board" },
    { id: "study", src: "/looks/set12/made-saint-knitted-trouser-centre-crease-warm-taupe-worn.webp", label: "Worn", alt: `MADE SAiNT 0106 Runner — Rose / Taupe. ${worn}` },
    { id: "study", src: "/looks/set12/made-saint-wide-leg-trouser-elasticated-waist-mauve-worn.webp", label: "Worn, polo", alt: `MADE SAiNT 0106 Runner — Rose / Taupe, with knit polo. ${worn}` },
  ],
  "ms-runner-0106-butter-sulphur": [
    { id: "threequarter", src: "/runners/0106/butter-sulphur.webp", label: "Board", alt: "MADE SAiNT 0106 Runner — Butter / Sulphur, product board" },
    { id: "study", src: "/looks/set12/made-saint-high-waisted-column-trouser-mustard-worn.webp", label: "Worn", alt: `MADE SAiNT 0106 Runner — Butter / Sulphur. ${worn}` },
    { id: "study", src: "/looks/set12/made-saint-straight-leg-fleece-trouser-bone-worn.webp", label: "Worn, bone", alt: `MADE SAiNT 0106 Runner — Butter / Sulphur, with bone leisure set. ${worn}` },
  ],
  "ms-runner-0106-midnight-pearl": [
    { id: "threequarter", src: "/runners/0106/midnight-pearl.webp", label: "Board", alt: "MADE SAiNT 0106 Runner — Midnight / Pearl, product board" },
    { id: "study", src: "/looks/set12/made-saint-high-waisted-column-trouser-lilac-worn.webp", label: "Worn", alt: `MADE SAiNT 0106 Runner — Midnight / Pearl. ${worn}` },
  ],
  "ms-runner-chalk-navy": [
    { id: "threequarter", src: "/runners/navy-ivory-pair.webp", label: "Pair", alt: "MADE SAiNT 0929 Runner — Navy / Ivory, the pair" },
    { id: "threequarter", src: "/runners/navy-ivory-threequarter.webp", label: "Three-quarter", alt: "MADE SAiNT 0929 Runner — Navy / Ivory, three-quarter" },
    { id: "reverse", src: "/runners/navy-ivory-lateral.webp", label: "Lateral", alt: "MADE SAiNT 0929 Runner — Navy / Ivory, lateral" },
    { id: "reverse", src: "/runners/navy-ivory-medial.webp", label: "Medial", alt: "MADE SAiNT 0929 Runner — Navy / Ivory, medial" },
    { id: "reverse", src: "/runners/navy-ivory-rear.webp", label: "Rear", alt: "MADE SAiNT 0929 Runner — Navy / Ivory, rear" },
    { id: "detail", src: "/runners/navy-ivory-detail.webp", label: "Detail", alt: "MADE SAiNT 0929 Runner — Navy / Ivory, wave and sole" },
    { id: "study", src: "/runners/navy-ivory-worn.webp", label: "Worn", alt: `MADE SAiNT 0929 Runner — Navy / Ivory. ${worn}` },
    { id: "hero", src: "/hero/navy-ivory.webp", label: "On limestone", alt: "MADE SAiNT 0929 Runner — Navy / Ivory, with the MADE SAINT tongue mark" },
  ],
  "ms-runner-navy-intrecciato": [
    { id: "threequarter", src: "/runners/navy-sand-lateral.webp", label: "Lateral", alt: "MADE SAiNT 0929 Runner — Navy / Sand, lateral" },
    { id: "reverse", src: "/runners/navy-sand-medial.webp", label: "Medial", alt: "MADE SAiNT 0929 Runner — Navy / Sand, medial" },
    { id: "detail", src: "/runners/navy-sand-detail.webp", label: "Detail", alt: "MADE SAiNT 0929 Runner — Navy / Sand, wave and sole" },
    { id: "study", src: "/runners/navy-sand-worn.webp", label: "Worn", alt: `MADE SAiNT 0929 Runner — Navy / Sand. ${worn}` },
  ],
  "ms-runner-washed-denim": [
    { id: "threequarter", src: "/runners/indigo-pair.webp", label: "Pair", alt: "MADE SAiNT 0929 Runner — Washed / Indigo, the pair" },
    { id: "reverse", src: "/runners/indigo-lateral.webp", label: "Lateral", alt: "MADE SAiNT 0929 Runner — Washed / Indigo, lateral" },
    { id: "reverse", src: "/runners/indigo-medial.webp", label: "Medial", alt: "MADE SAiNT 0929 Runner — Washed / Indigo, medial" },
    { id: "reverse", src: "/runners/indigo-rear.webp", label: "Rear", alt: "MADE SAiNT 0929 Runner — Washed / Indigo, rear" },
    { id: "detail", src: "/runners/indigo-detail.webp", label: "Detail", alt: "MADE SAiNT 0929 Runner — Washed / Indigo, wave and sole" },
    { id: "study", src: "/runners/indigo-worn.webp", label: "Worn", alt: `MADE SAiNT 0929 Runner — Washed / Indigo. ${worn}` },
  ],
  "ms-runner-1101-butter": [
    { id: "hero", src: studioImage("/runners/1213/1101-butter-pair.webp"), label: "Pair", alt: "MADE SAiNT 1101 Runner — Brown Mesh, the pair" },
    { id: "product", src: "/runners/atelier/1101-hero.webp", label: "In daylight", alt: "MADE SAiNT 1101 Runner — Brown Mesh, the pair in daylight" },
    { id: "detail", src: "/art/studio-v1/1101-brown-mesh-detail.webp", label: "Detail", alt: "MADE SAiNT 1101 Runner — Brown Mesh, wave panel, open mesh and heel cage" },
    { id: "study", src: "/collection/ines-burgundy.webp", label: "Worn", alt: "MADE SAiNT 1101 Runner — Brown Mesh, worn with ivory trousers" },
  ],
  "ms-runner-1101-teal": [
    { id: "hero", src: studioImage("/runners/1213/1101-teal-pair.webp"), label: "Pair", alt: "MADE SAiNT 1101 Runner — Teal, the pair" },
    { id: "product", src: "/art/studio-v1/1101-teal-motion.webp", label: "In motion", alt: "MADE SAiNT 1101 Runner — Teal, in motion" },
    { id: "detail", src: "/art/studio-v1/1101-teal-detail.webp", label: "Detail", alt: "MADE SAiNT 1101 Runner — Teal, wave panel and heel cage" },
    { id: "study", src: "/collection/malik-chair.webp", label: "Worn", alt: "MADE SAiNT 1101 Runner — Teal, worn with camel trousers and a navy turtleneck" },
  ],
  "ms-runner-1101-navy": [
    { id: "hero", src: studioImage("/runners/1213/1101-navy-pair.webp"), label: "Pair", alt: "MADE SAiNT 1101 Runner — Navy, the pair" },
    { id: "product", src: studioImage("/runners/1213/1101-navy-lateral.webp"), label: "Side", alt: "MADE SAiNT 1101 Runner — Navy, lateral" },
    { id: "detail", src: "/art/studio-v1/1101-navy-detail.webp", label: "Detail", alt: "MADE SAiNT 1101 Runner — Navy, wave panel and heel cage" },
    { id: "study", src: "/runners/1213/1101-navy-stool-portrait.webp", label: "In the studio", alt: "MADE SAiNT 1101 Runner — Navy, the pair on a wooden stool" },
  ],
  "ms-runner-1101-bronze": [
    { id: "threequarter", src: "/runners/1213/1101-bronze-pair.webp", label: "Pair", alt: "MADE SAiNT 1101 Runner — Bronze, the pair" },
    { id: "reverse", src: "/runners/1213/1101-bronze-lateral.webp", label: "Lateral", alt: "MADE SAiNT 1101 Runner — Bronze, lateral" },
  ],
  "ms-runner-1101-blush": [
    { id: "hero", src: studioImage("/runners/1213/1101-blush-pair.webp"), label: "Pair", alt: "MADE SAiNT 1101 Runner — Blush, the pair" },
    { id: "product", src: studioImage("/runners/1213/1101-blush-lateral.webp"), label: "Side", alt: "MADE SAiNT 1101 Runner — Blush, lateral" },
    { id: "detail", src: "/art/studio-v1/1101-blush-detail.webp", label: "Detail", alt: "MADE SAiNT 1101 Runner — Blush, wave panel, blush mesh and heel cage" },
    { id: "study", src: "/runners/1213/1101-blush-atelier.webp", label: "In the atelier", alt: "MADE SAiNT 1101 Runner — Blush, the pair in the atelier" },
  ],
  "ms-runner-1101-taupe": [
    { id: "hero", src: "/art/studio-v1/1101-taupe-pair-corrected.webp", label: "Pair", alt: "MADE SAiNT 1101 Runner — Taupe, the pair" },
    { id: "product", src: "/art/studio-v1/1101-taupe-lateral.webp", label: "Side", alt: "MADE SAiNT 1101 Runner — Taupe, lateral" },
    { id: "detail", src: "/art/studio-v1/1101-taupe-heel.webp", label: "Detail", alt: "MADE SAiNT 1101 Runner — Taupe, heel cage, pull loop and embossed wordmark" },
    { id: "study", src: "/runners/1213/1101-taupe-worn.webp", label: "Worn", alt: "MADE SAiNT 1101 Runner — Taupe, worn with charcoal trousers" },
  ],
  "ms-runner-1101-onyx": [
    { id: "hero", src: studioImage("/runners/1213/1101-onyx-pair.webp"), label: "Pair", alt: "MADE SAiNT 1101 Runner — Onyx, the pair" },
    { id: "product", src: studioImage("/runners/1213/1101-onyx-lateral.webp"), label: "Side", alt: "MADE SAiNT 1101 Runner — Onyx, lateral" },
    { id: "detail", src: "/art/studio-v1/1101-onyx-detail.webp", label: "Detail", alt: "MADE SAiNT 1101 Runner — Onyx, wave panel and heel cage" },
    { id: "study", src: "/runners/1213/1101-onyx-worn.webp", label: "Worn", alt: "MADE SAiNT 1101 Runner — Onyx, worn with a slate suit" },
  ],
  "ms-runner-1213-sacred-light": [
    { id: "threequarter", src: "/runners/1213/sacred-light.webp", label: "Three-quarter", alt: "MADE SAiNT 1213 Runner — Sacred Light, three-quarter" },
    { id: "reverse", src: "/runners/1213/sacred-light-profile.webp", label: "Profile", alt: "MADE SAiNT 1213 Runner — Sacred Light, profile" },
    { id: "product", src: "/runners/1213/sacred-light-overhead.webp", label: "Overhead", alt: "MADE SAiNT 1213 Runner — Sacred Light, overhead" },
    { id: "reverse", src: "/runners/1213/sacred-light-rear.webp", label: "Rear", alt: "MADE SAiNT 1213 Runner — Sacred Light, rear" },
    { id: "study", src: "/runners/1213/sacred-light-worn-plum.webp", label: "Worn, plum", alt: `MADE SAiNT 1213 Runner — Sacred Light, worn with a plum bag. ${worn}` },
    { id: "study", src: "/runners/1213/sacred-light-worn-butter.webp", label: "Worn, butter", alt: `MADE SAiNT 1213 Runner — Sacred Light, worn with a butter bag. ${worn}` },
  ],
};

/** Overhead first, so both sides of the mark are the image a client meets. */
export function viewsFor(product: Product): CatalogView[] {
  const extra = EXTRA[product.id] ?? [];
  if (extra.some((view) => view.src === product.image)) return extra;
  if (extra.length) return product.series === "0929" ? [overhead(product), ...extra] : extra;
  if (product.series === "0929") return [overhead(product)];
  return [{ id: "threequarter", src: product.image, label: "Three-quarter", alt: `${product.name}, three-quarter` }];
}

export function viewsById(id: string): CatalogView[] {
  const product = PRODUCTS.find((p) => p.id === id);
  return product ? viewsFor(product) : [];
}

/**
 * Wardrobe garments have no locked model and no approved five-view set.
 * They stay off the client shop until a reference is approved.
 */
export const IMAGE_HOLD = [
  "Private Wardrobe garments",
  "MS-TM01 Trail Mule",
] as const;
