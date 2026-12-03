import Image from "next/image";
import Link from "next/link";
import { copy } from "@/lib/copy";

/**
 * Open Texture in the house frame: an outsized SAINT wordmark set behind the cut-out
 * figure, the headline top left, the collection label top right and the actions
 * bottom left. All type is live text; the photograph is a transparent cut-out.
 */
export function HomeHero() {
  const {
    heading,
    kicker,
    primaryAction,
    primaryHref,
    secondaryAction,
    secondaryHref,
    imageAlt,
  } = copy.home.hero;
  return (
    <section
      className="relative isolate mx-auto max-w-[1440px] overflow-hidden bg-[#e9e1d5] text-[#1c1a17] md:max-w-none"
      aria-labelledby="home-hero-heading"
    >
      <div className="relative mx-auto h-[clamp(480px,128vw,560px)] max-w-[1440px] md:h-[min(88vh,860px)] md:min-h-[620px]">
        {/* Wordmark behind the figure */}
        <p
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[34%] -z-10 text-center font-sans text-[27vw] leading-none font-black tracking-[-0.06em] text-[#1c1a17] select-none md:top-[30%] md:text-[23vw] xl:text-[330px]"
        >
          SAINT
        </p>

        <div className="absolute inset-x-0 bottom-0 flex justify-center md:left-[24%] md:right-auto md:w-[60%]">
          <Image
            src="/home/hero-cutout.webp"
            alt={imageAlt}
            width={2244}
            height={1500}
            priority
            sizes="(min-width: 768px) 60vw, 130vw"
            className="h-auto w-[132%] max-w-none md:w-full"
          />
        </div>

        <div className="absolute top-8 left-5 md:top-12 md:left-10">
          <h1
            id="home-hero-heading"
            className="font-serif text-[clamp(2.4rem,1.6rem+3vw,4rem)] leading-[1.02] tracking-[-0.02em] text-[#a3262b]"
          >
            {heading}
          </h1>
          <span className="mt-4 block h-px w-12 bg-[#a3262b]" aria-hidden />
        </div>

        <p className="absolute top-9 right-5 text-right text-[10px] leading-[2] tracking-[0.34em] uppercase md:top-14 md:right-10 md:text-[11px]">
          {kicker.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <span
            className="mt-2 ml-auto block h-px w-10 bg-[#1c1a17]"
            aria-hidden
          />
        </p>
      </div>
      <div className="px-5 pt-6 pb-10 md:absolute md:bottom-12 md:left-10 md:p-0">
        <Link
          href={primaryHref}
          className="inline-flex h-12 items-center bg-[#a3262b] px-7 text-[12px] tracking-[0.2em] text-[#f5f0e8] uppercase shadow-sm transition-opacity hover:opacity-90"
        >
          {primaryAction}
        </Link>
        <Link
          href={secondaryHref}
          className="mt-3 flex items-center gap-2 font-serif text-[15px] italic drop-shadow-[0_1px_0_rgba(233,225,213,0.9)]"
        >
          {secondaryAction} <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
