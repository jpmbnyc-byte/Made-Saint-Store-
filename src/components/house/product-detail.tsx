"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { houseViews, productEnquiryHref, type HouseProduct } from "@/lib/house-catalogue";
export function HouseProductDetail({product:p}:{product:HouseProduct}) {
const views=houseViews(p);
const [color,setColor]=useState("");
const [size,setSize]=useState("");
const [active,setActive]=useState(0);
const [large,setLarge]=useState(false);
const view=views[active];
return <div className="grid gap-10 lg:grid-cols-[1.15fr_.85fr]"><section aria-label="Product images">
{view?<button type="button" onClick={()=>setLarge(v=>!v)} aria-label={large?"Return to normal image":"Enlarge design reference"} className={"relative block w-full overflow-hidden bg-[#e9e3d8] "+(large?"aspect-[3/4]":"aspect-[4/5]")}><Image src={view.src} alt={p.name+" — "+view.label} fill sizes="(min-width:1024px) 55vw, 100vw" className={large?"object-contain scale-110":"object-contain"} priority/></button>:<div className="flex aspect-[4/5] items-center justify-center border border-black/10 bg-[#e9e3d8] px-8 text-center"><p className="font-serif text-2xl">Design imagery forthcoming.</p></div>}
{views.length>1&&<div className="mt-4 flex gap-3 overflow-x-auto" aria-label="Image views">{views.map((v,i)=><button type="button" key={v.src} aria-pressed={i===active} aria-label={v.label} onClick={()=>{setActive(i);setLarge(false);}} className={"relative h-24 w-20 shrink-0 bg-[#e9e3d8] "+(i===active?"ring-1 ring-[#1c1a17]":"opacity-75")}><Image src={v.src} alt="" fill sizes="80px" className="object-contain"/></button>)}</div>}
{view&&<p className="mt-3 text-xs text-black/60">{view.label} · Design visualization, not a photograph of an approved production sample.</p>}</section>
<section className="lg:sticky lg:top-24 lg:self-start"><p className="text-xs uppercase tracking-[.2em] text-black/60">{p.category} · {p.status==="development"?"Design preview":"Made to order"}</p><h1 className="mt-4 font-serif text-5xl leading-tight md:text-6xl">{p.name}</h1><p className="mt-5 text-base leading-relaxed">{p.description}</p><p className="mt-5 text-sm">Price and availability confirmed by Client Services.</p>
{p.colors.length>0&&<fieldset className="mt-8"><legend className="text-xs uppercase tracking-[.15em]">Preferred colour</legend><div className="mt-3 flex flex-wrap gap-2">{p.colors.map(c=><button type="button" aria-pressed={color===c} key={c} onClick={()=>{setColor(c);const i=views.findIndex(v=>v.color===c);if(i>=0)setActive(i);setLarge(false);}} className={"border px-4 py-3 text-sm "+(color===c?"border-[#1c1a17] bg-[#1c1a17] text-white":"border-black/20")}>{c}</button>)}</div>{color&&!views.some(v=>v.color===color)&&<p className="mt-2 text-xs">A colour-specific image is not yet available.</p>}</fieldset>}
<label className="mt-8 block text-xs uppercase tracking-[.15em]" htmlFor="preferred-size">Preferred size / fit</label><input id="preferred-size" value={size} maxLength={60} onChange={e=>setSize(e.target.value)} placeholder="Your usual size or fit preference" className="mt-3 w-full border border-black/20 bg-transparent px-4 py-3 text-base normal-case tracking-normal"/>
<Link href={productEnquiryHref(p,color,size)} className="mt-8 flex min-h-14 items-center justify-center bg-[#1c1a17] px-6 py-4 text-center text-xs uppercase tracking-[.18em] text-[#f5f0e8]">{p.status==="development"?"Register interest":"Request a quotation"}</Link><p className="mt-3 text-sm text-black/65">No payment is taken with this request.</p><div className="mt-8 divide-y divide-black/10 border-y border-black/10"><details className="py-4"><summary className="cursor-pointer text-sm">Fit and sizing</summary><p className="mt-3 text-sm">Share your usual size and preferences. Available sizes and individual adjustments are confirmed before ordering.</p></details><details className="py-4"><summary className="cursor-pointer text-sm">Delivery and returns</summary><p className="mt-3 text-sm">The estimated delivery window and applicable cancellation and return terms are confirmed with your quotation.</p></details></div></section></div>;
}
