import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { SetSelection } from "@/components/house/set-selection";
import { ZoomGallery } from "@/components/shop/zoom-gallery";
import { catalogueHref } from "@/lib/house-catalogue";
import { COLLECTION_SETS, collectionSet, collectionSetHref, toneSlug } from "@/lib/collection-sets";

type Props = { params: Promise<{ set: string; tone: string }> };

export function generateStaticParams() {
  return COLLECTION_SETS.flatMap(({ id }) =>
    (collectionSet(id)?.colors ?? []).map((color) => ({ set: id, tone: toneSlug(color) })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { set, tone } = await params;
  const look = collectionSet(set, tone);
  return look ? { title: `${look.name} in ${look.color}`, description: look.description,
    alternates: { canonical: collectionSetHref(look.id, look.color) } } : {};
}

export default async function SetPage({ params }: Props) {
  const { set, tone } = await params;
  const look = collectionSet(set, tone);
  if (!look) notFound();
  return (
    <div className="bg-[#f5f0e8] text-[#1c1a17]">
      <SiteHeader active="collection" />
      <main className="mx-auto max-w-[1320px] px-5 py-8 md:px-8 md:py-12">
        <Link href="/collection#shop-sets" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">All sets</Link>
        <div className="mt-4 grid items-start gap-7 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12">
          <header className="lg:col-start-2 lg:row-start-1">
            <h1 className="ms-display">{look.name}</h1>
            <p className="mt-4 max-w-xl leading-relaxed text-[#1c1a17]/75">{look.description}</p>
            {look.mainFabric && <p className="mt-3 text-sm">Main fabric · {look.mainFabric}</p>}
            <nav aria-label="Set colors" className="mt-4 flex flex-wrap gap-2">
              {look.colors.map((color) => (
                <Link key={color} href={collectionSetHref(look.id, color)} aria-current={color === look.color ? "page" : undefined}
                  className="inline-flex min-h-11 items-center border border-[#1c1a17]/20 px-4 text-sm hover:border-[#1c1a17] aria-[current=page]:border-[#1c1a17] aria-[current=page]:bg-[#1c1a17] aria-[current=page]:text-white">{color}</Link>
              ))}
            </nav>
          </header>
          {look.hero && (
            <figure className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
              <ZoomGallery key={look.color} images={look.views} productName={look.name} background="#eae2d7" compact />
              {look.id === "signature-leisure-suit" && (
                <figcaption className="mt-3 text-[#1c1a17]/70">
                  Studio design visualization. Styled with the <Link className="underline underline-offset-4" href={`${catalogueHref("1101-runner")}?color=Taupe`}>1101 Runner in Taupe</Link>.
                </figcaption>
              )}
            </figure>
          )}
          <div className="lg:col-start-2 lg:row-start-2">
            <SetSelection key={look.color} set={look} />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
