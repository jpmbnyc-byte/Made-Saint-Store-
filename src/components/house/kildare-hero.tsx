import Image from "next/image";
import Link from "next/link";
import { KildareWord } from "@/components/house/kildare-word";
import { collectionSetHref } from "@/lib/collection-sets";
import { KILDARE_PATH } from "@/lib/kildare";

const link = "pointer-events-auto inline-flex min-h-11 items-center underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const portraits = [
  { src: "/house-products/kildare/portrait.webp", alt: "Black and white portrait of a man in the Kildare Jacket, the oak badge on his left sleeve" },
  { src: "/house-products/kildare/portrait-her.webp", alt: "Black and white portrait of a woman in the Kildare Jacket, the oak badge on her left sleeve" },
];

/** The home page opens on two portraits, joined by one word. The K takes the gold of the badge thread. */
export function KildareHero() {
  return (
    <div className="relative grid grid-cols-2 overflow-hidden bg-[#171310] text-[#f5f0e8]">
      {portraits.map(({ src, alt }) => (
        <div key={src} className="relative -mr-px aspect-[4/9.6] overflow-hidden sm:aspect-[4/5]">
          <Image src={src} alt={alt} fill priority sizes="50vw" className="object-cover object-[62%_0%] sm:object-top" />
        </div>
      ))}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14110e] via-[#14110e]/70 to-transparent px-5 pt-[20vw] pb-3 text-center sm:px-8 sm:pt-[7vw] sm:pb-4">
        <h2 className="font-serif text-[37vw] leading-[.8] tracking-[-.035em] sm:text-[19vw] sm:leading-[.78]"><KildareWord accent="#d8b06a" /></h2>
        <p className="mt-[3.5vw] font-sans text-[15px] leading-snug text-balance sm:mt-[1.4vw] sm:text-lg">For him and for her. Named for the church of the oak.</p>
        <div className="mt-1 flex justify-center gap-x-7 font-sans text-[15px]">
          <Link href={collectionSetHref("kildare", "Raw Indigo")} className={link}>See the suit</Link>
          <Link href={KILDARE_PATH} className={link}>Read the story</Link>
        </div>
      </div>
    </div>
  );
}
