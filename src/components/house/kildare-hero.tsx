import Image from "next/image";
import Link from "next/link";
import { KildareWord } from "@/components/house/kildare-word";
import { collectionSetHref } from "@/lib/collection-sets";
import { KILDARE_PATH } from "@/lib/kildare";

const link = "pointer-events-auto inline-flex min-h-11 items-center underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/** The home page opens on the two of them, on one ground, under one word. */
export function KildareHero() {
  return (
    <div className="relative overflow-hidden bg-[#14110e] text-[#f5f0e8]">
      <div className="relative aspect-[3/2] sm:aspect-[16/10]">
        <Image src="/house-products/kildare/portrait-pair.webp" alt="Black and white portrait of a man and a woman in the Kildare Jacket, each with the oak badge on the left sleeve" fill priority sizes="(min-width: 640px) 100vw, 107vw" className="object-cover object-[50%_0%]" />
        <div className="absolute inset-x-0 -bottom-px h-[38%] bg-gradient-to-t from-[#14110e] from-[3%] via-[#14110e]/75 to-transparent sm:h-[48%]" />
      </div>
      <div className="pointer-events-none relative -mt-[9vw] px-5 pb-6 text-center sm:absolute sm:inset-x-0 sm:bottom-0 sm:mt-0 sm:pb-[1.6vw]">
        <h2 className="mx-auto w-[86%] sm:w-[41%]"><span className="sr-only">Kildare</span><KildareWord className="block h-auto w-full" /></h2>
        <p className="mt-4 font-sans text-[15px] leading-snug text-balance sm:mt-[1.1vw] sm:text-lg">For him and for her. Named for the church of the oak.</p>
        <div className="mt-1 flex justify-center gap-x-7 font-sans text-[15px]">
          <Link href={collectionSetHref("kildare", "Raw Indigo")} className={link}>See the suit</Link>
          <Link href={KILDARE_PATH} className={link}>Read the story</Link>
        </div>
      </div>
    </div>
  );
}
