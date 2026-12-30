import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { KildareWord } from "@/components/house/kildare-word";
import { collectionSet, collectionSetHref, toneSlug } from "@/lib/collection-sets";
import { formatCollectionPrice } from "@/lib/launch-assortment";
import { KILDARE_CLOTHS, KILDARE_PATH, kildareEditHref, kildarePair, kildarePairHref } from "@/lib/kildare";

export const metadata: Metadata = {
  title: "Saint Brigid of Kildare and the Suit Named for Her",
  description: "The story of Saint Brigid of Kildare, told with paintings from public collections, and the suit that carries her oak.",
  alternates: { canonical: KILDARE_PATH },
  openGraph: { images: [{ url: "/stories/kildare/saint-bride-john-duncan-1913.webp", alt: "Saint Bride, painted by John Duncan in 1913" }] },
};

const ART = "/stories/kildare";
const link = "inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#B03236] focus-visible:outline-2 focus-visible:outline-offset-2";
const body = "space-y-4 text-[17px] leading-relaxed text-[#1c1a17]/85";

function Art({ src, w, h, alt, sizes, priority, children }: { src: string; w: number; h: number; alt: string; sizes: string; priority?: boolean; children: React.ReactNode }) {
  return (
    <figure>
      <Image src={`${ART}/${src}`} width={w} height={h} alt={alt} sizes={sizes} priority={priority} className="h-auto w-full" />
      <figcaption className="px-5 lg:px-0"><span className="mt-2 block max-w-[70ch] font-sans text-[13px] leading-snug tracking-normal text-[#1c1a17]/75 normal-case">{children}</span></figcaption>
    </figure>
  );
}

export default function KildareStory() {
  const total = collectionSet("kildare")?.total;
  return (
    <div className="bg-[#f5f0e8] text-[#1c1a17]">
      <SiteHeader active="collection" />
      <main style={{ padding: 0 }}>
        <article className="mx-auto max-w-[1200px] lg:px-8">
          <header className="px-5 pt-8 pb-7 lg:px-0 lg:pt-14 lg:pb-10">
            <h1 className="ms-display">Church of the oak.</h1>
            <p className="ms-lede mt-5 max-w-[46ch]">That is what Kildare means. The name belongs to a town in Ireland, and to a woman who is said to have started with a tree.</p>
          </header>

          <Art src="saint-bride-john-duncan-1913.webp" w={1514} h={1289} priority sizes="(min-width: 1200px) 1136px, 100vw" alt="Two angels in patterned robes carry a young woman in white, with long fair hair, over the sea. Gulls and a seal keep them company">
            John Duncan, <cite>Saint Bride</cite>, 1913. National Galleries of Scotland. In the legend, angels carry her across the sea to Bethlehem for the birth of Christ.
          </Art>

          <section className="grid gap-6 px-5 py-12 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)] lg:gap-14 lg:px-0 lg:py-20">
            <h2 className="ms-title">She began with very little.</h2>
            <div className={body}>
              <p>Brigid lived in Ireland in the fifth century. Few facts of her life can be confirmed. What came down to us are the stories people chose to keep, and nearly all of them are about giving something away.</p>
              <p>Tradition says she made her home under a great oak, and that others came to live and work beside her. The place took its name from the tree. In Irish it is Cill Dara.</p>
            </div>
          </section>

          <section className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14">
            <Art src="harvest-lorenzo-lotto-1524.webp" w={1514} h={1066} sizes="(min-width: 1024px) 680px, 100vw" alt="A fresco of Brigid raising her hand to the sky while men and women bend to cut the wheat">
              Lorenzo Lotto, fresco, 1524. Suardi Chapel, Trescore Balneario, Italy. Brigid holds back the storm until the harvest is in.
            </Art>
            <div className="px-5 lg:px-0">
              <h2 className="ms-title">They worked side by side.</h2>
              <div className={`mt-5 ${body}`}>
                <p>A thousand years later, an Italian painter covered a small chapel with her stories. In this one the storm breaks everywhere except over her field. Men and women finish the wheat together, in the dry.</p>
                <p>It is why we cut this suit for two.</p>
              </div>
            </div>
          </section>

          <section className="grid gap-6 px-5 py-14 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)] lg:gap-14 lg:px-0 lg:py-24">
            <h2 className="ms-title">As much as her cloak would cover.</h2>
            <div className={body}>
              <p>The best loved story is about land. Brigid asked a king for some, so she could build. He said no. She asked only for what her cloak would cover, and he laughed and agreed.</p>
              <p>She laid the cloak on the grass. It spread until it reached across the plain.</p>
              <p>We cannot promise that of a jacket. We did cut it with room to reach, and put a second layer at the elbow and the knee. A thin layer of fleece buttons into the jacket like a trench coat lining. It sits flat against the shell and comes out on warmer days.</p>
            </div>
          </section>

          <section className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14">
            <Art src="lambs-lorenzo-lotto-1524.webp" w={1116} h={789} sizes="(min-width: 1024px) 680px, 100vw" alt="A fresco of Brigid reading on a hillside with sheep behind her and a wild boar running past">
              Lorenzo Lotto, fresco, 1524. Suardi Chapel. Brigid with her sheep, and the wild boar she is said to have tamed.
            </Art>
            <div className="mx-auto w-[74%] lg:w-full">
              <Art src="brigida-nuremberg-chronicle-1493.webp" w={582} h={789} sizes="(min-width: 1024px) 400px, 74vw" alt="A woodcut portrait of a veiled woman with a halo, her hands together in prayer">
                <cite>Brigida virgo</cite>, from the Nuremberg Chronicle, 1493. Workshop of Michel Wolgemut and Wilhelm Pleydenwurff. Rijksmuseum.
              </Art>
            </div>
          </section>

          <section className="grid items-center gap-8 px-5 py-14 lg:grid-cols-2 lg:gap-14 lg:px-0 lg:py-24">
            <Image src="/house-products/kildare/detail-oak.webp" width={1400} height={1400} sizes="(min-width: 1024px) 560px, 100vw" alt="Three oak leaves and an acorn embroidered on a dark oval on the jacket sleeve" className="mx-auto h-auto w-full max-w-[560px]" />
            <div>
              <h2 className="ms-title">We put the oak on the sleeve.</h2>
              <div className={`mt-5 ${body}`}>
                <p>Three leaves and one acorn, on the left arm. Small enough to miss. The person beside you will know what it is for.</p>
                <p>Brigid is one of Ireland&rsquo;s three patron saints, with Patrick and Columba. Her day is the first of February.</p>
              </div>
            </div>
          </section>
        </article>

        <section aria-labelledby="kildare-suit" className="bg-[#eae2d7]">
          <div className="mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-14">
            <div className="grid grid-cols-2 gap-1">
              {([["him", "A man"], ["her", "A woman"]] as const).map(([who, person]) => (
                <div key={who} className="relative aspect-[2/3] overflow-hidden bg-[#d9d0ca]">
                  <Image src={kildarePair("Raw Indigo")[who]} alt={`${person} in the Raw Indigo Kildare Suit`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
            <div className="px-5 pb-12 lg:px-0 lg:pb-0">
              <h2 id="kildare-suit" className="ms-display"><span className="sr-only">The Kildare Suit</span><KildareWord className="block h-auto w-[min(100%,21rem)]" /></h2>
              <p className="ms-lede mt-5 max-w-[44ch]">For him and for her. Choose the same cloth, or two that sit well together. Jacket, trouser and removable fleece lining{total ? `, ${formatCollectionPrice(total)}` : ""}.</p>
              <ul className="mt-6 divide-y divide-[#1c1a17]/15 border-y border-[#1c1a17]/15">
                {KILDARE_CLOTHS.map(({ slug, name, line }) => (
                  <li key={slug}>
                    <Link href={collectionSetHref("kildare", name)} className="group grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-4 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2">
                      <Image src={`/house-products/kildare/${toneSlug(name)}-jacket-front.webp`} alt={`Kildare work jacket in ${name}, front`} width={56} height={70} className="h-auto w-14" />
                      <span><span className="block font-serif text-xl leading-tight group-hover:underline">{name}</span><span className="mt-0.5 block text-sm text-[#1c1a17]/75">{line}</span></span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <Link href={kildarePairHref("Raw Indigo")} className="inline-flex min-h-14 items-center bg-[#B03236] px-6 text-white hover:bg-[#872027]">Request two, his and hers</Link>
                <Link href={kildareEditHref("Raw Indigo")} className={link}>See a full look in The Edit</Link>
              </div>
              <p className="mt-4 text-sm text-[#1c1a17]/70">Made to order. The pictures are design images. Jacket length is set with you at the fitting.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="art-credits" className="mx-auto max-w-[1200px] px-5 py-10 text-sm text-[#1c1a17]/75 lg:px-8">
          <h2 id="art-credits" className="font-serif text-xl text-[#1c1a17]">About the art</h2>
          <p className="mt-2 max-w-[70ch] leading-relaxed">Every historical work on this page is in the public domain. Photographs of the works come from Wikimedia Commons. The museums and the chapel are named so you can find the originals, and have no connection with MADE SAiNT.</p>
          <p className="mt-1 flex flex-wrap gap-x-6">
            <a className={link} href="https://www.nationalgalleries.org/art-and-artists/17484" rel="noreferrer">Saint Bride at the National Galleries of Scotland</a>
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
