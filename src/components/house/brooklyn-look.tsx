import Link from "next/link";
import Image from "next/image";

const pieces = [
  ["Essential Shirt · Washed Black", "$145", "/collection/essential-shirt?color=Washed%20Black"],
  ["Ivory crew knit", "$350 est.", "/pieces/looks/ivory-forest"],
  ["Column Trouser · Black", "$390", "/collection/column-trouser?color=Black"],
  ["1101 Runner · Navy", "$550", "/shop/ms-runner-1101-navy"],
] as const;
const cap = "/collection/brooklyn-heritage-cap?color=Saint%20Red";

export function BrooklynLook({ expanded = false }: { expanded?: boolean }) {
  return (
    <section id="brooklyn" aria-labelledby="brooklyn-title" className="mx-auto my-8 grid max-w-[1550px] scroll-mt-28 items-center bg-[#ebe3d6] text-[#1c1a17] lg:grid-cols-[1.8fr_1fr]">
      <Link href={cap} className="block" aria-label="See the Brooklyn Heritage Cap in Saint Red">
        <Image src="/brooklyn/editorial.webp" width={1536} height={1024} unoptimized className="block h-auto w-full" alt="Full look and close-up of the Saint Red Brooklyn cap with an ivory knit, charcoal tee, black trousers and wave runners" />
      </Link>
      <div className="px-6 py-8 sm:px-10 lg:px-7 xl:px-12">
        <p className="text-[11px] uppercase tracking-[.19em] text-[#852331]">Fall / Winter 2026–27</p>
        <h2 id="brooklyn-title" className="mt-3 font-serif text-4xl leading-none tracking-tight xl:text-5xl">Brooklyn in Saint Red</h2>
        <p className="mt-4 max-w-prose text-sm leading-relaxed">A bridge crest and a line of champagne script on fine-wale corduroy. Worn here with a charcoal tee and an ivory knit over the shoulders.</p>
        <Link href={cap} className="mt-5 flex min-h-12 items-center justify-between gap-3 bg-[#742031] px-4 py-3 text-sm text-white hover:bg-[#521722]">
          <span>Brooklyn Heritage Cap</span><span>$195 <span aria-hidden="true">→</span></span>
        </Link>
        <h3 className="mt-6 mb-2 text-[11px] uppercase tracking-[.16em]">Style it with</h3>
        <ul>{pieces.map(([name, price, href]) => (
          <li key={href} className="border-t border-black/20">
            <Link href={href} className="flex min-h-11 items-center justify-between gap-3 text-sm hover:underline underline-offset-4">
              <span>{name}</span><span>{price}</span>
            </Link>
          </li>
        ))}</ul>
        <Link className="mt-4 inline-flex min-h-11 items-center text-sm underline underline-offset-4" href={expanded ? "/collection#accessories" : "/pieces#brooklyn"}>{expanded ? "Explore accessories" : "View in The Looks"} →</Link>
      </div>
    </section>
  );
}
