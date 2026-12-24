import { GARMENT_VIEWS } from "@/lib/garment-views";

const styles = [
  { color: "Saint Red", label: "Navy Stripe", hex: "#7A1124", wash: "Light Blue", detail: "Cream and Saint Red stripes are sewn into a navy jersey body.", material: "Breathable navy viscose jersey with sewn cream and Saint Red stripes. Collar and long sleeves in cream pinstripe 50s cotton poplin." },
  { color: "Pastel Sage", label: "Sage Fleur", hex: "#B7C3A3", wash: "Olive", detail: "A fleur-de-lis, screen-printed tone on tone, meets a brown pinstripe collar and cream shirting.", material: "Breathable sage viscose jersey with a screen-printed tonal fleur-de-lis. Collar in brown pinstripe and long sleeves in cream pinstripe, both 50s cotton poplin." },
  { color: "Bitter Yellow", label: "Oxblood Sash", hex: "#D4A21A", wash: "Plum", detail: "A sewn Bitter Yellow sash rises across the oxblood front.", material: "Breathable oxblood viscose jersey with a sewn Bitter Yellow sash. Collar and long sleeves in cream pinstripe 50s cotton poplin." },
  { color: "Petrol Blue", label: "Petrol Stripe", hex: "#0F4C5C", wash: "Washed Black", detail: "Black and petrol panels alternate above black pinstripe shirting sleeves.", material: "Breathable viscose jersey in sewn black and petrol panels. Collar and long sleeves in black pinstripe 50s cotton poplin." },
  { color: "Oxblood", label: "Cream Cross", hex: "#6B0F1A", wash: "Oxblood", detail: "Oxblood panels form a cross against the cream jersey body.", material: "Breathable cream viscose jersey with a sewn oxblood cross. Collar and long sleeves in cream pinstripe 50s cotton poplin." },
  { color: "Deep Forest Olive", label: "Forest Hoop", hex: "#262B1A", wash: "Rinse Indigo", detail: "A cream and oxblood chest hoop is sewn into the forest green body.", material: "Breathable forest green viscose jersey with a sewn cream and oxblood chest hoop. Collar and long sleeves in cream pinstripe 50s cotton poplin." },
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
