"use client";

import { useState } from "react";

/**
 * "Order — Made to Order" for a live runner. Records an order request; Client Services
 * confirms size, total price and delivery, then sends a secure payment link. Nothing is
 * charged here.
 */
export function OrderRequestForm({
  productId,
  colourway,
  priceUsd,
  sizes,
}: {
  productId: string;
  colourway: string;
  priceUsd: number;
  sizes: readonly string[];
}) {
  const [size, setSize] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!size) {
      setError("Choose your size.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/preorders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, size, name, email, note }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; redirect?: string; id?: string };
      if (!res.ok) throw new Error(json.error ?? "Your request could not be sent. Please try again.");
      window.location.href = json.redirect ?? `/shop/confirmed?r=${json.id ?? ""}`;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Your request could not be sent. Please try again.");
      setBusy(false);
    }
  }

  const field = "mt-2 h-11 w-full border border-[#352a23]/25 bg-white px-3 text-base text-[#352a23]";
  const label = "block text-[11px] tracking-[0.16em] text-[#352a23] uppercase";

  return (
    <form onSubmit={submit} className="space-y-5" aria-label={`Order the ${colourway}`}>
      <fieldset>
        <legend className={label}>Size (US men&apos;s)</legend>
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
          {sizes.map((s) => (
            <label
              key={s}
              className={`flex h-11 cursor-pointer items-center justify-center border text-[14px] tabular-nums transition-colors ${
                size === s ? "border-[#352a23] bg-[#352a23] text-[#f6f2eb]" : "border-[#352a23]/25 hover:border-[#352a23]"
              }`}
            >
              <input type="radio" name="size" value={s} checked={size === s} onChange={() => setSize(s)} className="sr-only" />
              {s}
            </label>
          ))}
        </div>
        <p className="mt-2 text-[13px] text-[#75695d]">Between sizes or need another size? Tell us in the note.</p>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" className={`${field} normal-case tracking-normal`} />
        </label>
        <label className={label}>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" className={`${field} normal-case tracking-normal`} />
        </label>
      </div>
      <label className={label}>
        Note <span className="tracking-normal normal-case text-[#75695d]">(optional)</span>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={400}
          rows={3}
          placeholder="Fit, width, a date you need them by"
          className="mt-2 w-full border border-[#352a23]/25 bg-white px-3 py-2 text-base tracking-normal normal-case text-[#352a23]"
        />
      </label>

      <button
        type="submit"
        disabled={busy}
        className="inline-flex h-12 w-full items-center justify-center bg-[#352a23] px-6 text-[13px] tracking-[0.06em] text-[#f6f2eb] transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {busy ? "Sending…" : `Order — Made to Order · $${priceUsd.toLocaleString("en-US")}`}
      </button>
      {error ? (
        <p role="alert" className="text-[14px] text-[#B03236]">
          {error}
        </p>
      ) : null}
      <p className="text-[13px] leading-relaxed text-[#75695d]">
        Nothing is charged now. Client Services confirms your size, total price and estimated delivery window, then
        sends a secure payment link. Production begins once payment is confirmed. See our <a href="/terms" className="underline underline-offset-4">terms</a> and <a href="/privacy" className="underline underline-offset-4">privacy notice</a>.
      </p>
    </form>
  );
}
