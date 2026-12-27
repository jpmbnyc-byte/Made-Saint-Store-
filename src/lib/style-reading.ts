import type { Brief, Candidate, Direction, Occasion } from "@/lib/style-edit";
import { deltaE } from "@/lib/color";
import { hueGap, isNeutral, tone, traitsOf, type Traits } from "@/lib/style-traits";

/**
 * How the house reads a look. One set of judgements, used three ways: to rank what the stylist
 * composes, to write the note beside it, and to answer a client's own composition in Studies.
 *
 * Price is deliberately absent. A dearer look can never read better for being dearer.
 */
export type Aspect = "Color" | "Proportion" | "Cloth" | "Occasion";
export type Verdict = "resolved" | "close" | "reconsider";
export type Note = { aspect: Aspect; verdict: Verdict; line: string };
export type Reading = { score: number; color: number; proportion: number; cloth: number; occasion: number };

type Context = Pick<Brief, "occasion" | "direction">;
/** Two pieces cut from one cloth, in one color. */
export const isSet = (a: Candidate, b: Candidate) => {
  const s = traitsOf(a).set;
  return Boolean(s) && s === traitsOf(b).set && a.color === b.color && a.role !== b.role;
};
const outerOf = (look: Candidate[]) => look.find(p => p.role === "layer") ?? look.find(p => p.role === "top");
const roleOf = (look: Candidate[], role: Candidate["role"]) => look.find(p => p.role === role);

const pairs = new Map<string, number>();
/** 0 to 1. Neutrals carry anything; two colors need a reason to be together. */
export function colorPair(a: Candidate, b: Candidate): number {
  if (isSet(a, b)) return 1;
  const x = traitsOf(a).hex, y = traitsOf(b).hex;
  const key = x < y ? x + y : y + x;
  const known = pairs.get(key);
  if (known !== undefined) return known;
  const nx = isNeutral(x), ny = isNeutral(y);
  let value: number;
  if (nx && ny) value = Math.abs(tone(x).L - tone(y).L) >= 0.12 ? 0.95 : 0.86;
  else if (nx || ny) value = 0.9;
  else {
    const gap = hueGap(x, y);
    value = gap <= 30 ? 0.92 : gap <= 60 ? 0.68 : gap >= 150 ? 0.6 : 0.36;
  }
  pairs.set(key, value);
  return value;
}
/** Tailoring that almost matches looks like a mistake; tailoring that matches, or clearly doesn't, looks chosen. */
export function nearMatch(a: Candidate, b: Candidate) {
  const x = traitsOf(a), y = traitsOf(b);
  return x.formality >= 3 && y.formality >= 3 && !isSet(a, b) && deltaE(x.hex, y.hex) < 14;
}
/** A bulky knit does not go under a close jacket, whatever the colors are doing. */
export function canLayer(top: Candidate, layer: Candidate) {
  const t = traitsOf(top), l = traitsOf(layer);
  if (t.weight === 3) return l.volume === 3 && l.weight < 3;
  return true;
}
const clamp = (n: number) => Math.max(0, Math.min(1, n));

function colorScore(look: Candidate[], ctx: Context) {
  let sum = 0, n = 0;
  for (let i = 0; i < look.length; i++) for (let j = i + 1; j < look.length; j++) { sum += colorPair(look[i], look[j]); n++; }
  let score = n ? sum / n : 0.8;
  const statements = look.filter(p => traitsOf(p).voice === 2);
  const free = statements.filter((p, i) => !statements.some((q, j) => j < i && isSet(p, q)));
  if (free.length > 1) score -= 0.28 * (free.length - 1);
  const voice = look.reduce((v, p) => v + traitsOf(p).voice, 0);
  if (ctx.direction === "minimal" || ctx.direction === "tailored") score -= 0.07 * Math.max(0, voice - 1);
  if (ctx.direction === "expressive" && voice === 0) score -= 0.25;
  const layer = roleOf(look, "layer"), bottom = roleOf(look, "bottom");
  if (layer && bottom && nearMatch(layer, bottom)) score -= 0.22;
  return clamp(score);
}
function proportionScore(look: Candidate[]) {
  const outer = outerOf(look), bottom = roleOf(look, "bottom"), shoe = roleOf(look, "shoe");
  if (!outer || !bottom) return 0.6;
  const o = traitsOf(outer).volume, b = traitsOf(bottom).volume, s = shoe ? traitsOf(shoe).volume : 2;
  let score = isSet(outer, bottom) ? 0.95 : o === 3 && b === 3 ? 0.55 : o + b === 2 ? 0.7 : 0.92;
  if (s === 1 && b === 3) score -= 0.12;
  if (s === 3 && b === 1) score -= 0.12;
  return clamp(score);
}
function clothScore(look: Candidate[]) {
  const surfaces = new Set(look.map(p => traitsOf(p).surface));
  const outer = outerOf(look), bottom = roleOf(look, "bottom");
  let score = surfaces.size === 1 ? 0.6 : surfaces.size === 2 ? 0.88 : surfaces.size === 3 ? 1 : 0.84;
  if (outer && bottom && !isSet(outer, bottom)) {
    const a = traitsOf(outer), b = traitsOf(bottom);
    if ((a.surface === "technical") !== (b.surface === "technical") && Math.abs(a.formality - b.formality) >= 3) score -= 0.35;
  }
  return clamp(score);
}
const DRESS: Record<Occasion, number> = { everyday: 2, travel: 2.4, arrival: 2.8, dinner: 3.9, work: 3.9 };
/** The house's shoes are all sneakers, so a shoe is read one step dressier than its cloth. */
const dressOf = (p: Candidate, t: Traits) => t.formality + (p.role === "shoe" ? 1 : p.role === "accessory" ? 0.5 : 0);
/** How well a look is dressed for one occasion, 0 to 1. */
export function occasionScore(look: Candidate[], ctx: Pick<Brief, "occasion">) {
  const target = DRESS[ctx.occasion];
  const worn = look.map(p => dressOf(p, traitsOf(p)));
  const miss = worn.reduce((n, f) => n + Math.abs(f - target), 0) / worn.length;
  const spread = Math.max(...worn) - Math.min(...worn);
  const suited = look.filter(p => p.occasions.includes(ctx.occasion)).length / look.length;
  return clamp(1 - miss * 0.3 - Math.max(0, spread - 1.5) * 0.12) * 0.65 + suited * 0.35;
}
export function readLook(look: Candidate[], ctx: Context): Reading {
  const color = colorScore(look, ctx), proportion = proportionScore(look), cloth = clothScore(look), occasion = occasionScore(look, ctx);
  return { color, proportion, cloth, occasion, score: color * 0.38 + occasion * 0.27 + proportion * 0.19 + cloth * 0.16 };
}

const verdict = (n: number, good = 0.84, fair = 0.66): Verdict => (n >= good ? "resolved" : n >= fair ? "close" : "reconsider");
const NOUN: Record<string, string> = {
  "tonal-leisure-jacket": "jacket", "tonal-leisure-trouser": "pleated trouser", "fine-gauge-roll-neck": "roll neck", "essential-shirt": "jersey",
  "open-weave-polo": "striped polo", "saint-art-rugby": "rugby", "cable-turtleneck": "cable knit", "smooth-turtleneck": "turtleneck", "gabriel-denim": "denim jacket", "column-trouser": "column trouser", "corduroy-column-trouser": "corduroy trouser", "knit-column-trouser": "knit trouser", "leisure-column-trouser": "leisure trouser", "straight-leg-trouser": "straight trouser", "carrot-trouser": "carrot trouser", "black-crushed-nylon-trouser": "crushed-nylon trouser", "relaxed-trouser": "relaxed trouser",
  "saint-fold-trouser": "track pant", "saint-fold-jacket": "Saint Fold jacket", "forerunner-jacket": "Forerunner jacket", "forerunner-trouser": "Forerunner trouser",
  "sculpted-runner-black-bone": "1212", "saint-fold-sneaker": "Saint Fold sneaker", "0101-genesis-leather": "Genesis", "0101-genesis-textile": "Genesis", "1101-runner": "1101",
  "butter-crescent-sling": "sling", "brooklyn-heritage-cap": "cap",
};
export const nounOf = (p: Candidate) => NOUN[p.id] ?? p.name.toLowerCase();
const colorName = (p: Candidate) => p.color.split(" / ")[0].toLowerCase().replace("saint red", "Saint red").replace("santorini", "Santorini");
const the = (p: Candidate) => `the ${colorName(p)} ${nounOf(p)}`;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function colorLine(look: Candidate[], v: Verdict): string {
  const layer = roleOf(look, "layer"), bottom = roleOf(look, "bottom"), top = roleOf(look, "top");
  const loud = look.filter(p => traitsOf(p).voice === 2);
  const colors = look.filter(p => !isNeutral(traitsOf(p).hex));
  const speaking = look.filter(p => traitsOf(p).voice > 0 || !isNeutral(traitsOf(p).hex));
  if (v !== "resolved") {
    if (layer && bottom && nearMatch(layer, bottom)) return `${cap(the(layer))} and ${the(bottom)} almost match. Match them exactly, or move them further apart.`;
    const free = loud.filter((p, i) => !loud.some((q, j) => j < i && isSet(p, q)));
    if (free.length > 1) return `${cap(the(free[0]))} and ${the(free[1])} are both asking to be looked at. Let one of them be quiet.`;
    for (const a of colors) for (const b of colors) if (a !== b && colorPair(a, b) < 0.7) return `${cap(the(a))} and ${the(b)} pull in different directions. A neutral in place of one would settle it.`;
    return "Every piece is close in tone. A little more light or depth somewhere would give the look a shape.";
  }
  const suit = layer && bottom && isSet(layer, bottom) ? layer : null;
  const force = (p: Candidate) => traitsOf(p).voice + (isNeutral(traitsOf(p).hex) ? 0 : 0.5);
  const [lead, second] = [...speaking].sort((a, b) => force(b) - force(a));
  if (suit && lead && lead !== suit && !isSet(lead, suit)) return `${cap(colorName(suit))} runs unbroken from shoulder to hem, and ${the(lead)} interrupts it once.`;
  if (suit && traitsOf(suit).voice === 2) return "Both halves of the Saint Fold, worn the way they were drawn.";
  if (suit) return `${cap(colorName(suit))} runs unbroken from shoulder to hem. One color, worn whole.`;
  if (lead) {
    const echo = look.find(p => p !== lead && !isNeutral(traitsOf(p).hex) && !isNeutral(traitsOf(lead).hex) && hueGap(traitsOf(p).hex, traitsOf(lead).hex) <= 30);
    if (echo) return `${cap(the(lead))} is answered by ${the(echo)}, so the color looks decided.`;
    if (second && !isSet(lead, second)) return `${cap(the(lead))} leads and ${the(second)} follows. The rest steps back.`;
    return `${cap(the(lead))} speaks. Everything around it stays quiet.`;
  }
  const lights = [...look].sort((a, b) => tone(traitsOf(a).hex).L - tone(traitsOf(b).hex).L);
  const [dark, light] = [lights[0], lights[lights.length - 1]];
  if (tone(traitsOf(light).hex).L - tone(traitsOf(dark).hex).L > 0.12) return `Close tones, from ${colorName(dark)} to ${colorName(light)}. Depth instead of contrast.`;
  return top && bottom ? `${cap(colorName(top))} over ${colorName(bottom)}. Near-dark throughout, so the line does the work.` : "Close tones throughout, so the line does the work.";
}
function proportionLine(look: Candidate[], v: Verdict): string {
  const outer = outerOf(look), bottom = roleOf(look, "bottom"), shoe = roleOf(look, "shoe");
  if (!outer || !bottom) return "Add a trouser and a top, and the proportion can be read.";
  const o = traitsOf(outer), b = traitsOf(bottom), s = shoe ? traitsOf(shoe) : null;
  if (o.volume === 3 && b.volume === 3 && !isSet(outer, bottom)) return `Room above and room below. Taking the volume out of either the ${nounOf(outer)} or the ${nounOf(bottom)} would show where the body is.`;
  if (v !== "resolved" && s?.volume === 1) return `The ${nounOf(bottom)} is full and the shoe is slight. A shoe with more sole would hold the hem.`;
  if (isSet(outer, bottom) && o.volume === 3) return "Cut full, top and bottom, from one cloth. It reads as a single shape.";
  if (isSet(outer, bottom)) return `A clean shoulder over an easy leg${s?.volume === 3 ? ", with enough sole to carry it" : ""}.`;
  if (o.volume > b.volume) return `The room is in the ${nounOf(outer)}. The ${nounOf(bottom)} keeps the line beneath it.`;
  if (b.volume > o.volume) return `Close on top, easier through the leg. The ${nounOf(bottom)} is where it moves.`;
  return `Balanced above and below${s?.volume === 1 ? ", down to a low, clean shoe" : ""}.`;
}
function clothLine(look: Candidate[], v: Verdict): string {
  const outer = outerOf(look), bottom = roleOf(look, "bottom");
  const others = look.filter(p => p !== outer && outer && traitsOf(p).surface !== traitsOf(outer).surface);
  const other = others.find(p => p === bottom) ?? others.find(p => p.role === "top") ?? others[0];
  if (v !== "resolved" && outer && bottom && others.length) return `The ${nounOf(outer)} is sport and the ${nounOf(bottom)} is tailoring. The step between them is too steep.`;
  if (!outer || !other) return "Every surface is alike. One change of texture would give the eye somewhere to rest.";
  const x = traitsOf(outer), y = traitsOf(other);
  const pair = `${cap(x.cloth)} against ${y.cloth}`;
  if (x.surface === "textured" || y.surface === "textured") return `${pair}. One surface to look into, one to rest on.`;
  if (x.surface === "brushed" || y.surface === "brushed") return `${pair}. The soft one takes the light, the other holds the edge.`;
  if (x.surface === "technical" || y.surface === "technical") return `${pair}. A little shine, kept honest by something matte.`;
  return `${pair}. The change is small enough to be felt before it is seen.`;
}
const WHERE: Record<Occasion, string> = { everyday: "an ordinary day", travel: "a day of travel", arrival: "an arrival", dinner: "dinner", work: "a meeting" };
function occasionLine(look: Candidate[], ctx: Context, v: Verdict): string {
  const target = DRESS[ctx.occasion];
  const by = [...look].sort((a, b) => Math.abs(dressOf(b, traitsOf(b)) - target) - Math.abs(dressOf(a, traitsOf(a)) - target))[0];
  if (v !== "resolved" && by) {
    const under = dressOf(by, traitsOf(by)) < target;
    return under ? `For ${WHERE[ctx.occasion]}, ${the(by)} is dressing down more than the rest.` : `For ${WHERE[ctx.occasion]}, ${the(by)} is dressier than it needs to be.`;
  }
  return { everyday: "Easy enough to repeat tomorrow.", travel: "Easy to sit in, easy to layer, still composed on the other side.", arrival: "Composed from ten steps away, which is where an arrival is seen.", dinner: "Dressed for the table without a tie.", work: "Serious without a uniform." }[ctx.occasion];
}
/** The stylist's note, or the house's answer to a client's composition. */
export function notesFor(look: Candidate[], ctx: Context): Note[] {
  const r = readLook(look, ctx);
  const c = verdict(r.color), p = verdict(r.proportion), k = verdict(r.cloth), o = verdict(r.occasion, 0.76, 0.6);
  return [
    { aspect: "Color", verdict: c, line: colorLine(look, c) },
    { aspect: "Proportion", verdict: p, line: proportionLine(look, p) },
    { aspect: "Cloth", verdict: k, line: clothLine(look, k) },
    { aspect: "Occasion", verdict: o, line: occasionLine(look, ctx, o) },
  ];
}
export const DIRECTION_WORD: Record<Direction, string> = { minimal: "quiet", tailored: "tailored", sport: "in motion", expressive: "with a statement" };
