import Link from "next/link";

export function PageIntro({
  title,
  description,
  links,
}: {
  title: string;
  description: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <header className="mx-auto max-w-[1200px] px-5 py-10 md:px-8 md:py-14">
      <h1 className="ms-display">{title}</h1>
      <p className="ms-lede mt-4 max-w-prose">{description}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-6">
        {links.map(({ href, label }) => (
          <Link key={href} href={href} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:text-[#9b2930]">
            {label}
          </Link>
        ))}
      </div>
    </header>
  );
}
