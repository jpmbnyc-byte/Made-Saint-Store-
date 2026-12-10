"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { Wordmark } from "@/components/house/wordmark";
import { COLLECTION_SECTIONS } from "@/lib/house-catalogue";

type NavKey = "collection" | "jerseys" | "pieces" | "wardrobe" | "closet" | "checkout" | "enquire" | "shop" | "house";
type MenuSection = "shop" | "editorial" | "services";

const collection = { href: "/collection", label: "View the full collection" };
const categories = COLLECTION_SECTIONS.map(({ id, label }) => ({ href: `/collection#${id}`, label }));
const arrival = { href: "/#arrival-looks", label: "Arrival Looks" };
const looks = { href: "/pieces", label: "The Looks" };
const campaigns = { href: "/campaign", label: "Campaigns" };
const archive = { href: "/wardrobe/capsules", label: "Wardrobe Archive" };
const house = { href: "/brand", label: "The House" };
const wardrobe = { href: "/wardrobe", label: "Private Wardrobe" };
const builder = { href: "/look", label: "Build a Look" };
const closet = { href: "/closet", label: "My Closet" };
const clientCare = { href: "/wardrobe#introduction", label: "Client Care" };
const fit = { href: "/saint-fold/index.html#fit-map", label: "Fit Guide" };
const bag = { href: "/bag", label: "Bag" };

const menus = {
  shop: {
    label: "Shop",
    title: "The Collection",
    links: categories,
    feature: {
      href: "/collection/saint-fold-sneaker?color=Santorini%20Navy",
      label: "Saint Fold Sneaker",
      caption: "Santorini Navy",
      image: "/house-products/saint-fold-santorini-navy-side.webp",
    },
  },
  editorial: {
    label: "Editorial",
    title: "The House in Looks",
    links: [arrival, campaigns, looks, archive, house],
    feature: {
      ...arrival,
      caption: "Five candid arrivals",
      image: "/home/arrival/blazer-and-tan-trousers.webp",
    },
  },
  services: {
    label: "Services",
    title: "Client Services",
    links: [wardrobe, builder, closet, clientCare, fit],
    feature: {
      ...wardrobe,
      caption: "Made to order",
      image: "/wardrobe/hero-private-landscape.webp",
    },
  },
} satisfies Record<MenuSection, {
  label: string;
  title: string;
  links: readonly { href: string; label: string }[];
  feature: { href: string; label: string; caption: string; image: string };
}>;

const menuSections: MenuSection[] = ["shop", "editorial", "services"];
const focusStyle = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b2930]";
const barLink = `inline-flex min-h-11 shrink-0 items-center gap-1.5 px-1.5 text-[13px] leading-tight transition-colors hover:text-[#9b2930] md:px-2.5 ${focusStyle}`;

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
  const [section, setSection] = useState<MenuSection>("shop");
  const menu = menus[section];
  const isShopping = active === "collection" || active === "shop" || active === "jerseys" ||
    pathname.startsWith("/collection") || pathname.startsWith("/shop") || pathname.startsWith("/line/");
  const isEditorial = active === "house" || pathname.startsWith("/pieces") || pathname === "/campaign" || pathname.startsWith("/wardrobe/capsules");
  const isServices = active === "wardrobe" || active === "closet" || active === "enquire" || pathname === "/look";
  const initialSection = isEditorial ? "editorial" : isServices ? "services" : "shop";

  useEffect(() => {
    if (!open) return;
    dialog.current?.scrollTo({ top: 0 });
    closeButton.current?.focus({ preventScroll: true });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  function openMenu(nextSection: MenuSection, trigger: HTMLButtonElement) {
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
      <div className="mx-auto grid min-h-[62px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 font-sans md:min-h-[66px] md:px-8">
        <button type="button" aria-haspopup="dialog" aria-controls={dialogId} aria-expanded={open}
          className={`${barLink} justify-self-start md:hidden`}
          onClick={(event) => openMenu(initialSection, event.currentTarget)}>
          <Menu size={19} strokeWidth={1.5} aria-hidden="true" />
          Menu
        </button>
        <nav className="hidden items-center gap-3 md:flex" aria-label="Primary">
          <button type="button" aria-haspopup="dialog" aria-controls={dialogId} aria-expanded={open && section === "shop"}
            className={`${barLink} ${isShopping ? "text-[#9b2930] underline underline-offset-8" : ""}`}
            onClick={(event) => openMenu("shop", event.currentTarget)}>
            Shop <ChevronDown size={14} aria-hidden="true" />
          </button>
          <button type="button" aria-haspopup="dialog" aria-controls={dialogId} aria-expanded={open && section === "editorial"}
            className={`${barLink} ${isEditorial ? "text-[#9b2930] underline underline-offset-8" : ""}`}
            onClick={(event) => openMenu("editorial", event.currentTarget)}>
            Editorial <ChevronDown size={14} aria-hidden="true" />
          </button>
        </nav>

        <Link href="/" aria-label="Made Saint home" className={`flex min-h-11 items-center ${focusStyle}`}>
          <Wordmark className="h-6 w-auto min-[380px]:h-7 md:h-8" />
        </Link>

        <nav className="flex items-center justify-end gap-3" aria-label="Client links">
          <Link href={wardrobe.href} aria-current={pathname === wardrobe.href ? "page" : undefined}
            className={`${barLink} max-md:hidden aria-[current=page]:text-[#9b2930]`}>
            {wardrobe.label}
          </Link>
          <Link href={bag.href} aria-current={pathname === bag.href ? "page" : undefined}
            className={`${barLink} aria-[current=page]:text-[#9b2930]`}>
            <ShoppingBag size={17} strokeWidth={1.5} aria-hidden="true" /> {bag.label}
          </Link>
        </nav>
      </div>

      <dialog
        ref={dialog}
        id={dialogId}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) closeMenu(); }}
        className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-transparent text-[#1c1a17] backdrop:bg-[#1c1a17]/55 md:inset-x-0 md:top-[max(1.5rem,6dvh)] md:bottom-auto md:mx-auto md:h-auto md:max-h-[88dvh] md:w-[min(68rem,calc(100%-3rem))]"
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
              <nav aria-label="Menu sections" className="mt-2 grid grid-cols-3 px-5 font-sans md:mt-1 md:flex md:gap-7 md:px-9">
                {menuSections.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={section === item}
                    onClick={() => {
                      setSection(item);
                      dialog.current?.scrollTo({ top: 0 });
                    }}
                    className={`min-h-12 border-b-2 px-2 text-sm font-medium transition-colors md:px-0 ${focusStyle} ${section === item ? "border-[#9b2930] text-[#9b2930]" : "border-transparent hover:text-[#9b2930]"}`}
                  >
                    {menus[item].label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="grid items-start gap-7 px-5 pt-7 pb-[max(1.75rem,env(safe-area-inset-bottom))] md:grid-cols-[minmax(0,1fr)_minmax(0,.92fr)] md:gap-12 md:px-9 md:pt-9 md:pb-10">
              <nav aria-label={menu.title}>
                <h3 className="font-serif text-[clamp(2.5rem,6vw,4.2rem)] leading-[.93] tracking-[-.035em]">{menu.title}</h3>
                {section === "shop" && (
                  <Link href={collection.href} onClick={closeMenu} aria-current={pathname === collection.href ? "page" : undefined}
                    className={`mt-4 flex min-h-11 items-center justify-between gap-3 bg-[#1c1a17] px-4 font-sans text-[13px] font-medium text-[#f5f0e8] transition-colors hover:bg-[#9b2930] ${focusStyle}`}>
                    {collection.label} <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                )}
                <ul className={`mt-4 grid gap-x-5 font-sans ${section === "shop" ? "grid-cols-2" : ""}`}>
                  {menu.links.map(({ href, label }) => (
                    <li key={href} className="border-b border-[#1c1a17]/14">
                      <Link href={href} onClick={closeMenu} aria-current={pathname === href ? "page" : undefined}
                        className={`group flex min-h-11 items-center justify-between gap-1 py-2 text-[13px] leading-snug hover:text-[#9b2930] aria-[current=page]:font-semibold aria-[current=page]:text-[#9b2930] sm:text-sm ${focusStyle}`}>
                        {label}
                        <ArrowUpRight size={14} aria-hidden="true" className="shrink-0 text-[#9b2930]/75" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <Link href={menu.feature.href} onClick={closeMenu} className={`group block border-b border-[#1c1a17]/20 pb-3 ${focusStyle}`}>
                <div className="relative aspect-[3/2] overflow-hidden bg-[#e6dbcc]">
                  <Image src={menu.feature.image} alt="" fill sizes="(min-width: 768px) 460px, calc(100vw - 40px)"
                    className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.025]" />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <span className="font-serif text-[29px] leading-none">{menu.feature.label}</span>
                  <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-[#9b2930]" />
                </div>
                <p className="mt-1 font-sans text-[12px] text-[#5c5148]">{menu.feature.caption}</p>
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </header>
  );
}

const footerGroups = [
  { label: "Shop", links: [{ ...collection, label: "The Collection" }, ...categories.filter(({ href }) => ["/collection#footwear", "/collection#denim", "/collection#printed-jerseys"].includes(href)), bag] },
  { label: "Editorial", links: menus.editorial.links },
  { label: "Client Services", links: menus.services.links },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[#1c1a17]/15 bg-[#eee7db] text-[#1c1a17]">
      <div className="mx-auto grid max-w-[1440px] gap-x-12 gap-y-6 px-5 pt-9 pb-8 md:px-8 md:pt-12 lg:grid-cols-[1fr_2.5fr]">
        <Link href="/" aria-label="Made Saint home" className={`block w-fit self-start ${focusStyle}`}>
          <Wordmark priority={false} className="h-auto w-36 md:w-48" />
        </Link>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-3">
          {footerGroups.map((group) => (
            <div key={group.label}>
              <p className="border-b border-[#1c1a17]/20 pb-2 font-serif text-2xl leading-tight">{group.label}</p>
              <ul className="mt-1 font-sans">
                {group.links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={`inline-flex min-h-11 items-center py-2 text-[13px] leading-snug hover:text-[#9b2930] hover:underline hover:underline-offset-4 ${focusStyle}`}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
