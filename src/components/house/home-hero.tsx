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

        {/* The photograph is cropped at the crown, so the figure fills the full height and the
            crop meets the top edge of the frame. Face kept near 58–60% across. */}
        <Image
          src="/home/hero-cutout.webp"
          alt={imageAlt}
          width={2244}
          height={1500}
          priority
          sizes="(min-width: 768px) 85vw, 195vw"
          className="absolute top-0 left-[64%] h-full w-auto max-w-none -translate-x-[60.5%] md:left-[60%]"
        />

        <div className="absolute top-8 left-5 md:top-12 md:left-10">
          <h1
            id="home-hero-heading"
            className="font-serif text-[clamp(2.4rem,1.6rem+3vw,4rem)] leading-[1.02] tracking-[-0.02em] text-[#a3262b]"
          >
            {heading.split(" ").map((word, i) => (
              <span key={i}>
                {i > 0 ? <br className="md:hidden" /> : null}
                {i > 0 ? <span className="hidden md:inline"> </span> : null}
                {word}
              </span>
            ))}
          </h1>
          <span className="mt-4 block h-px w-12 bg-[#a3262b]" aria-hidden />
        </div>

        <p className="absolute top-14 right-10 hidden text-right text-[11px] leading-[2] tracking-[0.34em] uppercase md:block">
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
      <div className="px-5 pt-6 pb-10 md:px-10 lg:absolute lg:bottom-12 lg:left-10 lg:p-0">
        <p className="mb-5 text-[10px] leading-[2] tracking-[0.34em] uppercase md:hidden">{kicker.join(" · ")}</p>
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
