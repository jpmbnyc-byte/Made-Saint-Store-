"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { City } from "@/lib/cities";
import styles from "./begin-again.module.css";

const SIZES = "(min-width: 800px) 48vw, 92vw";

export function CityPanel({ city, price }: { city: City; price: string }) {
  const [turned, setTurned] = useState(false);
  const ink = city.dark ? "#f5f0e8" : "#1c1a17";

  return (
    <section data-city={city.id} aria-label={`${city.name}, number ${city.number}`} className={styles.city} style={{ background: city.ground, color: ink }}>
      <div className={styles.stage}>
        <div className={`${styles.turner} ${turned ? styles.turned : ""}`} onClick={() => city.front && setTurned(!turned)}>
          <Image src={city.back} alt={turned ? "" : `${city.name} jersey, back, number ${city.number}`} width={1142} height={1377} sizes={SIZES} className={styles.face} draggable={false} />
          {city.front && <Image src={city.front} alt={turned ? `${city.name} jersey, front, over a built-in roll neck` : ""} width={1142} height={1377} sizes={SIZES} className={`${styles.face} ${styles.front}`} draggable={false} />}
        </div>
      </div>
      <div>
        <h2 className={`${styles.serif} ${styles.line} max-w-[11ch] md:max-w-[12ch]`} style={{ maxWidth: city.line.length > 45 ? "17ch" : undefined }}>{city.line}</h2>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 text-[15px] md:mt-8 md:text-base">
          <p>{city.name} {city.number}, {price}</p>
          <Link href={city.enquireHref} className="inline-flex min-h-11 items-center underline underline-offset-4">Enquire</Link>
          {city.front && (
            <button type="button" onClick={() => setTurned(!turned)} className="inline-flex min-h-11 cursor-pointer items-center underline underline-offset-4">
              {turned ? "See the back" : "See the front"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
