import type { FitProfile } from "@/lib/fit-profile";

/**
 * Who, where and how for "See it worn". Safe to import in the browser.
 *
 * The models are Cast 003: original, fictional adults drawn up for the house, with their own
 * proportions. No client, agency model or public figure is used, and nobody can upload a face.
 */
export type WornModel = { id: string; name: string; group: "women" | "men"; height: string; portrait: string; reference: string; body: string };
const cast = (id: string, name: string, group: WornModel["group"], height: string, body: string): WornModel =>
  ({ id, name, group, height, body, portrait: `/worn/cast/${id}.webp`, reference: `/worn/cast/${id}-reference.webp` });
export const WORN_MODELS: readonly WornModel[] = [
  cast("amara", "Amara", "women", "6′0″", "an adult woman of 29, 183 cm tall, closely shaved head, long-limbed"),
  cast("solene", "Solène", "women", "5′11″", "an adult woman of 31, 180 cm tall, short natural curls, slim"),
  cast("ines", "Inès", "women", "5′10″", "an adult woman of 37, 177 cm tall, dark hair in a low bun, fuller figure"),
  cast("lucien", "Lucien", "men", "6′2″", "an adult man of 32, 188 cm tall, short curls and a moustache, medium build"),
  cast("ren", "Ren", "men", "6′1″", "an adult man of 30, 186 cm tall, short dark side-parted hair, lean build"),
  cast("malik", "Malik", "men", "6′7″", "an adult man of 29, 201 cm tall, close-cropped hair, broad-shouldered athletic build"),
];

export type WornScene = { id: string; name: string; image: string; light: string };
export const WORN_SCENES: readonly WornScene[] = [
  { id: "paris", name: "Paris", image: "/worn/scenes/paris.webp", light: "flat winter daylight, the avenue softly out of focus behind" },
  { id: "new-york", name: "New York", image: "/worn/scenes/new-york.webp", light: "crisp winter sun from the front, short shadows, limestone and black iron in focus" },
  { id: "madrid", name: "Madrid", image: "/worn/scenes/madrid.webp", light: "soft, slightly warm morning light on the ochre facade and granite paving" },
];

export type WornFit = { shoulder: "structured" | "natural" | "relaxed"; ease: "close" | "standard" | "generous"; hem: "clean" | "half" | "full" };
export type FitPreset = { id: string; name: string; line: string; fit: WornFit };
export const FIT_PRESETS: readonly FitPreset[] = [
  { id: "precise", name: "Precise", line: "Close, clean at the shoe", fit: { shoulder: "structured", ease: "close", hem: "clean" } },
  { id: "easy", name: "Easy", line: "Room to move, one soft fold", fit: { shoulder: "natural", ease: "standard", hem: "half" } },
  { id: "full", name: "Full", line: "Generous, pooling a little", fit: { shoulder: "relaxed", ease: "generous", hem: "full" } },
];
/** The client's own fit choices as a preset. Measurements stay on their device and are never part of it. */
export function myFitPreset(f: FitProfile): FitPreset | null {
  if (!f.shoulder && !f.ease && !f.hem) return null;
  return { id: "mine", name: "My fit", line: "As you set it", fit: { shoulder: f.shoulder || "natural", ease: f.ease || "standard", hem: f.hem || "clean" } };
}

export type WornRequest = { pieces: string[]; model: string; scene: string; fit: WornFit };
const isOne = <T extends string>(all: readonly T[], v: unknown): v is T => (all as readonly unknown[]).includes(v);
/** Only ids from the lists above and from the catalogue get through. There is no free text to pass on. */
export function parseWorn(body: unknown, known: (key: string) => { role: string } | undefined): WornRequest | null {
  const b = body as Partial<WornRequest> | null;
  if (!b || !Array.isArray(b.pieces) || b.pieces.length < 3 || b.pieces.length > 5) return null;
  const roles = b.pieces.map(k => (typeof k === "string" ? known(k)?.role : undefined));
  if (roles.some(r => !r) || new Set(roles).size !== roles.length || !["top", "bottom", "shoe"].every(r => roles.includes(r))) return null;
  if (!WORN_MODELS.some(m => m.id === b.model) || !WORN_SCENES.some(s => s.id === b.scene)) return null;
  const f = b.fit;
  if (!f || !isOne(["structured", "natural", "relaxed"], f.shoulder) || !isOne(["close", "standard", "generous"], f.ease) || !isOne(["clean", "half", "full"], f.hem)) return null;
  return { pieces: [...b.pieces].sort(), model: b.model!, scene: b.scene!, fit: { shoulder: f.shoulder, ease: f.ease, hem: f.hem } };
}
