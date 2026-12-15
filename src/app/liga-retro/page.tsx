import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter } from "@/components/house/site-chrome";
import { DenimEditHeader } from "@/components/denim-edit/header";
import { DenimEditRunway } from "@/components/denim-edit/runway";
import styles from "@/components/denim-edit/denim-edit.module.css";
import { LigaRetroRail } from "@/components/line/liga-retro-rail";
import { LOOK_JERSEY } from "@/lib/integrated-denim";

export const metadata: Metadata = {
  title: "Look 01 · Liga Retro Oxblood Sash",
  description: "The Oxblood Sash Liga Retro Integrated Jersey styled with Oxblood MADE SAiNT Jeans.",
};

export default function LigaRetroPage() {
  return (
    <div className={styles.shell}>
      <DenimEditHeader />
      <main>
        <DenimEditRunway />
        <section id="collection" className="mx-auto max-w-[1440px] border-t border-black/15 px-5 py-12 md:px-10" aria-labelledby="liga-retro-collection">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h2 id="liga-retro-collection" className="font-serif text-5xl italic">Liga Retro · Gen 2</h2>
            <Link href={`${LOOK_JERSEY.href}#integration`} className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4">
              Integration Wiki <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <LigaRetroRail />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
