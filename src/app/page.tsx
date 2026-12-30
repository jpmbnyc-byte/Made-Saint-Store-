import { KildareFilm } from "@/components/house/kildare-film";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShopFooter } from "@/components/shop/chrome";
import { Mast } from "@/components/house/mast";
import { Answers } from "@/components/house/answers";
import { KildareHero } from "@/components/house/kildare-hero";
import { EditEntry } from "@/components/house/edit-entry";
import { EditorialCategoryGrid } from "@/components/house/editorial-category-grid";
import { LivedSaints } from "@/components/house/lived-saints";
import { SignatureFootwear } from "@/components/house/signature-footwear";
import { SERVICE_ANSWERS } from "@/lib/answers";
import { copy } from "@/lib/copy";

export const metadata: Metadata = {
  title: { absolute: copy.seo.home.title },
  description: copy.seo.home.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: copy.seo.home.title,
    description: copy.seo.home.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "MADE SAiNT" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

const quiet = "inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#B03236] focus-visible:outline-2 focus-visible:outline-offset-2";

/** One picture, one promise, one question, the shop, the saints, the shoes, the tailor. Nothing twice. */
export default function Home() {
  const { heading, body, primary, secondary } = copy.home.promise;
  return (
    <div className="bg-[#f5f0e8] text-[#1c1a17]">
      <Mast />
      <main style={{ padding: 0 }}>
        <KildareHero />
        <section aria-labelledby="promise" className="mx-auto grid max-w-[1440px] gap-6 px-5 py-12 sm:px-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:items-end lg:gap-16 lg:py-24">
          <h1 id="promise" className="ms-display max-w-[15ch]">{heading}</h1>
          <div>
            <p className="max-w-[54ch] text-[17px] leading-relaxed text-[#1c1a17]/85">{body}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2 text-[15px]">
              <Link href="/virtual-tailor" className="inline-flex min-h-12 items-center bg-[#B03236] px-6 text-white hover:bg-[#872027]">{primary}</Link>
              <Link href="/collection" className={quiet}>{secondary}</Link>
            </div>
          </div>
        </section>
        <EditEntry />
        <EditorialCategoryGrid />
        <section aria-label="Kildare film" className="mx-auto flex max-w-3xl items-center gap-5 border-y border-current/15 px-5 py-6 sm:gap-10 sm:py-9">
          <KildareFilm slug="atelier" />
          <div>
            <p className="text-[10px] uppercase tracking-[.18em]">Kildare · Natural Oak</p>
            <h2 className="my-2 font-serif text-2xl leading-tight sm:text-4xl">The removable lining</h2>
            <Link href="/collection/sets/kildare/natural-oak" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">See the suit</Link>
          </div>
        </section>
        <LivedSaints />
        <SignatureFootwear />
        <section aria-labelledby="tailor" className="border-t border-[#1c1a17]/10">
          <div className="mx-auto grid max-w-[1440px] items-start gap-10 px-5 py-14 sm:px-9 lg:grid-cols-[minmax(0,.62fr)_minmax(0,1.38fr)] lg:gap-16 lg:py-24">
            <div>
              <div className="relative aspect-[4/5] overflow-hidden bg-[#171717]">
                <Image src="/home/editorial-hero/private-fitting-atelier.webp" alt="A tailor checks the sleeve of a made-to-measure checked jacket at a private fitting" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
              </div>
            </div>
            <div>
              <h2 id="tailor" className="ms-title mb-7">Your tailor, wherever you are.</h2>
              <Answers items={SERVICE_ANSWERS.slice(0, 4)} />
              <Link href="/virtual-tailor" className={`${quiet} mt-5 text-[15px]`}>How the virtual tailor works</Link>
            </div>
          </div>
        </section>
      </main>
      <ShopFooter />
    </div>
  );
}
