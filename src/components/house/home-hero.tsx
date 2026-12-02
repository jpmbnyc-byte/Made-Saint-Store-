import Image from "next/image";
import Link from "next/link";
import { copy } from "@/lib/copy";

/**
 * Campaign hero: Miami Arrival. The photograph carries no headline; on large screens the
 * live text sits on the open stone wall to the left of the model, on smaller screens it
 * follows a portrait crop of the model.
 */
export function HomeHero() {
  const { kicker, heading, body, primaryAction, primaryHref, secondaryAction, secondaryHref, imageAlt } = copy.home.hero;
  return (
    <section className="relative bg-[#efe6d8] text-[#1c1a17]" aria-labelledby="home-hero-heading">
      <div className="relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-auto lg:h-[min(88vh,900px)] lg:min-h-[620px]">
        <Image
          src="/hero/miami-arrival-sage-portrait-v2.webp"
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_30%] sm:hidden"
        />
        <Image
          src="/hero/miami-arrival-sage-v2.webp"
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-[60%_35%] sm:block"
        />
        {/* Soft lift on the wall side so the type keeps contrast over the palm shadows. */}
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[55%] bg-gradient-to-r from-[#f3ebdf]/75 via-[#f3ebdf]/35 to-transparent lg:block" />
      </div>
      <div className="mx-auto max-w-[1440px] px-5 py-10 md:px-8 lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:items-center lg:px-14 lg:py-0">
        <div className="max-w-[30rem] lg:pointer-events-auto">
          <p className="ms-kicker">{kicker}</p>
          <h1 id="home-hero-heading" className="ms-display mt-4">
            {heading}
          </h1>
          <p className="ms-lede mt-5">{body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href={primaryHref} className="ms-cta bg-[#1c1a17] text-[#f5f0e8] transition-opacity hover:opacity-85">
              {primaryAction}
            </Link>
            <Link href={secondaryHref} className="border-b border-[#1c1a17]/45 pb-1 text-[14px] transition-opacity hover:opacity-75">
              {secondaryAction}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
