import Image from "next/image";
import Link from "next/link";
import { copy } from "@/lib/copy";
import { HOUSE_CATEGORIES, HOUSE_PRODUCTS, catalogueHref, categoryAnchor } from "@/lib/house-catalogue";

/** Category index from the house catalogue, with the pieces that already have approved imagery. */
export function HomeCollection() {
  const t = copy.home.collection;
  const pictured = ["column-trouser", "saint-fold-jacket"]
    .map((id) => HOUSE_PRODUCTS.find((p) => p.id === id))
    .filter((p) => p?.image);
  return (
    <section className="border-t border-[#1c1a17]/10 bg-[#f2eee8] text-[#1c1a17]" aria-labelledby="collection-heading">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-14 md:px-8 md:py-24">
        <div>
          <p className="ms-kicker">{t.eyebrow}</p>
          <h2 id="collection-heading" className="ms-display mt-4">
            {t.heading}
          </h2>
          <p className="ms-lede mt-5 max-w-md">{t.body}</p>
          <ul className="mt-8 border-b border-[#1c1a17]/10">
            {HOUSE_CATEGORIES.map((c) => {
              const count = HOUSE_PRODUCTS.filter((p) => p.category === c).length;
              return (
                <li key={c} className="border-t border-[#1c1a17]/10">
                  <Link href={`/collection#${categoryAnchor(c)}`} className="flex items-baseline justify-between py-3 font-serif text-xl transition-opacity hover:opacity-70">
                    <span>{c}</span>
                    <span className="font-sans text-[12px] text-[#1c1a17]/50">
                      {count} {count === 1 ? "piece" : "pieces"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/collection" className="ms-cta mt-8 bg-[#1c1a17] text-[#f5f0e8] transition-opacity hover:opacity-85">
            {t.action}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 self-start">
          {pictured.map((p) =>
            p ? (
              <Link key={p.id} href={catalogueHref(p.id)} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#e9e3d8]">
                  <Image src={p.image!} alt={`${p.name}`} fill sizes="(min-width: 768px) 28vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
                <p className="mt-3 font-serif text-lg">{p.name}</p>
                <p className="text-[12px] tracking-[0.08em] text-[#1c1a17]/55">{p.category}</p>
              </Link>
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}
