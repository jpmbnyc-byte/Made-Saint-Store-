import { BrooklynCap } from "@/components/house/brooklyn-cap";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader, SiteFooter } from "@/components/house/site-chrome";
import { imageAlt } from "@/lib/image-words";
import { JsonLd } from "@/components/house/answers";
import { HOUSE_PRODUCTS, houseProductById, catalogueHref, productImages } from "@/lib/house-catalogue";
import { PRODUCTION_ORIGIN } from "@/lib/site";
import { ProductPresentation } from "@/components/house/product-presentation";
import { LOOK_JEANS } from "@/lib/integrated-denim";

/** Whole sentences only, up to the length a search result shows. */
const summary = (text: string) => {
  const kept = (text.match(/[^.]+\.(\s|$)/g) ?? [text]).reduce((out, part) => ((out + part).length <= 165 || !out ? out + part : out), "");
  return `${kept.trim()}`;
};

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return HOUSE_PRODUCTS.filter((product) => !product.href).map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = houseProductById((await params).id);
  if (!product) return {};
  const title = product.seoTitle ?? product.name;
  return { title, description: summary(product.description), alternates: { canonical: catalogueHref(product.id) }, openGraph: { title, description: summary(product.description), images: product.image ? [{ url: product.image, alt: imageAlt(product) }] : undefined } };
}

export default async function ProductPage({ params }: Props) {
  const product = houseProductById((await params).id);
  if (!product || product.href) notFound();

  const background = product.id === LOOK_JEANS.id ? "bg-white" : "bg-[#f5f0e8]";
  const jacket = product.id === "gabriel-denim" ? houseProductById("oversized-jacket") : undefined;
  const worn = jacket?.gallery?.find((image) => image.color === "Black" && image.label === "Worn");

  const url = PRODUCTION_ORIGIN + catalogueHref(product.id);
  const structured = [
    {
      "@context": "https://schema.org", "@type": "Product", name: product.name, description: product.description, sku: product.id, category: product.category, url,
      brand: { "@type": "Brand", name: "MADE SAiNT" }, color: product.colors.join(", "),
      image: productImages(product).slice(0, 8).map(({ src, color, label }) => ({ "@type": "ImageObject", contentUrl: PRODUCTION_ORIGIN + src, url: PRODUCTION_ORIGIN + src, caption: imageAlt(product, color, label), creditText: "MADE SAiNT" })),
      additionalProperty: product.info?.map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
      ...(product.priceUsd && product.status !== "development" ? { offers: { "@type": "Offer", price: product.priceUsd, priceCurrency: "USD", availability: "https://schema.org/MadeToOrder", itemCondition: "https://schema.org/NewCondition", url } } : {}),
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Collection", "/collection"], [product.name, catalogueHref(product.id)]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: PRODUCTION_ORIGIN + path })) },
  ];
  const more = HOUSE_PRODUCTS.filter((item) => item.id !== product.id && item.id !== jacket?.id && item.category === product.category && item.image).slice(0, 4);

  return (
    <div className={`min-h-screen ${background} text-[#1c1a17]`}>
      <SiteHeader active="collection" />
      <main className={`mx-auto max-w-[1440px] px-5 ${product.category === "Footwear" ? "py-4 md:py-12" : "py-8 md:py-12"} md:px-10`}>
        <nav aria-label="Breadcrumb" className={`${product.category === "Footwear" ? "mb-3 md:mb-8" : "mb-8"} text-xs`}>
          <Link href="/collection" className="underline underline-offset-4">Collection</Link> / {product.category} / {product.name}
        </nav>
        {product.id === "brooklyn-heritage-cap" ? <BrooklynCap product={product} /> : <ProductPresentation product={product} />}
        {jacket && worn && (
          <section aria-labelledby="oversized-jacket-heading" className="mt-16 grid items-center gap-7 border-t border-black/10 pt-10 sm:grid-cols-[minmax(0,280px)_1fr] sm:gap-10">
            <Link href={`${catalogueHref(jacket.id)}?color=Black`}>
              <Image src={worn.src} alt="A man in the black oversized virgin wool jacket with a butter yellow suede crossbody bag" width={1024} height={1536} sizes="(min-width: 640px) 280px, 100vw" className="aspect-[2/3] w-full object-cover" />
            </Link>
            <div>
              <h2 id="oversized-jacket-heading" className="font-serif text-4xl">{jacket.name}</h2>
              <p className="mt-3 text-sm">{jacket.description}</p>
              {Boolean(jacket.details?.length) && (
                <ul className="mt-4 list-disc space-y-1 pl-4 text-sm text-black/70 sm:columns-2">
                  {jacket.details?.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              )}
              <div className="mt-4 flex flex-wrap gap-x-5">
                {["Black", "Lilac"].map((color) => (
                  <Link key={color} href={`${catalogueHref(jacket.id)}?${new URLSearchParams({ color })}`} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">
                    View {color}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
        {more.length > 0 && (
          <section aria-labelledby="more" className="mt-16 border-t border-black/10 pt-10 pb-6">
            <h2 id="more" className="ms-title">More in {product.category.toLowerCase()}</h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-4 md:gap-x-5">
              {more.map((item) => (
                <li key={item.id}>
                  <Link href={catalogueHref(item.id)} className="group block">
                    <span className="relative block aspect-[4/5] overflow-hidden bg-[#e9e3d8]"><Image src={item.image!} alt={imageAlt(item, productImages(item).find((f) => f.src === item.image)?.color)} fill sizes="(min-width: 768px) 24vw, 48vw" className={product.category === "Footwear" ? "object-contain p-2" : "object-cover object-top"} /></span>
                    <span className="mt-2 block font-serif text-xl leading-tight group-hover:underline underline-offset-4">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <SiteFooter />
      {structured.map((data) => <JsonLd key={data["@type"]} data={data} />)}
    </div>
  );
}
