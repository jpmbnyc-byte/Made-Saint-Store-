import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CUFFS = [
  { src: "/liga-retro/cuff-gen1.webp", alt: "Saint Michael in brown on the light blue left cuff of the Gen 1 jersey", label: "Gen 1" },
  { src: "/liga-retro/cuff-gen2.webp", alt: "Saint Michael in oxblood on the cream pinstripe left cuff of the Liga Retro jersey", label: "Gen 2" },
];

/** Ties Liga Retro back to the Gen 1 jersey through the emblem both share at the left cuff. */
export function LigaRetroStory() {
  return (
    <section className="mx-auto max-w-[1440px] border-t border-black/15 px-5 py-16 md:px-10 md:py-24" aria-labelledby="liga-retro-story">
      <div className="mx-auto grid max-w-[1120px] gap-10 md:grid-cols-2 md:items-center md:gap-16 lg:gap-24">
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {CUFFS.map((cuff) => (
            <figure key={cuff.label}>
              <div className="relative aspect-[4/5] overflow-hidden bg-[#f3f1ec]">
                <Image src={cuff.src} alt={cuff.alt} fill sizes="(min-width: 768px) 260px, 45vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-black/65">{cuff.label}</figcaption>
            </figure>
          ))}
        </div>

        <div className="max-w-[31rem]">
          <h2 id="liga-retro-story" className="font-serif text-5xl leading-none italic lg:text-6xl">The Angel at the Wrist</h2>
          <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-black/80">
            <p>The first jersey spoke in full voice. Saint Michael crossed the whole cloth, sword raised, among crowns and script. Beneath him, a dress shirt and tie were built into the jersey itself. Sunday and Saturday, in one garment.</p>
            <p>One angel stood apart from the rest, embroidered on the left sleeve, just above the cuff.</p>
            <p className="py-1 font-serif text-3xl leading-tight text-black italic">Liga Retro begins with him.</p>
            <p>The print has gone quiet. The tie has been loosened and put away. In their place are the old signs of the Italian game: a stripe, a sash, a cross, a hoop. Each is sewn in as its own panel of cloth, so the colour is part of the construction.</p>
            <p>The body is breathable viscose jersey. The collar and long sleeves are fine cotton poplin, pinstriped like a good shirt and buttoned at the wrist. It asks for very little: a pair of jeans, a long lunch, someone worth staying for.</p>
            <p>And above the left cuff, Saint Michael, where he has always been. You may notice him when you reach for a glass, or a hand.</p>
          </div>
          <Link href="/collection#printed-jerseys" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4">
            See where he began, in Gen 1 <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
