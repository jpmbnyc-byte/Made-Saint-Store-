import type { Candidate } from "@/lib/style-edit";
import { cutoutFor, SIZES } from "./pieces";

/**
 * The Fit Locker: the client's look, hung to scale. Drawn on their own device from the house's product photographs.
 *
 * One scale for everything: SCALE pixels to a centimetre. The joinery never moves and every piece of a kind has
 * its own place, so going from look to look changes the clothes and nothing else.
 */
export const LOCKER = { w: 1000, h: 1700 };
export const SCALE = 7;
/** Drawn finer than it is laid out, so it stays crisp on a phone's dense screen and in the saved picture. */
export const FINE = 1.5;
export type Finish = { id: string; name: string; wall: string; side: string; edge: string; grain: number; light: string; rail: string; ink: string };
export const FINISHES: readonly Finish[] = [
  { id: "limestone", name: "Limestone", wall: "#d3c9ba", side: "#b9ad9c", edge: "#e7dfd2", grain: 0.035, light: "rgba(255,247,232,.75)", rail: "#4a4138", ink: "#1c1a17" },
  { id: "oak", name: "Oak", wall: "#c2a57f", side: "#a3865f", edge: "#d6bd99", grain: 0.085, light: "rgba(255,238,206,.6)", rail: "#3c332a", ink: "#1c1a17" },
  { id: "walnut", name: "Walnut", wall: "#8b6b54", side: "#5f4636", edge: "#a28069", grain: 0.11, light: "rgba(255,226,192,.55)", rail: "#d8c7a8", ink: "#1c1a17" },
];
export type Hung = { piece: Candidate; id: string; x: number; y: number; w: number; h: number; how: "hanger" | "clip" | "stand" };
export type Layout = { hung: Hung[]; layered: boolean };

/** Fixed joinery, in pixels: crown, shelf, rails and the two ledges. */
export const JOINERY = { x0: 50, x1: 950, mid: 585, top: 92, shelf: 296, rail: 346, lower: 960, ledge: 1330, base: 1628 };
const HOOK = 50, LEFT = 314, RIGHT = 771;
/** Real height of each piece as photographed, in centimetres, collar and cuffs included. Widths follow from the photograph. */
export function centimetres(id: string): number {
  if (id.startsWith("shoe")) return 0; // shoes are set by their length instead
  if (id.startsWith("cap")) return 16.5;
  if (id === "sling") return 25;
  if (id.startsWith("rugby")) return 75;
  if (id.startsWith("cable")) return 74;
  if (id.startsWith("roll")) return 71;
  if (id.startsWith("leisure-trouser")) return 96;
  if (/pant|trouser|forest|mauve|rose|column/.test(id)) return 106;
  if (id.startsWith("tee")) return 72;
  if (id === "gabriel-indigo") return 70;
  if (id === "gabriel-black") return 62;
  if (id === "john-jacket") return 69;
  if (id === "polo-navy" || id.startsWith("leisure-jacket")) return 76;
  return 74;
}
const SHOE_CM = 31;
export function sizeOf(id: string) {
  const [a, b] = SIZES[id];
  if (id.startsWith("shoe")) return { w: SHOE_CM * SCALE, h: (SHOE_CM * SCALE * b) / a };
  const h = centimetres(id) * SCALE;
  return { w: (h * a) / b, h };
}

/** Where each piece goes. Anything without a cut-out comes back in `missing` instead of disappearing. */
export function layoutLocker(look: readonly Candidate[]): Layout & { missing: Candidate[] } {
  const hung: Hung[] = [], missing: Candidate[] = [];
  const put = (role: Candidate["role"], cx: number, y: number, how: Hung["how"]) => {
    const piece = look.find(p => p.role === role);
    if (!piece) return;
    const id = cutoutFor(piece.image);
    if (!id) { missing.push(piece); return; }
    const s = sizeOf(id);
    hung.push({ piece, id, ...s, x: cx - s.w / 2, y: how === "stand" ? y - s.h : y, how });
  };
  const layered = look.some(p => p.role === "layer");
  put("accessory", 500, JOINERY.shelf + 3, "stand");
  put("layer", LEFT, JOINERY.rail + HOOK, "hanger");
  put("top", LEFT, (layered ? JOINERY.lower : JOINERY.rail) + HOOK, "hanger");
  put("bottom", RIGHT, JOINERY.rail + HOOK, "clip");
  put("shoe", RIGHT - 14, JOINERY.ledge + 8, "stand");
  return { hung, layered, missing };
}

const cache = new Map<string, Promise<HTMLImageElement>>();
function load(src: string) {
  let p = cache.get(src);
  if (!p) {
    p = new Promise((ok, no) => { const i = new Image(); i.decoding = "async"; i.onload = () => ok(i); i.onerror = () => { cache.delete(src); no(new Error(src)); }; i.src = src; });
    cache.set(src, p);
  }
  return p;
}
/** Fetches a look's pictures ahead of time, so the next one is there when it is asked for. */
export const readyLocker = (look: readonly Candidate[]) => layoutLocker(look).hung.forEach(p => { load(`/locker/${p.id}.webp`).catch(() => undefined); });
const sheet = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")!] as const; };
const linear = (g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, stops: [number, string][]) => { const l = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([a, c]) => l.addColorStop(a, c)); return l; };

function joinery(g: CanvasRenderingContext2D, f: Finish, l: Layout, plate: string, font: string) {
  const { w: W, h: H } = LOCKER, { x0, x1, mid, top, shelf, ledge, base } = JOINERY;
  g.fillStyle = f.wall; g.fillRect(0, 0, W, H);
  // Grain: long, uneven, vertical. Seeded, so the same locker is always the same locker.
  let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 560; i++) { const x = r() * W, a = r() * f.grain; g.strokeStyle = r() > 0.5 ? `rgba(30,18,8,${a})` : `rgba(255,244,224,${a * 0.8})`; g.lineWidth = 0.5 + r() * 2.2; const y = r() * H - 200, len = 300 + r() * 900, b = (r() - 0.5) * 14; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + b, y + len * 0.3, x - b, y + len * 0.7, x + b * 0.4, y + len); g.stroke(); }
  // Light from above, falling off into the corners.
  const pool = g.createRadialGradient(500, top + 60, 40, 500, top + 60, 1150); pool.addColorStop(0, f.light); pool.addColorStop(0.45, "rgba(255,240,215,.12)"); pool.addColorStop(1, "rgba(18,10,4,.2)"); g.fillStyle = pool; g.fillRect(x0, top, x1 - x0, base - top);
  for (const [a, b] of [[x0, x0 + 90], [x1, x1 - 90]]) { g.fillStyle = linear(g, a, 0, b, 0, [[0, "rgba(18,10,4,.4)"], [1, "rgba(18,10,4,0)"]]); g.fillRect(Math.min(a, b), top, 90, base - top); }
  const board = (x: number, y: number, w: number, h: number, a: string, b: string, across: boolean) => { g.save(); g.globalAlpha = 0.9; g.fillStyle = across ? linear(g, x, 0, x + w, 0, [[0, a], [1, b]]) : linear(g, 0, y, 0, y + h, [[0, a], [1, b]]); g.fillRect(x, y, w, h); g.restore(); };
  const shade = (x: number, y: number, w: number, h: number, a: number) => { g.fillStyle = linear(g, 0, y, 0, y + h, [[0, `rgba(14,8,4,${a})`], [1, "rgba(14,8,4,0)"]]); g.fillRect(x, y, w, h); };
  /** A board seen from just above: its lit top edge, its front, and the shade beneath. */
  const plank = (x: number, w: number, y: number) => { shade(x, y + 16, w, 52, 0.42); g.fillStyle = f.edge; g.fillRect(x, y - 9, w, 9); g.fillStyle = "rgba(18,10,4,.14)"; g.fillRect(x, y - 9, w, 9); g.fillStyle = f.edge; g.fillRect(x, y, w, 16); g.fillStyle = "rgba(255,250,240,.35)"; g.fillRect(x, y, w, 1.5); };
  /** Drawer fronts, flush, with a slim pull. */
  const drawers = (x: number, w: number, y: number, h: number, n: number) => { for (let i = 0; i < n; i++) { const dh = h / n, dy = y + i * dh; g.save(); g.shadowColor = "rgba(14,8,4,.45)"; g.shadowBlur = 5 * FINE; g.shadowOffsetY = 2 * FINE; g.fillStyle = f.wall; g.fillRect(x + 5, dy + 5, w - 10, dh - 9); g.restore(); g.fillStyle = linear(g, 0, dy, 0, dy + dh, [[0, "rgba(255,248,235,.28)"], [1, "rgba(18,10,4,.16)"]]); g.fillRect(x + 5, dy + 5, w - 10, dh - 9); g.save(); g.shadowColor = "rgba(14,8,4,.5)"; g.shadowBlur = 4 * FINE; g.shadowOffsetY = 3 * FINE; g.fillStyle = f.rail; g.fillRect(x + w / 2 - 46, dy + 30, 92, 6); g.restore(); } };
  board(0, 0, x0, H, f.edge, f.side, true); board(x1, 0, W - x1, H, f.side, f.edge, true); board(0, 0, W, top, f.edge, f.side, false);
  shade(x0, top, x1 - x0, 44, 0.5);
  g.fillStyle = "#fff6e2"; g.save(); g.shadowColor = "rgba(255,238,200,.95)"; g.shadowBlur = 24 * FINE; g.fillRect(x0 + 40, top - 1, x1 - x0 - 80, 3); g.restore();
  plank(x0, x1 - x0, shelf);
  // Shoes on the right-hand ledge, drawers under it. The left bay is a second rail when there is a layer, drawers when there isn't.
  plank(mid, x1 - mid, ledge); drawers(mid, x1 - mid, ledge + 16, base - ledge - 16, 2);
  if (!l.layered) { plank(x0, mid - x0, ledge); drawers(x0, mid - x0, ledge + 16, base - ledge - 16, 2); }
  g.fillStyle = f.edge; g.fillRect(mid - 7, shelf + 16, 14, base - shelf - 16); g.fillStyle = linear(g, mid - 7, 0, mid + 7, 0, [[0, "rgba(255,250,240,.35)"], [1, "rgba(18,10,4,.3)"]]); g.fillRect(mid - 7, shelf + 16, 14, base - shelf - 16);
  for (const [a, b] of [[mid - 7, mid - 47], [mid + 7, mid + 47]]) { g.fillStyle = linear(g, a, 0, b, 0, [[0, "rgba(18,10,4,.24)"], [1, "rgba(18,10,4,0)"]]); g.fillRect(Math.min(a, b), shelf + 16, 40, (a < mid && l.layered ? base : ledge - 9) - shelf - 16); }
  board(0, base, W, H - base, f.edge, f.side, false); g.fillStyle = "rgba(255,250,240,.35)"; g.fillRect(0, base, W, 1.5);
  // The name over the locker.
  g.font = `35px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; const pw = Math.max(200, g.measureText(plate).width + 76), py = 20, ph = 52;
  g.save(); g.shadowColor = "rgba(14,8,4,.4)"; g.shadowBlur = 8 * FINE; g.shadowOffsetY = 3 * FINE; g.fillStyle = "#f6f1e7"; g.fillRect(500 - pw / 2, py, pw, ph); g.restore();
  g.fillStyle = "#b03236"; g.fillRect(500 - pw / 2, py + ph - 3, pw, 3); g.fillStyle = f.ink; g.fillText(plate, 500, py + ph / 2 + 1);
}
function rail(g: CanvasRenderingContext2D, f: Finish, x0: number, x1: number, y: number) {
  g.save(); g.shadowColor = "rgba(14,8,4,.45)"; g.shadowBlur = 9 * FINE; g.shadowOffsetY = 9 * FINE; g.lineWidth = 7; g.strokeStyle = f.rail; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); g.restore();
  g.fillStyle = "rgba(255,250,235,.35)"; g.fillRect(x0, y - 2.5, x1 - x0, 1.2);
}
function hanger(g: CanvasRenderingContext2D, f: Finish, p: Hung, railY: number) {
  const cx = p.x + p.w / 2; g.save(); g.strokeStyle = f.rail; g.lineCap = "round"; g.lineWidth = 3.2;
  g.beginPath(); g.moveTo(cx, p.y + (p.how === "clip" ? 0 : p.h * 0.075)); g.lineTo(cx, railY + 17); g.bezierCurveTo(cx, railY + 9, cx + 11, railY + 10, cx + 11, railY); g.arc(cx, railY, 11, 0, Math.PI, true); g.stroke();
  if (p.how === "hanger") { g.lineWidth = 11; g.strokeStyle = "#6d4c33"; g.beginPath(); g.moveTo(cx - p.w * 0.12, p.y + p.h * 0.1); g.quadraticCurveTo(cx, p.y + p.h * 0.03, cx + p.w * 0.12, p.y + p.h * 0.1); g.stroke(); }
  g.restore();
}
function clip(g: CanvasRenderingContext2D, f: Finish, p: Hung) {
  const [x, w] = [p.x + p.w * 0.09, p.w * 0.82]; g.save(); g.shadowColor = "rgba(14,8,4,.45)"; g.shadowBlur = 5 * FINE; g.shadowOffsetY = 3 * FINE; g.fillStyle = "#6d4c33"; g.fillRect(x, p.y - 7, w, 17); g.restore();
  g.fillStyle = "rgba(255,240,215,.28)"; g.fillRect(x, p.y - 7, w, 2.5);
}

/** Draws the whole locker. `current` is asked before anything is shown, so quick changes settle on the last one. */
export async function paintLocker(canvas: HTMLCanvasElement, look: readonly Candidate[], finish: Finish, plate: string, font: string, current: () => boolean) {
  const l = layoutLocker(look), pics = await Promise.all(l.hung.map(p => load(`/locker/${p.id}.webp`)));
  if (!current()) return false;
  const [out, g] = sheet(LOCKER.w * FINE, LOCKER.h * FINE); g.scale(FINE, FINE); g.imageSmoothingQuality = "high";
  joinery(g, finish, l, plate, font);
  rail(g, finish, JOINERY.x0, JOINERY.mid - 7, JOINERY.rail); rail(g, finish, JOINERY.mid + 7, JOINERY.x1, JOINERY.rail);
  if (l.layered) rail(g, finish, JOINERY.x0, JOINERY.mid - 7, JOINERY.lower);
  l.hung.forEach((p, i) => {
    if (p.how !== "stand") hanger(g, finish, p, p.y - HOOK);
    if (p.how === "stand") { g.save(); g.translate(p.x + p.w / 2, p.y + p.h - 5); g.scale(p.w * 0.53, 15); const s = g.createRadialGradient(0, 0, 0, 0, 0, 1); s.addColorStop(0, "rgba(14,8,4,.72)"); s.addColorStop(0.6, "rgba(14,8,4,.36)"); s.addColorStop(1, "rgba(14,8,4,0)"); g.fillStyle = s; g.fillRect(-1, -1, 2, 2); g.restore(); }
    g.save(); g.shadowColor = `rgba(14,8,4,${p.how === "stand" ? 0.28 : 0.5})`; g.shadowBlur = (p.how === "stand" ? 10 : 30) * FINE; g.shadowOffsetY = (p.how === "stand" ? 3 : 17) * FINE; g.shadowOffsetX = (p.how === "stand" ? 0 : 7) * FINE; g.drawImage(pics[i], p.x, p.y, p.w, p.h); g.restore();
    if (p.piece.role === "shoe") { // the other shoe of the pair, standing just behind
      const [c, x] = sheet(Math.ceil(p.w * FINE), Math.ceil(p.h * FINE)); x.scale(FINE, FINE); x.imageSmoothingQuality = "high"; x.drawImage(pics[i], 0, 0, p.w, p.h); x.globalCompositeOperation = "source-atop"; x.fillStyle = "rgba(14,8,4,.3)"; x.fillRect(0, 0, p.w, p.h);
      g.drawImage(c, p.x + 30, p.y - 9, c.width / FINE, c.height / FINE); g.drawImage(pics[i], p.x, p.y, p.w, p.h);
    }
    if (p.how === "clip") clip(g, finish, p);
  });
  canvas.width = out.width; canvas.height = out.height; canvas.getContext("2d")!.drawImage(out, 0, 0);
  return true;
}
