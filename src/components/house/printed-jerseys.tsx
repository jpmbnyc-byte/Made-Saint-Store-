import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JerseyRail } from "@/components/house/jersey-rail";
import { BEGIN_AGAIN_PATH } from "@/lib/cities";
import { INTEGRATED_JERSEYS } from "@/lib/integrated-jerseys";
import { LIGA_RETRO_PATH } from "@/lib/liga-retro";

const WORN = [
  { src: "/collection/sand-jersey.webp", alt: "Sand jersey over a pale blue shirt and brown tie, with charcoal pleated trousers", caption: "Sand, with charcoal trousers", href: "/line/looks/sand-jersey" },
  { src: "/jerseys/worn-blue.webp", alt: "Blue jersey over a white shirt and navy tie, with light wash jeans", caption: "Blue, with light wash jeans", href: "/line/looks/blue-jersey-denim" },
];

/** Both generations of the integrated jersey, tied together by the Saint Michael above the left cuff. */
export function PrintedJerseys() {
  return (
    <>
      <p className="mt-3 max-w-lg leading-relaxed text-[#1c1a17]/80">
        A football jersey and a dress shirt, made as one garment. Gen 1 wore the angel everywhere. Gen 2 keeps him at the wrist.
      </p>

      <JerseyRail jerseys={INTEGRATED_JERSEYS} />

      <section className="border-t border-[#1c1a17]/15 pt-10 md:pt-14" aria-labelledby="angel-wrist-heading">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
          <h4 id="angel-wrist-heading" className="font-serif text-4xl leading-none italic md:text-5xl">The Angel at the Wrist</h4>
          <p className="max-w-sm leading-relaxed text-[#1c1a17]/80">Nine jerseys, one emblem. Saint Michael, above the left cuff, where he has always been.</p>
        </div>
        <ul className="mt-7 grid grid-cols-3 gap-1.5 lg:grid-cols-9 lg:gap-2">
          {INTEGRATED_JERSEYS.map((jersey) => (
            <li key={jersey.id} className="bg-[#e9e3d8]">
              <Image src={jersey.cuff} alt={`Saint Michael above the left cuff, ${jersey.name}`} width={480} height={600} sizes="(min-width: 1024px) 150px, 32vw" className="h-auto w-full" />
            </li>
          ))}
        </ul>
        <Link href={LIGA_RETRO_PATH} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4">
          Read the story on Liga Retro <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>

      <section className="mt-12 md:mt-16" aria-labelledby="gen-1-worn-heading">
        <h4 id="gen-1-worn-heading" className="font-serif text-4xl leading-none italic">Gen 1, worn</h4>
        <ul className="mt-6 grid grid-cols-2 gap-1.5 md:gap-4">
          {WORN.map((look) => (
            <li key={look.href}>
              <Link href={look.href} className="group block">
                <span className="relative block aspect-[4/5] overflow-hidden">
                  <Image src={look.src} alt={look.alt} fill sizes="50vw" className="object-cover object-top" />
                </span>
                <span className="mt-2 block text-sm group-hover:underline">{look.caption}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href={BEGIN_AGAIN_PATH} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4">
          Next, the seven city jerseys <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
