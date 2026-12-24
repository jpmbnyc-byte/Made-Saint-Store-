import type { Metadata } from "next";
import { SiteFooter } from "@/components/house/site-chrome";
import { DenimEditHeader } from "@/components/denim-edit/header";
import { DenimEditRunway } from "@/components/denim-edit/runway";
import styles from "@/components/denim-edit/denim-edit.module.css";
import { LigaRetroStory } from "@/components/line/liga-retro-story";
import { LigaRetroRail } from "@/components/line/liga-retro-rail";

export const metadata: Metadata = {
  title: "Look 03 · Liga Retro Oxblood Sash",
  description: "The Oxblood Sash Liga Retro Integrated Jersey styled with Oxblood MADE SAiNT Jeans.",
};

export default function LigaRetroPage() {
  return (
    <div className={styles.shell}>
      <DenimEditHeader />
      <main>
        <DenimEditRunway />
        <LigaRetroStory />
        <section id="collection" className="mx-auto max-w-[1440px] border-t border-black/15 px-5 py-12 md:px-10" aria-labelledby="liga-retro-collection">
          <div className="mb-7">
            <h2 id="liga-retro-collection" className="font-serif text-5xl italic">Liga Retro · Gen 2</h2>
          </div>
          <LigaRetroRail />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
