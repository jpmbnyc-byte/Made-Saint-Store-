import type { Metadata } from "next";
import { ShopFooter } from "@/components/shop/chrome";
import { Mast } from "@/components/house/mast";
import { HomeHero } from "@/components/house/home-hero";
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
 * hero → categories → signature footwear → colour edit → pieces → make it your look → Private Wardrobe → archive chapters → The House → client services.
 */
export default function Home() {
  return (
    <div className="bg-[#faf7f2] text-[#1c1a17]">
      <Mast />
      <main id="main" className="[&_section[id]]:scroll-mt-24">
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
