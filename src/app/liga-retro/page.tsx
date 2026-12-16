import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { LIGA_RETRO_LOOKS } from "@/lib/liga-retro";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter } from "@/components/house/site-chrome";
import { DenimEditHeader } from "@/components/denim-edit/header";
import { DenimEditRunway } from "@/components/denim-edit/runway";
import styles from "@/components/denim-edit/denim-edit.module.css";
import { LigaRetroRail } from "@/components/line/liga-retro-rail";
import { LOOK_JERSEY } from "@/lib/integrated-denim";

export const metadata: Metadata = {
  title: "Look 01 · Liga Roma Oxblood Sash",
  description: "The Oxblood Sash Liga Roma Integrated Jersey styled with Oxblood MADE SAiNT Jeans.",
};

export default function LigaRetroPage() {
  return (
    <div className={styles.shell}>
      <DenimEditHeader />
      <main>
        <DenimEditRunway />
        <section id="collection" className="mx-auto max-w-[1440px] border-t border-black/15 px-5 py-12 md:px-10" aria-labelledby="liga-retro-collection">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h2 id="liga-retro-collection" className="font-serif text-5xl italic">Liga Roma</h2>
            <Link href={`${LOOK_JERSEY.href}#integration`} className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4">
              Integration Wiki <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <LigaRetroRail />
        </section>
        <section aria-labelledby="liga-roma-looks" className="mx-auto max-w-[1440px] border-t border-black/15 px-5 py-12 md:px-10">
          <h2 id="liga-roma-looks" className="font-serif text-4xl md:text-5xl">The looks</h2>
          <p className="mt-2 text-sm text-black/65">Six styling studies featuring the MADE SAiNT cast.</p>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6">
            {LIGA_RETRO_LOOKS.map((look) => (
              <Link key={look.slug} href={look.href} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e0d8]">
                  <Image src={look.wornImage} alt={look.wornAlt} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-contain" />
                </div>
                <h3 className="mt-3 font-serif text-xl group-hover:underline md:text-2xl">{look.label}</h3>
                <p className="mt-1 text-xs text-black/65">{look.wash} denim · {look.runnerColor} 1101</p>
              </Link>
            ))}
          </div>
          <p className="mt-5 text-xs text-black/55">AI styling studies · Design previews</p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
