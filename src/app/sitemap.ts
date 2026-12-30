import type { MetadataRoute } from "next";
import { COLLECTION_SETS, collectionSet, collectionSetHref, toneSlug } from "@/lib/collection-sets";
import { PRODUCTION_ORIGIN } from "@/lib/site";
import { PRODUCTS, isArchived } from "@/lib/business";
import { CAPSULES } from "@/lib/capsules";
import { LIGA_RETRO_LOOKS, LIGA_RETRO_PATH } from "@/lib/liga-retro";
import { KILDARE_PATH } from "@/lib/kildare";
import { WARDROBE_LOOKS } from "@/lib/pieces";
import { HOUSE_PRODUCTS, catalogueHref, productImages } from "@/lib/house-catalogue";

export const dynamic = "force-static";

/**
 * Public pages only, from the same data the routes are generated from. Internal tools,
 * the selection bag, My Closet and order status are left out.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.SITE_URL || PRODUCTION_ORIGIN).replace(/\/$/, "");
  /** Pictures go in with their page, so image search can find them. */
  const entry = (path: string, priority: number, pictures: readonly (string | undefined)[] = []): MetadataRoute.Sitemap[number] => {
    const images = [...new Set(pictures.filter((src): src is string => Boolean(src)))].map((src) => base + src);
    return { url: `${base}${path}`, priority, ...(images.length ? { images } : {}) };
  };

  return [
    entry("/", 1, ["/house-products/kildare/portrait-pair.webp"]),
    entry("/collection", 0.9),
    entry("/virtual-tailor", 0.9),
    entry("/client-care", 0.5),
    entry("/privacy", 0.2),
    entry("/terms", 0.2),
    ...COLLECTION_SETS.flatMap(({ id }) =>
      (collectionSet(id)?.colors ?? []).map((color) => entry(collectionSetHref(id, color), 0.8, collectionSet(id, toneSlug(color))?.views.map(({ src }) => src)))),
    ...HOUSE_PRODUCTS.filter((p) => !p.href).map((p) => entry(catalogueHref(p.id), 0.8, productImages(p).map(({ src }) => src))),
    entry(KILDARE_PATH, 0.9, ["/stories/kildare/saint-bride-john-duncan-1913.webp", "/stories/kildare/harvest-lorenzo-lotto-1524.webp", "/house-products/kildare/raw-indigo-him.webp", "/house-products/kildare/raw-indigo-her.webp"]),
    entry("/wardrobe", 0.9),
    entry("/brand", 0.7),
    entry("/wardrobe/capsules", 0.6),
    ...CAPSULES.map((c) => entry(`/wardrobe/capsules/${c.slug}`, 0.5, [c.image])),
    entry("/campaign", 0.7),
    entry(LIGA_RETRO_PATH, 0.7),
    ...LIGA_RETRO_LOOKS.map((look) => entry(look.href, 0.6, [look.image, look.denimImage])),
    ...["r010", "r042", "r068"].map((ref) => entry(`/line/${ref}`, 0.5)),
    entry("/pieces", 0.7),
    entry("/look/edit", 0.9),
    entry("/look/fit", 0.5),
    ...WARDROBE_LOOKS.map((l) => entry(`/pieces/looks/${l.slug}`, 0.5, [l.image, l.studioHero])),
    entry("/shop", 0.9),
    ...PRODUCTS.filter((p) => p.launch && !isArchived(p)).map((p) => entry(`/shop/${p.id}`, 0.6, [p.image])),
  ];
}
