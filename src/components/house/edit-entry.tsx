import Image from "next/image";
import Link from "next/link";
import { kildareEditHref } from "@/lib/kildare";
import { OCCASION_CHOICES } from "@/components/look/edit/choices";

/** The salon door on the home page: one question, and every answer opens on a finished look. */
export function EditEntry() {
  return (
    <section aria-labelledby="edit-entry" className="bg-[#f3ede4] text-[#1c1a17]">
      <div className="flex flex-col gap-3 px-5 pt-6 pb-6 sm:px-9 lg:flex-row lg:items-end lg:justify-between lg:pt-10 lg:pb-9">
        <h2 id="edit-entry" className="font-serif text-[clamp(2.6rem,1.7rem+3.6vw,5rem)] leading-[.98] tracking-[-.02em]">Where are you going?</h2>
        <p className="max-w-[36ch] font-sans text-[15px] leading-relaxed text-[#1c1a17]/80">Name the day and the most you want to spend. The Edit puts together a full look you can have made. Or <Link href={kildareEditHref("Raw Indigo")} className="underline underline-offset-4 hover:text-[#B03236]">begin with The Kildare Suit</Link>.</p>
      </div>
      <ul className="flex snap-x snap-mandatory gap-[2px] overflow-x-auto pl-5 [scrollbar-width:none] sm:pl-9 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pl-0">
        {OCCASION_CHOICES.map(o => (
          <li key={o.value} className="w-[62vw] shrink-0 snap-start scroll-ml-5 sm:w-[34vw] lg:w-auto">
            <Link href={`/look/edit?occasion=${o.value}`} className="group relative block aspect-[3/4] overflow-hidden bg-[#2a2622] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white">
              <Image src={o.image} alt={o.alt} fill sizes="(min-width: 1024px) 34vw, 110vw" style={{ objectPosition: o.position }} className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.02] motion-reduce:transition-none" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/65 to-transparent" />
              <span className="absolute bottom-5 left-5 font-serif text-[27px] leading-none text-white">{o.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
