import { BrooklynCap } from "@/components/house/brooklyn-cap";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader, SiteFooter } from "@/components/house/site-chrome";
import { HOUSE_PRODUCTS, houseProductById, catalogueHref } from "@/lib/house-catalogue";
import { ProductPresentation } from "@/components/house/product-presentation";
import { LOOK_JEANS } from "@/lib/integrated-denim";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return HOUSE_PRODUCTS.filter((product) => !product.href).map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = houseProductById((await params).id);
  return product ? { title: product.name, description: product.description } : {};
}

export default async function ProductPage({ params }: Props) {
  const product = houseProductById((await params).id);
  if (!product || product.href) notFound();

  const background = product.id === LOOK_JEANS.id ? "bg-white" : "bg-[#f5f0e8]";
  const jacket = product.id === "gabriel-denim" ? houseProductById("oversized-jacket") : undefined;
  const worn = jacket?.gallery?.find((image) => image.color === "Black" && image.label === "Worn");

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
              <Image src={worn.src} alt="Black Oversized Jacket worn with a butter-yellow suede crossbody" width={1024} height={1536} sizes="(min-width: 640px) 280px, 100vw" className="aspect-[2/3] w-full object-cover" />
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
        <section className="mt-16 border-t border-black/10 py-12">
          <p className="text-xs uppercase tracking-[.2em]">Once sinner. Made Saint.</p>
          <h2 className="mt-4 font-serif text-4xl">Considered together.</h2>
          <div className="mt-6 flex flex-wrap gap-6">
            {HOUSE_PRODUCTS.filter((item) => item.id !== product.id && item.id !== jacket?.id && item.category === product.category).slice(0, 3).map((item) => (
              <Link key={item.id} href={catalogueHref(item.id)} className="border-b pb-1">{item.name}</Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
