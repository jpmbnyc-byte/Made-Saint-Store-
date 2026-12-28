import Image from "next/image";
import Link from "next/link";
import { collectionSetHref } from "@/lib/collection-sets";
import { KILDARE_PATH } from "@/lib/kildare";

/** The home page opens on The Kildare Suit, worn by two people in two of its cloths. */
export function KildareHero() {
  return (
    <div className="relative bg-[#d9c6ae] text-[#1c1a17]">
      <Link href={collectionSetHref("kildare", "Raw Indigo")} aria-label="See The Kildare Suit" className="relative block aspect-[7/8] overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#1c1a17] sm:aspect-[3/2]">
        <picture>
          <source media="(min-width: 640px)" srcSet="/house-products/kildare/hero-wide.webp" />
          <Image src="/house-products/kildare/hero-tall.webp" alt="A man in the Raw Indigo Kildare Suit and a woman in Natural Oak, standing beside a sunlit stone wall" fill priority unoptimized sizes="100vw" className="object-cover" />
        </picture>
      </Link>
      <div className="bg-[#f5f0e8] px-5 pt-6 pb-8 sm:pointer-events-none sm:absolute sm:bottom-0 sm:left-0 sm:w-[24%] sm:bg-transparent sm:pt-0 sm:pr-0 sm:pb-[4%] sm:pl-[2.5%]">
        <h2 className="font-serif text-[clamp(2.75rem,5vw,5.5rem)] leading-[.92] tracking-[-.03em]">The Kildare Suit.</h2>
        <p className="mt-3 max-w-[30ch] font-sans text-[15px] leading-snug sm:text-[clamp(.8125rem,1.05vw,1.0625rem)]">One suit, for him and for her. Named for a saint who shared what she had.</p>
        <div className="mt-3 flex flex-wrap gap-x-6 font-sans text-[14px] sm:pointer-events-auto">
          <Link href={collectionSetHref("kildare", "Raw Indigo")} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#B03236]">See the suit</Link>
          <Link href={KILDARE_PATH} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#B03236]">Read her story</Link>
        </div>
      </div>
    </div>
  );
}
