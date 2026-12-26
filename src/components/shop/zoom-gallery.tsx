"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { isCutout } from "@/lib/footwear-cutouts";

export type GalleryImage = { src: string; alt: string; label?: string; /** Per-image aspect ratio, e.g. "16 / 9"; defaults to the gallery aspect. */ aspect?: string; detail?: { src: string; x: number; y: number } };

const ZOOM = 2.5;

/**
 * Product imagery as a vertical scroll of full-width images. Tapping an image opens a
 * full-screen viewer at that image; in the viewer, tapping zooms in at the tapped point,
 * moving the pointer (or dragging on touch) pans, and tapping again zooms out.
 */
export function ZoomGallery({
  images,
  productName,
  aspect = "4 / 5",
  fit = "contain",
  background = "#ece3d5",
  viewerBackground,
  id,
  compact = false,
  singlePreview = false,
  thumbnailRail = false,
  footwearMobile = false,
  preserveOriginal = false,
}: {
  images: GalleryImage[];
  productName: string;
  aspect?: string;
  fit?: "contain" | "cover";
  background?: string;
  viewerBackground?: string;
  id?: string;
  compact?: boolean;
  singlePreview?: boolean;
  thumbnailRail?: boolean | "editorial";
  /** Unified footwear navigation: swipe on mobile, sticky image rail on desktop. */
  footwearMobile?: boolean;
  preserveOriginal?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const [selected, setSelected] = useState(0);
  const viewControls = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const imageList = useRef<HTMLUListElement>(null);
  const gesture = useRef<{x: number; y: number} | null>(null);
  const lastSwipe = useRef(0);
  const footwearRail = footwearMobile && !singlePreview && images.length > 1;
  const showThumbnails = (footwearRail || (thumbnailRail && compact)) && !singlePreview && images.length > 1;

  // On desktop, the selected thumbnail follows the image being inspected in the stacked gallery.
  useEffect(() => {
    if (!footwearRail) return;
    let frame = 0;
    function update() {
      if (!matchMedia("(min-width: 1024px)").matches) return;
      const list = imageList.current;
      if (!list) return;
      const center = Math.max(120, window.innerHeight * 0.48);
      const items = [...list.querySelectorAll<HTMLElement>("[data-gallery-index]")];
      const visible = items.filter(el => { const r = el.getBoundingClientRect(); return r.bottom > 100 && r.top < window.innerHeight; });
      if (!visible.length) return;
      const closest = visible.reduce((a,b) => {
        const distance = (el: HTMLElement) => Math.abs(el.getBoundingClientRect().top + el.offsetHeight / 2 - center);
        return distance(a) < distance(b) ? a : b;
      });
      const next = Number(closest.dataset.galleryIndex);
      setSelected(next);
      const rail = viewControls.current;
      const thumb = rail?.querySelectorAll("button")[next];
      if (rail && thumb && (thumb.offsetTop < rail.scrollTop || thumb.offsetTop + thumb.offsetHeight > rail.scrollTop + rail.clientHeight)) {
        rail.scrollTo({ top: Math.max(0, thumb.offsetTop - rail.clientHeight / 2), behavior: "auto" });
      }
    }
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, [footwearRail]);

  if (images.length === 0) return null;

  function chooseView(index: number) {
    const next = Math.max(0, Math.min(images.length - 1, index));
    setSelected(next);
    if (footwearRail && matchMedia("(min-width: 1024px)").matches) {
      imageList.current?.querySelector<HTMLElement>(`[data-gallery-index="${next}"]`)?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      return;
    }
    const rail = viewControls.current;
    const thumb = rail?.querySelectorAll("button")[next];
    if (rail && thumb) rail.scrollTo({ left: rail.scrollLeft + thumb.getBoundingClientRect().left - rail.getBoundingClientRect().left - (rail.clientWidth - thumb.clientWidth) / 2, behavior: "auto" });
  }
  function stepView(step: number) { chooseView(selected + step); }
  const editorialRail = thumbnailRail === "editorial";
  const railColumns = editorialRail ? "lg:grid-cols-[clamp(76px,10.6vw,124px)_minmax(0,1fr)]" : "lg:grid-cols-[76px_minmax(0,1fr)]";
  const railHeight = editorialRail ? "lg:max-h-[min(75svh,800px)]" : "lg:max-h-[min(71svh,720px)]";

  return (
    <div id={id} className={`min-w-0 scroll-mt-36 md:scroll-mt-28 ${showThumbnails ? `lg:grid lg:items-start lg:gap-4 ${railColumns}` : ""}`}>
      <ul ref={imageList} onTouchStart={event => { if (footwearRail) gesture.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }} onTouchEnd={event => { const start = gesture.current; gesture.current = null; if (!start || !footwearRail || matchMedia("(min-width: 1024px)").matches) return; const t = event.changedTouches[0]; const dx = t.clientX - start.x; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(t.clientY - start.y) * 1.4) { lastSwipe.current = Date.now(); stepView(dx < 0 ? 1 : -1); } }} className={`space-y-2 ${footwearRail ? "touch-pan-y" : ""} ${showThumbnails ? "lg:col-start-2 lg:row-start-1" : ""}`} aria-label={`${productName} images`}>
        {images.map((image, index) => (singlePreview ? index === 0 : footwearRail || !compact || selected === index) && (
          <li key={`${image.src}-${index}`} data-gallery-index={index} className={`relative scroll-mt-32 ${footwearRail && selected !== index ? "hidden lg:block" : ""}`}>
            <button
              type="button"
              onClick={(event) => { if (Date.now() - lastSwipe.current < 300) return; opener.current = event.currentTarget; setOpen(index); }}
              aria-label={`View ${image.label ?? image.alt} full screen`}
              className={`group relative mx-auto block w-full cursor-zoom-in overflow-hidden ${showThumbnails ? railHeight : ""} ${image.src.startsWith("/footwear/cut/1212/") ? "max-w-[543px]" : ""}`}
              style={{ aspectRatio: image.aspect ?? aspect, background }}
            >
              <Image
                fill
                unoptimized={preserveOriginal || image.src.startsWith("/footwear/lineup/")}
                sizes="(min-width: 1440px) 800px, (min-width: 1024px) 55vw, calc(100vw - 40px)"
                src={image.src}
                alt={image.alt}
                loading={index === 0 ? "eager" : "lazy"}
                className={`h-full w-full ${fit === "cover" && !isCutout(image.src) ? "object-cover" : "object-contain"}`}
              />
              <span className="pointer-events-none absolute right-3 bottom-3 bg-[#f6f2eb]/90 px-2 py-1.5 text-[10px] tracking-[0.16em] text-[#352a23] uppercase opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
                Zoom
              </span>
            </button>
            {image.detail ? (
              <button
                type="button"
                aria-label="Explore the rear detail"
                title="Explore the rear detail"
                style={{ left: `${image.detail.x}%`, top: `${image.detail.y}%` }}
                onClick={() => {
                  const detail = images.findIndex((frame) => frame.src === image.detail?.src);
                  if (detail >= 0) {
                    chooseView(detail);
                    viewControls.current?.querySelectorAll("button")[detail]?.focus({ preventScroll: true });
                  }
                }}
                className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B03236]"
              >
                <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-[#f5f0e8] text-[#1c1a17] ring-1 ring-black/25">+</span>
              </button>
            ) : null}
          </li>
        ))}
      </ul>
      {footwearMobile && !singlePreview && images.length > 1 && <div className="mt-2 flex items-center justify-between gap-1 lg:hidden" aria-label="Image navigation">
        <button type="button" aria-label="Previous image" disabled={selected === 0} onClick={() => stepView(-1)} className="min-h-11 min-w-11 border border-black/15 disabled:opacity-30">←</button>
        <button type="button" onClick={event => { opener.current = event.currentTarget; setOpen(selected); }} className="min-h-11 px-2 text-sm underline underline-offset-4">View all {images.length} images · {selected + 1}/{images.length}</button>
        <button type="button" aria-label="Next image" disabled={selected === images.length - 1} onClick={() => stepView(1)} className="min-h-11 min-w-11 border border-black/15 disabled:opacity-30">→</button>
      </div>}
      {(compact || footwearRail) && !singlePreview && images.length > 1 ? (
        <div
          ref={viewControls}
          className={showThumbnails
            ? `mt-3 flex gap-2 overflow-x-auto p-1 lg:col-start-1 lg:row-start-1 lg:flex-col lg:overflow-y-auto ${footwearRail ? "lg:sticky lg:top-28 lg:self-start" : ""} ${editorialRail ? "lg:mt-10" : "lg:mt-0"} ${railHeight}`
            : "mt-3 flex flex-wrap gap-2"}
          aria-label="Product views"
          role="group"
        >
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              aria-pressed={selected === index}
              onClick={() => chooseView(index)}
              className={`min-h-11 shrink-0 border transition-colors ${showThumbnails ? "relative size-15 overflow-hidden lg:size-auto lg:aspect-square" : "px-3 text-xs"} ${selected === index ? "border-[#B03236] text-[#B03236]" : "border-black/20 hover:border-black/60"}`}
              style={showThumbnails ? { background } : undefined}
            >
              {(showThumbnails) && <Image src={image.src} alt="" fill unoptimized={preserveOriginal} sizes={editorialRail ? "(min-width: 1024px) 124px, 60px" : "72px"} className="object-contain" />}
              {showThumbnails ? <span className="sr-only">{image.label ?? image.alt}</span> : image.label}
            </button>
          ))}
        </div>
      ) : null}
      {open !== null ? <ZoomViewer images={images} start={open} productName={productName} background={viewerBackground} footwearMobile={footwearMobile} onClose={() => { setOpen(null); opener.current?.focus({ preventScroll: true }); }} /> : null}
    </div>
  );
}

export function ZoomViewer({
  images,
  start,
  productName,
  background,
  footwearMobile,
  onClose,
}: {
  images: GalleryImage[];
  start: number;
  productName: string;
  background?: string;
  footwearMobile: boolean;
  onClose: () => void;
}) {
  const viewer = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useState(start);
  const [zoomed, setZoomed] = useState<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  function moveTo(index: number) {
    const next = Math.max(0, Math.min(images.length - 1, index));
    setZoomed(null); setCurrent(next);
    if (footwearMobile && matchMedia("(min-width: 768px)").matches) scroller.current?.querySelector<HTMLElement>(`[data-index="${next}"]`)?.scrollIntoView({ block: "start", behavior: "instant" });
  }
  function move(step: number) { moveTo(current + step); }

  // Lock page scroll, start at the tapped image, focus the close button.
  useEffect(() => {
    const y = window.scrollY;
    const { style } = document.body;
    style.position = "fixed";
    style.top = `-${y}px`;
    style.left = "0";
    style.right = "0";
    style.overflow = "hidden";
    if (!footwearMobile || !matchMedia("(max-width: 767px)").matches) scroller.current?.querySelector<HTMLElement>(`[data-index="${start}"]`)?.scrollIntoView({ block: "start" });
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      style.position = "";
      style.top = "";
      style.left = "";
      style.right = "";
      style.overflow = "";
      window.scrollTo(0, y);
    };
  }, [start, footwearMobile]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Tab" && viewer.current) {
        const controls = [...viewer.current.querySelectorAll<HTMLElement>("button:not([disabled]), [tabindex='0']")];
        const first = controls[0];
        const last = controls.at(-1);
        if (first && last && (!viewer.current.contains(document.activeElement)
          || (event.shiftKey ? document.activeElement === first : document.activeElement === last))) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        }
      }
      if (event.key !== "Escape") return;
      if (zoomed !== null) setZoomed(null);
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed, onClose]);

  // Track which image is in view for the counter.
  useEffect(() => {
    const root = scroller.current;
    if (!root) return;
    if (footwearMobile && matchMedia("(max-width: 767px)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { root, threshold: 0.55 },
    );
    root.querySelectorAll("[data-index]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [footwearMobile]);

  return (
    <div ref={viewer} role="dialog" aria-modal="true" aria-label={`${productName} images`} className={`fixed inset-0 z-[100] bg-[#f6f2eb] ${footwearMobile ? "max-md:h-dvh" : ""}`} style={{ background }}>
      <div className={`pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-4 py-3 md:px-6 ${footwearMobile ? "max-md:pt-[max(12px,env(safe-area-inset-top))]" : ""}`}>
        <span className="pointer-events-auto bg-[#f6f2eb]/85 px-2 py-1 text-[11px] tracking-[0.16em] text-[#352a23] tabular-nums">
          {String(current + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </span>
        <button
          ref={closeButton}
          type="button"
          onClick={onClose}
          className="pointer-events-auto flex h-11 w-11 items-center justify-center bg-[#f6f2eb]/85 text-2xl leading-none text-[#352a23]"
          aria-label="Close"
        >
          ×
        </button>
      </div>
      <div ref={scroller} data-zoom-stage onTouchStart={event => { if (footwearMobile && zoomed === null) touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }} onTouchEnd={event => { const from = touchStart.current; touchStart.current = null; if (!from || zoomed !== null || !matchMedia("(max-width: 767px)").matches) return; const t = event.changedTouches[0]; const dx = t.clientX - from.x; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(t.clientY - from.y) * 1.4) move(dx < 0 ? 1 : -1); }} className={`h-full ${zoomed === null ? "overflow-y-auto" : "overflow-hidden"} overscroll-contain ${footwearMobile ? "md:pl-24 max-md:flex max-md:flex-col max-md:justify-center max-md:overflow-hidden max-md:pt-16 max-md:pb-24" : ""}`}>
        {images.map((image, index) => (
          <figure key={`${image.src}-${index}`} data-index={index} className={`flex items-center justify-center ${zoomed !== null && zoomed !== index ? "invisible" : ""} ${footwearMobile ? `${current !== index ? "max-md:hidden" : ""} min-h-0 py-0 md:min-h-full md:py-16` : "min-h-full py-14 md:py-16"}`}>
            <ZoomableImage
              image={image}
              zoomed={zoomed === index}
              onToggle={(on) => {
                if (on && footwearMobile && matchMedia("(max-width: 767px)").matches) scroller.current?.querySelector<HTMLElement>(`[data-index="${index}"]`)?.scrollIntoView({ block: "center" });
                setZoomed(on ? index : null);
              }}
            />
          </figure>
        ))}
      </div>
      {footwearMobile && images.length > 1 && <div className="absolute left-4 top-1/2 z-10 hidden max-h-[70dvh] -translate-y-1/2 flex-col gap-2 overflow-y-auto p-1 md:flex" role="group" aria-label="All image views">
        {images.map((image,index) => <button key={image.src + index} type="button" aria-label={image.label ?? image.alt} aria-pressed={current === index} onClick={() => moveTo(index)} className={`relative size-14 shrink-0 overflow-hidden border ${current === index ? "border-[#B03236]" : "border-black/20"}`}><Image src={image.src} alt="" fill sizes="56px" className="object-contain" /></button>)}
      </div>}
      {footwearMobile && <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-2 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden">
        <button type="button" onClick={() => move(-1)} disabled={current === 0} aria-label="Previous image" className="min-h-11 min-w-11 border border-black/20 disabled:opacity-30">←</button>
        <span className="text-center text-sm" aria-live="polite">{images[current]?.label ?? "Image"}<span className="block text-xs text-black/60">{current + 1} of {images.length}</span></span>
        <button type="button" onClick={() => move(1)} disabled={current === images.length - 1} aria-label="Next image" className="min-h-11 min-w-11 border border-black/20 disabled:opacity-30">→</button>
      </div>}
    </div>
  );
}

type Offset = { x: number; y: number };

/** Keeps an enlarged image inside the viewer: centred when it fits, otherwise never past its own edge. */
function settle(want: number, imageStart: number, imageSize: number, stageStart: number, stageSize: number) {
  const size = imageSize * ZOOM;
  const start = imageStart - (size - imageSize) / 2;
  if (size <= stageSize) return stageStart + (stageSize - size) / 2 - start;
  return Math.min(stageStart - start, Math.max(stageStart + stageSize - size - start, want));
}

function ZoomableImage({ image, zoomed, onToggle }: { image: GalleryImage; zoomed: boolean; onToggle: (on: boolean) => void }) {
  const frame = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; y: number; from: Offset; moved: boolean } | null>(null);

  /** The image at its normal size, and the clear area between the viewer's controls. */
  function measure() {
    const element = frame.current;
    const stage = element?.closest<HTMLElement>("[data-zoom-stage]");
    if (!element || !stage) return null;
    const box = stage.getBoundingClientRect();
    const style = getComputedStyle(stage);
    const left = box.left + parseFloat(style.paddingLeft);
    const top = box.top + Math.max(64, parseFloat(style.paddingTop));
    return {
      image: element.getBoundingClientRect(),
      stage: { left, top, width: box.right - parseFloat(style.paddingRight) - left, height: box.bottom - parseFloat(style.paddingBottom) - top },
    };
  }

  function moveTo(x: number, y: number) {
    const at = measure();
    if (!at) return;
    setOffset({
      x: settle(x, at.image.left, at.image.width, at.stage.left, at.stage.width),
      y: settle(y, at.image.top, at.image.height, at.stage.top, at.stage.height),
    });
  }

  // Sizes change when a phone is turned, so return to the whole image.
  useEffect(() => {
    if (!zoomed) return;
    const reset = () => onToggle(false);
    window.addEventListener("orientationchange", reset);
    return () => window.removeEventListener("orientationchange", reset);
  }, [zoomed, onToggle]);

  return (
    <div
      ref={frame}
      className={`relative w-full ${image.src.startsWith("/footwear/cut/1212/") ? "max-w-[543px]" : "max-w-[min(100vw,1100px)]"} ${zoomed ? "cursor-zoom-out touch-none" : "cursor-zoom-in overflow-hidden"}`}
      onPointerDown={(event) => {
        drag.current = { x: event.clientX, y: event.clientY, from: offset, moved: false };
      }}
      onPointerMove={(event) => {
        const start = drag.current;
        if (start && Math.abs(event.clientX - start.x) + Math.abs(event.clientY - start.y) > 8) start.moved = true;
        if (!zoomed) return;
        if (event.pointerType === "mouse") {
          // Desktop: the zoomed view follows the cursor.
          const at = measure();
          if (!at) return;
          const across = (event.clientX - at.stage.left) / at.stage.width - 0.5;
          const down = (event.clientY - at.stage.top) / at.stage.height - 0.5;
          moveTo(-across * at.image.width * ZOOM, -down * at.image.height * ZOOM);
          return;
        }
        // Touch: the image stays under the finger.
        if (!start?.moved) return;
        setDragging(true);
        moveTo(start.from.x + event.clientX - start.x, start.from.y + event.clientY - start.y);
      }}
      onPointerUp={(event) => {
        const start = drag.current;
        drag.current = null;
        setDragging(false);
        if (start?.moved) return;
        if (zoomed) {
          onToggle(false);
          return;
        }
        // Enlarge around the tapped point.
        const before = frame.current?.getBoundingClientRect();
        if (!before) return;
        const x = event.clientX - (before.left + before.width / 2);
        const y = event.clientY - (before.top + before.height / 2);
        onToggle(true);
        moveTo((1 - ZOOM) * x, (1 - ZOOM) * y);
      }}
      onPointerCancel={() => { drag.current = null; setDragging(false); }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        alt={image.alt}
        draggable={false}
        className={`block h-auto max-h-[calc(100vh-7rem)] w-full object-contain select-none motion-reduce:transition-none ${dragging ? "" : "transition-transform duration-300 ease-out"}`}
        style={{ transform: zoomed ? `translate(${offset.x}px, ${offset.y}px) scale(${ZOOM})` : "none" }}
      />
      {/* While enlarged, the whole viewer pans and closes, not only the image's original box. */}
      {zoomed && <span className="fixed inset-0 touch-none" aria-hidden="true" />}
    </div>
  );
}
