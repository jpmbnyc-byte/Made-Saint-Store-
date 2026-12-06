import { HOUSE_PRODUCTS, houseProductById, type HouseProduct } from "@/lib/house-catalogue";
import { PRODUCTS } from "@/lib/business";
import { WARDROBE_LOOKS } from "@/lib/pieces";
import { garmentView } from "@/lib/garment-views";

/**
 * Make it your look: four slots filled from the collection. Pure data and URL
 * state, shared by the page and its tests.
 */
export type SlotId = "trouser" | "knit" | "runner" | "layer";

export const SLOTS: readonly { id: SlotId; number: string; label: string; plural: string; options: readonly string[]; optional?: boolean }[] = [
  { id: "trouser", number: "01", label: "Trouser", plural: "Trousers", options: ["forerunner-trouser", "column-trouser", "saint-fold-trouser", "relaxed-trouser", "carrot-trouser", "made-saint-jeans"] },
  { id: "knit", number: "02", label: "Knit", plural: "Knitwear", options: ["smooth-turtleneck", "cable-turtleneck", "open-weave-polo"] },
  { id: "runner", number: "03", label: "Runner", plural: "Footwear", options: ["1101-runner", "saint-fold-sneaker", "0101-genesis-leather"] },
  { id: "layer", number: "04", label: "Layer", plural: "Layers", options: ["forerunner-jacket", "saint-fold-jacket", "textured-blouson", "oversized-jacket"], optional: true },
];

export type Choice = { id: string; color: string };
export type LookState = { start: string; slots: Partial<Record<SlotId, Choice>> };

export const DEFAULT_STATE: LookState = {
  start: WARDROBE_LOOKS.find((l) => l.slug === "ivory-forest")?.slug ?? WARDROBE_LOOKS[0]!.slug,
  slots: {
    trouser: { id: "column-trouser", color: "Forest" },
    knit: { id: "smooth-turtleneck", color: "Light Grey" },
    runner: { id: "1101-runner", color: "Navy" },
  },
};

/** 1101 colourways have their own photographs in the runner catalogue. */
const RUNNER_1101: Record<string, string> = {
  Taupe: "ms-runner-1101-taupe",
  "Brown Mesh": "ms-runner-1101-butter",
  Teal: "ms-runner-1101-teal",
  Navy: "ms-runner-1101-navy",
  Blush: "ms-runner-1101-blush",
  Onyx: "ms-runner-1101-onyx",
};

export function optionsFor(slot: SlotId): HouseProduct[] {
  const def = SLOTS.find((s) => s.id === slot)!;
  return def.options.map((id) => houseProductById(id)).filter((p): p is HouseProduct => Boolean(p));
}

/** Transparent cut-outs made from the design sheets; each pictures one colour. */
const CUTOUTS: Record<string, { src: string; color: string }> = {
  "smooth-turtleneck": { src: "/house-products/cutouts/smooth-turtleneck.webp", color: "Light Grey" },
  "cable-turtleneck": { src: "/house-products/cutouts/cable-turtleneck.webp", color: "Black" },
  "textured-blouson": { src: "/house-products/cutouts/textured-blouson.webp", color: "Dusty Rose" },
  "oversized-jacket": { src: "/house-products/cutouts/oversized-jacket.webp", color: "Muted Mauve" },
  
  "made-saint-jeans": { src: "/home/card-jeans.webp", color: "Oxblood" },
};

/** The best image for a product in a colour: its own photograph, then a cut-out, then the product image. */
export function imageFor(product: HouseProduct, color: string): string | undefined {
  const view = garmentView(product.id, color);
  if (view) return view.src;
  if (product.id === "1101-runner") {
    const runner = PRODUCTS.find((p) => p.id === RUNNER_1101[color]);
    if (runner) return runner.image;
  }
  const frame = product.gallery?.find((f) => f.color === color && f.label !== "Worn");
  if (frame) return frame.src;
  const cut = CUTOUTS[product.id];
  if (cut) return cut.src;
  return product.gallery?.find((f) => f.color === color)?.src ?? product.image;
}

/** When the image shows a different colour from the one chosen, the colour it shows. */
export function picturedColor(product: HouseProduct, color: string): string | null {
  if (garmentView(product.id, color)) return null;
  if (product.id === "1101-runner" && RUNNER_1101[color]) return null;
  if (product.gallery?.some((f) => f.color === color && f.label !== "Worn")) return null;
  const cut = CUTOUTS[product.id];
  return cut && cut.color !== color ? cut.color : null;
}

const valid = (slot: SlotId, c: Choice | undefined): c is Choice => {
  if (!c) return false;
  const def = SLOTS.find((s) => s.id === slot);
  const product = houseProductById(c.id);
  return Boolean(def?.options.includes(c.id) && product && product.colors.includes(c.color));
};

/** URL form: ?look=<slug>&trouser=<id>~<colour>&knit=… (unknown or invalid values are dropped). */
export function encodeState(state: LookState): string {
  const params = new URLSearchParams({ look: state.start });
  for (const slot of SLOTS) {
    const c = state.slots[slot.id];
    if (valid(slot.id, c)) params.set(slot.id, `${c.id}~${c.color}`);
  }
  return params.toString();
}

export function decodeState(query: string | URLSearchParams): LookState {
  const params = typeof query === "string" ? new URLSearchParams(query) : query;
  const look = params.get("look");
  const start = WARDROBE_LOOKS.some((l) => l.slug === look) ? look! : DEFAULT_STATE.start;
  const hasAny = SLOTS.some((s) => params.has(s.id));
  if (!hasAny) return { ...DEFAULT_STATE, start };
  const slots: LookState["slots"] = {};
  for (const slot of SLOTS) {
    const raw = params.get(slot.id);
    if (!raw) continue;
    const [id, color] = raw.split("~");
    const c = { id: id ?? "", color: color ?? "" };
    if (valid(slot.id, c)) slots[slot.id] = c;
  }
  return { start, slots };
}

export function selected(state: LookState): (Choice & { slot: SlotId; product: HouseProduct })[] {
  return SLOTS.flatMap((s) => {
    const c = state.slots[s.id];
    const product = c && houseProductById(c.id);
    return c && product && valid(s.id, c) ? [{ ...c, slot: s.id, product }] : [];
  });
}

/** Private Wardrobe request for the whole look, message prefilled. */
export function enquiryHrefFor(state: LookState): string {
  const pieces = selected(state);
  const look = WARDROBE_LOOKS.find((l) => l.slug === state.start);
  const note = `Make it your look${look ? ` (from ${look.title})` : ""}: ${pieces.map((p) => `${p.product.name}, ${p.color}`).join("; ")}.`;
  const params = new URLSearchParams({ note, scope: "look", ...(look ? { image: look.image } : {}) });
  return `/wardrobe?${params.toString()}#introduction`;
}

/** The builder slot a collection product fills, if any. */
export function slotOf(productId: string): SlotId | undefined {
  return SLOTS.find((s) => s.options.includes(productId))?.id;
}

export const ALL_OPTION_IDS = new Set(SLOTS.flatMap((s) => s.options));
export const builderCatalogueComplete = () => [...ALL_OPTION_IDS].every((id) => HOUSE_PRODUCTS.some((p) => p.id === id));

/** True when the chosen colour is shown digitally rather than photographed. */
export function isRendered(product: HouseProduct, color: string): boolean {
  return Boolean(garmentView(product.id, color)?.rendered);
}

/** Display tones for swatch chips. Illustrative, not production colour standards. */
export const SWATCH: Record<string, string> = {
  Forest: "#2f4a3a", Black: "#1c1a17", Ivory: "#efe8da", Ink: "#1e2433", "Dusty Rose": "#c9a0a4", Mauve: "#8e6f7d",
  "Muted Mauve": "#9a8290", "Light Grey": "#b9b8b4", "Butter Yellow": "#e8d08c", "Petrol Teal": "#23494f",
  Taupe: "#8a7562", Camel: "#b08a5e", "Brown Mesh": "#5b4230", Teal: "#1f5458", Navy: "#1d2a44", Blush: "#d7a9a6", Onyx: "#1a1a1a",
  "Santorini Navy": "#26364f", Espresso: "#3d2b22", "Vintage Black": "#262422", Oxblood: "#5b2124", "Oxblood / Ivory": "#5b2124", "Midnight Navy": "#1d2537", Charcoal: "#3b3b3a", Chocolate: "#5a3724",
  Olive: "#6b7a3a", "Rinse Indigo": "#1f2b44", "Light Blue": "#a9bfd6", Plum: "#4a2a45", "Washed Black": "#2b2b2b", "Washed Indigo": "#4a6587",
};
