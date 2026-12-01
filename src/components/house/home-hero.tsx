import Image from "next/image";
import Link from "next/link";
import { copy } from "@/lib/copy";

/**
 * Campaign hero: Rugby Knit, Collection 001. The photograph carries no type; the
 * headline is live text in a dark panel beside it (stacked below it on small screens).
 */
export function HomeHero() {
  const { heading, kicker, primaryAction, primaryHref, secondaryAction, imageAlt } = copy.home.hero;
  return (
    <section className="bg-[#2a231d] text-[#f3ede4]" aria-labelledby="home-hero-heading">
      <div className="lg:grid lg:h-[min(86vh,860px)] lg:min-h-[600px] lg:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)]">
        <div className="relative aspect-[4/5] sm:aspect-[3/2] lg:order-2 lg:aspect-auto lg:h-full">
          <Image
            src="/hero/rugby-knit-open-texture-portrait.webp"
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_20%] sm:hidden"
          />
          <Image
            src="/hero/rugby-knit-open-texture.webp"
            alt={imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="hidden object-cover object-[45%_25%] sm:block"
          />
        </div>
        <div className="flex items-center px-5 py-12 md:px-8 lg:order-1 lg:px-14 lg:py-0">
          <div>
            <h1 id="home-hero-heading" className="font-serif text-[clamp(3rem,2rem+4vw,5.5rem)] leading-[0.98] tracking-[-0.02em]">
              {heading}
            </h1>
            <span className="mt-8 block h-px w-10 bg-[#f3ede4]/70" aria-hidden />
            <p className="mt-8 text-[12px] leading-[2] tracking-[0.32em] uppercase">
              {kicker.map((line, i) => (
                <span key={line} className="block">
                  {line}
                  {i < kicker.length - 1 ? " /" : ""}
                </span>
              ))}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href={primaryHref}
                className="inline-flex h-12 items-center border border-[#f3ede4]/80 px-7 text-[12px] tracking-[0.3em] uppercase transition-colors hover:bg-[#f3ede4] hover:text-[#2a231d]"
              >
                {primaryAction}
              </Link>
              <Link href="/wardrobe" className="border-b border-[#f3ede4]/50 pb-1 text-[13px] tracking-[0.06em] transition-opacity hover:opacity-75">
                {secondaryAction}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
