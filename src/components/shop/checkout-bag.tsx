"use client";

import { cutoutFor } from "@/lib/footwear-cutouts";
import Link from "next/link";
import { useMemo } from "react";
import { useBag } from "@/components/line/store";
import { removeBagItem } from "@/lib/closet";
import { isArchived, productById, runnerHref } from "@/lib/business";
import { lineByRef } from "@/lib/line";
import { customerName } from "@/lib/line-shop";

export function CheckoutBag() {
  const bag = useBag();

  const rows = useMemo(() => {
    return bag.data.items.map((item) => {
      const kind = item.kind ?? "runner";
      const runner = kind === "runner" ? productById(item.productId) : null;
      const line = kind === "line" ? lineByRef(item.productId) : null;
      const label = runner?.name ?? (line ? customerName(line) : item.productId);
      const href = runner ? runnerHref(runner.id) : line ? `/line/${line.ref.toLowerCase()}` : "/collection";
      const archived = runner ? isArchived(runner) : false;
      return { item, kind, label, href, archived, image: runner ? cutoutFor(runner.image) : null };
    });
  }, [bag.data.items]);

  const enquiry = `/wardrobe?${new URLSearchParams({
    note: rows.map((row) => `${row.label}${row.item.size ? ` (${row.item.size})` : ""}${row.archived ? ", archive" : ""}`).join("; "),
  }).toString()}#introduction`;

  if (rows.length === 0) {
    return (
      <div className="mt-12 border border-[#1c1a17]/12 bg-white/40 p-8">
        <p className="text-[15px] leading-relaxed text-[#1c1a17]/75">Your selection is empty.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/collection" className="inline-flex h-12 items-center bg-[#1c1a17] px-5 text-[11px] tracking-[0.16em] text-[#f5f0e8] uppercase">
            Explore the collection
          </Link>
          <Link href="/wardrobe" className="inline-flex h-12 items-center border border-[#1c1a17] px-5 text-[11px] tracking-[0.16em] uppercase">
            Private Wardrobe
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-12 space-y-10">
      <ul className="divide-y divide-[#1c1a17]/10 border-y border-[#1c1a17]/10">
        {rows.map((row) => (
          <li key={`${row.kind}-${row.item.productId}-${row.item.size}-${row.item.color ?? ""}`} className="flex flex-wrap items-center gap-4 py-5">
            {row.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={row.image} alt="" className="h-20 w-20 object-contain" />
            ) : (
              <span className="inline-flex h-20 w-20 items-center justify-center bg-[#efefed] text-[10px] tracking-[0.14em] uppercase text-[#1c1a17]/45">
                {row.kind}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <Link href={row.href} className="font-serif text-[1.25rem] leading-tight hover:opacity-70">
                {row.label}
              </Link>
              <p className="mt-1 text-[12px] text-[#1c1a17]/60">
                {row.item.size ? `Preferred size ${row.item.size}` : "Size confirmed in your proposal"}
                {row.item.color ? ` · ${row.item.color}` : ""}
                {row.archived ? " · Archive study, not currently offered" : ""}
              </p>
            </div>
            <button
              type="button"
              className="text-[11px] tracking-[0.14em] uppercase text-[#B03236]"
              onClick={() => bag.commit(removeBagItem(bag.data, row.item.productId, row.item.size, row.kind, row.item.color ?? ""))}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <section className="space-y-4 border border-[#1c1a17]/12 bg-white/50 p-6">
        <h2 className="font-serif text-2xl">Request a proposal</h2>
        <p className="text-[14px] leading-relaxed text-[#1c1a17]/70">
          Send your selection to Client Services. Size, colour, total price and estimated delivery are confirmed in
          your proposal before any payment. Archive studies are noted as interest only.
        </p>
        <Link href={enquiry} className="inline-flex h-12 items-center bg-[#1c1a17] px-5 text-[11px] tracking-[0.16em] text-[#f5f0e8] uppercase">
          Request a proposal
        </Link>
      </section>
    </div>
  );
}
