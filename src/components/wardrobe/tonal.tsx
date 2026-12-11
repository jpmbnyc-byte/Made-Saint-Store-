"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play, X } from "lucide-react";
import { LAUNCH_SUIT_COLORS, TONAL_LAUNCH_ASSETS } from "@/lib/launch-assortment";

export const TONAL_COLORS = LAUNCH_SUIT_COLORS;
const launchPath = TONAL_LAUNCH_ASSETS;

const launchViews = {
  carbon: {
    desktop: `${launchPath}carbon-hero-desktop.webp`,
    mobile: `${launchPath}carbon-look-mobile.webp`,
    back: `${launchPath}carbon-plain-back-detail.webp`,
  },
  olive: {
    desktop: `${launchPath}olive-hero-desktop.webp`,
    mobile: `${launchPath}olive-look-mobile.webp`,
    back: `${launchPath}olive-plain-back-detail.webp`,
  },
};

const editorialViews = TONAL_COLORS.map(({ id }) => launchViews[id]);

const stylingStudies: readonly { title: string; src: string; alt: string; backArtwork?: string }[] = [
  {
    title: "Olive, with butter",
    src: `${launchPath}olive-butter-roll-neck-sling.webp`,
    alt: "Olive jacket and trousers styled with a butter roll neck and crescent sling",
  },
  {
    title: "Graphite and crushed nylon",
    src: `${launchPath}graphite-roll-neck-crushed-nylon.webp`,
    alt: "Graphite roll neck styled with black crushed-nylon trousers",
  },
  {
    title: "St Gabriel in washed indigo",
    src: `${launchPath}st-gabriel-denim-on-model.webp`,
    alt: "Front of the St Gabriel washed-indigo denim jacket styled with dark trousers",
    backArtwork: `${launchPath}st-gabriel-back-art-reference.webp`,
  },
];

const INTERVAL = 8000;

function Icon({ as: Component }: { as: typeof ArrowLeft }) {
  return <Component size={25} strokeWidth={1} aria-hidden="true" />;
}

function Swatches({ index, onSelect }: { index: number; onSelect: (index: number) => void }) {
  return (
    <div className="swatches" role="group" aria-label="Choose a colorway">
      {TONAL_COLORS.map((color, i) => (
        <button
          key={color.id}
          type="button"
          className={`swatch${i === index ? " selected" : ""}`}
          aria-label={`${color.name}, ${color.description}`}
          aria-pressed={i === index}
          title={color.name}
          onClick={() => onSelect(i)}
        >
          <span style={{ backgroundColor: color.hex }} />
        </button>
      ))}
    </div>
  );
}

export function TonalSlideshow({ onIndex, onRequest }: { onIndex?: (index: number) => void; onRequest: (index: number) => void }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [showBack, setShowBack] = useState(false);
  const [assetsReady, setAssetsReady] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const touch = useRef<[number, number] | null>(null);
  const elapsedRef = useRef(0);
  const onIndexRef = useRef(onIndex);
  onIndexRef.current = onIndex;
  const color = TONAL_COLORS[index];
  const views = editorialViews[index];
  const backView = showBack ? views.back : undefined;
  const active = playing && !hovered && !pageHidden && !detailOpen && assetsReady;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const off = new URLSearchParams(window.location.search).get("autoplay") === "off";
    if (!reduce && !off) setPlaying(true);
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    let pending = editorialViews.length;
    for (const item of editorialViews) {
      const image = new Image();
      const done = () => {
        pending -= 1;
        if (pending === 0) setAssetsReady(true);
      };
      image.onload = done;
      image.onerror = done;
      image.src = mobile ? item.mobile : item.desktop;
    }
    const change = () => setPageHidden(document.hidden);
    document.addEventListener("visibilitychange", change);
    return () => document.removeEventListener("visibilitychange", change);
  }, []);

  useEffect(() => {
    onIndexRef.current?.(index);
  }, [index]);

  useEffect(() => {
    if (!active) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const next = elapsedRef.current + (now - last);
      last = now;
      if (next >= INTERVAL) {
        elapsedRef.current = 0;
        setElapsed(0);
        setIndex((value) => (value + 1) % TONAL_COLORS.length);
      } else {
        elapsedRef.current = next;
        setElapsed(next);
      }
    }, 80);
    return () => window.clearInterval(timer);
  }, [active]);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (detailOpen) {
      if (!node.open) node.showModal();
      document.body.style.overflow = "hidden";
    } else if (node.open) {
      node.close();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [detailOpen]);

  function select(value: number) {
    setIndex((value + TONAL_COLORS.length) % TONAL_COLORS.length);
    setShowBack(false);
    elapsedRef.current = 0;
    setElapsed(0);
    setPlaying(false);
  }

  function openDetails(event: React.MouseEvent<HTMLButtonElement>) {
    opener.current = event.currentTarget;
    setShowBack(false);
    setPlaying(false);
    setDetailOpen(true);
  }

  function closeDetails() {
    dialog.current?.close();
    setDetailOpen(false);
    opener.current?.focus({ preventScroll: true });
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (detailOpen) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      select(index + 1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      select(index - 1);
    }
    if (event.key === "Home") {
      event.preventDefault();
      select(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      select(TONAL_COLORS.length - 1);
    }
  }

  return (
    <>
      <section id="style" className="ms-tonal scroll-mt-28" aria-labelledby="tonal-title" aria-roledescription="carousel" onKeyDown={onKeyDown}>
        <div className="mx-auto max-w-[1100px] px-5 pb-6 pt-10 md:px-8 md:pb-8 md:pt-12">
          <p className="text-[11px] tracking-[0.22em] text-[#8d7349] uppercase">Step 03 · Color</p>
          <h2 id="tonal-title" className="ms-title mt-3">The Tonal Collection</h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#1c1a17]/70">
            The signature leisure suit in Carbon and Olive. Explore the cut and finish, then choose your jacket and trouser separately.
          </p>
          <Link href="/collection#tonal-launch" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">Explore the signature suit</Link>
        </div>
        <div
          className="hero"
          aria-label={`${color.name} editorial`}
          onTouchStart={(event) => {
            touch.current = [event.touches[0].clientX, event.touches[0].clientY];
          }}
          onTouchEnd={(event) => {
            if (!touch.current || detailOpen) return;
            const dx = event.changedTouches[0].clientX - touch.current[0];
            const dy = event.changedTouches[0].clientY - touch.current[1];
            if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) select(index + (dx < 0 ? 1 : -1));
            touch.current = null;
          }}
        >
          <button type="button" className="photography" aria-label={`Open ${color.name} study`} onClick={openDetails}>
            {TONAL_COLORS.map((item, i) => {
              const frame = editorialViews[i];
              return (
                <picture key={item.id}>
                  <source media="(max-width: 760px)" srcSet={frame.mobile} />
                  <img
                    className={`editorial-photo${i === index ? " is-visible" : ""} launch-photo`}
                    src={frame.desktop}
                    alt={i === index ? `${item.name} collared jacket and pleated trousers` : ""}
                    aria-hidden={i !== index}
                    draggable={false}
                  />
                </picture>
              );
            })}
          </button>
          <div className="editorial-copy">
            <p className="eyebrow">The signature leisure suit</p>
            <p className="editorial-headline">Made for<br className="hidden min-[761px]:inline"/> the everyday.</p>
            <button className="explore" type="button" onClick={openDetails}>
              <span>Explore {color.name}</span>
              <Icon as={ArrowRight} />
            </button>
          </div>
        </div>
        <div id="colors" className="control-rail scroll-mt-28" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
          <div className="color-caption" aria-live={playing ? "off" : "polite"}>
            <strong>{color.name}</strong>
            <span> / </span>
            <span>{color.description}</span>
          </div>
          <Swatches index={index} onSelect={select} />
          <nav className="slide-navigation" aria-label="Slideshow navigation">
            <button type="button" className="icon-button" aria-label="Previous colorway" onClick={() => select(index - 1)}>
              <Icon as={ArrowLeft} />
            </button>
            <span className="slide-counter" aria-live={playing ? "off" : "polite"}>
              {String(index + 1).padStart(2, "0")} / {String(TONAL_COLORS.length).padStart(2, "0")}
            </span>
            <button type="button" className="icon-button" aria-label="Next colorway" onClick={() => select(index + 1)}>
              <Icon as={ArrowRight} />
            </button>
          </nav>
          <div className="playback">
            <button
              type="button"
              className="icon-button"
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              onClick={() => {
                setPlaying((value) => !value);
                setHovered(false);
              }}
            >
              {playing ? <Pause size={23} strokeWidth={1} aria-hidden="true" /> : <Play size={23} strokeWidth={1} aria-hidden="true" />}
            </button>
            <div
              className="progress"
              role="progressbar"
              aria-label="Time until next colorway"
              aria-valuenow={Math.min(100, Math.round((elapsed / INTERVAL) * 100))}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span style={{ transform: `scaleX(${Math.min(1, elapsed / INTERVAL)})` }} />
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-[1100px] border-t border-[#1c1a17]/10 px-5 py-12 md:px-8 md:py-16">
          <h3 className="ms-title">The styling edit</h3>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-[#1c1a17]/70">
            On-model styling visualizations. Fit, branding and garment details are illustrative.
          </p>
          <div className="mt-7 grid gap-8 sm:grid-cols-3 sm:gap-5">
            {stylingStudies.map(({ title, src, alt, backArtwork }) => (
              <figure key={title}>
                <img src={src} alt={alt} width={1122} height={1402} loading="lazy" className="h-auto w-full bg-[#e7ddcf]" />
                <figcaption className="mt-3 font-serif text-xl">{title}</figcaption>
                {backArtwork && (
                  <details className="mt-2 text-sm">
                    <summary className="w-fit cursor-pointer underline underline-offset-4">View the original back artwork</summary>
                    <img src={backArtwork} alt="Original St Gabriel back artwork on washed indigo denim" width={645} height={605} loading="lazy" className="mt-3 h-auto w-full bg-[#e7ddcf]" />
                  </details>
                )}
              </figure>
            ))}
          </div>
        </div>
      </section>
      <dialog
        ref={dialog}
        className="ms-tonal-dialog"
        onCancel={(event) => {
          event.preventDefault();
          closeDetails();
        }}
        onClick={(event) => {
          if (event.target === dialog.current) closeDetails();
        }}
        aria-labelledby="tonal-detail-title"
      >
        <div className="detail-layout">
          <div className="detail-media">
            <div className="detail-image launch-detail">
              <img
                src={backView ?? views.mobile}
                alt={backView ? `${color.name} jacket collar and plain back detail` : `${color.name} collared jacket and pleated trousers`}
              />
              <div className="view-switch" role="group" aria-label="Jacket view">
                <button type="button" aria-pressed={!showBack} onClick={() => setShowBack(false)}>Front</button>
                <button type="button" aria-pressed={showBack} onClick={() => setShowBack(true)}>Back detail</button>
              </div>
            </div>
          </div>
          <div className="detail-copy">
            <button className="icon-button close-dialog" type="button" aria-label="Close collection details" onClick={closeDetails}>
              <Icon as={X} />
            </button>
            <p className="eyebrow">The Tonal Collection</p>
            <h2 id="tonal-detail-title">{color.name}</h2>
            <p className="detail-shade">{color.description}</p>
            <p className="detail-description">
              A clean collared jacket and considered pleat, developed for an athletic tall physique — longer sleeve and rise, structured shoulder, tailored through the leg.
            </p>
            <Swatches index={index} onSelect={select} />
            <dl>
              <div>
                <dt>Silhouette</dt>
                <dd>Collared jacket and pleated trouser</dd>
              </div>
              <div>
                <dt>Fit</dt>
                <dd>Athletic tall · structured shoulder · tailored ease</dd>
              </div>
              <div>
                <dt>Detail</dt>
                <dd>Tonal chest signature · plain back</dd>
              </div>
              <div>
                <dt>Cloth</dt>
                <dd>Proposed textured wool, silk and cashmere.</dd>
              </div>
            </dl>
            <button
              className="back-to-collection"
              type="button"
              onClick={() => {
                closeDetails();
                onRequest(index);
              }}
            >
              Carry {color.name} into enquiry
              <Icon as={ArrowRight} />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
