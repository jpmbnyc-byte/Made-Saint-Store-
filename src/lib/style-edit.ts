import { tasteAffinity, type TasteProfile } from "@/lib/style-taste";

export type Role = "top" | "bottom" | "shoe" | "layer" | "accessory";
export type Occasion = "everyday" | "travel" | "arrival" | "dinner" | "work";
export type Direction = "minimal" | "tailored" | "sport" | "expressive";
export type Fit = "relaxed" | "structured" | "balanced";
export type Palette = "dark" | "earth" | "light" | "blue" | "accent" | "open";
export type Candidate = {
  id: string; name: string; color: string; price: number; role: Role;
  image: string; presentation?: "styled" | "product" | "footwear"; href: string; status: "order" | "enquiry";
  styles: Direction[]; fit: Fit; occasions: Occasion[]; tones: Palette[];
};
export type Brief = { budget: number; occasion: Occasion; direction: Direction; fit: Fit; palette: Palette; minimum: number; single: boolean; capsule: boolean };
export type Edit = { pieces: Candidate[]; looks: Candidate[][]; total: number; score: number };
export const keyOf = (p: Candidate) => p.id + "~" + p.color;
export const totalFor = (pieces: Candidate[]) => pieces.reduce((sum, p) => sum + Math.round(p.price * 100), 0) / 100;

const neutral = (p: Candidate) => p.tones.includes("dark") || p.tones.includes("light") || p.tones.includes("earth");
function compatible(a: Candidate,b: Candidate) {
  return a.tones.some(t => t !== "open" && b.tones.includes(t)) || neutral(a) || neutral(b);
}
function affinity(p: Candidate,b: Brief) {
  return 5 * Number(p.occasions.includes(b.occasion)) + 5 * Number(p.styles.includes(b.direction)) +
    3 * Number(p.fit === b.fit || b.fit === "balanced") +
    4 * Number(b.palette === "open" || p.tones.includes(b.palette)) +
    Number(p.status === "order");
}
function looksFor(pieces: Candidate[]) {
  const looks: Candidate[][] = [];
  for (const top of pieces.filter(p=>p.role==="top")) for (const bottom of pieces.filter(p=>p.role==="bottom"))
    for (const shoe of pieces.filter(p=>p.role==="shoe")) {
      const core = [top,bottom,shoe];
      if (core.some((p,i)=>core.slice(i+1).some(q=>!compatible(p,q)))) continue;
      looks.push(core);
      for (const layer of pieces.filter(p=>p.role==="layer" && core.every(q=>compatible(p,q)))) looks.push([...core,layer]);
    }
  return looks;
}
/** Hard constraints: budget, distinct styles, minimum count, complete base outfit, and capsule reuse.
 * Preferences are ranked, never used as a reason to increase the customer's budget.
 * Bounded beam with cheapest and best-fitting choices retained at every stage.
 */
export function curate(catalogue: Candidate[], brief: Brief, locked: string[] = [], taste?: TasteProfile): Edit[] {
  if (!Number.isFinite(brief.budget) || brief.budget <= 0 || !Number.isInteger(brief.minimum) ||
      brief.minimum < 3 || brief.minimum > 8 || (!brief.single && !brief.capsule)) return [];
  const count = Math.max(brief.minimum, brief.capsule ? 5 : 3);
  if (!brief.capsule && count > 5) return [];
  const pool = catalogue.filter(p=>Number.isFinite(p.price) && p.price>0 && p.price<=brief.budget && p.image && (p.status==="order" || p.status==="enquiry") && (brief.palette==="open" || p.tones.includes(brief.palette) || neutral(p)));
  const rankings = new Map(pool.map(p=>[keyOf(p),affinity(p,brief)+(taste?tasteAffinity(taste,p,brief):0)]));
  const rank = (p:Candidate) => rankings.get(keyOf(p)) ?? affinity(p,brief);
  // Each recipe is a deliberate rack plan. Capsules reuse the same footwear and vary tops/bottoms.
  const roles: Role[] = brief.capsule ? ["top","bottom","shoe","top","bottom","layer","accessory","top"] : ["top","bottom","shoe","layer","accessory"];
  const candidates = Object.fromEntries((["top","bottom","shoe","layer","accessory"] as Role[]).map(role=>{
    const choices = pool.filter(p=>p.role===role);
    const best = [...choices].sort((a,b)=>rank(b)-rank(a) || a.price-b.price || keyOf(a).localeCompare(keyOf(b))).slice(0,24);
    const cheap = [...choices].sort((a,b)=>a.price-b.price || keyOf(a).localeCompare(keyOf(b))).slice(0,16);
    return [role,[...new Map([...best,...cheap,...choices.filter(p=>locked.includes(keyOf(p)))].map(p=>[keyOf(p),p])).values()]];
  })) as Record<Role,Candidate[]>;
  type PartialEdit = {pieces:Candidate[]; score:number; cents:number};
  let beam: PartialEdit[] = [{pieces:[],score:0,cents:0}];
  for (const role of roles.slice(0,count)) {
    const next = new Map<string,PartialEdit>();
    for (const path of beam) for (const item of candidates[role]) {
      if (path.pieces.some(p=>p.id===item.id || !compatible(p,item))) continue;
      const cents = path.cents + Math.round(item.price*100);
      if (cents > Math.floor(brief.budget*100)) continue;
      const pieces = [...path.pieces,item];
      const score = path.score + rank(item) + 100 * Number(locked.includes(keyOf(item))) +
        path.pieces.reduce((n,p)=>n+Number(p.tones.some(t=>item.tones.includes(t))),0);
      const signature = pieces.map(keyOf).sort().join("|");
      const old = next.get(signature);
      if (!old || old.score < score) next.set(signature,{pieces,score,cents});
    }
    const paths = [...next.values()];
    const best = [...paths].sort((a,b)=>b.score-a.score || a.cents-b.cents).slice(0,180);
    const cheap = paths.sort((a,b)=>a.cents-b.cents || b.score-a.score).slice(0,100);
    beam = [...new Map([...best,...cheap].map(p=>[p.pieces.map(keyOf).sort().join("|"),p])).values()];
  }
  return beam.filter(x=>locked.every(k=>x.pieces.some(p=>keyOf(p)===k))).map(x=>{
    const looks = looksFor(x.pieces);
    return {pieces:x.pieces,looks,total:x.cents/100,score:x.score};
  }).filter(e=>e.looks.length >= (brief.capsule ? 2 : 1) && (brief.palette==="open" || e.pieces.some(p=>p.tones.includes(brief.palette))))
    .sort((a,b)=>b.score-a.score || a.total-b.total || a.pieces.map(keyOf).join("|").localeCompare(b.pieces.map(keyOf).join("|"))).slice(0,6);
}
