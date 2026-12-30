import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";

/** A page to read: one narrow column, short sections. */
export function PlainPage({ title, updated, sections }: { title: string; updated: string; sections: readonly { title: string; body: ReactNode }[] }) {
  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#1c1a17]">
      <SiteHeader />
      <main className="mx-auto max-w-[760px] px-5 pb-16 md:px-8 md:pb-24">
        <h1 className="ms-display pt-8 md:pt-16">{title}</h1>
        <p className="mt-3 text-[14px] text-[#1c1a17]/75">Last updated {updated}</p>
        {sections.map((s) => (
          <section key={s.title} className="mt-9">
            <h2 className="font-serif text-[1.75rem] leading-tight">{s.title}</h2>
            <div className="mt-3 space-y-3 text-[16px] leading-relaxed text-[#1c1a17]/85 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-[#B03236]">{s.body}</div>
          </section>
        ))}
        <div aria-hidden className="h-16 md:h-24" />
      </main>
      <SiteFooter />
    </div>
  );
}
