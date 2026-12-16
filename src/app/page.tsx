import type { Metadata } from "next";
import Link from "next/link";
import { LAUNCH_SUIT_PRICE, formatCollectionPrice, tonalStudioPhoto } from "@/lib/launch-assortment";
import { collectionSetHref } from "@/lib/collection-sets";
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

export default function Home() {
  return (
    <div className="bg-[#f5f0e8] text-[#1c1a17]">
      <Mast />
      <main>
        <section aria-labelledby="signature-suit-heading" className="bg-[#e8d9c9]">
          <div className="relative grid overflow-hidden lg:aspect-video lg:content-center lg:bg-[#382820]">
            <picture className="block aspect-[4/5] lg:absolute lg:inset-0 lg:aspect-auto">
              <source media="(min-width: 1024px)" srcSet={tonalStudioPhoto("Carbon", "wide")} />
              <img src={tonalStudioPhoto("Carbon", "mobile")} alt="The Carbon Signature Leisure Suit with a notch-lapel jacket and pleated trouser, styled with taupe runners in a warm brown studio" width={752} height={940} fetchPriority="high" className="h-full w-full object-cover object-top" />
            </picture>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-[#211610]/45 via-transparent to-transparent lg:block" />
            <div className="relative mx-auto w-full max-w-[1440px] px-5 py-8 md:px-10 lg:py-20">
              <div className="max-w-[25rem] lg:max-w-[38%]">
                <p className="ms-kicker lg:text-[#e7c8b0]">The Tonal Collection</p>
                <h1 id="signature-suit-heading" className="ms-display mt-3 lg:text-[#f5f0e8]">The Signature Leisure Suit</h1>
                <p className="ms-lede mt-4 lg:text-[#f5f0e8]/90">A notch-lapel jacket and pleated trouser in Italian stretch cloth, in Carbon and Olive.</p>
                <Link href={collectionSetHref("signature-leisure-suit", "Carbon")} className="ms-cta mt-6 bg-[#1c1a17] text-[#f5f0e8] lg:bg-[#f5f0e8] lg:text-[#1c1a17]">Explore the suit · {formatCollectionPrice(LAUNCH_SUIT_PRICE)}</Link>
              </div>
            </div>
          </div>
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
        <section aria-labelledby="liga-roma-editorial" className="bg-[#30271f] text-[#f5f0e8]">
          <div className="relative lg:aspect-video lg:overflow-hidden">
            <picture className="block lg:absolute lg:inset-0">
              <source media="(min-width: 1024px)" srcSet="/liga-retro/liga-roma-hero.webp" />
              <img src="/liga-retro/liga-roma-oxblood-worn.webp" alt="AI styling study of Malik in the Oxblood Sash integrated jersey, camel trousers and Brown Mesh 1101 runners" width={1122} height={1402} loading="lazy" className="w-full lg:h-full lg:object-cover" />
            </picture>
            <div className="relative px-6 py-10 lg:absolute lg:left-[6%] lg:top-1/2 lg:max-w-[31%] lg:-translate-y-1/2 lg:bg-[#30271f]/65 lg:p-7">
              <p className="text-xs uppercase tracking-[.18em] text-[#e7d7c1]">Liga Roma</p>
              <h2 id="liga-roma-editorial" className="mt-3 font-serif text-4xl leading-tight lg:text-5xl">An authentic sense of style.</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed">The spirit of Italian football, reimagined through integrated shirting and relaxed tailoring.</p>
              <Link href="/liga-retro" className="mt-6 inline-flex min-h-11 items-center border-b border-current text-sm">Explore Liga Roma</Link>
              <p className="mt-4 text-xs text-[#e7d7c1]">AI styling study · Design preview</p>
            </div>
          </div>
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
