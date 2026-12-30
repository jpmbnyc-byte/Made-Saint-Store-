import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Pledge } from "@/components/house/pledge";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { collectionSetHref } from "@/lib/collection-sets";
import { copy } from "@/lib/copy";
import { FOUNDER } from "@/lib/impact";
import { KILDARE_PATH } from "@/lib/kildare";
import { LIGA_RETRO_PATH } from "@/lib/liga-retro";

export const metadata: Metadata = {
  title: { absolute: copy.seo.house.title },
  description: copy.seo.house.description,
  alternates: { canonical: "/brand" },
};

const link = "inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#B03236] focus-visible:outline-2 focus-visible:outline-offset-2";
const body = "max-w-[60ch] space-y-4 text-[17px] leading-relaxed text-[#1c1a17]/85";

const NAMES = [
  { name: "Brigid of Kildare", text: "She lived in Ireland in the fifth century. Tradition says she built beneath an oak, and that people came to work and pray beside her. The stories remember her for giving things away.", made: "The oak is on the left sleeve of the Kildare Jacket.", href: KILDARE_PATH, label: "Her story", src: "/stories/kildare/saint-bride-john-duncan-1913.webp", alt: "Two angels carry Saint Bride over the sea", credit: "John Duncan, Saint Bride, 1913. National Galleries of Scotland" },
  { name: "John the Forerunner", text: "He went ahead to prepare the way, wore camel hair, and asked for no crowd of his own. “He must increase, but I must decrease.”", made: "He is across the back of the camel jacket. The front keeps quiet.", href: collectionSetHref("forerunner", "Camel"), label: "The Forerunner Set", src: "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-front-worn.webp", alt: "The camel Forerunner set worn on a brownstone stoop", credit: "The Forerunner Set. The words are John 3:30, King James Version" },
  { name: "Michael and Gabriel", text: "These two are angels, not people who lived among us. One guards and one brings the news. They keep company with the saints, so they keep company with the clothes.", made: "Michael is above the left cuff of the jersey. Gabriel is across the back of the denim.", href: LIGA_RETRO_PATH, label: "Liga Retro", src: "/editorial/saint-michael-back.webp", alt: "Saint Michael the Archangel across the back of an olive jacket", credit: "Saint Michael, artwork study" },
] as const;

export default function BrandPage() {
  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#1c1a17]">
      <SiteHeader active="house" />
      <main style={{ padding: 0 }}>
        <header className="mx-auto max-w-[1200px] px-5 pt-12 pb-12 md:px-8 md:pt-24 md:pb-20">
          <h1 className="ms-display max-w-[12ch]">The saints were people first.</h1>
          <div className={`mt-7 ${body}`}>
            <p>They kept cattle, carried water, mended things and got tired. What set them apart was where they put their love. They gave it to God, all of it, in the middle of ordinary days. The highest honour a life can reach was reached by people who were busy with something else.</p>
            <p>That is the idea behind this house. Nobody is finished. Everyone is called. So we make clothes for the part in between, where the living is done.</p>
          </div>
        </header>

        <section aria-label="The names we carry" className="mx-auto max-w-[1200px] md:px-8">
          <ul className="space-y-14 md:space-y-24">
            {NAMES.map((n, i) => (
              <li key={n.name} className="grid items-center gap-6 md:grid-cols-2 md:gap-14">
                <figure className={i % 2 ? "md:order-2" : ""}>
                  <div className="relative aspect-[5/4] overflow-hidden bg-[#e2d9cb]"><Image src={n.src} alt={n.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_6%]" /></div>
                  <figcaption className="px-5 md:px-0"><span className="mt-2 block font-sans text-[13px] leading-snug tracking-normal text-[#1c1a17]/75 normal-case">{n.credit}</span></figcaption>
                </figure>
                <div className="px-5 md:px-0">
                  <h2 className="ms-title">{n.name}</h2>
                  <p className="mt-4 max-w-[48ch] text-[17px] leading-relaxed text-[#1c1a17]/85">{n.text}</p>
                  <p className="mt-3 max-w-[48ch] font-serif text-xl leading-snug">{n.made}</p>
                  <Link href={n.href} className={`${link} mt-2`}>{n.label}</Link>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="founder" className="mx-auto mt-16 grid max-w-[1200px] items-start gap-10 px-5 md:mt-28 md:grid-cols-[300px_minmax(0,1fr)] md:gap-16 md:px-8">
          <Image src="/house/founder.webp" alt={`${FOUNDER.name}, founder of MADE SAiNT`} width={765} height={1024} className="h-auto w-full max-w-[300px]" />
          <div>
            <h2 id="founder" className="ms-display">Once sinner. Made Saint.</h2>
            <div className={`mt-6 ${body}`}><p>{copy.house.founder}</p><p>{copy.house.collection}</p></div>
            <div className="mt-6 flex flex-wrap gap-x-7"><Link href="/virtual-tailor" className={link}>How we make to measure</Link><Link href="/collection" className={link}>The Collection</Link></div>
          </div>
        </section>

        <section aria-label="Our pledge" className="mt-16 bg-[#eae2d7] md:mt-28"><div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-20"><Pledge tone="ink" /></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}
