"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ZoomViewer } from "@/components/shop/zoom-gallery";
import { OrderRequestForm } from "@/components/shop/order-request";
import { useCloset } from "@/components/line/store";
import { addPiece, createGroup } from "@/lib/closet";
import { formatCollectionPrice } from "@/lib/launch-assortment";
import type { GalleryExperience } from "@/lib/footwear-experience";
import styles from "./footwear-gallery.module.css";

type Model = GalleryExperience[number];
type Color = Model["colors"][number];
type Choice = { model: string; color: string };

function readSelection(models: GalleryExperience, model?: string | null, color?: string | null): Choice | null {
  const entry = models.find(item => item.id === model);
  if (!entry) return null;
  return { model: entry.id, color: (entry.colors.find(item => item.slug === color) ?? entry.colors[0]).slug };
}

function Shoe({ asset, name, color, eager = false, priority = false }: { asset: string; name: string; color: string; eager?: boolean; priority?: boolean }) {
  return <picture>
    <source type="image/avif" srcSet={`/footwear/lineup/${asset}.avif`} />
    {/* Exact source canvas: do not use a recrop or reflect the image. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`/footwear/lineup/${asset}.webp`} width={2000} height={1200} alt={`MADE SAiNT ${name} made-to-order sneaker in ${color}, side view`} loading={eager ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
  </picture>;
}

export function FootwearGallery({ models, initialModel, initialColor, sizes }: { models: GalleryExperience; initialModel?: string; initialColor?: string; sizes: readonly string[] }) {
  const [choice, setChoice] = useState<Choice | null>(() => readSelection(models, initialModel, initialColor));
  const [firstLight, setFirstLight] = useState(false);
  const [saved, setSaved] = useState("");
  const [lookIndex, setLookIndex] = useState(0);
  const [photoOpen, setPhotoOpen] = useState(false);
  const photoOpener = useRef<HTMLButtonElement | null>(null);
  const lineup = useRef<HTMLUListElement>(null);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const ignoreScroll = useRef(0);
  const closet = useCloset();
  const active = models.find(model => model.id === choice?.model);
  const color = active?.colors.find(item => item.slug === choice?.color);
  const look = color?.looks[lookIndex] ?? color?.looks[0];

  useEffect(() => {
    try {
      if (!sessionStorage.getItem("ms-footwear-first-light")) {
        sessionStorage.setItem("ms-footwear-first-light", "1");
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setFirstLight(true);
      }
    } catch { /* finished state is safe when storage is blocked */ }
  }, []);
  useEffect(() => {
    if (!firstLight) return;
    const timeout = setTimeout(() => setFirstLight(false), 1600);
    return () => clearTimeout(timeout);
  }, [firstLight]);
  useEffect(() => {
    function onPop() {
      const params = new URLSearchParams(window.location.search);
      const next = readSelection(models, params.get("model"), params.get("color")) ?? (matchMedia("(max-width: 767px)").matches ? readSelection(models, models[0]?.id) : null);
      setChoice(next);
      const nextModel = models.find(m => m.id === next?.model);
      if (nextModel) centerMobile(nextModel);
      setLookIndex(0);
      setSaved("");
    }
    window.addEventListener("popstate", onPop);
    return () => { window.removeEventListener("popstate", onPop); clearTimeout(scrollTimeout.current); };
    // The scroll target is based only on the current row and requested model.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [models]);

  function centerMobile(model: Model, instant = false) {
    const row = lineup.current;
    const item = row?.querySelector<HTMLElement>(`#model-${model.id}`);
    if (!row || !item || !matchMedia("(max-width: 767px)").matches) return;
    ignoreScroll.current = Date.now() + 650;
    row.scrollTo({ left: item.offsetLeft - row.offsetLeft - (row.clientWidth - item.clientWidth) / 2, behavior: instant || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const actual = readSelection(models, params.get("model"), params.get("color")) ?? (matchMedia("(max-width: 767px)").matches ? readSelection(models, models[0]?.id) : null);
    if (actual?.model !== choice?.model || actual?.color !== choice?.color) setChoice(actual);
    const selected = models.find(model => model.id === actual?.model);
    // Jump, do not glide: the first-visit reveal re-renders the row and cancels a smooth scroll.
    if (selected) centerMobile(selected, true);
    // Restore the exact lineup and page position when coming back from a detail link.
    try {
      const key = "ms-footwear-return:" + location.pathname + location.search;
      const raw = sessionStorage.getItem(key);
      if (raw) {
        sessionStorage.removeItem(key);
        const saved = JSON.parse(raw) as { y: number; x: number; time: number };
        if (Date.now() - saved.time < 600000 && Number.isFinite(saved.y) && Number.isFinite(saved.x)) {
          ignoreScroll.current = Date.now() + 1000;
          requestAnimationFrame(() => requestAnimationFrame(() => {
            lineup.current?.scrollTo({ left: saved.x, behavior: "instant" });
            window.scrollTo({ top: saved.y, behavior: "instant" });
          }));
        }
      }
    } catch { /* native history restoration remains available */ }
    // The initial URL is the only mount-time scroll target.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  function select(model: Model, swatch: Color, center = false) {
    if (choice?.model !== model.id || choice?.color !== swatch.slug) {
      setChoice({ model: model.id, color: swatch.slug });
      setLookIndex(0);
      setSaved("");
      const url = new URL(window.location.href);
      url.searchParams.set("model", model.id);
      url.searchParams.set("color", swatch.slug);
      url.hash = "";
      window.history.pushState(window.history.state, "", url);
    }
    if (center) centerMobile(model);
  }
  function openPhotos(event: React.MouseEvent<HTMLButtonElement>) {
    photoOpener.current = event.currentTarget;
    setPhotoOpen(true);
  }
  function chooseModel(model: Model) {
    const swatch = model.id === active?.id ? color ?? model.colors[0] : model.colors[0];
    select(model, swatch, true);
  }
  function onScroll() {
    if (!matchMedia("(max-width: 767px)").matches || Date.now() < ignoreScroll.current) return;
    clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      const row = lineup.current;
      if (!row || Date.now() < ignoreScroll.current) return;
      const center = row.getBoundingClientRect().left + row.clientWidth / 2;
      const closest = [...row.children].sort((a,b) => {
        const d = (el: Element) => Math.abs(el.getBoundingClientRect().left + el.getBoundingClientRect().width / 2 - center);
        return d(a) - d(b);
      })[0];
      const model = models.find(m => "model-" + m.id === closest?.id);
      if (model && model.id !== choice?.model) select(model, model.colors[0]);
    }, 180);
  }

  function addLook() {
    if (!active || !color || !look) return;
    const now = new Date().toISOString();
    const lookId = `footwear-${active.id}-${color.slug}-${lookIndex}`;
    let next = closet.data;
    for (const p of look.pieces) next = addPiece(next, { productRef: p.id, kind: "house", color: p.color, size: "", lookId }, now);
    const selected = next.pieces.filter(p => p.lookId === lookId && look.pieces.some(x => x.id === p.productRef && x.color === p.color));
    next = createGroup(next, `${active.name} · ${color.color}`, now, selected);
    closet.commit(next);
    setSaved("Look added to My Closet.");
  }

  return <>
    <section className={`${styles.gallery} ${firstLight ? styles.firstLight : ""}`} id="1101" aria-labelledby="footwear-heading">
      <div className={styles.heading}>
        <h1 id="footwear-heading">Footwear</h1>
        <p>Made to order. Made with conviction.</p>
      </div>
      <fieldset className={styles.mobileModels}>
        <legend className="sr-only">Choose model</legend>
        {models.map(model => <label key={model.id} className={choice?.model === model.id ? styles.chosen : ""}>
          <input className="sr-only" type="radio" name="mobile-model" checked={choice?.model === model.id} onChange={() => chooseModel(model)} />
          {model.name}
        </label>)}
      </fieldset>
      <fieldset className={styles.stage}>
        <legend className="sr-only">Choose model</legend>
        <ul ref={lineup} onScroll={onScroll} className={`${styles.lineup} ${active ? styles.hasSelection : ""}`} aria-label="Four footwear models">
          {models.map((model, index) => {
            const current = active?.id === model.id && color ? color : model.colors[0];
            const selected = active?.id === model.id;
            return <li key={model.id} id={"model-" + model.id} className={`${styles.model} ${selected ? styles.activeModel : ""}`} style={{ "--model-order": index } as React.CSSProperties}>
              <label className={styles.productLink}>
                <input className="sr-only" type="radio" name="gallery-model" checked={selected} onChange={() => chooseModel(model)} />
                <div className={styles.frame}>
                  <span className={styles.shadow} aria-hidden="true" />
                  <Shoe key={current.asset} asset={current.asset} name={model.name} color={current.color} eager priority={index === 0} />
                </div>
                <div className={`${styles.caption} ${selected ? styles.chosen : ""}`}>
                  <h2>{model.name}</h2>
                  <p>From {formatCollectionPrice(model.fromUsd)} <span aria-hidden="true">·</span> {model.colorwayCount} colorways</p>
                </div>
              </label>
            </li>;
          })}
        </ul>
      </fieldset>
      {active && color && <div className={styles.quickPhotos}>
        <button type="button" onClick={openPhotos} aria-label={`View all ${color.photos.length} photos of ${active.name}, ${color.color}`}>
          <span className={styles.photoPreviews} aria-hidden="true">{color.photos.slice(0, 2).map(photo => <img key={photo.src} src={photo.src} alt="" />)}</span>
          <span>View all {color.photos.length} photos</span><span aria-hidden="true">→</span>
        </button>
      </div>}
      <div className={styles.endnote}>
        <p className={styles.houseLine}>Once sinner. Made Saint.</p>
        <p>Design reference, not a photograph of a finished production sample.</p>
      </div>
      {active && color && <div className={styles.selection}>
        <div className={styles.selectionHeader}><h2>{active.name}</h2><span>{formatCollectionPrice(color.priceUsd)}</span></div>
        <fieldset className={styles.colorways}>
          <legend className={styles.controlLabel}>Choose colorway · {active.colors.length} colors</legend>
          <div className={styles.swatchRow}>
            {active.colors.map(swatch => <label key={swatch.slug} className={`${styles.swatch} ${swatch.slug === color.slug ? styles.chosen : ""}`}>
              <input className="sr-only" type="radio" name="colorway" checked={swatch.slug === color.slug} onChange={() => select(active, swatch)} />
              <Shoe asset={swatch.asset} name={active.name} color={swatch.color} eager />
              <span>{swatch.color}</span>
            </label>)}
          </div>
        </fieldset>
        <div aria-live="polite" className={styles.details}>
          <p>{color.color}{color.edition ? " · " + color.edition : ""} · {formatCollectionPrice(color.priceUsd)}</p>
          <p>{color.material}</p>
          <Link href={color.href} onClick={() => {
            try {
              sessionStorage.setItem("ms-footwear-return:" + location.pathname + location.search, JSON.stringify({ y: window.scrollY, x: lineup.current?.scrollLeft ?? 0, time: Date.now() }));
            } catch { /* native history restoration remains available */ }
          }}>View product details</Link>
        </div>
      </div>}
    </section>
    {active && color && <>
      {look && <section className={styles.lookSection} aria-labelledby="look-title">
        <h2 id="look-title">Head to toe.</h2>
        {color.looks.length > 1 && <fieldset className={styles.lookChoices}><legend className="sr-only">Choose look</legend>
          {color.looks.map((item,i) => <label key={item.label} className={i === lookIndex ? styles.chosen : ""}><input type="radio" className="sr-only" name="look" checked={i === lookIndex} onChange={() => {setLookIndex(i);setSaved("");}} />{item.label}</label>)}
        </fieldset>}
        <div className={styles.lookGrid}>
          {look.editorial && <div className={styles.editorial}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={look.editorial.src} alt={look.editorial.alt} loading="lazy" />
          </div>}
          <div className={styles.lookList}>
            {look.pieces.map((piece, i) => <div className={styles.piece} key={piece.id + piece.color}>
              <div><span>{i === 0 ? active.name : piece.name}</span><small>{piece.color}</small></div>
              <span>{formatCollectionPrice(piece.priceUsd)}</span>
            </div>)}
            <div className={styles.piece}><strong>Total</strong><strong>{formatCollectionPrice(look.totalUsd)}</strong></div>
            <p>{look.reason}</p>
            <div className={styles.actions}><button type="button" onClick={addLook}>Add this look</button><Link href={look.href}>Change a piece</Link></div>
            <p role="status">{saved}{closet.warning ? " " + closet.warning : ""}</p>
            {saved && <Link href="/closet">View My Closet</Link>}
          </div>
        </div>
      </section>}
      <section id="footwear-order" className={styles.order} aria-labelledby="order-title">
        <h2 id="order-title">Made for you.</h2>
        <p>{active.name} · {color.color} · {formatCollectionPrice(color.priceUsd)}</p>
        <OrderRequestForm key={color.orderId} productId={color.orderId} colourway={active.name + " — " + color.color} priceUsd={color.priceUsd} sizes={sizes} />
      </section>
      <section className={styles.meaning} aria-labelledby="meaning-title">
        <h2 id="meaning-title">{active.name}</h2><p>{active.founder.text}</p>
        {active.founder.link && <Link href={active.founder.link.href}>{active.founder.link.label}</Link>}
      </section>
      <div className={styles.mobileBar}><div>{color.color}<small>{formatCollectionPrice(color.priceUsd)}</small></div><button type="button" onClick={openPhotos}>Photos ({color.photos.length})</button><a href="#footwear-order">Choose size</a></div>
      {photoOpen && <ZoomViewer images={color.photos} start={0} productName={`${active.name} — ${color.color}`} background="#fff" footwearMobile onClose={() => { setPhotoOpen(false); photoOpener.current?.focus({ preventScroll: true }); }} />}
    </>}
  </>;
}
