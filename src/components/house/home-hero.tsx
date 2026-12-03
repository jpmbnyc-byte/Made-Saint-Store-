import Image from "next/image";
import Link from "next/link";
import { copy } from "@/lib/copy";

export function HomeHero() {
  const { heading, kicker, primaryAction, primaryHref, secondaryAction, secondaryHref, imageAlt } = copy.home.hero;
  const [firstWord, ...remainingWords] = heading.split(" ");

  return (
    <section className="border-b border-[#ddd6ce]" aria-labelledby="home-hero-heading">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 pt-10 pb-8 sm:px-8 md:grid-cols-[0.82fr_1.18fr] md:items-center md:gap-12 md:py-18 xl:px-12">
        <div>
          <p className="font-mono text-xs tracking-[0.15em] text-[#62594f] uppercase">
            {kicker.join(" / ")}
          </p>
          <h1 id="home-hero-heading" className="mt-4 font-serif text-[clamp(4rem,10vw,9rem)] leading-[0.86] tracking-[-0.045em]">
            {firstWord}{" "}
            <span className="block text-[#B03236] italic">{remainingWords.join(" ")}</span>
          </h1>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-[#544c43]">
            The open-knit rugby, in navy with red, teal and ecru stripes.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={primaryHref} className="inline-flex min-h-12 items-center bg-[#1c1a17] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#812427]">
              {primaryAction}
            </Link>
            <Link href={secondaryHref} className="inline-flex min-h-12 items-center border border-[#a79d91] px-5 py-3 text-sm font-medium transition-colors hover:border-[#B03236] hover:text-[#8a2529]">
              {secondaryAction}
            </Link>
          </div>
        </div>

        <figure className="relative isolate m-0 aspect-[5/4] overflow-hidden bg-[#e9e1d5] sm:aspect-[6/5]">
          <span className="absolute inset-y-0 right-0 w-[30%] bg-[#B03236]" aria-hidden />
          <Image
            src="/home/hero-cutout.webp"
            alt={imageAlt}
            width={2244}
            height={1500}
            priority
            sizes="(min-width: 1320px) 700px, (min-width: 768px) 57vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover object-[62%_top]"
          />
        </figure>
      </div>
      <nav aria-label="On this page" className="border-t border-[#ddd6ce]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap gap-x-6 gap-y-1 px-5 py-2 text-sm sm:px-8 xl:px-12">
          <a className="py-2 hover:text-[#8a2529] hover:underline" href="#shop-by-category">Shop by category</a>
          <a className="py-2 hover:text-[#8a2529] hover:underline" href="#footwear">Footwear</a>
          <a className="py-2 hover:text-[#8a2529] hover:underline" href="#private-wardrobe">Private Wardrobe</a>
          <a className="py-2 hover:text-[#8a2529] hover:underline" href="#archive">Capsules</a>
        </div>
      </nav>
    </section>
  );
}
