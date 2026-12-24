"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { INTEGRATED_LOOK_NUMBER, INTEGRATED_LOOK_PATH, LOOK_JEANS, LOOK_JERSEY } from "@/lib/integrated-denim";
import styles from "./denim-edit.module.css";

const views = [
  { label: "Jersey front", frame: "front" },
  { label: "Collar and sash", frame: "collar" },
  { label: "Oxblood jeans", frame: "denim" },
  { label: "Hem detail", frame: "hem" },
];

export function DenimEditRunway() {
  const [view, setView] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frame = views[view].frame;
  const showsJeans = frame === "denim" || frame === "hem";

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setView((current) => (current + 1) % views.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <section
      id="animation"
      aria-labelledby="look-hero-title"
      className={styles.runway}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        setPlaying(false);
        const step = event.key === "ArrowRight" ? 1 : -1;
        setView((view + views.length + step) % views.length);
      }}
    >
      <figure className={styles.outfit} data-frame={frame}>
        <Image
          src={LOOK_JERSEY.image}
          alt="Oxblood Sash Liga Retro jersey with a yellow sash and cream pinstripe sleeves"
          fill
          sizes="(max-width: 767px) 100vw, 62vw"
          priority
          aria-hidden={showsJeans}
          className={styles.outfitJersey}
        />
        <Image
          src={LOOK_JEANS.cutout}
          alt="Oxblood MADE SAiNT Jeans with a straight leg"
          fill
          sizes="(max-width: 767px) 100vw, 62vw"
          loading="eager"
          aria-hidden={!showsJeans}
          className={styles.outfitJeans}
        />
      </figure>

      <div className={styles.caption}>
        <h1 id="look-hero-title">Look {INTEGRATED_LOOK_NUMBER}</h1>
        <p>Liga Retro · {LOOK_JERSEY.label}</p>
        <Link href={INTEGRATED_LOOK_PATH} className={styles.outlineButton}>
          Shop the Look <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>

      <div className={styles.controls} role="group" aria-label="Look animation">
        {views.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            aria-pressed={view === index}
            onClick={() => {
              setPlaying(false);
              setView(index);
            }}
          >
            <span aria-hidden="true" />
          </button>
        ))}
        <button type="button" aria-label={playing ? "Pause animation" : "Play animation"} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
