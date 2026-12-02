import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { seriesHref } from "@/lib/business";

export function ShopHeader({ status }: { status?: string }) {
  return (
    <>
      <SiteHeader showBanner={!status} />
      {status ? (
        <div className="bg-[#1c1a17] px-4 py-2 text-center text-[11px] tracking-[0.18em] text-[#f6f4ef] uppercase">
          {status}
        </div>
      ) : null}
      <nav
        aria-label="Footwear archive series"
        className="border-b border-[#1c1a17]/08 bg-[#f5f0e8] px-4 py-2 md:px-8"
      >
        <div className="mx-auto flex max-w-[1440px] gap-4 overflow-x-auto text-[11px] tracking-[0.16em] uppercase [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <Link href="/shop" className="inline-flex h-10 shrink-0 items-center text-[#1c1a17]/50 hover:text-[#B03236]">
            Archive
          </Link>
          <Link href={seriesHref("0106")} className="inline-flex h-10 shrink-0 items-center hover:text-[#B03236]">
            0106
          </Link>
          <Link href={seriesHref("1101")} className="inline-flex h-10 shrink-0 items-center hover:text-[#B03236]">
            1101
          </Link>
          <Link href={seriesHref("1213")} className="inline-flex h-10 shrink-0 items-center hover:text-[#B03236]">
            1213
          </Link>
          <Link href={seriesHref("0929")} className="inline-flex h-10 shrink-0 items-center hover:text-[#B03236]">
            0929
          </Link>
          <Link href="/pieces" className="inline-flex h-10 shrink-0 items-center hover:text-[#B03236]">
            The Looks
          </Link>
          <Link href="/shop#faq" className="inline-flex h-10 shrink-0 items-center hover:text-[#B03236]">
            Care
          </Link>
        </div>
      </nav>
    </>
  );
}

export function ShopFooter() {
  return <SiteFooter />;
}
