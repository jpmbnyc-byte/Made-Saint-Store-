import Image from "next/image";
import Link from "next/link";
import { copy } from "@/lib/copy";
import { AVAILABLE_FOOTWEAR, COLOR_SWATCH, SILHOUETTES, catalogueHref, enquiryHref, houseProductById, type HouseProduct, type Silhouette } from "@/lib/house-catalogue";

/** The edition's design reference from the catalogue, or a colour study when none exists yet. */
function Reference({ editions, name }: { editions: HouseProduct[]; name: string }) {
  const lead = editions.find((p) => p.image);
  if (lead?.image) {
    return (
      <Link href={catalogueHref(lead.id)} className="block">
        <span className="relative block aspect-[4/3] overflow-hidden bg-[#efe9df]">
          {/* Blurred fill from the same image, so any aspect ratio sits without bars. */}
          <Image src={lead.image} alt="" aria-hidden fill sizes="(min-width: 768px) 45vw, 100vw" className="scale-110 object-cover opacity-80 blur-2xl" />
          <Image src={lead.image} alt={`${name} — design reference`} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-contain" />
        </span>
        <span className="mt-2 block text-[10px] tracking-[0.2em] text-[#1c1a17]/50 uppercase">Design reference</span>
      </Link>
    );
  }
  const bands = editions.flatMap((p) => p.colors.flatMap((c) => COLOR_SWATCH[c] ?? []));
  return (
    <div className="relative flex aspect-[4/1] overflow-hidden bg-[#e9e3d8]" role="img" aria-label={`${name} colour study`}>
      {bands.map((hex, i) => (
        <span key={hex + i} className="h-full flex-1" style={{ backgroundColor: hex }} />
      ))}
    </div>
  );
}

function Swatch({ color }: { color: string }) {
  const hex = COLOR_SWATCH[color] ?? [];
  return (
    <li className="flex items-center gap-2 text-[14px] text-[#1c1a17]/75">
      <span className="inline-flex h-4 w-4 overflow-hidden rounded-full border border-[#1c1a17]/20" aria-hidden>
        {hex.map((h) => (
          <span key={h} className="h-full flex-1" style={{ backgroundColor: h }} />
        ))}
      </span>
      {color}
    </li>
  );
}

const editionsOf = (s: Silhouette) => s.editions.map(houseProductById).filter((p): p is HouseProduct => Boolean(p));

/** A runner available to order now: image, price and a direct route to ordering. */
function Available({ silhouette }: { silhouette: Silhouette }) {
  const [product] = editionsOf(silhouette);
  if (!product) return null;
  const href = catalogueHref(product.id);
  return (
    <article aria-labelledby={`${silhouette.id}-name`} className="mt-12 grid items-center gap-8 border-y border-[#1c1a17]/10 py-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-12">
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-[#efe9df]">
        {product.image ? (
          <Image src={product.image} alt={`${silhouette.name}, ${product.colors.join(", ")}`} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-contain" />
        ) : null}
      </Link>
      <div>
        <p className="text-[11px] tracking-[0.18em] text-[#B03236] uppercase">{silhouette.role}</p>
        <h3 id={`${silhouette.id}-name`} className="ms-title mt-3">
          {silhouette.name}
        </h3>
        <p className="mt-1 font-serif text-lg text-[#1c1a17]/80">{silhouette.line}</p>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#1c1a17]/70">{silhouette.body}</p>
        {product.priceUsd ? (
          <p className="mt-5 font-serif text-3xl tabular-nums">
            {"$" + product.priceUsd.toLocaleString("en-US")}
            <span className="ml-3 align-middle font-sans text-[12px] tracking-[0.12em] text-[#1c1a17]/55 uppercase">Made to Order</span>
          </p>
        ) : null}
        <Link href={href} className="ms-cta mt-7 bg-[#1c1a17] text-[#f5f0e8] transition-opacity hover:opacity-85">
          Order the 1101
        </Link>
      </div>
    </article>
  );
}

export function SignatureFootwear() {
  const t = copy.home.footwear;
  return (
    <section id="footwear" className="scroll-mt-24 border-t border-[#1c1a17]/10 bg-[#f7f7f5] text-[#1c1a17]" aria-labelledby="footwear-heading">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="max-w-2xl">
          <p className="ms-kicker">{t.eyebrow}</p>
          <h2 id="footwear-heading" className="ms-display mt-4">
            {t.heading}
          </h2>
          <p className="ms-lede mt-5">{t.body}</p>
        </div>
        {AVAILABLE_FOOTWEAR.map((s) => (
          <Available key={s.id} silhouette={s} />
        ))}
        <p className="mt-12 text-[11px] tracking-[0.18em] text-[#1c1a17]/55 uppercase">{t.newHeading}</p>
        <div className="mt-6 grid gap-12 md:grid-cols-2 md:gap-10">
          {SILHOUETTES.map((s, index) => {
            const editions = editionsOf(s);
            return (
              <article key={s.id} aria-labelledby={`${s.id}-name`} className="flex flex-col">
                <Reference editions={editions} name={s.name} />
                <p className="mt-6 text-[11px] tracking-[0.18em] text-[#1c1a17]/55 uppercase">
                  {String(index + 1).padStart(2, "0")} · {s.role} · {t.status}
                </p>
                <h3 id={`${s.id}-name`} className="ms-title mt-3">
                  {s.name}
                </h3>
                <p className="mt-1 font-serif text-lg text-[#1c1a17]/80">{s.line}</p>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#1c1a17]/70">{s.body}</p>
                <div className="mt-6 space-y-5">
                  {editions.map((p) => (
                    <div key={p.id} className="border-t border-[#1c1a17]/10 pt-4">
                      {editions.length > 1 ? <p className="text-[13px] tracking-[0.06em]">{p.name.replace(`${s.name} — `, "")}</p> : null}
                      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2" aria-label={`${p.name} colourways`}>
                        {p.colors.map((c) => (
                          <Swatch key={c} color={c} />
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
                  <Link href={enquiryHref(editions[0])} className="ms-cta bg-[#1c1a17] text-[#f5f0e8] transition-opacity hover:opacity-85">
                    {t.action}
                  </Link>
                  <Link href={catalogueHref(editions[0].id)} className="border-b border-[#1c1a17]/40 pb-1 text-[14px]">
                    {t.secondary}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-10 text-[13px] text-[#1c1a17]/55">{t.note}</p>
      </div>
    </section>
  );
}
