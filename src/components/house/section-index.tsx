"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUp, Check, ChevronUp } from "lucide-react";

type Section = { id: string; label: string };

export function SectionIndex({ sections, label, browseLabel }: {
  sections: readonly Section[];
  label: string;
  browseLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(sections[0]?.id);
  const panelId = useId();
  const index = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const activeSection = sections.find(({ id }) => id === activeId) ?? sections[0];

  useEffect(() => {
    const targets = sections.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [{ id, element }] : [];
    }).reverse();
    const firstTarget = targets[targets.length - 1];
    if (!firstTarget) return;

    let frame = 0;
    const updateSection = () => {
      frame = 0;
      const anchorOffset = parseFloat(getComputedStyle(firstTarget.element).scrollMarginTop) || 0;
      const readingLine = Math.max(anchorOffset + 2, window.innerHeight / 3);
      const activeTarget = targets.find(({ element }) => element.getBoundingClientRect().top <= readingLine);
      setActiveId((activeTarget ?? firstTarget).id);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateSection);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("pageshow", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      window.removeEventListener("pageshow", scheduleUpdate);
    };
  }, [sections]);

  useEffect(() => {
    if (!open) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !index.current?.contains(event.target)) setOpen(false);
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [open]);

  if (!activeSection) return null;

  return (
    <nav
      ref={index}
      aria-label={label}
      className="relative z-30 mx-auto mt-8 mb-4 w-full max-w-[30rem] font-sans text-[#1c1a17] lg:sticky lg:bottom-[max(.75rem,env(safe-area-inset-bottom))] lg:mt-6 lg:mb-0 lg:w-[calc(100%-1.5rem)]"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="relative grid grid-cols-[1fr_1.2fr] border border-[#1c1a17]/24 bg-[#f5f0e8] shadow-[0_6px_24px_#1c1a172b]">
        <button
          ref={trigger}
          type="button"
          aria-controls={panelId}
          aria-expanded={open}
          className="flex min-h-12 items-center justify-center gap-1.5 bg-[#1c1a17] px-2 text-[12px] font-medium text-[#f5f0e8] hover:bg-[#3a302b] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#f5f0e8] sm:gap-2 sm:text-[13px]"
          onClick={() => setOpen((value) => !value)}
        >
          {browseLabel}
          <ChevronUp className={`size-3.5 shrink-0 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
        <div
          id={panelId}
          hidden={!open}
          className="absolute inset-x-0 bottom-full mb-2 max-h-[52svh] overflow-y-auto overscroll-contain border border-[#1c1a17]/20 bg-[#f5f0e8] px-3 pt-1 pb-3 shadow-[0_12px_32px_#1c1a172b]"
        >
          <ul className="grid grid-cols-2 gap-x-3 sm:gap-x-5">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={id === activeSection.id ? "location" : undefined}
                  className="flex min-h-12 items-center justify-between gap-1 border-b border-[#1c1a17]/16 px-1.5 py-2 text-[13px] leading-snug hover:text-[#B03236] focus-visible:outline-2 focus-visible:outline-[#B03236] aria-[current=location]:bg-[#eee5d7] aria-[current=location]:font-semibold aria-[current=location]:text-[#B03236] sm:px-2 sm:text-sm"
                  onClick={() => setOpen(false)}
                >
                  {label}
                  {id === activeSection.id && <Check className="size-4 shrink-0" aria-hidden="true" />}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a
          href={`#${activeSection.id}`}
          aria-label={`Jump to the start of ${activeSection.label}`}
          className="flex min-h-12 min-w-0 items-center justify-between gap-2 px-2.5 text-[12px] font-medium leading-snug hover:bg-[#eee5d7] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#B03236] sm:px-4 sm:text-[13px]"
          onClick={() => setOpen(false)}
        >
          <span className="text-left">{activeSection.label}</span>
          <ArrowUp className="size-4 shrink-0 text-[#B03236]" aria-hidden="true" />
        </a>
      </div>
    </nav>
  );
}
