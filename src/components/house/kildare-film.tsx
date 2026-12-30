"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export function KildareFilm({ slug }: { slug: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  const home = slug === "atelier";
  const title = home ? "Kildare · Natural Oak · Photographic study" : "The removable lining · Illustrated guide";
  return (
    <>
      <button type="button" aria-haspopup="dialog" aria-label={`Play ${title}, 18 seconds`}
        onClick={() => { setPlaying(true); dialog.current?.showModal(); }}
        className={home ? "relative flex aspect-[4/3] w-[39%] shrink-0 items-center justify-center overflow-hidden bg-stone-800 text-white" : "mb-5 inline-flex min-h-11 items-center gap-3 border-y border-current/20 py-2 text-sm"}>
        {home && <Image src="/films/kildare/atelier.webp" alt="" fill sizes="(max-width:768px) 39vw, 300px" className="object-cover brightness-90" />}
        <span aria-hidden="true" className={home ? "relative grid size-11 place-items-center rounded-full border border-white bg-black/30" : ""}>
          <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor"><path d="M2 1v14l11-7z"/></svg>
        </span>
        {home ? <span className="absolute bottom-1 right-2 text-xs drop-shadow-md">0:18</span> : "Watch how the lining comes out · 0:18"}
      </button>
      <dialog ref={dialog} aria-label={title} className="fixed inset-0 m-auto max-h-[98dvh] w-fit max-w-[96vw] bg-[#171614] p-0 text-white backdrop:bg-black/80"
        onClose={() => setPlaying(false)} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        <div className="flex items-center justify-between gap-2 pl-3 text-xs">
          <span>{title}</span>
          <button type="button" aria-label="Close film" className="size-11 text-2xl" onClick={() => dialog.current?.close()}>×</button>
        </div>
        {playing && <video src={`/films/kildare/${slug}.mp4`} aria-label={title} autoPlay muted playsInline controls
          className="block aspect-[9/16] h-[min(84dvh,167vw)] w-auto max-w-full bg-black" />}
        <a href={`/films/kildare/${slug}.mp4`} className="block py-2 text-center text-xs underline underline-offset-2">Open video</a>
      </dialog>
    </>
  );
}
