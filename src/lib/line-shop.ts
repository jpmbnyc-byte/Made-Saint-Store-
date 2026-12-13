import { isArchived, productById as runnerById, runnerPriceLabel } from "@/lib/business";
import { studioImage } from "./studio-image";
import { FRAMES, LINE, frameSrc, lineByRef, usd, type LineProduct } from "@/lib/line";
import { FRAME_PX, frameLarge, listedLine } from "@/lib/imagery";

export type UseCase = "Tailoring" | "Everyday" | "Leisure";

export type LookPiece = {
  ref: string;
  role: string;
  /** The colorway this photograph shows. Taken from the catalog, not guessed from a similar style. */
  color: string;
};

export type LookOffer = {
  href: string;
  name: string;
  price: string;
  detail: string;
  kind: "runner" | "enquire";
};

export type CollectionLook = {
  slug: string;
  number: string;
  title: string;
  use: UseCase;
  image: string;
  alt: string;
  frames: { n: number; alt: string }[];
  pieces: LookPiece[];
  styling: string[];
  series?: "courtyard";
  offers?: LookOffer[];
  /** Left off public grids when the look repeats another photograph of the same pieces. */
  listed?: boolean;
};

const piece = (ref: string, role: string, color?: string): LookPiece => {
  const product = lineByRef(ref);
  if (color && product?.colors.toLowerCase().includes(color.toLowerCase())) {
    return { ref, role, color };
  }
  return { ref, role, color: product?.colors ?? "Color not confirmed" };
};

/** A runner worn in a look: priced when its series is live, an archive study otherwise. */
const runnerOffer = (id: string, name: string): LookOffer => {
  const product = runnerById(id);
  const live = Boolean(product && !isArchived(product));
  return {
    href: `/shop/${id}#gallery`,
    name,
    price: runnerPriceLabel(id),
    detail: live ? "Made to order. Size, total price and delivery are confirmed before payment." : "From the footwear archive. Not currently offered.",
    kind: "runner",
  };
};

const enquireOffer = (name: string): LookOffer => ({
  href: "/wardrobe#introduction",
  name,
  price: "Enquire",
  detail: "Made to order. Enquire with the house.",
  kind: "enquire",
});

/** Outfits whose pieces are the refs already written on the frames. Unmapped garments stay styling notes. */
export const COLLECTION_LOOKS: CollectionLook[] = [
  {
    slug: "solene",
    number: "01",
    title: "Solène jersey",
    use: "Everyday",
    image: "/collection/solene.webp",
    alt: "Solène in the printed jersey over a white shirt, navy tie, and charcoal trousers",
    frames: [],
    pieces: [piece("R010", "Jersey")],
    styling: ["The trousers are styling and are not included."],
  },
  {
    slug: "sage",
    number: "02",
    title: "Sage",
    use: "Leisure",
    image: "/collection/sage.webp",
    alt: "Ren in a sage zip set with a pale yellow turtleneck and brown mesh 1101 runners",
    frames: [],
    pieces: [piece("N014", "Turtleneck")],
    styling: ["The sage zip set is made to order."],
    offers: [runnerOffer("ms-runner-1101-butter", "1101 Runner — Brown Mesh")],
  },
  {
    slug: "olive",
    number: "03",
    title: "Olive",
    use: "Leisure",
    image: "/collection/lucien-terracotta.webp",
    alt: "Lucien in a dusty rose zip set with brown mesh 1101 runners in a sunlit arcade",
    frames: [],
    pieces: [],
    styling: ["The dusty rose zip set is made to order."],
    offers: [runnerOffer("ms-runner-1101-butter", "1101 Runner — Brown Mesh")],
  },
  {
    slug: "forerunner",
    number: "04",
    title: "Camel set",
    use: "Everyday",
    image: "/collection/forerunner.webp",
    alt: "Amara in a camel zip set with brown mesh 1101 runners — MADE SAiNT on the jacket and tongue",
    frames: [],
    pieces: [piece("N005", "Jacket", "Camel"), piece("N006", "Trouser", "Camel")],
    styling: ["The camel zip set is made to order. MADE SAiNT is embroidered at the chest; the tongue carries the same mark."],
    offers: [runnerOffer("ms-runner-1101-butter", "1101 Runner — Brown Mesh")],
  },
  {
    slug: "duffel",
    number: "05",
    title: "Duffel",
    use: "Everyday",
    image: "/collection/duffel.webp",
    alt: "Inès in a black zip jacket with a yellow denim-trim duffel",
    frames: [],
    pieces: [piece("R067", "Duffel")],
    styling: ["The black jacket is made to order."],
  },
  {
    slug: "jersey",
    number: "06",
    title: "Integrated jersey",
    use: "Everyday",
    image: frameSrc(25),
    alt: "Ren in the printed jersey, shirt, tie, and chinos",
    frames: [25, 6, 7].map((n) => FRAMES.find((frame) => frame.n === n)!),
    pieces: [piece("R010", "Jersey")],
    styling: ["The chinos complete the photograph and are not included."],
    listed: false,
  },
  {
    slug: "day",
    number: "07",
    title: "A day out",
    use: "Leisure",
    image: frameSrc(30),
    alt: "Amara in a beige jacket, printed jersey, shorts, and a brown backpack",
    frames: [30, 29].map((n) => FRAMES.find((frame) => frame.n === n)!),
    pieces: [piece("R041", "Shorts"), piece("N013", "Backpack")],
    styling: ["The patterned shirt is styling. It is not a MADE SAiNT product on this look."],
  },
  {
    slug: "rose",
    number: "08",
    title: "Dusty rose",
    use: "Everyday",
    image: frameSrc(50),
    alt: "Inès in a dusty rose zip set over a petrol teal turtleneck",
    frames: [50].map((n) => FRAMES.find((frame) => frame.n === n)!),
    pieces: [],
    styling: ["The dusty rose set is made to order."],
  },
  {
    slug: "arrival",
    number: "09",
    title: "Arrival",
    use: "Tailoring",
    image: frameSrc(35),
    alt: "Malik in a navy zip jacket, white layer, and matching trouser, worn full length",
    frames: [35].map((n) => FRAMES.find((frame) => frame.n === n)!),
    pieces: [piece("N005", "Jacket", "Midnight"), piece("N006", "Trouser", "Midnight")],
    styling: ["The navy set is made to order. The shoes are brown mules, not a MADE SAiNT runner."],
  },
  {
    slug: "velvet",
    number: "10",
    title: "Velvet",
    use: "Leisure",
    image: "/collection/velvet.webp",
    alt: "Lucien in a forest velvet zip jacket and matching trousers",
    frames: [],
    pieces: [],
    styling: ["Forest velvet, made to order."],
  },
  {
    slug: "amara",
    number: "11",
    title: "Amara jersey",
    use: "Leisure",
    image: "/collection/amara.webp",
    alt: "Amara in the printed jersey, tie, blue suede shorts, and cream socks",
    frames: [],
    pieces: [piece("R010", "Jersey")],
    styling: ["The shorts and the socks are styling. They are not included with the jersey."],
  },
  {
    slug: "cobalt",
    number: "12",
    title: "Cobalt",
    use: "Tailoring",
    image: frameSrc(37),
    alt: "Lucien in a cobalt zip jacket, full length, on a course",
    frames: [37, 36, 26].map((n) => FRAMES.find((frame) => frame.n === n)!),
    pieces: [piece("R027", "Jacket")],
    styling: ["The brown trouser and the shoes in the photograph are styling. They are not a MADE SAiNT product on this look."],
  },
  {
    slug: "stripe",
    number: "13",
    title: "Grouped stripe",
    use: "Tailoring",
    image: frameSrc(33),
    alt: "Ren in the grouped-stripe suit, full length, on a course",
    frames: [33, 32].map((n) => FRAMES.find((frame) => frame.n === n)!),
    pieces: [piece("R031", "Jacket"), piece("R032", "Trouser")],
    styling: [],
  },
  {
    slug: "taupe",
    number: "14",
    title: "Stone velour",
    use: "Leisure",
    image: studioImage("/collection/taupe.webp"),
    alt: "Ren in a taupe velour zip set with yellow piping, in the charcoal studio",
    frames: [],
    pieces: [],
    styling: ["The velour set is made to order. The cream and yellow shoes in the photograph are not a MADE SAiNT runner."],
    series: "courtyard",
    offers: [enquireOffer("Stone velour set")],
  },
  {
    slug: "midnight",
    number: "15",
    title: "Midnight set",
    use: "Tailoring",
    image: "/collection/midnight.webp",
    alt: "Malik in a navy zip jacket and matching trouser, with a grey and red runner, in the limestone arcade",
    frames: [],
    pieces: [piece("N005", "Jacket", "Midnight"), piece("N006", "Trouser", "Midnight")],
    styling: ["The shoes in the photograph are not a MADE SAiNT runner."],
    series: "courtyard",
    offers: [enquireOffer("Midnight Arrival set")],
  },
  {
    slug: "camel",
    number: "16",
    title: "Terracotta set",
    use: "Tailoring",
    image: "/collection/camel.webp",
    alt: "Lucien in a dusty rose zip set over a teal turtleneck with MADE SAiNT at the neck and brown mesh 1101 runners",
    frames: [],
    pieces: [piece("N005", "Jacket", "Dusty rose"), piece("N006", "Trouser", "Dusty rose")],
    styling: ["MADE SAiNT is embroidered in red at the turtleneck. The tongue carries the same mark."],
    series: "courtyard",
    offers: [runnerOffer("ms-runner-1101-butter", "1101 Runner — Brown Mesh")],
  },
  {
    slug: "parachute",
    number: "17",
    title: "Jersey and navy",
    use: "Everyday",
    image: "/collection/parachute.webp",
    alt: "Amara in the printed jersey over a white shirt and navy tie, with navy parachute trousers and navy 1101 runners",
    frames: [],
    pieces: [piece("R010", "Jersey")],
    styling: ["The parachute trousers are styling and are not included."],
    series: "courtyard",
    offers: [runnerOffer("ms-runner-1101-navy", "1101 Runner — Navy")],
  },
  {
    slug: "forest",
    number: "18",
    title: "Forest velvet",
    use: "Leisure",
    image: "/collection/forest.webp",
    alt: "Solène in a forest velvet zip jacket and matching trousers, with teal 1101 runners, in the limestone arcade",
    frames: [],
    pieces: [],
    styling: ["Forest velvet, made to order."],
    series: "courtyard",
    offers: [enquireOffer("Forest velvet set"), runnerOffer("ms-runner-1101-teal", "1101 Runner — Teal")],
  },
  {
    slug: "olive-wool",
    number: "19",
    title: "Olive wool",
    use: "Tailoring",
    image: "/collection/olive-wool.webp",
    alt: "Lucien in an olive wool zip jacket and matching trouser, with plum-sole trail mules, in the limestone arcade",
    frames: [],
    pieces: [piece("R046", "Mule")],
    styling: ["The olive wool set is made to order."],
    series: "courtyard",
    offers: [enquireOffer("Olive wool set")],
  },
  {
    slug: "onyx",
    number: "20",
    title: "Onyx",
    use: "Tailoring",
    image: "/collection/onyx.webp",
    alt: "Malik in a navy zip jacket and matching trouser, with onyx 1101 runners, in the limestone arcade",
    frames: [],
    pieces: [piece("N005", "Jacket", "Midnight"), piece("N006", "Trouser", "Midnight")],
    styling: [],
    series: "courtyard",
    offers: [runnerOffer("ms-runner-1101-onyx", "1101 Runner — Onyx")],
  },
  {
    slug: "butter-tee",
    number: "21",
    title: "Butter tee",
    use: "Everyday",
    image: "/collection/tee-butter.webp",
    alt: "Butter acid-wash oversized t-shirt with a red MADE SAiNT collar mark",
    frames: [],
    pieces: [],
    styling: ["Acid-wash cotton with a red gothic MADE Saint mark at the inner collar. Pair with the 1101 Brown Mesh."],
    series: "courtyard",
    offers: [enquireOffer("Acid-wash tee, butter"), runnerOffer("ms-runner-1101-butter", "1101 Runner — Brown Mesh")],
  },
  {
    slug: "denim-tee",
    number: "22",
    title: "Denim tee",
    use: "Everyday",
    image: "/collection/denim-tee.webp",
    alt: "Ren in a denim acid-wash oversized t-shirt, navy trousers, and blush 1101 runners",
    frames: [],
    pieces: [],
    styling: ["Acid-wash cotton with a red gothic MADE Saint mark at the inner collar. The navy trousers complete the photograph."],
    series: "courtyard",
    offers: [enquireOffer("Acid-wash tee, denim"), runnerOffer("ms-runner-1101-blush", "1101 Runner — Blush")],
  },
  {
    slug: "black-tee",
    number: "23",
    title: "Black tee",
    use: "Everyday",
    image: "/collection/black-tee.webp",
    alt: "Amara in a black acid-wash oversized t-shirt, navy trousers, and onyx 1101 runners",
    frames: [],
    pieces: [],
    styling: ["Acid-wash cotton with a red gothic MADE Saint mark at the inner collar. The navy trousers complete the photograph."],
    series: "courtyard",
    offers: [enquireOffer("Acid-wash tee, black"), runnerOffer("ms-runner-1101-onyx", "1101 Runner — Onyx")],
  },
  {
    slug: "rust",
    number: "24",
    title: "Burgundy stool",
    use: "Leisure",
    image: "/collection/ines-burgundy.webp",
    alt: "Inès on a stool in a butter mock-neck and cream jeans with brown mesh 1101 runners",
    frames: [],
    pieces: [piece("N014", "Turtleneck")],
    styling: ["The butter mock-neck and cream jeans complete the photograph."],
    series: "courtyard",
    offers: [runnerOffer("ms-runner-1101-butter", "1101 Runner — Brown Mesh")],
  },
  {
    slug: "malik",
    number: "25",
    title: "Malik chair",
    use: "Everyday",
    image: "/collection/malik.webp",
    alt: "Malik seated in a navy turtleneck with MADE SAiNT at the neck and sand trousers with teal 1101 runners",
    frames: [],
    pieces: [piece("N014", "Turtleneck")],
    styling: ["MADE SAiNT is embroidered in red at the turtleneck. The sand trousers complete the photograph."],
    offers: [enquireOffer("Navy turtleneck"), runnerOffer("ms-runner-1101-teal", "1101 Runner — Teal")],
  },
  {
    slug: "mauve-nylon",
    number: "26",
    title: "Mauve nylon",
    use: "Everyday",
    image: "/collection/mauve-nylon.webp",
    alt: "Mauve crushed-nylon trousers with the navy and ivory 0929 runner",
    frames: [],
    pieces: [piece("N003", "Trouser", "Mauve")],
    styling: [],
    offers: [runnerOffer("ms-runner-chalk-navy", "0929 Runner — Navy / Ivory")],
  },
  {
    slug: "butter-mock",
    number: "27",
    title: "Butter mock",
    use: "Everyday",
    image: "/collection/butter-mock.webp",
    alt: "Butter mock-neck with a red MADE SAiNT collar mark, black pleated trousers, and butter-tan runners",
    frames: [],
    pieces: [piece("N014", "Turtleneck", "Butter yellow")],
    styling: ["MADE SAiNT is embroidered in red at the mock-neck. The black trousers complete the photograph."],
    offers: [enquireOffer("Butter mock-neck"), runnerOffer("ms-runner-1101-butter", "1101 Runner — Brown Mesh")],
  },
  {
    slug: "blue-jersey",
    number: "28",
    title: "Blue jersey",
    use: "Everyday",
    image: "/collection/blue-jersey.webp",
    alt: "Blue printed jersey over a white shirt and navy tie, with black pleated trousers",
    frames: [],
    pieces: [piece("R010", "Jersey", "Blue")],
    styling: [
      "The $390 enquiry is for the Integrated Dress Shirt Jersey, with its dress shirt and tie built in.",
      "The trousers are styling and are not included.",
    ],
    offers: [runnerOffer("ms-runner-1101-navy", "1101 Runner — Navy")],
  },
  {
    slug: "sand-jersey",
    number: "29",
    title: "The sand jersey.",
    use: "Everyday",
    image: "/collection/sand-jersey.webp",
    alt: "Sand printed jersey over a light blue shirt and brown tie, with charcoal pleated trousers",
    frames: [],
    pieces: [piece("R010", "Jersey", "Sand")],
    styling: [
      "Sacred motifs over a shirt and tie.",
      "Jersey price only. The shirt, tie and trousers are styling pieces and are not included.",
    ],
    offers: [runnerOffer("ms-runner-1101-butter", "1101 Runner — Brown Mesh")],
  },
  {
    slug: "triangle-cap",
    number: "30",
    title: "Triangle cap",
    use: "Everyday",
    image: "/collection/triangle-cap.webp",
    alt: "Ivory and black triangle chenille patch cap with MADE SAiNT saint graphic, worn",
    frames: [],
    pieces: [piece("R042", "Cap", "Ivory")],
    styling: ["The shirt and knit in the photograph complete the frame. They are not included with the cap."],
  },
  {
    slug: "blue-jersey-denim",
    number: "31",
    title: "Blue jersey denim",
    use: "Everyday",
    image: "/collection/blue-jersey-denim.webp",
    alt: "Blue printed jersey over a white shirt and navy tie, with light wash jeans and blue 0929 runners",
    frames: [],
    pieces: [piece("R010", "Jersey", "Blue")],
    styling: [
      "The $390 enquiry is for the Integrated Dress Shirt Jersey, with its dress shirt and tie built in.",
      "The jeans are styling and are not included.",
    ],
    offers: [runnerOffer("ms-runner-washed-denim", "0929 Runner — Washed / Indigo")],
  },
  {
    slug: "sand-jersey-denim",
    number: "32",
    title: "Sand jersey denim",
    use: "Everyday",
    image: "/collection/sand-jersey-denim.webp",
    alt: "Sand printed jersey over a light blue shirt and brown tie, with navy jeans and navy sand 0929 runners",
    frames: [],
    pieces: [piece("R010", "Jersey", "Sand")],
    styling: [
      "The $390 enquiry is for the Integrated Dress Shirt Jersey in sand, with its dress shirt and tie built in.",
      "The jeans are styling and are not included.",
    ],
    offers: [runnerOffer("ms-runner-navy-intrecciato", "0929 Runner — Navy / Sand")],
  },
];

type JerseyColorway = { color: string; label: string; image: string; look?: string; hex?: string };

/** R010 colorways in the line register with a matching photograph. */
export const JERSEY_COLORWAYS: readonly JerseyColorway[] = [
  { color: "Sand", label: "Sand and brown", image: "/collection/sand-jersey.webp", look: "sand-jersey" },
  { color: "Blue", label: "Blue, white, and navy", image: "/collection/blue-jersey.webp", look: "blue-jersey" },
  { color: "Sage", label: "Sage, burgundy, and pink", image: "/collection/jersey-sage-pack.webp" },
];

/** R068 is a design preview. These swatches are not orderable stock or confirmed fabric approvals. */
export const LIGA_RETRO_COLORWAYS: readonly JerseyColorway[] = [
  { color: "Saint Red", label: "Saint Red", hex: "#7A1124", image: "/collection/liga-retro-saint-red.svg" },
  { color: "Pastel Sage", label: "Pastel Sage", hex: "#B7C3A3", image: "/collection/liga-retro-pastel-sage.svg" },
  { color: "Bitter Yellow", label: "Bitter Yellow", hex: "#D4A21A", image: "/collection/liga-retro-bitter-yellow.svg" },
  { color: "Petrol Blue", label: "Petrol Blue", hex: "#0F4C5C", image: "/collection/liga-retro-petrol-blue.svg" },
  { color: "Oxblood", label: "Oxblood", hex: "#6B0F1A", image: "/collection/liga-retro-oxblood.svg" },
  { color: "Deep Forest Olive", label: "Deep Forest Olive", hex: "#262B1A", image: "/collection/liga-retro-deep-forest-olive.svg" },
];

export function jerseyHref(colorway: JerseyColorway) {
  const query = new URLSearchParams({ color: colorway.color });
  if (colorway.look) query.set("from", colorway.look);
  return `/line/r010?${query}`;
}

export function jerseyColorway(color?: string | null) {
  const key = color?.trim().toLowerCase();
  if (!key) return null;
  return JERSEY_COLORWAYS.find((item) => item.color.toLowerCase() === key || item.label.toLowerCase().includes(key)) ?? null;
}

export function ligaRetroHref(colorway: JerseyColorway) {
  return `/line/r068?${new URLSearchParams({ color: colorway.color })}`;
}

export function ligaRetroColorway(color?: string | null) {
  const key = color?.trim().toLowerCase();
  if (!key) return null;
  return LIGA_RETRO_COLORWAYS.find((item) => item.color.toLowerCase() === key) ?? null;
}

export const lookBySlug = (slug: string) => COLLECTION_LOOKS.find((look) => look.slug === slug);

export const publishedLooks = () => COLLECTION_LOOKS.filter((look) => look.listed !== false);

export const COURTYARD_LOOKS = COLLECTION_LOOKS.filter((look) => look.series === "courtyard");

export function lookPriceLine(look: CollectionLook) {
  const garments = look.pieces
    .map((item) => {
      const product = lineByRef(item.ref);
      return product ? customerStatus(product).price : null;
    })
    .filter((price): price is string => Boolean(price));
  const runners = (look.offers ?? []).filter((offer) => offer.kind === "runner").map((offer) => offer.price);
  const parts = [...garments, ...runners];
  return parts.length ? parts.join(" · ") : null;
}

export const lookImage = (look: CollectionLook, frame = look.frames[0]) => (frame?.n ? frameSrc(frame.n) : look.image);

export const looksForRef = (ref: string) => COLLECTION_LOOKS.filter((look) => look.pieces.some((item) => item.ref === ref));

export type EditorialBlock =
  | { kind: "look"; slug: string; wide?: boolean }
  | { kind: "product"; ref: string; frame: number; wide?: boolean }
  | { kind: "still"; src: string; alt: string; wide?: boolean; href?: string; name?: string; price?: string; cta?: string };

/**
 * Curated Line chapters for a calm collection presentation.
 * Kept short on purpose — denser frames live in Campaign / Lookbook.
 */
export type FeaturedChapter = {
  id: string;
  eyebrow: string;
  title: string;
  line: string;
  blocks: EditorialBlock[];
};

export const FEATURED_CHAPTERS: FeaturedChapter[] = [
  {
    id: "opening",
    eyebrow: "01",
    title: "Knit",
    line: "A quiet foundation. Soft weight against the skin.",
    blocks: [
      {
        kind: "still",
        src: "/knit/turtleneck-iconic.webp",
        alt: "Fine cashmere turtleneck — Cast iconic frame",
        href: "/line/n014",
        name: "Cashmere turtleneck",
        price: "$995",
        cta: "Enquire",
        wide: true,
      },
      { kind: "look", slug: "butter-mock" },
      { kind: "look", slug: "malik" },
    ],
  },
  {
    id: "jersey",
    eyebrow: "02",
    title: "Printed jersey",
    line: "Sacred motifs over a clean shirt. Denim when the day asks for it.",
    blocks: [
      { kind: "look", slug: "sand-jersey", wide: true },
      { kind: "look", slug: "blue-jersey" },
      { kind: "look", slug: "sand-jersey-denim" },
      { kind: "look", slug: "solene" },
    ],
  },
  {
    id: "sets",
    eyebrow: "03",
    title: "Soft sets",
    line: "Matched proportions in camel, sage and olive — worn without ceremony.",
    blocks: [
      { kind: "look", slug: "olive", wide: true },
      { kind: "look", slug: "camel" },
      { kind: "look", slug: "sage" },
      { kind: "look", slug: "forerunner" },
    ],
  },
  {
    id: "essentials",
    eyebrow: "04",
    title: "Essentials",
    line: "Acid-wash tees, a duffel, and the pieces that finish a look.",
    blocks: [
      {
        kind: "still",
        src: "/collection/tee-black.webp",
        alt: "Black acid-wash oversized t-shirt with a red MADE SAiNT collar mark",
        href: "/wardrobe#introduction",
        name: "Acid-wash tee, black",
        cta: "Enquire",
      },
      {
        kind: "still",
        src: "/collection/tee-butter.webp",
        alt: "Butter acid-wash oversized t-shirt with a red MADE SAiNT collar mark",
        href: "/wardrobe#introduction",
        name: "Acid-wash tee, butter",
        cta: "Enquire",
      },
      {
        kind: "still",
        src: "/collection/tee-denim.webp",
        alt: "Blue denim acid-wash oversized t-shirt with a red MADE SAiNT collar mark",
        href: "/wardrobe#introduction",
        name: "Acid-wash tee, denim",
        cta: "Enquire",
      },
      { kind: "look", slug: "duffel" },
      { kind: "product", ref: "R067", frame: 27, wide: true },
    ],
  },
];

/** Flattened featured blocks — used by tests and any single-stream consumers. */
export const FEATURED: EditorialBlock[] = FEATURED_CHAPTERS.flatMap((chapter) => chapter.blocks);

export const CAMPAIGN_BLOCKS: EditorialBlock[] = [
  { kind: "still", src: "/world/milot.webp", alt: "Campaign 001 study — Cast 003 in the ruins at Milot", wide: true, href: "/pieces", name: "Milot, Campaign 001", cta: "View the lookbook" },
  { kind: "still", src: "/collection/solene.webp", alt: "Solène in the printed jersey — Cast 003 look", wide: true, href: "/line/looks/solene", name: "Solène jersey", cta: "View look" },
  { kind: "look", slug: "sand-jersey", wide: true },
  { kind: "look", slug: "sand-jersey-denim" },
  { kind: "look", slug: "blue-jersey" },
  { kind: "look", slug: "blue-jersey-denim" },
  { kind: "look", slug: "triangle-cap" },
  { kind: "look", slug: "butter-mock" },
  { kind: "look", slug: "camel", wide: true },
  { kind: "look", slug: "parachute" },
  { kind: "look", slug: "rust" },
  { kind: "look", slug: "taupe" },
  { kind: "look", slug: "forest" },
  { kind: "look", slug: "olive-wool", wide: true },
  { kind: "look", slug: "solene", wide: true },
  { kind: "look", slug: "sage" },
  { kind: "look", slug: "olive", wide: true },
  { kind: "look", slug: "forerunner" },
  { kind: "look", slug: "malik" },
  { kind: "look", slug: "duffel" },
  { kind: "look", slug: "butter-tee" },
  { kind: "look", slug: "denim-tee" },
  { kind: "look", slug: "black-tee" },
  { kind: "still", src: "/collection/tee-black.webp", alt: "Black acid-wash oversized t-shirt with a red MADE SAiNT collar mark", href: "/wardrobe#introduction", name: "Acid-wash tee, black", cta: "Enquire" },
  { kind: "still", src: "/knit/turtleneck-iconic.webp", alt: "Fine cashmere turtleneck — iconic Cast frame", href: "/line/n014", name: "Cashmere turtleneck", price: "$995", cta: "Enquire" },
  { kind: "still", src: "/runners/navy-ivory-worn.webp", alt: "MADE SAiNT 0929 Runner — Navy / Ivory, worn on foot", wide: true, href: "/shop/ms-runner-chalk-navy#gallery", name: "0929 Runner — Navy / Ivory", price: runnerPriceLabel("ms-runner-chalk-navy") },
  { kind: "still", src: "/world/coastline.webp", alt: "Campaign 001 study — MADE SAiNT product branding on the north coast", wide: true, href: "/shop#1101", name: "Coastline, Campaign 001", cta: "Enquire about 1101" },
  { kind: "still", src: "/collection/malik.webp", alt: "Malik seated in a navy turtleneck and sand trousers with teal 1101 runners", href: "/line/looks/malik", name: "Malik, chair", cta: "View look" },
  { kind: "still", src: "/collection/ines-burgundy.webp", alt: "Inès on a stool with brown mesh 1101 runners", wide: true, href: "/line/looks/rust", name: "Inès, burgundy stool", cta: "View look" },
  { kind: "look", slug: "midnight" },
  { kind: "look", slug: "onyx" },
  { kind: "look", slug: "mauve-nylon" },
  { kind: "look", slug: "day", wide: true },
  { kind: "look", slug: "rose" },
  { kind: "look", slug: "arrival" },
  { kind: "look", slug: "velvet" },
  { kind: "look", slug: "amara" },
  { kind: "product", ref: "R067", frame: 27, wide: true },
];

export function customerStatus(product: LineProduct) {
  if (product.status === "preview") {
    return { buyable: false as const, label: "Design preview", price: null as string | null, detail: "Design preview only. Register interest; no payment is taken." };
  }
  if (product.status === "held" || product.retail == null) {
    return { buyable: false as const, label: "Held", price: null as string | null, detail: "This style is not offered." };
  }
  return {
    buyable: false as const,
    label: "Enquire",
    price: usd(product.retail),
    detail: "Listed for enquiry. Materials, size and delivery are confirmed with your quotation.",
  };
}

const OWNER_CLAUSE =
  /TBC|proposed|mill-certified|pending|Design brief|not selected|not approved|not confirmed|unverified|to reconcile|No separate|No down|inspiration, not the sourced|not established|under consideration|placeholder/i;

export function customerName(product: LineProduct) {
  return product.name.replace(/Goatskin\s+/gi, "").replace(/\s{2,}/g, " ").trim();
}

export function customerColors(product: LineProduct) {
  const raw = product.colors.trim();
  if (!raw || /^TBC$/i.test(raw)) return "On enquiry";
  const cleaned = raw
    .replace(/\bTBC\b/gi, "")
    .replace(/;\s*further city variants.*/i, "")
    .replace(/;\s*city variants.*/i, "")
    .replace(/;\s*other colors.*/i, "")
    .replace(/;\s*;/g, ";")
    .replace(/;\s*$/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  return cleaned || "On enquiry";
}

export function customerMaterial(product: LineProduct) {
  const parts = product.material.split(/[.;]/).map((part) => part.trim()).filter(Boolean);
  const kept = parts.filter((part) => !OWNER_CLAUSE.test(part));
  const text = kept
    .join(". ")
    .replace(/\bGoatskin\s+/gi, "")
    .replace(/\b\d+%\s+/g, "")
    .replace(/\b\d+\s*oz\.?\s*/gi, "")
    .replace(/\s{2,}/g, " ")
    .replace(/[;:,.]\s*$/g, "")
    .trim();
  return text || "Cloth is confirmed with the house.";
}

export const listedProducts = () => LINE.filter(listedLine);

export type AssetRole = "on-model" | "product" | "lookbook" | "campaign" | "detail" | "quarantine";

export type AssetRecord = {
  id: string;
  path: string;
  width: number | null;
  height: number | null;
  role: AssetRole;
  productIds: string[];
  colorway: string;
  lookIds: string[];
  campaignId: string | null;
  useCase: UseCase | null;
  focalPoint: string;
  displayOrder: number;
  mapping: "mapped" | "styling-only" | "quarantine";
};

export function lineAssetManifest(): AssetRecord[] {
  return FRAMES.map((frame) => {
    const size = FRAME_PX[frame.n];
    const looks = COLLECTION_LOOKS.filter((look) => look.frames.some((item) => item.n === frame.n));
    const large = frameLarge(frame.n);
    const mapped = frame.refs.length > 0 && large;
    const role: AssetRole = !large ? "quarantine" : frame.alt.toLowerCase().includes("detail") ? "detail" : looks.length ? "lookbook" : "product";
    return {
      id: `f${String(frame.n).padStart(2, "0")}`,
      path: frameSrc(frame.n),
      width: size?.[0] ?? null,
      height: size?.[1] ?? null,
      role,
      productIds: frame.refs,
      colorway: frame.refs.map((ref) => lineByRef(ref)?.colors ?? "").filter(Boolean).join(" · "),
      lookIds: looks.map((look) => look.slug),
      campaignId: looks.length ? "001" : null,
      useCase: looks[0]?.use ?? null,
      focalPoint: size && size[0] > size[1] ? "center" : "top",
      displayOrder: frame.n,
      mapping: !large ? "quarantine" : mapped ? "mapped" : "styling-only",
    };
  });
}

export function catalogDiagnostics() {
  const shown = listedProducts();
  const hidden = LINE.filter((item) => !listedLine(item));
  const quarantine = lineAssetManifest().filter((asset) => asset.mapping === "quarantine");
  const unlinked = lineAssetManifest().filter((asset) => asset.mapping === "styling-only");
  return {
    shown: shown.length,
    hidden: hidden.length,
    hiddenRefs: hidden.map((item) => item.ref),
    quarantine: quarantine.map((asset) => asset.id),
    unlinkedLooks: unlinked.map((asset) => asset.id),
  };
}
