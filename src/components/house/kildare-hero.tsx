"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { collectionSetHref } from "@/lib/collection-sets";
import { KILDARE_CLOTHS, KILDARE_PATH, KILDARE_PRODUCTS, kildarePair } from "@/lib/kildare";

const link = "inline-flex min-h-11 items-center underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2";
const portraits = kildarePair("Vintage Black");
const tones = { "raw-indigo": "#222333", "vintage-black": "#252222", "ice-blue": "#b4cbdc", "natural-oak": "#be9f80", "mineral-blue": "#617888" };
const price = KILDARE_PRODUCTS.reduce((sum, product) => sum + (product.priceUsd ?? 0), 0);

export function KildareHero() {
  const [cloth, select] = useState<(typeof KILDARE_CLOTHS)[number]>(KILDARE_CLOTHS.find(({ slug }) => slug === "natural-oak")!);
  const [her, showHer] = useState(true);
  const pair = kildarePair(cloth.name);

  return <>
    <section aria-label="Kildare" className="relative flex h-[min(127vw,76svh)] overflow-hidden bg-[#cbbfb5] text-[#fffaf1] min-[761px]:h-[clamp(48vw,calc(100svh_-_96px),68vw)]">
      {([portraits.him, portraits.her]).map((src, index) => (
        <div key={src} className="relative w-1/2">
          <Image src={src} alt={index ? "Vintage Black on her" : "Vintage Black on him"} fill priority sizes="50vw" className="object-cover object-top" style={{ filter: "saturate(.32) sepia(.12)", objectPosition: index ? "54% top" : "49% top" }} />
        </div>
      ))}
      <div className="absolute inset-0" style={{ background: "linear-gradient(transparent 42%,#100d0a55 60%,#100d0af5 100%)" }} />
      <div className="absolute inset-x-0 bottom-[2%] text-center font-sans text-sm min-[761px]:bottom-[3%]">
        <h2><Image unoptimized priority src="/house-products/kildare/home-title.svg" alt="Kildare" width={1032} height={356} className="mx-auto h-auto w-[84vw] min-[761px]:w-[min(44vw,68vh)]" /></h2>
        <p className="mx-auto mt-2 max-w-[210px] min-[761px]:max-w-none min-[761px]:text-[15px]">For him and for her. Named for the church of the oak.</p>
        <div className="flex justify-center gap-7">
          <a href="#kildare-suit" className={link}>See the suit</a>
          <Link href={KILDARE_PATH} className={link}>Read the story</Link>
        </div>
      </div>
    </section>
    <section id="kildare-suit" aria-label="The Kildare Suit" className="grid scroll-mt-24 items-center bg-[#f7f2ea] md:grid-cols-2">
      <div className="relative h-[min(110vw,58svh)] md:h-[min(75vw,90svh)]">
        <Image src={her ? pair.her : pair.him} alt={cloth.name + (her ? " on her" : " on him")} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover object-top" />
      </div>
      <div className="px-[7vw] py-9 font-sans">
        <p className="text-xs uppercase tracking-widest">The Kildare Suit · ${price.toLocaleString("en-US")}</p>
        <h2 aria-live="polite" className="my-5 font-serif text-[clamp(42px,5vw,96px)] leading-none tracking-tight">{cloth.name}</h2>
        <div className="flex gap-1" role="group" aria-label="Choose cloth">
          {KILDARE_CLOTHS.map(item => <button key={item.slug} type="button" aria-label={item.name} title={item.name} aria-pressed={cloth.slug === item.slug} onClick={() => select(item)} className="grid size-11 place-items-center rounded-full aria-pressed:ring-1">
            <span className="size-9 rounded-full" style={{backgroundColor: tones[item.slug]}} />
          </button>)}
        </div>
        <p className="mt-6">{cloth.cloth}.</p>
        <button type="button" className={link} onClick={() => showHer(!her)}>View on {her ? "him" : "her"}</button>
        <Link href={collectionSetHref("kildare", cloth.name)} className="mt-4 block bg-[#211e19] p-4 text-center text-white">Explore the suit</Link>
      </div>
    </section>
    <section className="grid items-center bg-[#331218] text-[#fff6e9] md:grid-cols-2">
      <div className="px-[7vw] py-12">
        <p className="text-xs uppercase tracking-widest">From the journal</p>
        <h2 className="my-5 font-serif text-[clamp(42px,5vw,96px)] leading-none tracking-tight">Church of<br />the oak.</h2>
        <p className="max-w-md">Kildare takes its name from the Irish <i>Cill Dara</i>, church of the oak. Tradition holds that Saint Brigid founded her community beneath a great oak in the fifth century.</p>
        <p className="my-4">On the left sleeve, a red thread ties three oak leaves and an acorn together.</p>
        <Link href={KILDARE_PATH} className={link}>Read the story</Link>
      </div>
      <Image src="/house-products/kildare/detail-oak.webp" alt="Oak embroidery on the left sleeve" width={900} height={900} sizes="(min-width:768px) 50vw, 100vw" className="order-first h-auto w-full md:order-last" />
    </section>
  </>;
}
