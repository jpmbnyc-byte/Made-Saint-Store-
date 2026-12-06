import Image from "next/image";
import Link from "next/link";
import { AddToLook } from "@/components/house/add-to-look";
import { copy } from "@/lib/copy";
import { catalogueHref, houseProductById } from "@/lib/house-catalogue";
import { DEFAULT_STATE, encodeState } from "@/lib/look-builder";

/** The knit worn in both hero photographs. */
const HERO_PIECE = { id: "open-weave-polo", color: "Navy" } as const;

/**
 * Open Texture as an editorial spread: the seated portrait carries the headline and
 * collection label; on wider screens the full-length arcade photograph stands beside it.
 * All type is live text set over the photographs.
 */
export function HomeHero() {
  const { heading, kicker, primaryAction, primaryHref, secondaryAction, secondaryHref, imageAlt, secondImageAlt } = copy.home.hero;
  const [first, ...rest] = heading.split(" ");
  const polo = houseProductById(HERO_PIECE.id);
  const poloHref = catalogueHref(HERO_PIECE.id);
  const lookHref = `/look?${encodeState({ ...DEFAULT_STATE, slots: { ...DEFAULT_STATE.slots, knit: { ...HERO_PIECE } } })}`;
  return (
    <section className="bg-[#e9e1d5] text-[#1c1a17]" aria-labelledby="home-hero-heading">
      <div className="mx-auto grid max-w-[1600px] lg:h-[min(88vh,900px)] lg:min-h-[620px] lg:grid-cols-2">
        {/* Seated portrait with the type */}
        <div className="relative aspect-[742/1054] overflow-hidden md:aspect-[4/5] lg:aspect-auto lg:h-full">
          <Image
            src="/home/open-texture-seated.webp"
            alt={imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_18%]"
          />
          {polo ? <Link href={poloHref} aria-label={`${polo.name}, worn: view the piece`} className="absolute inset-0" /> : null}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1c1a17]/30 via-[#1c1a17]/5 to-transparent" aria-hidden />
          <div className="pointer-events-none absolute top-[12%] left-5 md:left-10 text-[#f5f0e8] [text-shadow:0_1px_12px_rgba(28,26,23,0.35)] lg:left-[8%]">
            <h1
              id="home-hero-heading"
              className="font-serif text-[clamp(2.6rem,1.4rem+4vw,4.75rem)] leading-[1] tracking-[-0.01em]"
            >
              {first}
              <br />
              {rest.join(" ")}
            </h1>
            <span className="mt-6 block h-px w-10 bg-[#f5f0e8]/80" aria-hidden />
            <p className="mt-6 text-[10px] leading-[2.1] tracking-[0.26em] uppercase lg:text-[11px] lg:tracking-[0.34em]">
              {kicker.map((line, i) => (
                <span key={line} className="block">
                  {line}
                  {i < kicker.length - 1 ? " /" : ""}
                </span>
              ))}
            </p>
            <div className="pointer-events-auto mt-10 hidden xl:block">
              <Link
                href={primaryHref}
                className="inline-flex h-12 items-center bg-[#a3262b] px-7 text-[12px] tracking-[0.2em] text-[#f5f0e8] uppercase transition-opacity [text-shadow:none] hover:opacity-90"
              >
                {primaryAction}
              </Link>
              <Link href={secondaryHref} className="mt-4 flex items-center gap-2 font-serif text-[16px] italic">
                {secondaryAction} <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Full length in the arcade */}
        <div className="relative hidden overflow-hidden lg:block">
          <Link href={poloHref} className="group absolute inset-0 block" aria-label={polo ? `${polo.name}, worn in the arcade: view the piece` : undefined}>
            <Image
              src="/home/open-texture-arcade.webp"
              alt={secondImageAlt}
              fill
              sizes="50vw"
              className="object-cover object-[60%_8%] transition-transform duration-[1200ms] group-hover:scale-[1.02]"
            />
          </Link>
        </div>
      </div>

      {polo ? (
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-[#1c1a17]/10 px-5 py-4 md:px-10">
          <Link href={poloHref} className="group flex flex-wrap items-baseline gap-x-3">
            <span className="text-[10px] tracking-[0.24em] text-[#1c1a17]/55 uppercase">Worn here</span>
            <span className="font-serif text-[18px] group-hover:underline group-hover:underline-offset-4">{polo.name}</span>
            <span className="text-[13px] text-[#1c1a17]/65">{HERO_PIECE.color}{polo.priceUsd ? ` · $${polo.priceUsd.toLocaleString("en-US")}` : ""}</span>
          </Link>
          <div className="flex flex-wrap items-baseline gap-x-6">
            <AddToLook productId={HERO_PIECE.id} color={HERO_PIECE.color} />
            <Link href={lookHref} className="text-[13px] underline underline-offset-4">Build a look with it</Link>
          </div>
        </div>
      ) : null}

      {/* Phone actions */}
      <div className="px-5 pt-7 pb-10 md:px-10 xl:hidden">
        <Link
          href={primaryHref}
          className="inline-flex h-12 items-center bg-[#a3262b] px-7 text-[12px] tracking-[0.2em] text-[#f5f0e8] uppercase transition-opacity hover:opacity-90"
        >
          {primaryAction}
        </Link>
        <Link href={secondaryHref} className="mt-3 flex items-center gap-2 font-serif text-[15px] italic">
          {secondaryAction} <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
