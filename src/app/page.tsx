import type { Metadata } from "next";
import Link from "next/link";
import { LAUNCH_SUIT_PRICE, formatCollectionPrice } from "@/lib/launch-assortment";
import { ShopFooter } from "@/components/shop/chrome";
import { Mast } from "@/components/house/mast";
import { HomeHero } from "@/components/house/home-hero";
import { ArrivalSlideshow } from "@/components/house/arrival-slideshow";
import { SignatureFootwear } from "@/components/house/signature-footwear";
import { CategoryBand, ColourEdit, MakeItYourLook, PiecesTogether } from "@/components/house/home-sections";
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

export default function Home() {
  return (
    <div className="bg-[#f5f0e8] text-[#1c1a17]">
      <Mast />
      <main>
        <section aria-labelledby="signature-suit-heading" className="bg-[#e8d9c9]">
          <div className="relative grid overflow-hidden lg:min-h-[min(64svh,720px)] lg:content-center">
            <picture className="block aspect-[4/5] lg:absolute lg:inset-0 lg:aspect-auto">
              <source media="(min-width: 1024px)" srcSet="/editorial/tonal/launch/carbon-hero-desktop.webp" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/editorial/tonal/launch/carbon-look-mobile.webp" alt="The Carbon Signature Leisure Suit worn in a stone arcade" width={640} height={800} fetchPriority="high" className="h-full w-full object-cover object-top" />
            </picture>
            <div className="relative mx-auto w-full max-w-[1440px] px-5 py-8 md:px-10 lg:py-20">
              <div className="max-w-[25rem] lg:max-w-[38%]">
                <p className="ms-kicker">The Tonal Collection</p>
                <h1 id="signature-suit-heading" className="ms-display mt-3">The Signature Leisure Suit</h1>
                <p className="ms-lede mt-4">A collared jacket and pleated trouser in Carbon and Olive.</p>
                <Link href="/collection#tonal-launch" className="ms-cta mt-6 bg-[#1c1a17] text-[#f5f0e8]">Explore the suit · {formatCollectionPrice(LAUNCH_SUIT_PRICE)}</Link>
              </div>
            </div>
          </div>
          <nav aria-label="Ways to shop" className="grid grid-cols-2 divide-x divide-[#1c1a17]/10 border-y border-[#1c1a17]/15 bg-[#f5f0e8] sm:grid-cols-4">
            {[
              ["Shop pieces", "/collection"],
              ["Shop curated looks", "/pieces"],
              ["Build a look", "/look"],
              ["Build a wardrobe", "/wardrobe"],
            ].map(([label, href]) => <Link key={href} href={href} className="flex min-h-14 items-center justify-center px-3 text-center text-sm hover:text-[#9b2930] focus-visible:outline-2 focus-visible:-outline-offset-2">{label}</Link>)}
          </nav>
        </section>
        <ArrivalSlideshow headingLevel="h2" />
        <HomeHero />
        <CategoryBand />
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
