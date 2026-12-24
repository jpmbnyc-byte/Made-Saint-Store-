import type { MetadataRoute } from "next";
import { COLLECTION_SETS, collectionSet, collectionSetHref } from "@/lib/collection-sets";
import { PRODUCTION_ORIGIN } from "@/lib/site";
import { PRODUCTS, isArchived } from "@/lib/business";
import { CAPSULES } from "@/lib/capsules";
import { COLLECTION_LOOKS } from "@/lib/line-shop";
import { LIGA_RETRO_LOOKS, LIGA_RETRO_PATH } from "@/lib/liga-retro";
import { BEGIN_AGAIN_PATH, CITY_JERSEY_REF } from "@/lib/cities";
import { LINE } from "@/lib/line";
import { WARDROBE_LOOKS } from "@/lib/pieces";
import { HOUSE_PRODUCTS, catalogueHref } from "@/lib/house-catalogue";

export const dynamic = "force-static";

/**
 * Public pages only, from the same data the routes are generated from. Internal tools,
 * the selection bag, My Closet and order status are left out.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.SITE_URL || PRODUCTION_ORIGIN).replace(/\/$/, "");
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({ url: `${base}${path}`, priority });

  return [
    entry("/", 1),
    entry("/collection", 0.9),
    ...COLLECTION_SETS.flatMap(({ id }) =>
      (collectionSet(id)?.colors ?? []).map((color) => entry(collectionSetHref(id, color), 0.8))),
    ...HOUSE_PRODUCTS.filter((p) => !p.href).map((p) => entry(catalogueHref(p.id), 0.8)),
    entry("/wardrobe", 0.9),
    entry("/brand", 0.7),
    entry("/wardrobe/capsules", 0.6),
    ...CAPSULES.map((c) => entry(`/wardrobe/capsules/${c.slug}`, 0.5)),
    entry("/campaign", 0.7),
    entry(BEGIN_AGAIN_PATH, 0.9),
    entry(LIGA_RETRO_PATH, 0.7),
    ...LIGA_RETRO_LOOKS.map((look) => entry(look.href, 0.6)),
    ...COLLECTION_LOOKS.map((l) => entry(`/line/looks/${l.slug}`, 0.4)),
    ...LINE.filter((item) => item.status !== "held" && item.ref !== CITY_JERSEY_REF).map((item) => entry(`/line/${item.ref.toLowerCase()}`, 0.3)),
    entry("/pieces", 0.7),
    entry("/look", 0.7),
    ...WARDROBE_LOOKS.map((l) => entry(`/pieces/looks/${l.slug}`, 0.5)),
    entry("/shop", 0.3),
    ...PRODUCTS.filter((p) => p.launch && !isArchived(p)).map((p) => entry(`/shop/${p.id}`, 0.6)),
  ];
}
