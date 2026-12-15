import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DenimEditHeader } from "@/components/denim-edit/header";
import { SaveIntegratedLook } from "@/components/denim-edit/actions";
import styles from "@/components/denim-edit/denim-edit.module.css";
import { houseProductById } from "@/lib/house-catalogue";
import { LOOK_JEANS, LOOK_JERSEY } from "@/lib/integrated-denim";
import { LIGA_RETRO_PATH } from "@/lib/liga-retro";

export const metadata: Metadata = {
  title: "Shop Look 01 · Oxblood Sash",
  description: "The Oxblood Sash Liga Retro jersey in breathable viscose, styled with Oxblood selvedge jeans.",
};

export default function IntegratedJerseyLookPage() {
  const jeans = houseProductById(LOOK_JEANS.id);
  if (!jeans) notFound();

  return (
    <div className={styles.shell}>
      <DenimEditHeader />
      <main className={styles.interior}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href={LIGA_RETRO_PATH}>Looks</Link> / Look 01</nav>
        <div className={styles.lookGrid}>
          <figure className={styles.lookFigure}>
            <Image
              src={LOOK_JERSEY.image}
              alt="Liga Retro Integrated Jersey in Oxblood Sash"
              width={1088}
              height={1450}
              priority
              sizes="(max-width: 767px) 100vw, 50vw"
            />
          </figure>
          <section aria-labelledby="shop-look-title">
            <h1 id="shop-look-title" className={styles.lookTitle}>Shop the Look</h1>
            <p className="text-sm">Look 01 · Oxblood Sash</p>
            <div className={styles.lookPieces}>
              <article id="jersey">
                <Link href={LOOK_JERSEY.href} className="block hover:underline">
                  <Image src={LOOK_JERSEY.image} alt="Liga Retro Integrated Jersey in Oxblood Sash" width={1088} height={1450} sizes="(max-width: 767px) 46vw, 24vw" />
                  <h2>{LOOK_JERSEY.name}</h2>
                  <p>{LOOK_JERSEY.label}</p>
                </Link>
                <p className={styles.pieceCopy}>{LOOK_JERSEY.description}</p>
              </article>
              <article>
                <Link href={LOOK_JEANS.href} className="block hover:underline">
                  <Image src={LOOK_JEANS.cutout} alt={`${jeans.name} in ${LOOK_JEANS.color}`} width={649} height={1345} sizes="(max-width: 767px) 46vw, 24vw" />
                  <h2>{jeans.name}</h2>
                  <p>{LOOK_JEANS.color}</p>
                </Link>
                <p className={styles.pieceCopy}>{LOOK_JEANS.description}</p>
              </article>
            </div>
            <div className="mt-5 flex flex-wrap items-start gap-3">
              <Link href={LOOK_JEANS.href} className={styles.outlineButton}>View Jeans <ArrowRight size={16} aria-hidden="true" /></Link>
              <SaveIntegratedLook />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
