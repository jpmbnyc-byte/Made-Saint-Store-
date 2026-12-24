/** Explains why the Saint Fold asks for measurements and opens the first one. */
export function MeasureCard({ href, count }: { href: string; count: "Four" | "Seven" }) {
  return (
    <section aria-labelledby="measure-title" className="mt-6 border border-[#1c1a17]/20 p-5">
      <h3 id="measure-title" className="font-serif text-2xl leading-tight">Made to your measurements</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#1c1a17]/75">
        {count} measurements, one step at a time. Skip any you can’t take. We confirm your fit before you order.
      </p>
      <a href={href} className="mt-4 flex min-h-12 items-center justify-center border border-[#a3262b] px-4 text-sm text-[#a3262b] transition-colors hover:bg-[#a3262b] hover:text-white">
        Take my measurements
      </a>
    </section>
  );
}
