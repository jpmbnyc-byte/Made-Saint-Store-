"use client";

import { useMemo } from "react";
import type { CatalogView } from "@/lib/catalog";
import { footwearViews } from "@/lib/footwear-cutouts";
import { ZoomGallery } from "@/components/shop/zoom-gallery";

/** Runner imagery: the editorial pair first, then studio views, as a vertical scroll with tap-to-zoom. */
export function ProductGallery({
  views,
  editorialHero,
  productName,
  alignedProfile,
}: {
  views: CatalogView[];
  editorialHero?: string | null;
  productName: string;
  alignedProfile?: string;
}) {
  const images = useMemo(() => {
    const preferred = ["hero", "product", "threequarter", "reverse", "detail", "study"];
    const ordered = [...views].sort((a, b) => {
      const ai = preferred.indexOf(a.id);
      const bi = preferred.indexOf(b.id);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });
    return footwearViews([
      ...(alignedProfile ? [{ src: alignedProfile, alt: `${productName}, outer profile`, label: "Outer profile", aspect: "5 / 3" }] : []),
      ...(editorialHero ? [{ src: editorialHero, alt: `${productName}, the pair`, label: "The pair" }] : []),
      ...ordered.filter(view => view.src !== alignedProfile).map((view) => ({ src: view.src, alt: view.alt, label: view.label })),
    ], alignedProfile);
  }, [views, editorialHero, productName, alignedProfile]);

  return <ZoomGallery images={images} productName={productName} aspect="0.765" fit={alignedProfile ? "contain" : "cover"} background="transparent" footwearMobile thumbnailRail />;
}
