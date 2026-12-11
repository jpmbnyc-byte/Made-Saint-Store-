import type { Metadata } from "next";
import { LAUNCH_ASSORTMENT, LAUNCH_SUIT_COLORS, LAUNCH_SUIT_PRICE, TONAL_LAUNCH_ASSETS, formatCollectionPrice, launchJacket, launchTrouser } from "@/lib/launch-assortment";
import { PageIntro } from "@/components/house/page-intro";
import Image from "next/image";
import Link from "next/link";
import { SectionIndex } from "@/components/house/section-index";
import { PrintedJerseys } from "@/components/house/printed-jerseys";
import { SiteHeader, SiteFooter } from "@/components/house/site-chrome";
import { COLLECTION_SECTIONS, HOUSE_PRODUCTS, MADE_TO_ORDER, catalogueHref, type HouseProduct } from "@/lib/house-catalogue";

export const metadata: Metadata = {
  title: "The Collection",
  description: "Considered footwear, printed jerseys, trousers and clothing. Made to order.",
};

function CatalogueCard({ product, heading: Heading = "h3" }: { product: HouseProduct; heading?: "h3" | "h4" }) {
  const denim = product.category === "Denim";
  const footwear = product.category === "Footwear";
  const href = catalogueHref(product.id);
  const preview = product.status === "development";
  const price = product.priceUsd ? formatCollectionPrice(product.priceUsd) : preview ? null : "Enquiry";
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
            sizes={denim ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            className={footwear ? "object-cover" : "object-contain"}
          />
        ) : (
          <div className="flex h-full items-center justify-center p-8 text-center">
            <span className="text-sm">{preview ? "In development" : product.name}</span>
          </div>
        )}
      </Link>
      <div>
        <p className="mt-4 text-xs uppercase tracking-[.15em] text-black/60">
          {preview ? "Design preview" : "Made to Order"}{price && ` · ${price}`}
        </p>
        <Heading className="mt-2 font-serif text-2xl"><Link href={href}>{product.name}</Link></Heading>
        <p className="mt-2 text-sm">{product.description}</p>
        {denim ? (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {product.colors.map((color) => (
              <Link key={color} className="underline underline-offset-4" href={`${href}?color=${encodeURIComponent(color)}`}>{color}</Link>
            ))}
          </div>
        ) : <p className="mt-2 text-sm text-black/60">{product.colors.join(" · ")}</p>}
        <Link className="mt-4 inline-block border-b border-black pb-1 text-sm" href={href}>
          {product.status === "order" && footwear ? "Order this pair" : product.id === "sculpted-runner-black-bone" ? "Register interest" : "Explore this piece"}
        </Link>
      </div>
    </article>
  );
}

function SignatureLeisureSuit() {
  return (
    <section id="tonal-launch" aria-labelledby="tonal-launch-title" className="scroll-mt-28 border-y border-black/10 bg-[#eee7db]">
      <div className="mx-auto max-w-[1200px] px-5 py-10 md:px-8 md:py-14">
        <div className="max-w-2xl">
          <p className="ms-kicker">The Tonal Collection</p>
          <h2 id="tonal-launch-title" className="ms-display mt-3">The Signature Leisure Suit</h2>
          <p className="ms-lede mt-4">A collared jacket and pleated trouser in Carbon and Olive, with a tonal chest signature and clean back.</p>
          <p className="mt-4 text-sm"><strong>{formatCollectionPrice(LAUNCH_SUIT_PRICE)}</strong> for the jacket and trouser. Choose each piece and size separately.</p>
        </div>
        <div className="mt-7 grid gap-7 sm:grid-cols-2 md:gap-10">
          {LAUNCH_SUIT_COLORS.map(({ name }) => (
            <article key={name} aria-label={name}>
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden bg-[#e5d6c4]">
                  <Image src={`${TONAL_LAUNCH_ASSETS}${name.toLowerCase()}-look-mobile.webp`} alt={`The Signature Leisure Suit in ${name}`} fill sizes="(min-width: 1200px) 548px, (min-width: 640px) 50vw, 100vw" className="object-cover" priority={name === "Carbon"} />
                </div>
                <figcaption className="mt-3 font-serif text-3xl">{name}</figcaption>
              </figure>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                {[launchJacket, launchTrouser].map((piece) => (
                  <Link key={piece.id} href={`${catalogueHref(piece.id)}?color=${encodeURIComponent(name)}`}
                    className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:text-[#9b2930]">
                    {piece.id === launchJacket.id ? "Choose jacket" : "Choose trouser"} · {formatCollectionPrice(piece.priceUsd)}
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CollectionPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#f5f0e8] text-[#1c1a17]">
      <SiteHeader active="collection" />
      <main>
        <PageIntro
          title="The Collection"
          description="A signature leisure suit in two tones, with knitwear, denim and accessories for the opening edit."
          links={[{ href: "#tonal-launch", label: "Explore the suit" }, { href: "#opening-edit", label: "See the opening edit" }]}
        />
        <SignatureLeisureSuit />
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <section id="opening-edit" aria-labelledby="opening-edit-title" className="scroll-mt-28 py-10 md:py-14">
            <h2 id="opening-edit-title" className="ms-title">The opening edit</h2>
            <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {LAUNCH_ASSORTMENT.slice(2).map(({ product }) => <CatalogueCard key={product.id} product={product} />)}
            </div>
          </section>
          <h2 className="ms-title border-t border-black/10 pt-10 pb-5">Browse the full collection</h2>
          {COLLECTION_SECTIONS.map(({ id, label }) => (
            <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="scroll-mt-32 border-t border-black/10 py-6 focus:outline-none md:py-9">
              <h3 id={`${id}-title`} className="font-serif text-3xl md:text-4xl">{label}</h3>
              {LAUNCH_ASSORTMENT.slice(2).some(({ product }) => product.category === label) && (
                <p className="mt-2 flex flex-wrap gap-x-5 text-sm">
                  {LAUNCH_ASSORTMENT.slice(2).filter(({ product }) => product.category === label).map(({ product }) => (
                    <Link key={product.id} href={catalogueHref(product.id)} className="inline-flex min-h-11 items-center underline underline-offset-4">{product.name}</Link>
                  ))}
                </p>
              )}
              {id === "printed-jerseys" ? <PrintedJerseys /> : (
                <div className={id === "denim" ? "mt-4" : "mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
                  {HOUSE_PRODUCTS.filter((product) => product.category === label && !LAUNCH_ASSORTMENT.slice(2).some((entry) => entry.product.id === product.id)).map((product) => (
                    <CatalogueCard key={product.id} product={product} heading="h4" />
                  ))}
                </div>
              )}
            </section>
          ))}
          <SectionIndex sections={COLLECTION_SECTIONS} label="Collection categories" browseLabel="Browse collection" />
          <p className="mt-8 max-w-xl text-sm text-black/70">{MADE_TO_ORDER}</p>
          <section className="my-10 bg-[#1c1a17] p-10 text-[#f5f0e8] md:p-16">
            <p className="text-xs tracking-[.2em] uppercase">Private Wardrobe</p>
            <h2 className="mt-4 font-serif text-5xl">A wardrobe for the way you live.</h2>
            <Link href="/wardrobe" className="mt-6 inline-block border-b pb-1">Explore Private Wardrobe</Link>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
