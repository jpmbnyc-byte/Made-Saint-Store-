import { createHash } from "node:crypto";
import sharp from "sharp";
import { costFromUsage } from "@/lib/atelier/cost";
import { generateImage, providerConfigured } from "@/lib/atelier/provider";
import { IMAGE_MODEL } from "@/lib/atelier/spec";
import { storeMode } from "@/lib/record-store";
import { keyOf, type Candidate } from "@/lib/style-edit";
import { stylingCatalogue } from "@/lib/style-edit-catalogue";
import { wornFile } from "./files";
import { parseWorn, WORN_MODELS, WORN_SCENES, type WornRequest } from "./presets";
import { WORN_VERSION, wornPrompt } from "./prompt";
import { dailyLimit, RESERVE_USD, wornStore } from "./store";

const ORDER = ["layer", "top", "bottom", "shoe", "accessory"];
const rack = () => new Map(stylingCatalogue().map(p => [keyOf(p), p]));
/** What still has to be set before the room opens. Names only, for the house; never shown on the live site. */
export const wornMissing = () => [
  ...(providerConfigured() ? [] : ["OPENAI_API_KEY is not set"]),
  ...(storeMode() === "unavailable" ? ["DATABASE_URL is not set"] : []),
  ...(dailyLimit() < RESERVE_USD ? ["WORN_DAILY_LIMIT_USD is too low"] : []),
];
export const wornConfigured = () => wornMissing().length === 0;
export function readRequest(body: unknown) { const all = rack(); return parseWorn(body, k => all.get(k)); }
const lookOf = (req: WornRequest): Candidate[] => { const all = rack(); return req.pieces.map(k => all.get(k)!).sort((a, b) => ORDER.indexOf(a.role) - ORDER.indexOf(b.role)); };
/** Same look, model, place and fit: same picture. A new product photograph makes a new one. */
export const wornId = (req: WornRequest) => createHash("sha256").update(JSON.stringify([WORN_VERSION, IMAGE_MODEL, req, lookOf(req).map(p => p.image)])).digest("hex").slice(0, 32);
/** Counts a client's pictures for the day without keeping their address. */
export function clientOf(request: Request) {
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  return createHash("sha256").update(`${new Date().toISOString().slice(0, 10)}|${ip}|${process.env.ADMIN_TOKEN ?? ""}`).digest("hex").slice(0, 24);
}
export function wornReferences(req: WornRequest) {
  const model = WORN_MODELS.find(m => m.id === req.model)!, scene = WORN_SCENES.find(s => s.id === req.scene)!;
  return [model.reference, scene.image, ...lookOf(req).map(p => p.image)];
}
export async function makeWorn(id: string, req: WornRequest) {
  const store = wornStore();
  let cost = 0;
  try {
    const made = await generateImage({ prompt: wornPrompt(req, lookOf(req)), size: "1024x1536", referenceFiles: wornReferences(req).map(wornFile), maxReferences: 7, compact: true, attempts: 2 });
    cost = costFromUsage(made.usage) ?? RESERVE_USD;
    const image = await sharp(made.bytes).webp({ quality: 86 }).withExif({ IFD0: { ImageDescription: "MADE SAiNT visualization, made with AI. Not a photograph of a finished garment." } }).toBuffer();
    await store.finish(id, image, cost);
  } catch (e) {
    console.error("worn:", e instanceof Error ? e.message : e);
    await store.fail(id, cost);
  }
}
