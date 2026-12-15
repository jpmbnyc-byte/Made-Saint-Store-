import { GARMENT_VIEWS } from "@/lib/garment-views";

const styles = [
  { color: "Saint Red", label: "Navy Stripe", hex: "#7A1124", wash: "Light Blue", detail: "Cream and Saint Red stripes are sewn into a navy jersey body." },
  { color: "Pastel Sage", label: "Sage Jacquard", hex: "#B7C3A3", wash: "Olive", detail: "A tonal fleur-de-lis jacquard meets a brown pinstripe collar and cream shirting." },
  { color: "Bitter Yellow", label: "Oxblood Sash", hex: "#D4A21A", wash: "Plum", detail: "A sewn Bitter Yellow sash rises across the oxblood front." },
  { color: "Petrol Blue", label: "Petrol Stripe", hex: "#0F4C5C", wash: "Washed Black", detail: "Black and petrol panels alternate above black pinstripe shirting sleeves." },
  { color: "Oxblood", label: "Cream Cross", hex: "#6B0F1A", wash: "Oxblood", detail: "Oxblood panels form a cross against the cream jersey body." },
  { color: "Deep Forest Olive", label: "Forest Hoop", hex: "#262B1A", wash: "Rinse Indigo", detail: "A cream and oxblood chest hoop is sewn into the forest green body." },
] as const;

export const LIGA_RETRO_PATH = "/liga-retro";
export const LIGA_RETRO_LOOKS = styles.map((style, index) => {
  const number = String(index + 1).padStart(2, "0");
  const slug = `look-${number}`;
  return {
    ...style,
    number,
    slug,
    closetId: `liga-retro-${slug}`,
    image: `/liga-retro/lr${number}.webp`,
    denimImage: GARMENT_VIEWS["made-saint-jeans"][style.wash].src,
    href: `${LIGA_RETRO_PATH}/${slug}`,
    denimHref: `/collection/made-saint-jeans?${new URLSearchParams({ color: style.wash })}`,
  };
});

export type LigaRetroLook = (typeof LIGA_RETRO_LOOKS)[number];
