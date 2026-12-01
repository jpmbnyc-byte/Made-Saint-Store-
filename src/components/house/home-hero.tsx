import Image from "next/image";
import Link from "next/link";
import { copy } from "@/lib/copy";

/**
 * A single, calm campaign image. The photograph carries no baked-in type, so the
 * headline sits on the open wall at desktop widths and below the image on smaller
 * screens, where an overlay would cover the subject.
 */
export function HomeHero() {
  const { eyebrow, heading, body, primaryAction, secondaryAction, imageAlt } = copy.home.hero;
  return (
    <section className="relative bg-[#e9e1d5] text-[#1c1a17]" aria-labelledby="home-hero-heading">
      <div className="relative aspect-[4/5] sm:aspect-[3/2] lg:aspect-auto lg:h-[min(86vh,860px)] lg:min-h-[600px]">
        <Image
          src="/collection/ines-campaign.webp"
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_50%] lg:object-[70%_15%]"
        />
      </div>
      <div className="mx-auto max-w-[1440px] px-5 py-10 md:px-8 lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:items-center lg:px-14 lg:py-0">
        <div className="max-w-[30rem] lg:pointer-events-auto">
          <p className="ms-kicker">{eyebrow}</p>
          <h1 id="home-hero-heading" className="ms-display mt-4">
            {heading}
          </h1>
          <p className="ms-lede mt-5">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/collection" className="ms-cta bg-[#1c1a17] text-[#f5f0e8] transition-opacity hover:opacity-85">
              {primaryAction}
            </Link>
            <Link href="/wardrobe" className="ms-cta border border-[#1c1a17]/35 bg-[#f5f0e8]/70 transition-opacity hover:opacity-80">
              {secondaryAction}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
