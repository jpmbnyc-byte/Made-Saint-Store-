import { copy } from "@/lib/copy";

/** House-standard made-to-order disclosure. Use this rather than writing terms per page. */
/** `general` is for pages that are not about a single piece (home, collection). */
export function MadeToOrderNote({ className = "", general = false }: { className?: string; general?: boolean }) {
  const t = copy.madeToOrder;
  return (
    <div className={className}>
      <p className="ms-kicker">{t.heading}</p>
      <p className="mt-3 font-serif text-2xl leading-snug">{general ? t.bodyGeneral : t.body}</p>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#1c1a17]/70">{t.detail}</p>
    </div>
  );
}
