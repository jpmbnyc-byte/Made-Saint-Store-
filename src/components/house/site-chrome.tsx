"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { LettersForm } from "@/components/house/letters-form";
import { Wordmark } from "@/components/house/wordmark";
import { KILDARE_PATH } from "@/lib/kildare";
import { LIGA_RETRO_PATH } from "@/lib/liga-retro";
import { COLLECTION_SECTIONS } from "@/lib/house-catalogue";

type NavKey = "collection" | "jerseys" | "pieces" | "wardrobe" | "closet" | "checkout" | "enquire" | "shop" | "house";
type MenuSection = "shop" | "editorial" | "services";

const collection = { href: "/collection", label: "The Collection" };
const sets = { href: "/collection#shop-sets", label: "Shop Sets" };
const categories = COLLECTION_SECTIONS.map(({ id, label }) => ({ href: id === "footwear" ? "/shop" : `/collection#${id}`, label }));
const ligaRetro = { href: LIGA_RETRO_PATH, label: "Liga Retro" };
const kildare = { href: KILDARE_PATH, label: "Saint Brigid of Kildare" };
const looks = { href: "/pieces", label: "The Looks" };
const campaigns = { href: "/campaign", label: "Saint John the Forerunner" };
const archive = { href: "/wardrobe/capsules", label: "Capsules" };
const house = { href: "/brand", label: "The Lived Saints" };
const wardrobe = { href: "/wardrobe", label: "Private Wardrobe" };
const tailor = { href: "/virtual-tailor", label: "The Virtual Tailor" };
const edit = { href: "/look/edit", label: "The Edit" };
const myFit = { href: "/look/fit", label: "My Fit" };
const closet = { href: "/closet", label: "My Closet" };
const clientCare = { href: "/client-care", label: "Client Care" };
const enquire = { href: "/wardrobe#introduction", label: "Write to Us" };
const bag = { href: "/bag", label: "Bag" };

const menus = {
  shop: { label: "Shop", links: [collection, sets, ...categories] },
  editorial: { label: "The House", links: [house, kildare, campaigns, ligaRetro, looks, archive] },
  services: { label: "Made to Measure", links: [tailor, edit, myFit, enquire, clientCare] },
} satisfies Record<MenuSection, { label: string; links: readonly { href: string; label: string }[] }>;

const menuSections: MenuSection[] = ["shop", "editorial", "services"];
const focusStyle = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B03236]";
const barLink = `inline-flex min-h-11 shrink-0 items-center gap-1.5 px-1.5 text-[13px] leading-tight transition-colors hover:text-[#B03236] md:px-2.5 ${focusStyle}`;

function SiteBanner({ message = "ONCE SINNER. MADE SAINT." }: { message?: string }) {
  return (
    <div className="bg-[#1c1a17] px-4 py-2 text-center font-sans text-[9px] tracking-[0.24em] text-[#f6f4ef] uppercase md:text-[10px]">
      {message}
    </div>
  );
}

export function SiteHeader({ active, bannerMessage }: { active?: NavKey; bannerMessage?: string }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialogId = useId();
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<MenuSection | null>(null);
  const isShopping = active === "collection" || active === "shop" || active === "jerseys" ||
    pathname.startsWith("/collection") || pathname.startsWith("/shop") || pathname.startsWith("/line/");
  const isEditorial = active === "house" || pathname === KILDARE_PATH || pathname.startsWith("/pieces") || pathname === "/campaign" || pathname.startsWith(LIGA_RETRO_PATH) || pathname.startsWith("/wardrobe/capsules");
  const isServices = active === "wardrobe" || active === "closet" || active === "enquire" || pathname.startsWith("/look") || pathname === "/virtual-tailor" || pathname === "/client-care";

  useEffect(() => {
    if (!open) return;
    dialog.current?.scrollTo({ top: 0 });
    closeButton.current?.focus({ preventScroll: true });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  function openMenu(nextSection: MenuSection | null, trigger: HTMLButtonElement) {
    if (!dialog.current || dialog.current.open) return;
    setSection(nextSection);
    trigger.focus({ preventScroll: true });
    dialog.current.showModal();
    setOpen(true);
  }

  function closeMenu() {
    dialog.current?.close();
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#1c1a17]/12 bg-[#f5f0e8] text-[#1c1a17]">
      <SiteBanner message={bannerMessage} />
      <div className="mx-auto grid min-h-[62px] max-w-[1440px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-3 font-sans md:min-h-[66px] md:px-8">
        <button type="button" aria-haspopup="dialog" aria-controls={dialogId} aria-expanded={open}
          className={`${barLink} justify-self-start md:hidden`}
          onClick={(event) => openMenu(null, event.currentTarget)}>
          <Menu className="hidden min-[350px]:block" size={19} strokeWidth={1.5} aria-hidden="true" />
          Menu
        </button>
        <nav className="hidden items-center gap-0 md:flex lg:gap-3" aria-label="Primary">
          <button type="button" aria-haspopup="dialog" aria-controls={dialogId} aria-expanded={open && section === "shop"}
            className={`${barLink} ${isShopping ? "text-[#B03236] underline underline-offset-8" : ""}`}
            onClick={(event) => openMenu("shop", event.currentTarget)}>
            Shop <ChevronDown size={14} aria-hidden="true" />
          </button>
          <button type="button" aria-haspopup="dialog" aria-controls={dialogId} aria-expanded={open && section === "editorial"}
            className={`${barLink} ${isEditorial ? "text-[#B03236] underline underline-offset-8" : ""}`}
            onClick={(event) => openMenu("editorial", event.currentTarget)}>
            The House <ChevronDown size={14} aria-hidden="true" />
          </button>
          <button type="button" aria-haspopup="dialog" aria-controls={dialogId} aria-expanded={open && section === "services"}
            className={`${barLink} ${isServices ? "text-[#B03236] underline underline-offset-8" : ""}`}
            onClick={(event) => openMenu("services", event.currentTarget)}>
            Made to Measure <ChevronDown size={14} aria-hidden="true" />
          </button>
        </nav>

        <Link href="/" aria-label="Made Saint home" className={`flex min-h-11 items-center ${focusStyle}`}>
          <Wordmark className="h-4 w-auto min-[350px]:h-5 min-[380px]:h-6 md:h-8" />
        </Link>

        <nav className="flex items-center justify-end gap-0 lg:gap-2" aria-label="Client links">
          <Link href={closet.href} aria-current={pathname === closet.href ? "page" : undefined}
            className={`${barLink} whitespace-nowrap aria-[current=page]:text-[#B03236]`}>
            {closet.label}
          </Link>
          <Link href={bag.href} aria-current={pathname === bag.href ? "page" : undefined}
            className={`${barLink} aria-[current=page]:text-[#B03236]`}>
            {bag.label}
          </Link>
        </nav>
      </div>

      <dialog
        ref={dialog}
        id={dialogId}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) closeMenu(); }}
        className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-transparent text-[#1c1a17] backdrop:bg-[#1c1a17]/55 md:inset-x-0 md:top-[max(1.5rem,6dvh)] md:bottom-auto md:mx-auto md:h-auto md:max-h-[88dvh] md:w-[min(44rem,calc(100%-3rem))]"
      >
        {open && (
          <div className="min-h-full bg-[#f5f0e8]">
            <div className="sticky top-0 z-10 border-b border-[#1c1a17]/15 bg-[#f5f0e8]">
              <div className="flex items-center justify-between gap-5 px-5 pt-[max(0.5rem,env(safe-area-inset-top))] md:px-9 md:pt-3">
                <h2 id={titleId} className="sr-only">Site menu</h2>
                <Link href="/" aria-label="Made Saint home" onClick={closeMenu} className={`flex min-h-11 items-center ${focusStyle}`}>
                  <Wordmark priority={false} className="h-6 w-auto" />
                </Link>
                <button ref={closeButton} type="button" onClick={closeMenu} className={`${barLink} font-sans`}>
                  Close <X size={19} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>

            <nav aria-label="Site navigation" className="mx-auto max-w-[44rem] px-6 py-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] md:px-10 md:py-8">
              <ul className="divide-y divide-[#1c1a17]/15">
                {menuSections.map((item) => {
                  const expanded = section === item;
                  const panelId = `${dialogId}-${item}`;
                  return (
                    <li key={item}>
                      {item === "services" && (
                        <Link href={wardrobe.href} onClick={closeMenu} aria-current={pathname === wardrobe.href ? "page" : undefined}
                          className={`flex min-h-14 items-center border-b border-[#1c1a17]/15 font-serif text-[28px] hover:text-[#B03236] aria-[current=page]:text-[#B03236] ${focusStyle}`}>
                          {wardrobe.label}
                        </Link>
                      )}
                      <button type="button" aria-expanded={expanded} aria-controls={panelId}
                        onClick={() => setSection(expanded ? null : item)}
                        className={`flex min-h-14 w-full items-center justify-between gap-4 text-left font-serif text-[28px] hover:text-[#B03236] aria-expanded:text-[#B03236] ${focusStyle}`}>
                        {menus[item].label}
                        <ChevronDown size={17} strokeWidth={1.5} aria-hidden="true" className={expanded ? "rotate-180" : ""} />
                      </button>
                      <ul id={panelId} hidden={!expanded} className="mb-4 pl-3 font-sans md:columns-2">
                        {menus[item].links.map(({ href, label }) => (
                          <li key={href} className="break-inside-avoid">
                            <Link href={href} onClick={closeMenu} aria-current={pathname === href ? "page" : undefined}
                              className={`inline-flex min-h-11 items-center py-2 text-sm hover:text-[#B03236] hover:underline hover:underline-offset-4 aria-[current=page]:text-[#B03236] ${focusStyle}`}>
                              {label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        )}
      </dialog>
    </header>
  );
}

const footerGroups = [
  { label: "Shop", links: [{ ...collection, label: "The Collection" }, sets, ...categories.filter(({ href }) => ["/shop", "/collection#denim", "/collection#printed-jerseys"].includes(href)), bag] },
  { label: "The House", links: menus.editorial.links },
  { label: "Made to Measure", links: [tailor, wardrobe, edit, myFit, closet, clientCare] },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[#1c1a17]/15 bg-[#eee7db] text-[#1c1a17]">
      <div className="mx-auto grid max-w-[1440px] gap-x-12 gap-y-6 px-5 pt-9 pb-8 md:px-8 md:pt-12 lg:grid-cols-[1fr_2.5fr]">
        <div>
          <Link href="/" aria-label="Made Saint home" className={`block w-fit self-start ${focusStyle}`}>
            <Wordmark priority={false} className="h-auto w-36 md:w-48" />
          </Link>
          {process.env.NEXT_PUBLIC_LETTERS && <div className="mt-8 lg:mr-6"><LettersForm /></div>}
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-3">
          {footerGroups.map((group) => (
            <div key={group.label}>
              <p className="border-b border-[#1c1a17]/20 pb-2 font-serif text-2xl leading-tight">{group.label}</p>
              <ul className="mt-1 font-sans">
                {group.links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={`inline-flex min-h-11 items-center py-2 text-[13px] leading-snug hover:text-[#B03236] hover:underline hover:underline-offset-4 ${focusStyle}`}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-6 border-t border-[#1c1a17]/15 px-5 py-2 font-sans text-[13px] md:px-8">
        <span className="mr-auto py-2">© {new Date().getFullYear()} MADE SAiNT</span>
        {[["/privacy", "Privacy"], ["/terms", "Terms"], ["mailto:hello@madesaint.store", "hello@madesaint.store"]].map(([href, label]) => (
          <Link key={href} href={href} className={`inline-flex min-h-11 items-center hover:text-[#B03236] hover:underline hover:underline-offset-4 ${focusStyle}`}>{label}</Link>
        ))}
      </div>
    </footer>
  );
}
