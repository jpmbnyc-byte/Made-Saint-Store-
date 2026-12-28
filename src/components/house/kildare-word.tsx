import { Pirata_One } from "next/font/google";

const blackletter = Pirata_One({ weight: "400", subsets: ["latin"], display: "swap" });

/**
 * The Kildare title: a blackletter K running into the house serif, as the MADE SAiNT wordmark
 * runs from slab into blackletter. Read aloud as one word.
 */
export function KildareWord({ before = "", after = "", accent = "#B03236" }: { before?: string; after?: string; accent?: string }) {
  return (
    <>
      <span className="sr-only">{`${before}Kildare${after}`}</span>
      <span aria-hidden="true">
        {before}
        <span className="whitespace-nowrap"><span className={`${blackletter.className} mr-[.035em] tracking-normal`} style={{ color: accent }}>K</span>ildare</span>
        {after}
      </span>
    </>
  );
}
