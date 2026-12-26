"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCloset } from "@/components/line/store";
import { saveMixedLook } from "@/lib/closet";
import { isComplete, keyOf, totalFor, type Candidate, type Role } from "@/lib/style-edit";
import { notesFor, readLook } from "@/lib/style-reading";
import { houseAnswer, layeringNote, STUDIES, studyById, type Study } from "@/lib/style-studies";
import { DEFAULT_BRIEF, linkFor, piecesFrom } from "@/lib/style-link";
import { formatCollectionPrice as money } from "@/lib/launch-assortment";
import { Board, focus, PieceImage, primary, quiet, secondary } from "./parts";
import { shareLink } from "./memory";
import styles from "./edit.module.css";

const RAILS: { role: Role; label: string }[] = [
  { role: "top", label: "Top" }, { role: "bottom", label: "Trouser" }, { role: "shoe", label: "Shoe" }, { role: "layer", label: "Layer" }, { role: "accessory", label: "Finish" },
];
const ORDER: Role[] = ["layer", "top", "bottom", "shoe", "accessory"];
const ordered = (look: Candidate[]) => [...look].sort((a, b) => ORDER.indexOf(a.role) - ORDER.indexOf(b.role));

export function Studies({ catalogue }: { catalogue: Candidate[] }) {
  const [study, setStudy] = useState<Study | null>(null);
  const [theirs, setTheirs] = useState<Candidate[]>([]);
  useEffect(() => {
    const read = () => {
      const q = new URLSearchParams(window.location.search);
      const found = studyById(q.get("study")) ?? null;
      setStudy(found);
      setTheirs(found ? piecesFrom(q, catalogue).pieces : []);
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, [catalogue]);
  function open(next: Study | null) {
    window.history.pushState(null, "", next ? `/look/studies?study=${next.id}` : "/look/studies");
    setTheirs([]); setStudy(next); window.scrollTo({ top: 0 });
  }
  if (study) return <Composer key={study.id} study={study} theirs={theirs} catalogue={catalogue} onBack={() => open(null)} />;
  return (
    <div className="mx-auto max-w-[1520px] pb-16 text-[#1c1a17] lg:px-10">
      <header className="px-5 pt-6 pb-6 lg:flex lg:items-end lg:justify-between lg:px-0 lg:pt-12 lg:pb-10">
        <h1 className="font-serif text-[42px] leading-[.98] tracking-[-.02em] lg:text-[84px]">Styling studies</h1>
        <p className="mt-3 max-w-[42ch] text-[15px] leading-relaxed text-[#1c1a17]/80 lg:mb-2 lg:text-[16px]">Six small exercises in getting dressed. Compose an answer, hear how the house reads it, then send it to someone with an opinion.</p>
      </header>
      <ul className="grid gap-x-[2px] gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
        {STUDIES.map(s => (
          <li key={s.id}>
            <button type="button" onClick={() => open(s)} className={`group block w-full text-left ${focus}`}>
              <span className="relative block aspect-[4/3] overflow-hidden bg-[#e9e1d5]"><Image src={s.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" style={{ objectPosition: s.position ?? "50% 22%" }} className={`transition-transform duration-[1400ms] group-hover:scale-[1.02] motion-reduce:transition-none ${s.image.startsWith("/footwear") ? "object-contain" : "object-cover"}`} /></span>
              <span className="block px-5 pt-3 lg:px-1"><span className="block font-serif text-[27px] leading-tight group-hover:text-[#B03236]">{s.title}</span><span className="mt-1 block max-w-[44ch] text-[14.5px] leading-relaxed text-[#1c1a17]/80">{s.brief}</span></span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Composer({ study, theirs, catalogue, onBack }: { study: Study; theirs: Candidate[]; catalogue: Candidate[]; onBack: () => void }) {
  const closet = useCloset();
  const given = useMemo(() => catalogue.find(p => keyOf(p) === study.given), [catalogue, study]);
  const [look, setLook] = useState<Partial<Record<Role, Candidate>>>(() => (given ? { [given.role]: given } : {}));
  const [rail, setRail] = useState<Role>("top");
  const [read, setRead] = useState(false);
  const [house, setHouse] = useState<Candidate[] | null>(null);
  const [message, setMessage] = useState("");
  const answer = useRef<HTMLDivElement>(null);
  const pieces = ordered(Object.values(look).filter((p): p is Candidate => Boolean(p)));
  const complete = isComplete(pieces);
  const missing = complete ? layeringNote(pieces) ?? study.check(pieces) : null;
  const notes = read && complete ? notesFor(pieces, study) : [];
  const resolved = notes.filter(n => n.verdict === "resolved").length;
  const shown = house ?? pieces;

  function choose(p: Candidate) {
    setHouse(null); setRead(false); setMessage("");
    const on = look[p.role] && keyOf(look[p.role]!) === keyOf(p);
    const next = { ...look };
    if (on) delete next[p.role]; else next[p.role] = p;
    setLook(next);
    if (!on) { const following = RAILS.find(r => !next[r.role] && (r.role === "top" || r.role === "bottom" || r.role === "shoe")); if (following) setRail(following.role); }
  }
  function hear() {
    setRead(true); setHouse(null);
    window.setTimeout(() => answer.current?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }), 40);
  }
  function save() {
    closet.commit(saveMixedLook(closet.data, { slug: "style-edit-" + pieces.map(keyOf).sort().join("|"), title: study.title, pieces: pieces.map(p => ({ ref: p.id, kind: "house" as const, color: p.color })) }, new Date().toISOString()));
    setMessage("Saved to My Closet.");
  }
  const query = linkFor({ ...DEFAULT_BRIEF, occasion: study.occasion, direction: study.direction }, pieces, { study: study.id });
  const options = catalogue.filter(p => p.role === rail).filter(p => !given || p.role !== given.role || keyOf(p) === study.given);

  return (
    <div className="mx-auto max-w-[1520px] pb-16 text-[#1c1a17] lg:grid lg:grid-cols-[minmax(0,1.35fr)_minmax(380px,1fr)] lg:gap-12 lg:px-10 lg:pt-8">
      <div className="px-5 pt-4 pb-4 lg:col-start-2 lg:row-start-1 lg:p-0">
        <button type="button" onClick={onBack} className={quiet}>All studies</button>
        <h1 className="mt-1 font-serif text-[34px] leading-none lg:text-[56px]">{study.title}</h1>
        <p className="mt-2 max-w-[46ch] text-[15px] leading-relaxed text-[#1c1a17]/80">{study.brief}</p>
      </div>
      <div className="lg:sticky lg:top-28 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:self-start">
        {theirs.length > 0 && !pieces.some(p => p !== given) ? (
          <figure><Board pieces={ordered(theirs)} label="Their composition" /><figcaption className="px-5 pt-3 text-[14.5px] lg:px-0">Their answer: {theirs.map(p => `${p.name}, ${p.color}`).join("; ")}. Now make yours.</figcaption></figure>
        ) : <>
          <Board key={shown.map(keyOf).join("|")} pieces={shown} awaiting={RAILS.slice(0, 3).filter(r => !shown.some(p => p.role === r.role))} label={house ? "The house’s answer" : "Your composition"} />
          {house && <p className="px-5 pt-3 text-[14.5px] lg:px-0">One way the house would answer. <button type="button" className={quiet} onClick={() => setHouse(null)}>Back to mine</button></p>}
        </>}
      </div>
      <div className="lg:col-start-2">
        <div role="tablist" aria-label="The rack" className="flex justify-between px-5 pt-3 lg:justify-start lg:gap-6 lg:px-0">
          {RAILS.map(r => <button key={r.role} id={`tab-${r.role}`} role="tab" type="button" aria-selected={rail === r.role} aria-controls="rack" onClick={() => setRail(r.role)} className={`min-h-11 border-b-2 text-[14.5px] ${rail === r.role ? "border-[#B03236] text-[#B03236]" : "border-transparent"} ${focus}`}>{r.label}{look[r.role] ? " ✓" : ""}</button>)}
        </div>
        <ul id="rack" role="tabpanel" aria-labelledby={`tab-${rail}`} className={`${styles.rail} mt-2 flex gap-[2px] overflow-x-auto px-5 pb-1 lg:grid lg:max-h-[46vh] lg:grid-cols-4 lg:overflow-y-auto lg:px-0`}>
          {options.map(p => { const on = look[p.role] && keyOf(look[p.role]!) === keyOf(p); return (
            <li key={keyOf(p)} className={`shrink-0 lg:w-auto ${p.role === "shoe" ? "w-[148px]" : "w-[112px]"}`}>
              <button type="button" aria-pressed={Boolean(on)} disabled={keyOf(p) === study.given} onClick={() => choose(p)} className={`block w-full text-left ${focus}`} aria-label={`${p.name} in ${p.color}, ${money(p.price)}`}>
                <span className={`relative block overflow-hidden border-b-2 bg-[#e9e1d5] ${on ? "border-[#B03236]" : "border-transparent"} ${p.role === "shoe" || p.role === "accessory" ? "aspect-[5/4]" : "aspect-[4/5]"}`}><PieceImage piece={p} sizes="170px" alt="" /></span>
                <span className="mt-1.5 line-clamp-2 block text-[12.5px] leading-snug">{p.name.replace(/ — .*/, "")}<br /><span className="text-[#1c1a17]/70">{p.color}</span></span>
              </button>
            </li>); })}
        </ul>
        <div className="px-5 pt-4 lg:px-0">
          <div className="flex items-center gap-2"><button type="button" disabled={!complete} onClick={hear} className={`${primary} flex-1`}>Ask the house</button><button type="button" onClick={() => { setHouse(houseAnswer(study, catalogue)); setRead(false); }} className={secondary}>Show me one</button></div>
          {!complete && <p className="mt-2 text-[13.5px] text-[#1c1a17]/75">A top, a trouser and a shoe make a complete answer.{study.given ? " The shoe is already chosen." : ""}</p>}
          {complete && <p className="mt-2 text-[13.5px] text-[#1c1a17]/75 tabular-nums">{pieces.length} pieces, {money(totalFor(pieces))}. Nothing to buy here.</p>}
          <div ref={answer} aria-live="polite" className="scroll-mb-8">
            {notes.length > 0 && <section className="mt-6 border-t border-[#1c1a17]/15 pt-5" aria-label="How the house reads it">
              <p className="font-serif text-[26px] leading-tight">{missing ?? (resolved === 4 ? "That holds. There is nothing to add." : readLook(pieces, study).score > 0.8 ? "Very nearly. One more look in the mirror." : "The idea is there. The look isn’t, yet.")}</p>
              <dl className="mt-4 divide-y divide-[#1c1a17]/12">{notes.map(n => <div key={n.aspect} className="grid grid-cols-[92px_1fr] gap-3 py-3 text-[14.5px] leading-relaxed"><dt className={n.verdict === "resolved" ? "" : "text-[#B03236]"}>{n.aspect}{n.verdict !== "resolved" && <span className="block text-[12.5px]">{n.verdict === "close" ? "close" : "reconsider"}</span>}</dt><dd className="text-[#1c1a17]/85">{n.line}</dd></div>)}</dl>
              {!missing && <p className="mt-3 font-serif text-[20px] italic">{study.lesson}</p>}
              <div className="mt-3 flex flex-wrap gap-x-6"><button type="button" className={quiet} onClick={async () => setMessage(await shareLink(study.title, `/look/studies?${query}`))}>Send it to a friend</button><button type="button" className={quiet} onClick={save}>Save to My Closet</button><Link className={quiet} href={`/look/edit?${linkFor({ ...DEFAULT_BRIEF, occasion: study.occasion, direction: study.direction }, pieces)}`}>Take it to The Edit</Link></div>
            </section>}
          </div>
          <p role="status" className={message ? "mt-3 text-[14px] text-[#B03236]" : "sr-only"}>{message}</p>
        </div>
      </div>
    </div>
  );
}
