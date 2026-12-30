"use client";

import { imageAlt } from "@/lib/image-words";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MeasureCard } from "@/components/house/measure-card";
import { KildareFilm } from "@/components/house/kildare-film";
import { type collectionSet, toneSlug, pieceHrefInSet, setEnquiryHref } from "@/lib/collection-sets";
import { saintFoldFitHref } from "@/lib/house-catalogue";
import { formatCollectionPrice } from "@/lib/launch-assortment";

type Set = NonNullable<ReturnType<typeof collectionSet>>;

export function SetSelection({ set }: { set: Set }) {
  const [sizes, setSizes] = useState(["", ""]);
  return (
    <div>
      {set.id === "kildare" && <KildareFilm key={set.color} slug={toneSlug(set.color)} />}
      <h2 className="ms-title">Pieces in this set</h2>
      <ol className="mt-3 divide-y divide-[#1c1a17]/15 border-y border-[#1c1a17]/15">
        {set.pieces.map((piece, index) => {
          const size = sizes[index];
          const pieceHref = pieceHrefInSet(piece.id, set.color, size);
          const fitHref = piece.hasFitGuide ? undefined : `${pieceHref}#product-selection`;
          const enquiry = new URLSearchParams({ house: piece.id, color: set.color, ...(size.trim() ? { size: size.trim() } : {}) });
          return (
            <li key={piece.id} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 py-5 min-[420px]:grid-cols-[6rem_minmax(0,1fr)]">
              <Link href={pieceHref} aria-label={`View ${piece.name}`} className="relative block aspect-[4/5] bg-[#eae2d7]">
                {piece.image && <Image src={piece.image} alt={imageAlt(piece, set.color, "Front")} fill sizes="96px" className="object-contain" />}
              </Link>
              <div>
                <h3 className="font-serif text-2xl leading-tight"><Link href={pieceHref} className="hover:underline">{piece.name}</Link></h3>
                <p className="mt-1 text-sm">{piece.price === undefined ? "Price on enquiry" : formatCollectionPrice(piece.price)}</p>
                <label className="mt-3 block text-sm">
                  {piece.label} size or fit preference
                  <input value={size} maxLength={60} autoComplete="off"
                    placeholder={index === 0 ? "e.g. 42, longer sleeve" : "e.g. W34, L32"}
                    onChange={(event) => {
                      const value = event.currentTarget.value;
                      setSizes((previous) => previous.map((entry, i) => i === index ? value : entry));
                    }}
                    className="mt-1 block min-h-11 w-full border border-[#1c1a17]/25 bg-transparent px-3 text-base" />
                </label>
                <div className="mt-2 flex flex-wrap gap-x-4 text-sm">
                  <Link href={`/wardrobe?${enquiry}#introduction`} className="inline-flex min-h-11 items-center underline underline-offset-4">Request {piece.label.toLowerCase()}</Link>
                  {fitHref && <Link href={fitHref} className="inline-flex min-h-11 items-center underline underline-offset-4">Fit guidance</Link>}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      {set.pieces.every((piece) => piece.hasFitGuide) && <MeasureCard href={saintFoldFitHref("saint-fold-set", set.color, "")} count="Seven" />}
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
        <p className="text-sm">Jacket and trouser</p>
        <p className="font-serif text-3xl">{set.total === undefined ? "On enquiry" : formatCollectionPrice(set.total)}</p>
      </div>
      <Link href={setEnquiryHref(set, sizes)} className="mt-4 flex min-h-14 items-center justify-center bg-[#B03236] px-5 text-center text-sm text-white hover:bg-[#872027]">Request both pieces</Link>
      <p className="mt-3 text-sm text-[#1c1a17]/70">Size and delivery are confirmed before you place an order.</p>
    </div>
  );
}
