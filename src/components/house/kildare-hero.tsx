import Image from "next/image";
import Link from "next/link";
import { collectionSetHref } from "@/lib/collection-sets";
import { KILDARE_PATH } from "@/lib/kildare";

/** The home page opens the way the Kildare book does: the cover portrait, now with her beside him. */
export function KildareHero() {
  const link = "inline-flex min-h-11 items-center underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
  return (
    <div className="grid bg-[#171717] sm:grid-cols-2">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image src="/house-products/kildare/portrait.webp" alt="Black and white portrait of a man in the Kildare Jacket, the oak badge on his left sleeve" fill priority sizes="(min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14110e]/90 via-[#14110e]/60 to-transparent px-5 pt-28 pb-5 text-[#f5f0e8] sm:px-8 sm:pb-8">
          <h2 className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[.9] tracking-[-.03em]">Kildare</h2>
          <p className="mt-2 font-sans text-[15px] leading-snug text-balance sm:text-base">For him and for her. Named for the church of the oak.</p>
          <div className="mt-2 flex flex-wrap gap-x-6 font-sans text-[14px]">
            <Link href={collectionSetHref("kildare", "Raw Indigo")} className={link}>See the suit</Link>
            <Link href={KILDARE_PATH} className={link}>Read the story</Link>
          </div>
        </div>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image src="/house-products/kildare/portrait-her.webp" alt="Black and white portrait of a woman in the Kildare Jacket, the oak badge on her left sleeve" fill priority sizes="(min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
      </div>
    </div>
  );
}
