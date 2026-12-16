"use client";

import Image from "next/image";
import Link from "next/link";
import { useCloset } from "@/components/line/store";
import { hasPiece, saveMixedLook } from "@/lib/closet";
import { houseProductById, framesForColor, catalogueHref } from "@/lib/house-catalogue";
import { productById as runnerById, runnerPriceLabel } from "@/lib/business";
import { lineByRef } from "@/lib/line";
import { customerStatus, JERSEY_COLORWAYS, LIGA_RETRO_COLORWAYS, jerseyHref, ligaRetroHref } from "@/lib/line-shop";
import { LIGA_RETRO_LOOKS } from "@/lib/liga-retro";
import { formatUsd } from "@/lib/pricing";

type Props = {
  jerseyRef: string;
  jerseyColor: string;
  jerseyName: string;
  jerseyImage?: string;
  denimColor?: string;
};

export function JerseyCompleteLook({ jerseyRef, jerseyColor, jerseyName, jerseyImage, denimColor = "Rinse Indigo" }: Props) {
  const closet = useCloset();
  const denim = houseProductById("made-saint-jeans");
  const ligaLook = jerseyRef === "R068" ? LIGA_RETRO_LOOKS.find((look) => look.color === jerseyColor) : undefined;
  const runner = runnerById(ligaLook?.runnerId ?? "ms-runner-1101-butter");
  const cap = lineByRef("R042");
  if (!denim || !runner || !cap) return null;

  const runnerColor = ligaLook?.runnerColor ?? "Brown Mesh";
  const capColor = "Ivory";
  const lookSlug = jerseyRef === "R068"
    ? `r068-${jerseyColor.toLowerCase().replaceAll(" ", "-")}-complete-look`
    : `${jerseyRef.toLowerCase()}-complete-look`;
  const selections = [
    { ref: jerseyRef, kind: "line" as const, color: jerseyColor },
    { ref: denim.id, kind: "house" as const, color: denimColor },
    { ref: runner.id, kind: "runner" as const, color: runnerColor },
    { ref: cap.ref, kind: "line" as const, color: capColor },
  ];
  const saved = selections.every((item) => hasPiece(closet.data, {
    productRef: item.ref, color: item.color, size: "", lookId: lookSlug,
  }));

  const denimImage = framesForColor(denim, denimColor)[0]?.src ?? denim.image;
  const runnerImage = runner.image;
  const capImage = "/collection/triangle-cap.webp";
  const jerseyWay = jerseyRef === "R068"
    ? LIGA_RETRO_COLORWAYS.find((item) => item.color === jerseyColor)
    : JERSEY_COLORWAYS.find((item) => item.color === jerseyColor);
  const jerseyUrl = jerseyRef === "R068"
    ? (jerseyWay ? ligaRetroHref(jerseyWay) : "/line/r068")
    : (jerseyWay ? jerseyHrefFor(jerseyWay) : "/line/r010");
  const jerseyStatus = lineByRef(jerseyRef) ? customerStatus(lineByRef(jerseyRef)!) : null;
  const capStatus = customerStatus(cap);
  const denimPrice = denim.priceUsd ? `${formatUsd(denim.priceUsd)} · target retail` : "Price confirmed by enquiry";
  const runnerPrice = `${runnerPriceLabel(runner.id)} · available to order`;
  const jerseyPrice = jerseyStatus?.price ? `${jerseyStatus.price} · enquiry list price` : jerseyStatus?.label ?? "Design preview";
  const capPrice = capStatus.price ? `${capStatus.price} · proposed list price` : capStatus.label;

  return (
    <section className="mt-16 border-t border-[#1c1a17]/15 pt-10" aria-labelledby="complete-jersey-look-title">
      <div className="grid gap-8 lg:grid-cols-[.65fr_1.35fr]">
        <div>
          <p className="text-[10px] tracking-[.2em] text-[#1c1a17]/55 uppercase">Curated essentials</p>
          <h2 id="complete-jersey-look-title" className="mt-3 font-serif text-4xl italic">Complete the Look</h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#1c1a17]/70">
            A considered combination built from existing MADE SAINT catalogue records. Each piece keeps its own availability and purchase or enquiry route.
          </p>
          <button
            type="button"
            disabled={saved}
            onClick={() => closet.commit(saveMixedLook(closet.data, {
              slug: lookSlug,
              title: jerseyRef === "R068" ? "Liga Roma Look" : "Integrated Jersey Look",
              pieces: selections,
            }, new Date().toISOString()))}
            className="mt-6 inline-flex min-h-12 items-center justify-center bg-[#111] px-6 text-[11px] tracking-[.14em] text-white uppercase transition-opacity hover:opacity-85 disabled:cursor-default disabled:bg-[#4d4a44]"
          >
            {saved ? "✓ Saved to Closet" : "Add complete look to Closet"}
          </button>
          {closet.warning ? <p role="status" className="mt-3 text-xs text-[#8c2929]">{closet.warning}</p> : null}
          <p className="mt-3 text-xs text-[#1c1a17]/55">Saves these selections to this browser&apos;s Closet. It does not place an order or take payment.</p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <article className="min-w-0">
            <Link href={jerseyUrl} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e3d8]">
                {jerseyImage ? <Image src={jerseyImage} alt={jerseyName} fill sizes="(min-width: 640px) 18vw, 45vw" className="object-contain p-2 transition-transform group-hover:scale-[1.02]" /> : null}
              </div>
              <h3 className="mt-3 text-sm font-medium leading-snug">{jerseyName}</h3>
              <p className="mt-1 text-xs text-[#1c1a17]/60">{jerseyColor}</p>
              <p className="mt-1 text-[11px] text-[#1c1a17]/55">{jerseyPrice}</p>
            </Link>
          </article>
          <article className="min-w-0">
            <Link href={`${catalogueHref(denim.id)}?color=${encodeURIComponent(denimColor)}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e3d8]">
                {denimImage ? <Image src={denimImage} alt={`${denim.name} in ${denimColor}`} fill sizes="(min-width: 640px) 18vw, 45vw" className="object-contain p-2 transition-transform group-hover:scale-[1.02]" /> : null}
              </div>
              <h3 className="mt-3 text-sm font-medium leading-snug">{denim.name}</h3>
              <p className="mt-1 text-xs text-[#1c1a17]/60">{denimColor}</p>
              <p className="mt-1 text-[11px] text-[#1c1a17]/55">{denimPrice}</p>
            </Link>
          </article>
          <article className="min-w-0">
            <Link href={`/shop/${runner.id}#gallery`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e3d8]">
                {runnerImage ? <Image src={runnerImage} alt={`${runner.name} in ${runnerColor}`} fill sizes="(min-width: 640px) 18vw, 45vw" className="object-contain p-2 transition-transform group-hover:scale-[1.02]" /> : null}
              </div>
              <h3 className="mt-3 text-sm font-medium leading-snug">{runner.name}</h3>
              <p className="mt-1 text-xs text-[#1c1a17]/60">{runnerColor}</p>
              <p className="mt-1 text-[11px] text-[#1c1a17]/55">{runnerPrice}</p>
            </Link>
          </article>
          <article className="min-w-0">
            <Link href="/line/r042?color=Ivory" className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e3d8]">
                <Image src={capImage} alt={cap.name} fill sizes="(min-width: 640px) 18vw, 45vw" className="object-contain p-2 transition-transform group-hover:scale-[1.02]" />
              </div>
              <h3 className="mt-3 text-sm font-medium leading-snug">{cap.name}</h3>
              <p className="mt-1 text-xs text-[#1c1a17]/60">{capColor}</p>
              <p className="mt-1 text-[11px] text-[#1c1a17]/55">{capPrice}</p>
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

function jerseyHrefFor(colorway: (typeof JERSEY_COLORWAYS)[number]) {
  return jerseyHref(colorway);
}
