import Image from "next/image";
import Link from "next/link";
import { collectionSetHref } from "@/lib/collection-sets";
import { KILDARE_PATH } from "@/lib/kildare";

/** The home page opens on The Kildare Suit, worn, in a real sort of place. */
export function KildareHero() {
  return (
    <div className="relative bg-[#1a2130] text-[#1c1a17]">
      <Link href={collectionSetHref("kildare", "Raw Indigo")} aria-label="See The Kildare Suit" className="relative block aspect-[7/8] overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#1c1a17] sm:aspect-[3/2]">
        <picture>
          <source media="(min-width: 640px)" srcSet="/house-products/kildare/hero-wide.webp" />
          <Image src="/house-products/kildare/hero-tall.webp" alt="A man in the Raw Indigo Kildare Suit sits on a wooden bench in an open doorway, the sea bright behind him" fill priority unoptimized sizes="100vw" className="object-cover" />
        </picture>
      </Link>
      <div className="bg-[#f5f0e8] px-5 pt-6 pb-8 sm:pointer-events-none sm:absolute sm:bottom-0 sm:right-0 sm:w-[46%] sm:bg-transparent sm:bg-[radial-gradient(ellipse_at_bottom_right,rgba(14,12,12,.82),rgba(14,12,12,.5)_45%,transparent_72%)] sm:pt-[9%] sm:pl-[14%] sm:pr-[3%] sm:pb-[2.5%] sm:text-[#f5f0e8]">
        <h2 className="font-serif text-[clamp(2.75rem,5vw,5.5rem)] leading-[.92] tracking-[-.03em]">The Kildare Suit.</h2>
        <p className="mt-3 max-w-[30ch] font-sans text-[15px] leading-snug sm:text-[clamp(.8125rem,1.05vw,1.0625rem)]">Made to be worn, then worn in. Named for a saint who shared what she had.</p>
        <div className="mt-3 flex flex-wrap gap-x-6 font-sans text-[14px] sm:pointer-events-auto">
          <Link href={collectionSetHref("kildare", "Raw Indigo")} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#B03236] sm:hover:text-white">See the suit</Link>
          <Link href={KILDARE_PATH} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#B03236] sm:hover:text-white">Read her story</Link>
        </div>
      </div>
    </div>
  );
}
