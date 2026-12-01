import Link from "next/link";

/** Shown in place of ordering on an archived runner. No size, price or payment. */
export function ArchiveNotice({ productName }: { productName: string }) {
  const interest = `/wardrobe?${new URLSearchParams({ note: `Interest in the archived ${productName}` }).toString()}#introduction`;
  return (
    <div>
      <p className="text-[11px] tracking-[0.18em] uppercase">From the archive</p>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#75695d]">
        This colourway belongs to a previous design series. It is kept here for its design history and is not
        currently offered. The current footwear collection is Saint Fold and 0101 Genesis.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href="/collection#footwear" className="inline-flex h-12 items-center bg-[#352a23] px-6 text-[13px] text-[#f6f2eb] transition-opacity hover:opacity-85">
          View current footwear
        </Link>
        <Link href={interest} className="border-b border-[#352a23]/40 pb-1 text-[14px]">
          Register interest in this design
        </Link>
      </div>
    </div>
  );
}
