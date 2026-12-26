"use client";
import { useState } from "react";
import Link from "next/link";
import { EASE_WORD, fromUnit, HEM_WORD, hasFit, MEASURES, SHOULDER_WORD, toUnit, type Ease, type FitProfile, type Hem, type Shoulder } from "@/lib/fit-profile";
import { Flat, focus, primary, quiet, secondary } from "./parts";
import { useFit } from "./memory";

const LINE: Record<string, string> = {
  structured: "Ends where you end, and stays there.", natural: "Follows the shoulder you have.", "relaxed-s": "Falls past the bone and softens.",
  close: "Near the leg, with room to sit.", standard: "Skims from the hip and tapers.", generous: "Full through the thigh, falling straight.",
  clean: "Just clears the shoe.", half: "One soft fold.", full: "Pools a little. Deliberate.",
};

export function FitRoom() {
  const { fit, kept, ready, update, keep, clear } = useFit();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const m = MEASURES[step];
  const taken = MEASURES.filter(x => fit.measures[x.key]).length;
  const set = (change: Partial<FitProfile>) => { setMessage(""); update({ ...fit, ...change }); };
  function commit(move: number) {
    if (draft !== null) {
      const measures = { ...fit.measures };
      if (!draft.trim()) delete measures[m.key];
      else {
        const cm = fromUnit(draft, fit.unit, m.key);
        if (!cm) { setError(`That doesn’t look like a ${m.label.toLowerCase()} in ${fit.unit === "in" ? "inches" : "centimeters"}. Between ${toUnit(String(m.min), fit.unit)} and ${toUnit(String(m.max), fit.unit)} is usual.`); return; }
        measures[m.key] = cm;
      }
      set({ measures });
    }
    setDraft(null); setError(""); setStep(s => Math.max(0, Math.min(MEASURES.length - 1, s + move)));
  }
  const row = <T extends Shoulder | Ease | Hem>(title: string, options: T[], value: T, words: Record<string, string>, draw: (v: T) => React.ReactNode, pick: (v: T) => void) => (
    <fieldset className="border-t border-[#1c1a17]/15 pt-5 pb-6">
      <legend className="float-left w-full font-serif text-[25px] leading-none">{title}</legend>
      <div className="clear-both grid grid-cols-3 gap-[2px] pt-4">
        {options.map(o => <button key={o} type="button" aria-pressed={value === o} onClick={() => pick((value === o ? "" : o) as T)} className={`flex flex-col bg-[#ebe3d7] px-3 pt-4 pb-3 text-left transition-colors ${value === o ? "shadow-[inset_0_-3px_0_#B03236]" : "hover:bg-[#e6ddce]"} ${focus}`}>
          <span className="mx-auto block h-[112px] text-[#1c1a17] lg:h-[132px]">{draw(o)}</span>
          <span className={`mt-3 block text-[14.5px] leading-tight ${value === o ? "text-[#B03236]" : ""}`}>{words[o]}</span>
          <span className="mt-1 block text-[12.5px] leading-snug text-[#1c1a17]/75">{LINE[title === "The shoulder" && o === "relaxed" ? "relaxed-s" : o]}</span>
        </button>)}
      </div>
    </fieldset>
  );
  return (
    <div className="mx-auto max-w-[1520px] pb-16 text-[#1c1a17] lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 lg:px-10">
      <div className="px-5 pt-6 lg:sticky lg:top-28 lg:self-start lg:px-0 lg:pt-12">
        <h1 className="font-serif text-[42px] leading-[.98] tracking-[-.02em] lg:text-[76px]">How you like it to fall</h1>
        <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-[#1c1a17]/80">Three choices tell a patternmaker most of what matters. Measurements help, and any of them can wait for your fitting.</p>
        <Flat shoulder={fit.shoulder || "natural"} ease={fit.ease || "standard"} hem={fit.hem || "clean"} className="mx-auto mt-5 hidden h-[52vh] lg:block" />
        <p className="mt-2 hidden text-center text-[13px] text-[#1c1a17]/70 lg:block">A drawing of intent. Your pattern is confirmed by the house.</p>
      </div>
      <div className={`px-5 pt-6 transition-opacity lg:px-0 lg:pt-14 ${ready ? "" : "opacity-60"}`}>
        {row<Shoulder>("The shoulder", ["structured", "natural", "relaxed"], fit.shoulder, SHOULDER_WORD, o => <Flat part="jacket" shoulder={o} className="h-full" />, shoulder => set({ shoulder }))}
        {row<Ease>("The leg", ["close", "standard", "generous"], fit.ease, EASE_WORD, o => <Flat part="trouser" ease={o} className="h-full" />, ease => set({ ease }))}
        {row<Hem>("The hem", ["clean", "half", "full"], fit.hem, HEM_WORD, o => <Flat part="hem" ease={fit.ease || "standard"} hem={o} className="h-full" />, hem => set({ hem }))}
        <section aria-labelledby="measure" className="border-t border-[#1c1a17]/15 pt-5">
          <div className="flex items-baseline justify-between"><h2 id="measure" className="font-serif text-[25px] leading-none">The tape</h2>
            <div role="group" aria-label="Units" className="flex">{(["in", "cm"] as const).map(u => <button key={u} type="button" aria-pressed={fit.unit === u} onClick={() => { setDraft(null); setError(""); set({ unit: u }); }} className={`min-h-11 min-w-11 text-[14px] ${fit.unit === u ? "text-[#B03236] underline underline-offset-[6px]" : ""} ${focus}`}>{u}</button>)}</div></div>
          <form className="mt-2 bg-[#ebe3d7] p-5" onSubmit={e => { e.preventDefault(); commit(1); }}>
            <label htmlFor="tape" className="block font-serif text-[30px] leading-none">{m.label}</label>
            <p id="tape-how" className="mt-2 text-[14.5px] text-[#1c1a17]/80">{m.how}</p>
            <div className="mt-4 flex items-baseline gap-2 border-b border-[#1c1a17]"><input id="tape" inputMode="decimal" autoComplete="off" aria-describedby="tape-how tape-error" aria-invalid={Boolean(error)} value={draft ?? toUnit(fit.measures[m.key], fit.unit)} onChange={e => { setDraft(e.target.value); setError(""); }} className={`min-h-14 w-full min-w-0 bg-transparent font-serif text-[40px] tabular-nums ${focus}`} /><span className="text-[15px]">{fit.unit}</span></div>
            <p id="tape-error" role="alert" className="min-h-6 pt-2 text-[13.5px] text-[#B03236]">{error}</p>
            <div className="flex items-center gap-2"><button className={`${secondary} !min-h-11`}>{step === MEASURES.length - 1 ? "Done" : draft?.trim() || fit.measures[m.key] ? "Next" : "Skip"}</button>{step > 0 && <button type="button" className={`${quiet} px-2`} onClick={() => commit(-1)}>Back</button>}<span className="ml-auto text-[13px] text-[#1c1a17]/75">{step + 1} of {MEASURES.length}{taken ? `, ${taken} taken` : ""}</span></div>
          </form>
        </section>
        <section className="mt-6" aria-label="Keep my fit">
          <p className="max-w-[56ch] text-[14px] leading-relaxed text-[#1c1a17]/80">{kept ? "Kept on this device. It goes to Client Services only when you send a request." : "Held for this visit. It goes to Client Services only when you send a request."}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/look/edit" className={primary}>Take it to The Edit</Link>
            {hasFit(fit) && <button type="button" className={quiet} onClick={() => { const next = !kept, ok = keep(next); setMessage(next ? ok ? "Kept on this device." : "This browser would not keep it. It will last for this visit." : "No longer kept after this visit."); }}>{kept ? "Stop keeping it" : "Keep it on this device"}</button>}
            {hasFit(fit) && <button type="button" className={quiet} onClick={() => { clear(); setDraft(null); setMessage("Cleared."); }}>Clear</button>}
          </div>
          <p role="status" className="mt-2 min-h-5 text-[14px] text-[#B03236]">{message}</p>
        </section>
      </div>
    </div>
  );
}
