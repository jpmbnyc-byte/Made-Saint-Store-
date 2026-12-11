"use client";

import { useCloset } from "@/components/line/store";
import { addPiece, hasPiece } from "@/lib/closet";

/** "+ Add to look": saves a collection piece and colour to My Closet on this browser. */
export function AddToLook({ productId, color, size = "" }: { productId: string; color: string; size?: string }) {
  const closet = useCloset();
  const saved = hasPiece(closet.data, { productRef: productId, color, size, lookId: "home" });
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => {
        if (saved) return;
        closet.commit(addPiece(closet.data, { productRef: productId, kind: "house", color, size, lookId: "home" }, new Date().toISOString()));
      }}
      className="mt-1 text-[13px] text-[#a3262b] underline-offset-4 hover:underline"
    >
      {saved ? "✓ In your Closet" : "+ Add to look"}
    </button>
  );
}
