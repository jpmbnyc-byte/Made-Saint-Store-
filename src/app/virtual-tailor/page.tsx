import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Answers, JsonLd } from "@/components/house/answers";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { SERVICE_ANSWERS } from "@/lib/answers";
import { collectionSetHref } from "@/lib/collection-sets";
import { PRODUCTION_ORIGIN } from "@/lib/site";

const title = "Virtual Tailor and Made-to-Measure Wardrobe Stylist";
const description = "How the MADE SAiNT virtual tailor works: choose a look, share your measurements from home, agree cloth, fit and price, then we make it. For him and for her.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/virtual-tailor" }, openGraph: { title, description, images: ["/og.png"] } };

const STEPS = [
  { title: "Choose the look", body: "Tell The Edit where you are going and the most you want to spend. It puts together a full look from pieces we can make.", href: "/look/edit", label: "Open The Edit" },
  { title: "Tell us how it should fall", body: "Lay clothes that already fit you on a table and measure those. Or say it in words: longer in the sleeve, easier in the thigh.", href: "/look/fit", label: "Open My Fit" },
  { title: "Read your proposal", body: "We reply with the cloth, your garment measurements, the total price and a delivery estimate. Change what you like. A request costs nothing.", href: "/wardrobe#introduction", label: "Write to us" },
  { title: "We make it", body: "You accept and pay. Then your clothes are made, for you and nobody else.", href: "/client-care", label: "Orders and returns" },
] as const;

const PRICES = [
  { name: "The Kildare Suit", note: "Jacket, trouser and fleece vest", price: "$1,600", href: collectionSetHref("kildare", "Vintage Black"), src: "/house-products/kildare/vintage-black-her.webp", alt: "The Kildare Suit in Vintage Black, worn" },
  { name: "The Signature Leisure Suit", note: "Stretch jacket and pleated trouser", price: "$960", href: collectionSetHref("signature-leisure-suit", "Carbon"), src: "/editorial/tonal/launch/made-saint-single-breasted-leisure-jacket-patch-pockets-carbon-worn-set.webp", alt: "The Signature Leisure Suit in Carbon" },
  { name: "The Forerunner Set", note: "Cashmere and wool jacket and trouser", price: "$2,545", href: collectionSetHref("forerunner", "Camel"), src: "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-front-worn.webp", alt: "The camel Forerunner Set worn on a brownstone stoop" },
] as const;

const link = "inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#B03236] focus-visible:outline-2 focus-visible:outline-offset-2";

export default function VirtualTailorPage() {
  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#1c1a17]">
      <SiteHeader active="wardrobe" />
      <main style={{ padding: 0 }}>
        <section className="mx-auto grid max-w-[1440px] md:grid-cols-2 md:items-center">
          <div className="px-5 py-12 sm:px-9 lg:py-20 lg:pr-16">
            <h1 className="ms-display max-w-[12ch]">A virtual tailor with a stylist’s eye.</h1>
            <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-[#1c1a17]/85">A virtual tailor takes your measurements and preferences online, then has your clothes made for you. Ours also chooses what goes together. You stay home. We compose the look, agree the fit and price with you, and make it to order.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 text-[15px]">
              <Link href="/look/edit" className="inline-flex min-h-12 items-center bg-[#B03236] px-6 text-white hover:bg-[#872027]">Start with a look</Link>
              <Link href="/wardrobe#introduction" className={link}>Write to a stylist</Link>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-[#171717] md:h-full md:min-h-[620px] md:aspect-auto">
            <Image src="/home/editorial-hero/private-fitting-atelier.webp" alt="A tailor checks the sleeve of a made-to-measure checked jacket" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
          </div>
        </section>

        <section aria-labelledby="how" className="mx-auto max-w-[1440px] px-5 py-14 sm:px-9 lg:py-24">
          <h2 id="how" className="ms-title">How it works</h2>
          <ol className="mt-7 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t border-[#1c1a17]/30 pt-4">
                <p aria-hidden className="font-serif text-3xl text-[#B03236]">{i + 1}</p>
                <h3 className="mt-2 font-serif text-[1.7rem] leading-tight">{s.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-[#1c1a17]/85">{s.body}</p>
                <Link href={s.href} className={`${link} mt-1 text-[15px]`}>{s.label}</Link>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="cost" className="bg-[#eae2d7]">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-9 lg:py-24">
            <h2 id="cost" className="ms-title">What a suit costs</h2>
            <p className="mt-3 max-w-[56ch] text-[16px] leading-relaxed text-[#1c1a17]/85">In US dollars, before tax and delivery. You can also order the jacket or the trouser alone.</p>
            <ul className="mt-8 grid gap-8 md:grid-cols-3 md:gap-5">
              {PRICES.map((p) => (
                <li key={p.name}>
                  <Link href={p.href} className="group block">
                    <span className="relative block aspect-[4/5] overflow-hidden bg-[#d9d2c7]"><Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 32vw, 100vw" className="object-cover object-top" /></span>
                    <span className="mt-3 flex items-baseline justify-between gap-4 font-serif text-2xl"><span className="group-hover:underline underline-offset-4">{p.name}</span><span className="tabular-nums">{p.price}</span></span>
                    <span className="mt-1 block text-[15px] text-[#1c1a17]/75">{p.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="questions" className="mx-auto max-w-[1200px] px-5 py-14 sm:px-9 lg:py-24">
          <h2 id="questions" className="ms-title mb-7">Good questions</h2>
          <Answers items={SERVICE_ANSWERS} />
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "MADE SAiNT virtual tailor", serviceType: "Virtual tailoring and made-to-measure wardrobe styling", description, url: `${PRODUCTION_ORIGIN}/virtual-tailor`, provider: { "@id": `${PRODUCTION_ORIGIN}/#house` } }} />
    </div>
  );
}
