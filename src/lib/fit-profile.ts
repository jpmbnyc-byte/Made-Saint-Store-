/** A client's fit, kept on their own device and only when they ask. Lengths are stored in centimetres. */
export const FIT_STORAGE_KEY = "ms.fit.v1";
export const MEASURES = [
  { key: "height", label: "Height", how: "Barefoot, back against a wall.", min: 130, max: 225 },
  { key: "shoulder", label: "Shoulder", how: "Across the back, from one shoulder point to the other.", min: 34, max: 66 },
  { key: "chest", label: "Chest", how: "Around the fullest part, tape level, breathing normally.", min: 70, max: 160 },
  { key: "sleeve", label: "Sleeve", how: "Shoulder point to wrist bone, arm slightly bent.", min: 48, max: 84 },
  { key: "waist", label: "Waist", how: "Where you wear your trousers, not where you think you should.", min: 55, max: 160 },
  { key: "hip", label: "Hip", how: "Around the fullest part, pockets empty.", min: 70, max: 165 },
  { key: "inseam", label: "Inseam", how: "Crotch to floor, along the inside of the leg.", min: 58, max: 110 },
] as const;
export type MeasureKey = (typeof MEASURES)[number]["key"];
export type Shoulder = "" | "structured" | "natural" | "relaxed";
export type Ease = "" | "close" | "standard" | "generous";
export type Hem = "" | "clean" | "half" | "full";
export type FitProfile = { version: 1; shoulder: Shoulder; ease: Ease; hem: Hem; measures: Partial<Record<MeasureKey, string>>; unit: "in" | "cm" };
export const emptyFit = (): FitProfile => ({ version: 1, shoulder: "", ease: "", hem: "", measures: {}, unit: "in" });

const oneOf = <T extends string>(all: readonly T[], v: unknown): T | "" => (all as readonly unknown[]).includes(v) ? (v as T) : "";
export function readFit(raw: string | null): FitProfile | null {
  if (!raw) return null;
  try {
    const d = JSON.parse(raw);
    if (d?.version !== 1) return null;
    const measures: FitProfile["measures"] = {};
    for (const m of MEASURES) {
      const n = Number(d.measures?.[m.key]);
      if (n >= m.min && n <= m.max) measures[m.key] = String(n);
    }
    return { version: 1, shoulder: oneOf(["structured", "natural", "relaxed"] as const, d.shoulder), ease: oneOf(["close", "standard", "generous"] as const, d.ease), hem: oneOf(["clean", "half", "full"] as const, d.hem), measures, unit: d.unit === "cm" ? "cm" : "in" };
  } catch { return null; }
}
export const hasFit = (f: FitProfile | null): f is FitProfile => Boolean(f && (f.shoulder || f.ease || f.hem || Object.keys(f.measures).length));
const round = (n: number, to: number) => Math.round(n / to) * to;
export const toUnit = (cm: string | undefined, unit: "in" | "cm") => (cm ? String(unit === "cm" ? round(Number(cm), 0.5) : round(Number(cm) / 2.54, 0.25)) : "");
/** Returns centimetres, or null when the number can't be this measurement. */
export function fromUnit(value: string, unit: "in" | "cm", key: MeasureKey): string | null {
  const n = Number(value.replace(",", "."));
  const m = MEASURES.find(x => x.key === key)!;
  const cm = unit === "cm" ? n : n * 2.54;
  return value.trim() && Number.isFinite(cm) && cm >= m.min && cm <= m.max ? String(Math.round(cm * 10) / 10) : null;
}
export const SHOULDER_WORD = { structured: "Structured", natural: "Natural", relaxed: "Relaxed" } as const;
export const EASE_WORD = { close: "Close", standard: "Easy", generous: "Generous" } as const;
export const HEM_WORD = { clean: "No break", half: "Half break", full: "Full break" } as const;
export function fitSummary(f: FitProfile) {
  const parts = [f.shoulder && `${SHOULDER_WORD[f.shoulder].toLowerCase()} shoulder`, f.ease && `${EASE_WORD[f.ease].toLowerCase()} through the leg`, f.hem && `${HEM_WORD[f.hem].toLowerCase()} at the hem`].filter(Boolean);
  const n = Object.keys(f.measures).length;
  const cm = MEASURES.filter(m => f.measures[m.key]).map(m => `${m.label.toLowerCase()} ${f.measures[m.key]}`).join(", ");
  return [parts.length ? `Fit: ${parts.join(", ")}.` : "", n ? `Measured in cm: ${cm}.` : ""].filter(Boolean).join(" ");
}
