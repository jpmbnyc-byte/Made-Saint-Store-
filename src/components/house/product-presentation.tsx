"use client";

import { MeasureCard } from "@/components/house/measure-card";
import Image from "next/image";
import { formatCollectionPrice, launchJacket, launchTrouser } from "@/lib/launch-assortment";
import { garmentView } from "@/lib/garment-views";
import { TailorsTape } from "@/components/house/tailors-tape";
import Link from "next/link";
import { setHrefForPiece } from "@/lib/collection-sets";
import { useEffect, useRef, useState } from "react";
import { ZoomGallery } from "@/components/shop/zoom-gallery";
import { OrderRequestForm } from "@/components/shop/order-request";
import { SIZES } from "@/lib/business";
import { footwearVariantId } from "@/lib/footwear-orders";
import { alignedFootwearImage } from "@/lib/footwear-assets";
import { imageAlt } from "@/lib/image-words";
import { AddToLook } from "@/components/house/add-to-look";
import { JerseyCompleteLook } from "@/components/line/jersey-complete-look";
import { INTEGRATED_LOOK_NUMBER, INTEGRATED_LOOK_PATH, LOOK_JEANS, LOOK_JERSEY } from "@/lib/integrated-denim";
import { LIGA_RETRO_LOOKS } from "@/lib/liga-retro";
import { SWATCH } from "@/lib/look-builder";
import { footwearViews } from "@/lib/footwear-cutouts";
import { type HouseProduct, framesForColor, productImages, enquiryHref, catalogueHref, houseProductById, variantTitle, variantColorLabel, variantChoiceLabel, MADE_TO_ORDER, saintFoldFitHref } from "@/lib/house-catalogue";

/** Tones for colours the look builder does not carry; two-tone colourways are split. */
const EXTRA_TONES: Record<string, string | [string, string]> = {
  Camel: "#b08a5e",
  Carbon: "#30312e",
  Olive: "#646650",
  Graphite: "#414047",
  Butter: "#e8d08c",
  Chocolate: "#4a2f23",
  Sand: "#cdb892",
  "Dusty Blue": "#8fa4ba",
  "Mineral Blue": "#506E90",
  "Ivory Oxblood": ["#efe8da", "#5b2124"],
  "Ink Slate": ["#1e2433", "#5f6f80"],
  "Olive Cacao": ["#6b7a3a", "#4a2f23"],
  "Olive Botanical": ["#6b7a3a", "#c9b98f"],
  "Dusty Rose Floral": ["#c9a0a4", "#efe8da"],
  "Chocolate / Butter": ["#4a2f23", "#e8d08c"],
  "Forest / Navy": ["#263d2c", "#172d44"],
  "Cobalt / Ivory": ["#184398", "#f5f0e8"],
  "Charcoal / Black": ["#44413f", "#1c1b1a"],
  "Onyx / Ivory": ["#1a1a1a", "#efe8da"],
  "Teal / Chocolate": ["#1f5458", "#4a2f23"],
};

function toneStyle(c: string): React.CSSProperties {
  const t = SWATCH[c] ?? EXTRA_TONES[c] ?? "#d8d0c4";
  return Array.isArray(t) ? { background: `linear-gradient(135deg, ${t[0]} 50%, ${t[1]} 50%)` } : { background: t };
}

/**
 * Collection product page: gallery left, selection and request right. The selected colour
 * is kept in the URL (?color=) so a shared link opens the intended variant. On phones a
 * compact action bar appears once the main request button scrolls out of view.
 */
export function ProductPresentation({ product: p }: { product: HouseProduct }) {
  const [color, setColor] = useState(p.colors[0] ?? "");
  const [urlReady, setUrlReady] = useState(false);
  const [size, setSize] = useState("");
  const [barVisible, setBarVisible] = useState(false);
  const [headerH, setHeaderH] = useState(64);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const galleryRef = useRef<HTMLElement>(null);

  // The phone colour rail sits just under the sticky site header.
  useEffect(() => {
    const measure = () => setHeaderH(Math.round(document.querySelector("header")?.getBoundingClientRect().height ?? 64));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  /** Change colour from the phone rail and bring the first image of that colour into view. */
  const pickFromRail = (c: string) => {
    setColor(c);
    const top = galleryRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.scrollBy({ top: top - headerH, behavior: "smooth" });
  };

  // Open on the colour named in the URL; keep the URL in step with the selection.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const wanted = query.get("color");
    if (p.id === "smooth-turtleneck" && wanted === "Butter Yellow") {
      query.set("color", "Butter");
      window.location.replace(`/collection/fine-gauge-roll-neck?${query}`);
      return;
    }
    if (wanted && p.colors.includes(wanted)) setColor(wanted);
    setSize((query.get("size") ?? "").slice(0, 80));
    setUrlReady(true);
  }, [p.colors, p.id]);
  useEffect(() => {
    if (!urlReady || !color) return;
    const url = new URL(window.location.href);
    if (url.searchParams.get("color") === color) return;
    url.searchParams.set("color", color);
    window.history.replaceState(null, "", url.toString());
  }, [color, urlReady]);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const el = ctaRef.current;
      if (el) setBarVisible(el.getBoundingClientRect().bottom < 0);
      else if (p.status === "order") {
        const rect = document.getElementById("order-pair")?.getBoundingClientRect();
        setBarVisible(!!rect && (rect.top > window.innerHeight || rect.bottom < 0));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [p.status]);

  const displayTitle = variantTitle(p, color);
  const displayColor = variantColorLabel(p, color);
  const namedEdition = p.variants?.[color];
  const isLookJeans = p.id === LOOK_JEANS.id;
  const ligaLook = isLookJeans ? LIGA_RETRO_LOOKS.find((look) => look.wash === color) : undefined;
  const featuredJeans = isLookJeans && color === LOOK_JEANS.color;
  const styledLook = featuredJeans ? { href: INTEGRATED_LOOK_PATH, number: INTEGRATED_LOOK_NUMBER } : ligaLook;
  const isMantle = p.id === "mantle-cap";
  const isFootwear = p.category === "Footwear";
  const is1212 = p.id === "sculpted-runner-black-bone";
  const shoeProfile = alignedFootwearImage(p.id, color);
  const shoeSwatch = (c: string) => alignedFootwearImage(p.id, c);
  const originalFrames = framesForColor(p, color);
  const frames: typeof originalFrames = shoeProfile ? footwearViews([{ src: shoeProfile, label: "Outer profile", color, aspect: "5 / 3" }, ...originalFrames.filter(f => f.src !== shoeProfile)], shoeProfile) : originalFrames;
  const frame = frames[0];
  const pictured = frames.some((f) => f.color === color);
  const cutout = garmentView(p.id, color);
  const rendered = cutout?.rendered && frame?.src === cutout.src;
  const pair = p.pairWith ? houseProductById(p.pairWith) : undefined;
  const pairColor = pair && pair.colors.includes(color) ? color : pair?.colors[0];
  const setHref = setHrefForPiece(p, color);
  const pairImage = pair ? productImages(pair).find((f) => f.color === pairColor)?.src ?? pair.image : undefined;
  const sale = p.status === "order" && !!p.priceUsd;
  const action = sale ? "Order this pair" : p.status === "development" ? "Register interest" : "Request this piece";
  const href = sale ? "#order-pair" : enquiryHref(p, color, size);
  const priceLabel = p.priceUsd
    ? `${formatCollectionPrice(p.priceUsd)} · ${p.status === "development" ? "by enquiry" : "made to order"}`
    : "Price on request";
  const fitHref = p.fitHref ? saintFoldFitHref(p.id, color, size) : undefined;
  const showFit = !sale && p.id !== "tailors-tape" && p.category !== "Accessories";

  return (
    <div className={`grid ${isFootwear ? "gap-4 md:gap-10" : "gap-10"} lg:grid-cols-[1.35fr_1fr] lg:gap-16`}>
      <div className="lg:hidden">
        <h1 className="ms-title">{displayTitle}</h1>
        <p className="mt-2 text-sm">{priceLabel}</p>
        {showFit && <a href="#product-selection" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">Choose size or fit</a>}
      </div>
      <section ref={galleryRef} aria-label="Product imagery" className="min-w-0">
        {p.colors.length > 1 && !isMantle ? (
          <div
            className={`sticky z-20 -mt-2 mb-3 border-b border-black/10 py-2.5 backdrop-blur-md lg:hidden ${isLookJeans ? "bg-white/95" : "bg-[#f5f0e8]/95"}`}
            style={{ top: headerH }}
          >
            <div>
              <p className="text-[10px] tracking-[0.16em] text-black/70 uppercase" aria-live="polite">
                Colour <span className="text-black">· {namedEdition ? variantChoiceLabel(p,color) : displayColor}</span>
              </p>
              <div role="group" aria-label="Colour" style={isFootwear && p.colors.every(c => shoeSwatch(c)) ? { gridTemplateColumns: `repeat(${p.colors.length}, minmax(0, 1fr))` } : undefined} className={`mt-1.5 min-w-0 py-1 px-1 ${isFootwear && p.colors.every(c => shoeSwatch(c)) ? "grid gap-1" : "flex gap-2.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"}`}>
                {p.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={c === color}
                    aria-label={variantChoiceLabel(p,c)}
                    title={variantChoiceLabel(p,c)}
                    onClick={() => pickFromRail(c)}
                    className={shoeSwatch(c) ? `relative h-11 w-full min-w-0 overflow-hidden border ${c === color ? "border-[#B03236]" : "border-black/20"}` : `relative h-11 w-11 shrink-0 rounded-full border border-black/15 transition-shadow ${c === color ? "ring-2 ring-[#1c1a17] ring-offset-2 ring-offset-[#f5f0e8]" : ""}`}
                    style={shoeSwatch(c) ? undefined : toneStyle(c)}
                  >{shoeSwatch(c) && <Image src={shoeSwatch(c)!} alt={imageAlt(p, c, "Side")} fill sizes="62px" className="object-contain scale-125" />}</button>
                ))}
              </div>
            </div>
          </div>
        ) : null}
        {frames.length ? (
          <ZoomGallery
            key={color}
            compact
            footwearMobile={isFootwear}
            fit={p.id === "mineral-blue-suede-shorts" ? "cover" : "contain"}
            singlePreview={isMantle}
            thumbnailRail={featuredJeans ? "editorial" : Boolean(ligaLook) || isFootwear}
            images={frames.map((f) => ({ src: f.src, alt: namedEdition ? `MADE SAiNT ${variantTitle(p, f.color ?? color)} in ${variantColorLabel(p, f.color ?? color)}, white collar and saint artwork, ${f.label.toLowerCase()}` : imageAlt(p, f.color, f.label), label: f.label, aspect: f.aspect, detail: f.detail }))}
            productName={displayTitle}
            background={isLookJeans || isFootwear ? "transparent" : "#e9e3d8"}
            viewerBackground={isLookJeans ? "#fff" : isFootwear ? "#f5f0e8" : undefined}
            preserveOriginal={is1212}
          />
        ) : (
          <div className="flex aspect-[4/5] items-center justify-center bg-[#e9e3d8] p-10 text-center font-serif text-3xl">Imagery in development</div>
        )}
        {frame ? (
          <p className="mt-3 text-xs text-black/65">
            {frame.label === "Styling visualization" ? "Styling visualization. Fit, branding and garment details are illustrative." : rendered
              ? `${color} is rendered digitally from the house photograph; the finished colour is confirmed with a fabric swatch before you order.`
              : <>{frame.color ? `Shown: ${variantChoiceLabel(p,frame.color)}. ` : ""}</>}
            {!pictured && p.colors.length > 1 ? "Selected colour is not pictured." : ""}
          </p>
        ) : null}

        {p.looks && p.looks.length > 0 ? (
          <section aria-labelledby="worn-heading" className="mt-14 border-t border-black/10 pt-10">
            <h2 id="worn-heading" className="font-serif text-3xl">{p.looks.length} washes, worn</h2>
            <p className="mt-2 text-sm text-black/65">Choose a look to see that wash.</p>
            <ul className="mt-6 grid grid-cols-3 gap-3">
              {p.looks.map((l) => (
                <li key={l.color}>
                  <button
                    type="button"
                    aria-pressed={l.color === color}
                    onClick={() => {
                      setColor(l.color);
                      document.querySelector('[aria-label="Product imagery"]')?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="group block w-full text-left"
                  >
                    <span className={`relative block aspect-[2/5] overflow-hidden bg-[#6b4a3c] ${l.color === color ? "ring-2 ring-[#1c1a17] ring-offset-2 ring-offset-[#f5f0e8]" : ""}`}>
                      <Image src={l.src} alt={l.alt} fill sizes="(min-width:1024px) 18vw, 30vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" />
                    </span>
                    <span className="mt-2 block text-sm">{l.color}</span>
                    <span className="block text-xs text-black/55">{l.styling}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {p.film ? (
          <figure className="mt-8">
            <figcaption className="mb-2 text-sm">{p.name} film</figcaption>
            <video controls playsInline preload="none" aria-label={`${p.name} film`} className="aspect-video w-full bg-black" src={p.film} />
          </figure>
        ) : null}
      </section>

      <section id="product-selection" className="scroll-mt-32 lg:sticky lg:top-24 lg:self-start">
        <p className="text-xs tracking-[.18em] text-black/60 uppercase">{p.status === "development" ? "Coming soon" : "Made to order"}</p>
        <div role="heading" aria-level={1} className="mt-4 hidden font-serif text-5xl lg:block">{displayTitle}</div>
        <p className="mt-5 leading-relaxed">{featuredJeans ? LOOK_JEANS.description : p.description}</p>
        <p className="mt-4 hidden text-sm lg:block">{priceLabel}</p>

        {isMantle ? (
          <div className="mt-8 space-y-5">
            <fieldset>
              <legend className="text-xs uppercase tracking-[.14em]">Main look</legend>
              <button type="button" aria-pressed={color === p.colors[0]} onClick={() => setColor(p.colors[0])}
                className={`mt-3 min-h-11 border px-4 text-sm ${color === p.colors[0] ? "border-[#1c1a17] bg-[#1c1a17] text-white" : "border-black/20"}`}>
                {p.colors[0]}
              </button>
            </fieldset>
            <fieldset>
              <legend className="text-xs uppercase tracking-[.14em]">Additional colorways</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.colors.slice(1).map((option) => (
                  <button key={option} type="button" aria-pressed={option === color} onClick={() => setColor(option)}
                    className={`min-h-11 border px-4 text-sm ${option === color ? "border-[#1c1a17] bg-[#1c1a17] text-white" : "border-black/20"}`}>
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        ) : p.colors.length > 0 ? (
          <fieldset className="mt-8">
            <legend className="text-xs tracking-[.14em] uppercase">
              Colour <span className="normal-case tracking-normal text-black/60">· {displayColor}</span>
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={c === color}
                  onClick={() => setColor(c)}
                  className={shoeSwatch(c) ? `flex min-w-[68px] flex-col items-center gap-1 border px-1 pb-1 text-xs ${c === color ? "border-[#B03236]" : "border-black/20"}` : `min-h-11 border px-4 text-sm transition-colors ${c === color ? "border-[#1c1a17] bg-[#1c1a17] text-white" : "border-black/20 hover:border-black/60"}`}
                >
                  {shoeSwatch(c) && <span className="relative block h-12 w-full"><Image src={shoeSwatch(c)!} alt={imageAlt(p, c, "Side")} fill sizes="90px" className="object-contain" /></span>}
                  {p.variants?.[c] ? <span className="block py-2 leading-tight"><span className="block">{p.variants[c].name}</span><span className="mt-1 block text-[11px] opacity-75">{variantColorLabel(p,c)}</span></span> : c}
                </button>
              ))}
            </div>
            {p.colorNotes?.[color] ? <p className="mt-3 text-[13px] text-black/60">{p.colorNotes[color]}</p> : null}
          </fieldset>
        ) : null}

        {!sale && p.id !== "tailors-tape" ? (
          <>
        <div className="mt-8 flex items-baseline justify-between gap-4">
          <label htmlFor="fit-pref" className="text-xs tracking-[.14em] uppercase">
            Size or fit preference <span className="normal-case tracking-normal text-black/55">(optional)</span>
          </label>
        </div>
        <input
          id="fit-pref"
          value={size}
          maxLength={80}
          onChange={(e) => setSize(e.target.value)}
          placeholder={
            p.id === launchJacket.id ? "e.g. jacket 42, longer sleeve" :
            p.id === launchTrouser.id ? "e.g. waist 34, inseam 32" :
            p.category === "Footwear" ? "e.g. US men’s 12" :
            p.category === "Accessories" ? "e.g. a looser fit" :
            p.category === "Essentials" ? "e.g. M, relaxed fit" :
            p.category === "Trousers" || p.category === "Denim" ? "e.g. waist 34, longer inseam" : "e.g. chest 42, longer sleeve"
          }
          className="mt-3 block h-12 w-full border border-black/20 bg-transparent px-3 text-base"
        />
        {fitHref ? <MeasureCard href={fitHref} count="Four" /> : showFit && (
          <details className="mt-3 text-sm leading-relaxed text-black/70">
            <summary className="w-fit cursor-pointer py-2 underline underline-offset-4">How to choose your fit</summary>
            <p className="mt-2">
              {p.category === "Trousers"
                ? "Lay a well-fitting trouser flat. Compare the waistband and measure the inside leg from crotch seam to hem. Include your usual waist size and preferred inseam."
                : p.category === "Footwear"
                  ? "Share your usual size and sizing system. Mention if you need extra width or usually wear a half size."
                  : "Lay a similar garment flat. Measure chest across the front and sleeve from shoulder seam to cuff. Share your usual size and where you need more room."}
              {" "}Client Services confirms the garment measurements and fit before you accept the order.
            </p>
            <Link href={enquiryHref(p, color, size).replace("#introduction", "&fit=request#introduction")}
              className="mt-2 inline-flex min-h-11 items-center underline underline-offset-4">Request a fitting</Link>
          </details>
        )}
          </>
        ) : null}

        {sale ? (
          <div id="order-pair" className="mt-8 scroll-mt-32">
            <OrderRequestForm productId={footwearVariantId(p.id, color)} colourway={p.name + " — " + color} priceUsd={p.priceUsd!} sizes={SIZES} />
          </div>
        ) : (
          <Link ref={ctaRef} href={href} className="mt-8 flex min-h-14 items-center justify-center bg-[#B03236] px-4 text-center text-xs tracking-[.15em] text-white uppercase transition-opacity hover:opacity-90">
            {action}
          </Link>
        )}
        <div className="mt-3 flex items-center justify-between text-xs text-black/60">
          {!sale && <span>No payment is taken with this request.</span>}
          <AddToLook productId={p.id} color={color} size={size.trim()} />
        </div>

        {styledLook && (
          <Link href={styledLook.href} className="mt-6 flex min-h-12 items-center justify-between gap-2 border border-black/20 px-4 text-sm hover:border-black/60">
            <span>{featuredJeans ? `Styled with ${LOOK_JERSEY.label}` : "Styled with Liga Retro"}</span>
            <span className="text-xs">Look {styledLook.number} →</span>
          </Link>
        )}

        {pair && pairColor ? (
          <Link href={setHref ?? `${catalogueHref(pair.id)}?color=${encodeURIComponent(pairColor)}`} className="group mt-8 flex items-center gap-4 border border-black/15 p-3 transition-colors hover:border-black/40">
            <span className="relative block h-24 w-20 shrink-0 bg-[#e9e3d8]">
              {pairImage ? <Image src={pairImage} alt="" fill sizes="80px" className="object-contain p-1.5" /> : null}
            </span>
            <span>
              <span className="block text-[11px] tracking-[0.2em] text-black/55 uppercase">Complete the set</span>
              <span className="mt-1 block font-serif text-xl">{setHref ? "View the complete set" : pair.name}</span>
              <span className="block text-sm text-black/60">{pairColor}</span>
            </span>
            <span aria-hidden className="ml-auto pr-2 transition-transform group-hover:translate-x-1">→</span>
          </Link>
        ) : null}

        <div className="mt-8 border-y border-black/15">
          {p.details?.length ? (
            <details className="border-b border-black/15 py-5" open>
              <summary className="cursor-pointer text-sm">Product details</summary>
              {p.info ? (
                <dl className="mt-3 divide-y divide-black/10 text-sm leading-relaxed">
                  {p.info.map(([label, value]) => (
                    <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-3 py-2"><dt className="text-black/65">{label}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
              ) : (
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed">
                  {p.details.map((d) => (
                    <li key={d} className="flex gap-2"><span aria-hidden className="text-[#B03236]">·</span>{d}</li>
                  ))}
                </ul>
              )}
            </details>
          ) : null}
          <details className="py-5">
            <summary className="cursor-pointer text-sm">Made to order</summary>
            <p className="mt-3 text-sm leading-relaxed">
              {MADE_TO_ORDER} The pictures show the design your piece is made from.{p.status === "development" ? " This one is not open for orders yet. Register your interest and we will write when it is." : ""}
            </p>
          </details>
          <details className="border-t border-black/15 py-5">
            <summary className="cursor-pointer text-sm">Fit and client care</summary>
            <p className="mt-3 text-sm leading-relaxed">
              Tell us your usual size and how you like it to fall. We agree the garment measurements with you before you accept.
            </p>
          </details>
          <details className="border-t border-black/15 py-5">
            <summary className="cursor-pointer text-sm">Delivery and returns</summary>
            <p className="mt-3 text-sm leading-relaxed">Delivery estimate, shipping and the cancellation and return terms for a made-to-order piece are set out in your proposal before you pay.</p>
          </details>
        </div>

        {p.id !== "tailors-tape" ? <TailorsTape /> : null}
      </section>

      {ligaLook ? (
        <div className="lg:col-span-2">
          <JerseyCompleteLook
            jerseyRef={LOOK_JERSEY.ref}
            jerseyColor={featuredJeans ? LOOK_JERSEY.color : ligaLook.color}
            jerseyName={`Liga Retro Jersey · ${featuredJeans ? LOOK_JERSEY.label : ligaLook.label}`}
            jerseyImage={featuredJeans ? LOOK_JERSEY.image : ligaLook.image}
            denimColor={color}
          />
        </div>
      ) : null}

      {/* Phone action bar: appears once the main request button has scrolled away */}
      <div
        aria-hidden={!barVisible}
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-black/10 bg-[#f5f0e8]/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 lg:hidden ${barVisible ? "translate-y-0" : "translate-y-full"}`}
      >
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-serif text-[1.05rem] leading-tight">{displayTitle}</p>
            <p className="truncate text-xs text-black/60">{displayColor}</p>
          </div>
          <Link href={href} tabIndex={barVisible ? 0 : -1} className="flex h-11 shrink-0 items-center bg-[#B03236] px-5 text-[11px] tracking-[.15em] text-white uppercase">
            {action}
          </Link>
        </div>
      </div>
    </div>
  );
}

