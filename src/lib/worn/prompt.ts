import type { Candidate } from "@/lib/style-edit";
import { traitsOf } from "@/lib/style-traits";
import { WORN_MODELS, WORN_SCENES, type WornRequest } from "./presets";

export const WORN_VERSION = "worn-01";
const SLOT = { layer: "outer layer, worn open or half open so the piece beneath shows", top: "top", bottom: "trouser", shoe: "shoes, both of the pair", accessory: "finishing piece" } as const;
const SHOULDER = { structured: "a firm, clean shoulder that ends at the shoulder bone", natural: "a soft shoulder that follows the body", relaxed: "a dropped, relaxed shoulder with extra room in the body" };
const EASE = { close: "slim through the leg and body, never tight", standard: "easy through the leg with natural room", generous: "full and generous through the leg and body" };
const HEM = { clean: "the trouser hem just clears the shoe with no fold", half: "the trouser makes one soft fold on the shoe", full: "the trouser pools slightly over the shoe" };

/** Image 1 is the person, image 2 the place, and the rest are the garments, in the order given. */
export function wornPrompt(req: WornRequest, look: Candidate[]) {
  const model = WORN_MODELS.find(m => m.id === req.model)!, scene = WORN_SCENES.find(s => s.id === req.scene)!;
  return [
    "Full-length editorial street photograph, vertical, head to shoes in frame with space around the figure. One person only.",
    `Image 1 is a casting reference of a fictional house model: ${model.body}. Keep the same face, hair, skin tone, height and proportions. Do not slim, stretch or idealise the body. Ignore the clothes in image 1.`,
    `Image 2 is the location. Keep this exact place, camera height, perspective and light: ${scene.light}. Stand the model on the ground in the middle distance, at a believable scale, with matching contact shadow, focus and grain. Add no other people, vehicles, signs or objects.`,
    "Dress the model in exactly these pieces and nothing else:",
    ...look.map((p, i) => `- Image ${i + 3}: the ${SLOT[p.role]}. ${p.name} in ${p.color}, ${traitsOf(p).cloth}. Copy only this piece from image ${i + 3}; if other clothes, a person or a background appear there, ignore them.`),
    "Reproduce each piece faithfully: colour, texture, stripe, artwork, collar, closures, stitching and any lettering exactly as shown. Do not redesign, recolour, simplify or add logos.",
    look.some(p => p.role === "layer") ? "" : "There is no jacket or coat.",
    `Fit: ${SHOULDER[req.fit.shoulder]}; ${EASE[req.fit.ease]}; ${HEM[req.fit.hem]}. Cloth hangs with real weight and natural creases.`,
    "Standing relaxed, weight on one leg, facing the camera or slightly turned, arms natural, calm expression. Fully clothed, ordinary public setting. Realistic skin and cloth, no retouched look, no text on the image.",
  ].filter(Boolean).join("\n");
}
