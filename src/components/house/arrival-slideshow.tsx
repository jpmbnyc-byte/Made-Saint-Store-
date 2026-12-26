"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { collectionSetHref } from "@/lib/collection-sets";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";

const looks = [
  {
    name: "Blazer and Tan Trousers",
    description: "Dark blazer, espresso knit, tan pleats, and Santorini Navy sneakers.",
    alt: "An athlete in a dark blazer and tan trousers steps out of a warmly lit hotel",
    image: "/home/arrival/blazer-and-tan-trousers.webp",
  },
  {
    name: "Artwork Rugby",
    description: "Forest and navy rugby stripes, light-wash denim, and Santorini Navy sneakers.",
    alt: "An athlete in a striped artwork rugby and jeans walks past a brass hotel door",
    image: "/home/arrival/artwork-rugby.webp",
  },
  {
    name: "Navy Piped Set",
    description: "Navy track jacket and trousers with cream piping, worn with navy Runner 02s.",
    alt: "An athlete in a cream-piped navy track set passes a road case by a hotel door",
    image: "/home/arrival/navy-piped-set.webp",
  },
  {
    name: "Ivory Saint Fold",
    description: "Ivory Oxblood Saint Fold track set with cream runners.",
    alt: "An athlete in the ivory color-block Saint Fold set walks past blue arena curtains",
    image: "/home/arrival/ivory-saint-fold.webp",
    setHref: collectionSetHref("saint-fold", "Ivory Oxblood"),
  },
  {
    name: "Open Weave and Charcoal",
    description: "Striped Open Weave Polo, charcoal cuffed trousers, and black-and-ivory Genesis runners.",
    alt: "An athlete in the striped Open Weave Polo and charcoal trousers walks through a red arena corridor",
    image: "/home/arrival/open-weave-and-charcoal.webp",
  },
] as const;

const SLIDE_INTERVAL = 4500;
const controlClass = "grid size-11 shrink-0 place-items-center rounded-full border border-[#f5f0e8]/35 transition-colors hover:border-[#f5f0e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f0e8]";

export function ArrivalSlideshow({ headingLevel: Heading = "h1" }: { headingLevel?: "h1" | "h2" }) {
  const headingId = useId();
  const section = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [hovered, setHovered] = useState(false);
  const look = looks[index];
  const setHref = "setHref" in look ? look.setHref : undefined;

  useEffect(() => {
    const target = section.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPlaying(!motion.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    if (target) observer.observe(target);
    updateMotion();
    updateVisibility();
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing || !inView || !pageVisible || hovered) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % looks.length), SLIDE_INTERVAL);
    return () => window.clearInterval(timer);
  }, [playing, inView, pageVisible, hovered]);

  function moveBy(step: number) {
    setPlaying(false);
    setIndex((current) => (current + step + looks.length) % looks.length);
  }

  return (
    <section
      ref={section}
      id="arrival-looks"
      aria-labelledby={headingId}
      aria-roledescription="carousel"
      className="scroll-mt-28 bg-[#1c1a17] text-[#f5f0e8]"
      onFocusCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && event.target.matches(":focus-visible")) setPlaying(false);
      }}
    >
      <div className="mx-auto max-w-[1600px]">
        <div
          className="relative mx-auto aspect-[3/2] max-h-[74svh] overflow-hidden bg-[#161513]"
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
          onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
        >
          {looks.map((item, position) => (
            <div
              key={item.image}
              aria-hidden={index !== position}
              className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${index === position ? "opacity-100" : "opacity-0"}`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                priority={position === 0}
                sizes="min(100vw, 111svh, 1600px)"
                className="object-contain"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-5 px-5 py-6 md:flex-row md:items-end md:px-10 md:py-8 xl:px-12">
          <div>
            <Heading id={headingId} className="mb-3 text-[11px] font-medium tracking-[0.2em] text-[#f5f0e8]/75 uppercase">Arrival looks</Heading>
            <div aria-live={playing ? "off" : "polite"} aria-atomic="true">
              <h2 className="font-serif text-[clamp(2rem,4vw,3.75rem)] leading-none tracking-[-0.025em]">{look.name}</h2>
              <p className="mt-3 text-sm text-[#f5f0e8]/80">{look.description}</p>
            </div>
            <Link href={setHref ?? "/collection"} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f0e8]">
              {setHref ? "Explore the Saint Fold set" : "Explore the collection"}<ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-white/20 pt-4 md:border-0 md:pt-0">
            <button type="button" className={controlClass} onClick={() => moveBy(-1)} aria-label="Previous look">
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <span className="min-w-12 text-center text-xs tabular-nums" aria-label={`Look ${index + 1} of ${looks.length}`}>
              {String(index + 1).padStart(2, "0")} / {String(looks.length).padStart(2, "0")}
            </span>
            <button type="button" className={controlClass} onClick={() => moveBy(1)} aria-label="Next look">
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
            <button type="button" className={`${controlClass} ml-auto`} onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
              {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
