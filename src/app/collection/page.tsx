import { imageAlt } from "@/lib/image-words";
import type { Metadata } from "next";
import { LAUNCH_ASSORTMENT, LAUNCH_SUIT_COLORS, LAUNCH_SUIT_PRICE, formatCollectionPrice, tonalStudioPhoto } from "@/lib/launch-assortment";
import { COLLECTION_SETS, collectionSet, collectionSetHref } from "@/lib/collection-sets";
import Image from "next/image";
import Link from "next/link";
import { CollectionBrowse, CollectionRail } from "@/components/house/collection-browse";
import { FootwearEntry } from "@/components/house/footwear-entry";
import { PrintedJerseys } from "@/components/house/printed-jerseys";
import { SiteHeader, SiteFooter } from "@/components/house/site-chrome";
import { productImages, COLLECTION_SECTIONS, HOUSE_PRODUCTS, MADE_TO_ORDER, catalogueHref, type HouseProduct } from "@/lib/house-catalogue";

export const metadata: Metadata = {
  title: "Made-to-Order Suits, Knitwear, Trousers and Shoes",
  description: "The full MADE SAiNT collection, made to order: matching sets, pleated trousers, knitwear, denim, jerseys and sculptural sneakers.",
  alternates: { canonical: "/collection" },
};

const sizes = "(min-width: 1200px) 280px, (min-width: 1024px) 25vw, (min-width: 640px) 44vw, 66vw";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B03236]";

function CatalogueCard({ product, anchor = true }: { product: HouseProduct; anchor?: boolean }) {
  const href = catalogueHref(product.id);
  const shown = productImages(product).find(({ src }) => src === product.image);
  const preview = product.status === "development";
  const price = product.priceUsd ? formatCollectionPrice(product.priceUsd) : preview ? null : "Enquiry";
  return (
    <li id={anchor ? product.id : undefined}>
      <Link href={href} className={`group block ${focus}`} aria-label={`Explore ${product.name}${price ? `, ${price}` : ""}${product.colors.length ? `, ${product.colors.length} colorways` : ""}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-white">
          {product.image ? <Image src={product.image}
            alt={imageAlt(product, product.id === "brooklyn-heritage-cap" ? "Saint Red" : shown?.color)}
            fill sizes={sizes}
            className={product.id === "mineral-blue-suede-shorts" ? "object-cover object-[center_55%]" : "object-contain"} />
            : <div className="flex h-full items-center justify-center p-4 text-center text-sm">{preview ? "In development" : product.name}</div>}
        </div>
        <h3 className="mt-3 font-serif text-xl leading-tight group-hover:underline group-hover:underline-offset-4 md:text-2xl">{product.name}</h3>
        <p className="mt-1 font-sans text-sm">{price ?? "In development"}{price && preview ? " · In development" : ""}</p>
        <p className="mt-1 font-sans text-sm text-black/65">{product.colors.length === 1 ? product.colors[0] : product.colors.length > 1 ? `${product.colors.length} colorways` : ""}</p>
      </Link>
      {product.category === "Denim" && (
        <div className="mt-2 flex flex-wrap gap-x-3 text-sm">
          {product.colors.map((color) => <Link key={color} className={`inline-flex min-h-11 items-center underline underline-offset-4 ${focus}`} href={`${href}?color=${encodeURIComponent(color)}`}>{color}</Link>)}
        </div>
      )}
    </li>
  );
}

function SetRail() {
  const sets = COLLECTION_SETS.filter(({ id }) => id !== "signature-leisure-suit").flatMap(({ id }) => {
    const set = collectionSet(id);
    return set?.hero ? [{ id, set, hero: set.hero }] : [];
  });
  const setCard = ({ id, set, hero }: (typeof sets)[number]) => (
    <li key={id}>
      <Link href={collectionSetHref(id, set.color)} className={`group block ${focus}`}>
        <div className={`relative aspect-[4/5] ${id === "kildare" ? "bg-[#d9d0ca]" : "bg-white"}`}>
          <Image src={(set.opening ?? hero).src} alt={`MADE SAiNT made-to-order ${set.name.replace(/^The /, "")} in ${set.color}, matching jacket and trouser`} fill sizes={sizes} className={id === "kildare" ? "object-cover object-top" : "object-contain"} />
        </div>
        <h3 className="mt-3 font-serif text-xl leading-tight group-hover:underline md:text-2xl">{set.name}</h3>
        <p className="mt-1 font-sans text-sm">{set.total === undefined ? "Price on enquiry" : formatCollectionPrice(set.total)}</p>
      </Link>
      <div className="flex flex-wrap gap-x-3 text-sm text-black/75">
        {set.colors.map((color) => <Link key={color} href={collectionSetHref(id, color)} className={`inline-flex min-h-11 items-center underline underline-offset-4 ${focus}`}>{color}</Link>)}
      </div>
    </li>
  );
  return (
    <div id="tonal-launch">
      <span id="matched-sets-title" />
      <CollectionRail label="Matching sets" count={LAUNCH_SUIT_COLORS.length + sets.length}>
        {sets.filter(({ id }) => id === "kildare").map(setCard)}
        {LAUNCH_SUIT_COLORS.map(({ name }) => (
          <li key={name}>
            <Link href={collectionSetHref("signature-leisure-suit", name)} className={`group block ${focus}`}>
              <div className="relative aspect-[4/5] overflow-hidden bg-white">
                <Image src={tonalStudioPhoto(name)} alt={`MADE SAiNT made-to-order Signature Leisure Suit in ${name}, notch lapel jacket and pleated trouser`} fill sizes={sizes} className="object-cover" />
              </div>
              <h3 className="mt-3 font-serif text-xl leading-tight group-hover:underline md:text-2xl">Signature Leisure Suit</h3>
              <p className="mt-1 font-sans text-sm">{formatCollectionPrice(LAUNCH_SUIT_PRICE)}</p>
              <p className="mt-1 font-sans text-sm text-black/65">{name}</p>
            </Link>
          </li>
        ))}
        {sets.filter(({ id }) => id !== "kildare").map(setCard)}
      </CollectionRail>
    </div>
  );
}

export default function CollectionPage() {
  const opening = LAUNCH_ASSORTMENT.slice(2).filter(({ product }) => product.category !== "Footwear");
  const aliases: Record<string, string> = { "tonal-launch": "shop-sets", "tonal-launch-title": "shop-sets", "matched-sets-title": "shop-sets" };
  const sections = [
    { id: "shop-sets", label: "Matching sets", content: <SetRail /> },
    ...COLLECTION_SECTIONS.map(({ id, label }) => {
      const products = HOUSE_PRODUCTS.filter((product) => product.category === label);
      for (const product of products) aliases[product.id] = id;
      return {
        id, label,
        content: id === "footwear" ? <FootwearEntry /> : id === "printed-jerseys" ? <PrintedJerseys /> : (
          <CollectionRail label={label} count={products.length}>
            {products.map((product) => <CatalogueCard key={product.id} product={product} />)}
          </CollectionRail>
        ),
      };
    }),
    { id: "opening-edit", label: "Opening edit", content: (
      <CollectionRail label="Opening edit" count={opening.length}>
        {opening.map(({ product }) => <CatalogueCard key={product.id} product={product} anchor={false} />)}
      </CollectionRail>
    ) },
  ];
  return (
    <div className="min-h-screen overflow-x-clip bg-[#f5f0e8] text-[#1c1a17]">
      <SiteHeader active="collection" />
      <main className="mx-auto max-w-[1200px] px-4 md:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-5 md:py-8">
          <h1 className="ms-display">The Collection</h1>
          <p className="font-sans text-sm text-black/70">Made to order.</p>
        </div>
        <CollectionBrowse sections={sections} aliases={aliases} />
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-black/15 py-5">
          <p className="max-w-xl text-sm text-black/70">{MADE_TO_ORDER}</p>
          <Link href="/wardrobe" className={`inline-flex min-h-11 items-center underline underline-offset-4 text-sm ${focus}`}>Explore Private Wardrobe</Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
