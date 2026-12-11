import type { Metadata } from "next";
import path from "node:path";
import { notFound } from "next/navigation";
import sharp from "sharp";
import { Mast } from "@/components/house/mast";
import { ShopFooter } from "@/components/shop/chrome";
import { CapsuleDetail } from "@/components/wardrobe/capsule-detail";
import type { GalleryImage } from "@/components/shop/zoom-gallery";
import { collectionSetHref } from "@/lib/collection-sets";
import { TERRACE_SETS } from "@/lib/terrace-assortment";
import { CAPSULE_PRODUCTS, CAPSULES, capsuleBySlug } from "@/lib/capsules";
import { archiveChapterBySlug, type ArchiveView } from "@/lib/archive-chapters";
import { catalogueHref, framesForColor, houseProductById } from "@/lib/house-catalogue";
import { runnerHref } from "@/lib/business";

export function generateStaticParams() {
  return CAPSULES.map((capsule) => ({ slug: capsule.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const capsule = capsuleBySlug((await params).slug);
  return {
    title: capsule ? `${capsule.title} — Capsules` : "Capsule",
    description: capsule?.line ?? "A MADE SAiNT Private Wardrobe capsule.",
  };
}

/** Real proportions at build time, so every photograph is shown whole. */
async function aspectOf(view: { src: string; width?: number; height?: number }) {
  if (view.width && view.height) return `${view.width} / ${view.height}`;
  try {
    const meta = await sharp(path.join(process.cwd(), "public", view.src)).metadata();
    if (meta.width && meta.height) return `${meta.width} / ${meta.height}`;
  } catch {
    /* fall through to the gallery default */
  }
  return undefined;
}

export default async function CapsulePage({ params }: { params: Promise<{ slug: string }> }) {
  const capsule = capsuleBySlug((await params).slug);
  if (!capsule) notFound();

  // A capsule and its campaign photography are one look: the campaign images lead,
  // then the paired men/women plate, then further views.
  const chapter = archiveChapterBySlug(capsule.slug);
  const views: (ArchiveView | { src: string; alt: string; label: string; width: number; height: number })[] = [
    ...(chapter ? [chapter.primary] : []),
    { src: capsule.image, alt: capsule.alt, label: "For him and for her", width: capsule.width, height: capsule.height },
    ...(chapter?.alternates ?? []),
  ];
  const images: GalleryImage[] = await Promise.all(
    views.map(async (view) => ({ src: view.src, alt: view.alt, label: view.label, aspect: await aspectOf(view) })),
  );

  const products = (CAPSULE_PRODUCTS[capsule.slug] ?? []).flatMap(({ id, color, side }) => {
    const product = houseProductById(id);
    if (!product || !product.colors.includes(color)) return [];

    const images = framesForColor(product, color).filter((frame) => frame.label === "Front" || frame.label === "Back");
    return [{
      name: product.name,
      color,
      side,
      href: `${catalogueHref(id)}?${new URLSearchParams({ color })}`,
      images,
    }];
  });

  const footwear = chapter?.footwear
    ? chapter.footwear
    : chapter?.runnerId
      ? { label: "View the pictured runner", href: runnerHref(chapter.runnerId) }
      : null;

  const matchedSet = TERRACE_SETS.find((set) => set.capsule.slug === capsule.slug);
  const setLink = matchedSet ? {
    href: collectionSetHref(matchedSet.id, matchedSet.color),
    side: matchedSet.capsule.side,
    label: `View ${matchedSet.name.toLowerCase()}`,
  } : undefined;

  return (
    <div className="min-h-screen bg-[#f7f7f5] text-[#1c1a17]">
      <Mast />
      <CapsuleDetail capsule={capsule} images={images} pieceNotes={chapter?.pieceNotes ?? []} footwear={footwear} setLink={setLink} products={products} />
      <ShopFooter />
    </div>
  );
}
