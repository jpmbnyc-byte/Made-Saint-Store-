import type { HouseProduct } from "@/lib/house-catalogue";

export const LAUNCH_SUIT_COLORS = [
  { id: "carbon", name: "Carbon", buyShare: 65, hex: "#30312e", description: "Soft charcoal black" },
  { id: "olive", name: "Olive", buyShare: 35, hex: "#646650", description: "Muted earthy olive" },
] as const;

export const TONAL_LAUNCH_ASSETS = "/editorial/tonal/launch/";
const carbon = `${TONAL_LAUNCH_ASSETS}carbon-look-mobile.webp`;
const olive = `${TONAL_LAUNCH_ASSETS}olive-look-mobile.webp`;
const suitColors = LAUNCH_SUIT_COLORS.map(({ name }) => name);
const suitGallery = [
  { src: carbon, color: "Carbon", label: "Worn as a set", aspect: "4 / 5" },
  { src: olive, color: "Olive", label: "Worn as a set", aspect: "4 / 5" },
];
const suitCloth = "Proposed textured wool–silk cloth with cashmere for softness and a dry, lightly pebbled surface";

type LaunchEntry = {
  baseRetailUsd: number;
  unitShare: number;
  product: HouseProduct;
};

const assortment = [
  {
    baseRetailUsd: 375, unitShare: 21,
    product: {
      id: "tonal-leisure-jacket", name: "Collared Leisure Jacket", category: "Leisure & Tailoring",
      colors: suitColors, status: "enquiry", image: carbon, pairWith: "tonal-leisure-trouser",
      description: "A collared jacket with an easy shoulder, a tonal chest signature and a clean back. Cut to match the pleated leisure trouser.",
      gallery: [
        ...suitGallery,
        { src: `${TONAL_LAUNCH_ASSETS}carbon-plain-back-detail.webp`, color: "Carbon", label: "Plain back and collar", aspect: "3 / 5" },
        { src: `${TONAL_LAUNCH_ASSETS}olive-plain-back-detail.webp`, color: "Olive", label: "Plain back and collar", aspect: "3 / 5" },
      ],
      details: [
        suitCloth,
        "Lightly structured shoulder with sleeve ease built into the pattern",
        "Cupro sleeve lining, bound interior seams and a concealed two-way metal zip",
        "Tonal chest embroidery and a plain back",
      ],
    },
  },
  {
    baseRetailUsd: 265, unitShare: 27,
    product: {
      id: "tonal-leisure-trouser", name: "Pleated Leisure Trouser", category: "Trousers",
      colors: suitColors, status: "enquiry", image: carbon, gallery: suitGallery, pairWith: "tonal-leisure-jacket",
      description: "A pleated trouser with room through the thigh and a clean fall. Cut from the same cloth as the collared leisure jacket.",
      details: [
        suitCloth,
        "Forward pleats, a shaped waistband and a clean pressed crease",
        "Curtained waistband, partial cupro lining and bound pocket bags",
        "Reinforced pocket openings and an allowance at the hem for alterations",
      ],
    },
  },
  {
    baseRetailUsd: 195, unitShare: 20,
    product: {
      id: "fine-gauge-roll-neck", name: "Fine-Gauge Roll Neck", category: "Knitwear",
      colors: ["Graphite", "Butter"], status: "enquiry",
      image: "/house-products/source-views/smooth-butter.webp",
      description: "A fine roll neck that layers under the leisure jacket, in Graphite or Butter.",
      gallery: [
        { src: `${TONAL_LAUNCH_ASSETS}graphite-roll-neck-crushed-nylon.webp`, label: "Styling visualization", color: "Graphite", aspect: "4 / 5" },
        { src: "/house-products/source-views/smooth-butter.webp", label: "Front, back and collar detail", color: "Butter", aspect: "4 / 5" },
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
      colors: ["Black"], status: "enquiry", image: "/house-products/launch/black-crushed-nylon.webp",
      description: "A tapered black trouser with a dry, crushed surface and room through the thigh.",
      gallery: [
        { src: "/house-products/launch/black-crushed-nylon.webp", label: "Front, back and fabric detail", color: "Black", aspect: "2 / 3" },
        { src: `${TONAL_LAUNCH_ASSETS}graphite-roll-neck-crushed-nylon.webp`, label: "Styling visualization", color: "Black", aspect: "4 / 5" },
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
      colors: ["Washed Indigo"], status: "enquiry", image: "/house-products/gabriel-denim-back.webp",
      description: "A limited washed-indigo zip jacket with St Gabriel artwork across the back and tonal detail at the chest.",
      gallery: [
        { src: "/house-products/gabriel-denim-back.webp", label: "St Gabriel back artwork", color: "Washed Indigo", aspect: "4 / 5" },
        { src: "/house-products/source-views/gabriel-denim-front.webp", label: "Front with tonal chest print", color: "Washed Indigo", aspect: "1 / 1" },
        { src: `${TONAL_LAUNCH_ASSETS}st-gabriel-denim-on-model.webp`, label: "Styling visualization", color: "Washed Indigo", aspect: "4 / 5" },
      ],
      details: [
        "Proposed 13 oz long-staple cotton denim with a controlled indigo wash",
        "Boxy zip construction with reinforced pockets, felled seams and a metal zip",
        "Distressed St Gabriel back artwork with dedicated wash and rub-fastness trials",
      ],
    },
  },
  {
    baseRetailUsd: 295, unitShare: 12,
    product: {
      id: "sculpted-runner-black-bone", name: "Sculpted Runner", category: "Footwear",
      colors: ["Black / Bone"], status: "development",
      description: "A black upper over a sculpted bone sole. Join the enquiry list for the opening colorway.",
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
      colors: ["Butter"], status: "enquiry", image: "/house-products/launch/butter-crescent-sling.webp",
      description: "A butter suede crescent sling with an adjustable strap and a curved zip opening.",
      gallery: [
        { src: "/house-products/launch/butter-crescent-sling.webp", label: "Product view", color: "Butter", aspect: "4 / 5" },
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

export const LAUNCH_ASSORTMENT = assortment.map(({ baseRetailUsd, unitShare, product }) => ({
  unitShare,
  product: { ...product, priceUsd: baseRetailUsd * 1.5 } satisfies HouseProduct,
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
