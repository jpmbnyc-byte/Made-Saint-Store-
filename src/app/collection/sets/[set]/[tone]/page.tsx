import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { SetSelection } from "@/components/house/set-selection";
import { ZoomGallery } from "@/components/shop/zoom-gallery";
import { KildareWord } from "@/components/house/kildare-word";
import { KILDARE_CLOTHS, KILDARE_PATH, kildareEditHref, kildarePair, kildarePairHref } from "@/lib/kildare";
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
  if (!look) return {};
  const cloth = look.id === "kildare" ? KILDARE_CLOTHS.find(({ name }) => name === look.color) : undefined;
  const title = cloth ? `Kildare Suit in ${cloth.name}, ${cloth.kind === "cotton and linen" ? "Cotton and Linen" : cloth.kind === "washed denim" ? "Washed Denim" : "Selvedge Denim"}` : `${look.name} in ${look.color}`;
  const description = cloth ? `${cloth.line} A made-to-order ${cloth.kind} suit for men and women, with a button-in fleece vest.` : look.description;
  return { title, description, alternates: { canonical: collectionSetHref(look.id, look.color) },
    ...(cloth && look.opening ? { openGraph: { title, description, images: [{ url: look.opening.src, alt: `MADE SAiNT Kildare Suit in ${cloth.name}, worn` }] } } : {}) };
}

export default async function SetPage({ params }: Props) {
  const { set, tone } = await params;
  const look = collectionSet(set, tone);
  if (!look) notFound();
  const cloth = look.id === "kildare" ? KILDARE_CLOTHS.find(({ name }) => name === look.color) : undefined;
  return (
    <div className="bg-[#f5f0e8] text-[#1c1a17]">
      <SiteHeader active="collection" />
      <main className="mx-auto max-w-[1320px] px-5 py-8 md:px-8 md:py-12">
        <Link href="/collection#shop-sets" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">All sets</Link>
        <div className="mt-4 grid items-start gap-7 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12">
          <header className="lg:col-start-2 lg:row-start-1">
            <h1 className="ms-display">{look.id === "kildare" ? <><span className="sr-only">The Kildare Suit</span><KildareWord className="block h-auto w-[min(100%,21rem)]" /></> : look.name}</h1>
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
              {look.id === "kildare" && (
                <figcaption className="mt-3"><span className="block max-w-[60ch] font-sans text-[13px] leading-snug tracking-normal text-[#1c1a17]/75 normal-case">
                  Design images. Shoes are not included. Jacket length and ease are set with you, so yours may be longer and roomier than pictured.
                </span></figcaption>
              )}
              {look.id === "signature-leisure-suit" && (
                <figcaption className="mt-3 text-[#1c1a17]/70">
                  Studio design visualization. Styled with the <Link className="underline underline-offset-4" href={`${catalogueHref("1101-runner")}?color=Taupe`}>1101 Runner in Taupe</Link>.
                </figcaption>
              )}
            </figure>
          )}
          <div className="lg:col-start-2 lg:row-start-2">
            {look.id === "kildare" && (
              <div className="mb-8">
                <p className="font-serif text-xl leading-snug">{cloth?.line}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#1c1a17]/75">{cloth?.cloth}. {cloth?.wear}</p>
                <Link href={KILDARE_PATH} className="mt-1 inline-flex min-h-11 items-center text-sm underline underline-offset-4">Read the story of Saint Brigid and the oak</Link>
              </div>
            )}
            <SetSelection key={look.color} set={look} />
            {look.id === "kildare" && (
              <section aria-labelledby="his-and-hers" className="mt-10 border-t border-[#1c1a17]/15 pt-6">
                <h2 id="his-and-hers" className="ms-title">His and hers.</h2>
                <div className="mt-5"><div className="grid grid-cols-2 gap-1">
                    {([["him", "A man"], ["her", "A woman"]] as const).map(([who, person]) => (
                      <div key={who} className="relative aspect-[2/3] overflow-hidden bg-[#d9d0ca]">
                        <Image src={kildarePair(look.color)[who]} alt={`${person} in the ${look.color} Kildare Suit`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                      </div>
                    ))}
                  </div></div>
                <p className="mt-4 leading-relaxed text-[#1c1a17]/80">Dressing together? Wear the same cloth, or two that sit well side by side. We size each suit to the person who will wear it, and send you one reply for both.</p>
                <div className="mt-2 flex flex-wrap gap-x-6 text-sm">
                  <Link href={kildarePairHref(look.color)} className="inline-flex min-h-11 items-center underline underline-offset-4">Request two suits</Link>
                  <Link href={kildareEditHref(look.color)} className="inline-flex min-h-11 items-center underline underline-offset-4">See a full look in The Edit</Link>
                </div>
              </section>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
