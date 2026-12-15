"use client";

import Link from "next/link";
import { Search, ShoppingBag, UserRound } from "lucide-react";
import { useState } from "react";
import { Wordmark } from "@/components/house/wordmark";
import { INTEGRATED_LOOK_PATH, LOOK_JEANS } from "@/lib/integrated-denim";
import { LIGA_RETRO_PATH } from "@/lib/liga-retro";
import styles from "./denim-edit.module.css";

const navigation = [
  { label: "Shop", href: "/collection#denim" },
  { label: "Collections", href: "/collection" },
  { label: "Looks", href: LIGA_RETRO_PATH },
  { label: "Closet", href: "/closet" },
];

const pages = [
  { label: `MADE SAiNT Jeans · ${LOOK_JEANS.color}`, href: LOOK_JEANS.href },
  { label: "Look 01 · Oxblood Sash", href: INTEGRATED_LOOK_PATH },
  { label: "The Collection", href: "/collection" },
];

export function DenimEditHeader() {
  const [query, setQuery] = useState("");
  const matches = pages.filter(({ label }) => label.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <header className={styles.header}>
      <Link href="/" aria-label="Made Saint home" className={styles.brand}>
        <Wordmark className="h-auto w-full" />
      </Link>
      <nav aria-label="Primary" className={styles.nav}>
        {navigation.map(({ label, href }) => <Link key={label} href={href}>{label}</Link>)}
      </nav>
      <div className={styles.headerActions}>
        <details className={styles.search}>
          <summary aria-label="Search"><Search size={23} strokeWidth={1.8} aria-hidden="true" /></summary>
          <div role="search" className={styles.searchPanel}>
            <label htmlFor="denim-edit-search">Search the edit</label>
            <input type="search" id="denim-edit-search" value={query} onChange={(event) => setQuery(event.target.value)} />
            {matches.length > 0
              ? <ul>{matches.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
              : <p role="status">No matches</p>}
          </div>
        </details>
        <Link href="/wardrobe" aria-label="Private Wardrobe"><UserRound size={23} strokeWidth={1.8} aria-hidden="true" /></Link>
        <Link href="/bag" aria-label="Bag"><ShoppingBag size={23} strokeWidth={1.8} aria-hidden="true" /></Link>
      </div>
    </header>
  );
}
