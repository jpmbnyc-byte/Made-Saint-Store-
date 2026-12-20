import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShopFooter } from "@/components/shop/chrome";
import { Mast } from "@/components/house/mast";
import { HomeHero } from "@/components/house/home-hero";
import { ArrivalSlideshow } from "@/components/house/arrival-slideshow";
import { SignatureFootwear } from "@/components/house/signature-footwear";
import { ColourEdit, MakeItYourLook, PiecesTogether } from "@/components/house/home-sections";
import { EditorialCategoryGrid } from "@/components/house/editorial-category-grid";
import { WardrobeChapter } from "@/components/house/wardrobe-chapter";
import { HomeArchive } from "@/components/house/home-archive";
import { TheHouse } from "@/components/house/the-house";
import { ClientServices } from "@/components/house/client-services";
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
    image: "/home/editorial-hero/signature-leisure-suit.webp",
    alt: "The Carbon Signature Leisure Suit during a private fitting study",
  },
  {
    label: "The Private Wardrobe",
    href: "/wardrobe",
    image: "/home/editorial-hero/private-fitting.webp",
    alt: "A private fitting of a checked MADE SAiNT jacket",
  },
  {
    label: "The Collection",
    href: "/collection",
    image: "/home/editorial-hero/collection.webp",
    alt: "A black MADE SAiNT zip blouson and pleated tailoring",
  },
  {
    label: "Footwear",
    href: "/collection#footwear",
    image: "/home/editorial-hero/footwear.webp",
    alt: "A fitting study of the trouser break above a wave-panel MADE SAiNT runner",
  },
] as const;

export default function Home() {
  return (
    <div className="bg-[#f5f0e8] text-[#1c1a17]">
      <Mast />
      <main>
        <section aria-labelledby="editorial-hero-heading">
          <h1 id="editorial-hero-heading" className="sr-only">MADE SAiNT — Made for the individual</h1>
          <div className="grid w-full grid-cols-1 bg-[#171717] sm:grid-cols-2 lg:grid-cols-4">
            {HOME_EDITORIAL.map((chapter, index) => (
              <Link
                key={chapter.href}
                href={chapter.href}
                className="group relative isolate block aspect-[4/5] w-full min-w-0 overflow-hidden text-white focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
              >
                <Image
                  src={chapter.image}
                  alt={chapter.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  priority={index === 0}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transform-none"
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 pb-6 pt-16 lg:px-7 lg:pb-7">
                  <span className="font-serif text-xl leading-tight sm:text-2xl lg:text-[clamp(1.25rem,1.8vw,2rem)]">{chapter.label}</span>
                  <span aria-hidden="true" className="text-xl transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none">↗</span>
                </span>
              </Link>
            ))}
          </div>
          <p className="bg-[#f5f0e8] px-4 py-2 text-right text-[10px] text-[#1c1a17]/70">AI-assisted editorial design studies.</p>
          <nav aria-label="Ways to shop" className="grid grid-cols-2 divide-x divide-[#1c1a17]/10 border-y border-[#1c1a17]/15 bg-[#f5f0e8] sm:grid-cols-5">
            {[
              ["Shop sets", "/collection#shop-sets"],
              ["Shop pieces", "/collection"],
              ["Shop curated looks", "/pieces"],
              ["Build a look", "/look"],
              ["Build a wardrobe", "/wardrobe"],
            ].map(([label, href]) => <Link key={href} href={href} className="flex min-h-14 items-center justify-center px-3 text-center text-sm hover:text-[#9b2930] focus-visible:outline-2 focus-visible:-outline-offset-2 last:max-sm:col-span-2">{label}</Link>)}
          </nav>
        </section>
        <EditorialCategoryGrid />
        <ArrivalSlideshow headingLevel="h2" />
        <HomeHero />
        <SignatureFootwear />
        <ColourEdit />
        <PiecesTogether />
        <MakeItYourLook />
        <WardrobeChapter />
        <HomeArchive />
        <TheHouse />
        <ClientServices />
      </main>
      <ShopFooter />
    </div>
  );
}
