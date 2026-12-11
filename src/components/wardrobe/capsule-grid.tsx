import Image from "next/image";
import Link from "next/link";
import { CAPSULES } from "@/lib/capsules";
import { archiveChapterBySlug } from "@/lib/archive-chapters";
import { copy } from "@/lib/copy";

export function CapsuleGrid({ limit, showIntro = true }: { limit?: number; showIntro?: boolean }) {
  const capsules = typeof limit === "number" ? CAPSULES.slice(0, limit) : CAPSULES;
  const { capsulesHeading, capsulesIntro, capsulesAllAction } = copy.wardrobe;

  return (
    <section
      id="capsules"
      className="scroll-mt-28 border-t border-[#1c1a17]/10 text-[#1c1a17]"
      aria-labelledby={showIntro ? "capsules-heading" : undefined}
    >
      <div className="mx-auto max-w-[1200px] px-5 py-9 md:px-8 md:py-14">
        {showIntro && <div className="mb-9 md:mb-12">
        <p className="ms-kicker">Capsules</p>
        <h2 id="capsules-heading" className="ms-title mt-3 max-w-[18ch]">
          {capsulesHeading}
        </h2>
        <p className="mt-4 max-w-[38rem] text-[15px] leading-relaxed text-[#1c1a17]/65">{capsulesIntro}</p>
        </div>}

        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {capsules.map((capsule, index) => {
            // The campaign photograph is the look's face everywhere; the paired plate is inside.
            const lead = archiveChapterBySlug(capsule.slug)?.primary;
            return (
            <li key={capsule.slug}>
              <Link href={`/wardrobe/capsules/${capsule.slug}`} className="group block">
                <span className="relative block aspect-[3/4] overflow-hidden bg-[#efefed]">
                  <Image
                    src={lead?.src ?? capsule.cardImage}
                    alt={lead?.alt ?? capsule.alt}
                    fill
                    priority={index < 2}
                    sizes="(min-width: 1200px) 270px, (min-width: 1024px) 25vw, 50vw"
                    style={lead?.position ? { objectPosition: lead.position } : undefined}
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </span>
                <span className="mt-5 block text-[11px] tracking-[0.16em] text-[#1c1a17]/45 uppercase">
                  {capsule.number} · {capsule.palette.map((swatch) => swatch.name).join(" / ")}
                </span>
                <span className="mt-2 block font-serif text-[1.4rem] leading-tight tracking-[-0.02em] md:text-[1.6rem]">
                  {capsule.title}
                </span>
                <span className="mt-2 block max-w-[36ch] text-[14px] leading-relaxed text-[#1c1a17]/65">
                  {capsule.line}
                </span>
              </Link>
            </li>
            );
          })}
        </ul>

        {typeof limit === "number" && limit < CAPSULES.length && (
          <div className="mt-12 text-center md:mt-16">
            <Link
              href="/wardrobe/capsules"
              className="inline-flex border-b border-[#1c1a17]/35 pb-1 text-[14px] transition-opacity hover:opacity-70"
            >
              {capsulesAllAction}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
