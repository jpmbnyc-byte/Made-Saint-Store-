"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCloset } from "@/components/line/store";
import { saveMixedLook } from "@/lib/closet";
import { alternativesFor, curate, dressedFor, editOf, isWardrobe, keyOf, lookFor, MAX_CEILING, MAX_PIECES, WARDROBE_FROM, weekFrom, spendFor, workableCeiling, type Brief, type Candidate, type Edit } from "@/lib/style-edit";
import { cutLooks } from "@/lib/style-cut";
import { notesFor } from "@/lib/style-reading";
import { describeTaste, ownedKeys, recordTaste, rememberEdit, setOwned, tasteVote, undoTaste } from "@/lib/style-taste";
import { ADJUSTMENTS, briefFrom, DEFAULT_BRIEF, EDIT_HANDOFF, handoffFor, linkFor, OCCASIONS, piecesFrom } from "@/lib/style-link";
import { hasFit } from "@/lib/fit-profile";
import { formatCollectionPrice as money } from "@/lib/launch-assortment";
import { COUNT_WORD, DIRECTION_CHOICES, FIT_CHOICES, OCCASION_CHOICES, PALETTE_CHOICES, saidOf } from "./choices";
import { Board, focus, Looks, PieceImage, primary, quiet, secondary, Sheet } from "./parts";
import { shareLink, useFit, useTaste } from "./memory";
import { LockerRoom } from "./locker";
import styles from "./edit.module.css";

type Panel = "occasion" | "palette" | "direction" | "fit" | "budget" | "format" | "memory" | null;
const NONE: Candidate[][] = [];
const NO_PIECES: Candidate[] = [];
const ROLE_WORD = { layer: "layers", top: "tops", bottom: "trousers", shoe: "shoes", accessory: "finishing pieces" } as const;

export function Salon({ catalogue }: { catalogue: Candidate[] }) {
  const router = useRouter();
  const closet = useCloset();
  const memory = useTaste();
  const { fit } = useFit();
  const { taste } = memory;
  const [lockerOpen, setLockerOpen] = useState(false);
  const [brief, setBrief] = useState<Brief>(DEFAULT_BRIEF);
  const [started, setStarted] = useState(false);
  const [results, setResults] = useState<Edit[]>([]);
  const [at, setAt] = useState(0);
  const [lookAt, setLookAt] = useState(0);
  const [wearing, setWearing] = useState<Brief["occasion"] | null>(null);
  const [busy, setBusy] = useState(false);
  const [ceilingSet, setCeilingSet] = useState(false);
  const [kept, setKept] = useState<string[]>([]);
  const [passed, setPassed] = useState<string[]>([]);
  const [adjust, setAdjust] = useState<Record<string, string[]>>({});
  const [panel, setPanel] = useState<Panel>(null);
  const [focusKey, setFocusKey] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [voted, setVoted] = useState(false);
  const [shared, setShared] = useState(false);
  const [turned, setTurned] = useState(false);
  const [everyLook, setEveryLook] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  const owned = useMemo(() => ownedKeys(taste), [taste]);
  const edit = results[at];
  // Counted here, so a piece marked as owned is never charged, however the look was opened.
  const total = edit ? spendFor(edit.pieces, owned) : 0;
  const over = total > brief.budget;
  const wardrobe = isWardrobe(brief);
  // A capsule opens on its strongest looks. A wardrobe has its own way through, by occasion, layer and shoe.
  const cut = useMemo(() => (edit && brief.capsule && !wardrobe ? cutLooks(edit.looks, brief) : null), [edit, brief, wardrobe]);
  const looks = useMemo(() => (cut ? (everyLook ? cut.looks : cut.looks.slice(0, cut.lead)) : edit?.looks ?? NONE), [cut, everyLook, edit]);
  const look = looks[lookAt] ?? looks[0] ?? edit?.pieces ?? NO_PIECES;
  const considered = edit?.pieces.find(p => keyOf(p) === focusKey) ?? null;
  const wornFor = wardrobe ? wearing ?? (look.length ? dressedFor(look) : brief.occasion) : brief.occasion;
  const notes = useMemo(() => (look.length ? notesFor(look, { ...brief, occasion: wornFor }) : []), [look, brief, wornFor]);

  /** Compose from a brief. Kept pieces stay; passed pieces stay away. */
  function compose(next: Brief, keep = kept, away = passed) {
    const found = curate(catalogue, next, keep, taste, { owned, exclude: away });
    setBrief(next); setResults(found); setAt(0); setLookAt(0); setEveryLook(false); setWearing(null); setMessage(""); setShared(false);
  }
  function begin(occasion: Brief["occasion"]) {
    compose({ ...brief, occasion }, [], []);
    setKept([]); setPassed([]); setStarted(true);
    window.scrollTo({ top: 0 });
  }
  function refine(change: Partial<Brief>) {
    const next = { ...brief, ...change };
    if (change.budget) setCeilingSet(true);
    next.single = !next.capsule;
    next.minimum = next.capsule ? Math.max(5, next.minimum) : Math.min(5, next.minimum);
    setPanel(null);
    if (!isWardrobe(next)) { compose(next); return; }
    // A wardrobe takes a moment on a phone. Say so first, then compose.
    setBusy(true);
    window.setTimeout(() => { compose(next); setBusy(false); }, 60);
  }

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const from = briefFrom(q);
    const { pieces, missing } = piecesFrom(q, catalogue);
    if (pieces.length) {
      const minimum = Math.max(from.capsule ? 5 : 3, Math.min(from.capsule ? MAX_PIECES : 5, pieces.length));
      const next = { ...from, minimum, budget: Math.max(from.capsule && pieces.length >= WARDROBE_FROM ? MAX_CEILING : from.budget, Math.ceil(pieces.reduce((n, p) => n + p.price, 0))) };
      setBrief(next); setResults([editOf(pieces, next)]); setStarted(true); setShared(true);
      if (missing) setMessage("One piece in this look is no longer offered, so it has been left out.");
    } else if (q.get("brief") === "1" || (OCCASIONS as readonly string[]).includes(q.get("occasion") ?? "")) {
      setBrief(from); setResults(curate(catalogue, from)); setStarted(true);
    }
    // The link is read once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** On a phone, bring the outfit back under the header if it has been scrolled away, so the change is seen. */
  function showOutfit() {
    const el = stage.current, head = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
    if (!el || window.innerWidth >= 1024) return;
    const off = el.getBoundingClientRect().top - Math.max(0, head);
    if (off < -24) window.scrollBy({ top: off, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  function another(step: 1 | -1 = 1) {
    if (!edit) return;
    setMessage(""); setTurned(true);
    if (brief.capsule && looks.length > 1 && step) { setLookAt(i => (i + step + looks.length) % looks.length); setWearing(null); return; }
    turn(step);
  }
  function turn(step: 1 | -1) {
    let list = results;
    if (list.length < 2) {
      list = [edit, ...curate(catalogue, brief, kept, taste, { owned, exclude: passed }).filter(e => signature(e) !== signature(edit))];
      setResults(list);
    }
    if (list.length < 2) { setMessage(kept.length ? "Nothing else holds with the pieces you kept. Release one to see more." : "This is the only composition that meets your brief."); return; }
    setAt((at + step + list.length) % list.length); setLookAt(0); setShared(false);
  }
  /** Replace one piece and leave the rest of the composition alone. */
  function swap(from: Candidate, to: Candidate) {
    const next = editOf(edit.pieces.map(p => (keyOf(p) === keyOf(from) ? to : p)), brief, owned);
    setResults([next, ...results.filter((_, i) => i !== at)]); setAt(0); setLookAt(0); setShared(false);
    setKept(k => k.filter(x => x !== keyOf(from)));
    setFocusKey(null); setMessage(`${to.name} in ${to.colorLabel ?? to.color}.`);
  }
  function keep(p: Candidate) {
    const key = keyOf(p), was = kept.includes(key);
    setKept(was ? kept.filter(k => k !== key) : [...kept, key]);
    memory.update(was ? undoTaste(taste, p, brief, "keep") : recordTaste(taste, p, brief, "keep"));
    setVoted(true); setFocusKey(null);
    setMessage(was ? `${p.name} released.` : `${p.name} stays. Another composition will be built around it.`);
  }
  function pass(p: Candidate) {
    const learned = recordTaste(taste, p, brief, "pass"), away = [...passed, keyOf(p)];
    const [best] = alternativesFor(catalogue, edit.pieces, p, brief, learned, { owned, exclude: away });
    setPassed(away); setKept(k => k.filter(x => x !== keyOf(p))); memory.update(learned); setVoted(true); setFocusKey(null);
    if (best) {
      setResults([editOf(edit.pieces.map(x => (keyOf(x) === keyOf(p) ? best : x)), brief, owned)]); setAt(0); setLookAt(0); setShared(false);
      setMessage(`Noted. ${best.name} in ${best.colorLabel ?? best.color} instead.`);
    } else {
      const found = curate(catalogue, brief, kept.filter(k => k !== keyOf(p)), learned, { owned, exclude: away });
      setResults(found); setAt(0); setLookAt(0); setMessage(found.length ? "Noted. The look has been recomposed without it." : "");
    }
  }
  function own(p: Candidate) {
    const has = owned.includes(keyOf(p)), next = setOwned(taste, p, brief, !has), keys = ownedKeys(next);
    memory.update(next); setVoted(true); setFocusKey(null);
    setResults(results.map(e => ({ ...e, total: editOf(e.pieces, brief, keys).total })).filter((e, i) => i === at || e.total <= brief.budget));
    setAt(0);
    setMessage(has ? `${p.name} counts toward the total again.` : `${p.name} is yours already. It no longer counts toward your ceiling.`);
  }
  function save() {
    const slug = "style-edit-" + edit.pieces.map(keyOf).sort().join("|");
    closet.commit(saveMixedLook(closet.data, { slug, title: wardrobe ? "The Edit: full wardrobe" : `The Edit: ${brief.capsule ? "capsule for " : ""}${brief.occasion}`, pieces: edit.pieces.map(p => ({ ref: p.id, kind: "house" as const, color: p.color })) }, new Date().toISOString()));
    memory.update(rememberEdit(taste, edit.pieces, brief)); setVoted(true);
    setMessage("Saved to My Closet.");
  }
  function request() {
    const handoff = handoffFor({ brief, pieces: edit.pieces, total: money(total), ceiling: money(brief.budget), owned, adjustments: adjust, fit: hasFit(fit) ? fit : null });
    try { sessionStorage.setItem(EDIT_HANDOFF, JSON.stringify(handoff)); router.push("/wardrobe?fitting=edit#introduction"); }
    catch { router.push("/wardrobe?" + new URLSearchParams({ scope: handoff.scope, note: `${handoff.pieces.join("; ")}. ${handoff.note}`.slice(0, 600) }) + "#introduction"); }
  }

  if (!started) return <Threshold onBegin={begin} />;

  const word = (id: Exclude<Panel, null | "memory">, text: string, after = "") => (
    // Safari may break a line between a button and its comma, so the two are held together.
    <span className="whitespace-nowrap"><button type="button" onClick={() => setPanel(id)} aria-haspopup="dialog" className={`inline border-b border-[#B03236]/60 text-left leading-[1.25] transition-colors hover:text-[#B03236] ${focus}`}>{text}</button>{after}</span>
  );
  const actions = edit && (
    <div className="flex items-center gap-2 lg:mt-6">
      <div className="mr-auto min-w-0">
        <p className="font-serif text-[26px] leading-none tabular-nums">{money(total)}</p>
        <p className="mt-1 text-[11.5px] text-[#1c1a17]/70">{over ? "Above your ceiling" : `${money(Math.max(0, brief.budget - total))} unspent`}</p>
      </div>
      <button type="button" className={`${secondary} !px-4`} onClick={() => turn(1)}>Another</button>
      <button type="button" className={`${primary} !px-5`} onClick={request}>Request</button>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1520px] pb-28 text-[#1c1a17] lg:px-10 lg:pb-16">
      <div className="px-5 pt-5 pb-4 lg:px-0 lg:pt-9 lg:pb-7">
        <h1 className="sr-only">The Edit</h1>
        <p className="max-w-[28ch] font-serif text-[25px] leading-[1.42] sm:max-w-none lg:text-[40px]">
          {word("format", wardrobe ? `A full wardrobe of ${COUNT_WORD[brief.minimum]}` : brief.capsule ? `A capsule of ${COUNT_WORD[brief.minimum]}` : `A look of ${COUNT_WORD[brief.minimum]}`, wardrobe ? "," : "")}{wardrobe ? "" : <> for {word("occasion", saidOf(OCCASION_CHOICES, brief.occasion), ",")}</>} in {word("palette", saidOf(PALETTE_CHOICES, brief.palette), ",")} {word("direction", saidOf(DIRECTION_CHOICES, brief.direction), ",")} cut {word("fit", saidOf(FIT_CHOICES, brief.fit), ",")} under {word("budget", money(brief.budget), ".")}
        </p>
      </div>

      {busy && <p role="status" className="fixed inset-x-0 top-1/2 z-40 text-center font-serif text-[28px] text-[#1c1a17]">Composing your wardrobe</p>}
      {edit ? (
        <div ref={stage} aria-busy={busy} className={`transition-opacity duration-300 ${busy ? "pointer-events-none opacity-40" : ""} lg:grid lg:grid-cols-[minmax(0,1.55fr)_minmax(340px,1fr)] lg:gap-12`}>
          <div>
            <Board key={look.map(keyOf).join("|")} pieces={look} kept={kept} onPiece={p => setFocusKey(keyOf(p))} onSwipe={another} count={brief.capsule && looks.length > 1 ? `${lookAt + 1} / ${looks.length}` : results.length > 1 ? `${at + 1} / ${results.length}` : undefined} compact={brief.capsule && looks.length > 1} hint={!turned && (brief.capsule ? looks : results).length > 1} label={brief.capsule ? `Look ${lookAt + 1} of ${looks.length}` : "Your composition"} />
            {brief.capsule && !wardrobe && looks.length > 1 && <Looks looks={looks} at={lookAt} total={edit.looks.length} all={everyLook && edit.looks.length > (cut?.lead ?? 0)} onLook={i => { setLookAt(i); setMessage(""); setTurned(true); showOutfit(); }} onStep={another} onLocker={() => setLockerOpen(true)}
              onAll={() => { if (everyLook) setLookAt(i => (i < (cut?.lead ?? 1) ? i : 0)); else setLookAt(cut?.lead ?? 0); setEveryLook(!everyLook); setMessage(""); setTurned(true); }} />}
            {wardrobe && looks.length > 1 && <Combine edit={edit} look={look} direction={brief.direction} occasion={wornFor} at={lookAt}
              onLook={(i, occasion) => { setLookAt(i); setWearing(occasion ?? null); showOutfit(); }} onStep={s => { another(s); showOutfit(); }} />}
            <div className={`px-5 pt-4 lg:block lg:px-0 ${cut && looks.length > 1 ? "hidden" : ""}`}><button type="button" onClick={() => setLockerOpen(true)} aria-haspopup="dialog" className={`${secondary} w-full lg:w-auto`}>Open the Fit Locker</button></div>
          </div>

          <div className={`px-5 lg:px-0 lg:pt-0 ${brief.capsule ? "pt-4" : "pt-6"}`}>
            <p role="status" aria-live="polite" className={message || closet.warning ? "mb-4 border-l-2 border-[#B03236] pl-3 text-[14px]" : "sr-only"}>{closet.warning || message}</p>
            {over && <p className="mb-4 text-[14px]">This look costs more than your ceiling. <button type="button" className={quiet} onClick={() => compose(brief)}>Recompose within {money(brief.budget)}</button></p>}
            {shared && <p className="mb-4 text-[14px] text-[#1c1a17]/75">A composition, opened from a link. Change anything and it becomes yours.</p>}
            <section aria-label="The stylist’s note">
              <p className="font-serif text-[23px] leading-[1.25] lg:text-[28px]">{notes[0]?.line}</p>
              <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-[#1c1a17]/80">{notes.slice(1).map(n => n.line).join(" ")}</p>
            </section>
            <div className="hidden lg:block">{actions}</div>
            {voted && memory.consent === "unasked" && (
              <section aria-label="Remember my taste" className="mt-6 bg-[#e9e1d5] p-5">
                <p className="font-serif text-[21px] leading-tight">Shall the house remember how you dress?</p>
                <p className="mt-2 text-[14px] leading-relaxed text-[#1c1a17]/80">What you keep, pass on, save and own. It stays on this device, never includes prices, and you can clear it whenever you like.</p>
                <div className="mt-3 flex gap-2"><button type="button" className={`${secondary} !min-h-11`} onClick={() => memory.answer(true)}>Remember</button><button type="button" className={`${quiet} px-3`} onClick={() => memory.answer(false)}>Only for today</button></div>
              </section>
            )}
            <ul className="mt-7 border-t border-[#1c1a17]/15" aria-label={brief.capsule ? wardrobe ? "Every piece in the wardrobe" : "Every piece in the capsule" : "Pieces in this look"}>
              {edit.pieces.map(p => {
                const key = keyOf(p), has = owned.includes(key);
                return (
                  <li key={key} className="border-b border-[#1c1a17]/15">
                    <button type="button" onClick={() => setFocusKey(key)} aria-haspopup="dialog" className={`flex min-h-[68px] w-full items-center gap-4 py-2 text-left transition-colors hover:text-[#B03236] ${focus}`}>
                      {brief.capsule && <span className="relative size-14 shrink-0 overflow-hidden bg-[#e9e1d5]"><PieceImage piece={p} sizes="80px" alt="" /></span>}
                      <span className="min-w-0 flex-1"><span className="block font-serif text-[19px] leading-tight">{p.name}</span><span className="mt-0.5 block text-[13px] text-[#1c1a17]/70">{p.colorLabel ?? p.color}{p.unconfirmed && !owned.includes(key) ? " · by enquiry" : ""}{kept.includes(key) ? " · Kept" : ""}{adjust[key]?.length ? ` · ${adjust[key].join(", ")}` : ""}</span></span>
                      <span className="text-[14px] tabular-nums">{has ? "Yours" : money(p.price)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex flex-wrap items-center gap-x-6">
              <button type="button" className={quiet} onClick={save}>Save to My Closet</button>
              <button type="button" className={quiet} onClick={async () => setMessage(await shareLink("The Edit, MADE SAiNT", "/look/edit?" + linkFor(brief, edit.pieces)))}>Share</button>
              <Link className={quiet} href="/look/fit">{hasFit(fit) ? "My fit" : "Add my fit"}</Link>
              <button type="button" className={quiet} onClick={() => setPanel("memory")}>What the house knows</button>
            </div>
            <p className="mt-4 max-w-[60ch] text-[13px] leading-relaxed text-[#1c1a17]/70">
              {look.some(p => p.presentation === "styled") ? "Some pieces are photographed worn; only the named piece is included. " : ""}Prices exclude tax and delivery. Client Services confirms fit, final price and dates before you pay.
            </p>
          </div>
          <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#1c1a17]/15 bg-[#f8f4ec] px-5 pt-3 pb-[max(.8rem,env(safe-area-inset-bottom))] lg:hidden">{actions}</div>
        </div>
      ) : <Nothing catalogue={catalogue} brief={brief} kept={kept} owned={owned} exclude={passed} onRefine={refine} onRelease={() => { setKept([]); setPassed([]); compose(brief, [], []); }} />}

      <ChoiceSheet ceilingSet={ceilingSet} panel={panel} brief={brief} catalogue={catalogue} kept={kept} owned={owned} onClose={() => setPanel(null)} onRefine={refine} />
      <Sheet open={panel === "memory"} title="What the house knows" onClose={() => setPanel(null)}>
        <Memory memory={memory} hasFit={hasFit(fit)} owned={owned.map(k => catalogue.find(p => keyOf(p) === k)).filter((p): p is Candidate => Boolean(p))} />
      </Sheet>
      {edit && <LockerRoom open={lockerOpen} look={look} owned={owned} plate={OCCASION_CHOICES.find(o => o.value === wornFor)?.label ?? "The Edit"} said={message} onPiece={setFocusKey}
        all={brief.capsule && edit.pieces.length > look.length ? edit.pieces : undefined}
        combine={wardrobe && looks.length > 1 ? <Combine edit={edit} look={look} direction={brief.direction} occasion={wornFor} at={lookAt} onLook={(i, occasion) => { setLookAt(i); setWearing(occasion ?? null); }} onStep={another} /> : undefined}
        position={brief.capsule && looks.length > 1 ? `Look ${lookAt + 1} of ${looks.length}` : results.length > 1 ? `Look ${at + 1} of ${results.length}` : "Your look"}
        next={brief.capsule && looks.length > 1 ? looks[(lookAt + 1) % looks.length] : results[(at + 1) % results.length]?.pieces} onRequest={request} onTurn={another} onClose={() => setLockerOpen(false)} />}
      {edit && <PieceSheet piece={considered} edit={edit} brief={brief} catalogue={catalogue} kept={kept} owned={owned} passed={passed} liked={considered ? tasteVote(taste, considered, brief) : undefined} adjust={adjust}
        onClose={() => setFocusKey(null)} onKeep={keep} onPass={pass} onOwn={own} onSwap={swap} onAdjust={(k, list) => setAdjust({ ...adjust, [k]: list })} />}
    </div>
  );
}
const signature = (e: Edit) => e.pieces.map(keyOf).sort().join("|");

/** The first and only question. One touch and there is a look on the table. */
function Threshold({ onBegin }: { onBegin: (o: Brief["occasion"]) => void }) {
  return (
    <div className="mx-auto max-w-[1520px] pb-10 text-[#1c1a17] lg:px-10 lg:pb-16">
      <div className="px-5 pt-6 pb-5 lg:flex lg:items-end lg:justify-between lg:px-0 lg:pt-12 lg:pb-8">
        <h1 className="font-serif text-[46px] leading-[.98] tracking-[-.02em] lg:text-[84px]">Where are<br className="lg:hidden" /> you going?</h1>
        <p className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-[#1c1a17]/80 lg:mb-2 lg:text-[16px]">Choose one. The house will dress you for it, and you can change its mind.</p>
      </div>
      <ul className="grid grid-cols-2 gap-[2px] lg:grid-cols-5">
        {OCCASION_CHOICES.map((o, i) => (
          <li key={o.value} className={i === 0 ? "col-span-2 lg:col-span-1" : ""}>
            <button type="button" onClick={() => onBegin(o.value)} className={`group relative block w-full overflow-hidden bg-[#2a2622] text-left ${i === 0 ? "aspect-[16/10] lg:aspect-[9/16]" : "aspect-[9/10] lg:aspect-[9/16]"} lg:max-h-[68vh] ${focus} focus-visible:z-10`}>
              <Image src={o.image} alt="" fill priority={i < 3} sizes={i === 0 ? "(min-width: 1024px) 60vw, 130vw" : "(min-width: 1024px) 24vw, 50vw"} style={{ objectPosition: o.position }} className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.025] motion-reduce:transition-none" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/65 to-transparent" />
              <span className="absolute bottom-4 left-4 font-serif text-[25px] leading-none text-white lg:bottom-6 lg:left-6 lg:text-[32px]">{o.label}</span>
            </button>
          </li>
        ))}
      </ul>
      <nav aria-label="Other ways to begin" className="flex flex-wrap gap-x-7 px-5 pt-5 lg:px-0 lg:pt-7">
        <Link href="/look/fit" className={quiet}>Begin with my fit</Link>
        <Link href="/look" className={quiet}>Build it piece by piece</Link>
      </nav>
    </div>
  );
}

function Nothing({ catalogue, brief, kept, owned, exclude, onRefine, onRelease }: { catalogue: Candidate[]; brief: Brief; kept: string[]; owned: string[]; exclude: string[]; onRefine: (b: Partial<Brief>) => void; onRelease: () => void }) {
  const { open, fewer, near } = useMemo(() => ({
    open: brief.palette !== "open" && curate(catalogue, { ...brief, palette: "open" }, kept, undefined, { owned, exclude }).length > 0,
    fewer: brief.minimum > (brief.capsule ? 5 : 3) && curate(catalogue, { ...brief, minimum: brief.capsule ? 5 : 3 }, kept, undefined, { owned, exclude }).length > 0,
    near: workableCeiling(catalogue, brief, kept, { owned, exclude }),
  }), [catalogue, brief, kept, owned, exclude]);
  return (
    <section role="status" className="mx-5 border-y border-[#1c1a17]/15 py-10 lg:mx-0 lg:py-16">
      <h2 className="font-serif text-[32px] leading-tight lg:text-[48px]">Nothing complete, yet.</h2>
      <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-[#1c1a17]/80">
        The house won’t go past {money(brief.budget)} or pad a look to make it work.{near && near > brief.budget ? ` This brief becomes possible at ${money(near)}.` : ""}
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {(kept.length > 0 || exclude.length > 0) && <button type="button" className={secondary} onClick={onRelease}>Start the look again</button>}
        {open && <button type="button" className={secondary} onClick={() => onRefine({ palette: "open" })}>Open the palette</button>}
        {fewer && <button type="button" className={secondary} onClick={() => onRefine({ minimum: brief.capsule ? 5 : 3 })}>Use fewer pieces</button>}
        {near && near > brief.budget && <button type="button" className={secondary} onClick={() => onRefine({ budget: near })}>Move the ceiling to {money(near)}</button>}
      </div>
    </section>
  );
}

function Photos<T extends string>({ options, value, onPick, tall }: { options: { value: T; label: string; image: string; position?: string }[]; value: T; onPick: (v: T) => void; tall?: boolean }) {
  return (
    <ul className={`grid gap-[2px] ${options.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
      {options.map((o, i) => (
        <li key={o.value} className={options.length === 5 && i === 0 ? "col-span-2" : ""}>
          <button type="button" aria-pressed={o.value === value} onClick={() => onPick(o.value)} className={`relative block w-full overflow-hidden bg-[#e9e1d5] text-left ${tall ? "aspect-[3/5]" : options.length === 5 && i === 0 ? "aspect-[2/1]" : "aspect-[1/1]"} ${focus} focus-visible:z-10`}>
            <Image src={o.image} alt="" fill sizes="(min-width: 1024px) 300px, 60vw" style={{ objectPosition: o.position }} className="object-cover" />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
            <span className="absolute bottom-3 left-3 font-serif text-[20px] leading-none text-white">{o.label}</span>
            {o.value === value && <span className="absolute top-0 left-0 bg-[#B03236] px-2.5 py-1 text-[11.5px] text-white">Chosen</span>}
          </button>
        </li>
      ))}
    </ul>
  );
}

function ChoiceSheet({ panel, brief, catalogue, kept, owned, ceilingSet, onClose, onRefine }: { ceilingSet: boolean; panel: Panel; brief: Brief; catalogue: Candidate[]; kept: string[]; owned: string[]; onClose: () => void; onRefine: (b: Partial<Brief>) => void }) {
  const [budget, setBudget] = useState(brief.budget);
  const [format, setFormat] = useState({ capsule: brief.capsule, minimum: brief.minimum });
  const full = isWardrobe(format);
  // Until a client names a ceiling, the house suggests one that suits the size of the request. It is always shown before composing.
  const suggest = (wide: boolean) => (ceilingSet ? brief.budget : wide ? MAX_CEILING : DEFAULT_BRIEF.budget);
  useEffect(() => { setBudget(brief.budget); setFormat({ capsule: brief.capsule, minimum: brief.minimum }); }, [panel, brief]);
  const [near, setNear] = useState<number | null>(null);
  useEffect(() => {
    setNear(null);
    if (panel !== "budget") return;
    // Worked out after the sheet has risen, so it never waits on the answer.
    const timer = window.setTimeout(() => setNear(workableCeiling(catalogue, brief, kept, { owned })), 420);
    return () => window.clearTimeout(timer);
  }, [panel, catalogue, brief, kept, owned]);
  const counts = full ? [10, 12, 14, 16] : format.capsule ? [5, 6, 7, 8] : [3, 4, 5];
  return <>
    <Sheet open={panel === "occasion"} title="Where are you going?" onClose={onClose}><Photos options={OCCASION_CHOICES} value={brief.occasion} onPick={occasion => onRefine({ occasion })} /></Sheet>
    <Sheet open={panel === "direction"} title="How do you want to feel?" onClose={onClose}><Photos options={DIRECTION_CHOICES} value={brief.direction} onPick={direction => onRefine({ direction })} /></Sheet>
    <Sheet open={panel === "fit"} title="How should it fall?" onClose={onClose}><Photos tall options={FIT_CHOICES} value={brief.fit} onPick={fit => onRefine({ fit })} /></Sheet>
    <Sheet open={panel === "palette"} title="Choose a cloth" onClose={onClose}>
      <ul className="grid gap-[2px]">
        {PALETTE_CHOICES.map(o => (
          <li key={o.value}>
            <button type="button" aria-pressed={o.value === brief.palette} onClick={() => onRefine({ palette: o.value })} className={`group relative block h-[86px] w-full overflow-hidden text-left lg:h-[104px] ${focus} focus-visible:z-10`}>
              <Image src={o.image} alt="" fill sizes="480px" className="object-cover transition-transform duration-1000 group-hover:scale-[1.04] motion-reduce:transition-none" />
              <span className="absolute bottom-0 left-0 bg-[#f8f4ec] px-3 py-1.5 font-serif text-[18px] leading-none">{o.label}{o.value === brief.palette && <span className="text-[#B03236]"> · chosen</span>}</span>
            </button>
          </li>
        ))}
      </ul>
    </Sheet>
    <Sheet open={panel === "budget"} title="Your ceiling" onClose={onClose} footer={<button type="button" disabled={!(budget > 0 && budget <= MAX_CEILING)} className={`${primary} w-full`} onClick={() => onRefine({ budget })}>Compose within {money(budget || 0)}</button>}>
      <p className="text-[15px] text-[#1c1a17]/80">A limit, never a target. The house does not try to reach it.</p>
      <div className="mt-6 flex items-baseline justify-center font-serif text-[64px] leading-none"><span className="text-[36px]">$</span>
        <input type="text" inputMode="numeric" aria-label="Ceiling in US dollars" value={budget ? budget.toLocaleString("en-US") : ""} onChange={e => setBudget(Math.min(MAX_CEILING, Number(e.target.value.replace(/\D/g, ""))))} style={{ width: `${Math.max(3, budget.toLocaleString("en-US").length) * 0.52}em` }} className={`bg-transparent text-center tabular-nums ${focus}`} /></div>
      <input type="range" min={600} max={MAX_CEILING} step={50} value={Math.min(MAX_CEILING, Math.max(600, budget))} onChange={e => setBudget(Number(e.target.value))} aria-label="Ceiling" aria-valuetext={money(budget)} className={`${styles.range} mt-6 ${focus}`} />
      <p aria-live="polite" className="mt-3 min-h-6 text-center text-[14px] text-[#1c1a17]/80">{near ? `This brief begins at ${money(near)}.` : ""}</p>
    </Sheet>
    <Sheet open={panel === "format"} title="How much to compose" onClose={onClose} footer={<button type="button" disabled={full && !(budget > 0)} className={`${primary} w-full`} onClick={() => onRefine({ ...format, ...(budget !== brief.budget ? { budget } : {}) })}>{full ? `Compose within ${money(budget)}` : `Compose ${format.capsule ? "a capsule" : "a look"} of ${COUNT_WORD[format.minimum]}`}</button>}>
      <div className="grid grid-cols-3 gap-[2px]">
        {([["look", "A look", "One outfit, complete.", "/editorial/tonal/launch/made-saint-single-breasted-leisure-jacket-patch-pockets-olive-worn-set.webp"], ["capsule", "A capsule", "A small season.", "/looks/set12/made-saint-high-waisted-column-trouser-forest-worn.webp"], ["wardrobe", "Full wardrobe", "Layers and shoes for every occasion.", "/wardrobe/hero-private.webp"]] as const).map(([kind, label, line, image]) => {
          const on = kind === (full ? "wardrobe" : format.capsule ? "capsule" : "look");
          return <button key={kind} type="button" aria-pressed={on} onClick={() => { setFormat({ capsule: kind !== "look", minimum: on ? format.minimum : kind === "wardrobe" ? 14 : kind === "capsule" ? 6 : 3 }); setBudget(suggest(kind === "wardrobe")); }} className={`flex flex-col items-stretch justify-start text-left ${focus}`}>
            <span className={`relative block aspect-[3/4] overflow-hidden ${on ? "" : "opacity-55"} transition-opacity`}><Image src={image} alt="" fill sizes="240px" className="object-cover object-top" /></span>
            <span className={`mt-2 block border-t-2 pt-2 pr-1 font-serif text-[19px] leading-none ${on ? "border-[#B03236]" : "border-transparent"}`}>{label}</span><span className="mt-1 block pr-2 text-[13px] leading-snug text-[#1c1a17]/75">{line}</span>
          </button>; })}
      </div>
      <fieldset className="mt-5"><legend className="text-[14px] text-[#1c1a17]/80">At least how many pieces?</legend>
        <div className="mt-2 flex gap-2">{counts.map(n => <button key={n} type="button" aria-pressed={format.minimum === n} onClick={() => setFormat({ ...format, minimum: n })} className={`h-14 flex-1 border font-serif text-[24px] ${format.minimum === n ? "border-[#1c1a17] bg-[#1c1a17] text-white" : "border-[#1c1a17]/30"} ${focus}`}>{n}</button>)}</div>
      </fieldset>
      {full && <div className="mt-5">
        <label htmlFor="wardrobe-ceiling" className="flex items-baseline justify-between text-[14px] text-[#1c1a17]/80">Your ceiling<span className="font-serif text-[26px] leading-none text-[#1c1a17] tabular-nums">{money(budget)}</span></label>
        <input id="wardrobe-ceiling" type="range" min={600} max={MAX_CEILING} step={100} value={Math.max(600, budget)} onChange={e => setBudget(Number(e.target.value))} aria-valuetext={money(budget)} className={`${styles.range} ${focus}`} />
        <p className="text-[13px] text-[#1c1a17]/75">A limit, never a target. Most wardrobes come in well under it.</p>
      </div>}
    </Sheet>
  </>;
}

/** Change the day, the layer or the shoe, and the rest of the look recomposes around it. */
function Combine({ edit, look, direction, occasion, at, onLook, onStep }: { edit: Edit; look: Candidate[]; direction: Brief["direction"]; occasion: Brief["occasion"]; at: number; onLook: (i: number, occasion?: Brief["occasion"]) => void; onStep: (s: 1 | -1) => void }) {
  const { looks, pieces } = edit;
  const layer = look.find(p => p.role === "layer"), shoe = look.find(p => p.role === "shoe");
  const layerKey = layer ? keyOf(layer) : null, shoeKey = shoe && keyOf(shoe);
  // Hold the other choice where the combination works; otherwise find the best look for the piece just touched.
  const wear = (want: { layer?: string | null; shoe?: string }) => {
    const both = lookFor(looks, { occasion, layer: layerKey, shoe: shoeKey, ...want }, direction);
    const i = both >= 0 ? both : lookFor(looks, { occasion, ...want }, direction);
    if (i >= 0) onLook(i, occasion);
  };
  const week = useMemo(() => weekFrom(looks, direction), [looks, direction]);
  const layers = pieces.filter(p => p.role === "layer"), shoes = pieces.filter(p => p.role === "shoe");
  const bare = looks.some(l => !l.some(p => p.role === "layer"));
  const mark = (on: boolean) => `border-b-2 ${on ? "border-[#B03236]" : "border-transparent"}`;
  const rail = `${styles.rail} flex gap-[2px] overflow-x-auto`;
  return (
    <section aria-label="Combine the wardrobe" className="px-5 pt-3 lg:px-0">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[14px] text-[#1c1a17]/80 tabular-nums">Look {at + 1} of {looks.length}, from {pieces.length} pieces</p>
        <div className="flex"><button type="button" aria-label="Previous look" onClick={() => onStep(-1)} className={`grid size-11 place-items-center text-[20px] ${focus}`}>←</button><button type="button" aria-label="Next look" onClick={() => onStep(1)} className={`grid size-11 place-items-center text-[20px] ${focus}`}>→</button></div>
      </div>
      <div role="group" aria-label="Dress for" className={`${styles.rail} -mx-5 flex gap-5 overflow-x-auto px-5 lg:mx-0 lg:px-0`}>
        {OCCASION_CHOICES.map(o => <button key={o.value} type="button" aria-pressed={occasion === o.value} onClick={() => onLook(week[o.value], o.value)} className={`min-h-11 shrink-0 font-serif text-[20px] whitespace-nowrap ${mark(occasion === o.value)} ${occasion === o.value ? "text-[#B03236]" : ""} ${focus}`}>{o.label}</button>)}
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div className="min-w-0"><h3 className="mb-1.5 text-[13px] text-[#1c1a17]/75">Layer</h3>
          <div role="group" aria-label="Layer" className={rail}>
            {bare && <button type="button" aria-pressed={!layer} onClick={() => wear({ layer: null })} className={`grid h-[76px] w-[58px] shrink-0 place-items-center bg-[#e9e1d5] text-[13px] ${mark(!layer)} ${focus}`}>None</button>}
            {layers.map(p => <button key={keyOf(p)} type="button" aria-pressed={p === layer} aria-label={`${p.name} in ${p.color}`} onClick={() => wear({ layer: keyOf(p) })} className={`relative h-[76px] w-[58px] shrink-0 overflow-hidden bg-[#e9e1d5] ${mark(p === layer)} ${focus}`}><PieceImage piece={p} sizes="90px" alt="" /></button>)}
          </div></div>
        <div className="min-w-0"><h3 className="mb-1.5 text-[13px] text-[#1c1a17]/75">Shoe</h3>
          <div role="group" aria-label="Shoe" className={rail}>
            {shoes.map(p => <button key={keyOf(p)} type="button" aria-pressed={p === shoe} aria-label={`${p.name} in ${p.color}`} onClick={() => wear({ shoe: keyOf(p) })} className={`relative h-[76px] w-[84px] shrink-0 overflow-hidden bg-[#e9e1d5] ${mark(p === shoe)} ${focus}`}><PieceImage piece={p} sizes="120px" alt="" /></button>)}
          </div></div>
      </div>
    </section>
  );
}

function PieceSheet({ piece, edit, brief, catalogue, kept, owned, passed, adjust, onClose, onKeep, onPass, onOwn, onSwap, onAdjust }: {
  piece: Candidate | null; edit: Edit; brief: Brief; catalogue: Candidate[]; kept: string[]; owned: string[]; passed: string[]; liked?: "keep" | "pass"; adjust: Record<string, string[]>;
  onClose: () => void; onKeep: (p: Candidate) => void; onPass: (p: Candidate) => void; onOwn: (p: Candidate) => void; onSwap: (a: Candidate, b: Candidate) => void; onAdjust: (key: string, list: string[]) => void;
}) {
  const options = useMemo(() => (piece ? alternativesFor(catalogue, edit.pieces, piece, brief, undefined, { owned, exclude: passed }).slice(0, 10) : []), [piece, catalogue, edit, brief, owned, passed]);
  if (!piece) return <Sheet open={false} title="" onClose={onClose}>{null}</Sheet>;
  const key = keyOf(piece), has = owned.includes(key), chosen = adjust[key] ?? [];
  const href = `${piece.href}${piece.href.includes("#") ? "" : `?${new URLSearchParams({ color: piece.color })}`}`;
  return (
    <Sheet open title={piece.name} onClose={onClose} footer={<div className="grid grid-cols-2 gap-2"><button type="button" className={secondary} onClick={() => onPass(piece)}>Not for me</button><button type="button" className={primary} onClick={() => onKeep(piece)}>{kept.includes(key) ? "Release" : "Keep this"}</button></div>}>
      <div className={`relative overflow-hidden bg-[#e9e1d5] ${piece.role === "shoe" ? "aspect-[5/3]" : piece.role === "accessory" ? "mx-auto aspect-[4/3] max-w-[340px]" : "mx-auto aspect-[4/5] max-h-[40vh] w-full object-top"}`}><PieceImage piece={piece} sizes="(min-width: 1024px) 480px, 100vw" /></div>
      <div className="mt-3 flex items-baseline justify-between gap-3 text-[15px]"><span>{piece.colorLabel ?? piece.color}</span><span className="tabular-nums">{has ? "Already yours" : `${money(piece.price)}${piece.unconfirmed ? " · by enquiry" : ""}`}</span></div>
      {piece.unconfirmed && !has && <p className="mt-1 text-[13px] text-[#1c1a17]/70">This design is not yet confirmed for production.</p>}
      <div className="flex flex-wrap gap-x-6"><Link href={href} className={quiet}>{piece.status === "order" ? "See and order this pair" : "See the piece"}</Link><button type="button" className={quiet} onClick={() => onOwn(piece)}>{has ? "I don’t own this" : "I already own this"}</button></div>
      {options.length > 0 && <section className="mt-4" aria-label="In its place">
        <h3 className="font-serif text-[20px]">In its place</h3>
        <ul className={`${styles.rail} -mx-5 mt-2 flex gap-[2px] overflow-x-auto px-5 lg:-mx-8 lg:px-8`}>
          {options.map(o => <li key={keyOf(o)} className={`shrink-0 ${o.role === "shoe" ? "w-[168px]" : "w-[124px]"}`}><button type="button" onClick={() => onSwap(piece, o)} className={`block w-full text-left ${focus}`}>
            <span className={`relative block overflow-hidden bg-[#e9e1d5] ${o.role === "shoe" ? "aspect-[5/4]" : "aspect-[4/5]"}`}><PieceImage piece={o} sizes="200px" /></span>
            <span className="mt-1.5 block text-[13px] leading-tight">{o.editionName ?? o.colorLabel ?? o.color}</span>{o.editionName && <span className="block text-[11px] text-[#1c1a17]/70">{o.colorLabel ?? o.color}</span>}<span className="block text-[12.5px] text-[#1c1a17]/70 tabular-nums">{owned.includes(keyOf(o)) ? "Yours" : money(o.price)}</span></button></li>)}
        </ul>
        <p className="mt-2 text-[13px] text-[#1c1a17]/70">Other {ROLE_WORD[piece.role]} that hold the look and stay under your ceiling, best match first.</p>
      </section>}
      {ADJUSTMENTS[piece.role].length > 0 && <fieldset className="mt-5"><legend className="font-serif text-[20px]">Adjust the cut</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">{ADJUSTMENTS[piece.role].map((a, i, all) => {
          const on = chosen.includes(a), rival = all[i % 2 ? i - 1 : i + 1];
          return <button key={a} type="button" aria-pressed={on} onClick={() => onAdjust(key, on ? chosen.filter(x => x !== a) : [...chosen.filter(x => x !== rival), a])} className={`min-h-12 border text-[14px] ${on ? "border-[#1c1a17] bg-[#1c1a17] text-white" : "border-[#1c1a17]/30"} ${focus}`}>{a}</button>;
        })}</div>
        <p className="mt-2 text-[13px] text-[#1c1a17]/70">Sent with your request. The patternmaker confirms what the design can take.</p></fieldset>}
    </Sheet>
  );
}

function Memory({ memory, owned, hasFit: fitted }: { memory: ReturnType<typeof useTaste>; owned: Candidate[]; hasFit: boolean }) {
  const { drawn, away } = describeTaste(memory.taste);
  const list = (w: string[]) => w.length < 2 ? w.join("") : `${w.slice(0, -1).join(", ")} and ${w[w.length - 1]}`;
  return (
    <div className="space-y-5 pb-4 text-[15px] leading-relaxed">
      <p className="font-serif text-[23px] leading-snug">{drawn.length ? `You return to ${list(drawn)}.` : "Not much yet. Keep a piece or pass on one, and the next look will lean your way."}{away.length ? ` You tend to leave ${list(away)}.` : ""}</p>
      {owned.length > 0 && <p>Already in your wardrobe: {list(owned.map(p => `${p.name} in ${p.colorLabel ?? p.color}`))}.</p>}
      <p className="text-[#1c1a17]/80">{memory.consent === "yes" ? "This is kept on this device only. Your brief always comes before it, and it never records what you spend." : "This lasts for today’s visit and is not written down."}</p>
      <div className="flex flex-wrap gap-2">
        {memory.consent === "yes" ? <button type="button" className={secondary} onClick={() => memory.answer(false)}>Stop remembering</button> : <button type="button" className={secondary} onClick={() => memory.answer(true)}>Remember on this device</button>}
        {memory.taste.events.length > 0 && <button type="button" className={secondary} onClick={memory.clear}>Clear it all</button>}
      </div>
      <Link href="/look/fit" className={quiet}>{fitted ? "Review my fit" : "Add my fit"}</Link>
    </div>
  );
}

