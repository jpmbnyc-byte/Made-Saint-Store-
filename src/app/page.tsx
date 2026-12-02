import type { Metadata } from "next";
import { ShopFooter } from "@/components/shop/chrome";
import { Mast } from "@/components/house/mast";
import { HomeHero } from "@/components/house/home-hero";
import { MiamiEdit } from "@/components/house/miami-edit";
import { SignatureFootwear } from "@/components/house/signature-footwear";
import { HomeCollection } from "@/components/house/home-collection";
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
 * hero → Miami edit → signature footwear → collection → Private Wardrobe → archive chapters → The House → client services.
 */
export default function Home() {
  return (
    <div className="bg-[#f7f7f5] text-[#1c1a17]">
      <Mast />
      <HomeHero />
      <MiamiEdit />
      <SignatureFootwear />
      <HomeCollection />
      <WardrobeChapter />
      <HomeArchive />
      <TheHouse />
      <ClientServices />
      <ShopFooter />
    </div>
  );
}
