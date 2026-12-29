import { setHrefForPiece } from "@/lib/collection-sets";
import { houseProductById } from "@/lib/house-catalogue";
import { tonalStudioPhoto } from "@/lib/launch-assortment";
/**
 * The Looks: SET12 complete looks from approved photography, and the pieces in each.
 * Apparel is made to order by request. SET12 prices and compositions are estimates.
 * The runners in the photographs are from the archived 0106 series.
 */

export type PieceCategory = "knit" | "trouser" | "layer" | "top";

export type WardrobePiece = {
  slug: string;
  name: string;
  color: string;
  category: PieceCategory;
  /** Existing photograph that shows the piece. */
  image: string;
  alt: string;
  line: string;
  studio?: {
    src: string;
    estimateUsd: number;
    composition: string;
  };
  /** Compatible 0106 runner product id, when the look shows one. */
  runnerId?: string;
  /** Collection page for the piece, when it is in the collection. */
  href?: string;
};

export type WardrobeLook = {
  slug: string;
  title: string;
  image: string;
  alt: string;
  studioHero?: string;
  detail?: { src: string; alt: string; label: string; aspect: string };
  pieceSlugs: string[];
  runnerId?: string;
};

const tonalColors = ["Carbon", "Olive"] as const;

function set12Product(file: string, estimateUsd: number, composition: string): NonNullable<WardrobePiece["studio"]> {
  return { src: `/looks/set12/studio/${file}.webp`, estimateUsd, composition };
}


export const WARDROBE_PIECES: WardrobePiece[] = [
  ...tonalColors.flatMap((color): WardrobePiece[] => [
    { slug: `tonal-${color.toLowerCase()}-jacket`, name: "Signature Leisure Jacket", color, category: "layer",
      image: tonalStudioPhoto(color, "jacket"), alt: `Signature Leisure Jacket in ${color}`, line: "Notch lapels, patch pockets and a tonal chest signature.", href: "/collection/tonal-leisure-jacket" },
    { slug: `tonal-${color.toLowerCase()}-trouser`, name: "Pleated Leisure Trouser", color, category: "trouser",
      image: tonalStudioPhoto(color, "trouser"), alt: `Pleated Leisure Trouser in ${color}`, line: "Forward pleats and room through the thigh.", href: "/collection/tonal-leisure-trouser" },
  ]),
  {
    slug: "city-in-stride-jacket",
    name: "Collared jacket",
    color: "Muted plum",
    category: "layer",
    image: "/looks/city-in-stride.webp",
    alt: "Muted plum collared jacket layered over a tonal turtleneck",
    line: "A tonal turtleneck under a softly structured jacket.",
  },
  {
    slug: "city-in-stride-trouser",
    name: "Straight-leg trouser",
    color: "Tobacco",
    category: "trouser",
    image: "/looks/city-in-stride.webp",
    alt: "Tobacco trousers worn with warm-toned runners",
    line: "A clean straight leg, finished just above the runner.",
  },
  {"slug": "forerunner-jacket-set", "name": "Saint John the Forerunner Jacket", "color": "Camel", "category": "layer", "image": "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-front-worn.webp", "alt": "The camel Forerunner jacket worn open over an ivory mock neck", "line": "Cashmere and wool blouson. The saint across the back.", "href": "/collection/forerunner-jacket"},
  {"slug": "forerunner-trouser-set", "name": "Saint John the Forerunner Trouser", "color": "Camel", "category": "trouser", "image": "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-front-worn.webp", "alt": "Camel Forerunner trousers on a brownstone stoop", "line": "Double pleats, a pressed crease, a full straight leg.", "href": "/collection/forerunner-trouser"},
  {"slug": "forerunner-jacket-city", "name": "Saint John the Forerunner Jacket", "color": "Camel", "category": "layer", "image": "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-city.webp", "alt": "The Forerunner jacket from behind, the saint across the back, on a city street", "line": "Cashmere and wool blouson. The saint across the back.", "href": "/collection/forerunner-jacket", "runnerId": "ms-runner-1101-taupe"},
  {"slug": "forerunner-jacket-coast", "name": "Saint John the Forerunner Jacket", "color": "Camel", "category": "layer", "image": "/house-products/forerunner/made-saint-pleated-cashmere-wool-trouser-camel-coast.webp", "alt": "The camel Forerunner jacket on a rocky coast", "line": "Cashmere and wool blouson. The saint across the back.", "href": "/collection/forerunner-jacket", "runnerId": "ms-runner-1101-taupe"},
  {"slug": "forerunner-trouser-coast", "name": "Saint John the Forerunner Trouser", "color": "Camel", "category": "trouser", "image": "/house-products/forerunner/made-saint-pleated-cashmere-wool-trouser-camel-coast.webp", "alt": "Camel Forerunner trousers on a rocky coast", "line": "Double pleats, a pressed crease, a full straight leg.", "href": "/collection/forerunner-trouser", "runnerId": "ms-runner-1101-taupe"},
  {"slug": "forerunner-trouser-hotel", "name": "Saint John the Forerunner Trouser", "color": "Camel", "category": "trouser", "image": "/house-products/forerunner/made-saint-pleated-cashmere-wool-trouser-camel-black-blazer.webp", "alt": "Camel Forerunner trousers with a black blazer outside a hotel", "line": "Double pleats, a pressed crease, a full straight leg.", "href": "/collection/forerunner-trouser"},
  {
    slug: "crew-knit-forest",
    name: "Fine-gauge crew knit",
    color: "Forest",
    category: "knit",
    image: "/looks/set12/made-saint-high-waisted-column-trouser-mustard-worn.webp",
    alt: "Forest fine-gauge crew knit worn with mustard column trousers",
    line: "Fine-gauge crew. Ribbed cuff and hem.",
    studio: set12Product("crew-knit-forest", 350, "Fine-gauge knit · 100% merino wool"),
    runnerId: "ms-runner-0106-butter-sulphur",
  },
  {
    slug: "column-trouser-mustard",
    name: "Column trouser",
    color: "Mustard",
    category: "trouser",
    image: "/looks/set12/made-saint-high-waisted-column-trouser-mustard-worn.webp",
    alt: "Mustard column trousers with a sharp crease",
    line: "Flat-front column. Creased leg.",
    studio: set12Product("column-trouser-mustard", 390, "Stretch cotton twill · 98% cotton, 2% elastane"),
    runnerId: "ms-runner-0106-butter-sulphur",
  },
  {
    slug: "crew-knit-ivory",
    name: "Fine-gauge crew knit",
    color: "Ivory",
    category: "knit",
    image: "/looks/set12/made-saint-high-waisted-column-trouser-forest-worn.webp",
    alt: "Ivory fine-gauge crew knit worn with forest pleated trousers",
    line: "Fine-gauge crew. Soft hand.",
    studio: set12Product("crew-knit-ivory", 350, "Fine-gauge knit · 100% merino wool"),
    runnerId: "ms-runner-0106-forest-stone",
  },
  {
    slug: "column-trouser-forest",
    name: "Pleated column trouser",
    color: "Forest",
    category: "trouser",
    image: "/looks/set12/made-saint-high-waisted-column-trouser-forest-worn.webp",
    alt: "Forest double-pleated trousers with side adjusters",
    line: "Double pleat. Side adjusters. Creased leg.",
    studio: set12Product("column-trouser-forest", 390, "Wool twill · 98% wool, 2% elastane"),
    runnerId: "ms-runner-0106-forest-stone",
  },
  {
    slug: "hoodie-bone",
    name: "Heavyweight hoodie",
    color: "Bone",
    category: "layer",
    image: "/looks/set12/made-saint-straight-leg-fleece-trouser-bone-worn.webp",
    alt: "Bone heavyweight hoodie with kangaroo pocket",
    line: "Relaxed fleece. Drawcord hood. Rib cuff and hem.",
    studio: set12Product("hoodie-bone", 325, "Heavyweight brushed fleece · 80% cotton, 20% polyester"),
    runnerId: "ms-runner-0106-butter-sulphur",
  },
  {
    slug: "leisure-trouser-bone",
    name: "Leisure column trouser",
    color: "Bone",
    category: "trouser",
    image: "/looks/set12/made-saint-straight-leg-fleece-trouser-bone-worn.webp",
    alt: "Bone leisure trousers with a center crease",
    line: "Straight leisure cut. Soft structure.",
    studio: set12Product("leisure-trouser-bone", 320, "Heavyweight brushed fleece · 80% cotton, 20% polyester"),
    runnerId: "ms-runner-0106-butter-sulphur",
  },
  {
    slug: "zip-knit-taupe",
    name: "Zip knit jacket",
    color: "Warm taupe",
    category: "layer",
    image: "/looks/set12/made-saint-knitted-trouser-centre-crease-warm-taupe-worn.webp",
    alt: "Warm taupe zip knit jacket with mock neck",
    line: "Full zip. Mock neck. Fine-gauge knit.",
    studio: set12Product("zip-knit-taupe", 495, "Fine-gauge double knit · 70% merino wool, 30% cotton"),
    runnerId: "ms-runner-0106-rose-taupe",
  },
  {
    slug: "knit-trouser-taupe",
    name: "Knit column trouser",
    color: "Warm taupe",
    category: "trouser",
    image: "/looks/set12/made-saint-knitted-trouser-centre-crease-warm-taupe-worn.webp",
    alt: "Warm taupe knit trousers with a center crease",
    line: "Matching knit. Creased leisure column.",
    studio: set12Product("knit-trouser-taupe", 390, "Fine-gauge double knit · 70% merino wool, 30% cotton"),
    runnerId: "ms-runner-0106-rose-taupe",
  },
  {
    slug: "column-trouser-rust",
    name: "Corduroy column trouser",
    color: "Rust",
    category: "trouser",
    image: "/looks/set12/made-saint-straight-leg-corduroy-trouser-rust-worn.webp",
    alt: "Rust corduroy trousers with an ivory crew knit",
    line: "Fine-wale corduroy. Straight column.",
    studio: set12Product("column-trouser-rust", 390, "Fine-wale stretch corduroy · 98% cotton, 2% elastane"),
    runnerId: "ms-runner-0106-rust-espresso",
  },
  {
    slug: "column-trouser-cobalt",
    name: "Pleated column trouser",
    color: "Cobalt",
    category: "trouser",
    image: "/looks/set12/made-saint-high-waisted-column-trouser-cobalt-worn.webp",
    alt: "Cobalt double-pleated trousers with an ivory crew",
    line: "Double pleat. Volume through the thigh.",
    studio: set12Product("column-trouser-cobalt", 390, "Wool twill · 98% wool, 2% elastane"),
    runnerId: "ms-runner-0106-cobalt-ivory",
  },
  {
    slug: "knit-polo-ivory",
    name: "Fine-gauge knit polo",
    color: "Ivory",
    category: "top",
    image: "/looks/set12/made-saint-wide-leg-trouser-elasticated-waist-mauve-worn.webp",
    alt: "Ivory fine-gauge knit polo tucked into mauve trousers",
    line: "Collar and placket. Soft knit hand.",
    studio: set12Product("knit-polo-ivory-long-sleeve", 375, "Fine-gauge knit · 85% cotton, 15% silk"),
    runnerId: "ms-runner-0106-rose-taupe",
  },
  {
    slug: "drawstring-trouser-mauve",
    name: "Drawstring column trouser",
    color: "Mauve",
    category: "trouser",
    image: "/looks/set12/made-saint-wide-leg-trouser-elasticated-waist-mauve-worn.webp",
    alt: "Mauve drawstring trousers with an ivory knit polo",
    line: "Elastic waist. Wide soft column.",
    studio: set12Product("drawstring-trouser-mauve", 320, "Soft twill · 62% lyocell, 38% cotton"),
    runnerId: "ms-runner-0106-rose-taupe",
  },
  {
    slug: "crew-knit-charcoal",
    name: "Fine-gauge crew knit",
    color: "Charcoal",
    category: "knit",
    image: "/looks/set12/made-saint-high-waisted-column-trouser-lilac-worn.webp",
    alt: "Charcoal fine-gauge crew knit with lilac trousers",
    line: "Fine-gauge crew. Clean tuck.",
    studio: set12Product("crew-knit-charcoal", 350, "Fine-gauge knit · 100% merino wool"),
    runnerId: "ms-runner-0106-midnight-pearl",
  },
  {
    slug: "column-trouser-lilac",
    name: "Column trouser",
    color: "Lilac",
    category: "trouser",
    image: "/looks/set12/made-saint-high-waisted-column-trouser-lilac-worn.webp",
    alt: "Lilac column trousers with a charcoal crew",
    line: "Slim column. Creased leg.",
    studio: set12Product("column-trouser-lilac", 390, "Stretch wool twill · 98% wool, 2% elastane"),
    runnerId: "ms-runner-0106-midnight-pearl",
  },
];

const forerunnerSetDetail = {
  src: "/house-products/source-views/made-saint-editions-jacket-trouser-artwork-camel-john-forerunner-front-back.webp",
  alt: "Front and back of the camel Forerunner jacket and trousers, with Saint John artwork across the jacket back",
  label: "The set, front and back",
  aspect: "2 / 3",
};

export const WARDROBE_LOOKS: WardrobeLook[] = [
  ...tonalColors.map((color) => ({
    slug: `tonal-${color.toLowerCase()}`, title: `The Signature Leisure Suit in ${color}`,
    image: tonalStudioPhoto(color), alt: `The matching notch-lapel jacket and pleated trouser in ${color}`,
    pieceSlugs: [`tonal-${color.toLowerCase()}-jacket`, `tonal-${color.toLowerCase()}-trouser`],
  })),
  {
    slug: "city-in-stride",
    title: "City in Stride",
    image: "/looks/city-in-stride.webp",
    alt: "A man in a muted plum jacket, tobacco trousers and rust-toned runners crossing a stone plaza",
    pieceSlugs: ["city-in-stride-jacket", "city-in-stride-trouser"],
  },
  {"slug": "forerunner-set", "title": "The Forerunner, as a set", "image": "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-front-worn.webp", "alt": "Camel Forerunner jacket and trousers over an ivory mock neck, with Saint Fold sneakers in Espresso, on a brownstone stoop", detail: forerunnerSetDetail, "pieceSlugs": ["forerunner-jacket-set", "forerunner-trouser-set"]},
  {"slug": "forerunner-city", "title": "The Forerunner, in the city", "image": "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-city.webp", "alt": "The Forerunner jacket from behind with charcoal trousers, a brown leather holdall and 1101 runners in Taupe", "pieceSlugs": ["forerunner-jacket-city"], "runnerId": "ms-runner-1101-taupe"},
  {"slug": "forerunner-coast", "title": "The Forerunner, on the coast", "image": "/house-products/forerunner/made-saint-pleated-cashmere-wool-trouser-camel-coast.webp", "alt": "The camel Forerunner set on a rocky coast with 1101 runners in Taupe", detail: forerunnerSetDetail, "pieceSlugs": ["forerunner-jacket-coast", "forerunner-trouser-coast"], "runnerId": "ms-runner-1101-taupe"},
  {"slug": "forerunner-camel-black", "title": "Camel and black", "image": "/house-products/forerunner/made-saint-pleated-cashmere-wool-trouser-camel-black-blazer.webp", "alt": "Camel Forerunner trousers with a black blazer, a chocolate knit and Saint Fold sneakers in Espresso", "pieceSlugs": ["forerunner-trouser-hotel"]},
  {
    slug: "forest-mustard",
    title: "Forest and mustard",
    image: "/looks/set12/made-saint-high-waisted-column-trouser-mustard-worn.webp",
    studioHero: "/looks/set12/studio/forest-mustard.webp",
    alt: "Forest crew knit, mustard column trousers, and 0106 runners",
    pieceSlugs: ["crew-knit-forest", "column-trouser-mustard"],
    runnerId: "ms-runner-0106-butter-sulphur",
  },
  {
    slug: "ivory-forest",
    title: "Ivory and forest",
    image: "/looks/set12/made-saint-high-waisted-column-trouser-forest-worn.webp",
    studioHero: "/looks/set12/studio/ivory-forest.webp",
    alt: "Ivory crew knit, forest pleated trousers, and 0106 runners",
    pieceSlugs: ["crew-knit-ivory", "column-trouser-forest"],
    runnerId: "ms-runner-0106-forest-stone",
  },
  {
    slug: "bone-set",
    title: "Bone leisure set",
    image: "/looks/set12/made-saint-straight-leg-fleece-trouser-bone-worn.webp",
    studioHero: "/looks/set12/studio/bone-set.webp",
    alt: "Bone hoodie and leisure trousers with 0106 runners",
    pieceSlugs: ["hoodie-bone", "leisure-trouser-bone"],
    runnerId: "ms-runner-0106-butter-sulphur",
  },
  {
    slug: "taupe-zip",
    title: "Warm taupe zip",
    image: "/looks/set12/made-saint-knitted-trouser-centre-crease-warm-taupe-worn.webp",
    studioHero: "/looks/set12/studio/taupe-zip.webp",
    alt: "Warm taupe zip knit and matching trousers with 0106 runners",
    pieceSlugs: ["zip-knit-taupe", "knit-trouser-taupe"],
    runnerId: "ms-runner-0106-rose-taupe",
  },
  {
    slug: "ivory-rust",
    title: "Ivory and rust",
    image: "/looks/set12/made-saint-straight-leg-corduroy-trouser-rust-worn.webp",
    studioHero: "/looks/set12/studio/ivory-rust.webp",
    alt: "Ivory crew knit, rust corduroy trousers, and 0106 runners",
    pieceSlugs: ["crew-knit-ivory", "column-trouser-rust"],
    runnerId: "ms-runner-0106-rust-espresso",
  },
  {
    slug: "ivory-cobalt",
    title: "Ivory and cobalt",
    image: "/looks/set12/made-saint-high-waisted-column-trouser-cobalt-worn.webp",
    studioHero: "/looks/set12/studio/ivory-cobalt.webp",
    alt: "Ivory crew knit, cobalt pleated trousers, and 0106 runners",
    pieceSlugs: ["crew-knit-ivory", "column-trouser-cobalt"],
    runnerId: "ms-runner-0106-cobalt-ivory",
  },
  {
    slug: "polo-mauve",
    title: "Polo and mauve",
    image: "/looks/set12/made-saint-wide-leg-trouser-elasticated-waist-mauve-worn.webp",
    studioHero: "/looks/set12/studio/polo-mauve.webp",
    alt: "Ivory knit polo, mauve drawstring trousers, and 0106 runners",
    pieceSlugs: ["knit-polo-ivory", "drawstring-trouser-mauve"],
    runnerId: "ms-runner-0106-rose-taupe",
  },
  {
    slug: "charcoal-lilac",
    title: "Charcoal and lilac",
    image: "/looks/set12/made-saint-high-waisted-column-trouser-lilac-worn.webp",
    studioHero: "/looks/set12/studio/charcoal-lilac.webp",
    alt: "Charcoal crew knit, lilac column trousers, and 0106 runners",
    pieceSlugs: ["crew-knit-charcoal", "column-trouser-lilac"],
    runnerId: "ms-runner-0106-midnight-pearl",
  },
];

export function pieceBySlug(slug: string) {
  return WARDROBE_PIECES.find((piece) => piece.slug === slug);
}

export function lookBySlug(slug: string) {
  return WARDROBE_LOOKS.find((look) => look.slug === slug);
}

export function piecesForLook(look: WardrobeLook) {
  return look.pieceSlugs
    .map((slug) => pieceBySlug(slug))
    .filter((piece): piece is WardrobePiece => Boolean(piece));
}

export function estimatedApparelTotal(pieces: readonly WardrobePiece[]) {
  if (!pieces.length || !pieces.every((piece) => piece.studio)) return null;
  return pieces.reduce((total, piece) => total + (piece.studio?.estimateUsd ?? 0), 0);
}

export function pieceHref(slug: string) {
  return `/pieces/${slug}`;
}

export function lookHref(slug: string) {
  return `/pieces/looks/${slug}`;
}

export const lookNumber = (look: WardrobeLook) => String(WARDROBE_LOOKS.indexOf(look) + 1).padStart(2, "0");

/** The look that shows a piece (each piece belongs to exactly one look). */
export function lookForPiece(slug: string) {
  return WARDROBE_LOOKS.find((look) => look.pieceSlugs.includes(slug));
}

export function setHrefForLook(look: WardrobeLook) {
  const [first, second, ...otherPieces] = piecesForLook(look);
  if (otherPieces.length || !first?.href || !second?.href || first.color !== second.color) return;
  const product = houseProductById(first.href.split("/").at(-1) ?? "");
  if (product?.pairWith && second.href === `/collection/${product.pairWith}`) {
    return setHrefForPiece(product, first.color);
  }
}

/** Private Wardrobe request prefilled with the whole look. */
export function lookRequestHref(look: WardrobeLook) {
  const pieces = piecesForLook(look);
  const params = new URLSearchParams({
    note: `The Looks ${lookNumber(look)}: ${look.title}. ${pieces.map((p) => `${p.name} (${p.color})`).join(", ")}.`,
    match: pieces.map((p) => `${p.name} — ${p.color}`).join("|"),
    image: look.image,
    scope: "look",
  });
  return `/wardrobe?${params.toString()}#introduction`;
}

export function enquireHrefForPiece(piece: WardrobePiece) {
  const params = new URLSearchParams({
    ref: piece.slug,
    note: `${piece.name} — ${piece.color}`,
  });
  return `/wardrobe?${params.toString()}#introduction`;
}
