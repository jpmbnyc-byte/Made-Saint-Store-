import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CollectionIndex } from "@/components/house/collection-index";
import { PrintedJerseys } from "@/components/house/printed-jerseys";
import { SiteHeader, SiteFooter } from "@/components/house/site-chrome";
import { HOUSE_PRODUCTS, HOUSE_CATEGORIES, MADE_TO_ORDER, catalogueHref, type HouseProduct } from "@/lib/house-catalogue";

export const metadata: Metadata = {
  title: "The Collection",
  description: "Considered footwear, printed jerseys, trousers and clothing. Made to order.",
};

const sections = ["Denim", "Printed Jerseys", ...HOUSE_CATEGORIES.filter((category) => category !== "Denim")]
  .map((label) => ({ id: label.toLowerCase().replace(/[^a-z]+/g, "-"), label }));

function CatalogueCard({ product }: { product: HouseProduct }) {
  const denim = product.category === "Denim";
  const footwear = product.category === "Footwear";
  const href = catalogueHref(product.id);
  const preview = product.status === "development";
  const price = product.priceUsd ? `$${product.priceUsd.toLocaleString("en-US")}` : preview ? null : "Enquiry";
  const imageClass = denim
    ? "h-[38svh] min-h-56 max-h-[480px] bg-[#f7f7f7]"
    : footwear ? "aspect-[4/3] bg-[#e9e3d8]" : "aspect-[4/5] bg-[#e9e3d8]";

  return (
    <article id={product.id} className={`scroll-mt-32 ${denim ? "grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10" : ""}`}>
      <Link href={href} aria-label={`Explore ${product.name}`} className={`relative block overflow-hidden ${imageClass}`}>
        {product.image ? (
          <Image
            src={product.image}
            alt={`${product.name} — design reference`}
            fill
            sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw"
            className={footwear ? "object-cover" : "object-contain"}
          />
        ) : (
          <div className="flex h-full items-center justify-center p-8 text-center">
            <span className="font-serif text-3xl">{product.name}</span>
          </div>
        )}
      </Link>
      <div>
        <p className="mt-4 text-xs uppercase tracking-[.15em] text-black/60">
          {preview ? "Design preview" : "Made to Order"}{price && ` · ${price}`}
        </p>
        <h3 className="mt-2 font-serif text-2xl"><Link href={href}>{product.name}</Link></h3>
        <p className="mt-2 text-sm">{product.description}</p>
        {denim ? (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {product.colors.map((color) => (
              <Link key={color} className="underline underline-offset-4" href={`${href}?color=${encodeURIComponent(color)}`}>{color}</Link>
            ))}
          </div>
        ) : <p className="mt-2 text-sm text-black/60">{product.colors.join(" · ")}</p>}
        <Link className="mt-4 inline-block border-b border-black pb-1 text-sm" href={href}>
          {footwear ? "Order this pair" : "Explore this piece"}
        </Link>
      </div>
    </article>
  );
}

export default function CollectionPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#f5f0e8] text-[#1c1a17]">
      <SiteHeader active="collection" />
      <main className="mx-auto max-w-[1440px] px-5 md:px-10">
        <header className="flex items-baseline justify-between gap-4 border-b border-black/10 py-5">
          <h1 className="font-serif text-3xl md:text-4xl">The Collection</h1>
        </header>
        {sections.map(({ id, label }) => (
          <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="scroll-mt-32 border-t border-black/10 py-6 focus:outline-none md:py-9">
            <h2 id={`${id}-title`} className="font-serif text-3xl md:text-4xl">{label}</h2>
            {id === "printed-jerseys" ? <PrintedJerseys /> : (
              <div className={id === "denim" ? "mt-4" : "mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
                {HOUSE_PRODUCTS.filter((product) => product.category === label).map((product) => (
                  <CatalogueCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </section>
        ))}
        <CollectionIndex sections={sections} />
        <p className="mt-8 max-w-xl text-sm text-black/70">{MADE_TO_ORDER}</p>
        <section className="my-10 bg-[#1c1a17] p-10 text-[#f5f0e8] md:p-16">
          <p className="text-xs tracking-[.2em] uppercase">Private Wardrobe</p>
          <h2 className="mt-4 font-serif text-5xl">A wardrobe for the way you live.</h2>
          <Link href="/wardrobe" className="mt-6 inline-block border-b pb-1">Explore Private Wardrobe</Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
