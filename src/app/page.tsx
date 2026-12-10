import Link from "next/link";
import type { Metadata } from "next";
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

/**
 * Home sequence:
 * hero → arrival looks → Fort Greene film → categories → signature footwear → colour edit → pieces → make it your look → Private Wardrobe → archive chapters → The House → client services.
 */
export default function Home() {
  return (
    <div className="bg-[#f7f7f5] text-[#1c1a17]">
      <Mast />
      <HomeHero />
      <ArrivalSlideshow />
      <section aria-labelledby="fort-greene-film" className="mx-auto grid max-w-5xl items-center gap-5 px-5 py-10 sm:grid-cols-2 sm:gap-12 md:py-16">
        <video controls playsInline muted preload="none" width={1080} height={1620}
          poster="/campaign/fort-greene.webp" aria-label="The Saint Fold in Fort Greene, a silent ten-second film"
          className="mx-auto block aspect-[2/3] max-h-[68svh] w-auto max-w-full bg-stone-100">
          <source src="/campaign/fort-greene.mp4" type="video/mp4" />
        </video>
        <div>
          <p className="text-xs uppercase tracking-[.18em]">Fort Greene, Brooklyn</p>
          <h2 id="fort-greene-film" className="mt-3 font-serif text-4xl md:text-5xl">The Saint Fold</h2>
          <Link href="/collection/saint-fold-jacket" className="mt-5 inline-block border-b border-current pb-1 text-sm">Explore the jacket</Link>
        </div>
      </section>
      <CategoryBand />
      <SignatureFootwear />
      <ColourEdit />
      <PiecesTogether />
      <MakeItYourLook />
      <WardrobeChapter />
      <HomeArchive />
      <TheHouse />
      <ClientServices />
      <ShopFooter />
    </div>
  );
}
