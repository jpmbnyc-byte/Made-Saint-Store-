import type { MetadataRoute } from "next";
import { PRODUCTION_ORIGIN } from "@/lib/site";
import { PRODUCTS, isArchived } from "@/lib/business";
import { CAPSULES } from "@/lib/capsules";
import { ARCHIVE_CHAPTERS } from "@/lib/archive-chapters";
import { COLLECTION_LOOKS } from "@/lib/line-shop";
import { LINE } from "@/lib/line";
import { WARDROBE_LOOKS, WARDROBE_PIECES } from "@/lib/pieces";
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
    ...HOUSE_PRODUCTS.filter((p) => !p.href).map((p) => entry(catalogueHref(p.id), 0.8)),
    entry("/wardrobe", 0.9),
    entry("/brand", 0.7),
    entry("/wardrobe/capsules", 0.6),
    ...CAPSULES.map((c) => entry(`/wardrobe/capsules/${c.slug}`, 0.5)),
    entry("/wardrobe/archive", 0.5),
    ...ARCHIVE_CHAPTERS.map((c) => entry(`/wardrobe/archive/${c.slug}`, 0.4)),
    entry("/line", 0.5),
    entry("/line/lookbook", 0.5),
    entry("/line/campaign", 0.4),
    ...COLLECTION_LOOKS.map((l) => entry(`/line/looks/${l.slug}`, 0.4)),
    ...LINE.map((item) => entry(`/line/${item.ref.toLowerCase()}`, 0.3)),
    entry("/pieces", 0.4),
    ...WARDROBE_PIECES.map((p) => entry(`/pieces/${p.slug}`, 0.3)),
    ...WARDROBE_LOOKS.map((l) => entry(`/pieces/looks/${l.slug}`, 0.3)),
    entry("/shop", 0.3),
    ...PRODUCTS.filter((p) => p.launch).map((p) => entry(`/shop/${p.id}`, isArchived(p) ? 0.2 : 0.6)),
  ];
}
