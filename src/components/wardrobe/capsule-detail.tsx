"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { enquireCapsuleHref, type Capsule, type CapsuleSide, capsuleOutfit } from "@/lib/capsules";
import { ZoomGallery, type GalleryImage } from "@/components/shop/zoom-gallery";
import { useCloset } from "@/components/line/store";
import { saveLook } from "@/lib/closet";
import { copy } from "@/lib/copy";

/**
 * One page per look: campaign photography and the paired men/women plate in a vertical,
 * tap-to-zoom gallery, with the outfit, pieces, palette and request beside it.
 */
export function CapsuleDetail({
  capsule,
  images,
  pieceNotes,
  footwear,
  setLink,
  products,
}: {
  capsule: Capsule;
  images: GalleryImage[];
  pieceNotes: string[];
  footwear: { label: string; href: string } | null;
  setLink?: { href: string; side: CapsuleSide; label: string };
  products: readonly {
    name: string;
    color: string;
    side?: CapsuleSide;
    href: string;
    images: readonly { src: string; label: string }[];
  }[];
}) {
  const [side, setSide] = useState<CapsuleSide>("men");
  const closet = useCloset();
  const lookId = `capsule-${capsule.slug}`;
  const saved = closet.data.groups.some((group) => group.lookId === lookId);
  const wardrobe = copy.wardrobe;
  const label = "text-[11px] tracking-[0.14em] text-[#1c1a17]/45 uppercase";

  return (
    <article className="bg-[#f5f0e8] text-[#1c1a17]">
      <div className="mx-auto max-w-[1440px] px-5 pt-8 pb-20 md:px-10 md:pt-12 md:pb-28">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs">
          <Link href="/wardrobe" className="underline underline-offset-4">
            Private Wardrobe
          </Link>{" "}
          /{" "}
          <Link href="/wardrobe/capsules" className="underline underline-offset-4">
            Capsules
          </Link>{" "}
          / {capsule.title}
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <ZoomGallery images={images} productName={capsule.title} aspect="3 / 2" fit="contain" background="#efefed" />

          <section className="lg:sticky lg:top-24 lg:self-start">
            <p className="ms-kicker">Capsule {capsule.number}</p>
            <h1 className="ms-title mt-3 text-[clamp(2.25rem,4.5vw,3.5rem)]">{capsule.title}</h1>
            <p className="mt-4 text-[15px] leading-relaxed text-[#1c1a17]/70">{capsule.line}</p>

            <div role="tablist" aria-label="Outfit" className="mt-8 flex gap-8 border-b border-[#1c1a17]/10">
              {(
                [
                  { id: "men", label: wardrobe.capsuleMenLabel },
                  { id: "women", label: wardrobe.capsuleWomenLabel },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={side === item.id}
                  onClick={() => setSide(item.id)}
                  className={`h-11 text-[11px] tracking-[0.16em] uppercase ${
                    side === item.id ? "border-b border-[#1c1a17] text-[#1c1a17]" : "text-[#1c1a17]/45"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="mt-5 font-serif text-[1.3rem] leading-snug tracking-[-0.01em]">{capsuleOutfit(capsule, side)}</p>

            {setLink?.side === side && (
              <Link href={setLink.href} className="mt-2 inline-flex min-h-11 items-center text-sm underline underline-offset-4">
                {setLink.label}
              </Link>
            )}

            {products.length > 0 && (
              <section className="mt-8" aria-label="Collection pieces">
                <h2 className={label}>Collection pieces</h2>
                <ul className="mt-3 divide-y divide-[#1c1a17]/10 border-y border-[#1c1a17]/10">
                  {products.filter((product) => !product.side || product.side === side).map((product) => (
                    <li key={product.href} className="py-4">
                      <Link href={product.href} className="flex flex-wrap items-center gap-4">
                        <span className="flex gap-2">
                          {product.images.map((image) => (
                            <Image
                              key={image.src}
                              src={image.src}
                              alt={`${product.name} in ${product.color}, ${image.label.toLowerCase()} view`}
                              width={72}
                              height={90}
                              className="h-[90px] w-[72px] bg-[#f7f7f5] object-contain"
                            />
                          ))}
                        </span>
                        <span>
                          <span className="block text-sm underline underline-offset-4">{product.name}</span>
                          <span className="mt-1 block text-xs text-[#1c1a17]/65">{product.color}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {pieceNotes.length > 0 ? (
              <>
                <p className={`mt-8 ${label}`}>In the campaign</p>
                <ul className="mt-3 divide-y divide-[#1c1a17]/10 border-y border-[#1c1a17]/10">
                  {pieceNotes.map((note) => (
                    <li key={note} className="py-2.5 text-[14px] text-[#1c1a17]/75">
                      {note}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <Link
              href={enquireCapsuleHref(capsule.slug, side)}
              className="mt-8 flex min-h-14 items-center justify-center bg-[#1c1a17] px-4 text-center text-xs tracking-[.15em] text-[#f7f7f5] uppercase transition-opacity hover:opacity-90"
            >
              Request this capsule
            </Link>
            <p className="mt-3 text-center text-xs text-[#1c1a17]/55">
              Made to order. Fit, materials, price and delivery are confirmed in your proposal.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[14px]">
              <button type="button" aria-pressed={saved} onClick={() => {
                if (!saved) closet.commit(saveLook(closet.data, { slug: lookId, title: capsule.title, pieces: [] }, new Date().toISOString()));
              }} className="min-h-11 underline underline-offset-4">
                {saved ? "Saved to My Closet" : "Save look to My Closet"}
              </button>
              {saved && !closet.warning && (
                <Link href="/closet#saved-looks" className="inline-flex min-h-11 items-center underline underline-offset-4">View My Closet</Link>
              )}
              {closet.warning && <p role="status" className="w-full text-sm">{closet.warning}</p>}
              {footwear ? (
                <Link href={footwear.href} className="border-b border-[#1c1a17]/35 pb-0.5">
                  {footwear.label}
                </Link>
              ) : null}
            </div>

            <div className="mt-10 border-t border-[#1c1a17]/10 pt-8">
              <p className={label}>Palette</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {capsule.palette.map((swatch) => (
                  <li key={swatch.name} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-7 w-7 shrink-0 border border-[#1c1a17]/15" style={{ backgroundColor: swatch.hex }} />
                    <span className="text-[13px]">{swatch.name}</span>
                  </li>
                ))}
              </ul>
              <p className={`mt-7 ${label}`}>Texture</p>
              <p className="mt-2 text-[14px] leading-relaxed text-[#1c1a17]/70">{capsule.texture}</p>
              <p className={`mt-7 ${label}`}>Colour</p>
              <p className="mt-2 text-[14px] leading-relaxed text-[#1c1a17]/70">{capsule.colorLogic}</p>
            </div>

            <p className="mt-10">
              <Link href="/wardrobe/capsules" className="text-[12px] tracking-[0.16em] uppercase underline underline-offset-4">
                {wardrobe.capsulesBackAction}
              </Link>
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
