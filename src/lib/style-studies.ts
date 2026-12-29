import type { Brief, Candidate, Occasion, Direction } from "@/lib/style-edit";
import { isComplete, keyOf, totalFor } from "@/lib/style-edit";
import { canLayer, readLook } from "@/lib/style-reading";
import { isNeutral, tone, traitsOf } from "@/lib/style-traits";

/**
 * Styling studies. Each one teaches a single idea by asking for it. All are open, always:
 * no score to beat, no streak, no clock, and nothing to buy. The answer is a reading.
 */
export type Study = {
  id: string; title: string; brief: string; lesson: string;
  occasion: Occasion; direction: Direction; image: string; alt: string; position?: string;
  /** A piece the study starts from. It stays in the look. */
  given?: string;
  /** Null when the idea is met, otherwise what is still missing. */
  check: (look: Candidate[]) => string | null;
};
const surfaces = (look: Candidate[]) => new Set(look.map(p => traitsOf(p).surface)).size;
const accents = (look: Candidate[]) => look.filter(p => !isNeutral(traitsOf(p).hex));

export const STUDIES: readonly Study[] = [
  {
    id: "one-color", title: "One color, many cloths", occasion: "arrival", direction: "minimal",
    brief: "Compose a look in one color family. Let the cloth do what color usually does.",
    lesson: "When color stops changing, texture becomes the subject.",
    image: "/editorial/tonal/launch/made-saint-single-breasted-leisure-jacket-patch-pockets-olive-worn-set.webp", alt: "Olive jacket and pleated trouser worn as one tone",
    check: look => {
      const hexes = look.map(p => traitsOf(p).hex);
      const spread = Math.max(...hexes.map(h => tone(h).L)) - Math.min(...hexes.map(h => tone(h).L));
      const clash = hexes.some(a => hexes.some(b => Math.hypot(tone(a).a - tone(b).a, tone(a).b - tone(b).b) > 0.05));
      if (clash) return "There is more than one color here. Stay within a single family.";
      if (spread > 0.34) return "The lightest and darkest pieces are far enough apart to read as contrast. Bring them closer.";
      return surfaces(look) >= 3 ? null : "The color is right. Now find at least three different surfaces.";
    },
  },
  {
    id: "single-accent", title: "The single accent", occasion: "everyday", direction: "minimal",
    brief: "Four pieces or more. Only one of them may carry color.",
    lesson: "One accent looks like a decision. Two look like a coincidence.",
    image: "/looks/city-in-stride.webp", alt: "A dark jacket and tan trouser with one vivid runner", position: "50% 80%",
    check: look => {
      if (look.length < 4) return "Four pieces, please. The quiet ones are what make the accent work.";
      const n = accents(look).length;
      return n === 1 ? null : n ? `There are ${n} colors speaking. Choose which one stays.` : "Everything is quiet. Now let one piece speak.";
    },
  },
  {
    id: "break-the-suit", title: "Break the suit", occasion: "work", direction: "tailored",
    brief: "Wear one half of the Signature Leisure Suit, and find the other half somewhere else.",
    lesson: "Separates work when they are clearly different, not almost the same.",
    image: "/editorial/tonal/launch/made-saint-single-breasted-leisure-jacket-patch-pockets-carbon-front.webp", alt: "The Signature Leisure Jacket in Carbon",
    check: look => {
      const n = look.filter(p => traitsOf(p).set === "leisure").length;
      return n === 0 ? "Begin with the leisure jacket or the pleated trouser." : n > 1 ? "That is still the suit. Give up one half of it." : null;
    },
  },
  {
    id: "from-the-shoe", title: "Dress up from the shoe", occasion: "dinner", direction: "tailored", given: "0101-genesis-leather~Oxblood",
    brief: "The oxblood Genesis is already on the floor by the door. Dress it for dinner.",
    lesson: "Start with the loudest piece and let every other choice answer it.",
    image: "/footwear/lineup/genesis-oxblood.webp", alt: "0101 Genesis in oxblood leather",
    check: look => readLook(look, { occasion: "dinner", direction: "tailored" }).occasion >= 0.76 ? null : "The shoe is ready for dinner. Something above it is not there yet.",
  },
  {
    id: "volume", title: "Where the room goes", occasion: "travel", direction: "sport",
    brief: "One full shape, one clean one. Never both, never neither.",
    lesson: "Volume only reads as volume beside something that has none.",
    image: "/looks/set12/made-saint-wide-leg-trouser-elasticated-waist-mauve-worn.webp", alt: "A relaxed trouser falling full to the shoe", position: "50% 70%",
    check: look => {
      const outer = look.find(p => p.role === "layer") ?? look.find(p => p.role === "top"), bottom = look.find(p => p.role === "bottom");
      if (!outer || !bottom) return "A top and a trouser first.";
      const full = [outer, bottom].filter(p => traitsOf(p).volume === 3).length;
      return full === 1 ? null : full ? "Both halves are full. Take the volume out of one." : "Both halves are clean. Give one of them room.";
    },
  },
  {
    id: "restraint", title: "Enough", occasion: "everyday", direction: "minimal",
    brief: "Four pieces for less than $1,300. Make it look like nothing was given up.",
    lesson: "A limit is a point of view.",
    image: "/house-products/essential-shirt/made-saint-heavyweight-washed-t-shirt-indigo-worn-2.webp", alt: "The Essential Shirt in Washed Indigo with a dark trouser",
    check: look => look.length < 4 ? "Four pieces, please." : totalFor(look) >= 1300 ? "A little over. Which piece is not earning its place?" : null,
  },
];
export const studyById = (id: string | null) => STUDIES.find(s => s.id === id);

export const layeringNote = (look: Candidate[]) => {
  const top = look.find(p => p.role === "top"), layer = look.find(p => p.role === "layer");
  return top && layer && !canLayer(top, layer) ? "That knit is too heavy to go beneath that jacket. Change one of them." : null;
};
/** One way the house would answer: the best-reading look that meets the study. */
export function houseAnswer(study: Study, catalogue: Candidate[]): Candidate[] | null {
  const by = (role: Candidate["role"]) => { const all = catalogue.filter(p => p.role === role); const given = all.filter(p => keyOf(p) === study.given); return given.length ? given : all; };
  const context: Pick<Brief, "occasion" | "direction"> = study;
  let best: { look: Candidate[]; score: number } | null = null;
  for (const top of by("top")) for (const bottom of by("bottom")) for (const shoe of by("shoe")) for (const extra of [null, ...by("layer"), ...by("accessory")]) {
    const look = extra ? [top, bottom, shoe, extra] : [top, bottom, shoe];
    if (extra?.role === "layer" && !canLayer(top, extra)) continue;
    if (!isComplete(look)) continue;
    const score = readLook(look, context).score;
    if ((!best || score > best.score) && study.check(look) === null) best = { look, score };
  }
  return best?.look ?? null;
}
