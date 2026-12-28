import type { Candidate, Palette } from "@/lib/style-edit";
import { chroma, hexToLab, type Lab } from "@/lib/color";

/**
 * What a stylist sees when a garment is held up: its color as photographed, its cloth and
 * surface, how much room it takes, how formal it is, and how loudly it speaks.
 * These are styling judgements about real catalogue pieces. They are not specifications, and
 * nothing here is shown as a composition or a fibre claim.
 */
export type Surface = "smooth" | "dry" | "brushed" | "textured" | "technical";
export type Traits = {
  hex: string;
  /** Plain-language cloth, used in the stylist's note. */
  cloth: string;
  surface: Surface;
  /** 1 fine, 2 mid, 3 heavy. Decides what can go beneath what. */
  weight: 1 | 2 | 3;
  /** 1 close, 2 easy, 3 full. */
  volume: 1 | 2 | 3;
  /** 1 sport, 5 formal. The house makes no 5. */
  formality: 1 | 2 | 3 | 4 | 5;
  /** 0 quiet, 1 present, 2 the statement in the room. */
  voice: 0 | 1 | 2;
  /** Pieces cut from one cloth share a set name. */
  set?: string;
};

type Base = Omit<Traits, "hex" | "voice"> & { voice?: Traits["voice"]; colors: Record<string, string | [string, Traits["voice"]]> };

const TRAITS: Record<string, Base> = {
  "tonal-leisure-jacket": { cloth: "matte stretch cloth", surface: "dry", weight: 2, volume: 1, formality: 4, set: "leisure", colors: { Carbon: "#30312e", Olive: "#4b4a33" } },
  "tonal-leisure-trouser": { cloth: "matte stretch cloth", surface: "dry", weight: 2, volume: 2, formality: 4, set: "leisure", colors: { Carbon: "#30312e", Olive: "#4b4a33" } },
  "saint-art-rugby": { cloth: "artwork-led rugby cloth", surface: "dry", weight: 2, volume: 2, formality: 2, voice: 2, colors: { Cobalt: "#184398", Black: "#242325", "Forest / Navy": "#293e2c", "Cobalt / Ivory": "#2350a0", "Charcoal / Black": "#353434" } },
  "cable-turtleneck": { cloth: "dimensional cable knit", surface: "textured", weight: 3, volume: 2, formality: 3, voice: 1, colors: { Black: "#252424", "Muted Mauve": "#86636d" } },
  "smooth-turtleneck": { cloth: "smooth knit", surface: "smooth", weight: 1, volume: 2, formality: 4, voice: 1, colors: { "Light Grey": "#a8a4a5", "Petrol Teal": "#0e4c58" } },
  "fine-gauge-roll-neck": { cloth: "fine-gauge knit", surface: "smooth", weight: 1, volume: 1, formality: 4, colors: { Graphite: "#414047", Butter: ["#f0e3a0", 1] } },
  "essential-shirt": { cloth: "washed jersey", surface: "dry", weight: 1, volume: 3, formality: 2, colors: { "Washed Black": "#2d2e33", "Washed Indigo": "#1e3f51", "Butter Yellow": ["#e9d49e", 1] } },
  "open-weave-polo": { cloth: "open-weave knit", surface: "textured", weight: 3, volume: 3, formality: 3, voice: 2, colors: { Navy: "#2b2d3a" } },
  "gabriel-denim": { cloth: "washed denim", surface: "textured", weight: 3, volume: 3, formality: 2, voice: 2, colors: { "Washed Indigo": "#617087", "Washed Black": ["#3e3e3e", 1] } },
  "carrot-trouser": { cloth: "pressed cloth", surface: "dry", weight: 2, volume: 2, formality: 4, colors: { Navy: "#1f1f28", Charcoal: "#303030", Chocolate: "#583320", Taupe: "#b8a18e", Ivory: "#eddeca", Camel: "#c4926a" } },
  "black-crushed-nylon-trouser": { cloth: "dry, crushed nylon", surface: "technical", weight: 1, volume: 2, formality: 3, colors: { Black: "#212121" } },
  "column-trouser": { cloth: "pressed cloth", surface: "dry", weight: 2, volume: 2, formality: 4, colors: { Black: "#1c1a17", Forest: "#233a2d", Cobalt: ["#141c6e", 2], Lilac: ["#a5879d", 1], Mustard: ["#cc8b32", 2] } },
  "corduroy-column-trouser": { cloth: "fine-wale corduroy", surface: "textured", weight: 3, volume: 2, formality: 3, colors: { "Rust": ["#5a1a0a", 1] } },
  "knit-column-trouser": { cloth: "fine-gauge knit", surface: "smooth", weight: 2, volume: 2, formality: 3, colors: { "Warm Taupe": ["#795e49", 0] } },
  "leisure-column-trouser": { cloth: "brushed fleece", surface: "brushed", weight: 3, volume: 2, formality: 2, colors: { "Bone": ["#dcc8b2", 0] } },
  "straight-leg-trouser": { cloth: "pressed cloth", surface: "dry", weight: 2, volume: 2, formality: 4, colors: { "Tobacco": ["#7b5836", 0] } },
  "relaxed-trouser": { cloth: "soft, draped cloth", surface: "brushed", weight: 2, volume: 3, formality: 3, voice: 1, colors: { "Dusty Rose": "#c9a0a4", Mauve: "#8a5b4e" } },
  "saint-fold-trouser": { cloth: "nylon taffeta", surface: "technical", weight: 1, volume: 3, formality: 1, voice: 1, set: "saint-fold", colors: { "Ivory Oxblood": "#e2d5bd", "Ink Slate": "#262b3d", "Olive Cacao": "#3d2b22" } },
  "kildare-jacket": { cloth: "sturdy woven cloth", surface: "textured", weight: 3, volume: 3, formality: 2, voice: 1, set: "kildare", colors: { "Raw Indigo": "#1d222f", "Vintage Black": "#232223", "Ice Blue": "#8da2b5", "Natural Oak": "#b9a07c", "Mineral Blue": "#56687c" } },
  "kildare-trouser": { cloth: "sturdy woven cloth", surface: "textured", weight: 3, volume: 2, formality: 2, set: "kildare", colors: { "Raw Indigo": "#1d222f", "Vintage Black": "#232223", "Ice Blue": "#8da2b5", "Natural Oak": "#b9a07c", "Mineral Blue": "#56687c" } },
  "saint-fold-jacket": { cloth: "nylon taffeta", surface: "technical", weight: 2, volume: 3, formality: 1, voice: 2, set: "saint-fold", colors: { "Ivory Oxblood": "#e2d5bd", "Ink Slate": "#262b3d", "Olive Cacao": "#3d2b22" } },
  "forerunner-jacket": { cloth: "brushed cashmere and wool", surface: "brushed", weight: 3, volume: 2, formality: 3, voice: 1, set: "forerunner", colors: { Camel: "#a67c52" } },
  "forerunner-trouser": { cloth: "brushed cashmere and wool", surface: "brushed", weight: 2, volume: 3, formality: 4, set: "forerunner", colors: { Camel: "#a67c52" } },
  "sculpted-runner-black-bone": { cloth: "leather and mesh", surface: "technical", weight: 2, volume: 3, formality: 1, voice: 1, colors: { Cognac: ["#b3541e", 2], Butter: ["#ebbd6d", 2], Chocolate: ["#5f3529", 0], Stone: ["#927565", 0], Black: ["#22201f", 0], Cobalt: ["#0c4bb0", 2], Petrol: "#4d5d6d" } },
  "saint-fold-sneaker": { cloth: "layered leather", surface: "smooth", weight: 1, volume: 1, formality: 3, colors: { "Santorini Navy": "#26364f", Espresso: "#3d2b22" } },
  "0101-genesis-leather": { cloth: "gathered leather", surface: "smooth", weight: 2, volume: 3, formality: 2, colors: { "Butter Yellow": ["#e7c799", 1], "Vintage Black": "#262422", Oxblood: ["#5a1920", 1], "Midnight Navy": "#1d2537" } },
  "0101-genesis-textile": { cloth: "gathered textile", surface: "technical", weight: 1, volume: 3, formality: 2, colors: { "Onyx / Ivory": "#1a1a1a" } },
  "1101-runner": { cloth: "leather and open mesh", surface: "technical", weight: 2, volume: 3, formality: 2, colors: { Taupe: "#936f56", "Brown Mesh": "#5b4539", Teal: ["#1f5458", 1], Navy: "#1d2a44", Blush: ["#b8736f", 1], Onyx: "#2a2a2a" } },
  "butter-crescent-sling": { cloth: "suede", surface: "brushed", weight: 1, volume: 1, formality: 3, voice: 1, colors: { Butter: "#e8d08c" } },
  "brooklyn-heritage-cap": { cloth: "fine corduroy", surface: "textured", weight: 1, volume: 1, formality: 1, colors: { "Midnight Navy": "#1d2537", Black: "#1a1918", "Saint Red": ["#7d1a22", 1], "Petrol Teal": ["#123c48", 1] } },
};

const TONE_HEX: Record<Palette, string> = { dark: "#2a2a2a", earth: "#8a6f55", light: "#e8e0d0", blue: "#2f4560", accent: "#B03236", open: "#8f8a82" };
const cache = new Map<string, Traits>();

/** Traits for a candidate. An unlisted piece is read from its tones, so it is never styled as something it is not. */
export function traitsOf(p: Candidate): Traits {
  const key = `${p.id}~${p.color}`;
  const known = cache.get(key);
  if (known) return known;
  const base = TRAITS[p.id];
  const entry = base?.colors[p.color];
  if (!base || !entry) {
    return { hex: TONE_HEX[p.tones[0] ?? "open"], cloth: "cloth", surface: "dry", weight: 1, volume: p.fit === "relaxed" ? 3 : p.fit === "structured" ? 1 : 2, formality: 2, voice: 0 };
  }
  const { colors: _colors, voice = 0, ...rest } = base;
  void _colors;
  const [hex, own] = typeof entry === "string" ? [entry, voice] as const : entry;
  const traits: Traits = { ...rest, hex, voice: own };
  cache.set(key, traits);
  return traits;
}
export const hasTraits = (id: string, color: string) => Boolean(TRAITS[id]?.colors[color]);

const labs = new Map<string, Lab & { c: number; h: number }>();
export function tone(hex: string) {
  let value = labs.get(hex);
  if (!value) {
    const lab = hexToLab(hex);
    value = { ...lab, c: chroma(lab), h: ((Math.atan2(lab.b, lab.a) * 180) / Math.PI + 360) % 360 };
    labs.set(hex, value);
  }
  return value;
}
/** Black, grey, near-black navy, and the browns and creams that behave as neutrals in a wardrobe. */
export function isNeutral(hex: string) {
  const { L, c, h } = tone(hex);
  return c < 0.03 || (L < 0.34 && c < 0.055) || (h > 25 && h < 112 && c < 0.085);
}
export const hueGap = (a: string, b: string) => {
  const d = Math.abs(tone(a).h - tone(b).h);
  return Math.min(d, 360 - d);
};

