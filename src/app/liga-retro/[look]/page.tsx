import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { LigaRetroSave } from "@/components/line/liga-retro-save";
import { LIGA_RETRO_LOOKS, LIGA_RETRO_PATH } from "@/lib/liga-retro";
import { productById } from "@/lib/business";
import { ligaRetroHref } from "@/lib/line-shop";

type Props = { params: Promise<{ look: string }> };

export function generateStaticParams() {
  return LIGA_RETRO_LOOKS.map(({ slug }) => ({ look: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).look;
  const look = LIGA_RETRO_LOOKS.find((item) => item.slug === slug);
  return look ? { title: `Liga Roma · Look ${look.number}`, description: `${look.label} with ${look.wash} denim.` } : {};
}

export default async function LigaRetroLookPage({ params }: Props) {
  const slug = (await params).look;
  const index = LIGA_RETRO_LOOKS.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const look = LIGA_RETRO_LOOKS[index];
  const next = LIGA_RETRO_LOOKS[(index + 1) % LIGA_RETRO_LOOKS.length];
  const jerseyHref = ligaRetroHref(look);
  const runner = productById(look.runnerId);

  return (
    <div className="min-h-screen bg-white text-[#1c1a17]">
      <SiteHeader />
      <main className="mx-auto max-w-[1320px] px-5 pb-16 md:px-10">
        <nav className="py-4 md:py-6" aria-label="Breadcrumb">
          <Link href={LIGA_RETRO_PATH} className="inline-flex min-h-11 items-center gap-2 text-xs tracking-widest uppercase hover:underline">
            <ArrowLeft size={16} aria-hidden="true" /> Liga Roma lookbook
          </Link>
        </nav>

        <div className="grid gap-8 md:grid-cols-[.9fr_1.1fr] md:items-start md:gap-12 lg:gap-16">
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e0d8]">
              <Image src={look.wornImage} alt={look.wornAlt} fill priority sizes="(min-width: 768px) 45vw, 100vw" className="object-contain" />
            </div>
            <figcaption className="mt-2 text-xs text-black/60">{look.model} · AI styling study</figcaption>
          </figure>
          <div>
          <section aria-labelledby="look-title">
            <p className="text-[11px] tracking-[.18em] text-black/65 uppercase">The denim edit · {look.number} / 06</p>
            <h1 id="look-title" className="mt-2 font-serif text-6xl leading-none italic lg:text-8xl">Look {look.number}</h1>
            <p className="mt-3 font-serif text-3xl">{look.label} / {look.wash}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-black/70">{look.detail} Styled with MADE SAiNT Jeans in {look.wash} and 1101 runners in {look.runnerColor}.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={look.denimHref} className="inline-flex min-h-12 items-center gap-3 border border-[#1c1a17] px-5 text-xs font-medium tracking-widest uppercase hover:bg-[#eae6de]">
                View jeans <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <LigaRetroSave look={look} />
            </div>
          </section>

          <div className="mt-8 grid min-w-0 grid-cols-2 gap-3 md:gap-5">
            <article className="min-w-0">
              <Link href={jerseyHref} className="group block">
                <div className="relative aspect-[4/5]">
                  <Image src={look.image} alt={`Liga Roma jersey in ${look.label}`} fill priority sizes="(max-width: 767px) 46vw, 31vw" className="object-contain p-3 md:p-5" />
                </div>
                <h2 className="mt-2 flex items-center justify-between gap-1 font-serif text-xl group-hover:underline md:text-2xl">Liga Roma Jersey <ArrowUpRight size={17} className="shrink-0" aria-hidden="true" /></h2>
                <p className="mt-1 text-xs text-black/65">{look.label} · Design preview</p>
              </Link>
            </article>
            <article className="min-w-0">
              <Link href={look.denimHref} className="group block">
                <div className="relative aspect-[4/5]">
                  <Image src={look.denimImage} alt={`MADE SAiNT Jeans in ${look.wash}`} fill priority sizes="(max-width: 767px) 46vw, 31vw" className="object-contain p-3 md:p-5" />
                </div>
                <h2 className="mt-2 flex items-center justify-between gap-1 font-serif text-xl group-hover:underline md:text-2xl">MADE SAiNT Jeans <ArrowUpRight size={17} className="shrink-0" aria-hidden="true" /></h2>
                <p className="mt-1 text-xs text-black/65">{look.wash} · Design preview</p>
              </Link>
            </article>
            {runner && <article className="min-w-0">
              <Link href={`/shop/${runner.id}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#f8f7f5]"><Image src={runner.image} alt={runner.name} fill sizes="(max-width: 767px) 46vw, 26vw" className="object-contain" /></div>
                <h2 className="mt-2 font-serif text-xl group-hover:underline md:text-2xl">1101 Runner</h2>
                <p className="mt-1 text-xs text-black/65">{look.runnerColor}</p>
              </Link>
            </article>}
          </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-black/15 pt-4">
          <Link href={`${jerseyHref}#integration`} className="inline-flex min-h-11 items-center gap-2 text-sm hover:underline">Integration Wiki <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <Link href={next.href} className="inline-flex min-h-11 items-center gap-2 text-sm hover:underline">Next look · {next.number} <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
