import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { CollectionChrome } from "@/components/line/chrome";
import { ProductActions } from "@/components/line/product-actions";
import { JerseyCompleteLook } from "@/components/line/jersey-complete-look";
import { JerseyIntegrationWiki } from "@/components/line/jersey-integration-wiki";
import { ZoomGallery } from "@/components/shop/zoom-gallery";
import {
  customerColors,
  customerMaterial,
  customerName,
  customerStatus,
  jerseyColorway,
  jerseyHref,
  JERSEY_COLORWAYS,
  ligaRetroColorway,
  ligaRetroHref,
  LIGA_RETRO_COLORWAYS,
  lookBySlug,
  looksForRef,
} from "@/lib/line-shop";
import { LINE, frameSrc, lineByRef } from "@/lib/line";
import { FRAME_PX, largeFramesFor, productHero } from "@/lib/imagery";
import { LIGA_RETRO_LOOKS } from "@/lib/liga-retro";
import { INTEGRATED_LOOK_PATH, LOOK_JEANS, LOOK_JERSEY } from "@/lib/integrated-denim";
import { formatUsd } from "@/lib/pricing";

export function generateStaticParams() {
  return LINE.map((item) => ({ ref: item.ref.toLowerCase() }));
}

export async function generateMetadata({ params }: { params: Promise<{ ref: string }> }): Promise<Metadata> {
  const product = lineByRef((await params).ref);
  const status = product ? customerStatus(product) : null;
  return {
    title: product ? customerName(product) : "The Line",
    description: product && status?.price
      ? `${customerName(product)}. ${status.price}. Enquire with the house.`
      : product?.status === "preview"
        ? `${customerName(product)}. Design preview only. Register interest; no payment is taken.`
        : "The Line",
  };
}

export default async function LineProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ ref: string }>;
  searchParams: Promise<{ color?: string; from?: string }>;
}) {
  const product = lineByRef((await params).ref);
  if (!product) notFound();
  if (product.ref === "R010") redirect("/liga-retro");
  const isJersey = product.ref === "R068";
  const isLigaRetro = product.ref === "R068";
  const query = await searchParams;
  const fromLook = query.from ? lookBySlug(query.from) : undefined;
  const jerseyColorways = isLigaRetro ? LIGA_RETRO_COLORWAYS : JERSEY_COLORWAYS;
  const selectedColorway = isJersey
    ? (isLigaRetro ? ligaRetroColorway(query.color) : jerseyColorway(query.color))
      ?? (isLigaRetro ? ligaRetroColorway(fromLook?.pieces.find((piece) => piece.ref === product.ref)?.color) : jerseyColorway(fromLook?.pieces.find((piece) => piece.ref === product.ref)?.color))
      ?? jerseyColorways[0]
    : null;
  const frames = largeFramesFor(product.ref);
  const status = customerStatus(product);
  const looks = looksForRef(product.ref);
  const companions = looks.flatMap((look) => look.pieces.filter((item) => item.ref !== product.ref).map((item) => ({ ...item, look })));
  const activeColor = selectedColorway?.color ?? (isJersey ? (isLigaRetro ? "Saint Red" : "Sand") : customerColors(product));
  const ligaLook = isLigaRetro ? LIGA_RETRO_LOOKS.find((look) => look.color === activeColor) : undefined;
  const featuredJersey = product.ref === LOOK_JERSEY.ref && activeColor === LOOK_JERSEY.color;
  const styledLook = ligaLook ?? (featuredJersey ? { href: INTEGRATED_LOOK_PATH, number: "01", wash: LOOK_JEANS.color } : undefined);
  const heroImage = selectedColorway?.image ?? fromLook?.image ?? looks.find((look) => look.slug === "sand-jersey")?.image;
  const lookSlug = selectedColorway?.look ?? fromLook?.slug;
  const jerseyTitle = isJersey && selectedColorway
    ? (isLigaRetro ? `${selectedColorway.label} · Liga Roma Integrated Jersey` : `${selectedColorway.color} printed jersey`)
    : customerName(product);

  const still = !isJersey && frames.length === 0 ? productHero(product.ref) : null;

  return (
    <div className={`min-h-screen ${isLigaRetro ? "bg-white" : "bg-[#f5f0e8]"} text-[#111]`}>
      <CollectionChrome view="product" />
      <main className="mx-auto max-w-[1440px] px-4 pb-20 md:px-8">
        <div className="grid min-w-0 gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.7fr)] md:gap-16">
          <div className="grid gap-4">
            {isJersey && heroImage && (
              <ZoomGallery
                key={`${product.ref}-${activeColor}`}
                compact
                editorialGrid={isLigaRetro}
                thumbnailRail="editorial"
                images={[
                  {
                    src: heroImage,
                    alt: selectedColorway ? `${selectedColorway.label} ${isLigaRetro ? "Liga Retro integrated jersey design preview" : "Integrated Dress Shirt Jersey"}` : fromLook?.alt ?? "Integrated Dress Shirt Jersey",
                    label: isLigaRetro ? "Front" : "Product view",
                    inset: isLigaRetro,
                  },
                  ...(ligaLook ? [{ src: `/liga-retro/rack/lr${ligaLook.number}-back.webp`, alt: `${ligaLook.label} rear design preview`, label: "Back", inset: true }] : []),
                  ...(ligaLook ? [{ src: ligaLook.wornImage, alt: ligaLook.wornAlt, label: "On model · AI study" }] : []),
                  ...(ligaLook?.number === "03" ? [{ src: "/liga-retro/liga-roma-oxblood-worn.webp", alt: "AI styling study of Malik wearing the Oxblood Sash jersey with camel trousers and Brown Mesh runners", label: "Alternate styling · AI study" }] : []),
                  ...frames.map((frame) => ({
                    src: frameSrc(frame.n),
                    alt: frame.alt,
                    label: frame.alt,
                    aspect: FRAME_PX[frame.n] ? `${FRAME_PX[frame.n][0]} / ${FRAME_PX[frame.n][1]}` : undefined,
                  })),
                ]}
                productName={jerseyTitle}
                background={isLigaRetro ? "#f8f7f5" : "#efefed"}
                viewerBackground={isLigaRetro ? "#fff" : undefined}
              />
            )}
            {!isJersey && frames.map((frame, index) => {
              const size = FRAME_PX[frame.n];
              return (
                <img
                  key={frame.n}
                  src={frameSrc(frame.n)}
                  alt={frame.alt}
                  width={size?.[0]}
                  height={size?.[1]}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="w-full bg-[#efefed] object-contain"
                />
              );
            })}
            {!isJersey && frames.length === 0 && still && (
              <img
                src={still.src}
                alt={still.alt}
                width={still.width}
                height={still.height}
                className="w-full bg-[#efefed] object-contain"
              />
            )}
            {!isJersey && frames.length === 0 && !still && looks[0] && (
              <img src={looks[0].image} alt={looks[0].alt} className="w-full bg-[#efefed] object-contain" />
            )}

          </div>
          <div className="md:sticky md:top-24 md:self-start">
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#111]/65">
              {isJersey ? <Link href="/collection#printed-jerseys" className="underline underline-offset-4">Liga Roma</Link> : product.category}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2rem,4vw,2.75rem)] tracking-[-0.02em]">
              {jerseyTitle}
            </h1>
            <p className="mt-5 font-serif text-[1.75rem] tabular-nums">
              {product.retail != null ? formatUsd(product.retail) : status.price ?? (product.status === "preview" ? "Register interest" : "Not offered")}
            </p>
            <p className="mt-3 max-w-md text-[14px] leading-relaxed text-[#111]/70">{status.detail}</p>
            {isJersey && (
              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-[#111]/70">
                {featuredJersey ? LOOK_JERSEY.description : isLigaRetro
                  ? "A collection design preview. Final materials, construction, sizing, sample imagery and pricing will be confirmed before this style is offered."
                  : "The enquiry is for the jersey with its dress shirt and tie built in. Trousers in the photographs are styling and are not included."}
              </p>
            )}
            <p className="mt-3 text-[13px]">{status.label}</p>
            <dl className="mt-8 space-y-4 border-t border-[#111]/10 pt-6 text-sm">
              <div>
                <dt className="text-[11px] tracking-[0.14em] uppercase text-[#111]/45">Color</dt>
                <dd className="mt-1">
                  {isJersey ? (
                    <ul className="flex flex-wrap gap-2">
                      {jerseyColorways.map((way) => {
                        const active = way.color === activeColor;
                        return (
                          <li key={way.color}>
                            <Link
                              href={isLigaRetro ? ligaRetroHref(way) : jerseyHref(way)}
                              className={`inline-flex h-11 items-center border px-3 text-[13px] ${active ? "border-[#111] bg-[#111] text-[#f7f7f5]" : "border-[#111]/25"}`}
                              aria-current={active ? "page" : undefined}
                            >
                              {isLigaRetro ? way.label : way.color}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    customerColors(product)
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.14em] uppercase text-[#111]/45">Material</dt>
                <dd className="mt-1 leading-relaxed">{featuredJersey ? LOOK_JERSEY.material : customerMaterial(product)}</dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.14em] uppercase text-[#111]/45">Included</dt>
                <dd className="mt-1 leading-relaxed">
                  {isJersey
                    ? isLigaRetro
                      ? "Integrated shirt details shown in the design preview. Final included elements will be confirmed after sampling."
                      : "The jersey with its dress shirt and tie built in, and an embroidered shirt sleeve. Trousers in photographs are not included."
                    : "Confirmed with the enquiry."}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.14em] uppercase text-[#111]/45">Fit</dt>
                <dd className="mt-1 leading-relaxed">
                  {product.category === "Accessories"
                    ? "Bag measures are confirmed with the enquiry."
                    : "A size guide is confirmed with the enquiry."}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.14em] uppercase text-[#111]/45">Delivery</dt>
                <dd className="mt-1 leading-relaxed">Made to order. A date is confirmed with the enquiry.</dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-[0.14em] uppercase text-[#111]/45">Returns</dt>
                <dd className="mt-1 leading-relaxed">Return terms are confirmed with the order.</dd>
              </div>
            </dl>
            {product.ref === "N001" && (
              <p className="mt-6 text-sm leading-relaxed text-[#111]/70">
                This plum and ivory runner is a design study, not a house colorway. Earlier runner series are kept in the footwear archive.
              </p>
            )}
            {product.ref === "N014" && (
              <p className="mt-6 text-sm leading-relaxed text-[#111]/70">
                The iconic frame is the Cast turtleneck worn as the outer knit. Earlier neck-only crops under another jacket remain studies.
              </p>
            )}
            {(product.ref === "R046" || product.ref === "N015" || product.ref === "R049" || product.ref === "R048" || product.ref === "R047" || product.ref === "N016") && (
              <p className="mt-6 text-sm leading-relaxed text-[#111]/70">
                This mule style is held. Product photographs are not published until clean studio stills are approved.
              </p>
            )}
            {styledLook && (
              <Link href={styledLook.href} className="mt-6 inline-flex min-h-11 items-center border border-[#111]/35 px-4 text-xs tracking-wider uppercase hover:border-[#111]">
                Shop Look {styledLook.number} · {styledLook.wash} Denim
              </Link>
            )}
            <ProductActions
              refId={product.ref}
              name={jerseyTitle}
              color={isJersey ? activeColor : customerColors(product)}
              category={product.category}
              lookSlug={lookSlug}
              image={heroImage}
            />
          </div>
        </div>

        {isJersey && (
          <>
            <JerseyIntegrationWiki productRef={product.ref} color={activeColor} />
            <JerseyCompleteLook
              jerseyRef={product.ref}
              jerseyColor={activeColor}
              jerseyName={jerseyTitle}
              jerseyImage={heroImage}
              denimColor={styledLook?.wash}
            />
          </>
        )}

        {looks.length > 0 && (
          <section className="mt-16 border-t border-[#111]/10 pt-10">
            <h2 className="text-[11px] tracking-[0.18em] uppercase">Worn in</h2>
            <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {looks.map((look) => (
                <li key={look.slug}>
                  <Link href={`/line/looks/${look.slug}`}>
                    <img src={look.image} alt={look.alt} className="aspect-[4/5] w-full max-w-sm bg-[#f3f3f1] object-contain" />
                    <span className="mt-3 block text-[15px] underline underline-offset-4">Look {look.number} · {look.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {companions.length > 0 && (
          <section className="mt-16 border-t border-[#111]/10 pt-10">
            <h2 className="text-[11px] tracking-[0.18em] uppercase">Complete the look</h2>
            <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {companions.map((item) => {
                const other = lineByRef(item.ref);
                const offer = other ? customerStatus(other) : null;
                return (
                  <li key={`${item.look.slug}-${item.ref}`}>
                    <Link href={`/line/${item.ref.toLowerCase()}`}>
                      <img src={item.look.image} alt={item.look.alt} className="aspect-[4/5] w-full max-w-sm bg-[#f3f3f1] object-contain" />
                      <span className="mt-3 block text-[15px] underline underline-offset-4">{other ? customerName(other) : item.role}</span>
                    </Link>
                    <p className="mt-1 text-[13px] text-[#111]/60">{item.color}{offer?.price ? ` · ${offer.price}` : ""}</p>
                    <Link href={`/line/looks/${item.look.slug}`} className="mt-2 inline-flex h-11 items-center text-[11px] tracking-[0.14em] uppercase">Look {item.look.number}</Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
