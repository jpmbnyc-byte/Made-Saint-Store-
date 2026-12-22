"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HouseProduct } from "@/lib/house-catalogue";

const photos: Record<string, string> = { "Midnight Navy": "navy", Black: "black", "Saint Red": "red", "Petrol Teal": "teal" };

export function BrooklynCap({ product }: { product: HouseProduct }) {
  const [color, setColor] = useState("Saint Red");
  const [rear, setRear] = useState(false);
  useEffect(() => {
    const read = () => {
      const value = new URLSearchParams(location.search).get("color");
      setColor(value && product.colors.includes(value) ? value : "Saint Red");
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, [product.colors]);

  function choose(value: string) {
    setColor(value);
    setRear(false);
    const url = new URL(location.href);
    url.searchParams.set("color", value);
    window.history.replaceState(window.history.state, "", url);
  }

  const button = "min-h-11 border border-black/30 px-4 text-sm aria-pressed:bg-[#1c1a17] aria-pressed:text-white";
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
      <div>
        <Image src={"/brooklyn/" + photos[color] + (rear ? "-rear" : "-front") + "-v2.webp"} alt={product.name + " in " + color + (rear ? ", back" : ", front")} width={500} height={344} priority unoptimized className="h-auto w-full" />
        <div className="mt-3 flex gap-2" role="group" aria-label="Product views">
          <button className={button} aria-pressed={!rear} onClick={() => setRear(false)}>Front</button>
          <button className={button} aria-pressed={rear} onClick={() => setRear(true)}>Back</button>
        </div>
      </div>
      <section>
        <p className="text-xs uppercase tracking-[.16em]">Made to order</p>
        <h1 className="mt-3 font-serif text-4xl lg:text-5xl">{product.name}</h1>
        <p className="mt-4">${product.priceUsd} · One size</p>
        <p className="mt-5 leading-relaxed">{product.description} A curved brim, contrasting woven strap and MADE Saint embroidery at the side complete the cap.</p>
        <fieldset className="mt-6"><legend className="text-sm">Colour · {color}</legend>
          <div className="mt-3 flex flex-wrap gap-2">{product.colors.map(value => <button key={value} className={button} aria-pressed={value === color} onClick={() => choose(value)}>{value}</button>)}</div>
        </fieldset>
        <a className="mt-7 flex min-h-14 items-center justify-center bg-[#742031] px-5 text-sm text-white" href={"https://made-saint-house.gzrkdmm7p2.chatgpt.site/order/brooklyn?color=" + encodeURIComponent(color)}>Order this cap · ${product.priceUsd}</a>
        <p className="mt-3 text-sm">Client Services confirms delivery and the total before payment.</p>
        <Link className="mt-5 inline-flex min-h-11 items-center underline underline-offset-4" href="/pieces#brooklyn">See the full look →</Link>
      </section>
    </div>
  );
}
