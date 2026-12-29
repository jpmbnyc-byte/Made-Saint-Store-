import type { HouseProduct } from "@/lib/house-catalogue";

export const LAUNCH_SUIT_COLORS = [
  { id: "carbon", name: "Carbon", buyShare: 65, hex: "#30312e", description: "Soft charcoal black" },
  { id: "olive", name: "Olive", buyShare: 35, hex: "#646650", description: "Muted earthy olive" },
] as const;

export const TONAL_LAUNCH_ASSETS = "/editorial/tonal/launch/";
export function tonalStudioPhoto(color: string, view: "wide" | "mobile" | "look" | "jacket" | "trouser" = "look") {
  const tone = color.toLowerCase();
  const name = view === "trouser" ? `pleated-tapered-trouser-${tone}-front` : `single-breasted-leisure-jacket-patch-pockets-${tone}-${view === "jacket" ? "front" : "worn-set"}`;
  return `${TONAL_LAUNCH_ASSETS}made-saint-${name}.webp`;
}

const suitColors = LAUNCH_SUIT_COLORS.map(({ name }) => name);
const suitCloth = "Solid Italian stretch fabric · 85% polyamide, 15% elastane";

function suitGallery(piece: "jacket" | "trouser") {
  return LAUNCH_SUIT_COLORS.flatMap(({ name: color }) => [
    { src: tonalStudioPhoto(color), color, label: "Worn as a set", aspect: "4 / 5" },
    { src: tonalStudioPhoto(color, piece), color, label: "Front", aspect: "4 / 5" },
  ]);
}

export const runner1212Colors = ["Cognac", "Butter", "Chocolate", "Stone", "Black", "Cobalt", "Petrol"] as const;

const runner1212Views = [
  ["01-outer", "Outer profile"],
  ["02-inner", "Inner profile"],
  ["03-front-quarter", "Front three-quarter"],
  ["04-rear-quarter", "Rear three-quarter"],
  ["05-front", "Front"],
  ["06-heel", "Heel"],
  ["07-top", "Top"],
  ["08-outsole", "Outsole"],
] as const;

type LaunchEntry = {
  baseRetailUsd?: number;
  retailUsd?: number;
  unitShare: number;
  product: HouseProduct;
};

const assortment = [
  {
    baseRetailUsd: 375, unitShare: 21,
    product: {
      id: "tonal-leisure-jacket", name: "Signature Leisure Jacket", category: "Leisure & Tailoring",
      colors: suitColors, status: "enquiry", image: tonalStudioPhoto("Carbon", "jacket"), pairWith: "tonal-leisure-trouser",
      description: "A notch-lapel jacket with patch pockets, a tonal chest signature and a clean back. Cut from Italian stretch cloth to match the pleated leisure trouser.",
      gallery: suitGallery("jacket"),
      details: [
        suitCloth,
        "Lightly structured shoulder with sleeve ease built into the pattern",
        "Notch lapels, a button front and patch pockets",
        "Tonal chest embroidery and a plain back",
      ],
    },
  },
  {
    baseRetailUsd: 265, unitShare: 27,
    product: {
      id: "tonal-leisure-trouser", name: "Pleated Leisure Trouser", category: "Trousers",
      colors: suitColors, status: "enquiry", image: tonalStudioPhoto("Carbon", "trouser"), gallery: suitGallery("trouser"), pairWith: "tonal-leisure-jacket",
      description: "A pleated trouser with room through the thigh and a clean fall. Cut from the same Italian stretch cloth as the signature leisure jacket.",
      details: [
        suitCloth,
        "Forward pleats, a shaped waistband and a clean pressed crease",
        "Reinforced pocket openings and an allowance at the hem for alterations",
      ],
    },
  },
  {
    baseRetailUsd: 195, unitShare: 20,
    product: {
      id: "fine-gauge-roll-neck", name: "Fine-Gauge Roll Neck", category: "Knitwear",
      colors: ["Graphite", "Butter"], status: "enquiry",
      image: "/house-products/source-views/made-saint-fine-gauge-roll-neck-sweater-butter-front.webp",
      description: "A fine roll neck that layers under the leisure jacket, in Graphite or Butter.",
      gallery: [
        { src: `${TONAL_LAUNCH_ASSETS}made-saint-fine-gauge-roll-neck-sweater-graphite-worn.webp`, label: "Styling visualization", color: "Graphite", aspect: "4 / 5" },
        { src: "/house-products/source-views/made-saint-fine-gauge-roll-neck-sweater-butter-front.webp", label: "Front", color: "Butter", aspect: "4 / 5" },
        { src: "/house-products/source-views/made-saint-fine-gauge-roll-neck-sweater-butter-back.webp", label: "Back", color: "Butter", aspect: "4 / 5" },
        { src: "/house-products/source-views/made-saint-fine-gauge-roll-neck-sweater-butter-front-back-collar-detail.webp", label: "Front, back and collar detail", color: "Butter", aspect: "4 / 5" },
      ],
      details: [
        "Proposed fine-gauge extra-fine merino, cashmere and silk yarn",
        "Fully fashioned shoulders and linked seams for a smooth layer under tailoring",
        "Double-layer roll collar with reinforced rib at the cuffs and hem",
      ],
    },
  },
  {
    baseRetailUsd: 245, unitShare: 10,
    product: {
      id: "black-crushed-nylon-trouser", name: "Crushed-Nylon Tailored Trouser", category: "Trousers",
      colors: ["Black"], status: "enquiry", image: "/house-products/launch/made-saint-tapered-crushed-nylon-trouser-black-front-back-fabric-detail.webp",
      description: "A tapered black trouser with a dry, crushed surface and room through the thigh.",
      gallery: [
        { src: "/house-products/launch/made-saint-tapered-crushed-nylon-trouser-black-front-back-fabric-detail.webp", label: "Front, back and fabric detail", color: "Black", aspect: "2 / 3" },
        { src: `${TONAL_LAUNCH_ASSETS}made-saint-fine-gauge-roll-neck-sweater-graphite-worn.webp`, label: "Styling visualization", color: "Black", aspect: "4 / 5" },
      ],
      details: [
        "Proposed high-tenacity nylon with a mechanically crushed matte finish",
        "Shaped knee, gusseted crotch and reinforced pocket openings",
        "Bound internal seams and a low-profile waistband closure",
      ],
    },
  },
  {
    baseRetailUsd: 425, unitShare: 6,
    product: {
      id: "gabriel-denim", name: "St Gabriel Zip Denim Jacket", category: "Outerwear",
      colors: ["Washed Indigo", "Washed Black"], status: "enquiry", image: "/house-products/source-views/made-saint-gabriel-zip-denim-jacket-washed-indigo-front.webp",
      description: "A limited zip denim jacket in Washed Indigo or Washed Black with St Gabriel artwork across the back and tonal detail at the chest.",
      gallery: [
        { src: "/house-products/source-views/made-saint-gabriel-zip-denim-jacket-washed-indigo-front.webp", label: "Front", color: "Washed Indigo", aspect: "1 / 1" },
        { src: `${TONAL_LAUNCH_ASSETS}st-gabriel-back-art-reference.webp`, label: "Back", color: "Washed Indigo", aspect: "645 / 605" },
        { src: `${TONAL_LAUNCH_ASSETS}made-saint-gabriel-zip-denim-jacket-washed-indigo-worn.webp`, label: "Styling visualization", color: "Washed Indigo", aspect: "4 / 5" },
        { src: "/house-products/gabriel-denim/made-saint-gabriel-zip-denim-jacket-washed-black-front.webp", label: "Front", color: "Washed Black" },
        { src: "/house-products/gabriel-denim/made-saint-gabriel-zip-denim-jacket-washed-black-back.webp", label: "Back", color: "Washed Black" },
      ],
      details: [
        "Proposed 13 oz long-staple cotton denim with a controlled wash",
        "Boxy zip construction with reinforced pockets, felled seams and a metal zip",
        "Distressed St Gabriel back artwork with dedicated wash and rub-fastness trials",
      ],
    },
  },
  {
    retailUsd: 550, unitShare: 12,
    product: {
      id: "sculpted-runner-black-bone", name: "1212 Runner", category: "Footwear",
      colors: runner1212Colors, status: "order",
      image: "/footwear/lineup/1212-cognac.webp",
      gallery: [
        ...runner1212Colors.flatMap(color => runner1212Views.map(([view, label]) => ({
          src: view === "01-outer" ? `/footwear/lineup/1212-${color.toLowerCase()}.webp` : `/footwear/1212/1212-${color.toLowerCase()}-${view}.webp`, label, color, aspect: view === "01-outer" ? "5 / 3" : "3 / 2",
        }))),
        { src: "/footwear/lineup/1212-chocolate-closeup.webp", label: "Panel detail", color: "Chocolate", aspect: "1600 / 786" },
      ],
      description: "Perforated overlays follow the curve of the mesh upper. A sculpted ivory sole carries the wave through the heel. Made to order in seven colors.",
      details: [
        "Proposed full-grain leather overlays with breathable engineered mesh",
        "Dual-density foam midsole with a sculpted sidewall and rubber at high-wear zones",
        "Padded heel counter and removable contoured footbed",
      ],
    },
  },
  {
    baseRetailUsd: 225, unitShare: 4,
    product: {
      id: "butter-crescent-sling", name: "Crescent Sling", category: "Accessories",
      colors: ["Butter"], status: "enquiry", image: "/house-products/launch/made-saint-suede-crescent-sling-bag-butter-front.webp",
      description: "A butter suede crescent sling with an adjustable strap and a curved zip opening.",
      gallery: [
        { src: "/house-products/launch/made-saint-suede-crescent-sling-bag-butter-front.webp", label: "Front", color: "Butter", aspect: "4 / 5" },
        { src: `${TONAL_LAUNCH_ASSETS}olive-butter-roll-neck-sling.webp`, label: "Styling visualization", color: "Butter", aspect: "4 / 5" },
      ],
      details: [
        "Proposed fine-nap goatskin suede with a dense cotton-twill lining",
        "Reinforced strap anchors, a leather-backed adjustable strap and a lined slip pocket",
        "Curved metal zip with a leather pull",
      ],
    },
  },
] satisfies readonly LaunchEntry[];

export const LAUNCH_ASSORTMENT = assortment.map(({ baseRetailUsd, retailUsd, unitShare, product }) => ({
  unitShare,
  product: { ...product, priceUsd: retailUsd ?? baseRetailUsd! * 1.5 } satisfies HouseProduct,
}));

export const [launchJacket, launchTrouser] = LAUNCH_ASSORTMENT.map(({ product }) => product);
export const LAUNCH_SUIT_PRICE = launchJacket.priceUsd + launchTrouser.priceUsd;

export function formatCollectionPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
