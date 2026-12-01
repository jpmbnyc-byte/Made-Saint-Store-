import Link from "next/link";
import { copy } from "@/lib/copy";
import { MadeToOrderNote } from "@/components/house/disclosures";

export function ClientServices() {
  const t = copy.home.clientServices;
  return (
    <section className="border-t border-[#1c1a17]/10 bg-[#f7f7f5] text-[#1c1a17]" aria-labelledby="client-services-heading">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 md:grid-cols-2 md:px-8 md:py-20">
        <MadeToOrderNote general />
        <div>
          <p className="ms-kicker">{t.eyebrow}</p>
          <h2 id="client-services-heading" className="mt-3 font-serif text-2xl leading-snug">
            {t.heading}
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#1c1a17]/70">{t.body}</p>
          <Link href="/wardrobe#introduction" className="ms-cta mt-6 border border-[#1c1a17]/35 transition-opacity hover:opacity-75">
            {t.action}
          </Link>
        </div>
      </div>
    </section>
  );
}
