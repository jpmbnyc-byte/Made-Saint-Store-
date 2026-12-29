import Image from "next/image";
import Link from "next/link";
import { collectionSetHref } from "@/lib/collection-sets";
import { KILDARE_PATH } from "@/lib/kildare";

const LIVES = [
  {
    name: "Saint Brigid gave.",
    line: "In the stories she gives away whatever is in the house. The Kildare Suit carries her oak on the sleeve.",
    src: "/stories/kildare/harvest-lorenzo-lotto-1524.webp", alt: "Fresco of Saint Brigid raising her hand to the sky while men and women cut the wheat",
    credit: "Lorenzo Lotto, 1524",
    story: { href: KILDARE_PATH, label: "Read her story" }, shop: { href: collectionSetHref("kildare", "Raw Indigo"), label: "The Kildare Suit" },
  },
  {
    name: "Saint John went ahead.",
    line: "He lived in the desert, dressed in camel hair, and pointed past himself to someone greater. The Forerunner is camel, for him.",
    src: "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-back.webp", alt: "The back of the camel Forerunner jacket, with Saint John the Forerunner named in ivory script",
    credit: "The Forerunner Jacket",
    story: { href: "/campaign", label: "Read his chapter" }, shop: { href: collectionSetHref("forerunner", "Camel"), label: "The Forerunner Set" },
  },
] as const;

const link = "inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#e7b9a0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/** What the house believes, told through two people and the clothes named for them. */
export function LivedSaints() {
  return (
    <section aria-labelledby="lived-saints" className="bg-[#1c1a17] text-[#f5f0e8]">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-9 lg:py-24">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:items-end lg:gap-16">
          <h2 id="lived-saints" className="ms-display max-w-[14ch]" style={{ color: "#f5f0e8" }}>The saints wore working clothes.</h2>
          <p className="max-w-[54ch] text-[17px] leading-relaxed text-[#f5f0e8]/85">They had animals to feed and people to look after. They loved God with the whole of an ordinary day, and there is no higher honour than that. We name our clothes for them, and make them for the day you have been given.</p>
        </div>
        <ul className="mt-10 grid gap-10 md:grid-cols-2 md:gap-6 lg:mt-14">
          {LIVES.map(({ name, line, src, alt, credit, story, shop }) => (
            <li key={name}>
              <Link href={story.href} className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" aria-label={`${name} ${story.label}`}>
                <span className="relative block aspect-[4/3] overflow-hidden bg-[#2a2622]"><Image src={src} alt={alt} fill sizes="(min-width: 768px) 48vw, 100vw" className="object-cover object-[50%_4%]" /></span>
              </Link>
              <p className="mt-2 text-[13px] text-[#f5f0e8]/65">{credit}</p>
              <h3 className="ms-title mt-3" style={{ color: "#f5f0e8" }}>{name}</h3>
              <p className="mt-2 max-w-[48ch] text-[16px] leading-relaxed text-[#f5f0e8]/85">{line}</p>
              <div className="mt-1 flex flex-wrap gap-x-6 text-[15px]"><Link href={story.href} className={link}>{story.label}</Link><Link href={shop.href} className={link}>{shop.label}</Link></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
