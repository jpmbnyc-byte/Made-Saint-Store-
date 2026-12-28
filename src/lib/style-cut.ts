import { keyOf, type Brief, type Candidate } from "@/lib/style-edit";
import { readLook } from "@/lib/style-reading";

/** More than this and a capsule stops reading as an edit. */
export const CUT = 5;

/**
 * The looks worth leading with: every piece worn, each clearly unlike the last, the strongest preferred.
 * The remaining combinations follow in order of strength, so the full list starts with the cut.
 */
export function cutLooks(looks: Candidate[][], brief: Pick<Brief, "occasion" | "direction" | "palette" | "fit">, max = CUT): { looks: Candidate[][]; lead: number } {
  if (looks.length <= max) return { looks, lead: looks.length };
  const constant = new Set(looks[0].map(keyOf).filter(k => looks.every(l => l.some(p => keyOf(p) === k))));
  const rows = looks.map(look => ({ look, score: readLook(look, brief).score, keys: look.map(keyOf).filter(k => !constant.has(k)) }));
  const all = new Set(rows.flatMap(r => r.keys)), worn = new Set<string>();
  const alike = (a: string[], b: string[]) => a.filter(k => b.includes(k)).length / Math.max(a.length, b.length, 1);
  const lead: typeof rows = [];
  const left = [...rows];
  while (left.length && (lead.length < max || worn.size < all.size)) {
    const last = lead.at(-1);
    const value = (r: (typeof rows)[number]) => r.score
      + r.keys.filter(k => !worn.has(k)).length * 0.3
      - Math.max(0, ...lead.map(l => alike(l.keys, r.keys))) * 0.12
      - (last ? alike(last.keys, r.keys) * 0.1 : 0);
    const next = left.reduce((best, r) => (value(r) > value(best) ? r : best));
    left.splice(left.indexOf(next), 1); lead.push(next); next.keys.forEach(k => worn.add(k));
  }
  return { looks: [...lead, ...left.sort((a, b) => b.score - a.score)].map(r => r.look), lead: lead.length };
}
