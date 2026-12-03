import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { isArchived, productsIn, runnerHref, statusLine, type Product } from "@/lib/business";
import { QUESTIONS } from "@/lib/questions";
import { SeriesPlate } from "@/components/shop/series-plate";
import { ShopFooter, ShopHeader } from "@/components/shop/chrome";
import { HashScroll } from "@/components/shop/hash-scroll";
import { copy } from "@/lib/copy";
import { seriesStory } from "@/lib/series-story";

const colorOf = (name: string) => name.split("—").pop()?.trim() ?? name;

function Listing({ product, frame }: { product: Product; frame: string }) {
  return (
    <Link href={runnerHref(product.id)} className="block">
      <span className={`relative block bg-[#f3efe8] ${frame}`}>
        <Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-contain" />
      </span>
      <SeriesPlate series={product.series} size="sm" className="mt-3" />
      <span className="mt-2 block font-serif text-2xl leading-none">{colorOf(product.name)}</span>
      {isArchived(product) ? null : <span className="mt-2 block text-sm tabular-nums">{"$" + product.usd.toLocaleString("en-US")} · Made to Order</span>}
      <span className="mt-2 block text-[11px] tracking-[0.14em] uppercase">{isArchived(product) ? copy.footwearCollection.cardAction : "Order"}</span>
    </Link>
  );
}

export const metadata: Metadata = {
  title: { absolute: copy.seo.shop.title },
  description: copy.seo.shop.description,
};

export default async function ShopPage() {
  const wardrobe = productsIn("0106");
  const lead = productsIn("1101");
  const sculpted = productsIn("1213");
  const mesh = productsIn("0929");
  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#1c1a17]">
      <ShopHeader status={statusLine()} />
      <HashScroll />

      <section className="mx-auto max-w-[1100px] px-5 pt-12 md:px-8 md:pt-16">
        <h1 className="font-serif text-[44px] leading-[0.95] text-[#1c1a17] md:text-[64px]">Footwear</h1>
        <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#1c1a17]/75">
          The 1101 runner is available to order, made to order for you. Saint Fold and 0101 Genesis are in the{" "}
          <Link href="/collection#footwear" className="underline underline-offset-4">collection</Link>. Earlier series are kept below as archive studies.
        </p>
      </section>

      <section id="1101" className="scroll-mt-36 border-t border-[#1c1a17]/10 bg-[#f6f4ef] md:scroll-mt-28">
        <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-8 md:py-16">
          <SeriesPlate series="1101" size="md" />
          <p className="mt-4 max-w-xl font-serif text-[22px] italic">{seriesStory("1101").quote}</p>
          <p className="mt-2 text-[13px] uppercase tracking-[0.08em] text-[#1c1a17]/60">{seriesStory("1101").date} · {seriesStory("1101").feast}</p>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#1c1a17]/75">
            Taupe, Brown Mesh, Teal, Navy, Blush and Onyx. $550, made to order.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {lead.map((p) => (
              <li key={p.id}>
                <Listing product={p} frame="aspect-square" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="archive-heading" className="mx-auto max-w-[1100px] px-5 pt-16 md:px-8">
        <p className="text-[11px] tracking-[0.2em] text-[#1c1a17]/55 uppercase">Archive</p>
        <h2 id="archive-heading" className="mt-2 font-serif text-4xl">Earlier series</h2>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#1c1a17]/70">{copy.footwearCollection.intro} Kept for their design history; not currently offered.</p>
      </section>

      <section id="0106" className="mx-auto max-w-[1100px] scroll-mt-36 px-5 py-12 md:scroll-mt-28 md:px-8 md:py-16">
        <SeriesPlate series="0106" size="md" />
        <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#1c1a17]/75">
          Rust / Espresso, Ochre / Forest, Forest / Stone, Cobalt / Ivory, Rose / Taupe, Butter / Sulphur and Midnight / Pearl.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {wardrobe.map((p) => (
            <li key={p.id}>
              <Listing product={p} frame="aspect-[2/1]" />
            </li>
          ))}
        </ul>
      </section>

      <section id="1213" className="mx-auto max-w-[1100px] scroll-mt-36 border-t border-[#1c1a17]/10 px-5 py-16 md:scroll-mt-28 md:px-8">
        <SeriesPlate series="1213" size="md" />
          <p className="mt-4 max-w-xl font-serif text-[22px] italic">{seriesStory("1213").quote}</p>
          <p className="mt-2 text-[13px] uppercase tracking-[0.08em] text-[#1c1a17]/60">{seriesStory("1213").date} · {seriesStory("1213").feast}</p>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#1c1a17]/70">
          Espresso, Olive, Mineral Blue, Midnight, Chestnut, Sacred Light and Graphite.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3">
          {sculpted.map((p) => (
            <Listing key={p.id} product={p} frame="aspect-square" />
          ))}
        </div>
      </section>

      <section id="0929" className="mx-auto max-w-[1100px] scroll-mt-36 px-5 py-12 md:scroll-mt-28 md:px-8 md:py-16">
        <SeriesPlate series="0929" size="md" />
          <p className="mt-4 max-w-xl font-serif text-[22px] italic">{seriesStory("0929").quote}</p>
          <p className="mt-2 text-[13px] uppercase tracking-[0.08em] text-[#1c1a17]/60">{seriesStory("0929").date} · {seriesStory("0929").feast}</p>
        <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#1c1a17]/75">
          Navy / Ivory, Navy / Sand and Washed / Indigo.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {mesh.map((p) => (
            <li key={p.id}>
              <Listing product={p} frame="aspect-[2/3]" />
            </li>
          ))}
        </ul>
      </section>

      <section id="faq" className="mx-auto max-w-[900px] scroll-mt-28 px-5 py-20 md:px-8">
        <h2 className="font-serif text-4xl md:text-5xl">Questions</h2>
        <div className="mt-8 divide-y divide-[#1c1a17]/12 border-y border-[#1c1a17]/12">
          {QUESTIONS.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px]">
                {f.q}
                <span className="text-xl leading-none text-[#1c1a17]/40 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#1c1a17]/70">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <ShopFooter />
    </div>
  );
}
