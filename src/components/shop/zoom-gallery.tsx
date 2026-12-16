"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryImage = { src: string; alt: string; label?: string; inset?: boolean; /** Per-image aspect ratio, e.g. "16 / 9"; defaults to the gallery aspect. */ aspect?: string; detail?: { src: string; x: number; y: number } };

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
  editorialGrid = false,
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
  editorialGrid?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const [selected, setSelected] = useState(0);
  const viewControls = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  if (images.length === 0) return null;
  const showThumbnails = thumbnailRail && compact && !singlePreview && images.length > 1;

  const editorialRail = thumbnailRail === "editorial";
  const railColumns = editorialRail ? "lg:grid-cols-[clamp(76px,10.6vw,124px)_minmax(0,1fr)]" : "lg:grid-cols-[76px_minmax(0,1fr)]";
  const railHeight = editorialRail ? "lg:max-h-[min(75svh,800px)]" : "lg:max-h-[min(71svh,720px)]";

  return (
    <div id={id} className={`min-w-0 scroll-mt-36 md:scroll-mt-28 ${showThumbnails && !editorialGrid ? `lg:grid lg:items-start lg:gap-4 ${railColumns}` : ""}`}>
      <ul className={`${editorialGrid ? "lg:grid lg:grid-cols-2 lg:gap-2" : "space-y-2"} ${showThumbnails && !editorialGrid ? "lg:col-start-2 lg:row-start-1" : ""}`} aria-label={`${productName} images`}>
        {images.map((image, index) => (singlePreview ? index === 0 : !compact || editorialGrid || selected === index) && (
          <li key={`${image.src}-${index}`} className={`relative ${editorialGrid && compact && selected !== index ? "hidden lg:block" : ""}`}>
            <button
              type="button"
              onClick={(event) => { opener.current = event.currentTarget; setOpen(index); }}
              aria-label={`View ${image.label ?? image.alt} full screen`}
              className={`group relative block w-full cursor-zoom-in overflow-hidden ${showThumbnails && !editorialGrid ? railHeight : ""}`}
              style={{ aspectRatio: image.aspect ?? aspect, background }}
            >
              <Image
                fill
                sizes="(min-width: 1440px) 800px, (min-width: 1024px) 55vw, calc(100vw - 40px)"
                src={image.src}
                alt={image.alt}
                loading={index === 0 ? "eager" : "lazy"}
                className={`h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"} ${image.inset ? "p-[8%]" : ""}`}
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
                    if (editorialGrid && window.matchMedia("(min-width: 1024px)").matches) { opener.current = document.activeElement as HTMLButtonElement; setOpen(detail); return; }
                    setSelected(detail);
                    viewControls.current?.querySelectorAll("button")[detail]?.focus({ preventScroll: true });
                  }
                }}
                className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3262b]"
              >
                <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-[#f5f0e8] text-[#1c1a17] ring-1 ring-black/25">+</span>
              </button>
            ) : null}
          </li>
        ))}
      </ul>
      {compact && !singlePreview && images.length > 1 ? (
        <div
          ref={viewControls}
          className={editorialGrid ? "mt-3 flex gap-2 overflow-x-auto p-1 lg:hidden" : showThumbnails
            ? `mt-3 flex gap-2 overflow-x-auto p-1 lg:col-start-1 lg:row-start-1 lg:flex-col lg:overflow-y-auto ${editorialRail ? "lg:mt-10" : "lg:mt-0"} ${railHeight}`
            : "mt-3 flex flex-wrap gap-2"}
          aria-label="Product views"
          role="group"
        >
          {images.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className={`min-h-11 shrink-0 border transition-colors ${showThumbnails ? "relative size-15 overflow-hidden lg:size-auto lg:aspect-square" : "px-3 text-xs"} ${selected === index ? "border-[#a3262b] text-[#a3262b]" : "border-black/20 hover:border-black/60"}`}
              style={showThumbnails ? { background } : undefined}
            >
              {showThumbnails && <Image src={image.src} alt="" fill sizes={editorialRail ? "(min-width: 1024px) 124px, 60px" : "72px"} className="object-contain" />}
              {showThumbnails ? <span className="sr-only">{image.label ?? image.alt}</span> : image.label}
            </button>
          ))}
        </div>
      ) : null}
      {open !== null ? <ZoomViewer images={images} start={open} productName={productName} background={viewerBackground} onClose={() => { setOpen(null); opener.current?.focus({ preventScroll: true }); }} /> : null}
    </div>
  );
}

function ZoomViewer({
  images,
  start,
  productName,
  background,
  onClose,
}: {
  images: GalleryImage[];
  start: number;
  productName: string;
  background?: string;
  onClose: () => void;
}) {
  const viewer = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useState(start);
  const [zoomed, setZoomed] = useState<number | null>(null);

  // Lock page scroll, start at the tapped image, focus the close button.
  useEffect(() => {
    const y = window.scrollY;
    const { style } = document.body;
    style.position = "fixed";
    style.top = `-${y}px`;
    style.left = "0";
    style.right = "0";
    style.overflow = "hidden";
    scroller.current?.querySelector<HTMLElement>(`[data-index="${start}"]`)?.scrollIntoView({ block: "start" });
    closeButton.current?.focus();
    return () => {
      style.position = "";
      style.top = "";
      style.left = "";
      style.right = "";
      style.overflow = "";
      window.scrollTo(0, y);
    };
  }, [start]);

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
  }, []);

  return (
    <div ref={viewer} role="dialog" aria-modal="true" aria-label={`${productName} images`} className="fixed inset-0 z-[100] bg-[#f6f2eb]" style={{ background }}>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-4 py-3 md:px-6">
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
      <div ref={scroller} className={`h-full ${zoomed === null ? "overflow-y-auto" : "overflow-hidden"} overscroll-contain`}>
        {images.map((image, index) => (
          <figure key={`${image.src}-${index}`} data-index={index} className="flex min-h-full items-center justify-center py-14 md:py-16">
            <ZoomableImage
              image={image}
              zoomed={zoomed === index}
              onToggle={(on) => setZoomed(on ? index : null)}
            />
          </figure>
        ))}
      </div>
    </div>
  );
}

function ZoomableImage({ image, zoomed, onToggle }: { image: GalleryImage; zoomed: boolean; onToggle: (on: boolean) => void }) {
  const frame = useRef<HTMLDivElement>(null);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const drag = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null);

  const pointAt = useCallback((clientX: number, clientY: number) => {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect) return { x: 50, y: 50 };
    const clamp = (v: number) => Math.min(100, Math.max(0, v));
    return { x: clamp(((clientX - rect.left) / rect.width) * 100), y: clamp(((clientY - rect.top) / rect.height) * 100) };
  }, []);

  return (
    <div
      ref={frame}
      className={`relative w-full max-w-[min(100vw,1100px)] overflow-hidden ${zoomed ? "cursor-zoom-out touch-none" : "cursor-zoom-in"}`}
      onPointerDown={(event) => {
        drag.current = { x: event.clientX, y: event.clientY, ox: origin.x, oy: origin.y, moved: false };
      }}
      onPointerMove={(event) => {
        if (!zoomed) return;
        if (event.pointerType === "mouse") {
          // Desktop: the zoomed view follows the cursor.
          setOrigin(pointAt(event.clientX, event.clientY));
          return;
        }
        const start = drag.current;
        const rect = frame.current?.getBoundingClientRect();
        if (!start || !rect) return;
        // Touch: drag pans the image the way the finger moves.
        const dx = ((event.clientX - start.x) / rect.width) * 100;
        const dy = ((event.clientY - start.y) / rect.height) * 100;
        if (Math.abs(dx) + Math.abs(dy) > 2) start.moved = true;
        const clamp = (v: number) => Math.min(100, Math.max(0, v));
        setOrigin({ x: clamp(start.ox - dx / (ZOOM - 1)), y: clamp(start.oy - dy / (ZOOM - 1)) });
      }}
      onPointerUp={(event) => {
        const start = drag.current;
        drag.current = null;
        if (start?.moved) return;
        if (zoomed) onToggle(false);
        else {
          setOrigin(pointAt(event.clientX, event.clientY));
          onToggle(true);
        }
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        alt={image.alt}
        draggable={false}
        className="block h-auto max-h-[calc(100vh-7rem)] w-full object-contain transition-transform duration-300 ease-out select-none motion-reduce:transition-none"
        style={{ transform: zoomed ? `scale(${ZOOM})` : "scale(1)", transformOrigin: `${origin.x}% ${origin.y}%` }}
      />
    </div>
  );
}
