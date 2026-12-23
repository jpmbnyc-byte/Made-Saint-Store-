import Image from "next/image";
import Link from "next/link";
import { galleryExperience } from "@/lib/footwear-experience";
import { formatCollectionPrice } from "@/lib/launch-assortment";

/** A compact gateway to the canonical footwear experience; never a second product catalogue. */
export function FootwearEntry() {
  const models = galleryExperience();
  return (
    <div className="mt-5">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {models.map((model) => (
          <li key={model.id} className="min-w-0">
            <Link href={`/shop?model=${model.id}`} className="group block min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B03236]">
              <div className="relative aspect-[5/3] overflow-hidden bg-white">
                <Image src={`/footwear/lineup/${model.asset}.webp`} alt={`${model.name}, ${model.color}, side profile`} fill sizes="(min-width: 1200px) 290px, (min-width: 640px) 25vw, 50vw" className="object-contain" />
              </div>
              <div className="px-0.5 pt-2 sm:pt-3">
                <h4 className="font-serif text-[clamp(0.95rem,2.3vw,1.65rem)] leading-tight group-hover:underline group-hover:underline-offset-4">{model.name}</h4>
                <p className="mt-1 font-sans text-[11px] leading-snug text-black/65 sm:text-sm">{model.id === "genesis" ? "From " : ""}{formatCollectionPrice(model.fromUsd)}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="font-sans text-xs text-black/60">{models.reduce((sum, model) => sum + model.colorwayCount, 0)} colorways · Made to order</p>
        <Link href="/shop" className="inline-flex min-h-11 items-center gap-2 border-b border-[#1c1a17]/60 text-sm hover:text-[#B03236] focus-visible:outline-2 focus-visible:outline-offset-2">Explore footwear <span aria-hidden="true">→</span></Link>
      </div>
      <p className="mt-3 font-sans text-[11px] text-black/55">Design references, not photographs of finished production samples.</p>
    </div>
  );
}
