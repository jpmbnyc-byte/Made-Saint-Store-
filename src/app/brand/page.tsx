import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { Pledge } from "@/components/house/pledge";
import { PlaceChapter } from "@/components/house/place-chapter";
import { Campaign002 } from "@/components/house/campaign-002";
import { FOUNDER } from "@/lib/impact";
import { copy } from "@/lib/copy";

export const metadata: Metadata = {
  title: copy.seo.house.title,
  description: copy.seo.house.description,
};

const PRINCIPLES = [
  { n: "01", title: "The person", body: "Begin with how you live." },
  { n: "02", title: "The silhouette", body: "Consider the whole look." },
  { n: "03", title: "The details", body: "Give every piece a reason to belong." },
];

const PEOPLE = [
  { name: "Amara", src: "/house-page/portrait-amara.webp", alt: "Amara in the blue angel-print jersey over a white shirt and navy tie" },
  { name: "Ren", src: "/house-page/portrait-ren.webp", alt: "Ren in a sage zip jacket over a butter turtleneck" },
  { name: "Malik", src: "/house-page/portrait-malik.webp", alt: "Malik in a navy turtleneck and camel trousers" },
];

export default function BrandPage() {
  return (
    <div className="min-h-screen bg-[#f3ede4] text-[#1c1a17]">
      <SiteHeader active="house" />
      <main>
        {/* Hero: two figures over the THE HOUSE wordmark */}
        <section className="relative isolate overflow-hidden bg-[#e7dfd2]" aria-labelledby="house-heading">
          <div className="relative mx-auto h-[clamp(600px,165vw,700px)] max-w-[1440px] md:h-[min(86vh,820px)] md:min-h-[600px]">
            <p aria-hidden className="pointer-events-none absolute inset-x-0 top-[52%] -z-10 text-center font-sans text-[17vw] leading-none font-black tracking-[-0.055em] whitespace-nowrap select-none md:top-[34%] xl:text-[250px]">
              THE HOUSE
            </p>
            <div className="absolute bottom-0 left-[8%] h-[56%] md:left-[16%] md:h-[86%]">
              <Image src="/house-page/hero-amara.webp" alt="Amara in a blue angel-print jersey and denim shorts" width={468} height={1500} priority sizes="(min-width: 768px) 22vw, 40vw" className="h-full w-auto" />
            </div>
            <div className="absolute right-[8%] bottom-0 h-[58%] md:right-[18%] md:h-[88%]">
              <Image src="/house-page/hero-ren.webp" alt="Ren in a sage zip jacket and trouser over a butter turtleneck" width={511} height={1500} priority sizes="(min-width: 768px) 22vw, 40vw" className="h-full w-auto" />
            </div>
            <div className="absolute top-8 left-5 md:top-12 md:left-10">
              <nav aria-label="Breadcrumb" className="text-[12px] text-[#1c1a17]/70">
                The House <span className="mx-1 text-[#a3262b]">/</span> About
              </nav>
              <h1 id="house-heading" className="mt-5 font-serif text-[clamp(2.2rem,1.5rem+2.6vw,3.75rem)] leading-[1.02] tracking-[-0.02em] text-[#a3262b]">
                Made for the
                <br />
                way you live.
              </h1>
              <span className="mt-4 block h-px w-12 bg-[#a3262b]" aria-hidden />
            </div>
            <p className="absolute top-[11.5rem] left-5 text-[10px] tracking-[0.34em] uppercase md:top-14 md:right-10 md:left-auto md:text-[11px]">
              About / SET12 — 08
              <span className="mt-2 block h-px w-12 bg-[#a3262b]" aria-hidden />
            </p>
          </div>
        </section>

        {/* A wardrobe, considered */}
        <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-16 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:px-10 md:py-24" aria-labelledby="considered-heading">
          <div>
            <h2 id="considered-heading" className="font-serif text-[clamp(2.4rem,1.7rem+3vw,4.25rem)] leading-[1] tracking-[-0.03em]">
              A wardrobe,
              <br />
              considered.
            </h2>
            <span className="mt-6 block h-px w-12 bg-[#a3262b]" aria-hidden />
            <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-[#1c1a17]/80">
              MADE SAiNT brings clothing, footwear and complete looks into one considered wardrobe. Shape, texture and proportion guide the edit.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src="/home/tile-knit.webp" alt="Open-knit texture in navy, red and teal" fill sizes="(min-width: 768px) 28vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src="/home/tile-trousers.webp" alt="Pleats of a forest wool column trouser" fill sizes="(min-width: 768px) 28vw, 50vw" className="object-cover" />
            </div>
          </div>
        </section>

        {/* Principles */}
        <section className="mx-auto max-w-[1440px] px-5 md:px-10" aria-label="How the house works">
          <ol className="grid border-y border-[#1c1a17]/15 py-10 md:grid-cols-3 md:divide-x md:divide-[#1c1a17]/15">
            {PRINCIPLES.map((p) => (
              <li key={p.n} className="py-4 md:px-10 md:first:pl-0">
                <p className="font-serif text-[2.6rem] leading-none text-[#a3262b] tabular-nums">{p.n}</p>
                <h3 className="mt-3 font-serif text-[2rem] leading-tight">{p.title}</h3>
                <p className="mt-2 text-[15px] text-[#1c1a17]/75">{p.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Founder */}
        <section className="mx-auto grid max-w-[1200px] items-start gap-12 px-5 py-20 md:grid-cols-[340px_minmax(0,1fr)] md:px-10" aria-labelledby="founder-heading">
          <figure>
            <Image src="/house/founder.webp" alt={`${FOUNDER.name}, ${FOUNDER.role.toLowerCase()} of MADE SAiNT`} width={765} height={1024} className="h-auto w-full" />
            <figcaption className="mt-3 text-[11px] tracking-[0.3em] uppercase">{FOUNDER.name}</figcaption>
          </figure>
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase">The founder</p>
            <h2 id="founder-heading" className="mt-4 font-serif text-[clamp(2.2rem,1.6rem+2.4vw,3.6rem)] leading-[1.02] tracking-[-0.02em]">{copy.house.heading}</h2>
            <p className="mt-5 font-serif text-[1.35rem] italic">{copy.house.subheading}</p>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#1c1a17]/80">{copy.house.founder}</p>
            <p className="mt-8 font-serif text-[1.6rem]">{copy.house.conviction}</p>
            <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-[#1c1a17]/80">{copy.house.collection}</p>
            <div className="mt-10">
              <Pledge />
            </div>
          </div>
        </section>

        {/* The people */}
        <section className="border-t border-[#1c1a17]/10" aria-labelledby="people-heading">
          <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 id="people-heading" className="font-serif text-[clamp(1.9rem,1.4rem+2vw,3rem)] tracking-[-0.02em]">The people give the clothes their presence.</h2>
              <Link href="/line/lookbook" className="border-b border-[#a3262b] pb-0.5 font-serif text-[16px] text-[#a3262b]">Explore the lookbook →</Link>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {PEOPLE.map((p) => (
                <li key={p.name}>
                  <div className="relative aspect-[15/16] overflow-hidden bg-[#e2d9cb]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 31vw, 100vw" className="object-cover transition-transform duration-[1200ms] hover:scale-[1.03]" />
                  </div>
                  <p className="mt-4 text-center text-[12px] tracking-[0.4em] uppercase">{p.name}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[13px] text-[#1c1a17]/55">{copy.house.peopleDisclosure}</p>
          </div>
        </section>

        {/* Colour, with intention */}
        <section className="relative overflow-hidden bg-[#e2d9cb]" aria-labelledby="colour-intent-heading">
          <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-5 py-16 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:px-10 md:py-20">
            <div>
              <h2 id="colour-intent-heading" className="font-serif text-[clamp(2.2rem,1.6rem+2.6vw,3.75rem)] leading-[1.02] text-[#a3262b]">
                Colour, with
                <br />
                intention.
              </h2>
              <span className="mt-5 block h-px w-12 bg-[#a3262b]" aria-hidden />
              <p className="mt-5 max-w-xs text-[16px] leading-relaxed">Quiet foundations. Deliberate moments of colour.</p>
            </div>
            <div className="relative grid grid-cols-[1.3fr_1fr] items-end gap-4">
              <div className="relative aspect-[3/2]">
                <Image src="/home/card-1101.webp" alt="1101 Runner in Navy" fill sizes="(min-width: 768px) 40vw, 60vw" className="object-contain drop-shadow-[0_24px_30px_rgba(28,26,23,0.18)]" />
              </div>
              <div className="relative aspect-[4/5]">
                <Image src="/house-products/cutouts/smooth-turtleneck.webp" alt="Smooth Turtleneck in Light Grey" fill sizes="(min-width: 768px) 28vw, 40vw" className="object-contain drop-shadow-[0_24px_30px_rgba(28,26,23,0.14)]" />
              </div>
            </div>
          </div>
        </section>

        <PlaceChapter />
        <Campaign002 />

        {/* Closing band */}
        <section className="bg-[#1c1a17] text-[#f3ede4]" aria-labelledby="closing-heading">
          <div className="mx-auto max-w-[1440px] px-5 py-16 text-center md:px-10 md:py-24">
            <h2 id="closing-heading" className="font-sans text-[clamp(2.6rem,1.4rem+6vw,7rem)] leading-[0.92] font-black tracking-[-0.04em] uppercase">
              Once sinner.
              <br />
              Made Saint.
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/collection" className="inline-flex h-12 items-center bg-[#a3262b] px-7 text-[12px] tracking-[0.2em] uppercase hover:opacity-90">Explore the collection →</Link>
              <Link href="/wardrobe#introduction" className="inline-flex h-12 items-center border border-[#f3ede4] px-7 text-[12px] tracking-[0.2em] uppercase hover:bg-[#f3ede4] hover:text-[#1c1a17]">Begin a conversation →</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
