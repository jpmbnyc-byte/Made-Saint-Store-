"use client";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Download, X } from "lucide-react";
import { formatCollectionPrice as money } from "@/lib/launch-assortment";
import { FINISHES, layoutLocker, layoutWardrobe, LOCKER, paintLocker, readyLocker } from "@/lib/locker/locker";
import { keyOf, type Candidate } from "@/lib/style-edit";
import { focus, primary, secondary } from "./parts";
import styles from "./edit.module.css";

/**
 * The composed look, hung as a set. Tap a piece to change it; the locker rehangs itself.
 * `all` is given when the look comes out of a capsule or wardrobe: then the price and the request are for every piece, and every piece can be seen.
 */
export function LockerRoom({ open, look, all, combine, owned, plate, position, said, next, onPiece, onTurn, onRequest, onClose }: { open: boolean; look: Candidate[]; all?: Candidate[]; combine?: ReactNode; owned: string[]; plate: string; position: string; said: string; onPiece: (key: string) => void; next?: Candidate[]; onTurn?: (step: 1 | -1) => void; onRequest: () => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null), canvas = useRef<HTMLCanvasElement>(null), title = useRef<HTMLHeadingElement>(null);
  const [finishId, setFinish] = useState("limestone");
  const [wide, setWide] = useState(false);
  const run = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState("");
  const [failed, setFailed] = useState("");
  const [again, setAgain] = useState(0);
  const [note, setNote] = useState("");
  const start = useRef<{ x: number; y: number } | null>(null), swiped = useRef(false);
  const finish = FINISHES.find(f => f.id === finishId)!, whole = Boolean(all && wide), shown = whole ? all! : look, layout = whole ? layoutWardrobe(all!) : layoutLocker(look);
  const key = JSON.stringify([shown.map(keyOf), whole, finishId, plate]), ready = drawn === key, broken = failed === key;
  const sum = (l: readonly Candidate[]) => l.reduce((n, p) => n + (owned.includes(keyOf(p)) ? 0 : Math.round(p.price * 100)), 0) / 100, total = sum(all ?? look);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
    if (!open) { setDrawn(""); setWide(false); return; }
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = before; };
  }, [open]);
  useEffect(() => {
    if (!open || !canvas.current) return;
    let live = true;
    setFailed(""); setNote("");
    const font = title.current ? getComputedStyle(title.current).fontFamily : "Georgia, serif";
    paintLocker(canvas.current, layout, finish, whole ? "The Wardrobe" : plate, font, () => live).then(ok => { if (ok && live) setDrawn(key); }).catch(() => { if (live) setFailed(key); });
    return () => { live = false; };
    // key names every choice the picture depends on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, key, again]);

  useEffect(() => { if (open && ready && next?.length) readyLocker(next); }, [open, ready, next]);

  // A sideways swipe turns to another look; a tap still picks the piece under it.
  const down = (e: PointerEvent) => { swiped.current = false; start.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY }; };
  const up = (e: PointerEvent) => {
    const s = start.current; start.current = null;
    if (!s || !onTurn || whole) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.5) { swiped.current = true; onTurn(dx < 0 ? 1 : -1); }
  };
  const pick = (k: string) => { if (!swiped.current) onPiece(k); swiped.current = false; };

  function save() {
    canvas.current?.toBlob(async blob => {
      if (!blob) return setNote("The picture couldn’t be saved here. A screenshot will do it.");
      const file = new File([blob], "made-saint-fit-locker.jpg", { type: "image/jpeg" });
      if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if ((e as Error).name === "AbortError") return; } }
      const url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = file.name; a.click(); window.setTimeout(() => URL.revokeObjectURL(url), 10_000); setNote("Saved.");
    }, "image/jpeg", 0.93);
  }
  const pct = (n: number, of: number) => `${(n / of) * 100}%`;

  return (
    <dialog ref={ref} aria-label="Fit Locker" onClose={onClose} className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none bg-[#f3ede4] text-[#1c1a17]">
      {open && <div className="flex h-full flex-col lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(400px,1fr)] lg:grid-rows-[minmax(0,1fr)_auto]">
        {all && <div role="group" aria-label="What to show" className="absolute top-[max(.5rem,env(safe-area-inset-top))] left-2 z-20 flex bg-[#f8f4ec] lg:top-4 lg:left-4">
          {([["Look", false], [`All ${all.length}`, true]] as const).map(([name, v]) => <button key={name} type="button" aria-pressed={whole === v} onClick={() => { setWide(v); run.current?.scrollTo({ left: 0 }); }} className={`min-h-11 min-w-11 border-b-2 px-3 text-[13.5px] whitespace-nowrap ${whole === v ? "border-[#B03236] text-[#B03236]" : "border-transparent"} ${focus}`}>{name}</button>)}
        </div>}
        <div className="absolute top-[max(.5rem,env(safe-area-inset-top))] right-2 z-20 flex gap-1.5 lg:top-4 lg:right-4">
          <button type="button" disabled={!ready} onClick={save} aria-label="Save the picture" className={`grid size-11 place-items-center bg-[#f8f4ec] disabled:opacity-50 active:bg-white ${focus}`}><Download size={18} strokeWidth={1.4} /></button>
          <button type="button" onClick={onClose} aria-label="Close" className={`grid size-11 place-items-center bg-[#f8f4ec] active:bg-white ${focus}`}><X size={20} strokeWidth={1.4} /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:contents">
          <div className={`relative bg-[#e4dccf] lg:row-span-2 lg:min-w-0 lg:grid lg:h-full lg:place-items-center ${whole ? "lg:py-8" : "lg:p-8"}`}>
            {/* One element for both views, so the drawing surface is never swapped out under a paint. */}
            <div ref={run} className={whole ? `${styles.rail} w-full overflow-x-auto overscroll-x-contain` : "w-full"}>
            <div onPointerDown={down} onPointerUp={up} onPointerCancel={() => { start.current = null; }} style={{ aspectRatio: `${layout.w} / ${LOCKER.h}` }}
              className={`relative mx-auto select-none ${whole ? "h-[calc(100dvh-5.4rem)] max-w-none landscape:max-lg:h-[640px] lg:h-[calc(100dvh-5rem)]" : "w-full max-w-[calc((100dvh-5.4rem)*10/17)] touch-pan-y landscape:max-lg:max-w-[min(100%,420px)] lg:max-w-[calc((100dvh-4rem)*10/17)] lg:shadow-[0_24px_60px_rgba(28,20,12,.28)]"}`}>
              <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 size-full transition-opacity duration-300 motion-reduce:transition-none ${drawn ? "opacity-100" : "opacity-0"}`} />
              <ul aria-label="Pieces in the locker">
                {layout.hung.map(p => <li key={keyOf(p.piece)}><button type="button" onClick={() => pick(keyOf(p.piece))} aria-label={`${p.piece.name}, ${p.piece.color}. Change it`} className={`absolute min-h-11 min-w-11 transition-colors [-webkit-tap-highlight-color:transparent] active:bg-white/20 ${focus} focus-visible:-outline-offset-2`} style={{ left: pct(p.x, layout.w), ...(p.how === "stand" ? { bottom: pct(LOCKER.h - p.y - p.h, LOCKER.h) } : { top: pct(p.y, LOCKER.h) }), width: pct(p.w, layout.w), height: pct(p.h, LOCKER.h) }} /></li>)}
              </ul>
            </div>
            </div>
            <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[4.2%] items-center justify-center text-[12px] text-[#1c1a17]/85 lg:hidden" style={finishId === "walnut" || finishId === "black" ? { color: "#f6f1e7" } : undefined}>{whole ? "Slide along. Tap a piece to change it." : all ? `${position}. Swipe for the next.` : onTurn ? "Tap a piece to change it. Swipe for another look." : "Tap a piece to change it."}</p>
          </div>
          <div className="px-5 pt-6 pb-6 lg:overflow-y-auto lg:px-12 lg:pt-14">
            <h2 ref={title} className="pr-12 font-serif text-[34px] leading-none lg:text-[52px]">Fit Locker</h2>
            {!whole && combine && <div className="-mx-5 mt-2 lg:mx-0">{combine}</div>}
            <ul className="mt-4 divide-y divide-[#1c1a17]/12 border-y border-[#1c1a17]/12">
              {shown.map(p => <li key={keyOf(p)}><button type="button" onClick={() => onPiece(keyOf(p))} className={`flex min-h-14 w-full items-center justify-between gap-4 py-2.5 text-left hover:text-[#B03236] ${focus}`}>
                <span><span className="block font-serif text-[20px] leading-tight">{p.name}</span><span className="block text-[13.5px] text-[#1c1a17]/80">{p.color}{p.unconfirmed && !owned.includes(keyOf(p)) ? " · by enquiry" : ""}{layout.missing.includes(p) ? ". Not pictured in the locker" : ""}</span></span>
                <span className="shrink-0 text-[14px]">{owned.includes(keyOf(p)) ? "Yours" : money(p.price)}</span></button></li>)}
            </ul>
            {all && !whole && <p className="flex justify-between pt-3 text-[14.5px]"><span>This look</span><span className="tabular-nums">{money(sum(look))}</span></p>}
            <div role="group" aria-label="Locker finish" className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
              {FINISHES.map(f => <button key={f.id} type="button" aria-pressed={f.id === finishId} onClick={() => setFinish(f.id)} className={`flex min-h-11 items-center gap-2.5 text-[14px] ${f.id === finishId ? "text-[#B03236]" : ""} ${focus}`}><span aria-hidden="true" className={`size-6 border-2 ${f.id === finishId ? "border-[#B03236]" : "border-transparent"}`} style={{ backgroundColor: f.wall }} />{f.name}</button>)}
            </div>
          </div>
        </div>
        <div className="shrink-0 border-t border-[#1c1a17]/15 bg-[#f8f4ec] px-5 pt-2.5 pb-[max(.7rem,env(safe-area-inset-bottom))] lg:col-start-2 lg:px-12">
          <p role="status" className={broken || note || said ? "mb-2 text-[14px]" : "sr-only"}>{broken ? "The locker didn’t load. Check your connection." : note || said || (ready ? `${whole ? "The wardrobe" : plate}. ${shown.map(p => `${p.name} in ${p.color}`).join(", ")}` : "")}</p>
          <div className="flex items-center gap-2">
            <div className="mr-auto min-w-0">
              <p className="font-serif text-[26px] leading-none tabular-nums">{money(total)}</p>
              <p className="mt-1 text-[12px] text-[#1c1a17]/75">{all ? `All ${all.length} pieces` : position}</p>
            </div>
            {broken ? <button type="button" onClick={() => setAgain(n => n + 1)} className={primary}>Try again</button> : <>
              {onTurn && !whole && <button type="button" onClick={() => onTurn(1)} className={`${secondary} !px-4`}>{all ? "Next" : "Another"}</button>}
              <button type="button" onClick={onRequest} className={`${primary} !px-5`}>Request</button>
            </>}
          </div>
        </div>
      </div>}
    </dialog>
  );
}
