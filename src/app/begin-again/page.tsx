import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CityPanel } from "@/components/begin-again/city-panel";
import { LetGo } from "@/components/begin-again/let-go";
import styles from "@/components/begin-again/begin-again.module.css";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { BEGIN_AGAIN_PATH, CITY_JERSEYS, cityJerseyFacts } from "@/lib/cities";

export const metadata: Metadata = {
  title: "Begin Again",
  description: "Seven cities, seven numbers, 11 to 77. The MADE SAiNT city jerseys, each with a built-in roll neck.",
  alternates: { canonical: BEGIN_AGAIN_PATH },
};

export default function BeginAgainPage() {
  const { price, material } = cityJerseyFacts();

  return (
    <div className={styles.page}>
      <SiteHeader />
      <main>
        <section className={styles.hero} aria-labelledby="begin-again-title">
          <Image src="/cities/saint-michael.webp" alt="Engraving of Saint Michael, sword raised, standing over the dragon" width={680} height={950} priority sizes="(min-width: 800px) 60vh, 90vw" className={styles.angel} />
          <div className={styles.heroText}>
            <h1 id="begin-again-title" className={`${styles.serif} ${styles.title}`}>Begin<br />again.</h1>
            <p className="mt-8 max-w-[23rem] text-lg leading-relaxed md:mt-12 md:text-xl">
              A man asked how many times he had to forgive. Seven? He was told seventy‑seven.
            </p>
            <p className="mt-3 text-sm text-[#f5f0e8]/70">After Matthew 18:21–22</p>
          </div>
        </section>

        <div id="cities" className="relative">
          {CITY_JERSEYS.map((city) => <CityPanel key={city.id} city={city} price={price} />)}
        </div>

        <LetGo />

        <section className="relative z-10 bg-[#f5f0e8] text-[#1c1a17]" aria-labelledby="city-jerseys-title">
          <div className="mx-auto grid max-w-[1440px] md:grid-cols-2">
            <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[820px]">
              <Image src="/cities/durban-worn.webp" alt="Durban 11 worn with light wash jeans, an ivory cap and a brown suede tote" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
            </div>
            <div className="px-5 py-12 md:self-center md:px-14 lg:px-20">
              <h2 id="city-jerseys-title" className={`${styles.serif} text-6xl leading-[.9] lg:text-7xl`}>The city jerseys</h2>
              <p className="mt-5 max-w-md leading-relaxed">City and number across the back, the house name across the chest, and a roll neck built in. {material}. Made to order, {price} each.</p>
              <ul className="mt-8 border-b border-[#1c1a17]/20">
                {CITY_JERSEYS.map((city) => (
                  <li key={city.id} className="border-t border-[#1c1a17]/20">
                    <Link href={city.enquireHref} className="group flex min-h-14 items-center gap-5">
                      <span className="w-9 text-lg tabular-nums">{city.number}</span>
                      <span className="flex-1 text-lg group-hover:underline group-hover:underline-offset-4">{city.name}</span>
                      <span className="text-sm">Enquire</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
