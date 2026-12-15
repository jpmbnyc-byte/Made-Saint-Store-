import Link from "next/link";
import { LigaRetroRail } from "@/components/line/liga-retro-rail";
import { LIGA_RETRO_PATH } from "@/lib/liga-retro";

export function PrintedJerseys() {
  return (
    <div className="mt-5 bg-white px-3 py-6 md:px-8 md:py-10">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm leading-relaxed text-[#1c1a17]/75">Six integrated jersey design previews, inspired by vintage Italian football and considered tailoring.</p>
        </div>
        <Link href={LIGA_RETRO_PATH} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">Explore the looks</Link>
      </header>
      <LigaRetroRail />
    </div>
  );
}
