import { INTEGRATED_LOOK_PATH, LOOK_JERSEY } from "@/lib/integrated-denim";
import { LIGA_RETRO_LOOKS } from "@/lib/liga-retro";
import { ligaRetroHref } from "@/lib/line-shop";
import { LigaRetroRack } from "./liga-retro-rack";

const garments = LIGA_RETRO_LOOKS.map((look) => ({
  number: look.number,
  label: look.label,
  detail: look.detail,
  front: look.image,
  back: `/liga-retro/rack/lr${look.number}-back.webp`,
  jerseyHref: ligaRetroHref(look),
  lookHref: look.color === LOOK_JERSEY.color ? INTEGRATED_LOOK_PATH : look.href,
}));

const featured = LIGA_RETRO_LOOKS.findIndex((look) => look.color === LOOK_JERSEY.color);

export function LigaRetroRail() {
  return <LigaRetroRack garments={garments} initialIndex={Math.max(0, featured)} />;
}
