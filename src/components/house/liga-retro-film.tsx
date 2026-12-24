"use client";

import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LIGA_RETRO_PATH } from "@/lib/liga-retro";

const FILM = "/liga-retro/film";

/** Silent film, full width. Nothing downloads until it is near, and it only plays while it can be seen. */
export function LigaRetroFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  /** The visitor's own choice wins over autoplay. Reduced motion starts as paused. */
  const paused = useRef(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    paused.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !paused.current) start();
      else element.pause();
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function start() {
    const element = video.current;
    if (!element) return;
    if (!element.src) element.src = `${FILM}/${matchMedia("(min-width: 768px)").matches ? "wide" : "tall"}.mp4`;
    // A phone in low-power mode may refuse; the still and the play button remain.
    element.play().catch(() => {});
  }

  function toggle() {
    paused.current = playing;
    if (playing) video.current?.pause();
    else start();
  }

  return (
    <section aria-labelledby="liga-retro-film" className="bg-[#0f0e0d] text-[#f5f0e8]">
      <div className="relative mx-auto aspect-[9/16] w-full max-w-[1920px] md:aspect-video">
        <picture>
          <source media="(min-width: 768px)" srcSet={`${FILM}/wide.webp`} />
          <img src={`${FILM}/tall.webp`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </picture>
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          aria-label="Silent film: six Liga Retro jerseys arrive over six washes of denim, then Saint Michael with the words Once sinner. Made Saint."
          onPlaying={() => { setPlaying(true); setStarted(true); }}
          onPause={() => setPlaying(false)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${started ? "opacity-100" : "opacity-0"}`}
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause film" : "Play film"}
          className="absolute right-3 bottom-3 inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-[#0f0e0d]/55 hover:bg-[#0f0e0d]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f0e8] md:right-6 md:bottom-6"
        >
          {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
        </button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-1 px-5 py-4 md:px-9 md:py-5">
        <h2 id="liga-retro-film" className="font-serif text-2xl italic md:text-3xl">Liga Retro, with coloured denim</h2>
        <Link href={LIGA_RETRO_PATH} className="inline-flex min-h-11 items-center font-sans text-sm underline underline-offset-4 hover:no-underline">See the six jerseys</Link>
      </div>
    </section>
  );
}
