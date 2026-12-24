"use client";

import { useMemo } from "react";
import type { CatalogView } from "@/lib/catalog";
import { ZoomGallery } from "@/components/shop/zoom-gallery";

/** Runner imagery: the editorial pair first, then studio views, as a vertical scroll with tap-to-zoom. */
export function ProductGallery({
  views,
  editorialHero,
  productName,
}: {
  views: CatalogView[];
  editorialHero?: string | null;
  productName: string;
}) {
  const images = useMemo(() => {
    const preferred = ["hero", "product", "threequarter", "reverse", "detail", "study"];
    const ordered = [...views].sort((a, b) => {
      const ai = preferred.indexOf(a.id);
      const bi = preferred.indexOf(b.id);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });
    return [
      ...(editorialHero ? [{ src: editorialHero, alt: `${productName}, the pair`, label: "The pair" }] : []),
      ...ordered.map((view) => ({ src: view.src, alt: view.alt, label: view.label })),
    ];
  }, [views, editorialHero, productName]);

  return <ZoomGallery id="gallery" images={images} productName={productName} aspect="0.765" fit="cover" background="#ece3d5" footwearMobile />;
}
