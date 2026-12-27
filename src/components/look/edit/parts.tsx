"use client";
import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { keyOf, type Candidate } from "@/lib/style-edit";
import type { Ease, Hem, Shoulder } from "@/lib/fit-profile";
import { frameOf } from "./choices";
import styles from "./edit.module.css";

export const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B03236]";
export const primary = `inline-flex min-h-12 items-center justify-center bg-[#B03236] px-6 text-[14px] text-white transition-colors hover:bg-[#1c1a17] disabled:opacity-40 ${focus}`;
export const secondary = `inline-flex min-h-12 items-center justify-center border border-[#1c1a17]/45 px-5 text-[14px] transition-colors hover:border-[#1c1a17] disabled:opacity-40 ${focus}`;
export const quiet = `inline-flex min-h-11 items-center text-[14px] underline decoration-[#1c1a17]/35 underline-offset-[5px] transition-colors hover:text-[#B03236] ${focus}`;

/** A sheet from the foot of the phone, a panel at the side of a desk. */
export function Sheet({ open, title, onClose, children, footer }: { open: boolean; title: string; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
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
  return (
    <dialog ref={ref} aria-label={title} onClose={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none bg-transparent text-[#1c1a17] backdrop:bg-[#1c1a17]/45">
      {open && (
        <div className={`absolute inset-x-0 bottom-0 flex max-h-[90dvh] flex-col bg-[#f8f4ec] lg:inset-y-0 lg:right-0 lg:left-auto lg:max-h-none lg:w-[480px] ${styles.sheet}`}>
          <div className="flex shrink-0 items-center justify-between gap-4 px-5 pt-3 pb-2 lg:px-8 lg:pt-6">
            <h2 className="font-serif text-[28px] leading-none">{title}</h2>
            <button type="button" onClick={onClose} aria-label="Close" className={`-mr-2 grid size-11 place-items-center ${focus}`}><X size={20} strokeWidth={1.4} /></button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 lg:px-8">{children}</div>
          {footer && <div className="shrink-0 border-t border-[#1c1a17]/12 px-5 pt-3 pb-[max(.9rem,env(safe-area-inset-bottom))] lg:px-8">{footer}</div>}
        </div>
      )}
    </dialog>
  );
}

export function PieceImage({ piece, sizes, className = "", alt }: { piece: Candidate; sizes: string; className?: string; alt?: string }) {
  const frame = frameOf(piece.image);
  const style: CSSProperties = { objectPosition: frame.position, transform: frame.zoom === 1 ? undefined : `scale(${frame.zoom})`, transformOrigin: frame.position, filter: frame.whiten ? "brightness(1.035)" : undefined };
  return <Image src={piece.image} alt={alt ?? `${piece.name} in ${piece.colorLabel ?? piece.color}${piece.presentation === "styled" ? ", shown styled" : ""}`} fill sizes={sizes} style={style}
    className={`${frame.mode === "contain" ? `object-contain ${piece.image.startsWith("/house-products/trousers/") ? "" : "mix-blend-multiply"}` : "object-cover"} ${className}`} />;
}

const planOf = (pieces: Candidate[]) => {
  const has = (role: Candidate["role"]) => pieces.some(p => p.role === role);
  return has("layer") && has("accessory") ? styles.p5 : has("layer") ? styles.p4l : has("accessory") ? styles.p4a : styles.p3;
};
/** The composition. Swipe it for another; touch a piece to consider it. */
export function Board({ pieces, awaiting = [], kept = [], onPiece, onSwipe, label }: { pieces: Candidate[]; awaiting?: { role: Candidate["role"]; label: string }[]; kept?: string[]; onPiece?: (p: Candidate) => void; onSwipe?: (direction: 1 | -1) => void; label: string }) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const down = (e: PointerEvent) => { swiped.current = false; start.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY }; };
  const up = (e: PointerEvent) => {
    const s = start.current; start.current = null;
    if (!s || !onSwipe) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.6) { swiped.current = true; onSwipe(dx < 0 ? 1 : -1); }
  };
  return (
    <div role="group" aria-label={label} className={`${styles.board} ${planOf(pieces)}`} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { start.current = null; }}>
      {pieces.map((p, i) => {
        const held = kept.includes(keyOf(p));
        const wide = p.role === "shoe";
        const body = <>
          <PieceImage piece={p} sizes={wide ? "(min-width: 1024px) 60vw, 100vw" : p.role === "layer" || p.role === "bottom" ? "(min-width: 1024px) 32vw, 90vw" : "(min-width: 1024px) 24vw, 50vw"} className="transition-opacity duration-500" />
          <span className="absolute bottom-0 left-0 max-w-full truncate bg-[#f3ede4]/92 px-2.5 py-1.5 text-left text-[11.5px] leading-tight">{held && <span className="text-[#B03236]">Kept · </span>}{p.editionName ?? p.colorLabel ?? p.color}</span>
        </>;
        return onPiece
          ? <button key={keyOf(p)} type="button" style={{ animationDelay: `${i * 60}ms` }} className={`${styles[p.role]} ${styles.settle} block text-left ${focus} focus-visible:z-10 focus-visible:-outline-offset-4`} aria-label={`${p.name} in ${p.colorLabel ?? p.color}. Consider this piece`}
              onClick={() => { if (!swiped.current) onPiece(p); swiped.current = false; }}>{body}</button>
          : <div key={keyOf(p)} style={{ animationDelay: `${i * 60}ms` }} className={`${styles[p.role]} ${styles.settle}`}>{body}</div>;
      })}
      {awaiting.map(a => <div key={a.role} className={`${styles[a.role]} grid place-items-center`}><span className="font-serif text-[20px] text-[#1c1a17]/60">{a.label}</span></div>)}
    </div>
  );
}

/** A tailor's flat, drawn from the client's choices. It shows intent, not a size. */
export function Flat({ shoulder = "natural", ease = "standard", hem = "clean", part = "both", className = "" }: { shoulder?: Shoulder; ease?: Ease; hem?: Hem; part?: "both" | "jacket" | "trouser" | "hem"; className?: string }) {
  const S = { structured: { x: 50, y: 60, body: 43, cuff: 62, drop: 0 }, natural: { x: 47, y: 65, body: 43, cuff: 60, drop: 3 }, relaxed: { x: 55, y: 74, body: 53, cuff: 73, drop: 9 } }[shoulder || "natural"];
  const E = { close: { hip: 43, knee: 34, hem: 27, gap: 6 }, standard: { hip: 46, knee: 42, hem: 37, gap: 5 }, generous: { hip: 50, knee: 52, hem: 51, gap: 4 } }[ease || "standard"];
  const H = { clean: { y: 384, folds: 0 }, half: { y: 394, folds: 1 }, full: { y: 402, folds: 2 } }[hem || "clean"];
  const both = (d: (s: 1 | -1) => string) => `${d(1)} ${d(-1)}`;
  const x = (s: number, n: number) => 120 + s * n;
  const jacket = <g>
    <path fill="#f8f4ec" d={`M${x(-1, 15)} 44 L${x(-1, S.x)} ${S.y} Q${x(-1, S.x + 8)} ${S.y + 14} ${x(-1, S.cuff)} 196 L${x(-1, S.cuff - 17)} 199 L${x(-1, S.body - 2)} ${112 + S.drop} L${x(-1, S.body)} 212 Q120 220 ${x(1, S.body)} 212 L${x(1, S.body - 2)} ${112 + S.drop} L${x(1, S.cuff - 17)} 199 L${x(1, S.cuff)} 196 Q${x(1, S.x + 8)} ${S.y + 14} ${x(1, S.x)} ${S.y} L${x(1, 15)} 44 Q120 50 ${x(-1, 15)} 44Z`} />
    <path strokeWidth=".8" d={both(s => `M${x(s, S.x - 2)} ${S.y} Q${x(s, S.x - 9)} ${S.y + 24} ${x(s, S.body - 2)} ${112 + S.drop}`)} />
    <path strokeWidth=".9" d={`${both(s => `M${x(s, 15)} 44 L${x(s, 27)} 76 L${x(s, 20)} 82 L${x(s, 25)} 88 L120 138`)} M120 138 L120 216`} />
    <path strokeWidth=".7" d={`M${x(-1, 36)} 168 H${x(-1, 12)} V200 H${x(-1, 36)}Z M${x(1, 36)} 168 H${x(1, 12)} V200 H${x(1, 36)}Z`} />
    <circle cx="116" cy="146" r="1.6" fill="currentColor" stroke="none" />
  </g>;
  const trouser = <g>
    <path fill="#f8f4ec" d={`M84 204 H156 L${x(1, E.hip)} 240 L${x(1, E.knee + 6)} 312 L${x(1, E.hem + 8)} ${H.y} L${x(1, E.gap + 4)} ${H.y} L${x(1, E.gap)} 300 L120 254 L${x(-1, E.gap)} 300 L${x(-1, E.gap + 4)} ${H.y} L${x(-1, E.hem + 8)} ${H.y} L${x(-1, E.knee + 6)} 312 L${x(-1, E.hip)} 240Z`} />
    <path strokeWidth=".8" d={`M84 212 H156 M120 212 V254 ${both(s => `M${x(s, 21)} 212 L${x(s, (E.hem + E.gap + 12) / 2)} ${H.y - 4} M${x(s, 28)} 212 L${x(s, 27)} 236`)}`} />
    {H.folds > 0 && <path strokeWidth=".9" d={Array.from({ length: H.folds }, (_, i) => both(s => `M${x(s, E.gap + 6)} ${H.y - 12 - i * 9} Q${x(s, (E.hem + E.gap + 12) / 2)} ${H.y - 5 - i * 9} ${x(s, E.hem + 6)} ${H.y - 14 - i * 9}`)).join(" ")} />}
    <path strokeWidth=".9" fill="#f8f4ec" d={both(s => `M${x(s, E.gap + 6)} ${Math.max(H.y, 388)} L${x(s, E.gap + 6)} 406 Q${x(s, E.gap + 6)} 412 ${x(s, E.gap + 14)} 412 L${x(s, Math.max(E.gap + 32, E.hem + 4))} 412 Q${x(s, Math.max(E.gap + 36, E.hem + 8))} 404 ${x(s, Math.max(E.gap + 26, E.hem - 2))} ${Math.max(H.y, 392)}Z`)} />
  </g>;
  const box = part === "jacket" ? "36 34 168 192" : part === "trouser" ? "50 196 140 222" : part === "hem" ? "58 316 124 102" : "36 34 168 386";
  return <svg viewBox={box} aria-hidden className={`block w-full max-w-full ${className}`} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round">{part !== "jacket" && trouser}{(part === "both" || part === "jacket") && jacket}</svg>;
}

