import Image from "next/image";
import Link from "next/link";

const STEPS = [
  { n: "01", title: "Tell us", body: "Where you are going, what you own already, and what never fits." },
  { n: "02", title: "We compose", body: "A small group of pieces that work together, with cloth and price." },
  { n: "03", title: "You decide", body: "We agree the measurements with you. Nothing is made until you say yes." },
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
            <h1 id="wardrobe-intro-heading" className="font-serif text-[clamp(2.8rem,1.8rem+4.4vw,5.75rem)] leading-[0.98] tracking-[-0.035em]">
              A wardrobe
              <br />
              around your life.
            </h1>
            <p className="mt-5 max-w-[44ch] text-[16px] leading-relaxed text-[#1c1a17]/85">Private Wardrobe is our made-to-measure stylist. Send a look, a piece or a date in the diary. We reply with cloth, fit, price and delivery.</p>
            <a href="#introduction" className="mt-6 inline-flex h-12 items-center gap-3 bg-[#B03236] px-7 text-[12px] tracking-[0.22em] text-[#f5f0e8] uppercase transition-opacity hover:opacity-90">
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
              <p className="font-serif text-[2.6rem] leading-none text-[#B03236] tabular-nums">{s.n}</p>
              <h3 className="mt-3 font-serif text-[2rem] leading-tight">{s.title}</h3>
              <p className="mt-2 text-[15px] text-[#1c1a17]/75">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* First conversation */}
      <section className="mx-auto max-w-[1440px] px-5 pt-12 pb-16 md:px-10 md:pt-20 md:pb-24" aria-labelledby="first-heading">
        <h2 id="first-heading" className="font-serif text-[clamp(2rem,1.5rem+2vw,3.25rem)] tracking-[-0.02em]">Where would you like to start?</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {STARTS.map((s) => (
            <li key={s.label}>
              <a href={startHref(s)} className="group flex h-16 items-center justify-between border border-[#1c1a17]/60 px-6 font-serif text-[1.3rem] transition-colors hover:border-[#B03236] hover:bg-[#B03236] hover:text-[#f5f0e8]">
                {s.label}
                <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
