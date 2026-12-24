import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ARCHIVED_SERIES, PRODUCTS, SERIES_ORDER, SIZES, isArchived, productById, runnerHref, seriesHref } from "@/lib/business";
import { viewsFor } from "@/lib/catalog";
import { alignedFootwearImage } from "@/lib/footwear-assets";
import { withPublished } from "@/lib/atelier/publish";
import { ShopFooter, ShopHeader } from "@/components/shop/chrome";
import { ProductGallery } from "@/components/shop/gallery";
import { ArchiveNotice } from "@/components/shop/archive-notice";
import { OrderRequestForm } from "@/components/shop/order-request";
import { MadeToOrderNote } from "@/components/house/disclosures";
import { HashScroll } from "@/components/shop/hash-scroll";
import { ProductBreakdown, SeriesStoryPanel } from "@/components/shop/series-story";
import { breakdownForProduct, seriesStory } from "@/lib/series-story";

export function generateStaticParams() {
  return PRODUCTS.filter((p) => p.launch).map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = productById((await params).id);
  if (!p?.launch) return { title: "Footwear" };
  return {
    title: isArchived(p) ? `${p.name} · Archive` : p.name,
    description: isArchived(p) ? `${p.name}, from the MADE SAiNT footwear archive.` : `${p.name}. ${p.line}. Made to order, $${p.usd}.`,
  };
}

const short = (name: string) => name.replace("Runner, ", "");
const color = (name: string) => name.split("—").pop()?.trim() || short(name);

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = productById(id);
  if (!product?.launch) notFound();
  const views = await withPublished(product.id, viewsFor(product));
  const siblings = PRODUCTS.filter((p) => p.launch && p.series === product.series && p.id !== product.id);
  const story = seriesStory(product.series);
  const leadColorway = product.id === story.leadProductId;
  // A colourway with its own image set does not take the series hero on top of it.
  const editorialHero = leadColorway && !views.some((v) => v.src === story.editorialHero) && views.length < 2 ? story.editorialHero : null;
  const colourway = color(product.name);
  const alignedProfile = product.series === "1101" ? alignedFootwearImage("1101-runner", colourway) : undefined;
  const archived = isArchived(product);
  const breakdown = breakdownForProduct(story, product.id, product.materials, colourway);

  return (
    <div className="min-h-screen bg-[#f6f2eb] text-[#352a23]">
      <ShopHeader />
      <HashScroll />
      <main>
        <section id="gallery" className="scroll-mt-24 md:scroll-mt-28 mx-auto grid max-w-[1600px] grid-cols-1 items-start gap-4 px-[4.5%] pt-4 pb-6 md:gap-10 md:pt-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.95fr)] lg:gap-14 lg:pb-10" aria-label={`${product.series} ${colourway}`}>
          <ProductGallery views={views} editorialHero={editorialHero} productName={product.name} alignedProfile={alignedProfile} />

          <div className="contents md:block md:min-w-0 md:pb-8 lg:sticky lg:top-28 lg:self-start lg:pb-0">
            <div id="title" className="order-[-2] scroll-mt-36 md:scroll-mt-28">
              <p className="text-[11px] tracking-[0.22em] text-[#352a23] uppercase md:text-[12px]">Series</p>
              <p className="mt-2 font-serif text-[clamp(2.75rem,9vw,4rem)] md:text-[clamp(4.5rem,9vw,7.5rem)] leading-none tracking-[-0.04em] text-[#352a23]">
                {product.series}
              </p>
              <h1 className="mt-1 font-serif text-[clamp(2rem,4.5vw,3rem)] md:mt-3 md:text-[clamp(2.4rem,4.5vw,3.6rem)] leading-[1.05] tracking-[-0.02em]">
                {colourway}
              </h1>
            </div>

            <p className="md:mt-6 text-[11px] tracking-[0.18em] text-[#352a23] uppercase">{archived ? "Archive study" : "Made to Order"}</p>
            <p className="md:mt-3 max-w-md text-[16px] leading-relaxed text-[#352a23] md:text-[17px]">
              {leadColorway ? product.line : `${colourway} · Series ${product.series}`}
            </p>
            {product.notice ? (
              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-[#75695d]">{product.notice}</p>
            ) : null}
            {archived ? null : (
              <p className="md:mt-6 font-serif text-[clamp(2rem,3vw,2.6rem)] tabular-nums tracking-[-0.02em]">
                {"$" + product.usd.toLocaleString("en-US")}
              </p>
            )}
            <div className="order-[-1] md:mt-9">
              <p className="text-[11px] tracking-[0.18em] uppercase">
                Colour <span className="tracking-[0.08em] text-[#75695d]">/ {colourway}</span>
              </p>
              <div className="mt-2 flex min-w-0 gap-2 overflow-x-auto pb-1 md:mt-3">
                <Link
                  href={runnerHref(product.id)}
                  aria-current="page"
                  aria-label={colourway}
                  className="w-[57px] min-w-[57px] shrink-0 overflow-hidden ring-1 ring-[#352a23]"
                >
                  <span className="relative block aspect-square bg-[#ece3d5]">
                    <Image src={alignedProfile ?? product.image} alt="" fill sizes="57px" className="object-contain p-1" />
                  </span>
                </Link>
                {siblings.map((p) => (
                  <Link
                    key={p.id}
                    href={runnerHref(p.id)}
                    className="w-[57px] min-w-[57px] shrink-0 overflow-hidden opacity-75 hover:opacity-100"
                    title={color(p.name)}
                    aria-label={color(p.name)}
                  >
                    <span className="relative block aspect-square bg-[#ece3d5]">
                      <Image src={(product.series === "1101" ? alignedFootwearImage("1101-runner", color(p.name)) : undefined) ?? p.image} alt="" fill sizes="57px" className="object-contain p-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-9 border-t border-[#dfd6ca] pt-8">
              {archived ? (
                <ArchiveNotice productName={product.name} />
              ) : (
                <>
                  <OrderRequestForm productId={product.id} colourway={colourway} priceUsd={product.usd} sizes={SIZES} />
                  <MadeToOrderNote className="mt-10 border-t border-[#dfd6ca] pt-8" />
                </>
              )}
            </div>

            <div className="mt-10 divide-y divide-[#dfd6ca] border-y border-[#dfd6ca]">
              <details open className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[11px] tracking-[0.16em] uppercase">
                  Materials
                  <span className="text-base leading-none text-[#75695d]">▾</span>
                </summary>
                <ul className="mt-4 space-y-1.5 text-[15px] leading-relaxed text-[#75695d]">
                  {product.materials.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-3 text-[12px] tracking-[0.08em] text-[#75695d] uppercase">Code {product.id}</p>
              </details>
            </div>
          </div>
        </section>

        <SeriesStoryPanel story={story} leadColorway={leadColorway} />
        <ProductBreakdown parts={breakdown.parts} facts={breakdown.facts} leadName={breakdown.leadName} />

        <nav
          aria-label="Series"
          className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 border-t border-[#dfd6ca] px-[4.5%] py-10"
        >
          <p className="text-[11px] tracking-[0.18em] uppercase">Continue in the house</p>
          <div className="flex flex-wrap gap-6">
            {SERIES_ORDER.filter((series) => series === product.series || !ARCHIVED_SERIES.includes(series)).map((series) => (
              <Link
                key={series}
                href={series === product.series ? runnerHref(product.id) : seriesHref(series)}
                aria-current={series === product.series ? "page" : undefined}
                className={`text-[13px] tracking-[0.16em] uppercase ${
                  series === product.series ? "border-b border-[#352a23] pb-1" : "text-[#75695d] hover:text-[#352a23]"
                }`}
              >
                {series}
              </Link>
            ))}
            <Link href="/shop" className="text-[13px] tracking-[0.16em] text-[#75695d] uppercase hover:text-[#352a23]">
              Saint Fold · 0101 Genesis
            </Link>
          </div>
        </nav>
      </main>
      <ShopFooter />
    </div>
  );
}
