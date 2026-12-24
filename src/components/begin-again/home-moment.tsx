import Image from "next/image";
import Link from "next/link";
import { BEGIN_AGAIN_PATH, CITY_JERSEYS } from "@/lib/cities";
import styles from "./begin-again.module.css";

/** One line, seven jerseys, one link. */
export function BeginAgainMoment() {
  return (
    <section aria-labelledby="begin-again-home" className="overflow-hidden bg-[#0f0e0d] pt-14 pb-12 text-center text-[#f5f0e8] md:pt-24 md:pb-20">
      <h2 id="begin-again-home" className={`${styles.serif} text-[clamp(4.4rem,14vw,13rem)] leading-[.82] tracking-[-.035em]`}>Begin again.</h2>
      <Link href={BEGIN_AGAIN_PATH} aria-label="Begin again: the seven city jerseys" className={`${styles.fan} mt-10 md:mt-14`}>
        {CITY_JERSEYS.map((city) => <Image key={city.id} src={city.back} alt="" width={1142} height={1377} sizes="(min-width: 1500px) 290px, 20vw" className="h-auto" />)}
      </Link>
      <Link href={BEGIN_AGAIN_PATH} className="mt-9 inline-flex min-h-12 items-center border border-[#f5f0e8]/60 px-7 hover:bg-[#f5f0e8] hover:text-[#1c1a17]">See the seven cities</Link>
    </section>
  );
}
