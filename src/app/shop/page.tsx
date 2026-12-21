import type { Metadata } from "next";
import { SiteHeader } from "@/components/house/site-chrome";
import { ShopFooter } from "@/components/shop/chrome";
import { HashScroll } from "@/components/shop/hash-scroll";
import { copy } from "@/lib/copy";
import { QUESTIONS } from "@/lib/questions";
import { SIZES } from "@/lib/business";
import { galleryExperience } from "@/lib/footwear-experience";
import { FootwearGallery } from "./footwear-gallery";
import styles from "./footwear-gallery.module.css";

export const metadata: Metadata = {
  title: { absolute: copy.seo.shop.title },
  description: copy.seo.shop.description,
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ model?: string; color?: string }> }) {
  const params = await searchParams;
  const models = galleryExperience();
  return (
    <div className={styles.page}>
      <SiteHeader active="shop" />
      <HashScroll />
      <main className={styles.main}>
        <FootwearGallery models={models} initialModel={params.model} initialColor={params.color} sizes={SIZES} />
        <section id="faq" className={styles.care} aria-labelledby="care-heading">
          <div className={styles.careIntro}>
            <h2 id="care-heading">Made for you after you order.</h2>
            <p>Size, total price and delivery are confirmed before payment.</p>
          </div>
          <div className={styles.questions}>
            {QUESTIONS.map((question) => (
              <details key={question.q}><summary>{question.q}</summary><p>{question.a}</p></details>
            ))}
          </div>
        </section>
      </main>
      <ShopFooter />
    </div>
  );
}
