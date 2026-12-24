"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import styles from "./begin-again.module.css";

/** The visitor writes one thing and lets it go. The words live in this component only: never stored, never sent. */
export function LetGo() {
  const [text, setText] = useState("");
  const [step, setStep] = useState<"write" | "leaving" | "made">("write");
  const result = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (step !== "leaving") return;
    const wait = matchMedia("(prefers-reduced-motion: reduce)").matches ? 300 : 2300;
    const timer = setTimeout(() => { setText(""); setStep("made"); }, wait);
    return () => clearTimeout(timer);
  }, [step]);

  useEffect(() => { if (step === "made") result.current?.focus({ preventScroll: true }); }, [step]);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (text.trim()) setStep("leaving");
  }

  return (
    <section aria-labelledby="let-go-title" className="relative z-10 flex min-h-svh flex-col items-center justify-center bg-[#0f0e0d] px-5 py-20 text-center">
      {step === "made" ? (
        <div className={styles.arriving}>
          <Image src="/cities/saint-michael.webp" alt="" width={680} height={950} sizes="260px" className="mx-auto h-[38svh] w-auto" />
          <p ref={result} tabIndex={-1} className={`${styles.serif} mt-8 text-[clamp(3.4rem,10vw,8.5rem)] leading-[.9] tracking-[-.03em] outline-none`}>
            Once sinner.<br />Made Saint.
          </p>
          <a href="#cities" onClick={() => setStep("write")} className="mt-9 inline-flex min-h-12 items-center border border-[#f5f0e8]/60 px-7 hover:bg-[#f5f0e8] hover:text-[#1c1a17]">Begin again</a>
        </div>
      ) : (
        <form onSubmit={submit} className="w-full max-w-[820px]">
          <h2 id="let-go-title" className={`${styles.serif} text-[clamp(3rem,8vw,6.5rem)] leading-[.92] tracking-[-.025em]`}>
            <label htmlFor="let-go">What are you done carrying?</label>
          </h2>
          <div className={step === "leaving" ? styles.leaving : undefined}>
            <textarea id="let-go" rows={2} maxLength={120} value={text} readOnly={step === "leaving"} onChange={(event) => setText(event.target.value)} placeholder="Write it here" autoComplete="off" className={`${styles.field} ${styles.serif} mt-10`} />
          </div>
          <button type="submit" disabled={!text.trim() || step === "leaving"} className="mt-8 inline-flex min-h-12 cursor-pointer items-center bg-[#f5f0e8] px-8 text-[#1c1a17] transition-opacity disabled:cursor-default disabled:opacity-45">Let it go</button>
          <p className="mt-5 text-sm text-[#f5f0e8]/70">Your words stay on this screen. They are never saved or sent.</p>
        </form>
      )}
    </section>
  );
}
