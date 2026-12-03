import Image from "next/image";
import Link from "next/link";
import { AddToLook } from "@/components/house/add-to-look";
import { catalogueHref, houseProductById } from "@/lib/house-catalogue";

const CATEGORIES = [
  { title: "Trousers", action: "Find your line", href: "/collection#trousers", src: "/home/tile-trousers.webp", alt: "Pleats and waistband of a forest wool column trouser" },
  { title: "Knitwear", action: "Add a layer", href: "/collection#knitwear", src: "/home/tile-knit.webp", alt: "Open-knit rugby texture in navy with red and teal stripes" },
  { title: "1101 Runner", action: "Explore the colours", href: "/shop#1101", src: "/home/tile-1101.webp", alt: "Navy leather 1101 runner with ivory wave panels" },
];

/** Three visual entry points into the collection. */
export function CategoryBand() {
  return (
    <section id="shop-by-category" className="scroll-mt-24 border-b border-[#ddd6ce]" aria-labelledby="category-heading">
      <div className="mx-auto max-w-[1320px] px-5 py-10 sm:px-8 md:py-16 xl:px-12">
        <h2 id="category-heading" className="font-serif text-4xl tracking-tight">Shop by category</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-3">
          {CATEGORIES.map((c) => (
            <li key={c.title}>
              <Link href={c.href} className="group block border border-[#ddd6ce] bg-[#fffdfa]">
                <span className="relative block aspect-[45/32] overflow-hidden bg-[#e9e1d5]">
                  <Image src={c.src} alt={c.alt} fill sizes="(min-width: 640px) 31vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </span>
                <span className="block border-t border-[#ddd6ce] p-5">
                  <span className="block font-serif text-[1.75rem] leading-none">{c.title}</span>
                  <span className="mt-2 block text-sm text-[#812427] group-hover:underline">{c.action}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Colour story: copy on the left, the petrol velour set on a butter panel on the right. */
export function ColourEdit() {
  return (
    <section className="overflow-hidden bg-[#ebe3d6] text-[#1c1a17]" aria-labelledby="colour-heading">
      <div className="mx-auto grid max-w-[1440px] items-center md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="px-5 py-14 md:px-12 md:py-0">
          <h2 id="colour-heading" className="font-serif text-[clamp(2.6rem,1.8rem+3vw,4.5rem)] leading-[1.02] tracking-[-0.02em]">
            A little colour.
            <br />A clear intention.
          </h2>
          <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-[#1c1a17]/75">
            Petrol velour with rust piping.
            <br />
            Set against the everyday wardrobe.
          </p>
          <Link href="/wardrobe/capsules/weekend-residence" className="mt-8 inline-flex items-center gap-2 border-b border-[#a3262b] pb-1 font-serif text-[17px] text-[#a3262b]">
            Explore the colour edit <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="relative">
          <span className="absolute inset-y-0 right-0 w-[38%] bg-[#e7cf86]" aria-hidden />
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[620px]">
            <Image
              src="/home/colour-petrol-velour.webp"
              alt="A man in a petrol velour track jacket with rust piping and a crest, hands in pockets"
              fill
              sizes="(min-width: 768px) 46vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const PIECES = [
  { id: "made-saint-jeans", color: "Oxblood", label: "MADE SAiNT Jeans / Oxblood", src: "/home/card-jeans.webp" },
  { id: "smooth-turtleneck", color: "Light Grey", label: "Smooth Turtleneck / Light Grey", src: "/home/card-turtleneck.webp" },
  { id: "1101-runner", color: "Navy", label: "1101 Runner / Navy", src: "/home/card-1101.webp" },
  { id: "saint-fold-jacket", color: "Ivory Oxblood", label: "Saint Fold Jacket / Ivory Oxblood", src: "/home/card-saint-fold-jacket.webp" },
];

/** Four collection pieces as one outfit: trouser, knit, runner, layer. Each can be saved to the Closet. */
export function PiecesTogether() {
  return (
    <section className="bg-[#f3ede4] text-[#1c1a17]" aria-labelledby="pieces-heading">
      <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="pieces-heading" className="font-serif text-[clamp(2rem,1.5rem+2vw,3.25rem)] tracking-[-0.02em]">
            Pieces that work together.
          </h2>
          <Link href="/collection" className="border-b border-[#a3262b] pb-0.5 font-serif text-[16px] text-[#a3262b]">
            View the collection <span aria-hidden>→</span>
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PIECES.map((piece) => {
            const product = houseProductById(piece.id);
            if (!product) return null;
            return (
              <li key={piece.id}>
                <Link href={catalogueHref(piece.id)} className="group block">
                  <span className="relative block aspect-[4/5] overflow-hidden bg-[#e6ddd0]">
                    <Image
                      src={piece.src}
                      alt={`${product.name} in ${piece.color}`}
                      fill
                      sizes="(min-width: 1024px) 23vw, 46vw"
                      className="object-contain p-[9%] transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="mt-3 block text-[15px]">{piece.label}</span>
                </Link>
                <AddToLook productId={piece.id} color={piece.color} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Red band into the Closet. */
export function MakeItYourLook() {
  return (
    <section className="bg-[#a3262b] text-[#f5f0e8]" aria-labelledby="your-look-heading">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <h2 id="your-look-heading" className="font-serif text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] italic">
          Make it your look.
        </h2>
        <p className="text-[15px] leading-relaxed md:border-l md:border-[#f5f0e8]/40 md:pl-8">
          Save a piece. Add a layer.
          <br />
          Build your wardrobe.
        </p>
        <div className="flex flex-wrap items-center gap-5 self-start md:self-auto">
          <Link href="/look" className="inline-flex h-12 items-center border border-[#f5f0e8] px-6 text-[12px] tracking-[0.2em] uppercase transition-colors hover:bg-[#f5f0e8] hover:text-[#a3262b]">
            Build your look <span aria-hidden className="ml-2">→</span>
          </Link>
          <Link href="/closet" className="border-b border-[#f5f0e8]/60 pb-0.5 text-[14px]">My Closet</Link>
        </div>
      </div>
    </section>
  );
}
