import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/house/site-chrome";
import { ShopFooter } from "@/components/shop/chrome";
import { HashScroll } from "@/components/shop/hash-scroll";
import { copy } from "@/lib/copy";
import { QUESTIONS } from "@/lib/questions";
import { galleryModels } from "@/lib/footwear-gallery";
import styles from "./footwear-gallery.module.css";

export const metadata: Metadata = {
  title: { absolute: copy.seo.shop.title },
  description: copy.seo.shop.description,
};

export default function ShopPage() {
  const models = galleryModels();
  return (
    <div className={styles.page}>
      <SiteHeader active="shop" />
      <HashScroll />
      <main className={styles.main}>
        <section className={styles.gallery} id="1101" aria-labelledby="footwear-heading">
          <div className={styles.heading}>
            <h1 id="footwear-heading">Footwear</h1>
            <p>Made to order. Made with conviction.</p>
          </div>
          <nav className={styles.mobileModels} aria-label="Footwear models">
            {models.map((model) => <a key={model.id} href={"#model-" + model.id}>{model.name}</a>)}
          </nav>
          <ul className={styles.lineup} aria-label="Three footwear models">
            {models.map((model, index) => (
              <li key={model.id} id={"model-" + model.id} className={styles.model}>
                <Link href={model.href} className={styles.productLink}>
                  <div className={styles.frame}>
                    <span className={styles.shadow} aria-hidden="true" />
                    <picture>
                      <source type="image/avif" srcSet={`/footwear/lineup/${model.asset}.avif`} />
                      {/* An exact shared source canvas; no server recrop or image mirroring. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/footwear/lineup/${model.asset}.webp`} width={2000} height={1200}
                        alt={`${model.name}, ${model.color}, side profile`}
                        loading="eager" fetchPriority={index === 0 ? "high" : "auto"} />
                    </picture>
                  </div>
                  <div className={styles.caption}>
                    <h2>{model.name}</h2>
                    <p>From ${model.fromUsd.toLocaleString("en-US")} <span aria-hidden="true">·</span> {model.colorwayCount} colorways</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.endnote}>
            <Link href="/collection/sculpted-runner-black-bone">In development: 1212 Runner</Link>
            <p>Design reference, not a photograph of a finished production sample.</p>
          </div>
        </section>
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
