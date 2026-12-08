import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { catalogueHref, houseProductById } from "@/lib/house-catalogue";
import { lineByRef } from "@/lib/line";
import { customerStatus, JERSEY_COLORWAYS, jerseyHref } from "@/lib/line-shop";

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
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#1c1a17]/75">
        Angel-print jerseys with the dress shirt and tie built in. Available by enquiry.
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
