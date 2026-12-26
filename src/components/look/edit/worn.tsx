"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { keyOf, type Candidate } from "@/lib/style-edit";
import type { FitProfile } from "@/lib/fit-profile";
import { FIT_PRESETS, myFitPreset, WORN_MODELS, WORN_SCENES } from "@/lib/worn/presets";
import { focus, PieceImage, primary, quiet } from "./parts";
import styles from "./edit.module.css";

export type WornState = { show: boolean; open: boolean; left: number; missing?: string[] };
type Made = { id: string; key: string; label: string; alt: string };
const CLOSED: WornState = { show: false, open: false, left: 0 };

/** Whether "See it worn" is offered here at all. Unknown is treated as no. */
export function useWorn() {
  const [state, setState] = useState<WornState>(CLOSED);
  const refresh = useCallback(() => fetch("/api/worn").then(r => (r.ok ? r.json() : CLOSED)).then((s: WornState) => setState(s)).catch(() => setState(CLOSED)), []);
  useEffect(() => { void refresh(); }, [refresh]);
  return { ...state, refresh };
}

/** The fitting: choose who wears it, where, and how it falls. */
export function WornRoom({ open, look, fit, state, onRefresh, onClose }: { open: boolean; look: Candidate[]; fit: FitProfile; state: WornState; onRefresh: () => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [group, setGroup] = useState<"women" | "men">("men");
  const [model, setModel] = useState("malik");
  const [scene, setScene] = useState("paris");
  const [preset, setPreset] = useState("easy");
  const [made, setMade] = useState<Made[]>([]);
  const [shown, setShown] = useState<{ key: string; id: string } | null>(null);
  const [pending, setPending] = useState<(Made & { since: number }) | null>(null);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [tick, setTick] = useState(0);

  const mine = myFitPreset(fit);
  const presets = mine ? [...FIT_PRESETS, mine] : FIT_PRESETS;
  const person = WORN_MODELS.find(m => m.id === model)!, place = WORN_SCENES.find(s => s.id === scene)!;
  const fall = presets.find(p => p.id === preset) ?? FIT_PRESETS[1];
  const pieces = look.map(keyOf);
  const key = JSON.stringify([[...pieces].sort(), model, scene, fall.fit]);
  const label = `${person.name}, ${place.name}, ${fall.name.toLowerCase()}`;
  const alt = `${label}, wearing ${look.map(p => `${p.name} in ${p.color}`).join(", ")}. Made with AI.`;
  const same = made.find(m => m.key === key) ?? null;
  // An earlier picture stays up only until the next choice; a look already seen this way comes straight back.
  const current = (shown?.key === key && made.find(m => m.id === shown.id)) || same;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = before; };
  }, [open]);
  useEffect(() => setMessage(""), [key]);

  useEffect(() => {
    if (!pending) return;
    let stop = false, misses = 0;
    const timer = window.setInterval(async () => {
      setTick(t => t + 1);
      try {
        const r = await fetch(`/api/worn/${pending.id}`, { cache: "no-store" });
        const { status } = (await r.json()) as { status?: string };
        if (stop) return;
        misses = 0;
        if (status === "ready") { setMade(m => [{ id: pending.id, key: pending.key, label: pending.label, alt: pending.alt }, ...m.filter(x => x.id !== pending.id)]); setPending(null); onRefresh(); }
        else if (status !== "working") { setPending(null); setMessage("That picture didn’t come out. It hasn’t been counted. Try it once more."); onRefresh(); }
      } catch { if (++misses > 6 && !stop) { setPending(null); setMessage("The connection dropped. Ask again and it will pick up where it was."); } }
    }, 3000);
    return () => { stop = true; window.clearInterval(timer); };
  }, [pending, onRefresh]);

  async function dress() {
    setMessage(""); setSending(true); scroller.current?.scrollTo({ top: 0, behavior: "auto" });
    try {
      const r = await fetch("/api/worn", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pieces, model, scene, fit: fall.fit }) });
      const j = (await r.json().catch(() => ({}))) as { id?: string; status?: string; error?: string };
      if (!r.ok || !j.id) setMessage(j.error ?? "That didn’t go through. Please try again.");
      else if (j.status === "ready") setMade(m => [{ id: j.id!, key, label, alt }, ...m.filter(x => x.id !== j.id)]);
      else setPending({ id: j.id, key, label, alt, since: Date.now() });
    } catch { setMessage("That didn’t go through. Check your connection and try again."); }
    setSending(false);
  }
  const waiting = pending?.key === key;
  const elapsed = pending ? Math.round((Date.now() - pending.since) / 1000) : 0;
  const tile = `block w-full text-left ${focus}`;
  const under = (on: boolean) => `border-b-2 ${on ? "border-[#B03236]" : "border-transparent"}`;
  const heading = "mb-2 text-[14px] text-[#1c1a17]/80";
  void tick;

  return (
    <dialog ref={ref} aria-label="See it worn" onClose={onClose} className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none bg-[#f3ede4] text-[#1c1a17]">
      {open && <div className="flex h-full flex-col lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(400px,1fr)] lg:grid-rows-[minmax(0,1fr)_auto]">
        <button type="button" onClick={onClose} aria-label="Close" className={`absolute top-3 right-3 z-20 grid size-11 place-items-center bg-[#f8f4ec] ${focus}`}><X size={20} strokeWidth={1.4} /></button>
        <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:contents">
          <figure className={`relative overflow-hidden bg-[#d9d0c2] lg:row-span-2 lg:h-full lg:max-h-none ${current ? "aspect-[2/3] max-h-[74dvh] w-full" : "h-[46dvh]"} lg:aspect-auto`}>
            <Image src={place.image} alt={current ? "" : `${place.name}, an empty street`} fill sizes="(min-width: 1024px) 55vw, 100vw" priority className={`object-cover object-bottom transition-transform duration-[9000ms] ease-out motion-reduce:transition-none ${waiting ? "scale-[1.06]" : ""}`} />
            {/* eslint-disable-next-line @next/next/no-img-element -- made on request and already sized; the optimizer would only store it twice. */}
            {current && <img key={current.id} src={`/api/worn/${current.id}/image`} alt={current.alt} className={`absolute inset-0 size-full bg-[#d9d0c2] object-contain ${styles.settle}`} />}
            {!current && <figcaption className="absolute inset-x-0 bottom-0 flex gap-[2px] p-3" aria-label="Pieces to be worn">
              {look.map(p => <span key={keyOf(p)} className="relative aspect-square min-w-0 max-w-[92px] flex-1 overflow-hidden bg-[#e9e1d5] lg:max-w-[120px]"><PieceImage piece={p} sizes="120px" /></span>)}
            </figcaption>}
            {waiting && <p role="status" className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/55 to-transparent px-5 pt-5 pr-16 pb-14 font-serif text-[27px] leading-tight text-white">Dressing {person.name}.<span className="mt-1 block font-sans text-[14px]">{elapsed < 90 ? "It usually takes a minute or two." : "Nearly there. Fine cloth takes longer."}</span></p>}
          </figure>
          <div className="px-5 pt-5 pb-6 lg:overflow-y-auto lg:px-12 lg:pt-14">
            <h2 className="font-serif text-[34px] leading-none lg:text-[52px]">See it worn</h2>
            {current && <p className="mt-2 max-w-[52ch] text-[13.5px] leading-relaxed text-[#1c1a17]/80">Made with AI from our product pictures, on a fictional model. Color, artwork and fit can differ from the finished piece. <a className={quiet + " !min-h-0"} href={`/api/worn/${current.id}/image`} download="made-saint-look.webp">Save the picture</a></p>}
            <section className="mt-5" aria-label="Who wears it">
              <div role="group" aria-label="Women or men" className="mb-3 flex gap-6">
                {(["women", "men"] as const).map(g => <button key={g} type="button" aria-pressed={group === g} onClick={() => { setGroup(g); if (person.group !== g) setModel(g === "women" ? "amara" : "malik"); }} className={`min-h-11 min-w-11 text-left font-serif text-[22px] ${under(group === g)} ${group === g ? "text-[#B03236]" : ""} ${focus}`}>{g === "women" ? "Women" : "Men"}</button>)}
              </div>
              <ul className="grid grid-cols-3 gap-[2px]">
                {WORN_MODELS.filter(m => m.group === group).map(m => <li key={m.id}><button type="button" aria-pressed={m.id === model} onClick={() => setModel(m.id)} className={tile}>
                  <span className={`relative block aspect-[4/5] overflow-hidden bg-[#6f665d] lg:aspect-square ${under(m.id === model)}`}><Image src={m.portrait} alt="" fill sizes="(min-width: 1024px) 14vw, 33vw" className="object-cover" /></span>
                  <span className={`mt-1.5 block text-[14.5px] ${m.id === model ? "text-[#B03236]" : ""}`}>{m.name}</span><span className="block text-[13px] text-[#1c1a17]/75">{m.height}</span></button></li>)}
              </ul>
            </section>
            <section className="mt-6" aria-label="How it falls"><h3 className={heading}>Fit</h3>
              <div className={`grid gap-[2px] ${presets.length === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"}`}>
                {presets.map(p => <button key={p.id} type="button" aria-pressed={p.id === fall.id} onClick={() => setPreset(p.id)} className={`bg-[#ebe3d7] px-3 py-3 text-left ${under(p.id === fall.id)} ${focus}`}><span className={`block font-serif text-[20px] leading-none ${p.id === fall.id ? "text-[#B03236]" : ""}`}>{p.name}</span><span className="mt-1.5 block text-[12.5px] leading-snug text-[#1c1a17]/80">{p.line}</span></button>)}
              </div>
            </section>
            <section className="mt-6" aria-label="Where"><h3 className={heading}>Place</h3>
              <ul className="grid grid-cols-3 gap-[2px]">
                {WORN_SCENES.map(s => <li key={s.id}><button type="button" aria-pressed={s.id === scene} onClick={() => setScene(s.id)} className={tile}><span className={`relative block aspect-[4/3] overflow-hidden ${under(s.id === scene)}`}><Image src={s.image} alt="" fill sizes="(min-width: 1024px) 14vw, 33vw" className="object-cover object-[50%_30%]" /></span><span className={`mt-1.5 block text-[14.5px] ${s.id === scene ? "text-[#B03236]" : ""}`}>{s.name}</span></button></li>)}
              </ul>
            </section>
            {made.length > 1 && <section className="mt-6" aria-label="Seen today"><h3 className={heading}>Seen today</h3>
              <ul className={`${styles.rail} flex gap-[2px] overflow-x-auto`}>{made.map(m => <li key={m.id} className="shrink-0"><button type="button" aria-label={m.label} aria-pressed={m.id === current?.id} onClick={() => setShown({ key, id: m.id })} className={`relative block h-[120px] w-[80px] overflow-hidden ${under(m.id === current?.id)} ${focus}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- as above. */}
                <img src={`/api/worn/${m.id}/image`} alt="" loading="lazy" className="size-full object-cover" /></button></li>)}</ul></section>}
          </div>
        </div>
        <div className="shrink-0 border-t border-[#1c1a17]/15 bg-[#f8f4ec] px-5 pt-3 pb-[max(.9rem,env(safe-area-inset-bottom))] lg:col-start-2 lg:px-12">
          <p role="status" aria-live="polite" className={message ? "mb-2 text-[14px] leading-snug text-[#B03236]" : "sr-only"}>{message || (current ? `${current.label}, ready` : "")}</p>
          <button type="button" disabled={!state.open || sending || Boolean(pending) || Boolean(same)} onClick={dress} className={`${primary} w-full`}>{!state.open ? "The dressing room isn’t open yet" : pending ? (waiting ? `Dressing ${person.name}` : `Finishing ${pending.label}`) : same ? `${person.name} is wearing it` : `Dress ${person.name}`}</button>
          {!state.open && state.missing?.length ? <p className="mt-2 text-[13.5px] leading-snug text-[#1c1a17]">Preview only: {state.missing.join(", and ")} for this deployment. Add it in Vercel for Preview, then redeploy.</p> : null}
          {state.open && <p className="mt-2 text-center text-[12.5px] text-[#1c1a17]/75">{state.left > 0 ? `${state.left} new ${state.left === 1 ? "picture" : "pictures"} left today` : "No new pictures left today. Looks you’ve seen still open."}</p>}
        </div>
      </div>}
    </dialog>
  );
}
