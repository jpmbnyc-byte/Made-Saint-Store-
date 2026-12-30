"use client";

import { useId, useState } from "react";

export function LettersForm() {
  const id = useId();
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState("busy");
    setError("");
    try {
      const res = await fetch("/api/letters", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: data.get("email"), company: data.get("company") }) });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error);
      setState("done");
    } catch (e) {
      setError((e instanceof Error && e.message) || "We can’t add you just now. Please try again later.");
      setState("idle");
    }
  }

  if (state === "done") return <p role="status" className="font-serif text-2xl leading-tight">Thank you. We will write when there is something to say.</p>;
  return (
    <form onSubmit={submit} className="max-w-md">
      <label htmlFor={id} className="block font-serif text-2xl leading-tight">Letters from the house</label>
      <p className="mt-1 font-sans text-[14px] text-[#1c1a17]/75">New pieces and the saints behind them. Leave whenever you like.</p>
      <div className="mt-3 flex border border-[#1c1a17]/50 bg-white/60 focus-within:border-[#B03236]">
        <input id={id} name="email" type="email" required autoComplete="email" placeholder="Your email" className="h-12 min-w-0 flex-1 bg-transparent px-3 font-sans text-base placeholder:text-[#1c1a17]/60" />
        <button disabled={state === "busy"} className="h-12 shrink-0 bg-[#1c1a17] px-5 font-sans text-[14px] text-[#f5f0e8] disabled:opacity-60">{state === "busy" ? "Sending" : "Join"}</button>
      </div>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px" />
      {error && <p role="alert" className="mt-2 font-sans text-[14px] text-[#B03236]">{error}</p>}
    </form>
  );
}
