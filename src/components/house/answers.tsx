import type { Answer } from "@/lib/answers";

/** Open, readable answers with matching FAQ structured data. `structured` once per page. */
export function Answers({ items, structured = true }: { items: readonly Answer[]; structured?: boolean }) {
  return (
    <>
      <dl className="divide-y divide-[#1c1a17]/15 border-y border-[#1c1a17]/15">
        {items.map(({ q, a }) => (
          <div key={q} className="grid gap-2 py-5 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] md:gap-10 md:py-6">
            <dt className="font-serif text-[1.45rem] leading-tight">{q}</dt>
            <dd className="max-w-[62ch] text-[16px] leading-relaxed text-[#1c1a17]/85">{a}</dd>
          </div>
        ))}
      </dl>
      {structured && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />}
    </>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
