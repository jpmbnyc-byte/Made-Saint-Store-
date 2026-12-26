"use client";

import { cutoutFor } from "@/lib/footwear-cutouts";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { INTEGRATED_LOOK_ID, INTEGRATED_LOOK_PATH } from "@/lib/integrated-denim";
import { LIGA_RETRO_LOOKS } from "@/lib/liga-retro";
import { jerseyColorway, ligaRetroColorway, ligaRetroHref, lookBySlug as lineLookBySlug } from "@/lib/line-shop";
import { lineByRef } from "@/lib/line";
import { productHero } from "@/lib/imagery";
import { catalogueHref, houseProductById } from "@/lib/house-catalogue";
import { PRODUCTS, SIZES as RUNNER_SIZES } from "@/lib/business";
import { canonicalChoice, encodeState, imageFor, slotOf, type LookState } from "@/lib/look-builder";
import { OutfitBoard, type BoardPiece } from "@/components/look/outfit-board";
import { lookBySlug as wardrobeLookBySlug } from "@/lib/pieces";
import { capsuleBySlug, enquireCapsuleHref } from "@/lib/capsules";
import { archiveChapterBySlug } from "@/lib/archive-chapters";
import { removePiece, renameGroup, restorePiece, setPieceSize, type OutfitGroup, type PieceSelection } from "@/lib/closet";
import { useCloset } from "@/components/line/store";
import { formatCollectionPrice } from "@/lib/launch-assortment";
import { AddToLook } from "@/components/house/add-to-look";

const keyOf = (p: PieceSelection) => `${p.productRef}|${p.color}|${p.size}|${p.lookId}`;

function houseChoice(p: PieceSelection) {
  return canonicalChoice({ id: p.productRef, color: p.color, ...(p.size ? { size: p.size } : {}) });
}

function nameOf(p: PieceSelection) {
  if (p.kind === "house") return houseProductById(houseChoice(p).id)?.name ?? p.productRef;
  if (p.kind === "runner") return PRODUCTS.find((x) => x.id === p.productRef)?.name.replace("MADE SAiNT ", "") ?? p.productRef;
  return lineByRef(p.productRef)?.name ?? p.productRef;
}
function hrefOf(p: PieceSelection) {
  if (p.kind === "house") {
    const choice = houseChoice(p);
    return `${catalogueHref(choice.id)}?${new URLSearchParams({ color: choice.color, ...(choice.size ? { size: choice.size } : {}) })}`;
  }
  if (p.kind === "runner") return `/shop/${p.productRef}#gallery`;
  const liga = p.productRef === "R068" ? ligaRetroColorway(p.color) : null;
  return liga ? ligaRetroHref(liga) : `/line/${p.productRef.toLowerCase()}`;
}
function imageOf(p: PieceSelection) {
  if (p.kind === "house") {
    const { id, color } = houseChoice(p);
    const product = houseProductById(id);
    if (!product) return undefined;
    return imageFor(product, color);
  }
  if (p.kind === "runner") return cutoutFor(PRODUCTS.find((x) => x.id === p.productRef)?.image ?? "") || undefined;
  const ref = lineByRef(p.productRef)?.ref;
  if (!ref) return undefined;
  if (ref === "R068") return ligaRetroColorway(p.color)?.image ?? productHero(ref)?.src;
  if (ref === "R010") return jerseyColorway(p.color)?.image ?? productHero(ref)?.src;
  return productHero(ref)?.src;
}

/** The look photograph and builder link for a saved group, when it came from a starting look. */
function groupLook(group: OutfitGroup, pieces: PieceSelection[]) {
  const buildSlug = pieces.find((p) => p.lookId.startsWith("build-"))?.lookId.slice(6);
  const wardrobe = buildSlug ? wardrobeLookBySlug(buildSlug) : undefined;
  if (buildSlug === "blank" || wardrobe) {
    const state: LookState = { start: buildSlug ?? "blank", slots: {} };
    for (const p of pieces.filter((x) => x.kind === "house")) {
      const choice = houseChoice(p);
      const slot = slotOf(choice.id);
      if (slot) state.slots[slot] = choice;
    }
    return { image: wardrobe?.image, alt: wardrobe?.alt, edit: `/look?${encodeState(state)}` };
  }
  if (group.lookId.startsWith("style-edit-")) {
    const q = new URLSearchParams({ pieces: pieces.map((p) => `${p.productRef}~${p.color}`).join(","), ...(pieces.length > 5 ? { capsule: "1", minimum: String(Math.min(16, pieces.length)) } : {}) });
    const occasion = /^The Edit: (?:capsule for )?(\w+)$/.exec(group.name)?.[1];
    if (occasion) q.set("occasion", occasion);
    return { image: undefined, alt: undefined, edit: `/look/edit?${q}` };
  }
  const line = group.lookId ? lineLookBySlug(group.lookId) : undefined;
  return line ? { image: line.image, alt: line.alt, edit: `/line/looks/${line.slug}` } : null;
}

/** A saved look's own garments, in the colours chosen, one per slot. */
function boardOf(pieces: PieceSelection[]): BoardPiece[] {
  const out: BoardPiece[] = [];
  for (const p of pieces) {
    if (p.kind !== "house") continue;
    const choice = houseChoice(p);
    const product = houseProductById(choice.id);
    const slot = slotOf(choice.id);
    if (product && slot && !out.some((b) => b.slot === slot)) out.push({ slot, product, color: choice.color });
  }
  return out;
}

function enquiryFor(pieces: PieceSelection[], title = "My Closet", scope = "look") {
  const note = `${title}: ${pieces.map((p) => `${nameOf(p)}${p.color ? `, ${p.color}` : ""}${p.size ? `, size ${p.size}` : ""}`).join("; ")}.`;
  return `/wardrobe?${new URLSearchParams({ note, scope }).toString()}#introduction`;
}

const label = "text-[11px] tracking-[0.3em] uppercase";

export function ClosetWorkspace() {
  const closet = useCloset();
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [tab, setTab] = useState<"pieces" | "looks">("pieces");
  useEffect(() => {
    if (window.location.hash === "#saved-looks") {
      setTab("looks");
      setActiveGroup(new URLSearchParams(window.location.search).get("group"));
    }
  }, []);
  const [undo, setUndo] = useState<PieceSelection | null>(null);
  const pieces = closet.data.pieces;
  const groups = closet.data.groups;
  const groupPieces = useMemo(
    () => new Map(groups.map((g) => [g.id, pieces.filter((p) => p.groupIds.includes(g.id) || (g.lookId && p.lookId === g.lookId))])),
    [groups, pieces],
  );

  function remove(p: PieceSelection) {
    const result = removePiece(closet.data, p.productRef, p.color, p.size, p.lookId);
    closet.commit(result.data);
    setUndo(result.removed);
  }

  return (
    <div className="bg-[#f3ede4] text-[#1c1a17]">
      {/* Masthead */}
      <header className="relative overflow-hidden border-b border-[#1c1a17]/10">
        <div className="mx-auto grid max-w-[1440px] items-end md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="px-5 pt-12 pb-10 md:px-10 md:pt-20 md:pb-16">
            <p className={label}>Saved pieces and looks</p>
            <span className="mt-4 block h-px w-12 bg-[#1c1a17]" aria-hidden />
            <h1 className="mt-6 font-serif text-[clamp(2.8rem,1.9rem+4vw,6rem)] leading-[0.98] tracking-[-0.035em]">
              Your wardrobe,
              <br />
              <span className="text-[#B03236]">taking shape.</span>
            </h1>
            <p className="mt-6 font-serif text-[1.25rem] italic text-[#1c1a17]/80">Keep the pieces and looks you return to.</p>
          </div>
          <div className="relative hidden aspect-[31/25] md:block">
            <Image src="/house-page/closet-ines.webp" alt="Inès in a butter knit and ivory trousers" fill priority sizes="45vw" className="object-cover" />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div id="saved-looks" role="tablist" aria-label="My Closet" className="mt-8 flex scroll-mt-28 gap-8 border-b border-[#1c1a17]/15">
          {(
            [
              ["pieces", `Saved pieces${pieces.length ? ` (${pieces.length})` : ""}`],
              ["looks", `Saved looks${groups.length ? ` (${groups.length})` : ""}`],
            ] as const
          ).map(([id, text]) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`-mb-px border-b-2 pb-3 font-serif text-[1.35rem] transition-colors ${tab === id ? "border-[#B03236] text-[#B03236]" : "border-transparent hover:text-[#B03236]"}`}
            >
              {text}
            </button>
          ))}
        </div>
        {closet.warning ? <p className="mt-3 text-sm">{closet.warning}</p> : null}

        {tab === "pieces" ? (
          pieces.length === 0 ? (
            <div className="py-16">
              <p className="max-w-lg font-serif text-[1.6rem] leading-snug">Nothing saved yet. Save a piece from the collection, or build a look and keep it here.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/look" className="inline-flex h-12 items-center bg-[#B03236] px-6 text-[14px] text-[#f5f0e8]">Make it your look →</Link>
                <Link href="/collection" className="inline-flex h-12 items-center border border-[#1c1a17] px-6 text-[14px]">Explore the collection</Link>
              </div>
            </div>
          ) : (
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 py-10 lg:grid-cols-4">
              {pieces.map((p) => {
                const img = imageOf(p);
                return (
                  <li key={keyOf(p)} className="flex flex-col">
                    <Link href={hrefOf(p)} className="group relative block aspect-[4/5] overflow-hidden bg-[#e6ddd0]">
                      {img ? <Image src={img} alt={`${nameOf(p)}${p.color ? ` in ${p.color}` : ""}`} fill sizes="(min-width: 1024px) 23vw, 46vw" className={`transition-transform duration-700 group-hover:scale-[1.04] ${p.kind === "house" || /cutouts|liga-retro|\/home\/card|\/jeans\//.test(img) ? "object-contain p-[8%]" : "object-cover object-top"}`} /> : null}
                      <svg aria-hidden viewBox="0 0 24 24" className="absolute top-3 right-3 h-5 w-5 fill-[#B03236]">
                        <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3.1 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.8 0 6 3.8 4.5 7.2C19.5 16.4 12 21 12 21z" />
                      </svg>
                    </Link>
                    <p className="mt-3 font-serif text-[1.3rem] leading-tight">{nameOf(p)}</p>
                    <p className="mt-1 text-[13px] text-[#1c1a17]/65">{[p.color, p.size && `Size ${p.size}`].filter(Boolean).join(" · ") || "Colour to confirm"}</p>
                    {p.kind === "runner" ? (
                      <label className="mt-2 text-[11px] tracking-[0.14em] uppercase">
                        Size
                        <select
                          value={p.size}
                          onChange={(e) => closet.commit(setPieceSize(closet.data, p.productRef, p.color, p.size, p.lookId, e.target.value, new Date().toISOString()))}
                          className="mt-1 block h-10 w-full border border-[#1c1a17]/20 bg-transparent px-2 text-[14px] normal-case tracking-normal"
                        >
                          {["", ...RUNNER_SIZES].map((s) => (
                            <option key={s || "none"} value={s}>{s || "Not chosen"}</option>
                          ))}
                        </select>
                      </label>
                    ) : null}
                    <div className="mt-auto flex items-center justify-between pt-3 text-[13px]">
                      <button type="button" onClick={() => remove(p)} className="border-b border-[#1c1a17]/40 pb-0.5 hover:border-[#1c1a17]">
                        Remove
                      </button>
                      <Link href={hrefOf(p)} className="border-b border-[#B03236] pb-0.5 text-[#B03236]">View piece →</Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          )
        ) : groups.length === 0 ? (
          <div className="py-16">
            <p className="max-w-lg font-serif text-[1.6rem] leading-snug">No saved looks yet. Build one and it will wait for you here.</p>
            <Link href="/look" className="mt-8 inline-flex h-12 items-center bg-[#B03236] px-6 text-[14px] text-[#f5f0e8]">Make it your look →</Link>
          </div>
        ) : (
          <ul className="grid gap-x-6 gap-y-12 py-10 sm:grid-cols-2 lg:grid-cols-3">
            {[...groups].reverse().sort((a,b) => Number(b.id === activeGroup) - Number(a.id === activeGroup)).map((g) => {
              const gp = groupPieces.get(g.id) ?? [];
              const capsule = g.lookId.startsWith("capsule-") ? capsuleBySlug(g.lookId.slice(8)) : undefined;
              const lead = capsule ? archiveChapterBySlug(capsule.slug)?.primary : undefined;
              const look = capsule
                ? { image: lead?.src ?? capsule.cardImage, alt: lead?.alt ?? capsule.alt, edit: `/wardrobe/capsules/${capsule.slug}` }
                : groupLook(g, gp);
              const ligaLook = LIGA_RETRO_LOOKS.find((item) => item.closetId === g.lookId);
              const previewLookHref = g.lookId === INTEGRATED_LOOK_ID ? INTEGRATED_LOOK_PATH : ligaLook?.href;
              const board = previewLookHref ? [] : boardOf(gp);
              const prices = gp.map(p => p.kind === "house" ? houseProductById(houseChoice(p).id)?.priceUsd : undefined);
              const sum = prices.reduce<number>((n,price) => n + (price ?? 0), 0);
              const estimate = sum ? (prices.every(Boolean) ? "" : "From ") + formatCollectionPrice(sum) : "";
              return (
                <li key={g.id} className={`flex min-w-0 flex-col border border-black/10 bg-[#faf8f4] p-3 ${g.id === activeGroup ? "outline outline-2 outline-offset-4 outline-[#B03236]" : ""}`}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#e6ddd0]">
                    {board.length ? (
                      <OutfitBoard pieces={board} variant="card" />
                    ) : look?.image ? (
                      <Image src={look.image} alt={look.alt ?? ""} fill sizes="(min-width: 1024px) 30vw, 46vw" className="object-cover object-top" />
                    ) : (
                      <ul className="grid h-full grid-cols-2 gap-1 p-1">
                        {gp.slice(0, 4).map((p) => {
                          const img = imageOf(p);
                          return <li key={keyOf(p)} className="relative bg-[#ebe3d6]">{img ? <Image src={img} alt="" fill sizes="15vw" className="object-contain p-3" /> : null}</li>;
                        })}
                      </ul>
                    )}
                  </div>
                  <div className="mt-4 flex flex-wrap justify-between gap-2 text-[11px] uppercase tracking-[.1em]">
                    <span className="text-[#B03236]">✓ Saved{gp.length ? " · " + gp.length + (gp.length === 1 ? " piece" : " pieces") : ""}</span>
                    <span className="tabular-nums">{estimate}</span>
                  </div>
                  <label className="sr-only" htmlFor={`name-${g.id}`}>Look name</label>
                  <input
                    id={`name-${g.id}`}
                    value={g.name}
                    onChange={(e) => closet.commit(renameGroup(closet.data, g.id, e.target.value))}
                    className="mt-2 w-full border-b border-black/15 bg-transparent font-serif text-[1.3rem] focus:border-[#1c1a17]/30 focus:outline-none"
                  />
                  <ol className="mt-2 flex-1 divide-y divide-black/10 text-sm">
                    {capsule ? <li>Private Wardrobe capsule</li> : gp.length ? gp.map((p) => (
                      <li key={keyOf(p)} className="py-2">
                        <Link href={hrefOf(p)} className="block hover:underline">{nameOf(p)}</Link>
                        <span className="block break-words text-xs text-black/65">{[p.color,p.size].filter(Boolean).join(" · ")}</span>
                      </li>
                    )) : <li>No pieces yet</li>}
                  </ol>
                  <div className="mt-4 grid gap-2 [&>a]:min-h-11 [&>a]:justify-center [&>a]:text-center">
                    {previewLookHref && <Link href={previewLookHref} className="inline-flex h-10 items-center border border-[#1c1a17] px-4 text-[13px]">View look</Link>}
                    {look ? <Link href={look.edit} className="inline-flex h-10 items-center border border-[#1c1a17] px-4 text-[13px]">{capsule ? "View capsule" : "Edit look"}</Link> : null}
                    <Link href={capsule ? enquireCapsuleHref(capsule.slug) : enquiryFor(gp, g.name)} className="inline-flex h-10 items-center bg-[#B03236] px-4 text-[13px] text-[#f5f0e8]">Enquire about look →</Link>
                    {gp.length > 0 && (
                      <Link href={enquiryFor(gp, g.name, "season")} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">
                        Build a wardrobe from this look
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {undo ? (
          <p role="status" className="pb-6 text-[14px]">
            Removed {nameOf(undo)}.{" "}
            <button type="button" className="text-[#B03236] underline underline-offset-4" onClick={() => { closet.commit(restorePiece(closet.data, undo)); setUndo(null); }}>
              Undo
            </button>
          </p>
        ) : null}

        {/* Selection summary */}
        {pieces.length > 0 ? (
          <aside className="mb-16 grid gap-8 border border-[#1c1a17]/15 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-10" aria-labelledby="summary-heading">
            <div>
              <h2 id="summary-heading" className="font-serif text-[2rem] leading-tight">
                {pieces.length} {pieces.length === 1 ? "piece" : "pieces"} selected.
              </h2>
              <ul className="mt-5 flex flex-wrap gap-3">
                {pieces.slice(0, 6).map((p) => {
                  const img = imageOf(p);
                  return (
                    <li key={keyOf(p)} className="flex items-center gap-3 pr-3">
                      <span className="relative block h-14 w-14 bg-[#e6ddd0]">{img ? <Image src={img} alt="" fill sizes="56px" className="object-contain p-1" /> : null}</span>
                      <span className="text-[14px]">{nameOf(p)}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-[13px] text-[#1c1a17]/55">Saved on this browser. Nothing is reserved or charged until you enquire.</p>
            </div>
            <div className="grid gap-3 md:w-72">
              <Link href={enquiryFor(pieces, "Wardrobe brief from My Closet", "season")} className="flex h-12 items-center justify-center bg-[#B03236] text-[15px] text-[#f5f0e8]">Build a wardrobe from this selection →</Link>
              <Link href="/collection" className="flex h-12 items-center justify-center border border-[#1c1a17] text-[15px]">Continue exploring →</Link>
            </div>
          </aside>
        ) : null}
      </div>

      {/* A piece to bring it together */}
      <section className="border-t border-[#1c1a17]/10 bg-[#ebe3d6]" aria-labelledby="together-heading">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-20">
          <h2 id="together-heading" className="font-serif text-[clamp(2.2rem,1.6rem+2.6vw,4rem)] tracking-[-0.03em]">A piece to bring it together.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-[1.4fr_1fr_1fr] md:items-center">
            <div className="relative aspect-[16/10] bg-[#e2d8c9]">
              <Image src="/home/card-1101.webp" alt="1101 Runner in Navy" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-contain p-[6%]" />
            </div>
            <div className="relative aspect-[4/5] bg-[#e2d8c9]">
              <Image src="/house-products/cutouts/cable-turtleneck.webp" alt="Cable Turtleneck in Black" fill sizes="(min-width: 768px) 25vw, 100vw" className="object-contain p-[10%]" />
            </div>
            <div>
              <p className="font-serif text-[2rem] leading-tight">Navy runner,
                <br />refined layers.</p>
              <p className="mt-3 text-[15px] text-[#1c1a17]/70">A considered colour moment that adds depth to your wardrobe.</p>
              <div className="mt-6 flex flex-col items-start gap-2">
                <AddToLook productId="1101-runner" color="Navy" />
                <AddToLook productId="cable-turtleneck" color="Black" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Private Wardrobe band */}
      <section className="bg-[#1c1a17] text-[#f3ede4]" aria-labelledby="wardrobe-band">
        <div className="mx-auto grid max-w-[1440px] md:grid-cols-2">
          <div className="relative aspect-[16/10] md:aspect-auto">
            <Image src="/home/colour-petrol-velour.webp" alt="Petrol velour track jacket with rust piping" fill sizes="50vw" className="object-cover object-[50%_20%] opacity-90" />
          </div>
          <div className="px-5 py-14 md:px-14 md:py-20">
            <h2 id="wardrobe-band" className="font-serif text-[clamp(2.2rem,1.6rem+2.6vw,3.75rem)] leading-[1.02]">A wardrobe
              <br />around your life.</h2>
            <p className="mt-5 max-w-sm text-[15px] text-[#f3ede4]/80">Begin with a conversation about how you dress.</p>
            <Link href="/wardrobe" className="mt-8 inline-flex h-12 items-center bg-[#B03236] px-6 text-[12px] tracking-[0.2em] uppercase">Discover Private Wardrobe</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
