import { tasteAffinity, type TasteProfile } from "@/lib/style-taste";
import { canLayer, colorPair, occasionScore, readLook } from "@/lib/style-reading";
import { traitsOf } from "@/lib/style-traits";

export type Role = "top" | "bottom" | "shoe" | "layer" | "accessory";
export type Occasion = "everyday" | "travel" | "arrival" | "dinner" | "work";
export type Direction = "minimal" | "tailored" | "sport" | "expressive";
export type Fit = "relaxed" | "structured" | "balanced";
export type Palette = "dark" | "earth" | "light" | "blue" | "accent" | "open";
export type Candidate = {
  id: string; name: string; color: string; colorLabel?: string; editionName?: string; price: number; role: Role;
  image: string; presentation?: "styled" | "product" | "footwear"; href: string; status: "order" | "enquiry"; /** Not yet confirmed for production. Said wherever the piece is priced. */ unconfirmed?: boolean;
  styles: Direction[]; fit: Fit; occasions: Occasion[]; tones: Palette[];
};
export type Brief = { budget: number; occasion: Occasion; direction: Direction; fit: Fit; palette: Palette; minimum: number; single: boolean; capsule: boolean };
export type Edit = { pieces: Candidate[]; looks: Candidate[][]; total: number; score: number };
/** The most a client can set in The Edit. A limit on the brief, never a target for the look. */
export const MAX_CEILING = 15000;
export const MAX_PIECES = 16;
/** From ten pieces, a capsule becomes a wardrobe: several layers and shoes, dressed for every occasion. */
export const WARDROBE_FROM = 10;
export const isWardrobe = (b: Pick<Brief, "capsule" | "minimum">) => b.capsule && b.minimum >= WARDROBE_FROM;
const EVERY_OCCASION: Occasion[] = ["arrival", "dinner", "work", "travel", "everyday"];
/** What a look is best dressed for. */
export const dressedFor = (look: Candidate[]): Occasion =>
  EVERY_OCCASION.map(occasion => ({ occasion, score: occasionScore(look, { occasion }) })).sort((a, b) => b.score - a.score)[0].occasion;
/** The strongest look for an occasion, with a given layer and shoe where they are asked for. */
export function lookFor(looks: Candidate[][], want: { occasion?: Occasion; layer?: string | null; shoe?: string }, direction: Direction): number {
  let best = -1, score = -1;
  looks.forEach((look, i) => {
    const layer = look.find(p => p.role === "layer"), shoe = look.find(p => p.role === "shoe");
    if (want.layer !== undefined && (layer ? keyOf(layer) : null) !== want.layer) return;
    if (want.shoe && shoe && keyOf(shoe) !== want.shoe) return;
    const s = readLook(look, { occasion: want.occasion ?? dressedFor(look), direction }).score;
    if (s > score) { score = s; best = i; }
  });
  return best;
}
/**
 * One look for each part of the week, chosen together so the wardrobe is really used. A look is
 * marked down for repeating pieces already worn, layers and shoes most of all.
 */
export function weekFrom(looks: Candidate[][], direction: Direction): Record<Occasion, number> {
  const week = {} as Record<Occasion, number>, worn = new Map<string, number>(), taken = new Set<number>();
  for (const occasion of ["dinner", "work", "arrival", "everyday", "travel"] as Occasion[]) {
    let best = 0, score = -Infinity;
    looks.forEach((look, i) => {
      if (taken.has(i) && looks.length > taken.size) return;
      const again = look.reduce((n, p) => n + (worn.get(keyOf(p)) ?? 0) * (p.role === "accessory" ? 0.01 : p.role === "layer" || p.role === "shoe" ? 0.05 : 0.03), 0);
      const suits = occasionScore(look, { occasion });
      const s = readLook(look, { occasion, direction }).score + suits * 0.4 - Math.max(0, 0.62 - suits) * 3 - again + look.reduce((n, p) => n + (worn.has(keyOf(p)) ? 0 : p.role === "layer" ? 0.26 : p.role === "shoe" ? 0.03 : 0), 0);
      if (s > score) { score = s; best = i; }
    });
    week[occasion] = best; taken.add(best);
    looks[best]?.forEach(p => worn.set(keyOf(p), (worn.get(keyOf(p)) ?? 0) + 1));
  }
  return week;
}
export type CurateOptions = {
  /** Pieces the client already has. They anchor the edit and cost nothing against the ceiling. */
  owned?: readonly string[];
  /** Pieces passed over in this sitting. They do not come back until the client asks. */
  exclude?: readonly string[];
  /** Only asks whether the brief can be met, and stops at the first answer. */
  probe?: boolean;
};
export const keyOf = (p: Candidate) => p.id + "~" + p.color;
export const totalFor = (pieces: Candidate[]) => pieces.reduce((sum, p) => sum + Math.round(p.price * 100), 0) / 100;

const cents = (p: Candidate) => Math.round(p.price * 100);
const costIn = (owned: ReadonlySet<string>) => (p: Candidate) => (owned.has(keyOf(p)) ? 0 : cents(p));
/** What the client would pay: the pieces, less anything already in their wardrobe. */
export const spendFor = (pieces: Candidate[], owned: readonly string[] = []) => {
  const has = new Set(owned);
  return pieces.reduce((sum, p) => sum + costIn(has)(p), 0) / 100;
};
const quietNeutral = (p: Candidate) => p.tones.some(t => t === "dark" || t === "light" || t === "earth");
const VOLUME: Record<Fit, number> = { structured: 1.4, balanced: 2, relaxed: 2.8 };

/** How well one piece answers the brief, before it meets the others. Price is not a term. */
function affinity(p: Candidate, b: Brief) {
  const palette = b.palette === "open" ? 1 : p.tones.includes(b.palette) ? 1 : 0;
  const clothing = p.role !== "shoe" && p.role !== "accessory";
  const fit = p.fit === b.fit ? 1 : b.fit === "balanced" || !clothing ? 0.7 : 1 - Math.min(1, Math.abs(traitsOf(p).volume - VOLUME[b.fit]) / 1.6);
  return 3 * (isWardrobe(b) ? p.occasions.length / 5 : Number(p.occasions.includes(b.occasion))) + 4 * Number(p.styles.includes(b.direction)) + 2.5 * fit + 4 * palette;
}
const wearable = (a: Candidate, b: Candidate) => {
  if (colorPair(a, b) < 0.5) return false;
  const top = a.role === "top" ? a : b.role === "top" ? b : null, layer = a.role === "layer" ? a : b.role === "layer" ? b : null;
  return !(top && layer) || canLayer(top, layer);
};
const allWearable = (pieces: Candidate[]) => pieces.every((p, i) => pieces.slice(i + 1).every(q => wearable(p, q)));

/** Every outfit a rack can make: a top, a trouser and a shoe, with a layer and a finishing piece where they sit well. */
export function looksFrom(pieces: Candidate[], brief: Pick<Brief, "occasion" | "direction" | "capsule" | "minimum">): Candidate[][] {
  const wardrobe = isWardrobe(brief);
  // A wardrobe is judged look by look, each for the occasion it suits. A capsule answers the one in the brief.
  const read = (look: Candidate[]) => readLook(look, wardrobe ? { ...brief, occasion: dressedFor(look) } : brief).score;
  const by = (role: Role) => pieces.filter(p => p.role === role);
  const out: { look: Candidate[]; score: number }[] = [];
  for (const top of by("top")) for (const bottom of by("bottom")) for (const shoe of by("shoe")) {
    const core = [top, bottom, shoe];
    if (!allWearable(core)) continue;
    for (const layer of [undefined, ...by("layer")]) {
      const dressed = layer ? [layer, ...core] : core;
      if (layer && !allWearable(dressed)) continue;
      const bare = read(dressed);
      let best = { look: dressed, score: bare };
      for (const extra of by("accessory")) {
        const finished = [...dressed, extra];
        if (!allWearable(finished)) continue;
        const score = read(finished) + 0.02;
        if (score > best.score || (best.look.length === dressed.length && score > bare - 0.05)) best = { look: finished, score };
      }
      out.push(best);
    }
  }
  out.sort((a, b) => b.score - a.score || a.look.map(keyOf).join("|").localeCompare(b.look.map(keyOf).join("|")));
  if (wardrobe) {
    // Only looks the house would stand behind are offered, plus the best one for any piece that would otherwise go unworn.
    const good = out.filter(o => o.score >= GOOD_LOOK);
    for (const p of pieces) if (!good.some(o => o.look.includes(p))) {
      const best = out.find(o => o.look.includes(p));
      if (best) { good.push(best); continue; }
      const host = p.role === "accessory" ? good.findIndex(o => allWearable([...o.look.filter(q => q.role !== "accessory"), p]) &&
        o.look.every(q => q.role !== "accessory" || good.some(x => x !== o && x.look.includes(q)))) : -1;
      if (host >= 0) { const look = [...good[host].look.filter(q => q.role !== "accessory"), p]; good[host] = { look, score: read(look) }; }
    }
    out.splice(0, out.length, ...good.sort((a, b) => b.score - a.score));
  }
  // Lead with looks that bring new pieces forward, so the first few show the whole capsule.
  const seen = new Set<string>(), ordered: Candidate[][] = [], rest = [...out];
  while (rest.length) {
    let pick = 0, gain = -1;
    rest.forEach((o, i) => { const g = o.look.filter(p => !seen.has(keyOf(p))).length; if (g > gain) { gain = g; pick = i; } });
    if (gain <= 0) { ordered.push(...rest.map(o => o.look)); break; }
    const [chosen] = rest.splice(pick, 1);
    chosen.look.forEach(p => seen.add(keyOf(p)));
    ordered.push(chosen.look);
  }
  return ordered;
}

const GOOD_LOOK = 0.8;
/** Read in order: every length of this list is a balanced wardrobe, with layers and shoes arriving early. */
const WARDROBE_PLAN: Role[] = ["top", "bottom", "shoe", "layer", "top", "bottom", "shoe", "layer", "top", "accessory", "shoe", "bottom", "layer", "top", "shoe", "accessory"];
const CAPSULE_PLAN: Role[] = ["top", "bottom", "shoe", "top", "bottom", "layer", "accessory", "top"];
const ROLE_ORDER: Role[] = ["layer", "top", "bottom", "shoe", "accessory"];
const inOrder = (pieces: Candidate[]) => [...pieces].sort((a, b) => ROLE_ORDER.indexOf(a.role) - ROLE_ORDER.indexOf(b.role));
const signature = (pieces: Candidate[]) => pieces.map(keyOf).sort().join("|");
type Scored = { pieces: Candidate[]; score: number; spend: number };
const byMerit = (a: Scored, b: Scored) => b.score - a.score || a.spend - b.spend || signature(a.pieces).localeCompare(signature(b.pieces));

/** Six compositions that are really different, not one look with six shoes. */
function distinct(sorted: Scored[], locked: ReadonlySet<string>, limit = 6): Scored[] {
  const chosen: Scored[] = [];
  for (const differ of [2, 1]) for (const next of sorted) {
    if (chosen.length >= limit) return chosen;
    if (chosen.includes(next)) continue;
    const free = next.pieces.filter(p => !locked.has(keyOf(p))).length;
    if (chosen.every(c => next.pieces.filter(p => !c.pieces.some(q => keyOf(q) === keyOf(p))).length >= Math.min(differ, Math.max(1, free)))) chosen.push(next);
  }
  return chosen;
}

/**
 * Compose whole looks and judge them as looks.
 *
 * Hard limits, never traded: the ceiling, the pieces kept or already owned, the minimum count,
 * a complete outfit, and what can physically be layered. Everything else is judgement: color,
 * proportion, cloth and occasion for the look, then how each piece answers the brief and the
 * client's own taste. Cheaper wins a tie. Nothing in the ranking rewards a higher price.
 */
export function curate(catalogue: Candidate[], brief: Brief, locked: string[] = [], taste?: TasteProfile, options: CurateOptions = {}): Edit[] {
  if (!Number.isFinite(brief.budget) || brief.budget <= 0 || !Number.isInteger(brief.minimum) ||
      brief.minimum < 3 || brief.minimum > MAX_PIECES || (!brief.single && !brief.capsule)) return [];
  const count = Math.max(brief.minimum, brief.capsule ? 5 : 3);
  if (!brief.capsule && count > 5) return [];
  const ceiling = Math.floor(brief.budget * 100 + 1e-6);
  const probe = options.probe;
  const cost = costIn(new Set(options.owned ?? []));
  const lockSet = new Set(locked), excluded = new Set((options.exclude ?? []).filter(k => !lockSet.has(k)));
  const pool = catalogue.filter(p => Number.isFinite(p.price) && p.price > 0 && cost(p) <= ceiling && p.image && !excluded.has(keyOf(p)) &&
    (p.status === "order" || p.status === "enquiry") &&
    (lockSet.has(keyOf(p)) || brief.palette === "open" || p.tones.includes(brief.palette) || quietNeutral(p)));
  const held = [...lockSet].map(k => pool.find(p => keyOf(p) === k));
  if (held.some(p => !p)) return [];
  const kept = held as Candidate[];
  const ranks = new Map(pool.map(p => [keyOf(p), affinity(p, brief) + (taste ? 2 * tasteAffinity(taste, p, brief) : 0)]));
  const rank = (p: Candidate) => ranks.get(keyOf(p)) ?? 0;
  const inPalette = (pieces: Candidate[]) => brief.palette === "open" || pieces.some(p => p.tones.includes(brief.palette));
  const merit = (pieces: Candidate[]) => pieces.reduce((n, p) => n + rank(p), 0) / pieces.length;
  const found = brief.capsule ? capsules() : single();
  return distinct(found.sort(byMerit), lockSet).map(x => ({
    pieces: inOrder(x.pieces), total: x.spend / 100, score: x.score,
    looks: brief.capsule ? looksFrom(x.pieces, brief).map(inOrder) : [inOrder(x.pieces)],
  }));

  function single(): Scored[] {
    const keptBy = (role: Role) => kept.filter(p => p.role === role);
    if (ROLE_ORDER.some(role => keptBy(role).length > 1)) return [];
    const options = (role: Role) => { const k = keptBy(role); return k.length ? k : pool.filter(p => p.role === role); };
    // A kept layer or finishing piece always has a place, even when only three pieces were asked for.
    const extras = (["layer", "accessory"] as Role[]).filter(role => keptBy(role).length);
    const plans: Role[][] = count === 5 || extras.length === 2 ? [["layer", "accessory"]]
      : extras.length === 1 ? [extras] : count === 4 ? [["layer"], ["accessory"]] : [[]];
    const out: Scored[] = [];
    const worth = (pieces: Candidate[]) => readLook(pieces, brief).score * 40 + merit(pieces) * 1.6;
    const judge = (pieces: Candidate[], spend: number) => { if (spend <= ceiling && inPalette(pieces)) out.push({ pieces, spend, score: worth(pieces) }); };
    const enough = () => probe && out.length > 0;
    const extrasOf = Object.fromEntries((["layer", "accessory"] as Role[]).map(r => [r, options(r)])) as Record<Role, Candidate[]>;
    const least = Math.min(...plans.map(plan => plan.reduce((n, r) => n + Math.min(Infinity, ...extrasOf[r].map(cost)), 0)));
    // First every top, trouser and shoe that can be worn together and leaves room for the rest.
    const cores: Scored[] = [];
    const tops = options("top"), bottoms = options("bottom"), shoes = options("shoe");
    for (const top of tops) for (const bottom of bottoms) {
      const a = cost(top) + cost(bottom);
      if (a + least > ceiling || !wearable(top, bottom)) continue;
      for (const shoe of shoes) {
        const spend = a + cost(shoe);
        if (spend + least > ceiling || !wearable(top, shoe) || !wearable(bottom, shoe)) continue;
        const pieces = [top, bottom, shoe];
        cores.push({ pieces, spend, score: probe ? 0 : worth(pieces) });
      }
    }
    const finish = (from: Scored[]) => {
      for (const { pieces: core, spend: b } of from) for (const plan of plans) {
        if (enough()) return;
        if (!plan.length) { judge(core, b); continue; }
        for (const first of extrasOf[plan[0]]) {
          const c = b + cost(first);
          if (c > ceiling || !core.every(p => wearable(p, first))) continue;
          if (plan.length === 1) { judge([...core, first], c); continue; }
          for (const second of extrasOf[plan[1]]) if (c + cost(second) <= ceiling && [...core, first].every(p => wearable(p, second))) judge([...core, first, second], c + cost(second));
        }
      }
    };
    // Then finish the strongest of them. All are tried only when none of those can be completed.
    const strongest = probe || plans[0].length === 0 ? cores : [...cores].sort((a, b) => b.score - a.score).slice(0, 260);
    finish(strongest);
    if (!out.length && strongest.length < cores.length) finish(cores);
    return out;
  }

  /** A small wardrobe: one or two shoes and layers, several tops and trousers, judged by the looks it makes. */
  function capsules(): Scored[] {
    const wardrobe = isWardrobe(brief), size = Math.max(count, kept.length);
    const plan: Role[] = (size > CAPSULE_PLAN.length ? WARDROBE_PLAN : CAPSULE_PLAN).slice(0, size);
    const need = (role: Role) => kept.filter(p => p.role === role).length;
    for (const role of ROLE_ORDER) while (plan.filter(r => r === role).length < need(role)) {
      const spare = plan.findLastIndex(r => r !== role && plan.filter(x => x === r).length > Math.max(need(r), r === "top" || r === "bottom" || r === "shoe" ? 1 : 0));
      if (spare < 0) return [];
      plan[spare] = role;
    }
    const choices = Object.fromEntries(ROLE_ORDER.map(role => {
      const all = pool.filter(p => p.role === role);
      const best = [...all].sort((a, b) => rank(b) - rank(a) || a.price - b.price || keyOf(a).localeCompare(keyOf(b))).slice(0, 20);
      const cheap = [...all].sort((a, b) => cost(a) - cost(b) || keyOf(a).localeCompare(keyOf(b))).slice(0, 10);
      return [role, [...new Set([...kept.filter(p => p.role === role), ...best, ...cheap])]];
    })) as Record<Role, Candidate[]>;
    let beam: Scored[] = [{ pieces: [], score: 0, spend: 0 }];
    for (const role of plan) {
      const next = new Map<string, Scored>();
      for (const path of beam) for (const item of choices[role]) {
        if (path.pieces.some(p => keyOf(p) === keyOf(item))) continue;
        const spend = path.spend + cost(item);
        if (spend > ceiling) continue;
        const pieces = [...path.pieces, item];
        // The same garment twice is allowed in a second color, but another garment earns more wear.
        const repeat = path.pieces.filter(p => p.id === item.id).length * (wardrobe && (role === "shoe" || role === "layer") ? 9 : 4);
        // Quiet tops are what let the jackets work. One statement top in a wardrobe, two in a large one.
        const loud = wardrobe && role === "top" && traitsOf(item).voice === 2 && path.pieces.filter(p => p.role === "top" && traitsOf(p).voice === 2).length >= (size >= 14 ? 2 : 1) ? 25 : 0;
        const score = path.score + rank(item) - repeat - loud + 60 * Number(lockSet.has(keyOf(item))) + 6 * path.pieces.reduce((n, p) => n + colorPair(p, item) - 0.8, 0);
        const key = signature(pieces), old = next.get(key);
        if (!old || old.score < score) next.set(key, { pieces, score, spend });
      }
      const paths = [...next.values()];
      const best = [...paths].sort(byMerit).slice(0, probe ? 20 : wardrobe ? 60 : 140);
      const cheap = paths.sort((a, b) => a.spend - b.spend || b.score - a.score).slice(0, probe ? 70 : wardrobe ? 30 : 70);
      // Keep some paths that can still be dressed for dinner and work, whatever the brief leans toward.
      const reach = (x: Scored) => (["top", "bottom", "layer"] as Role[]).filter(r => x.pieces.some(p => p.role === r && traitsOf(p).formality >= 4)).length;
      const dressy = wardrobe ? [...paths].sort((a, b) => reach(b) - reach(a) || byMerit(a, b)).slice(0, 25) : [];
      beam = [...new Set([...best, ...cheap, ...dressy])];
    }
    let judged = 0;
    /** Layers with too few tops and trousers to go over: two statements cannot be worn at once. */
    const stranded = (x: Scored) => x.pieces.filter(l => l.role === "layer" &&
      x.pieces.filter(t => t.role === "top" && wearable(t, l) && traitsOf(t).voice + traitsOf(l).voice < 4).length * x.pieces.filter(b => b.role === "bottom" && wearable(b, l)).length < 3).length;
    const dressed = (x: Scored) => wardrobe ? -20 * stranded(x) + (["top", "bottom", "layer"] as Role[]).filter(r => x.pieces.some(p => p.role === r && traitsOf(p).formality >= 4)).length * 6 : 0;
    return beam.sort((a, b) => b.score + dressed(b) - a.score - dressed(a) || byMerit(a, b)).flatMap(x => {
      // Hundreds of looks hang on each wardrobe, so the strongest few are read in full.
      if (wardrobe && judged >= (probe ? 1 : 14)) return [];
      if (!kept.every(k => x.pieces.some(p => keyOf(p) === keyOf(k))) || !inPalette(x.pieces)) return [];
      const looks = looksFrom(x.pieces, brief);
      const uses = x.pieces.map(p => looks.filter(l => l.some(q => keyOf(q) === keyOf(p))).length);
      if (looks.length < 2 || uses.some(n => n === 0)) return [];
      judged++;
      const top = looks.slice(0, wardrobe ? 12 : 5).map(l => readLook(l, wardrobe ? { ...brief, occasion: dressedFor(l) } : brief).score);
      const covered = wardrobe ? EVERY_OCCASION.reduce((n, occasion) => n + 2 - 40 * Math.max(0, 0.72 - Math.max(...looks.map(l => occasionScore(l, { occasion })))), 0) : 0;
      const quality = top.reduce((n, s) => n + s, 0) / top.length;
      const versatility = uses.filter(n => n >= 2).length / uses.length;
      // A jacket or a shoe that only works once is a poor thing to buy.
      const idle = wardrobe ? x.pieces.filter((p, i) => (p.role === "layer" || p.role === "shoe") && uses[i] < 3).length * 6 : 0;
      const week = wardrobe ? weekFrom(looks, brief.direction) : null;
      const layersWorn = week ? new Set(Object.values(week).flatMap(i => looks[i].filter(p => p.role === "layer").map(keyOf))).size : 2;
      const repeats = x.pieces.length - new Set(x.pieces.map(p => p.id)).size;
      return [{ ...x, score: quality * 40 + merit(x.pieces) * 1.6 + versatility * 5 + covered - idle - (layersWorn < 2 ? 25 : 0) + Math.min(looks.length, 12) * 0.25 - repeats * 1.5 }];
    });
  }
}

/** Pieces that could take one piece's place, best first, all within what is left of the ceiling. */
export function alternativesFor(catalogue: Candidate[], pieces: Candidate[], target: Candidate, brief: Brief, taste?: TasteProfile, options: CurateOptions = {}): Candidate[] {
  const others = pieces.filter(p => keyOf(p) !== keyOf(target));
  const spent = Math.round(spendFor(others, options.owned) * 100);
  const cost = costIn(new Set(options.owned ?? []));
  // In a capsule a piece is worth the best look it makes, not how it sits beside everything at once.
  const readingWith = (p: Candidate) => {
    if (!brief.capsule) return readLook([...others.filter(q => q.role !== p.role), p], brief).score;
    const pool = [...others.filter(q => q.role !== p.role), p];
    const extra = p.role === "accessory" ? looksFrom(pool.filter(q => q !== p), brief).map(l => [...l, p]).filter(allWearable) : looksFrom(pool, brief).filter(l => l.includes(p));
    return extra.reduce((n, l) => Math.max(n, readLook(l, brief).score), 0);
  };
  return catalogue
    .filter(p => p.role === target.role && !pieces.some(q => keyOf(q) === keyOf(p)) && !options.exclude?.includes(keyOf(p)) &&
      spent + cost(p) <= Math.floor(brief.budget * 100 + 1e-6) && (brief.capsule ? others.some(q => wearable(p, q)) : others.every(q => wearable(p, q))))
    .map(p => ({ p, score: readingWith(p) * 40 + affinity(p, brief) * 0.6 + (taste ? tasteAffinity(taste, p, brief) : 0) }))
    .sort((a, b) => b.score - a.score || a.p.price - b.p.price)
    .map(x => x.p);
}

/** Rebuild an edit from chosen pieces, for a swap, a shared link or a saved look. */
export function editOf(pieces: Candidate[], brief: Brief, owned: readonly string[] = []): Edit {
  const ordered = inOrder(pieces);
  return { pieces: ordered, looks: brief.capsule ? looksFrom(ordered, brief).map(inOrder) : [ordered], total: spendFor(ordered, owned), score: readLook(ordered, brief).score };
}
export const isComplete = (pieces: Candidate[]) => (["top", "bottom", "shoe"] as Role[]).every(role => pieces.some(p => p.role === role));

/**
 * A ceiling at which this brief can be met, found by search and rounded up to the next $5 ($100 for a wardrobe).
 * Shown beside the budget so a ceiling is never a guess.
 */
export function workableCeiling(catalogue: Candidate[], brief: Brief, locked: string[] = [], options: CurateOptions = {}): number | null {
  const works = (budget: number) => curate(catalogue, { ...brief, budget }, locked, undefined, { ...options, probe: true }).length > 0;
  const step = isWardrobe(brief) ? 100 : 5;
  let low = 0, high = MAX_CEILING / step;
  if (!works(MAX_CEILING)) return null;
  while (high - low > 1) { const mid = (low + high) >> 1; if (works(mid * step)) high = mid; else low = mid; }
  return high * step;
}

