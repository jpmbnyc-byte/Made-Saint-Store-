import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { catalogueHref, houseProductById } from "@/lib/house-catalogue";
import { lineByRef } from "@/lib/line";
import { customerStatus, JERSEY_COLORWAYS, jerseyHref, LIGA_RETRO_COLORWAYS, ligaRetroHref } from "@/lib/line-shop";

const DENIM_LOOKS = [
  { jersey: "Oxblood", wash: "Oxblood" },
  { jersey: "Black and red", wash: "Washed Black" },
];

export function PrintedJerseys() {
  const jersey = lineByRef("R010");
  const price = jersey ? customerStatus(jersey).price : null;
  const jeans = houseProductById("made-saint-jeans");

  return (
    <>
      <p className="mt-2 text-[10px] tracking-[.2em] text-[#1c1a17]/50 uppercase">Gen 1 · Integrated Dress Shirt Jersey</p>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#1c1a17]/75">
        Angel-print jerseys with the dress shirt and tie built in. The registered R010 colourways are available by enquiry.
      </p>
      <ul className="mt-5 grid gap-x-5 gap-y-7 sm:grid-cols-3">
        {JERSEY_COLORWAYS.map((colorway) => (
          <li key={colorway.color}>
            <Link href={jerseyHref(colorway)} className="group block focus-visible:outline-2 focus-visible:outline-[#B03236] focus-visible:outline-offset-4">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e3d8]">
                <Image
                  src={colorway.image}
                  alt={`Integrated Dress Shirt Jersey in ${colorway.label.toLowerCase()}`}
                  fill
                  sizes="(min-width: 1440px) 440px, (min-width: 640px) 33vw, 100vw"
                  className="object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 border-b border-[#1c1a17]/15 pb-3">
                <div>
                  <h3 className="font-serif text-2xl">{colorway.label}</h3>
                  <p className="mt-0.5 text-xs text-[#1c1a17]/70">{price ? `${price} · Enquire` : "Enquire"}</p>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-[#B03236]" aria-hidden="true" />
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-16 border-t border-[#1c1a17]/15 pt-10" aria-labelledby="liga-retro-heading">
        <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_.75fr]">
          <div className="relative overflow-hidden bg-[#eee9df]">
            <Image
              src="/collection/liga-retro-rail.svg"
              alt="Six illustrated Liga Retro integrated jersey colour directions on a hanging rail"
              width={1200}
              height={500}
              unoptimized
              className="h-auto w-full object-contain"
            />
          </div>
          <div>
            <p className="text-[10px] tracking-[.2em] text-[#1c1a17]/55 uppercase">Gen 2 · Design preview</p>
            <h2 id="liga-retro-heading" className="mt-3 font-serif text-4xl italic">Liga Retro</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#1c1a17]/70">
              A vintage Italian-inspired integrated jersey study. Six colour directions are available to explore; material, construction, sample photography and final pricing are not yet approved.
            </p>
            <ul className="mt-6 grid grid-cols-3 gap-3">
              {LIGA_RETRO_COLORWAYS.map((way) => (
                <li key={way.color}>
                  <Link href={ligaRetroHref(way)} className="group flex items-center gap-2 text-xs focus-visible:outline-2 focus-visible:outline-[#B03236]">
                    <span className="size-5 shrink-0 rounded-full border border-black/15 transition-transform group-hover:scale-110" style={{ backgroundColor: way.hex }} />
                    <span className="leading-tight">{way.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-[#1c1a17]/55">
              Deep Forest Olive is a provisional visual match for the sixth garment; confirm the final shade against a production fabric swatch.
            </p>
            <Link href="/line/r068" className="mt-7 inline-flex min-h-11 items-center border border-[#1c1a17] px-5 text-[11px] tracking-[.14em] uppercase transition-colors hover:bg-[#1c1a17] hover:text-white">
              View design preview <ArrowUpRight className="ml-2 size-4" aria-hidden="true" />
            </Link>
            <p className="mt-3 text-xs text-[#1c1a17]/55">No checkout or payment is available for this preview.</p>
          </div>
        </div>
      </section>

      {jeans && (
        <div className="mt-8 border-t border-[#1c1a17]/10 pt-5">
          <h3 className="font-serif text-2xl">Worn with denim</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {DENIM_LOOKS.map(({ jersey, wash }) => {
              const look = jeans.looks?.find((item) => item.color === wash);
              if (!look) return null;

              return (
                <li key={wash}>
                  <Link
                    href={`${catalogueHref(jeans.id)}?color=${encodeURIComponent(wash)}`}
                    className="flex items-center gap-3 border border-[#1c1a17]/15 p-2 hover:border-[#B03236] focus-visible:outline-2 focus-visible:outline-[#B03236]"
                  >
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[#e9e3d8]">
                      <Image src={look.src} alt={look.alt} fill sizes="64px" className="object-cover object-top" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-serif text-xl">{jersey} printed jersey</h4>
                      <p className="text-xs text-[#1c1a17]/70">View denim styling</p>
                    </div>
                    <ArrowUpRight className="mr-1 size-4 shrink-0 text-[#B03236]" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}
