import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { seriesHref } from "@/lib/business";

const footwearLinks = [
  { href: "/shop", label: "Footwear" },
  { href: seriesHref("1101"), label: "1101 Runners" },
  { href: "/collection#footwear", label: "Saint Fold & Genesis" },
  { href: "/pieces", label: "The Looks" },
  { href: "/shop#faq", label: "Care & Fit" },
];

export function ShopHeader({ status }: { status?: string }) {
  return (
    <>
      <SiteHeader bannerMessage={status} />
      <nav
        aria-label="Footwear navigation"
        className="border-b border-[#1c1a17]/15 bg-[#eee7db] px-4 py-2 md:px-8"
      >
        <ul className="mx-auto flex max-w-[1440px] flex-wrap gap-x-5 gap-y-0 font-sans md:gap-x-8">
          {footwearLinks.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} aria-current={status && href === "/shop" ? "page" : undefined}
                className="inline-flex min-h-11 items-center gap-1.5 text-[13px] hover:text-[#9b2930] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b2930] aria-[current=page]:font-semibold aria-[current=page]:text-[#9b2930]">
                {label} <ArrowUpRight size={13} aria-hidden="true" className="text-[#9b2930]" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export function ShopFooter() {
  return <SiteFooter />;
}
