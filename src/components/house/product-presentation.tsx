"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ZoomGallery } from "@/components/shop/zoom-gallery";
import { type HouseProduct, productImages, enquiryHref, MADE_TO_ORDER, matchingFoldPiece } from "@/lib/house-catalogue";
export function ProductPresentation({product:p}:{product:HouseProduct}){
const [color, setColor] = useState(p.colors[0] ?? "");
const [size, setSize] = useState("");
const [matchingSize, setMatchingSize] = useState("");
const [includeMatching, setIncludeMatching] = useState(false);
const [view, setView] = useState("");
const action = useRef<HTMLAnchorElement>(null);
const [showMobileAction, setShowMobileAction] = useState(false);
const requestHref = enquiryHref(p, color, size, includeMatching ? matchingSize : undefined);
const requestLabel = p.status === "development" ? "Register interest" : "Request this piece";
const touchStart = useRef<number | null>(null);
const matching = matchingFoldPiece(p);
const all = productImages(p);
const matched = all.filter(f => !f.color || f.color === color);
const frames = matched.length ? matched : all;
const index = Math.max(0, frames.findIndex(f => f.label === view));
const frame = frames[index];

useEffect(() => {
  function readColor() {
    const requested = new URLSearchParams(window.location.search).get("color");
    setColor(requested && p.colors.includes(requested) ? requested : p.colors[0] ?? "");
  }
  readColor();
  window.addEventListener("popstate", readColor);
  return () => window.removeEventListener("popstate", readColor);
}, [p.colors]);

useEffect(() => {
  const element = action.current;
  if (!element) return;
  const observer = new IntersectionObserver(([entry]) => {
    setShowMobileAction(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
  });
  observer.observe(element);
  return () => observer.disconnect();
}, []);

function chooseColor(next: string) {
  setColor(next);
  const url = new URL(window.location.href);
  url.searchParams.set("color", next);
  window.history.replaceState(null, "", url);
}

function moveView(direction: number) {
  const next = frames[(index + direction + frames.length) % frames.length];
  if (next) setView(next.label);
}

return <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
<section aria-label="Product imagery"><div
  onTouchStart={event => { touchStart.current = event.touches[0]?.clientX ?? null; }}
  onTouchEnd={event => {
    const end = event.changedTouches[0]?.clientX;
    const start = touchStart.current;
    touchStart.current = null;
    if (start !== null && end !== undefined && Math.abs(end - start) > 55) {
      moveView(end < start ? 1 : -1);
    }
  }}
  className="touch-pan-y"
>{frames.length?<ZoomGallery key={color} featuredIndex={index} images={frames.map(f=>({src:f.src,alt:p.name+" — "+(f.color?f.color+", ":"")+f.label.toLowerCase(),label:f.label,aspect:"aspect" in f?f.aspect:undefined}))} productName={p.name} background="#e9e3d8"/>:<div className="flex aspect-[4/5] items-center justify-center bg-[#e9e3d8] p-10 text-center font-serif text-3xl">Imagery in development</div>}</div>
{frames.length > 1 && <div className="mt-3 flex items-center gap-2" aria-label="Choose a product view">
  <button type="button" className="min-h-11 min-w-11 border border-black/15" aria-label="Previous view" onClick={() => moveView(-1)}>←</button>
  <div className="flex flex-1 gap-2 overflow-x-auto py-1">{frames.map((f, i) => (
    <button key={f.src} type="button" aria-pressed={i === index} aria-label={f.label} onClick={() => setView(f.label)}
      className={`relative h-16 w-14 shrink-0 border ${i === index ? "border-[#B03236]" : "border-black/15"}`}>
      <Image src={f.src} alt="" fill sizes="56px" className="object-contain" />
    </button>
  ))}</div>
  <button type="button" className="min-h-11 min-w-11 border border-black/15" aria-label="Next view" onClick={() => moveView(1)}>→</button>
</div>}
{frame && <p className="mt-2 text-sm" aria-live="polite">{frame.label}</p>}
{frame&&<p className="mt-3 text-xs text-black/65">Design reference, not a photograph of a finished production sample. {frame.color?"Shown: "+frame.color+". ":""}{!matched.length?"Selected colour is not pictured.":""}</p>}
{p.looks&&p.looks.length>0&&<section aria-labelledby="worn-heading" className="mt-14 border-t border-black/10 pt-10">
  <h2 id="worn-heading" className="font-serif text-3xl">{p.looks.length} washes, worn</h2>
  <p className="mt-2 text-sm text-black/65">Choose a look to see that wash.</p>
  <ul className="mt-6 grid grid-cols-3 gap-3">{p.looks.map(l=><li key={l.color}><button type="button" aria-pressed={l.color===color} onClick={()=>{chooseColor(l.color);document.querySelector('[aria-label="Product imagery"]')?.scrollIntoView({behavior:"auto",block:"start"})}} className="group block w-full text-left"><span className={"relative block aspect-[2/5] overflow-hidden bg-[#6b4a3c] "+(l.color===color?"ring-2 ring-[#1c1a17] ring-offset-2 ring-offset-[#f5f0e8]":"")}><Image src={l.src} alt={l.alt} fill sizes="(min-width:1024px) 18vw, 30vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"/></span><span className="mt-2 block text-sm">{l.color}</span><span className="block text-xs text-black/55">{l.styling}</span></button></li>)}</ul>
</section>}
{p.film && <figure className="mt-8">
  <figcaption className="mb-2 text-sm">{p.name} film</figcaption>
  <video controls playsInline preload="none" aria-label={p.name+" film"} className="aspect-video w-full bg-black" src={p.film}/>
</figure>}</section>
<section className="lg:sticky lg:top-24 lg:self-start"><p className="text-xs uppercase tracking-[.18em] text-black/60">{p.status==="development"?"Design preview":"Made to order · Enquiry"}</p><h1 className="mt-4 font-serif text-4xl md:text-5xl">{p.name}</h1><p className="mt-5 leading-relaxed">{p.description}</p><p className="mt-4 text-sm">Price and availability confirmed by Client Services.</p>
{p.colors.length>0&&<fieldset className="mt-8"><legend className="text-xs uppercase tracking-[.14em]">Preferred colour</legend><div className="mt-3 flex flex-wrap gap-2">{p.colors.map(c=><button key={c} type="button" aria-pressed={c===color} onClick={()=>chooseColor(c)} className={"min-h-11 border px-4 text-sm "+(c===color?"border-[#1c1a17] bg-[#1c1a17] text-white":"border-black/20")}>{c}</button>)}</div></fieldset>}
<label className="mt-8 block text-xs uppercase tracking-[.14em]">Size or fit preference (optional)<input value={size} maxLength={80} onChange={e=>setSize(e.target.value)} placeholder={p.category==="Footwear"?"e.g. US men’s 12":p.category==="Accessories"?"e.g. a looser fit":"e.g. waist 34, longer inseam"} className="mt-3 block h-12 w-full border border-black/20 bg-transparent px-3 text-base normal-case tracking-normal"/></label>
{matching && <div className="mt-6 border-t border-black/15 pt-5">
  <Link href="/saint-fold/index.html" className="text-sm underline underline-offset-4">Explore the Saint Fold fit map</Link>
  <label className="mt-4 flex min-h-11 items-center gap-3 text-sm">
    <input type="checkbox" checked={includeMatching} onChange={event => setIncludeMatching(event.target.checked)} />
    Include the matching {matching.id.endsWith("trouser") ? "trouser" : "jacket"}
  </label>
  {includeMatching && <label className="mt-2 block text-sm">
    {matching.name} fit preference (optional)
    <input className="mt-2 block h-12 w-full border border-black/20 bg-transparent px-3 text-base" value={matchingSize} maxLength={80}
      onChange={event => setMatchingSize(event.target.value)} />
  </label>}
</div>}
<Link ref={action} href={requestHref} className="mt-8 flex min-h-14 items-center justify-center bg-[#B03236] px-4 text-center text-xs uppercase tracking-[.15em] text-white">{requestLabel}</Link><p className="mt-3 text-center text-xs text-black/60">No payment is taken with this request.</p>
<div className="mt-8 border-y border-black/15"><details className="py-5" open><summary className="cursor-pointer text-sm">Made to order</summary><p className="mt-3 text-sm leading-relaxed">{MADE_TO_ORDER} {p.status==="development"?"This design is not yet confirmed for production.":""}</p></details><details className="border-t border-black/15 py-5"><summary className="cursor-pointer text-sm">Fit and client care</summary><p className="mt-3 text-sm leading-relaxed">Share your usual size and preferences. The house will discuss fit options and confirm the specification before you accept an order.</p></details></div></section>
<div className="h-20 lg:hidden">
{showMobileAction &&
  <div className="fixed inset-x-0 bottom-0 z-20 border-t border-black/15 bg-[#f5f0e8] px-5 pt-2 pb-[max(.5rem,env(safe-area-inset-bottom))] lg:hidden">
    <Link href={requestHref} className="flex min-h-11 items-center justify-center bg-[#1c1a17] px-4 text-center text-sm text-white">{requestLabel}</Link>
  </div>}
</div>
</div>
}
