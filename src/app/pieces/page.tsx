import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { WARDROBE_LOOKS, lookHref, lookNumber, lookRequestHref, piecesForLook } from "@/lib/pieces";

export const metadata: Metadata = {
  title: "The Looks",
  description: `${WARDROBE_LOOKS.length} complete MADE SAiNT looks, photographed as worn. Request a look as shown, or make it your own through Private Wardrobe.`,
};

/** The Looks: one photograph per complete look, in sequence, each with its pieces and a request. */
export default function TheLooksPage() {
  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#1c1a17]">
      <SiteHeader active="pieces" />

      <header className="mx-auto max-w-[1200px] px-5 pt-14 pb-10 md:px-8 md:pt-20 md:pb-14">
        <p className="ms-kicker">The Looks</p>
        <h1 className="ms-display mt-4 max-w-3xl">Complete looks, as worn.</h1>
        <p className="ms-lede mt-5 max-w-xl">
          {WARDROBE_LOOKS.length} looks from the house. Each is a starting point: request it as shown, or bring it into Private Wardrobe
          and make it yours in fit, colour and fabric.
        </p>
        <Link href="/look" className="ms-cta mt-8 bg-[#a3262b] text-[#f5f0e8] transition-opacity hover:opacity-90">
          Make it your look <span aria-hidden className="ml-2">→</span>
        </Link>
        <nav aria-label="Looks" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
          {WARDROBE_LOOKS.map((look) => (
            <a key={look.slug} href={`#${look.slug}`} className="border-b border-[#1c1a17]/25 pb-0.5 transition-colors hover:border-[#1c1a17]">
              <span className="tabular-nums text-[#1c1a17]/45">{lookNumber(look)}</span> {look.title}
            </a>
          ))}
        </nav>
      </header>

      <section className="mx-auto max-w-[1200px] px-5 pb-12 md:px-8">
        <Link href="/collection/mantle-cap?color=Teal%20%2F%20Chocolate" className="group grid items-center gap-6 border border-black/10 md:grid-cols-[minmax(0,240px)_1fr]">
          <span className="relative block aspect-[4/5] w-full">
            <Image src="/house-products/mantle-teal-worn.webp" alt="Mantle Cap in Teal / Chocolate, worn over a teal turtleneck" fill sizes="(min-width: 768px) 240px, 100vw" className="object-cover" />
          </span>
          <span className="block px-6 pb-6 md:p-6">
            <span className="block font-serif text-3xl">Mantle Cap</span>
            <span className="mt-2 block text-sm text-black/65">Teal / Chocolate</span>
            <span className="mt-5 inline-block text-sm underline underline-offset-4">Explore this colour →</span>
          </span>
        </Link>
      </section>

      <ol className="border-t border-[#1c1a17]/10">
        {WARDROBE_LOOKS.map((look, index) => {
          const pieces = piecesForLook(look);
          const flip = index % 2 === 1;
          return (
            <li key={look.slug} id={look.slug} className="scroll-mt-24 border-b border-[#1c1a17]/10">
              <article
                aria-labelledby={`${look.slug}-title`}
                className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 py-12 md:grid-cols-2 md:gap-14 md:px-8 md:py-16"
              >
                <Link href={lookHref(look.slug)} className={`group block ${flip ? "md:order-2" : ""}`}>
                  <span className="relative block aspect-[3/4] overflow-hidden bg-[#ebe6dc]">
                    <Image
                      src={look.image}
                      alt={look.alt}
                      fill
                      sizes="(min-width: 768px) 46vw, 100vw"
                      priority={index === 0}
                      className="object-cover object-top transition duration-700 group-hover:scale-[1.02]"
                    />
                  </span>
                </Link>
                <div className={flip ? "md:order-1" : ""}>
                  <p className="text-[11px] tracking-[0.2em] text-[#1c1a17]/50 uppercase tabular-nums">Look {lookNumber(look)}</p>
                  <h2 id={`${look.slug}-title`} className="ms-title mt-3">
                    <Link href={lookHref(look.slug)} className="hover:opacity-75">
                      {look.title}
                    </Link>
                  </h2>
                  <ul className="mt-6 divide-y divide-[#1c1a17]/10 border-y border-[#1c1a17]/10">
                    {pieces.map((piece) => (
                      <li key={piece.slug} className="py-3">
                        <p className="text-[15px]">
                          {piece.href ? (
                            <Link href={piece.href} className="border-b border-[#1c1a17]/25 transition-colors hover:border-[#1c1a17]">
                              {piece.name}
                            </Link>
                          ) : (
                            piece.name
                          )}{" "}
                          <span className="text-[#1c1a17]/55">· {piece.color}</span>
                        </p>
                        <p className="mt-0.5 text-[13px] text-[#1c1a17]/60">{piece.line}</p>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[13px] text-[#1c1a17]/55">Made to order. Price and delivery are confirmed in your proposal.</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link href={lookRequestHref(look)} className="ms-cta bg-[#1c1a17] text-[#f5f0e8] transition-opacity hover:opacity-85">
                      Request this look
                    </Link>
                    <Link href={lookHref(look.slug)} className="border-b border-[#1c1a17]/40 pb-1 text-[14px]">
                      View the look
                    </Link>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>

      <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="ms-kicker">Footwear</p>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#1c1a17]/70">
              The runners are the 1101 in Taupe and the Saint Fold Sneaker in Espresso; some earlier photographs show
              archive pairs. All current footwear is in the collection.
            </p>
            <Link href="/collection#footwear" className="mt-5 inline-block border-b border-[#1c1a17]/40 pb-1 text-[14px]">
              Current footwear
            </Link>
          </div>
          <div>
            <p className="ms-kicker">Private Wardrobe</p>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#1c1a17]/70">
              Prefer a different colour, fit or fabric, or several looks together? Begin with one and we will compose
              the rest around you.
            </p>
            <Link href="/wardrobe" className="mt-5 inline-block border-b border-[#1c1a17]/40 pb-1 text-[14px]">
              Explore Private Wardrobe
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
