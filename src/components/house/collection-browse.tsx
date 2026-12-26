"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Section = { id: string; label: string; content: ReactNode };
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B03236]";

export function CollectionBrowse({ sections, aliases }: { sections: Section[]; aliases: Record<string, string> }) {
  const [active, setActive] = useState(sections[0].id);
  const browse = useRef<HTMLDivElement>(null);
  const resolve = (hash: string) => {
    const id = hash.replace(/^#/, "");
    return sections.some((section) => section.id === id) ? id : aliases[id] ?? sections[0].id;
  };

  useEffect(() => {
    function sync() {
      const id = location.hash.slice(1);
      setActive(sections.some((section) => section.id === id) ? id : aliases[id] ?? sections[0].id);
    }
    function followLink(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      const link = target instanceof Element ? target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const id = url.hash.slice(1);
      if (sections.some((section) => section.id === id) || aliases[id]) {
        setActive(aliases[id] ?? id);
      }
    }
    sync();
    // A direct fragment should open the category at the top, not hide its selector
    // beneath the sticky site header. Product-level fragments retain their target.
    const initialId = location.hash.slice(1);
    let frame = 0;
    if (sections.some((section) => section.id === initialId) || ["tonal-launch", "tonal-launch-title", "matched-sets-title"].includes(initialId)) {
      frame = requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
    }
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    document.addEventListener("click", followLink, true);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
      document.removeEventListener("click", followLink, true);
    };
  }, [sections, aliases]);

  function select(id: string) {
    setActive(id);
    if (location.hash !== "#" + id) history.pushState(null, "", "#" + id);
    if (browse.current && browse.current.getBoundingClientRect().top < 90) {
      browse.current.scrollIntoView({ block: "start", behavior: "auto" });
    }
  }

  const selected = sections.find((section) => section.id === active) ?? sections[0];

  return (
    <div ref={browse} className="scroll-mt-24">
      <nav aria-label="Collection categories" className="border-y border-black/15 font-sans">
        <div className="flex items-center gap-3 py-2 lg:hidden">
          <label htmlFor="collection-category" className="shrink-0 text-sm">Category</label>
          <select id="collection-category" value={active} onChange={(event) => select(event.target.value)}
            className={`min-h-11 min-w-0 flex-1 border border-black/20 bg-transparent px-3 text-base ${focus}`}>
            {sections.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </select>
        </div>
        <div className="hidden flex-wrap items-center gap-x-5 lg:flex">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
              onClick={(event) => { if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); select(resolve(id)); } }}
              className={`inline-flex min-h-12 items-center border-b-2 px-0.5 text-sm ${active === id ? "border-[#B03236] font-semibold" : "border-transparent hover:border-black/40"} ${focus}`}>{label}</a>
          ))}
        </div>
      </nav>
      <p className="sr-only" aria-live="polite">{selected.label}</p>
      {sections.map(({ id, label, content }) => (
        <section key={id} id={id} hidden={active !== id} aria-labelledby={`${id}-title`} className="scroll-mt-24 py-5 md:py-7">
          <h2 id={`${id}-title`} className="font-serif text-3xl md:text-4xl">{label}</h2>
          {content}
        </section>
      ))}
    </div>
  );
}

/** Native horizontal scrolling, with explicit controls for mouse and keyboard users. */
export function CollectionRail({ children, label, count }: { children: ReactNode; label: string; count: number }) {
  const id = useId();
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    function sync() {
      if (!el) return;
      setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
    }
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    el.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => { observer.disconnect(); el.removeEventListener("scroll", sync); };
  }, []);
  function step(direction: number) {
    const el = rail.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    const second = el.children[1] as HTMLElement | undefined;
    const stride = first && second ? second.offsetLeft - first.offsetLeft : el.clientWidth;
    el.scrollBy({ left: direction * stride, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  const control = `inline-flex size-11 items-center justify-center border border-black/20 disabled:opacity-30 hover:enabled:border-black ${focus}`;
  return (
    <div className="mt-2">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="font-sans text-sm text-black/65">{count} {count === 1 ? "piece" : "pieces"}</span>
        {count > 1 && <div className="flex gap-2" aria-label={`${label} gallery controls`}>
          <button type="button" aria-label="Previous products" aria-controls={id} disabled={edges.start} onClick={() => step(-1)} className={control}><ChevronLeft size={20} aria-hidden="true" /></button>
          <button type="button" aria-label="Next products" aria-controls={id} disabled={edges.end} onClick={() => step(1)} className={control}><ChevronRight size={20} aria-hidden="true" /></button>
        </div>}
      </div>
      <ul id={id} ref={rail} aria-label={label} tabIndex={0} className={`relative grid grid-flow-col auto-cols-[66%] snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-4 sm:auto-cols-[44%] sm:gap-4 lg:auto-cols-[calc((100%_-_3rem)/4)] [&>li]:min-w-0 [&>li]:snap-start ${focus}`}>
        {children}
      </ul>
    </div>
  );
}
