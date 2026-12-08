"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowDown, ChevronUp, List } from "lucide-react";

type Section = { id: string; label: string };

export function CollectionIndex({ sections }: { sections: readonly Section[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const index = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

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

  return (
    <nav
      ref={index}
      aria-label="Collection categories"
      className="sticky bottom-[max(.75rem,env(safe-area-inset-bottom))] z-30 mx-auto mt-6 w-full max-w-[26rem] text-[#1c1a17]"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="relative grid grid-cols-[1.15fr_1fr] rounded-md border border-[#1c1a17] bg-[#1c1a17] p-1 shadow-[0_8px_28px_#1c1a1733]">
        <button
          ref={trigger}
          type="button"
          aria-controls={panelId}
          aria-expanded={open}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-sm px-1.5 text-[11px] font-medium text-[#f5f0e8] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#f5f0e8] sm:gap-2 sm:text-xs"
          onClick={() => setOpen(!open)}
        >
          <List className="size-4 shrink-0" aria-hidden="true" />
          Browse collection
          <ChevronUp className={`size-3.5 shrink-0 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
        <div
          id={panelId}
          hidden={!open}
          className="absolute inset-x-0 bottom-full mb-2 max-h-[50svh] overflow-y-auto rounded-md border border-[#1c1a17]/20 bg-[#f5f0e8] p-1.5 shadow-[0_12px_32px_#1c1a172b]"
        >
          <ul className="grid grid-cols-2 gap-x-2">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="flex min-h-11 items-center justify-between gap-1 border-b border-[#1c1a17]/10 px-2 py-2 text-xs leading-snug hover:text-[#B03236] focus-visible:outline-2 focus-visible:outline-[#B03236] sm:px-3 sm:text-sm"
                  onClick={() => setOpen(false)}
                >
                  {label}
                  <ArrowDown className="size-3.5 shrink-0 text-[#B03236]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a
          href="#printed-jerseys"
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-sm bg-[#f5f0e8] px-1.5 text-[11px] font-medium hover:bg-white focus-visible:outline-2 focus-visible:outline-[#B03236] sm:gap-2 sm:text-xs"
          onClick={() => setOpen(false)}
        >
          Printed Jerseys
          <ArrowDown className="size-3.5 shrink-0 text-[#B03236]" aria-hidden="true" />
        </a>
      </div>
    </nav>
  );
}
