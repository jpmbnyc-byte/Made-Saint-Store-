import Image from "next/image";
import Link from "next/link";

type EditLook = {
  id: string;
  title: string;
  pieces: string[];
  image: string;
  alt: string;
  /** object-position for the portrait crop of a landscape photograph. */
  position: string;
};

const LOOKS: EditLook[] = [
  {
    id: "afternoon",
    title: "Afternoon",
    pieces: ["Ivory open-knit polo", "Chocolate pleated trouser", "0101 Genesis, Butter Yellow", "Ivory and tan holdall"],
    image: "/campaign/miami/look-open-knit-polo.webp",
    alt: "A man walks a travertine terrace by the sea in an ivory open-knit polo, chocolate pleated trousers and butter 0101 Genesis, carrying an ivory and tan holdall",
    position: "72% 50%",
  },
  {
    id: "evening",
    title: "Evening",
    pieces: ["Navy half-zip knit", "Stone drawstring trouser", "0101 Genesis, Butter Yellow"],
    image: "/campaign/miami/look-navy-half-zip.webp",
    alt: "A man leans on a travertine wall above the sea in a navy half-zip knit, stone pleated drawstring trousers and butter 0101 Genesis",
    position: "80% 40%",
  },
];

const requestHref = (look: EditLook) =>
  `/wardrobe?${new URLSearchParams({
    note: `Miami Arrival, ${look.title}: ${look.pieces.join(", ")}.`,
    image: look.image,
    scope: "look",
  }).toString()}#introduction`;

/** Miami Arrival campaign: the two further looks and two details, under the hero. */
export function MiamiEdit() {
  return (
    <section id="miami-arrival" className="scroll-mt-24 bg-[#f7f2ea] text-[#1c1a17]" aria-labelledby="miami-edit-heading">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="max-w-2xl">
          <p className="ms-kicker">Miami Arrival</p>
          <h2 id="miami-edit-heading" className="ms-display mt-4">
            The edit.
          </h2>
          <p className="ms-lede mt-5">
            Three ways to arrive: the sage set for the morning, an open knit for the afternoon, a navy half-zip for the
            evening. Each with 0101 Genesis in Butter Yellow.
          </p>
        </div>

        <ul className="mt-12 grid gap-10 md:grid-cols-2 md:gap-8">
          {LOOKS.map((look) => (
            <li key={look.id}>
              <article aria-labelledby={`miami-${look.id}`}>
                <div className="relative aspect-[4/5] overflow-hidden bg-[#e9dfd0]">
                  <Image
                    src={look.image}
                    alt={look.alt}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    style={{ objectPosition: look.position }}
                    className="object-cover"
                  />
                </div>
                <h3 id={`miami-${look.id}`} className="mt-5 font-serif text-2xl">
                  {look.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#1c1a17]/70">{look.pieces.join(" · ")}</p>
                <Link href={requestHref(look)} className="mt-4 inline-block border-b border-[#1c1a17]/45 pb-1 text-[14px] transition-opacity hover:opacity-75">
                  Request this look
                </Link>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-8 md:grid-cols-[1.55fr_1fr]">
          <div>
            <Link href="/collection/0101-genesis-leather" className="group block">
              <span className="relative block aspect-[16/9] overflow-hidden bg-[#e9dfd0]">
                <Image
                  src="/campaign/miami/genesis-butter-detail.webp"
                  alt="0101 Genesis in Butter Yellow, close up on travertine: gathered collar and sculpted wave sole"
                  fill
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </span>
              <span className="mt-3 flex items-baseline justify-between gap-4 text-[14px]">
                <span>0101 Genesis · Butter Yellow</span>
                <span className="border-b border-[#1c1a17]/40 pb-0.5 text-[13px]">View 0101 Genesis</span>
              </span>
            </Link>
          </div>
          <div>
            <span className="relative block aspect-[16/9] overflow-hidden bg-[#e9dfd0] md:aspect-auto md:h-[calc(100%-2rem)]">
              <Image
                src="/campaign/miami/knit-label-detail.webp"
                alt="The woven MADE SAiNT label at the hem of the navy half-zip knit"
                fill
                sizes="(min-width: 768px) 38vw, 100vw"
                style={{ objectPosition: "55% 55%" }}
                className="object-cover"
              />
            </span>
            <p className="mt-3 text-[14px]">The house label, at the hem.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
