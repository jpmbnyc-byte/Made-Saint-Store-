import Link from "next/link";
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
        className="border-b border-[#1c1a17]/15 bg-[#f5f0e8] px-4 md:px-8"
      >
        <ul className="mx-auto flex max-w-[1440px] gap-5 overflow-x-auto font-sans md:gap-8">
          {footwearLinks.map(({ href, label }) => (
            <li key={href} className="shrink-0">
              <Link href={href} aria-current={status && href === "/shop" ? "page" : undefined}
                className="inline-flex min-h-11 items-center gap-1.5 text-[13px] hover:text-[#9b2930] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#9b2930] aria-[current=page]:font-semibold aria-[current=page]:text-[#9b2930]">
                {label}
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
