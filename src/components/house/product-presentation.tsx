"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { type HouseProduct, productImages, enquiryHref, MADE_TO_ORDER } from "@/lib/house-catalogue";
export function ProductPresentation({product:p}:{product:HouseProduct}){
const [color,setColor]=useState(p.colors[0]??"");const [size,setSize]=useState("");const [index,setIndex]=useState(0);
const all=productImages(p);const matched=all.filter(f=>!f.color||f.color===color);const frames=matched.length?matched:all;const frame=frames[index]??frames[0];
return <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
<section aria-label="Product imagery"><div className="relative aspect-[4/5] overflow-hidden bg-[#e9e3d8]">{frame?<Image src={frame.src} alt={p.name+" — "+frame.label} fill priority sizes="(min-width:1024px) 58vw, 100vw" className="object-contain"/>:<div className="flex h-full items-center justify-center p-10 text-center font-serif text-3xl">Imagery in development</div>}</div>
{frames.length>1&&<div className="mt-3 flex flex-wrap gap-3">{frames.map((f,i)=><button key={f.src} type="button" aria-label={f.label} aria-pressed={index===i} onClick={()=>setIndex(i)} className={"relative h-24 w-20 border "+(index===i?"border-black":"border-transparent")}><Image src={f.src} alt={f.label} fill sizes="80px" className="object-contain"/></button>)}</div>}
{frame&&<p className="mt-3 text-xs text-black/65">Design reference, not a photograph of a finished production sample. {frame.color?"Shown: "+frame.color+". ":""}{!matched.length?"Selected colour is not pictured.":""}</p>}
{p.film && <figure className="mt-8">
  <figcaption className="mb-2 text-sm">{p.name} film</figcaption>
  <video controls playsInline preload="none" aria-label={p.name+" film"} className="aspect-video w-full bg-black" src={p.film}/>
</figure>}</section>
<section className="lg:sticky lg:top-24 lg:self-start"><p className="text-xs uppercase tracking-[.18em] text-black/60">{p.status==="development"?"Design preview":"Made to order · Enquiry"}</p><h1 className="mt-4 font-serif text-4xl md:text-5xl">{p.name}</h1><p className="mt-5 leading-relaxed">{p.description}</p><p className="mt-4 text-sm">Price and availability confirmed by Client Services.</p>
{p.colors.length>0&&<fieldset className="mt-8"><legend className="text-xs uppercase tracking-[.14em]">Preferred colour</legend><div className="mt-3 flex flex-wrap gap-2">{p.colors.map(c=><button key={c} type="button" aria-pressed={c===color} onClick={()=>{setColor(c);setIndex(0)}} className={"min-h-11 border px-4 text-sm "+(c===color?"border-[#1c1a17] bg-[#1c1a17] text-white":"border-black/20")}>{c}</button>)}</div></fieldset>}
<label className="mt-8 block text-xs uppercase tracking-[.14em]">Size or fit preference (optional)<input value={size} maxLength={80} onChange={e=>setSize(e.target.value)} placeholder={p.category==="Footwear"?"e.g. US men’s 12":p.category==="Accessories"?"e.g. a looser fit":"e.g. waist 34, longer inseam"} className="mt-3 block h-12 w-full border border-black/20 bg-transparent px-3 text-base normal-case tracking-normal"/></label>
<Link href={enquiryHref(p,color,size)} className="mt-8 flex min-h-14 items-center justify-center bg-[#B03236] px-4 text-center text-xs uppercase tracking-[.15em] text-white">{p.status==="development"?"Register interest":"Request this piece"}</Link><p className="mt-3 text-center text-xs text-black/60">No payment is taken with this request.</p>
<div className="mt-8 border-y border-black/15"><details className="py-5" open><summary className="cursor-pointer text-sm">Made to order</summary><p className="mt-3 text-sm leading-relaxed">{MADE_TO_ORDER} {p.status==="development"?"This design is not yet confirmed for production.":""}</p></details><details className="border-t border-black/15 py-5"><summary className="cursor-pointer text-sm">Fit and client care</summary><p className="mt-3 text-sm leading-relaxed">Share your usual size and preferences. The house will discuss fit options and confirm the specification before you accept an order.</p></details></div></section></div>
}
