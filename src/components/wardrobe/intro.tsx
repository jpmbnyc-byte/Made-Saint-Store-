import Image from "next/image";
import Link from "next/link";

const STEPS = [
  { n: "01", title: "Conversation", body: "Tell us how you dress." },
  { n: "02", title: "Edit", body: "Consider the pieces together." },
  { n: "03", title: "Fitting", body: "Discuss fit and proportions." },
];

const STARTS = [
  { label: "Everyday wardrobe", note: "I would like to begin an everyday wardrobe.", scope: "season" },
  { label: "A particular occasion", note: "I am dressing for a particular occasion.", scope: "look" },
  { label: "An individual piece", note: "I am interested in an individual piece.", scope: "piece" },
];

const startHref = (s: (typeof STARTS)[number]) =>
  `/wardrobe?${new URLSearchParams({ note: s.note, scope: s.scope }).toString()}#introduction`;

/**
 * Private Wardrobe opening, in the house frame: an editorial hero, the three-step
 * method, a considered still, fit and cloth, and three ways into the first
 * conversation. The request form and builder follow on the same page.
 */
export function WardrobeIntro() {
  return (
    <div className="bg-[#f3ede4] text-[#1c1a17]">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#e9dfd0]" aria-labelledby="wardrobe-intro-heading">
        <div className="relative mx-auto aspect-[4/5] max-w-[1440px] sm:aspect-[16/9] md:aspect-auto md:h-[min(86vh,820px)] md:min-h-[600px]">
          <Image
            src="/wardrobe/archive/miami-arrival-travertine.webp"
            alt="A man walks past a travertine arcade by the sea in a pale sage set, butter turtleneck and 0101 Genesis, carrying an ivory and tan holdall"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_40%] md:object-[60%_35%]"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[55%] bg-gradient-to-r from-[#f1e8da]/80 via-[#f1e8da]/40 to-transparent md:block" />
        </div>
        <div className="mx-auto max-w-[1440px] px-5 py-10 md:pointer-events-none md:absolute md:inset-0 md:flex md:flex-col md:justify-center md:px-12 md:py-0">
          <div className="md:pointer-events-auto md:max-w-[30rem]">
            <p className="text-[11px] tracking-[0.34em] uppercase">Private Wardrobe</p>
            <span className="mt-4 block h-px w-12 bg-[#a3262b]" aria-hidden />
            <h1 id="wardrobe-intro-heading" className="mt-6 font-serif text-[clamp(2.8rem,1.8rem+4.4vw,5.75rem)] leading-[0.98] tracking-[-0.035em]">
              A wardrobe
              <br />
              around your life.
            </h1>
            <a href="#introduction" className="mt-8 inline-flex h-12 items-center gap-3 bg-[#a3262b] px-7 text-[12px] tracking-[0.22em] text-[#f5f0e8] uppercase transition-opacity hover:opacity-90">
              Begin a conversation <span aria-hidden>→</span>
            </a>
            <Link href="/closet#saved-looks" className="mt-3 flex min-h-11 w-fit items-center text-sm underline underline-offset-4">
              Start with saved looks
            </Link>
          </div>
        </div>
      </section>

      {/* Method */}
      <section id="how-it-works" className="mx-auto max-w-[1440px] scroll-mt-28 px-5 pt-16 md:px-10 md:pt-24" aria-labelledby="method-heading">
        <h2 id="method-heading" className="font-serif text-[clamp(2.4rem,1.7rem+3vw,4.5rem)] leading-[1] tracking-[-0.03em]">Begin with how you live.</h2>
        <ol className="mt-10 grid md:grid-cols-3 md:divide-x md:divide-[#1c1a17]/20">
          {STEPS.map((s) => (
            <li key={s.n} className="border-t border-[#1c1a17]/15 py-6 md:border-t-0 md:px-10 md:py-2 md:first:pl-0">
              <p className="font-serif text-[2.6rem] leading-none text-[#a3262b] tabular-nums">{s.n}</p>
              <h3 className="mt-3 font-serif text-[2rem] leading-tight">{s.title}</h3>
              <p className="mt-2 text-[15px] text-[#1c1a17]/75">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* A considered whole */}
      <section className="mx-auto mt-16 max-w-[1440px] px-5 md:mt-24 md:px-10" aria-labelledby="whole-heading">
        <figure className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/8]">
          <Image
            src="/wardrobe/hero-private-landscape.webp"
            alt="A private appointment: the Saint Fold jacket and track pant presented while a client considers a runner from its box"
            fill
            sizes="(min-width: 1440px) 1650px, 120vw"
            className="object-cover object-[50%_45%] transition-transform duration-[1600ms] hover:scale-[1.02]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1c1a17]/70 to-transparent px-6 pt-16 pb-6 md:px-10 md:pb-9">
            <h2 id="whole-heading" className="font-serif text-[clamp(2rem,1.5rem+2.4vw,3.75rem)] leading-none tracking-normal text-[#f5f0e8] normal-case">A considered whole.</h2>
            <span className="mt-4 block h-px w-12 bg-[#a3262b]" aria-hidden />
          </figcaption>
        </figure>
      </section>

      {/* Fit and cloth */}
      <section className="mx-auto grid max-w-[1440px] grid-cols-2 items-center gap-4 px-5 py-16 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-8 md:px-10 md:py-24" aria-labelledby="cloth-heading">
        <div className="col-span-2 mb-4 md:col-span-1 md:mb-0">
          <h2 id="cloth-heading" className="font-serif text-[clamp(2.2rem,1.6rem+2.6vw,3.6rem)] leading-[1.02] tracking-[-0.025em]">
            The fit. The cloth.
            <br />
            The way it feels.
          </h2>
          <p className="mt-6 max-w-xs text-[16px] leading-relaxed text-[#1c1a17]/75">Thoughtful proportions and substantial, natural fabrics that move easily and wear beautifully together.</p>
          <span className="mt-6 block h-px w-12 bg-[#a3262b]" aria-hidden />
        </div>
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image src="/home/tile-knit.webp" alt="Open-knit texture in navy with red and teal stripes" fill sizes="(min-width: 768px) 55vw, 180vw" className="object-cover" />
        </div>
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image src="/collection/malik-chair.webp" alt="Malik seated in a navy turtleneck, camel trousers and 1101 runners" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover object-top" />
        </div>
      </section>

      {/* First conversation */}
      <section className="mx-auto max-w-[1440px] px-5 pb-20 md:px-10" aria-labelledby="first-heading">
        <h2 id="first-heading" className="font-serif text-[clamp(2rem,1.5rem+2vw,3.25rem)] tracking-[-0.02em]">Your first conversation.</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {STARTS.map((s) => (
            <li key={s.label}>
              <a href={startHref(s)} className="group flex h-16 items-center justify-between border border-[#1c1a17]/60 px-6 font-serif text-[1.3rem] transition-colors hover:border-[#a3262b] hover:bg-[#a3262b] hover:text-[#f5f0e8]">
                {s.label}
                <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <a href="#introduction" className="inline-flex h-12 items-center gap-3 bg-[#a3262b] px-7 text-[12px] tracking-[0.22em] text-[#f5f0e8] uppercase transition-opacity hover:opacity-90">
            Enquire about Private Wardrobe <span aria-hidden>→</span>
          </a>
          <p className="mt-10 font-serif text-[clamp(1.8rem,1.2rem+2.4vw,3.25rem)] italic text-[#a3262b]">Fewer decisions. More ways to wear it.</p>
          <span className="mx-auto mt-4 block h-px w-14 bg-[#a3262b]" aria-hidden />
        </div>
      </section>
    </div>
  );
}
