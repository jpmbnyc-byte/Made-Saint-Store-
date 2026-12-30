import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { collectionSetHref } from "@/lib/collection-sets";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { catalogueHref } from "@/lib/house-catalogue";

export const metadata: Metadata = {
  title: "Saint John the Forerunner",
  description:
    "A camel jacket and pleated trouser in cashmere and wool, made to order and named for Saint John, who wore camel hair and went ahead of someone greater.",
  alternates: { canonical: "/campaign" },
};

const F = "/house-products/forerunner/";

/** Campaign: the house's editorial chapters, newest first. Shopping lives in the Collection. */
export default function CampaignPage() {
  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#1c1a17]">
      <SiteHeader />

      <main>
        {/* Chapter opener: the coast */}
        <section aria-labelledby="forerunner-heading" className="relative">
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#2a2723] sm:aspect-[3/2] lg:max-h-[88vh] lg:min-h-[620px] lg:aspect-auto lg:h-[min(88vh,960px)]">
            <Image
              src={`${F}coast-landscape.webp`}
              alt="The camel Forerunner jacket and trouser on a rocky coast at the water's edge, with 1101 runners in Taupe"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[56%_center] lg:object-[56%_8%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 pb-10 text-[#f5f0e8] md:px-10 md:pb-14">
                            <h1 id="forerunner-heading" className="max-w-3xl font-serif text-[clamp(2.6rem,1.6rem+4.5vw,6rem)] leading-[0.98] tracking-[-0.03em]">
                Saint John the Forerunner
              </h1>
              <span className="mt-5 block h-px w-14 bg-[#f5f0e8]" aria-hidden />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
          <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:gap-16">
            <h2 className="ms-title">He asked for no crowd of his own.</h2>
            <div>
              <p className="font-serif text-[clamp(1.4rem,1.1rem+1vw,2rem)] leading-[1.35]">
                John lived in the desert, dressed in camel hair. He had followers, and he told them to look past him. So he is on the back of this jacket, where he can walk ahead of nobody.
              </p>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#1c1a17]/70">
                A zip blouson and a double-pleated trouser in a brushed cashmere and wool blend. Wear them together, or break them up: the jacket over charcoal, the trouser under black tailoring. Made to order.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={collectionSetHref("forerunner", "Camel")} className="ms-cta bg-[#B03236] text-[#f5f0e8] transition-opacity hover:opacity-90">
                  View the set
                </Link>
                <Link href={catalogueHref("forerunner-jacket")} className="ms-cta border border-[#1c1a17]/30 transition-colors hover:border-[#1c1a17]">
                  The jacket · $1,450
                </Link>
                <Link href={catalogueHref("forerunner-trouser")} className="ms-cta border border-[#1c1a17]/30 transition-colors hover:border-[#1c1a17]">
                  The trouser · $1,095
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Back and front */}
        <section aria-label="The back and the chest" className="mx-auto grid max-w-[1440px] gap-3 px-3 md:grid-cols-2 md:px-8">
          <Frame src="rock-back" ratio="aspect-[2/3]" alt="The back of the Forerunner jacket: Saint John the Forerunner, named in ivory script, worn on the rocks" caption="The back" />
          <Frame src="chest" ratio="aspect-[3/4] md:aspect-[2/3]" alt="MADE SAiNT script embroidered at the chest of the camel jacket" caption="The house signature at the chest" />
        </section>

        <section aria-label="At home and in the city" className="mx-auto mt-3 grid max-w-[1440px] gap-3 px-3 md:grid-cols-2 md:px-8">
          <Frame src="interior-back" ratio="aspect-[4/5]" alt="The Forerunner jacket from behind, at home by a window" caption="At home" />
          <Frame src="city-walk" ratio="aspect-[4/5]" alt="The Forerunner jacket on a city street, with charcoal trousers and a leather holdall" caption="In the city, with 1101 runners in Taupe" />
          <Frame src="stoop-front" ratio="aspect-[4/5]" alt="The camel Forerunner set over an ivory mock neck on a brownstone stoop, with Saint Fold sneakers in Espresso" caption="As a set, with the Saint Fold Sneaker in Espresso" />
          <Frame src="hotel" ratio="aspect-[4/5]" alt="Camel Forerunner trousers with a black blazer and a chocolate knit outside a hotel" caption="Camel and black" />
        </section>

        <div className="pb-16 md:pb-24" />

      </main>
      <SiteFooter />
    </div>
  );
}

function Frame({ src, alt, caption, ratio, position = "object-center" }: { src: string; alt: string; caption: string; ratio: string; position?: string }) {
  return (
    <figure>
      <div className={`relative w-full overflow-hidden bg-[#e2d9cb] ${ratio}`}>
        <Image src={`${F}${src}.webp`} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className={`object-cover ${position}`} />
      </div>
      <figcaption className="mt-2 px-1 text-[11px] tracking-[0.2em] text-[#1c1a17]/55 uppercase">{caption}</figcaption>
    </figure>
  );
}
