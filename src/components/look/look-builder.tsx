"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCloset } from "@/components/line/store";
import { addPiece, createGroup } from "@/lib/closet";
import { formatCollectionPrice } from "@/lib/launch-assortment";
import { catalogueHref, type HouseProduct } from "@/lib/house-catalogue";
import {
  startLook,
  SLOTS,
  SWATCH,
  decodeState,
  encodeState,
  enquiryHrefFor,
  imageFor,
  optionsFor,
  picturedColor,
  selected,
  type LookState,
  type SlotId,
} from "@/lib/look-builder";
import { WARDROBE_LOOKS, lookHref } from "@/lib/pieces";
import { OutfitBoard } from "@/components/look/outfit-board";

type ViewTransitionDoc = Document & { startViewTransition?: (cb: () => void) => unknown };

/** Fades sections in as they enter the viewport; static for reduced-motion users. */
function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.setAttribute("data-shown", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.setAttribute("data-shown", ""), io.unobserve(e.target))),
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Swatch({ color, active, onPick, label }: { color: string; active: boolean; onPick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={active}
      aria-label={`${label}: ${color}`}
      title={color}
      className={`h-7 w-7 rounded-full border transition-[box-shadow,transform] duration-300 hover:scale-110 ${
        active ? "border-[#1c1a17] shadow-[0_0_0_2px_#f3ede4,0_0_0_3px_#a3262b]" : "border-[#1c1a17]/20"
      }`}
      style={{ backgroundColor: SWATCH[color] ?? "#d8d0c4" }}
    />
  );
}

export function LookBuilder() {
  const params = useSearchParams();
  const [state, setState] = useState<LookState>(() => decodeState(params));
  const [tab, setTab] = useState<SlotId>("trouser");
  const receipt = useRef<HTMLDivElement>(null);
  const [lastSaved, setLastSaved] = useState("");
  const [draftName, setDraftName] = useState("");
  const closet = useCloset();
  const optionsRef = useRef<HTMLDivElement>(null);
  useReveal();

  // Keep the URL shareable without adding history entries.
  useEffect(() => {
    const qs = encodeState(state);
    if (window.location.search.slice(1) !== qs) window.history.replaceState(null, "", `?${qs}`);
  }, [state]);

  const update = useCallback((fn: (s: LookState) => LookState) => {

    const doc = document as ViewTransitionDoc;
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      doc.startViewTransition(() => setState(fn));
    } else setState(fn);
  }, []);

  const look = WARDROBE_LOOKS.find((l) => l.slug === state.start);
  const editableLooks = WARDROBE_LOOKS.filter((entry) => Object.keys(startLook(entry.slug).slots).length > 0);
  const pieces = useMemo(() => selected(state), [state]);
  const others = editableLooks.filter((l) => l.slug !== state.start).slice(0, 2);
  const tabDef = SLOTS.find((s) => s.id === tab)!;
  const total = pieces.reduce((sum, p) => sum + (p.product.priceUsd ?? 0), 0);
  const priced = pieces.every((p) => p.product.priceUsd);
  const isDefault = state.start === "blank" && !pieces.length;

  function reset() {
    setTab("trouser");
    setDraftName("");
    setLastSaved("");
    update(() => startLook("blank"));
  }

  function choose(slot: SlotId, product: HouseProduct, color: string) {
    update((s) => ({ ...s, slots: { ...s.slots, [slot]: { id: product.id, color, ...(s.slots[slot]?.id === product.id ? { size: s.slots[slot]?.size } : {}) } } }));
  }
  function toggle(slot: SlotId) {
    update((s) => {
      const next = { ...s.slots };
      if (next[slot]) delete next[slot];
      else {
        const first = optionsFor(slot)[0];
        if (first) next[slot] = { id: first.id, color: first.colors[0]! };
      }
      return { ...s, slots: next };
    });
  }
  function openTab(slot: SlotId) {
    setTab(slot);
    optionsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  const title = look?.title ?? [...new Set(pieces.map(p => p.color))].slice(0, 3).join(" / ");
  const saved = pieces.length ? [...closet.data.groups].reverse().find(group => {
    if (group.lookId) return false;
    const members = closet.data.pieces.filter(p => p.groupIds.includes(group.id));
    return members.length === pieces.length && members.every(p =>
      p.kind === "house" && p.lookId === "build-" + state.start &&
      pieces.some(x => x.id === p.productRef && x.color === p.color && (x.size ?? "") === p.size));
  }) : undefined;
  useEffect(() => { if (saved) setLastSaved(saved.id); }, [saved]);
  const summary = pieces.length + (pieces.length === 1 ? " piece" : " pieces") + " · " +
    (total ? (priced ? "" : "From ") + formatCollectionPrice(total) : "Price on request");

  function saveLook() {
    if (!pieces.length || saved) return;
    const now = new Date().toISOString();
    let data = closet.data;
    for (const p of pieces) data = addPiece(data, { productRef: p.id, kind: "house", color: p.color, size: p.size ?? "", lookId: `build-${state.start}` }, now);
    const name = (draftName.trim() || title).slice(0, 60);
    data = createGroup(data, name, now, data.pieces.filter((p) => p.lookId === `build-${state.start}` && pieces.some((x) => x.id === p.productRef && x.color === p.color && (x.size ?? "") === p.size)));
    closet.commit(data);
    const group = data.groups.at(-1);
    if (group) { setLastSaved(group.id); setDraftName(""); receipt.current?.focus(); }
  }

  return (
    <div className="bg-[#f3ede4] pb-24 text-[#1c1a17] lg:pb-0">
      {/* Masthead */}
      <header className="mx-auto max-w-[1440px] px-5 pt-8 md:px-10 md:pt-12">
        <nav aria-label="Breadcrumb" className="text-[12px] text-[#1c1a17]/70">
          <Link href="/collection" className="hover:text-[#1c1a17]">Collection</Link>
          <span className="mx-2 text-[#a3262b]">/</span>Build a look
        </nav>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-serif text-[clamp(3rem,2rem+5vw,7rem)] leading-[0.95] tracking-[-0.035em]">Make it your look.</h1>

        </div>
        <span className="mt-5 block h-px w-16 bg-[#a3262b]" aria-hidden />
      </header>

      <div className="mx-auto mt-10 grid max-w-[1440px] grid-cols-[minmax(0,1fr)] gap-10 px-5 md:px-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
        {/* Editorial image: sticky, cross-fades between starting looks */}
        <div className="min-w-0 lg:sticky lg:top-[7.5rem] lg:self-start">
          <div style={{ viewTransitionName: "look-figure" }}>
            <OutfitBoard pieces={pieces} title={look?.title} onPick={openTab} active={tab} />
          </div>
          <p className="mt-8 text-[11px] tracking-[0.24em] text-[#1c1a17]/60 uppercase">{look ? `Starting look · ${look.title}` : "Choose a curated starting look"}</p>
          <ul className="mt-3 flex snap-x gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]" aria-label="Starting looks">
            {editableLooks.map((l) => (
              <li key={l.slug} className="snap-start">
                <button
                  type="button"
                  aria-pressed={l.slug === state.start}
                  aria-label={`Start from ${l.title}`}
                  onClick={() => { setDraftName(""); setLastSaved(""); update(() => startLook(l.slug)); }}
                  className={`relative block h-24 w-[4.5rem] overflow-hidden transition-opacity ${l.slug === state.start ? "outline outline-1 outline-offset-2 outline-[#a3262b]" : "opacity-60 hover:opacity-100"}`}
                >
                  <Image src={l.image} alt="" fill sizes="72px" className="object-cover object-top" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* The look, slot by slot */}
        <section aria-labelledby="slots-heading" className="min-w-0">
          <div role="tablist" aria-label="Pieces" className="flex gap-6 overflow-x-auto border-b border-[#1c1a17]/15 text-[15px] md:gap-9">
            {SLOTS.map((s) => (
              <button
                key={s.id}
                role="tab"
                type="button"
                aria-selected={tab === s.id}
                onClick={() => setTab(s.id)}
                className={`-mb-px shrink-0 border-b-2 pb-3 transition-colors ${tab === s.id ? "border-[#a3262b] text-[#a3262b]" : "border-transparent hover:text-[#a3262b]"}`}
              >
                <span className="font-semibold tabular-nums">{s.number}</span> {s.label}
              </button>
            ))}
          </div>

          <div className="mt-7 flex items-end justify-between gap-4">
            <h2 id="slots-heading" className="font-serif text-[1.9rem] tracking-[-0.01em]" aria-live="polite">
              {pieces.length} {pieces.length === 1 ? "piece" : "pieces"} selected
            </h2>
            <ResetButton onReset={reset} disabled={isDefault} />
          </div>

          <p className="mt-1 text-[14px] text-[#1c1a17]/70 tabular-nums" aria-live="polite">
            {pieces.length ? `${total ? `${priced ? "" : "From "}${formatCollectionPrice(total)}` : "Price on request"} · Made to order` : "Nothing chosen yet"}
          </p>

          <ul className="mt-4 divide-y divide-[#1c1a17]/12 border-y border-[#1c1a17]/12">
            {SLOTS.map((s) => {
              const c = state.slots[s.id];
              const product = c && optionsFor(s.id).find((p) => p.id === c.id);
              const img = product ? imageFor(product, c!.color) : undefined;
              return (
                <li key={s.id} className="flex flex-wrap items-center gap-3 py-4">
                  <button type="button" onClick={() => openTab(s.id)} className="group flex min-w-0 flex-1 items-center gap-5 text-left">
                    <span className="relative block h-24 w-24 shrink-0 overflow-hidden bg-[#e6ddd0]">
                      {img ? <Image src={img} alt="" fill sizes="96px" className="object-contain p-2 transition-transform duration-500 group-hover:scale-105" /> : <span className="flex h-full items-center justify-center font-serif text-3xl text-[#1c1a17]/25">+</span>}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-serif text-[1.45rem] leading-tight">{s.label}</span>
                      <span className="mt-1 block truncate text-[14px] text-[#1c1a17]/70">
                        {product ? `${product.name} / ${c!.color}` : s.optional ? "Optional · choose a layer" : "Choose"}
                      </span>
                      {!product && s.optional ? <span className="mt-1 block text-[13px] text-[#a3262b]">+ Add</span> : null}
                    </span>
                  </button>
                  <label className="flex shrink-0 cursor-pointer flex-col items-center gap-1 text-[10px] text-[#1c1a17]/60">
                    <input
                      type="checkbox"
                      checked={Boolean(product)}
                      onChange={() => toggle(s.id)}
                      className="peer sr-only"
                      aria-label={`${product ? "Remove" : "Include"} ${s.label.toLowerCase()}`}
                    />
                    <span
                      aria-hidden
                      className={`flex h-6 w-6 items-center justify-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#a3262b] ${product ? "border-[#a3262b] text-[#a3262b]" : "border-[#1c1a17]/40"}`}
                    >
                      {product ? (
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12.5l4.5 4.5L19 7" />
                        </svg>
                      ) : null}
                    </span>
                    {product ? "Selected" : ""}
                  </label>
                  {c && product && (
                    <label className="w-full text-xs text-[#1c1a17]/70">
                      {s.label} size or fit
                      <input
                        value={c.size ?? ""}
                        maxLength={80}
                        placeholder="Optional"
                        className="mt-1 block min-h-11 w-full border border-[#1c1a17]/20 bg-transparent px-3 text-base"
                        onChange={(event) => {
                          const size = event.currentTarget.value;

                          setState((current) => ({
                            ...current,
                            slots: { ...current.slots, [s.id]: { ...c, size } },
                          }));
                        }}
                      />
                    </label>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Options for the active slot */}
          <div ref={optionsRef} role="tabpanel" aria-label={tabDef.plural} className="scroll-mt-28 pt-8">
            <p className="text-[11px] tracking-[0.24em] text-[#1c1a17]/60 uppercase">
              {tabDef.number} · {tabDef.plural}
            </p>
            <ul key={tab} className="mt-4 grid animate-[msfade_500ms_ease] grid-cols-2 gap-4 sm:grid-cols-3">
              {optionsFor(tab).map((product) => {
                const current = state.slots[tab];
                const active = current?.id === product.id;
                const color = active ? current!.color : product.colors[0]!;
                const img = imageFor(product, color);
                return (
                  <li key={product.id} className={`flex flex-col border p-2 transition-colors ${active ? "border-[#a3262b] bg-[#ede5da]" : "border-transparent"}`}>
                    <button type="button" onClick={() => choose(tab, product, color)} className="group block w-full flex-1 text-left" aria-pressed={active}>
                      <span className="relative block aspect-[4/5] overflow-hidden bg-[#ebe3d6]">
                        {img ? <Image src={img} alt={`${product.name} in ${color}`} fill sizes="(min-width: 1024px) 15vw, 45vw" className="object-contain p-3 mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.04]" /> : null}
                      </span>
                      <span className="mt-3 block min-h-[2.6em] font-serif text-[1.1rem] leading-tight">{product.name}</span>
                      <span className="mt-0.5 block text-[12px] text-[#1c1a17]/60">{`${product.status === "development" ? "Design preview" : "Made to order"}${product.priceUsd ? ` · ${formatCollectionPrice(product.priceUsd)}` : ""}`}</span>
                    </button>
                    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={`${product.name} colours`}>
                      {product.colors.map((col) => (
                        <Swatch key={col} color={col} label={product.name} active={active && current!.color === col} onPick={() => choose(tab, product, col)} />
                      ))}
                    </div>
                    <p className="mt-2 text-xs">{active ? <strong className="text-[#94242a]">✓ Selected · </strong> : null}{color}</p>
                    {picturedColor(product, color) ? <p className="mt-1 text-[11px] text-[#1c1a17]/55">Pictured in {picturedColor(product, color)}</p> : null}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-10 grid gap-3">
            {pieces.length > 0 && <div className="border-y border-black/20 py-5">
              <div role="status" ref={receipt} tabIndex={-1} aria-live="polite" className="scroll-mt-32 focus:outline-none">
                <p className="text-[11px] uppercase tracking-[.16em] text-[#932329]">{closet.warning ? "Storage unavailable" : saved ? "✓ Saved in My Closet" : lastSaved ? "Unsaved changes" : "Your selection"}</p>
                <h3 className="mt-2 break-words font-serif text-2xl">{saved?.name || draftName.trim() || title}</h3>
                <p className="mt-1 text-sm tabular-nums">{summary}</p>
              </div>
              <ol className="mt-4 divide-y divide-black/10">
                {pieces.map(p => {
                  const src = imageFor(p.product, p.color);
                  return <li key={p.slot} className="flex items-center gap-3 py-2">
                    <span className="relative h-16 w-14 shrink-0 bg-[#ede6db]">{src && <Image fill sizes="56px" src={src} alt="" className="object-contain p-1 mix-blend-multiply" />}</span>
                    <div className="min-w-0 flex-1"><p className="font-serif text-base leading-tight">{p.product.name}</p>
                    <p className="mt-1 break-words text-xs text-black/70">{p.color}{p.size && " · " + p.size}</p></div>
                    <span className="text-xs tabular-nums">{p.product.priceUsd ? formatCollectionPrice(p.product.priceUsd) : "Enquire"}</span>
                  </li>;
                })}
              </ol>
              {!saved && <label className="mt-4 block text-sm">Name this look (optional)
                <input className="mt-2 block h-12 w-full border border-black/30 bg-transparent px-3 text-base" placeholder={title} maxLength={60} value={draftName} onChange={e => setDraftName(e.target.value)} />
              </label>}
            </div>}
            {closet.warning && <p role="alert" className="text-sm text-[#94242a]">{closet.warning}</p>}
            {saved && !closet.warning ?
              <Link href={"/closet?" + new URLSearchParams({group:saved.id}) + "#saved-looks"} className="flex min-h-14 items-center justify-center bg-[#a3262b] text-[#f5f0e8]">View saved look in My Closet →</Link> :
              <button type="button" onClick={saveLook} disabled={!pieces.length || !!saved} className="flex min-h-14 items-center justify-center bg-[#a3262b] text-[#f5f0e8] disabled:opacity-40">
                {lastSaved ? "Save as a new look" : "Save this look"} →
              </button>}
            {pieces.length > 0 && <Link href={enquiryHrefFor(state)} className="flex min-h-14 items-center justify-center border border-[#1c1a17]">Enquire about this look →</Link>}
            <p className="text-center text-xs text-black/65">Saved on this browser only. Saving a look does not place an order.</p>
          </div>
        </section>
      </div>

      {/* Add a piece: optional layers */}
      <section data-reveal className="ms-reveal mx-auto mt-20 max-w-[1440px] border-t border-[#1c1a17]/15 px-5 pt-12 md:px-10" aria-labelledby="add-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="add-heading" className="font-serif text-[clamp(2.5rem,1.8rem+3vw,4.5rem)] tracking-[-0.03em]">Add a piece.</h2>
          <p className="text-[11px] tracking-[0.3em] uppercase">Optional layers</p>
        </div>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {optionsFor("layer").map((product) => {
            const current = state.slots.layer;
            const active = current?.id === product.id;
            const color = active ? current!.color : product.colors[0]!;
            const img = imageFor(product, color);
            return (
              <li key={product.id} className="grid grid-cols-[7.5rem_1fr] gap-4">
                <Link href={`${catalogueHref(product.id)}?${new URLSearchParams({ color })}`} className="relative block aspect-[4/5] overflow-hidden bg-[#e6ddd0]">
                  {img ? <Image src={img} alt={`${product.name} in ${color}`} fill sizes="120px" className="object-contain p-2" /> : null}
                </Link>
                <div className="flex flex-col">
                  <p className="font-serif text-[1.25rem] leading-tight">{product.name}</p>
                  <p className="mt-1 text-[13px] text-[#1c1a17]/65">{color}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.colors.map((col) => (
                      <Swatch key={col} color={col} label={product.name} active={active && current!.color === col} onPick={() => choose("layer", product, col)} />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => choose("layer", product, color)}
                    className={`mt-auto inline-flex h-9 items-center gap-2 self-start border px-3 text-[13px] transition-colors ${active ? "border-[#a3262b] bg-[#a3262b] text-[#f5f0e8]" : "border-[#a3262b] text-[#a3262b] hover:bg-[#a3262b] hover:text-[#f5f0e8]"}`}
                  >
                    {active ? "In your look ✓" : "Add to look →"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Another way to wear it */}
      <section data-reveal className="ms-reveal mt-20 bg-[#e2d9cb]" aria-labelledby="another-heading">
        <h2 id="another-heading" className="px-5 py-8 text-center font-serif text-[clamp(2.2rem,1.6rem+3vw,4.25rem)] leading-none tracking-[-0.03em] md:py-12">
          Another way to wear it.
          <span className="mx-auto mt-4 block h-px w-12 bg-[#a3262b]" aria-hidden />
        </h2>
        <div className="grid md:grid-cols-2">
          {others.map((o) => (
            <figure key={o.slug} className="relative aspect-[4/5] overflow-hidden md:aspect-[5/6]">
              <Image src={o.image} alt={o.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top transition-transform duration-[1200ms] hover:scale-[1.03]" />
              <div className="absolute inset-x-0 bottom-8 flex justify-center gap-3">
                <button type="button" onClick={() => { update(() => startLook(o.slug)); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="inline-flex h-11 items-center gap-2 bg-[#a3262b] px-5 text-[14px] text-[#f5f0e8] hover:opacity-90">
                  Start from this look <span aria-hidden>→</span>
                </button>
                <Link href={lookHref(o.slug)} className="inline-flex h-11 items-center bg-[#f3ede4]/90 px-5 text-[14px] backdrop-blur-sm">
                  Explore look
                </Link>
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* Conversation band */}
      <section className="bg-[#1c1a17] text-[#f3ede4]" aria-labelledby="conversation-heading">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-14 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <h2 id="conversation-heading" className="font-serif text-[clamp(2rem,1.5rem+2.5vw,3.5rem)] leading-[1.05]">
              Bring your look into
              <br />
              the conversation.
            </h2>
            <span className="mt-5 block h-px w-12 bg-[#a3262b]" aria-hidden />
          </div>
          {pieces.length > 0 && <Link href={enquiryHrefFor(state)} className="inline-flex h-14 items-center gap-3 self-start bg-[#a3262b] px-8 text-[16px] hover:opacity-90 md:self-auto">
            Enquire about this look <span aria-hidden>→</span>
          </Link>}
        </div>
      </section>

      {/* Phones: the live look stays in view while choosing, with a one-tap reset */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#1c1a17]/15 bg-[#f3ede4]/95 px-4 py-2.5 backdrop-blur-md lg:hidden" role="region" aria-label="Your look, live (summary)">
        <div className="mx-auto flex max-w-[640px] items-center gap-3">
          <ul className="flex min-w-0 flex-1 gap-1.5">
            {SLOTS.map((s) => {
              const c = state.slots[s.id];
              const product = c && optionsFor(s.id).find((p) => p.id === c.id);
              const img = product ? imageFor(product, c!.color) : undefined;
              return (
                <li key={s.id}>
                  <button type="button" onClick={() => openTab(s.id)} aria-label={product ? `${s.label}: ${product.name}, ${c!.color}` : `Add a ${s.label.toLowerCase()}`} className={`relative block h-12 w-10 overflow-hidden bg-[#e6ddd0] ${tab === s.id ? "outline outline-1 outline-offset-1 outline-[#a3262b]" : ""}`}>
                    {img ? <Image key={`${c!.id}-${c!.color}`} src={img} alt="" fill sizes="40px" className="animate-[msfade_450ms_ease] object-contain p-0.5" /> : <span className="flex h-full items-center justify-center text-[#1c1a17]/30">+</span>}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="shrink-0 text-right text-[12px] leading-tight tabular-nums">
            <span className="block text-[10px] tracking-[0.2em] text-[#1c1a17]/60 uppercase">{pieces.length} {pieces.length === 1 ? "piece" : "pieces"}</span>
            {pieces.length ? (total ? `${priced ? "" : "From "}${formatCollectionPrice(total)}` : "On request") : "None yet"}
          </p>
          <ResetButton onReset={reset} disabled={isDefault} compact />
        </div>
      </div>
    </div>
  );
}

function ResetButton({ onReset, disabled, compact }: { onReset: () => void; disabled: boolean; compact?: boolean }) {
  return (
    <button
      type="button"
      onClick={onReset}
      disabled={disabled}
      aria-label="Reset to the starting look"
      className={`inline-flex shrink-0 items-center gap-1.5 border border-[#1c1a17]/30 text-[12px] tracking-[0.12em] uppercase transition-colors hover:border-[#a3262b] hover:text-[#a3262b] disabled:pointer-events-none disabled:opacity-35 ${compact ? "h-10 px-3" : "mb-1 h-9 px-3.5"}`}
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" />
      </svg>
      Reset
    </button>
  );
}
