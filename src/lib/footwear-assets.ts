import { runner1212Colors } from "@/lib/launch-assortment";
import type { GalleryModel } from "@/lib/footwear-gallery";
export const assets: Record<GalleryModel["id"], Record<string, string>> = {
  "1212": Object.fromEntries(runner1212Colors.map(color => [color, `1212-${color.toLowerCase()}`])),
  "1101": { Taupe: "1101-taupe", "Brown Mesh": "1101-brown-mesh", Teal: "1101-teal", Navy: "1101-navy", Blush: "1101-blush", Onyx: "1101-onyx" },
  genesis: { "Butter Yellow": "genesis-butter-yellow", "Vintage Black": "genesis-vintage-black", Oxblood: "genesis-oxblood", "Midnight Navy": "genesis-midnight-navy", "Onyx / Ivory": "genesis-onyx-ivory" },
  "saint-fold": { "Santorini Navy": "saint-fold-navy", Espresso: "saint-fold-espresso" },
};

export function alignedFootwearImage(id: string, color: string) {
  const model: GalleryModel["id"] | undefined = id === "sculpted-runner-black-bone" ? "1212" : id === "1101-runner" ? "1101" : id === "saint-fold-sneaker" ? "saint-fold" : id === "0101-genesis-leather" || id === "0101-genesis-textile" ? "genesis" : undefined;
  const asset = model && assets[model][color];
  return asset ? `/footwear/lineup/${asset}.webp` : undefined;
}
