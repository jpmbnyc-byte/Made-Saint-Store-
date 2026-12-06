import Image from "next/image";
import Link from "next/link";

export const TAILORS_TAPE = {
  src: "/house/tailors-tape.webp",
  width: 1774,
  height: 887,
  alt: "The MADE SAiNT tailor's tape: ivory tape with black markings, folded flat under a keeper printed with the wordmark in Saint red, with a slim metal loop",
  name: "MADE SAiNT Tailor’s Tape",
  line: "Included with every order.",
  body: "An ivory tape with crisp black markings and a slim metal loop. It folds flat for travel, with the wordmark in Saint red on the keeper. Use it to measure for your fitting, and keep it for the next piece.",
} as const;

/** The tailor's tape that travels with every order. `card` for product pages, `band` for full-width sections. */
export function TailorsTape({ variant = "card" }: { variant?: "card" | "band" }) {
  const t = TAILORS_TAPE;
  if (variant === "card") {
    return (
      <aside aria-label={t.name} className="mt-8 border border-black/15 bg-[#efe9df]">
        <div className="relative aspect-[2/1] w-full overflow-hidden">
          <Image src={t.src} alt={t.alt} fill sizes="(min-width: 1024px) 42vw, 120vw" className="object-cover" />
        </div>
        <div className="p-4">
          <p className="text-[11px] tracking-[0.2em] text-[#a3262b] uppercase">{t.line}</p>
          <p className="mt-1 font-serif text-xl">{t.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-black/65">{t.body}</p>
          <OxbloodLink />
        </div>
      </aside>
    );
  }
  return (
    <section aria-labelledby="tailors-tape-heading" className="border-t border-[#1c1a17]/10 bg-[#efe9df] text-[#1c1a17]">
      <div className="mx-auto grid max-w-[1100px] items-center gap-8 px-5 py-12 md:grid-cols-[1.25fr_1fr] md:gap-12 md:px-8 md:py-16">
        <div className="relative aspect-[2/1] w-full overflow-hidden">
          <Image src={t.src} alt={t.alt} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
        </div>
        <div>
          <p className="text-[11px] tracking-[0.2em] text-[#a3262b] uppercase">{t.line}</p>
          <h2 id="tailors-tape-heading" className="mt-3 font-serif text-3xl leading-tight md:text-4xl">
            {t.name}
          </h2>
          <span className="mt-4 block h-px w-12 bg-[#a3262b]" aria-hidden />
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#1c1a17]/70">{t.body}</p>
          <OxbloodLink />
        </div>
      </div>
    </section>
  );
}

/** The Oxblood edition is sold on its own, as an object. */
function OxbloodLink() {
  return (
    <Link href="/collection/tailors-tape" className="group mt-4 inline-flex items-center gap-3 text-sm">
      <span aria-hidden className="h-4 w-4 rounded-full border border-black/20 bg-[#5b2124]" />
      <span className="border-b border-black/30 pb-0.5 transition-colors group-hover:border-black">Also as an object: the Oxblood edition, $250</span>
      <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}
