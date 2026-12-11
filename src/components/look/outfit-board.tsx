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
  const layerImage = by.layer ? imageFor(by.layer.product, by.layer.color) : undefined;
  const sharedSet = layerImage && by.trouser && by.layer?.color === by.trouser.color
    && by.layer.product.pairWith === by.trouser.product.id
    && layerImage === imageFor(by.trouser.product, by.trouser.color) ? layerImage : undefined;
  const sharedAlt = sharedSet && by.layer && by.trouser
    ? `${by.layer.product.name} and ${by.trouser.product.name} in ${by.layer.color}, worn together` : "";

  // Positions as percentages of a 4:5 frame
  const cells: { piece?: BoardPiece; box: [number, number, number, number]; z: number }[] = pieces.length === 1 ? [
    { piece: pieces[0], box: [9, 8, 82, 84], z: 1 },
  ] : sharedSet ? [
    { piece: by.knit, box: [67, 10, 29, 44], z: 1 },
    { piece: by.runner, box: [67, 59, 29, 27], z: 2 },
  ] : [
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
        {sharedSet && (
          <div className={`absolute inset-y-0 left-0 ${by.knit || by.runner ? "w-2/3" : "w-full"}`}>
            <Image src={sharedSet} alt={sharedAlt} fill sizes={hero ? "(min-width: 1024px) 42vw, 100vw" : "(min-width: 1024px) 30vw, 90vw"} className="object-contain" />
          </div>
        )}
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
                sizes={pieces.length === 1 ? "(min-width: 1024px) 38vw, 82vw" : hero ? "(min-width: 1024px) 26vw, 60vw" : "(min-width: 1024px) 16vw, 40vw"}
                className="motion-safe:animate-[msfade_600ms_ease] object-contain drop-shadow-[0_10px_14px_rgba(28,26,23,0.12)]"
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
