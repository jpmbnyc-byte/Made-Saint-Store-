"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Section tabs that stick under the site header. The active section is
 * underlined as you scroll; tapping a tab glides to its section. On phones the
 * strip scrolls sideways and keeps the active tab in view.
 */
export function CategoryTabs({ items }: { items: readonly { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const [top, setTop] = useState(0);
  const bar = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const clicking = useRef(false);

  // Sit directly under the sticky site header, whatever its height.
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header.sticky");
    if (!header) return;
    const measure = () => setTop(header.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);

  // Underline the section currently under the bar.
  useEffect(() => {
    const onScroll = () => {
      if (clicking.current) return;
      const line = top + (bar.current?.offsetHeight ?? 0) + 24;
      let current = items[0]?.id ?? "";
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = item.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items, top]);

  // Keep the active tab visible in the sideways strip.
  useEffect(() => {
    const tab = strip.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    const s = strip.current;
    if (!tab || !s) return;
    const left = tab.offsetLeft - (s.clientWidth - tab.offsetWidth) / 2;
    s.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);

  function go(id: string, event: React.MouseEvent) {
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    const offset = top + (bar.current?.offsetHeight ?? 0) + 8;
    const y = el.getBoundingClientRect().top + window.scrollY - offset;
    setActive(id);
    clicking.current = true;
    window.scrollTo({ top: y, behavior: "smooth" });
    window.history.replaceState(null, "", `#${id}`);
    window.setTimeout(() => (clicking.current = false), 700);
  }

  return (
    <nav
      ref={bar}
      aria-label="Collection categories"
      style={{ top }}
      className="sticky z-30 -mx-5 border-b border-[#1c1a17]/10 bg-[#f5f0e8]/95 backdrop-blur-md md:-mx-10"
    >
      <div
        ref={strip}
        className="flex gap-7 overflow-x-auto px-5 [scrollbar-width:none] md:justify-center md:gap-10 md:px-10 [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,transparent,#000_20px,#000_calc(100%-28px),transparent)] md:[mask-image:none]"
      >
        {items.map((item) => (
          <a
            key={item.id}
            data-id={item.id}
            href={`#${item.id}`}
            onClick={(event) => go(item.id, event)}
            aria-current={active === item.id ? "true" : undefined}
            className={`relative shrink-0 py-3.5 text-[11px] tracking-[0.18em] whitespace-nowrap uppercase transition-colors ${
              active === item.id ? "text-[#B03236]" : "text-[#1c1a17]/60 hover:text-[#1c1a17]"
            }`}
          >
            {item.label}
            <span
              aria-hidden
              className={`absolute inset-x-0 bottom-0 h-px bg-[#B03236] transition-opacity ${active === item.id ? "opacity-100" : "opacity-0"}`}
            />
          </a>
        ))}
      </div>
    </nav>
  );
}
