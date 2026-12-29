import Image from "next/image";
import Link from "next/link";

/**
 * Editorial category navigation. Every image is a checked-in Made Saint asset,
 * so this section makes no calls to the image-generation pipeline.
 * Destinations match collection anchors, except Footwear which has its own gallery.
 */
const EDITORIAL_CATEGORIES = [
  {
    title: "Tailoring",
    href: "/collection#leisure-tailoring",
    src: "/editorial/tonal/launch/made-saint-single-breasted-leisure-jacket-patch-pockets-carbon-worn-set.webp",
    alt: "A man in a made-to-order carbon suit with patch pockets and a pleated trouser",
    position: "center 24%",
  },
  {
    title: "Knitwear",
    href: "/collection#knitwear",
    src: "/home/made-saint-striped-open-weave-knitted-polo-navy-worn-2.webp",
    alt: "A man in a striped navy cashmere and mohair knitted polo",
    position: "center 19%",
  },
  {
    title: "Trousers",
    href: "/collection#trousers",
    src: "/house-products/carrot/made-saint-carrot-fit-pleated-trouser-turn-ups-navy-front-worn.webp",
    alt: "Navy carrot-fit pleated trouser with turn-ups, worn with loafers",
    position: "center 20%",
  },
  {
    title: "Outerwear",
    href: "/collection#outerwear",
    src: "/editorial/tonal/launch/made-saint-gabriel-zip-denim-jacket-washed-indigo-worn.webp",
    alt: "A man in the washed indigo Saint Gabriel zip denim jacket",
    position: "center 20%",
  },
  {
    title: "Footwear",
    href: "/shop",
    src: "/home/tile-1101.webp",
    alt: "Navy and ivory 1101 runner sneaker, close view of the laces and wave panels",
    position: "center",
  },
  {
    title: "Accessories",
    href: "/collection#accessories",
    src: "/house-products/launch/made-saint-suede-crescent-sling-bag-butter-front.webp",
    alt: "Butter yellow suede crescent sling bag",
    position: "center",
  },
] as const;

export function EditorialCategoryGrid() {
  return (
    <section aria-labelledby="editorial-categories-heading" className="bg-[#f5f0e8] py-12 text-[#1c1a17] md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-9">
          <div>
            <h2 id="editorial-categories-heading" className="mt-2 font-serif text-[clamp(2rem,3vw,3.5rem)] leading-none tracking-[-0.035em]">
              Shop by category
            </h2>
          </div>
          <Link href="/collection" className="inline-flex min-h-11 items-center gap-2 border-b border-[#1c1a17]/60 text-sm hover:border-[#B03236] hover:text-[#B03236]">
            View all pieces <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-[4px] md:grid-cols-3 md:gap-[6px]">
          {EDITORIAL_CATEGORIES.map((category) => (
            <li key={category.title} className="min-w-0">
              <Link
                href={category.href}
                aria-label={`Shop ${category.title}`}
                className="group relative block aspect-[4/5] overflow-hidden bg-[#d9d2c7] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B03236]"
              >
                <Image
                  src={category.src}
                  alt={category.alt}
                  fill
                  sizes="(min-width: 1440px) 472px, (min-width: 768px) 33vw, 50vw"
                  style={{ objectPosition: category.position }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none"
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-3 sm:p-5 lg:p-7">
                  <span className="font-serif text-[clamp(1.25rem,2.5vw,2.4rem)] leading-[1.02] tracking-[-0.025em]">
                    {category.title}
                  </span>
                  <span className="flex items-center gap-2 text-[11px] font-medium tracking-[0.04em] sm:text-[13px]">
                    {category.title === "Footwear" ? "Explore footwear" : "Explore collection"} <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none">→</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
