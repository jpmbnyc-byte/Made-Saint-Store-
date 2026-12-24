"use client";

import Link from "next/link";
import { useCloset } from "@/components/line/store";
import { hasPiece, saveMixedLook } from "@/lib/closet";
import { INTEGRATED_LOOK_ID, LOOK_JEANS, LOOK_JERSEY } from "@/lib/integrated-denim";
import styles from "./denim-edit.module.css";

export function SaveIntegratedLook() {
  const closet = useCloset();
  const pieces = [
    { ref: LOOK_JERSEY.ref, color: LOOK_JERSEY.color, kind: "line" as const },
    { ref: LOOK_JEANS.id, color: LOOK_JEANS.color, kind: "house" as const },
  ];
  const saved = pieces.every(({ ref, color }) => hasPiece(closet.data, { productRef: ref, color, size: "", lookId: INTEGRATED_LOOK_ID }));

  return (
    <div>
      {saved ? (
        <Link href={`/closet?group=look-${INTEGRATED_LOOK_ID}#saved-looks`} className={styles.outlineButton}>Saved · View Closet</Link>
      ) : (
        <button
          type="button"
          className={styles.darkButton}
          onClick={() => closet.commit(saveMixedLook(closet.data, { slug: INTEGRATED_LOOK_ID, title: "Look 03 · Oxblood Sash", pieces }, new Date().toISOString()))}
        >
          Save Look
        </button>
      )}
      <p role="status" className={closet.warning ? "mt-2 text-sm" : "sr-only"}>{closet.warning || (saved ? "Look 03 saved to Closet" : "")}</p>
    </div>
  );
}
