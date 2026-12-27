import assert from "node:assert/strict";
import test from "node:test";
import { stylingCatalogue } from "@/lib/style-edit-catalogue";
import { alternativesFor, curate, lookFor, MAX_CEILING, weekFrom, editOf, isComplete, keyOf, spendFor, totalFor, workableCeiling, type Brief } from "@/lib/style-edit";
import { canLayer, isSet, nearMatch, notesFor, occasionScore, readLook } from "@/lib/style-reading";
import { houseAnswer, STUDIES } from "@/lib/style-studies";
import { briefFrom, DEFAULT_BRIEF, DIRECTIONS, FITS, handoffFor, linkFor, OCCASIONS, PALETTES, piecesFrom, readHandoff } from "@/lib/style-link";
import { describeTaste, emptyTaste, ownedKeys, readTaste, recordTaste, setOwned } from "@/lib/style-taste";
import { emptyFit, fromUnit, readFit, toUnit } from "@/lib/fit-profile";
import { parseCommission } from "@/lib/commission";

const rack = stylingCatalogue();
const piece = (key: string) => rack.find(p => keyOf(p) === key)!;

test("every brief: under the ceiling, complete, wearable, distinct", () => {
  let composed = 0;
  for (const occasion of OCCASIONS) for (const direction of DIRECTIONS) for (const palette of PALETTES) for (const fit of FITS) for (const [minimum, budget] of [[3, 900], [4, 2200]] as const) {
    const brief: Brief = { ...DEFAULT_BRIEF, occasion, direction, palette, fit, minimum, budget };
    const edits = curate(rack, brief);
    composed += Number(edits.length > 0);
    assert.equal(new Set(edits.map(e => e.pieces.map(keyOf).sort().join("|"))).size, edits.length);
    for (const e of edits) {
      assert.ok(e.total <= budget); assert.equal(e.total, totalFor(e.pieces)); assert.equal(e.pieces.length, minimum); assert.ok(isComplete(e.pieces));
      const top = e.pieces.find(p => p.role === "top")!, layer = e.pieces.find(p => p.role === "layer");
      if (layer) assert.ok(canLayer(top, layer));
    }
  }
  assert.ok(composed > 340, `only ${composed} of 720 briefs could be answered`);
});
test("capsules use every piece, and stay under the ceiling", () => {
  for (const palette of PALETTES) for (const minimum of [5, 6, 7, 8]) {
    const brief: Brief = { ...DEFAULT_BRIEF, palette, minimum, budget: 5000, single: false, capsule: true };
    const [e] = curate(rack, brief);
    assert.ok(e, `${palette} ${minimum}`);
    assert.ok(e.total <= 5000); assert.ok(e.looks.length >= 2);
    for (const p of e.pieces) assert.ok(e.looks.some(l => l.includes(p)), `${keyOf(p)} is never worn`);
    for (const l of e.looks) assert.ok(isComplete(l));
  }
});
test("price never improves a reading or a recommendation", () => {
  const brief: Brief = { ...DEFAULT_BRIEF, minimum: 4, budget: 100000 };
  const names = (c: typeof rack) => curate(c, brief)[0].pieces.map(keyOf);
  assert.deepEqual(names(rack), names(rack.map(p => ({ ...p, price: 5000 - p.price }))));
  assert.equal(readLook(rack.slice(0, 4), brief).score, readLook(rack.slice(0, 4).map(p => ({ ...p, price: 9999 })), brief).score);
});
test("a raised ceiling is not a target", () => {
  const at = (budget: number) => curate(rack, { ...DEFAULT_BRIEF, budget })[0].total;
  assert.equal(at(3000), at(30000));
});
test("a stylist's rules hold", () => {
  const jacket = piece("tonal-leisure-jacket~Carbon"), trouser = piece("tonal-leisure-trouser~Carbon"), black = piece("column-trouser~Black"), knit = piece("open-weave-polo~Navy");
  assert.ok(isSet(jacket, trouser)); assert.ok(nearMatch(jacket, black)); assert.ok(!canLayer(knit, jacket));
  const roll = piece("fine-gauge-roll-neck~Graphite"), shoe = piece("saint-fold-sneaker~Espresso");
  const ctx = { occasion: "dinner", direction: "tailored" } as const;
  assert.ok(readLook([jacket, roll, trouser, shoe], ctx).score > readLook([jacket, roll, black, shoe], ctx).score);
  assert.match(notesFor([jacket, roll, black, shoe], ctx)[0].line, /almost match/);
});
test("owned pieces anchor a look and cost nothing against the ceiling", () => {
  const jacket = piece("forerunner-jacket~Camel"), key = keyOf(jacket);
  const brief: Brief = { ...DEFAULT_BRIEF, minimum: 4, budget: 1200 };
  assert.deepEqual(curate(rack, brief, [key]), []);
  const [e] = curate(rack, brief, [key], undefined, { owned: [key] });
  assert.ok(e.pieces.some(p => keyOf(p) === key)); assert.ok(e.total <= 1200); assert.equal(e.total, spendFor(e.pieces, [key]));
});
test("passed pieces stay away, and every swap keeps the look whole and under the ceiling", () => {
  const brief: Brief = { ...DEFAULT_BRIEF, minimum: 4, budget: 2200 };
  const [e] = curate(rack, brief);
  const gone = keyOf(e.pieces[1]);
  assert.ok(curate(rack, brief, [], undefined, { exclude: [gone] }).every(x => x.pieces.every(p => keyOf(p) !== gone)));
  for (const target of e.pieces) for (const o of alternativesFor(rack, e.pieces, target, brief)) {
    const next = editOf(e.pieces.map(p => (p === target ? o : p)), brief);
    assert.equal(o.role, target.role); assert.ok(next.total <= brief.budget); assert.ok(isComplete(next.pieces));
  }
});
test("the stated starting ceiling really is one", () => {
  for (const change of [{}, { minimum: 5 }, { capsule: true, single: false, minimum: 6 }] as Partial<Brief>[]) {
    const brief = { ...DEFAULT_BRIEF, ...change }, near = workableCeiling(rack, brief)!;
    assert.ok(curate(rack, { ...brief, budget: near }).length); assert.equal(curate(rack, { ...brief, budget: near - 5 }).length, 0);
  }
});
test("every study can be answered, and the house's answer passes it", () => {
  assert.equal(new Set(STUDIES.map(s => s.id)).size, STUDIES.length);
  for (const s of STUDIES) { const a = houseAnswer(s, rack); assert.ok(a, s.id); assert.equal(s.check(a), null); if (s.given) assert.ok(a.some(p => keyOf(p) === s.given)); }
});
test("a link carries the look but not the ceiling, and ignores what it doesn't know", () => {
  const brief: Brief = { ...DEFAULT_BRIEF, occasion: "dinner", budget: 4321 };
  const [e] = curate(rack, brief), q = linkFor(brief, e.pieces);
  assert.ok(!q.includes("4321") && !q.includes("budget"));
  assert.deepEqual(piecesFrom(new URLSearchParams(q), rack).pieces, e.pieces);
  assert.equal(briefFrom(new URLSearchParams(q)).occasion, "dinner");
  assert.deepEqual(piecesFrom(new URLSearchParams("pieces=nothing~Red,"), rack), { pieces: [], missing: 1 });
  assert.deepEqual(briefFrom(new URLSearchParams("budget=-4&occasion=heist&minimum=99")), DEFAULT_BRIEF);
});
test("the request survives the Client Services parser whole", () => {
  const brief: Brief = { ...DEFAULT_BRIEF, minimum: 16, budget: MAX_CEILING, single: false, capsule: true };
  const [e] = curate(rack, brief);
  const fit = { ...emptyFit(), shoulder: "structured" as const, ease: "close" as const, hem: "clean" as const, measures: { height: "185", inseam: "84" } };
  const h = readHandoff(JSON.stringify(handoffFor({ brief, pieces: e.pieces, total: "$1", ceiling: "$2", owned: [], adjustments: { [keyOf(e.pieces[0])]: ["Longer sleeve"] }, fit })))!;
  const parsed = parseCommission({ name: "A", email: "a@example.com", note: h.note, scope: h.scope, matchingPieces: h.pieces, fit: h.fit });
  assert.ok(parsed.ok);
  if (parsed.ok) { assert.equal(parsed.value.matchingPieces.length, 16); assert.equal(parsed.value.fit.height, "185"); assert.equal(parsed.value.fit.ease, "close"); assert.match(parsed.value.note, /longer sleeve/); }
  assert.equal(readHandoff("{"), null);
});
test("taste: ownership is separate from a vote, readable, and removable", () => {
  const p = piece("column-trouser~Forest"), b = DEFAULT_BRIEF;
  let t = setOwned(recordTaste(emptyTaste(), p, b, "keep"), p, b, true);
  assert.deepEqual(ownedKeys(t), [keyOf(p)]); assert.equal(t.events.length, 2); assert.deepEqual(readTaste(JSON.stringify(t)), t);
  assert.ok(describeTaste(t).drawn.includes("earth and stone"));
  t = setOwned(t, p, { occasion: "work", direction: "sport" }, false);
  assert.deepEqual(ownedKeys(t), []); assert.equal(t.events.length, 1);
});
test("measurements: inches in, centimetres kept, nonsense refused", () => {
  assert.equal(fromUnit("73", "in", "height"), "185.4"); assert.equal(toUnit("185.4", "in"), "73");
  assert.equal(fromUnit("7", "in", "height"), null); assert.equal(fromUnit("abc", "cm", "waist"), null);
  assert.equal(readFit('{"version":1,"measures":{"height":"9999"}}')!.measures.height, undefined);
});

test("a full wardrobe: many layers and shoes, every piece worn, every occasion dressed, under the ceiling", () => {
  for (const direction of DIRECTIONS) for (const palette of PALETTES) for (const minimum of [10, 12, 14, 16]) {
    const brief: Brief = { ...DEFAULT_BRIEF, direction, palette, minimum, budget: MAX_CEILING, single: false, capsule: true };
    const [e] = curate(rack, brief), label = `${direction} ${palette} ${minimum}`;
    assert.ok(e, label);
    assert.equal(e.pieces.length, minimum); assert.ok(e.total <= MAX_CEILING);
    const of = (role: string) => e.pieces.filter(p => p.role === role);
    assert.ok(of("layer").length >= 2 && new Set(of("layer").map(p => p.id)).size >= 2, label);
    assert.ok(of("shoe").length >= 2 && new Set(of("shoe").map(p => p.id)).size >= 2, label);
    for (const p of e.pieces) assert.ok(e.looks.some(l => l.includes(p)), `${label}: ${keyOf(p)} is never worn`);
    for (const l of e.looks) { const top = l.find(p => p.role === "top")!, layer = l.find(p => p.role === "layer"); assert.ok(isComplete(l)); if (layer) assert.ok(canLayer(top, layer)); }
    const week = weekFrom(e.looks, direction);
    for (const occasion of OCCASIONS) { assert.ok(occasionScore(e.looks[week[occasion]], { occasion }) >= 0.55, `${label}: ${occasion}`); }
    assert.equal(new Set(Object.values(week)).size, 5, `${label}: a different look each day`);
    const inWeek = (role: string) => new Set(Object.values(week).flatMap(i => e.looks[i].filter(p => p.role === role).map(keyOf))).size;
    assert.ok(inWeek("layer") >= 2 && inWeek("shoe") >= 2, `${label}: the week uses its layers and shoes`);
    for (const p of [...of("layer"), ...of("shoe")]) assert.ok(lookFor(e.looks, p.role === "layer" ? { layer: keyOf(p) } : { shoe: keyOf(p) }, direction) >= 0);
  }
});
test("a wardrobe does not spend up to its ceiling, and its link reopens whole", () => {
  const at = (budget: number) => curate(rack, { ...DEFAULT_BRIEF, minimum: 14, budget, single: false, capsule: true });
  const [e] = at(MAX_CEILING);
  assert.equal(e.total, at(12000)[0].total); assert.ok(at(6500).every(x => x.total <= 6500));
  const q = new URLSearchParams(linkFor({ ...DEFAULT_BRIEF, minimum: 14, single: false, capsule: true }, e.pieces));
  assert.equal(piecesFrom(q, rack).pieces.length, 14); assert.equal(briefFrom(q).minimum, 14);
});
