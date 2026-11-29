import type { Metadata } from "next";
import { ShopFooter } from "@/components/shop/chrome";
import { Mast } from "@/components/house/mast";
import { EditorialHero } from "@/components/house/editorial-hero";
import { HomeSignature } from "@/components/house/home-signature";
import Link from "next/link";
import { WardrobeChapter } from "@/components/house/wardrobe-chapter";
import { HomeArchive } from "@/components/house/home-archive";
import { TheHouse } from "@/components/house/the-house";
import { ClosingCta } from "@/components/house/closing-cta";
import { copy } from "@/lib/copy";

export const metadata: Metadata = {
  title: { absolute: copy.seo.home.title },
  description: copy.seo.home.description,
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
 * campaign hero → house signature → 1101 → Private Wardrobe → archive chapters → The House → enquire.
 */
export default function Home() {
  return (
    <div className="bg-[#f7f7f5] text-[#1c1a17]">
      <Mast />
      <EditorialHero />
      <HomeSignature />
      <section className="mx-auto max-w-[1100px] px-5 py-16 md:px-8"><p className="text-xs uppercase tracking-[.2em]">The Collection</p><h2 className="mt-4 font-serif text-5xl">In your own measure.</h2><p className="mt-4 max-w-lg">Considered footwear, trousers and layers for everyday life.</p><div className="mt-8 flex flex-wrap gap-5"><Link href="/collection" className="border-b pb-2">Explore the collection</Link><Link href="/collection#trousers" className="border-b pb-2">Trousers</Link><Link href="/collection#footwear" className="border-b pb-2">Footwear</Link></div></section>
      <WardrobeChapter />
      <HomeArchive />
      <TheHouse />
      <ClosingCta />
      <ShopFooter />
    </div>
  );
}
