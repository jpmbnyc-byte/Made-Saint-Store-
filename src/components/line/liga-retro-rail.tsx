import Image from "next/image";
import Link from "next/link";
import { LIGA_RETRO_LOOKS } from "@/lib/liga-retro";
import styles from "./liga-retro.module.css";

export function LigaRetroRail() {
  return (
    <ul aria-label="Six Liga Retro jerseys on a rail" className={styles.rail}>
      {LIGA_RETRO_LOOKS.map((look) => (
        <li key={look.slug}>
          <Link href={look.href} className="block text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b2e31]" aria-label={`Look ${look.number}, ${look.label} with ${look.wash} denim`}>
            <Image src={look.image} alt="" width={1088} height={1450} sizes="(max-width: 767px) 16vw, 180px" className="h-auto w-full" />
            <span className="mt-1 inline-flex min-h-6 items-center text-[10px] tracking-widest">{look.number}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
