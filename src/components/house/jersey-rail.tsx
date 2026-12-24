"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Fragment, useState } from "react";
import { useCloset } from "@/components/line/store";
import { addPiece, hasPiece } from "@/lib/closet";
import type { IntegratedJersey } from "@/lib/integrated-jerseys";
import styles from "./jersey-rail.module.css";

/** Both generations on one rail, with the chosen jersey shown large beneath it. */
export function JerseyRail({ jerseys }: { jerseys: IntegratedJersey[] }) {
  const [selected, setSelected] = useState(0);
  const [showBack, setShowBack] = useState(false);
  const closet = useCloset();
  const jersey = jerseys[selected];
  const back = showBack && jersey.back;
  const front = jersey.front ?? { src: jersey.image, width: 1088, height: 1450 };
  const piece = { productRef: jersey.ref, color: jersey.color, size: "", lookId: "" };
  const saved = hasPiece(closet.data, piece);
  const facts = [["Body", jersey.body], ["Shirt", jersey.shirt], ["Price", jersey.price]];

  return (
    <>
      <div className={`${styles.scroller} mt-7`}>
        <div className={styles.rail} role="group" aria-label="Choose a jersey">
          <span className={styles.bar} aria-hidden="true" />
          {jerseys.map((item, index) => (
            <Fragment key={item.id}>
              {item.gen === 2 && jerseys[index - 1]?.gen === 1 && <span aria-hidden="true" />}
              <button
                type="button"
                className={styles.hanger}
                aria-pressed={index === selected}
                aria-label={`${item.name}, Gen ${item.gen}`}
                onClick={() => { setSelected(index); setShowBack(false); }}
              >
                <Image src={item.image} alt="" width={1088} height={1450} sizes="(min-width: 1200px) 140px, 100px" draggable={false} />
                <span>{item.short}</span>
              </button>
            </Fragment>
          ))}
          <p className={`${styles.group} ${styles.first} font-serif italic`}>Gen 1, the print</p>
          <p className={`${styles.group} ${styles.second} font-serif italic`}>Gen 2, Liga Retro</p>
        </div>
      </div>

      <div className="grid items-center gap-6 py-10 md:grid-cols-[1.15fr_1fr] md:gap-14 md:py-14 lg:gap-20">
        <div className="mx-auto w-full max-w-[560px]">
          <Image
            key={back || front.src}
            src={back || front.src}
            alt={`${jersey.name} integrated jersey, ${back ? "back" : "front"}`}
            width={back ? 1088 : front.width}
            height={back ? 1450 : front.height}
            sizes="(min-width: 768px) 560px, 92vw"
            className="h-auto w-full"
          />
          <div className="mt-3 flex min-h-11 justify-center gap-6 text-sm" role="group" aria-label="Garment view">
            {jersey.back && ["Front", "Back"].map((label) => {
              const active = (label === "Back") === showBack;
              return (
                <button key={label} type="button" aria-pressed={active} onClick={() => setShowBack(label === "Back")} className={`min-h-11 cursor-pointer px-2 underline-offset-8 ${active ? "underline" : "text-[#1c1a17]/65 hover:text-[#1c1a17]"}`}>
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="max-w-[460px]" aria-live="polite">
          <p className="text-sm text-[#1c1a17]/70">Gen {jersey.gen}{jersey.look && `, ${jersey.look}`}</p>
          <h4 className="mt-1 font-serif text-5xl leading-none italic lg:text-6xl">{jersey.name}</h4>
          <p className="mt-4 text-[17px] leading-relaxed">{jersey.text}</p>
          <dl className="mt-7 border-b border-[#1c1a17]/20 text-[15px] leading-relaxed">
            {facts.map(([term, value]) => (
              <div key={term} className="grid grid-cols-[84px_minmax(0,1fr)] border-t border-[#1c1a17]/20 py-3">
                <dt className="text-[#1c1a17]/70">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href={jersey.enquireHref} className="inline-flex min-h-12 items-center bg-[#1c1a17] px-7 text-[15px] font-medium text-white hover:bg-[#493d33]">Enquire</Link>
            {saved ? (
              <Link href="/closet" className="inline-flex min-h-11 items-center text-[15px] underline underline-offset-4">Saved · View Closet</Link>
            ) : (
              <button
                type="button"
                onClick={() => closet.commit(addPiece(closet.data, { ...piece, kind: "line" }, new Date().toISOString()))}
                className="inline-flex min-h-11 cursor-pointer items-center text-[15px] underline underline-offset-4"
              >
                Save to Closet
              </button>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-6 text-[15px]">
            <Link href={jersey.href} className="inline-flex min-h-11 items-center gap-1.5 hover:underline">View jersey <ArrowUpRight size={15} aria-hidden="true" /></Link>
            {jersey.lookHref && <Link href={jersey.lookHref} className="inline-flex min-h-11 items-center gap-1.5 hover:underline">Shop the look <ArrowUpRight size={15} aria-hidden="true" /></Link>}
          </div>
          {closet.warning && <p role="status" className="mt-2 text-sm text-[#8b2e31]">{closet.warning}</p>}
        </div>
      </div>
    </>
  );
}
