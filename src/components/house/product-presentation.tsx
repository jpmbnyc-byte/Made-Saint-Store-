"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ZoomGallery } from "@/components/shop/zoom-gallery";
import { type HouseProduct, productImages, enquiryHref, MADE_TO_ORDER } from "@/lib/house-catalogue";
export function ProductPresentation({product:p}:{product:HouseProduct}){
const [color,setColor]=useState(p.colors[0]??"");const [size,setSize]=useState("");
const all=productImages(p);const matched=all.filter(f=>!f.color||f.color===color);const frames=matched.length?matched:all;const frame=frames[0];
return <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
<section aria-label="Product imagery">{frames.length?<ZoomGallery key={color} images={frames.map(f=>({src:f.src,alt:p.name+" — "+(f.color?f.color+", ":"")+f.label.toLowerCase(),label:f.label,aspect:"aspect" in f?f.aspect:undefined}))} productName={p.name} background="#e9e3d8"/>:<div className="flex aspect-[4/5] items-center justify-center bg-[#e9e3d8] p-10 text-center font-serif text-3xl">Imagery in development</div>}
{frame&&<p className="mt-3 text-xs text-black/65">Design reference, not a photograph of a finished production sample. {frame.color?"Shown: "+frame.color+". ":""}{!matched.length?"Selected colour is not pictured.":""}</p>}
{p.looks&&p.looks.length>0&&<section aria-labelledby="worn-heading" className="mt-14 border-t border-black/10 pt-10">
  <h2 id="worn-heading" className="font-serif text-3xl">{p.looks.length} washes, worn</h2>
  <p className="mt-2 text-sm text-black/65">Choose a look to see that wash.</p>
  <ul className="mt-6 grid grid-cols-3 gap-3">{p.looks.map(l=><li key={l.color}><button type="button" aria-pressed={l.color===color} onClick={()=>{setColor(l.color);document.querySelector('[aria-label="Product imagery"]')?.scrollIntoView({behavior:"smooth",block:"start"})}} className="group block w-full text-left"><span className={"relative block aspect-[2/5] overflow-hidden bg-[#6b4a3c] "+(l.color===color?"ring-2 ring-[#1c1a17] ring-offset-2 ring-offset-[#f5f0e8]":"")}><Image src={l.src} alt={l.alt} fill sizes="(min-width:1024px) 18vw, 30vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"/></span><span className="mt-2 block text-sm">{l.color}</span><span className="block text-xs text-black/55">{l.styling}</span></button></li>)}</ul>
</section>}
{p.film && <figure className="mt-8">
  <figcaption className="mb-2 text-sm">{p.name} film</figcaption>
  <video controls playsInline preload="none" aria-label={p.name+" film"} className="aspect-video w-full bg-black" src={p.film}/>
</figure>}</section>
<section className="lg:sticky lg:top-24 lg:self-start"><p className="text-xs uppercase tracking-[.18em] text-black/60">{p.status==="development"?"Design preview":"Made to order · Enquiry"}</p><h1 className="mt-4 font-serif text-4xl md:text-5xl">{p.name}</h1><p className="mt-5 leading-relaxed">{p.description}</p><p className="mt-4 text-sm">Price and availability confirmed by Client Services.</p>
{p.colors.length>0&&<fieldset className="mt-8"><legend className="text-xs uppercase tracking-[.14em]">Preferred colour</legend><div className="mt-3 flex flex-wrap gap-2">{p.colors.map(c=><button key={c} type="button" aria-pressed={c===color} onClick={()=>setColor(c)} className={"min-h-11 border px-4 text-sm "+(c===color?"border-[#1c1a17] bg-[#1c1a17] text-white":"border-black/20")}>{c}</button>)}</div></fieldset>}
<label className="mt-8 block text-xs uppercase tracking-[.14em]">Size or fit preference (optional)<input value={size} maxLength={80} onChange={e=>setSize(e.target.value)} placeholder={p.category==="Footwear"?"e.g. US men’s 12":p.category==="Accessories"?"e.g. a looser fit":"e.g. waist 34, longer inseam"} className="mt-3 block h-12 w-full border border-black/20 bg-transparent px-3 text-base normal-case tracking-normal"/></label>
<Link href={enquiryHref(p,color,size)} className="mt-8 flex min-h-14 items-center justify-center bg-[#B03236] px-4 text-center text-xs uppercase tracking-[.15em] text-white">{p.status==="development"?"Register interest":"Request this piece"}</Link><p className="mt-3 text-center text-xs text-black/60">No payment is taken with this request.</p>
<div className="mt-8 border-y border-black/15"><details className="py-5" open><summary className="cursor-pointer text-sm">Made to order</summary><p className="mt-3 text-sm leading-relaxed">{MADE_TO_ORDER} {p.status==="development"?"This design is not yet confirmed for production.":""}</p></details><details className="border-t border-black/15 py-5"><summary className="cursor-pointer text-sm">Fit and client care</summary><p className="mt-3 text-sm leading-relaxed">Share your usual size and preferences. The house will discuss fit options and confirm the specification before you accept an order.</p></details></div></section></div>
}
