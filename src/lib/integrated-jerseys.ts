import { LIGA_RETRO_LOOKS } from "@/lib/liga-retro";
import { lineByRef } from "@/lib/line";
import { customerStatus, JERSEY_COLORWAYS, jerseyHref, ligaRetroHref } from "@/lib/line-shop";
import { INTEGRATED_LOOK_PATH, LOOK_JERSEY } from "@/lib/integrated-denim";

export type IntegratedJersey = {
  id: string;
  gen: 1 | 2;
  ref: "R010" | "R068";
  color: string;
  /** Short name on the rail. */
  short: string;
  name: string;
  /** "Look 03" for Liga Retro, empty for Gen 1. */
  look: string;
  text: string;
  body: string;
  shirt: string;
  price: string;
  image: string;
  /** Optional large front view; the rail retains its aligned hanger thumbnail. */
  front?: { src: string; width: number; height: number };
  back?: string;
  cuff: string;
  href: string;
  lookHref?: string;
  enquireHref: string;
};

const GEN_1: Record<string, { id: string; short: string; text: string }> = {
  Sand: { id: "sand", short: "Sand", text: "Saint Michael across the whole cloth, among crowns and script, over a pale blue shirt." },
  Blue: { id: "blue", short: "Blue", text: "White angels on blue, over a white shirt, with a navy tie and navy bands at neck and sleeve." },
  Sage: { id: "sage", short: "Sage", text: "Burgundy angels on sage, over a pink striped shirt." },
};

const enquire = (ref: string, color: string, image: string, look?: string) =>
  `/wardrobe?${new URLSearchParams({ ref, color, ...(look ? { look } : {}), image })}#introduction`;

const price = (ref: string) => {
  const product = lineByRef(ref);
  return (product && customerStatus(product).price) ?? "On enquiry";
};

/** Both generations in rail order. Every image shares one 1088 × 1450 frame and one hanger position. */
export const INTEGRATED_JERSEYS: IntegratedJersey[] = [
  ...JERSEY_COLORWAYS.map((way): IntegratedJersey => {
    const { id, short, text } = GEN_1[way.color];
    return {
      id, gen: 1, ref: "R010", color: way.color, short, name: way.label, look: "", text,
      body: "Printed polyester jersey",
      shirt: "Dress shirt and tie built in, with an embroidered shirt sleeve",
      price: price("R010"),
      image: `/jerseys/${id}.webp`,
      ...(id === "sage" ? { front: { src: way.image, width: 1024, height: 1536 } } : {}),
      cuff: `/jerseys/cuffs/${id}.webp`,
      href: jerseyHref(way),
      enquireHref: enquire("R010", way.color, way.image, way.look),
    };
  }),
  ...LIGA_RETRO_LOOKS.map((way): IntegratedJersey => {
    // Each material line reads "<body>. <shirt>."
    const [body, shirt] = way.material.replace(/\.$/, "").split(". ");
    return {
      id: `lr${way.number}`, gen: 2, ref: "R068", color: way.color, short: way.label, name: way.label, look: `Look ${way.number}`,
      text: way.detail, body, shirt,
      price: price("R068"),
      image: way.image,
      back: `/liga-retro/rack/lr${way.number}-back.webp`,
      cuff: `/jerseys/cuffs/lr${way.number}.webp`,
      href: ligaRetroHref(way),
      lookHref: way.color === LOOK_JERSEY.color ? INTEGRATED_LOOK_PATH : way.href,
      enquireHref: enquire("R068", way.color, way.image),
    };
  }),
];
