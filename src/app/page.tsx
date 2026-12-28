import { BrooklynLook } from "@/components/house/brooklyn-look";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShopFooter } from "@/components/shop/chrome";
import { Mast } from "@/components/house/mast";
import { KildareHero } from "@/components/house/kildare-hero";
import { HomeHero } from "@/components/house/home-hero";
import { ArrivalSlideshow } from "@/components/house/arrival-slideshow";
import { SignatureFootwear } from "@/components/house/signature-footwear";
import { ColourEdit, PiecesTogether } from "@/components/house/home-sections";
import { EditorialCategoryGrid } from "@/components/house/editorial-category-grid";
import { WardrobeChapter } from "@/components/house/wardrobe-chapter";
import { EditEntry } from "@/components/house/edit-entry";
import { HomeArchive } from "@/components/house/home-archive";
import { TheHouse } from "@/components/house/the-house";
import { ClientServices } from "@/components/house/client-services";
import { LigaRetroFilm } from "@/components/house/liga-retro-film";
import { copy } from "@/lib/copy";

export const metadata: Metadata = {
  title: { absolute: copy.seo.home.title },
  description: copy.seo.home.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: copy.seo.home.title,
    description: copy.seo.home.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "MADE SAiNT" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
};

const HOME_EDITORIAL = [
  {
    label: "The Signature Leisure Suit",
    href: "/collection/sets/signature-leisure-suit/carbon",
    image: "/home/editorial-hero/signature-leisure-suit-atelier.webp",
    alt: "The Carbon Signature Leisure Suit during a private fitting study",
  },
  {
    label: "The Private Wardrobe",
    href: "/wardrobe",
    image: "/home/editorial-hero/private-fitting-atelier.webp",
    alt: "A private fitting of a checked MADE SAiNT jacket",
  },
  {
    label: "The Collection",
    href: "/collection",
    image: "/home/editorial-hero/collection-atelier.webp",
    alt: "A black MADE SAiNT zip blouson and pleated tailoring",
  },
  {
    label: "1212 Runner",
    href: "/collection/sculpted-runner-black-bone",
    image: "/house-products/launch/1212-hero.webp",
    alt: "1212 Runner in Cognac / Oxblood / Ivory, three-quarter design visualization",
  },
  {
    label: "Footwear",
    href: "/shop",
    image: "/home/editorial-hero/1101-design-sketch.webp",
    alt: "1101 Runner design sketch showing the side profile, heel and outsole beside material swatches",
  },
] as const;

export default function Home() {
  return (
    <div className="bg-[#f5f0e8] text-[#1c1a17]">
      <Mast />
      <main style={{ padding: 0 }}>
        <section aria-labelledby="editorial-hero-heading">
          <h1 id="editorial-hero-heading" className="sr-only">MADE SAiNT — Made for the individual</h1>
          <KildareHero />
          <div className="grid w-full grid-cols-1 bg-[#171717] sm:grid-cols-2">
            {HOME_EDITORIAL.map((chapter) => (
              <Link
                key={chapter.href}
                href={chapter.href}
                className={`group relative isolate block w-full min-w-0 overflow-hidden focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-4 ${chapter.label === "Footwear" ? "aspect-video bg-[#d9bca0] text-white sm:col-span-2 sm:max-h-[650px] sm:text-[#1c1a17] focus-visible:outline-[#1c1a17]" : "aspect-[3/4] sm:aspect-[4/5] text-white focus-visible:outline-white"}`}
              >
                <Image
                  src={chapter.image}
                  alt={chapter.alt}
                  fill
                  sizes={chapter.label === "Footwear" ? "100vw" : "(min-width: 640px) 50vw, 100vw"}
                  priority={false}
                  className={chapter.label === "Footwear" ? "object-contain object-center" : "object-cover object-center"}
                />
                <span aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-black/60 to-transparent ${chapter.label === "Footwear" ? "sm:hidden" : ""}`} />
                <span className="absolute inset-x-0 bottom-0 px-5 pb-5 pt-12 font-sans text-[13px] font-normal leading-snug tracking-[0.015em] sm:px-7 sm:pb-7 sm:text-sm lg:px-9 lg:pb-8">
                  <span className="border-b border-transparent pb-0.5 group-hover:border-current group-focus-visible:border-current">{chapter.label}</span>
                </span>
              </Link>
            ))}
          </div>
          <p className="bg-[#f5f0e8] px-5 py-3 text-right font-sans text-[11px] text-[#1c1a17]/70 sm:px-9">Editorial design studies.</p>
          <nav aria-label="Ways to shop" className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-center gap-x-6 px-5 pt-8 pb-12 font-sans sm:gap-x-10 sm:pt-12 sm:pb-16">
            {[
              ["Shop sets", "/collection#shop-sets"],
              ["Shop pieces", "/collection"],
              ["Shop curated looks", "/pieces"],
              ["Build a look", "/look"],
              ["Build a wardrobe", "/wardrobe"],
            ].map(([label, href]) => <Link key={href} href={href} className="inline-flex min-h-11 items-center justify-center text-center text-[13px] underline decoration-[#1c1a17]/25 underline-offset-4 hover:text-[#B03236] focus-visible:outline-2 focus-visible:outline-offset-2">{label}</Link>)}
          </nav>
        </section>
        <EditEntry />
        <div className="px-3 pt-10 lg:px-5 lg:pt-16">
        <BrooklynLook />
        <div className="-mx-3 mb-8 lg:-mx-5"><LigaRetroFilm /></div>
        <WardrobeChapter />
        <EditorialCategoryGrid />
        <ArrivalSlideshow headingLevel="h2" />
        <HomeHero />
        <SignatureFootwear />
        <ColourEdit />
        <PiecesTogether />
        <HomeArchive />
        <TheHouse />
        <ClientServices />
        </div>
      </main>
      <ShopFooter />
    </div>
  );
}
