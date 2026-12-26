"use client";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { formatCollectionPrice as money } from "@/lib/launch-assortment";
import { FINISHES, layoutLocker, LOCKER, paintLocker } from "@/lib/locker/locker";
import { keyOf, type Candidate } from "@/lib/style-edit";
import { focus, primary, secondary } from "./parts";

/** The composed look, hung as a set. Tap a piece to change it; the locker rehangs itself. */
export function LockerRoom({ open, look, owned, plate, position, onPiece, onAnother, onClose }: { open: boolean; look: Candidate[]; owned: string[]; plate: string; position: string; onPiece: (key: string) => void; onAnother?: () => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null), canvas = useRef<HTMLCanvasElement>(null), title = useRef<HTMLHeadingElement>(null);
  const [finishId, setFinish] = useState("limestone");
  const [drawn, setDrawn] = useState("");
  const [failed, setFailed] = useState("");
  const [again, setAgain] = useState(0);
  const [note, setNote] = useState("");
  const finish = FINISHES.find(f => f.id === finishId)!, layout = layoutLocker(look);
  const key = JSON.stringify([look.map(keyOf), finishId, plate]), ready = drawn === key, broken = failed === key;
  const total = look.reduce((n, p) => n + (owned.includes(keyOf(p)) ? 0 : p.price), 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
    if (!open) { setDrawn(""); return; }
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = before; };
  }, [open]);
  useEffect(() => {
    if (!open || !canvas.current) return;
    let live = true;
    setFailed(""); setNote("");
    const font = title.current ? getComputedStyle(title.current).fontFamily : "Georgia, serif";
    paintLocker(canvas.current, look, finish, plate, font, () => live).then(ok => { if (ok && live) setDrawn(key); }).catch(() => { if (live) setFailed(key); });
    return () => { live = false; };
    // key names every choice the picture depends on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, key, again]);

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
        <button type="button" onClick={onClose} aria-label="Close" className={`absolute top-3 right-3 z-20 grid size-11 place-items-center bg-[#f8f4ec] ${focus}`}><X size={20} strokeWidth={1.4} /></button>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:contents">
          <div className="bg-[#e4dccf] lg:row-span-2 lg:grid lg:h-full lg:place-items-center lg:p-8">
            <div className="relative mx-auto aspect-[10/17] w-full max-w-[calc(84dvh*10/17)] lg:max-w-[calc((100dvh-4rem)*10/17)] lg:shadow-[0_24px_60px_rgba(28,20,12,.28)]">
              <canvas ref={canvas} width={LOCKER.w} height={LOCKER.h} aria-hidden="true" className={`absolute inset-0 size-full transition-opacity duration-300 motion-reduce:transition-none ${drawn ? "opacity-100" : "opacity-0"}`} />
              <ul aria-label="Pieces in the locker">
                {layout.hung.map(p => <li key={keyOf(p.piece)}><button type="button" onClick={() => onPiece(keyOf(p.piece))} aria-label={`${p.piece.name}, ${p.piece.color}. Change it`} className={`absolute min-h-11 min-w-11 ${focus} focus-visible:-outline-offset-2`} style={{ left: pct(p.x, LOCKER.w), ...(p.how === "stand" ? { bottom: pct(LOCKER.h - p.y - p.h, LOCKER.h) } : { top: pct(p.y, LOCKER.h) }), width: pct(p.w, LOCKER.w), height: pct(p.h, LOCKER.h) }} /></li>)}
              </ul>
            </div>
          </div>
          <div className="px-5 pt-6 pb-6 lg:overflow-y-auto lg:px-12 lg:pt-14">
            <h2 ref={title} className="pr-12 font-serif text-[34px] leading-none lg:text-[52px]">Fit Locker</h2>
            <p className="mt-2 text-[14px] text-[#1c1a17]/80">{position}. Tap a piece to change it.</p>
            <ul className="mt-4 divide-y divide-[#1c1a17]/12 border-y border-[#1c1a17]/12">
              {look.map(p => <li key={keyOf(p)}><button type="button" onClick={() => onPiece(keyOf(p))} className={`flex min-h-14 w-full items-center justify-between gap-4 py-2.5 text-left hover:text-[#B03236] ${focus}`}>
                <span><span className="block font-serif text-[20px] leading-tight">{p.name}</span><span className="block text-[13.5px] text-[#1c1a17]/80">{p.color}{layout.missing.includes(p) ? ". Not pictured in the locker" : ""}</span></span>
                <span className="shrink-0 text-[14px]">{owned.includes(keyOf(p)) ? "Yours" : money(p.price)}</span></button></li>)}
            </ul>
            <p className="flex justify-between py-3 text-[14.5px]"><span>Together</span><span>{money(total)}</span></p>
            <div role="group" aria-label="Locker finish" className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
              {FINISHES.map(f => <button key={f.id} type="button" aria-pressed={f.id === finishId} onClick={() => setFinish(f.id)} className={`flex min-h-11 items-center gap-2.5 text-[14px] ${f.id === finishId ? "text-[#B03236]" : ""} ${focus}`}><span aria-hidden="true" className={`size-6 border-2 ${f.id === finishId ? "border-[#B03236]" : "border-transparent"}`} style={{ backgroundColor: f.wall }} />{f.name}</button>)}
            </div>
          </div>
        </div>
        <div className="shrink-0 border-t border-[#1c1a17]/15 bg-[#f8f4ec] px-5 pt-3 pb-[max(.9rem,env(safe-area-inset-bottom))] lg:col-start-2 lg:px-12">
          <p role="status" className={broken || note ? "mb-2 text-[14px]" : "sr-only"}>{broken ? "The locker didn’t load. Check your connection." : note || (ready ? `${plate}. ${look.map(p => `${p.name} in ${p.color}`).join(", ")}` : "")}</p>
          <div className="flex gap-2">
            {onAnother && <button type="button" onClick={onAnother} className={`${secondary} flex-1`}>Another look</button>}
            {broken ? <button type="button" onClick={() => setAgain(n => n + 1)} className={`${primary} flex-1`}>Try again</button>
              : <button type="button" disabled={!ready} onClick={save} className={`${primary} flex-1`}>Save the picture</button>}
          </div>
        </div>
      </div>}
    </dialog>
  );
}
