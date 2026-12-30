import type { HouseProduct } from "@/lib/house-catalogue";

export const KILDARE_PATH = "/kildare";
export const KILDARE_JACKET_ID = "kildare-jacket";
export const KILDARE_TROUSER_ID = "kildare-trouser";

/**
 * Five cloths, one cut, sharpest first: the first cloth fronts the suit wherever one picture stands for all.
 * Codes match the workshop book: R069 jacket with vest, R070 trouser. Only three of the cloths are denim.
 */
export const KILDARE_CLOTHS = [
  { slug: "vintage-black", name: "Vintage Black", code: "VB", kind: "selvedge denim", cloth: "Redline selvedge denim, tobacco thread", line: "Black, and already a little worn at the edges.", wear: "The easiest of the five to wear in the evening." },
  { slug: "raw-indigo", name: "Raw Indigo", code: "RI", kind: "selvedge denim", cloth: "Redline selvedge denim, tobacco thread", line: "Deep, dry and new. It will fade where you move.", wear: "New indigo can rub off. Keep it from pale seats and pale shoes at first." },
  { slug: "natural-oak", name: "Natural Oak", code: "OA", kind: "cotton and linen", cloth: "Cotton and linen basket weave, sand thread", line: "The colour of the wood it is named for.", wear: "An open weave can catch. Mind rough walls and loose clasps." },
  { slug: "mineral-blue", name: "Mineral Blue", code: "MB", kind: "cotton and linen", cloth: "Cotton and linen with ivory yarns, flax thread", line: "Blue from across the room. Ivory up close.", wear: "The pattern is busy. Keep the shirt plain." },
  { slug: "ice-blue", name: "Ice Blue", code: "IB", kind: "washed denim", cloth: "Washed denim, pale flax thread", line: "Washed pale, and left whole.", wear: "It will show a mark, so wear it somewhere clean." },
] as const;

const DIR = "/house-products/kildare";
const colors = KILDARE_CLOTHS.map(({ name }) => name);
const notes = (ref: string) => Object.fromEntries(KILDARE_CLOTHS.map(({ name, code, cloth, line, wear }) => [name, `${line} ${cloth}. ${wear} ${ref}-${code}.`]));

type Close = readonly [file: string, label: string, aspect: string];

/** The picture that opens each cloth: near enough to read the stitching and the oak. */
export const KILDARE_LEAD = "Worn, up close";
const LEAD: Record<string, Close> = {
  "vintage-black": ["made-saint-kildare-suit-vintage-black-him-and-her-window-light", KILDARE_LEAD, "4 / 5"],
  "raw-indigo": ["made-saint-kildare-selvedge-denim-suit-raw-indigo-worn-close", KILDARE_LEAD, "4 / 5"],
  "natural-oak": ["natural-oak-her", KILDARE_LEAD, "2 / 3"],
  "mineral-blue": ["made-saint-kildare-cotton-linen-suit-mineral-blue-worn-close", KILDARE_LEAD, "4 / 5"],
  "ice-blue": ["made-saint-kildare-washed-denim-suit-ice-blue-worn-close", KILDARE_LEAD, "4 / 5"],
};

/** Then the whole suit, the other wearer, and the parts, each shown with the cloth it was made in. */
const CLOSE: Record<string, readonly Close[]> = {
  "vintage-black": [["vintage-black-her", "On her", "2 / 3"], ["vintage-black-close", "On him", "2100 / 2970"]],
  "raw-indigo": [["raw-indigo-her", "On her", "2 / 3"], ["detail-pocket", "The red line", "1 / 1"], ["detail-label", "Inside the collar", "1 / 1"]],
  "natural-oak": [["natural-oak-close", "On him", "2100 / 2970"], ["detail-knee", "The knee", "1 / 1"]],
  "mineral-blue": [["mineral-blue-her", "On her", "2 / 3"], ["detail-knee", "The knee", "1 / 1"]],
  "ice-blue": [["ice-blue-her", "On her", "2 / 3"], ["detail-oak", "The oak badge", "1 / 1"], ["ice-blue-sleeve", "The left sleeve", "2100 / 2970"]],
};

const worn = ({ slug, name }: (typeof KILDARE_CLOTHS)[number]) => [
  LEAD[slug],
  [`${slug}-him`, "Worn as a set", "2480 / 3508"] as const,
  ...CLOSE[slug],
  [`made-saint-kildare-fleece-vest-${slug}-drawing`, "The fleece vest, drawn", "1 / 1"] as const,
  [`${slug}-flat`, "Jacket and trouser", "1 / 1"] as const,
].map(([file, label, aspect]) => ({ src: `${DIR}/${file}.webp`, label, color: name, aspect }));

export const KILDARE_PRODUCTS: HouseProduct[] = [
  {
    id: KILDARE_JACKET_ID, name: "Kildare Jacket", category: "Leisure & Tailoring", colors, status: "enquiry", priceUsd: 1150,
    description: "A point-collar work jacket with a button-in fleece vest.",
    image: `${DIR}/vintage-black-jacket-front.webp`, pairWith: KILDARE_TROUSER_ID,
    gallery: KILDARE_CLOTHS.flatMap((cloth) => [
      { src: `${DIR}/${cloth.slug}-jacket-front.webp`, label: "Front", color: cloth.name },
      ...(cloth.slug === "natural-oak" ? [
        { src: `${DIR}/natural-oak-fleece-interior-v2.webp`, label: "Fleece at the neck (render)", color: cloth.name, aspect: "1 / 1" },
        { src: `${DIR}/natural-oak-fleece-fastening-v2.webp`, label: "Button-in fleece detail (render)", color: cloth.name, aspect: "1 / 1" },
      ] : []),
      ...worn(cloth),
    ]),
    colorNotes: notes("R069"),
  },
  {
    id: KILDARE_TROUSER_ID, name: "Kildare Trouser", category: "Trousers", colors, status: "enquiry", priceUsd: 450,
    description: "A straight double-knee work trouser.",
    image: `${DIR}/vintage-black-trouser-front.webp`, pairWith: KILDARE_JACKET_ID,
    gallery: KILDARE_CLOTHS.flatMap((cloth) => [
      { src: `${DIR}/${cloth.slug}-trouser-front.webp`, label: "Front", color: cloth.name },
      ...worn(cloth),
    ]),
    colorNotes: notes("R070"),
  },
];

export const KILDARE_SET = {
  id: "kildare", name: "The Kildare Suit", jacketId: KILDARE_JACKET_ID, openWith: KILDARE_LEAD,
  description: "Made to be worn, then worn in. A point-collar jacket, a straight trouser with a double knee, and a fleece vest that buttons in when it turns cold. Cut for him and for her, and named for Saint Brigid's church of the oak.",
};

/** Him and her in one cloth, framed alike: close for two cloths, full length for the rest. */
export function kildarePair(color: string) {
  const slug = KILDARE_CLOTHS.find(({ name }) => name === color)?.slug ?? "raw-indigo";
  const him = slug === "vintage-black" || slug === "natural-oak" ? `${slug}-close` : `${slug}-him`;
  return { him: `${DIR}/${him}.webp`, her: `${DIR}/${slug}-her.webp` };
}

/** A finished look for The Edit and the Fit Locker: the suit over a washed indigo shirt, with the Genesis in Midnight Navy. */
export function kildareEditHref(color: string) {
  const pieces = [`${KILDARE_JACKET_ID}~${color}`, `${KILDARE_TROUSER_ID}~${color}`, "essential-shirt~Washed Indigo", "0101-genesis-leather~Midnight Navy"];
  return `/look/edit?${new URLSearchParams({ occasion: "travel", fit: "relaxed", pieces: pieces.join(",") })}`;
}

/** Two suits in one request, so a couple is measured and quoted together. */
export function kildarePairHref(color: string) {
  const note = `Two Kildare Suits, his and hers. First suit: ${color}. Second suit: ${color}, or another cloth. Please advise on size for each of us.`;
  return `/wardrobe?${new URLSearchParams({ scope: "look", note, match: `Kildare Jacket — ${color}|Kildare Trouser — ${color}` })}#introduction`;
}
