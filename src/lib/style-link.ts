import { isWardrobe, keyOf, MAX_CEILING, MAX_PIECES, type Brief, type Candidate } from "@/lib/style-edit";
import type { FitProfile } from "@/lib/fit-profile";
import { fitSummary } from "@/lib/fit-profile";

export const DEFAULT_BRIEF: Brief = { budget: 2000, occasion: "arrival", direction: "minimal", fit: "balanced", palette: "earth", minimum: 3, single: true, capsule: false };
export const OCCASIONS = ["everyday", "travel", "arrival", "dinner", "work"] as const;
export const DIRECTIONS = ["minimal", "tailored", "sport", "expressive"] as const;
export const FITS = ["balanced", "relaxed", "structured"] as const;
export const PALETTES = ["earth", "dark", "light", "blue", "accent", "open"] as const;
const pick = <T extends string>(all: readonly T[], value: string | null, fallback: T): T => (all as readonly string[]).includes(value ?? "") ? (value as T) : fallback;

/** Read a brief from a link. Anything unknown falls back to the house default; nothing is trusted. */
export function briefFrom(q: URLSearchParams, base: Brief = DEFAULT_BRIEF): Brief {
  const budget = Number(q.get("budget")), minimum = Number(q.get("minimum"));
  const capsule = q.has("capsule") ? q.get("capsule") === "1" : base.capsule;
  const wanted = Number.isInteger(minimum) && minimum >= 3 && minimum <= MAX_PIECES ? minimum : base.minimum;
  return {
    budget: Number.isFinite(budget) && budget > 0 && budget <= MAX_CEILING ? budget : base.budget,
    occasion: pick(OCCASIONS, q.get("occasion"), base.occasion),
    direction: pick(DIRECTIONS, q.get("direction"), base.direction),
    fit: pick(FITS, q.get("fit"), base.fit),
    palette: pick(PALETTES, q.get("palette"), base.palette),
    minimum: capsule ? Math.max(5, wanted) : Math.min(5, wanted),
    single: !capsule, capsule,
  };
}
/** A shared link carries the brief and the pieces. It never carries the client's ceiling, taste or measurements. */
export function linkFor(brief: Brief, pieces: Candidate[] = [], extra: Record<string, string> = {}) {
  const q = new URLSearchParams({ occasion: brief.occasion, direction: brief.direction, fit: brief.fit, palette: brief.palette, ...(brief.capsule ? { capsule: "1", minimum: String(brief.minimum) } : {}), ...extra });
  if (pieces.length) q.set("pieces", pieces.map(keyOf).join(","));
  return q.toString();
}
export function piecesFrom(q: URLSearchParams, catalogue: Candidate[]): { pieces: Candidate[]; missing: number } {
  const keys = [...new Set((q.get("pieces") ?? "").split(",").map(k => k.trim()).filter(Boolean))].slice(0, MAX_PIECES);
  const pieces = keys.map(k => catalogue.find(p => keyOf(p) === k)).filter((p): p is Candidate => Boolean(p));
  return { pieces, missing: keys.length - pieces.length };
}

export const ADJUSTMENTS: Record<Candidate["role"], readonly string[]> = {
  layer: ["Closer body", "More room", "Shorter sleeve", "Longer sleeve"],
  top: ["Closer body", "More room", "Shorter sleeve", "Longer sleeve"],
  bottom: ["Closer leg", "More room", "Shorter hem", "Longer hem"],
  shoe: [], accessory: [],
};

/** Handed to Client Services through this browser session, so measurements never sit in a web address. */
export const EDIT_HANDOFF = "made-saint-edit-handoff";
export type EditHandoff = { note: string; pieces: string[]; fit: Record<string, string>; scope: "look" | "season" };
export function handoffFor(input: { brief: Brief; pieces: Candidate[]; total: string; ceiling: string; owned: readonly string[]; adjustments: Record<string, string[]>; fit: FitProfile | null }): EditHandoff {
  const { brief, pieces, owned, adjustments, fit } = input;
  const summary = fit ? fitSummary(fit) : "";
  const note = [
    `The Edit: ${isWardrobe(brief) ? `a full wardrobe of ${pieces.length}` : `${brief.capsule ? "a capsule" : "a look"} for ${brief.occasion}`}. Subtotal ${input.total}, ceiling ${input.ceiling}.`,
    ...pieces.flatMap(p => { const a = adjustments[keyOf(p)]; return a?.length ? [`${p.name}: ${a.join(", ").toLowerCase()}.`] : []; }),
    summary, "Please confirm fit, final price and delivery.",
  ].filter(Boolean).join("\n").slice(0, 600);
  return {
    note, scope: brief.capsule ? "season" : "look",
    pieces: pieces.map(p => `${p.name} · ${p.color}${owned.includes(keyOf(p)) ? " (already owned)" : ""}`.slice(0, 120)),
    fit: fit ? { ...fit.measures, shoulderStyle: fit.shoulder === "structured" ? "structured" : fit.shoulder ? "relaxed" : "", ease: fit.ease } : {},
  };
}
export function readHandoff(raw: string | null): EditHandoff | null {
  if (!raw) return null;
  try {
    const d = JSON.parse(raw) as Partial<EditHandoff>;
    if (typeof d.note !== "string" || !Array.isArray(d.pieces) || !d.pieces.length) return null;
    const fit = Object.fromEntries(Object.entries(d.fit ?? {}).filter((e): e is [string, string] => typeof e[1] === "string").map(([k, v]) => [k, v.slice(0, 16)]));
    return { note: d.note.slice(0, 600), pieces: d.pieces.filter(x => typeof x === "string").map(x => x.slice(0, 120)).slice(0, MAX_PIECES), fit, scope: d.scope === "season" ? "season" : "look" };
  } catch { return null; }
}
