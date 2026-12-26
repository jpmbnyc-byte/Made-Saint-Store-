import type { Candidate } from "@/lib/style-edit";
import { cutoutFor, SIZES } from "./pieces";

/** The client's look, hung in a locker: drawn on their own device from the house's product photographs. Nothing is sent anywhere. */
export const LOCKER = { w: 1000, h: 1500 };
export type Finish = { id: string; name: string; wall: string; side: string; edge: string; grain: number; light: string; rail: string; ink: string };
export const FINISHES: readonly Finish[] = [
  { id: "limestone", name: "Limestone", wall: "#d3c9ba", side: "#b9ad9c", edge: "#e7dfd2", grain: 0.035, light: "rgba(255,247,232,.75)", rail: "#4a4138", ink: "#1c1a17" },
  { id: "oak", name: "Oak", wall: "#c2a57f", side: "#a3865f", edge: "#d6bd99", grain: 0.085, light: "rgba(255,238,206,.6)", rail: "#3c332a", ink: "#1c1a17" },
  { id: "walnut", name: "Walnut", wall: "#8b6b54", side: "#5f4636", edge: "#a28069", grain: 0.11, light: "rgba(255,226,192,.55)", rail: "#d8c7a8", ink: "#1c1a17" },
];
export type Hung = { piece: Candidate; id: string; x: number; y: number; w: number; h: number; how: "hanger" | "clip" | "stand" };
export type Layout = { hung: Hung[]; shelf: number | null; rails: { x0: number; x1: number; y: number }[]; bench: number };

const WALL = { x0: 64, x1: 936, top: 118 }, BENCH = 1392, COLUMN = { left: 304, right: 724 };
const fitIn = (id: string, w: number, h: number) => { const [a, b] = SIZES[id], k = Math.min(w / a, h / b); return { w: a * k, h: b * k }; };

/** Where each piece goes. Pieces keep their own proportions; anything without a cut-out comes back in `missing` instead of disappearing. */
export function layoutLocker(look: readonly Candidate[]): Layout & { missing: Candidate[] } {
  const hung: Hung[] = [], missing: Candidate[] = [];
  const at = (role: Candidate["role"]) => look.filter(p => p.role === role).flatMap(piece => { const id = cutoutFor(piece.image); if (!id) { missing.push(piece); return []; } return [{ piece, id }]; });
  const extras = at("accessory"), uppers = [...at("layer"), ...at("top")], lowers = at("bottom"), shoes = at("shoe");
  const shelf = extras.length ? 352 : null, first = shelf ? shelf + 34 : WALL.top + 56;
  extras.forEach(({ piece, id }, i) => { const s = fitIn(id, id.startsWith("cap") ? 262 : 250, 196), x = 500 + (i - (extras.length - 1) / 2) * 320; hung.push({ piece, id, ...s, x: x - s.w / 2, y: shelf! - s.h + 5, how: "stand" }); });
  const shoeH = 190, floor = BENCH - (shoes.length ? shoeH + 34 : 40), step = (floor - first) / Math.max(1, uppers.length);
  const rails: Layout["rails"] = [];
  uppers.forEach(({ piece, id }, i) => {
    const y = first + i * step; if (i) rails.push({ x0: WALL.x0, x1: 516, y });
    const s = fitIn(id, 432, step - 74); hung.push({ piece, id, ...s, x: COLUMN.left - s.w / 2, y: y + 44, how: "hanger" });
  });
  rails.unshift({ x0: WALL.x0, x1: WALL.x1, y: first });
  lowers.forEach(({ piece, id }) => { const s = fitIn(id, 342, BENCH - first - 96); hung.push({ piece, id, ...s, x: COLUMN.right - s.w / 2, y: first + 48, how: "clip" }); });
  shoes.forEach(({ piece, id }) => { const s = fitIn(id, 372, shoeH); hung.push({ piece, id, ...s, x: COLUMN.left - s.w / 2, y: BENCH - s.h + 6, how: "stand" }); });
  return { hung, shelf, rails, bench: BENCH, missing };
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
const sheet = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")!] as const; };
const linear = (g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, stops: [number, string][]) => { const l = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([a, c]) => l.addColorStop(a, c)); return l; };

function joinery(g: CanvasRenderingContext2D, f: Finish, l: Layout, plate: string, font: string) {
  const { w: W, h: H } = LOCKER, { x0, x1, top } = WALL;
  g.fillStyle = f.wall; g.fillRect(0, 0, W, H);
  // Grain: long, uneven, vertical. Seeded, so the same locker is always the same locker.
  let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 520; i++) { const x = r() * W, a = r() * f.grain; g.strokeStyle = r() > 0.5 ? `rgba(30,18,8,${a})` : `rgba(255,244,224,${a * 0.8})`; g.lineWidth = 0.5 + r() * 2.2; const y = r() * H - 200, len = 300 + r() * 900, b = (r() - 0.5) * 14; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + b, y + len * 0.3, x - b, y + len * 0.7, x + b * 0.4, y + len); g.stroke(); }
  for (const x of [x0 + 218, x0 + 436, x0 + 654]) { g.fillStyle = "rgba(20,12,6,.22)"; g.fillRect(x, top, 1.5, l.bench - top); g.fillStyle = "rgba(255,248,235,.22)"; g.fillRect(x + 1.5, top, 1, l.bench - top); }
  // Light from above, falling off into the corners.
  const pool = g.createRadialGradient(500, top + 40, 40, 500, top + 40, 980); pool.addColorStop(0, f.light); pool.addColorStop(0.45, "rgba(255,240,215,.12)"); pool.addColorStop(1, "rgba(18,10,4,.17)"); g.fillStyle = pool; g.fillRect(x0, top, x1 - x0, l.bench - top);
  g.fillStyle = linear(g, x0, 0, x0 + 90, 0, [[0, "rgba(18,10,4,.42)"], [1, "rgba(18,10,4,0)"]]); g.fillRect(x0, top, 90, l.bench - top);
  g.fillStyle = linear(g, x1, 0, x1 - 90, 0, [[0, "rgba(18,10,4,.42)"], [1, "rgba(18,10,4,0)"]]); g.fillRect(x1 - 90, top, 90, l.bench - top);
  // Uprights, crown and base.
  const board = (x: number, y: number, w: number, h: number, a: string, b: string, across: boolean) => { g.save(); g.globalAlpha = 0.9; g.fillStyle = across ? linear(g, x, 0, x + w, 0, [[0, a], [1, b]]) : linear(g, 0, y, 0, y + h, [[0, a], [1, b]]); g.fillRect(x, y, w, h); g.restore(); };
  board(0, 0, x0, H, f.edge, f.side, true); board(x1, 0, W - x1, H, f.side, f.edge, true); board(0, 0, W, top, f.edge, f.side, false);
  g.fillStyle = linear(g, 0, top, 0, top + 46, [[0, "rgba(14,8,4,.5)"], [1, "rgba(14,8,4,0)"]]); g.fillRect(x0, top, x1 - x0, 46);
  g.fillStyle = "#fff6e2"; g.save(); g.shadowColor = "rgba(255,238,200,.95)"; g.shadowBlur = 26; g.fillRect(x0 + 40, top - 1, x1 - x0 - 80, 3); g.restore();
  // The bench: a lit top, then its front.
  g.fillStyle = f.edge; g.beginPath(); g.moveTo(x0, l.bench - 34); g.lineTo(x1, l.bench - 34); g.lineTo(W, l.bench + 26); g.lineTo(0, l.bench + 26); g.closePath(); g.fill();
  g.fillStyle = linear(g, 0, l.bench - 34, 0, l.bench + 26, [[0, "rgba(18,10,4,.4)"], [0.5, "rgba(18,10,4,.06)"], [1, "rgba(255,250,240,.2)"]]); g.fillRect(0, l.bench - 34, W, 60);
  board(0, l.bench + 26, W, H - l.bench - 26, f.side, f.side, false); g.fillStyle = linear(g, 0, l.bench + 26, 0, H, [[0, "rgba(14,8,4,.42)"], [0.3, "rgba(14,8,4,.12)"], [1, "rgba(14,8,4,.4)"]]); g.fillRect(0, l.bench + 26, W, H - l.bench - 26);
  if (l.shelf) {
    const y = l.shelf; g.fillStyle = f.edge; g.fillRect(x0, y - 14, x1 - x0, 14); g.fillStyle = linear(g, 0, y - 14, 0, y, [[0, "rgba(18,10,4,.26)"], [1, "rgba(255,250,240,.1)"]]); g.fillRect(x0, y - 14, x1 - x0, 14);
    g.fillStyle = f.side; g.fillRect(x0, y, x1 - x0, 13); g.fillStyle = linear(g, 0, y + 13, 0, y + 66, [[0, "rgba(14,8,4,.42)"], [1, "rgba(14,8,4,0)"]]); g.fillRect(x0, y + 13, x1 - x0, 53);
  }
  // The name over the locker.
  g.font = `38px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; const pw = Math.max(210, g.measureText(plate).width + 84), py = 30, ph = 60;
  g.save(); g.shadowColor = "rgba(14,8,4,.4)"; g.shadowBlur = 8; g.shadowOffsetY = 3; g.fillStyle = "#f6f1e7"; g.fillRect(500 - pw / 2, py, pw, ph); g.restore();
  g.fillStyle = "#b03236"; g.fillRect(500 - pw / 2, py + ph - 3, pw, 3); g.fillStyle = f.ink; g.fillText(plate, 500, py + ph / 2 + 1);
}
function rail(g: CanvasRenderingContext2D, f: Finish, x0: number, x1: number, y: number) {
  g.save(); g.shadowColor = "rgba(14,8,4,.45)"; g.shadowBlur = 9; g.shadowOffsetY = 9; g.lineWidth = 7; g.strokeStyle = f.rail; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); g.restore();
  g.fillStyle = "rgba(255,250,235,.35)"; g.fillRect(x0, y - 2.5, x1 - x0, 1.2);
}
function hanger(g: CanvasRenderingContext2D, f: Finish, p: Hung, railY: number) {
  const cx = p.x + p.w / 2; g.save(); g.strokeStyle = f.rail; g.lineCap = "round"; g.lineWidth = 3.2;
  g.beginPath(); g.moveTo(cx, p.y + (p.how === "clip" ? 0 : p.h * 0.075)); g.lineTo(cx, railY + 17); g.bezierCurveTo(cx, railY + 9, cx + 11, railY + 10, cx + 11, railY); g.arc(cx, railY, 11, 0, Math.PI, true); g.stroke();
  if (p.how === "hanger") { g.lineWidth = 11; g.strokeStyle = "#6d4c33"; g.beginPath(); g.moveTo(cx - p.w * 0.2, p.y + p.h * 0.15); g.quadraticCurveTo(cx, p.y + p.h * 0.03, cx + p.w * 0.2, p.y + p.h * 0.15); g.stroke(); }
  g.restore();
}
function clip(g: CanvasRenderingContext2D, f: Finish, p: Hung) {
  const [x, w] = [p.x + p.w * 0.09, p.w * 0.82]; g.save(); g.shadowColor = "rgba(14,8,4,.45)"; g.shadowBlur = 5; g.shadowOffsetY = 3; g.fillStyle = "#6d4c33"; g.fillRect(x, p.y - 7, w, 17); g.restore();
  g.fillStyle = "rgba(255,240,215,.28)"; g.fillRect(x, p.y - 7, w, 2.5);
}

/** Draws the whole locker. `current` is asked before anything is shown, so quick changes settle on the last one. */
export async function paintLocker(canvas: HTMLCanvasElement, look: readonly Candidate[], finish: Finish, plate: string, font: string, current: () => boolean) {
  const l = layoutLocker(look), pics = await Promise.all(l.hung.map(p => load(`/locker/${p.id}.webp`)));
  if (!current()) return false;
  const [out, g] = sheet(LOCKER.w, LOCKER.h); g.imageSmoothingQuality = "high";
  joinery(g, finish, l, plate, font);
  l.rails.forEach(r => rail(g, finish, r.x0, r.x1, r.y));
  l.hung.forEach((p, i) => {
    if (p.how !== "stand") { const y = [...l.rails].reverse().find(r => r.y < p.y && r.x1 > p.x)!.y; hanger(g, finish, p, y); }
    if (p.how === "stand") { g.save(); g.translate(p.x + p.w / 2, p.y + p.h - 5); g.scale(p.w * 0.53, 15); const s = g.createRadialGradient(0, 0, 0, 0, 0, 1); s.addColorStop(0, "rgba(14,8,4,.72)"); s.addColorStop(0.6, "rgba(14,8,4,.36)"); s.addColorStop(1, "rgba(14,8,4,0)"); g.fillStyle = s; g.fillRect(-1, -1, 2, 2); g.restore(); }
    g.save(); g.shadowColor = `rgba(14,8,4,${p.how === "stand" ? 0.28 : 0.5})`; g.shadowBlur = p.how === "stand" ? 10 : 30; g.shadowOffsetY = p.how === "stand" ? 3 : 17; g.shadowOffsetX = p.how === "stand" ? 0 : 7; g.drawImage(pics[i], p.x, p.y, p.w, p.h); g.restore();
    if (p.how === "clip") clip(g, finish, p);
  });
  canvas.width = LOCKER.w; canvas.height = LOCKER.h; canvas.getContext("2d")!.drawImage(out, 0, 0);
  return true;
}
