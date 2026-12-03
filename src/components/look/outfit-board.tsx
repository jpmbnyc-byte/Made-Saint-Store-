import Image from "next/image";
import type { HouseProduct } from "@/lib/house-catalogue";
import { SLOTS, imageFor, isRendered, type SlotId } from "@/lib/look-builder";

export type BoardPiece = { slot: SlotId; product: HouseProduct; color: string };

/**
 * The client's outfit, laid flat on ivory: the top layers on the left, the trouser full
 * length on the right, the runners at its foot. Each garment carries the number it has in
 * the list beside it. Used live in the builder and for every saved look in My Closet.
 */
export function OutfitBoard({
  pieces,
  title,
  variant = "hero",
  onPick,
  active,
}: {
  pieces: BoardPiece[];
  title?: string;
  variant?: "hero" | "card";
  onPick?: (slot: SlotId) => void;
  active?: SlotId;
}) {
  const by = Object.fromEntries(pieces.map((p) => [p.slot, p])) as Partial<Record<SlotId, BoardPiece>>;
  const hero = variant === "hero";
  const top = by.layer ?? by.knit;
  const second = by.layer ? by.knit : undefined;
  const rendered = pieces.filter((p) => isRendered(p.product, p.color));

  // Positions as percentages of a 4:5 frame
  const cells: { piece?: BoardPiece; box: [number, number, number, number]; z: number }[] = [
    { piece: top, box: second ? [5, 5, 56, 46] : [6, 10, 56, 56], z: 2 },
    { piece: second, box: [6, 49, 52, 44], z: 3 },
    { piece: by.trouser, box: [55, 6, 40, 74], z: 1 },
    { piece: by.runner, box: [58, 77, 38, 19], z: 4 },
  ];
  const numberOf = (slot: SlotId) => SLOTS.find((s) => s.id === slot)!.number;

  return (
    <figure className={hero ? "mx-auto w-full lg:max-w-[min(100%,calc((100vh-11rem)*0.8))]" : ""}>
      {hero ? (
        <div className="flex items-baseline justify-between border-b border-[#1c1a17]/15 pb-2 text-[10px] tracking-[0.34em] text-[#1c1a17]/70 uppercase">
          <span>MADE SAiNT · Your look</span>
          <span className="tabular-nums">{title ?? ""}</span>
        </div>
      ) : null}
      <div className={`relative aspect-[4/5] w-full overflow-hidden bg-[#faf8f4] ${hero ? "mt-3" : ""} shadow-[inset_0_0_0_1px_rgba(28,26,23,0.08)]`}>
        {pieces.length === 0 ? (
          <p className="absolute inset-0 flex items-center justify-center px-10 text-center font-serif text-[1.4rem] text-[#1c1a17]/45 italic">
            Choose a piece to begin.
          </p>
        ) : null}
        {cells.map(({ piece, box, z }, i) => {
          if (!piece) return null;
          const src = imageFor(piece.product, piece.color);
          if (!src) return null;
          const [left, topPct, w, h] = box;
          const n = numberOf(piece.slot);
          const style = { left: `${left}%`, top: `${topPct}%`, width: `${w}%`, height: `${h}%`, zIndex: z };
          const body = (
            <>
              <Image
                key={src}
                src={src}
                alt={`${piece.product.name} in ${piece.color}`}
                fill
                sizes={hero ? "(min-width: 1024px) 26vw, 60vw" : "(min-width: 1024px) 16vw, 40vw"}
                className="animate-[msfade_600ms_ease] object-contain drop-shadow-[0_10px_14px_rgba(28,26,23,0.12)]"
              />
              {hero ? (
                <span className={`absolute -top-1 -left-1 text-[10px] tabular-nums tracking-[0.2em] transition-colors ${active === piece.slot ? "text-[#a3262b]" : "text-[#1c1a17]/55"}`}>{n}</span>
              ) : null}
            </>
          );
          return onPick ? (
            <button
              key={`${piece.slot}-${i}`}
              type="button"
              onClick={() => onPick(piece.slot)}
              aria-label={`${n} ${piece.product.name}, ${piece.color}. Change`}
              className="group absolute transition-transform duration-500 hover:scale-[1.02] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#a3262b]"
              style={style}
            >
              {body}
            </button>
          ) : (
            <div key={`${piece.slot}-${i}`} className="absolute" style={style}>
              {body}
            </div>
          );
        })}
      </div>
      {hero && rendered.length ? (
        <figcaption className="mt-3 text-[11px] leading-relaxed text-[#1c1a17]/55">
          {rendered.map((p) => `${p.product.name} in ${p.color}`).join(", ")} {rendered.length === 1 ? "is" : "are"} rendered digitally from the house photograph. The finished colour is confirmed with a fabric swatch.
        </figcaption>
      ) : null}
    </figure>
  );
}
