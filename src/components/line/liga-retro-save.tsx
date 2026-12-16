"use client";

import Link from "next/link";
import { Bookmark, Check } from "lucide-react";
import { useCloset } from "@/components/line/store";
import { hasPiece, saveMixedLook } from "@/lib/closet";
import type { LigaRetroLook } from "@/lib/liga-retro";

export function LigaRetroSave({ look }: { look: LigaRetroLook }) {
  const closet = useCloset();
  const lookId = look.closetId;
  const pieces = [
    { ref: "R068", color: look.color, kind: "line" as const },
    { ref: "made-saint-jeans", color: look.wash, kind: "house" as const },
    { ref: look.runnerId, color: look.runnerColor, kind: "runner" as const },
  ];
  const saved = pieces.every(({ ref, color }) => hasPiece(closet.data, { productRef: ref, color, size: "", lookId }));

  function save() {
    closet.commit(saveMixedLook(closet.data, { slug: lookId, title: `Liga Roma · Look ${look.number}`, pieces }, new Date().toISOString()));
  }

  return (
    <div>
      {saved ? (
        <Link href={`/closet?group=look-${lookId}#saved-looks`} className="inline-flex min-h-12 items-center gap-3 border border-[#1c1a17] px-5 text-xs font-medium tracking-widest uppercase">
          <Check size={16} aria-hidden="true" /> Saved · View Closet
        </Link>
      ) : (
        <button type="button" onClick={save} className="inline-flex min-h-12 cursor-pointer items-center gap-3 bg-[#1c1a17] px-5 text-xs font-medium tracking-widest text-white uppercase hover:bg-[#493d33]">
          <Bookmark size={16} aria-hidden="true" /> Save look to Closet
        </button>
      )}
      <span role="status" className="sr-only">{saved ? `Look ${look.number} saved to Closet` : ""}</span>
      {closet.warning && <p role="status" className="mt-2 text-sm text-[#8b2e31]">{closet.warning}</p>}
    </div>
  );
}
