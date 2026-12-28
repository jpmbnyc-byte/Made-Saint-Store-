import { BrooklynLook } from "@/components/house/brooklyn-look";
import type { Metadata } from "next";
import { PageIntro } from "@/components/house/page-intro";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { WARDROBE_LOOKS, lookHref, piecesForLook, setHrefForLook } from "@/lib/pieces";

export const metadata: Metadata = {
  title: "Complete Looks, Made to Order",
  description: "Whole outfits that work together: tailoring, knitwear, trousers and shoes. Request a look as shown, or change the cloth, colour and fit.",
  alternates: { canonical: "/pieces" },
};


/** The Looks: one photograph per complete look. Pieces, prices and the request are on each look's page. */
export default function TheLooksPage() {
  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#1c1a17]">
      <SiteHeader active="pieces" />

      <main>
        <PageIntro
          title="The Looks"
          description="Whole outfits, already worked out. Take one as it is, or change the cloth, the colour or the fit."
          links={[{ href: "/look/edit", label: "Have one composed for you" }]}
        />

        <ul className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-3 gap-y-8 px-4 md:grid-cols-3 md:gap-x-5 md:gap-y-12 md:px-8">
          {WARDROBE_LOOKS.map((look, index) => {
            const pieces = piecesForLook(look);
            return (
              <li key={look.slug} id={look.slug} className="scroll-mt-32">
                <Link href={setHrefForLook(look) ?? lookHref(look.slug)} className="group block">
                  <span className="relative block aspect-[3/4] overflow-hidden bg-[#ebe6dc]">
                    <Image src={look.image} alt={look.alt} fill sizes="(min-width: 768px) 32vw, 48vw" priority={index < 2} className="object-cover object-top" />
                  </span>
                  <h2 className="mt-3 font-serif text-[1.3rem] leading-tight group-hover:underline underline-offset-4 md:text-3xl">{look.title}</h2>
                </Link>
                <p className="mt-1 text-[13px] leading-snug text-[#1c1a17]/75 md:text-[15px]">{pieces.map((piece) => piece.name).join(", ")}</p>
              </li>
            );
          })}
        </ul>
        <div className="mt-14 md:mt-24"><BrooklynLook expanded /></div>
      </main>
      <SiteFooter />
    </div>
  );
}
