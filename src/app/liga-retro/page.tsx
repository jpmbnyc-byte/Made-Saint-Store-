import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import styles from "@/components/denim-edit/denim-edit.module.css";
import { LigaRetroStory } from "@/components/line/liga-retro-story";
import { LigaRetroRail } from "@/components/line/liga-retro-rail";

export const metadata: Metadata = {
  title: "Liga Retro Jerseys",
  description: "Six football jerseys with a dress shirt built in: viscose jersey bodies, pinstripe cotton poplin sleeves, and Saint Michael above the left cuff.",
  alternates: { canonical: "/liga-retro" },
};

export default function LigaRetroPage() {
  return (
    <div className={styles.shell}>
      <SiteHeader />
      <main>
        <section id="collection" className="mx-auto max-w-[1440px] border-t border-black/15 px-5 pb-12 pt-6 md:px-10 md:pt-10" aria-labelledby="liga-retro-collection">
          <div className="mb-5 md:mb-7">
            <h1 id="liga-retro-collection" className="font-serif text-5xl italic">Liga Retro · Gen 2</h1>
          </div>
          <LigaRetroRail />
        </section>
        <LigaRetroStory />
      </main>
      <SiteFooter />
    </div>
  );
}
