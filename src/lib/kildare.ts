import type { HouseProduct } from "@/lib/house-catalogue";

export const KILDARE_PATH = "/kildare";
export const KILDARE_JACKET_ID = "kildare-jacket";
export const KILDARE_TROUSER_ID = "kildare-trouser";

/** Five cloths, one cut. Codes match the workshop book: R069 jacket with vest, R070 trouser. */
export const KILDARE_CLOTHS = [
  { slug: "raw-indigo", name: "Raw Indigo", code: "RI", cloth: "Redline selvedge denim, tobacco thread", line: "Deep, dry and new. It will fade where you move." },
  { slug: "vintage-black", name: "Vintage Black", code: "VB", cloth: "Redline selvedge denim, tobacco thread", line: "Black, and already a little worn at the edges." },
  { slug: "ice-blue", name: "Ice Blue", code: "IB", cloth: "Washed denim, pale flax thread", line: "Washed pale, and left whole." },
  { slug: "natural-oak", name: "Natural Oak", code: "OA", cloth: "Cotton and linen basket weave, sand thread", line: "The colour of the wood it is named for." },
  { slug: "mineral-blue", name: "Mineral Blue", code: "MB", cloth: "Cotton and linen with ivory yarns, flax thread", line: "Blue from across the room. Ivory up close." },
] as const;

const DIR = "/house-products/kildare";
const colors = KILDARE_CLOTHS.map(({ name }) => name);
const notes = (ref: string) => Object.fromEntries(KILDARE_CLOTHS.map(({ name, code, cloth, line }) => [name, `${line} ${cloth}. ${ref}-${code}.`]));

/** Close pictures from the client book, each shown with the cloth it was made in. */
const CLOSE: Record<string, [file: string, label: string, aspect: string][]> = {
  "raw-indigo": [["detail-label", "Inside the collar", "1 / 1"], ["detail-pocket", "The red line", "1 / 1"]],
  "vintage-black": [["vintage-black-close", "Closer", "2100 / 2970"]],
  "ice-blue": [["ice-blue-sleeve", "The left sleeve", "2100 / 2970"], ["detail-oak", "The oak badge", "1 / 1"]],
  "natural-oak": [["natural-oak-close", "Closer", "2100 / 2970"], ["detail-knee", "The knee", "1 / 1"]],
  "mineral-blue": [["detail-knee", "The knee", "1 / 1"]],
};

const worn = ({ slug, name }: (typeof KILDARE_CLOTHS)[number]) => [
  { src: `${DIR}/${slug}-him.webp`, label: "Worn as a set", color: name, aspect: "2480 / 3508" },
  { src: `${DIR}/${slug}-her.webp`, label: "On her", color: name, aspect: "2 / 3" },
  { src: `${DIR}/${slug}-flat.webp`, label: "Jacket and trouser", color: name, aspect: "1 / 1" },
  ...CLOSE[slug].map(([file, label, aspect]) => ({ src: `${DIR}/${file}.webp`, label, color: name, aspect })),
];

export const KILDARE_PRODUCTS: HouseProduct[] = [
  {
    id: KILDARE_JACKET_ID, name: "Kildare Jacket", category: "Leisure & Tailoring", colors, status: "enquiry", priceUsd: 1150,
    description: "A jacket for people who use their hands, and for the ones they come home to. Room to reach, a second layer at the elbow, and a fleece vest that buttons in when the evening turns cold. Three oak leaves sit on the left sleeve, for Saint Brigid.",
    image: `${DIR}/raw-indigo-jacket-front.webp`, pairWith: KILDARE_TROUSER_ID,
    gallery: KILDARE_CLOTHS.flatMap((cloth) => [
      { src: `${DIR}/${cloth.slug}-jacket-front.webp`, label: "Front", color: cloth.name },
      ...worn(cloth),
    ]),
    colorNotes: notes("R069"),
    details: [
      "Fleece vest included, matched to the cloth. Eleven buttons hold it in; take it out when you are warm",
      "Second layer of cloth at each elbow",
      "Inside pocket at the left chest. Only its stitching shows",
      "Oak badge embroidered on the left sleeve: three leaves and one acorn",
      "Dark matte buttons, five at the front and one at each cuff",
      "Cut with ease. Body and sleeve length are set with you",
    ],
  },
  {
    id: KILDARE_TROUSER_ID, name: "Kildare Trouser", category: "Trousers", colors, status: "enquiry", priceUsd: 450,
    description: "The other half of the suit, and good on its own. A straight, easy leg with a second layer at the knee, because that is where trousers give out first.",
    image: `${DIR}/raw-indigo-trouser-front.webp`, pairWith: KILDARE_JACKET_ID,
    gallery: KILDARE_CLOTHS.flatMap((cloth) => [
      { src: `${DIR}/${cloth.slug}-trouser-front.webp`, label: "Front", color: cloth.name },
      ...worn(cloth),
    ]),
    colorNotes: notes("R070"),
    details: [
      "Second layer of cloth at each knee",
      "Two front pockets, reinforced at both corners. None behind",
      "Concealed zip and one button",
      "Hidden elastic cuff inside the hem. Wear it straight or gathered",
      "Rise, leg and hem are set with you",
    ],
  },
];

export const KILDARE_SET = {
  id: "kildare", name: "The Kildare Suit", jacketId: KILDARE_JACKET_ID,
  description: "Made to be worn, then worn in. One jacket, one trouser and a fleece vest, cut from the same cloth for him and for her. Named for Saint Brigid's church of the oak.",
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
