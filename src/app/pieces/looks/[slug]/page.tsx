import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { ZoomGallery, type GalleryImage } from "@/components/shop/zoom-gallery";
import { startLook, encodeState } from "@/lib/look-builder";
import { formatUsd } from "@/lib/pricing";
import { MadeToOrderNote } from "@/components/house/disclosures";
import {
  WARDROBE_LOOKS,
  enquireHrefForPiece,
  estimatedApparelTotal,
  lookBySlug,
  lookHref,
  lookNumber,
  lookRequestHref,
  piecesForLook,
  setHrefForLook,
} from "@/lib/pieces";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return WARDROBE_LOOKS.map((look) => ({ slug: look.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const look = lookBySlug((await params).slug);
  if (!look) return { title: "The Looks" };
  return { title: `${look.title} · The Looks`, description: look.alt };
}

export default async function LookPage({ params }: Props) {
  const look = lookBySlug((await params).slug);
  if (!look) notFound();

  const pieces = piecesForLook(look);
  const estimate = estimatedApparelTotal(pieces);
  const garmentImages: GalleryImage[] = pieces.flatMap((piece) => piece.studio ? [{
    src: piece.studio.src,
    alt: `${piece.name} in ${piece.color}, front view`,
    label: piece.name,
  }] : []);
  const images: GalleryImage[] = look.studioHero
    ? [
        { src: look.studioHero, alt: look.alt, label: "Full look" },
        { src: look.image, alt: look.alt, label: "Editorial reference" },
      ]
    : [{ src: look.image, alt: look.alt, label: look.title, aspect: "3 / 4" }];
  if (look.detail) images.push(look.detail);
  const builder = startLook(look.slug);
  const setHref = setHrefForLook(look);
  const editable = Object.keys(builder.slots).length > 0;
  const index = WARDROBE_LOOKS.indexOf(look);
  const prev = WARDROBE_LOOKS[(index - 1 + WARDROBE_LOOKS.length) % WARDROBE_LOOKS.length];
  const next = WARDROBE_LOOKS[(index + 1) % WARDROBE_LOOKS.length];

  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#1c1a17]">
      <SiteHeader active="pieces" />

      <main className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-12">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs">
          <Link href="/pieces" className="underline underline-offset-4">
            The Looks
          </Link>{" "}
          / {look.title}
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            {garmentImages.length > 0 && (
              <div className="mb-8">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {garmentImages.map((image) => (
                    <figure key={image.src}>
                      <ZoomGallery images={[image]} productName={image.label ?? image.alt} background="#4c4641" />
                      <figcaption className="mt-2 text-sm">{image.label}</figcaption>
                    </figure>
                  ))}
                </div>
                <p className="ms-note mt-3">Studio images are design visualizations.</p>
              </div>
            )}
            <ZoomGallery
              images={images}
              productName={look.title}
              compact={Boolean(look.studioHero)}
              aspect={look.studioHero ? "4 / 5" : "3 / 4"}
              fit={look.studioHero ? "contain" : "cover"}
              background={look.studioHero ? "#4c4641" : "#ebe6dc"}
            />
          </div>

          <section className="lg:sticky lg:top-24 lg:self-start">
            <p className="ms-kicker">{look.studioHero ? `Look ${lookNumber(look)}` : editable ? "Curated look" : "Archive look"}</p>
            <h1 className="mt-3 font-serif text-4xl md:text-5xl">{look.title}</h1>

            <h2 className="mt-10 text-[11px] tracking-[0.16em] uppercase">In this look</h2>
            <ul className="mt-3 divide-y divide-[#1c1a17]/10 border-y border-[#1c1a17]/10">
              {pieces.map((piece) => (
                <li key={piece.slug} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 py-4">
                  <div className="min-w-0">
                    <p className="text-[15px]">
                      {piece.name} <span className="text-[#1c1a17]/55">· {piece.color}</span>
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#1c1a17]/60">{piece.line}</p>
                    {piece.studio && (
                      <>
                        <p className="mt-2 text-sm">{formatUsd(piece.studio.estimateUsd)} estimate</p>
                        <p className="mt-1 text-[13px] text-[#1c1a17]/70">Proposed fabric · {piece.studio.composition}</p>
                      </>
                    )}
                  </div>
                  <Link href={piece.href ? `${piece.href}?${new URLSearchParams({ color: piece.color })}` : enquireHrefForPiece(piece)} className="shrink-0 border-b border-[#1c1a17]/35 pb-0.5 text-[12px]">
                    {piece.href ? "View piece" : "Ask about this piece"}
                  </Link>
                </li>
              ))}
            </ul>

            {estimate !== null && (
              <div className="mt-5">
                <p className="text-sm">{formatUsd(estimate)} estimated apparel total</p>
                <p className="ms-note mt-1">Footwear is separate. Final prices and fabric composition are confirmed with your proposal.</p>
              </div>
            )}

            <Link
              href={setHref ?? lookRequestHref(look)}
              className="mt-8 flex min-h-14 items-center justify-center bg-[#1c1a17] px-4 text-center text-xs tracking-[.15em] text-[#f5f0e8] uppercase transition-opacity hover:opacity-90"
            >
              {setHref ? "View set and choose sizes" : "Request this look"}
            </Link>
            {!setHref && <p className="mt-3 text-center text-xs text-[#1c1a17]/60">No payment is taken with a request.</p>}
            {editable && <Link href={`/look?${encodeState(builder)}`} className="mt-4 flex min-h-12 items-center justify-center border border-[#1c1a17] text-xs tracking-[.15em] uppercase transition-colors hover:bg-[#1c1a17] hover:text-[#f5f0e8]">
              Make it your own →
            </Link>}

            <MadeToOrderNote general className="mt-10 border-t border-[#1c1a17]/10 pt-8" />

            {editable && Object.keys(builder.slots).length < 4 && (
              <p className="mt-8 text-[13px] leading-relaxed text-[#1c1a17]/70">
                The builder starts with the available pieces matched to this photograph. Styling pieces without a catalog match stay in the editorial view.
              </p>
            )}
          </section>
        </div>

        <nav aria-label="More looks" className="mt-16 flex items-center justify-between border-t border-[#1c1a17]/10 pt-6 text-[13px]">
          <Link href={lookHref(prev.slug)} className="hover:opacity-70">
            ← {prev.title}
          </Link>
          <Link href="/pieces" className="text-[11px] tracking-[0.16em] uppercase underline underline-offset-4">
            All looks
          </Link>
          <Link href={lookHref(next.slug)} className="hover:opacity-70">
            {next.title} →
          </Link>
        </nav>
      </main>

      <SiteFooter />
    </div>
  );
}
