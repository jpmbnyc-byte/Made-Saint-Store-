import { LOOK_JERSEY } from "@/lib/integrated-denim";

export function JerseyIntegrationWiki({ productRef, color }: { productRef: string; color: string }) {
  const isLigaRetro = productRef === "R068";
  const featuredJersey = productRef === LOOK_JERSEY.ref && color === LOOK_JERSEY.color;
  const rows = isLigaRetro
    ? [
        { title: "JERSEY FACE", body: "The stripes, sash, cross and chest hoop are formed with sewn panels. The sage colourway uses a tonal fleur-de-lis jacquard." },
        { title: "SHIRT INTEGRATION", body: "A fine-pinstripe polo collar and two visible placket buttons sit above short jersey oversleeves with tipped bands. Integrated woven sleeves finish in striped, buttoned cuffs." },
        { title: "PATTERN & EMBLEM", body: "The supplied St. Michael emblem sits above the wearer’s left wrist cuff." },
        {
          title: "MATERIALITY",
          body: featuredJersey
            ? LOOK_JERSEY.material
            : "Matte jersey and woven shirting create distinct textures. Fibre composition and fabric weight will be confirmed at sampling.",
        },
      ]
    : [
        { title: "JERSEY FACE", body: "Printed polyester jersey body with printed MADE SAiNT graphics." },
        { title: "SHIRT & TIE", body: "The dress shirt and tie are built into the jersey; they are not separate styling pieces." },
        { title: "CUFF DETAIL", body: "An embroidered shirt sleeve is part of the registered product description." },
        { title: "MATERIALITY", body: "Fibre percentages and fabric weight remain to be confirmed with the production quotation." },
      ];

  return (
    <section id="integration" className="mt-16 scroll-mt-28 border-t border-[#1c1a17]/15 pt-10" aria-labelledby="jersey-wiki-title">
      <div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
        <div>
          <p className="text-[10px] tracking-[.22em] text-[#1c1a17]/55 uppercase">The construction, explained</p>
          <h2 id="jersey-wiki-title" className="mt-3 font-serif text-4xl italic">Integration Wiki</h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#1c1a17]/70">
            {isLigaRetro
              ? "A design study of the Liga Retro jersey system. Confirmed production specifications will be added only after sampling."
              : "A breakdown of the registered Integrated Dress Shirt Jersey: what is built in, what is embroidered and what remains to be confirmed."}
          </p>
          {isLigaRetro ? <p className="mt-5 inline-flex border border-[#1c1a17]/25 px-3 py-2 text-[10px] tracking-[.15em] uppercase">Design preview · not orderable</p> : null}
        </div>
        <div className="grid gap-0 sm:grid-cols-2">
          {rows.map((row, index) => (
            <article key={row.title} className="border-t border-[#1c1a17]/15 py-5 sm:px-5 first:sm:pl-0 [&:nth-child(2)]:sm:border-l [&:nth-child(4)]:sm:border-l">
              <p className="text-[10px] tracking-[.18em] text-[#1c1a17]/55">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-xs font-semibold tracking-[.12em]">{row.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#1c1a17]/70">{row.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
