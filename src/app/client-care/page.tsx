import type { Metadata } from "next";
import Link from "next/link";
import { Answers } from "@/components/house/answers";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { HOUSE_EMAIL } from "@/lib/house-mail";
import { ORDER_ANSWERS } from "@/lib/answers";

export const metadata: Metadata = {
  title: "Client Care: Orders, Sizing, Delivery and Returns",
  description: "How a made-to-order piece is requested, sized, paid for and delivered at MADE SAiNT, and how to write to us.",
  alternates: { canonical: "/client-care" },
};

export default function ClientCarePage() {
  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#1c1a17]">
      <SiteHeader active="wardrobe" />
      <main className="mx-auto max-w-[1100px] px-5 md:px-8">
        <h1 className="ms-display pt-8 md:pt-16">Client care</h1>
        <p className="ms-lede mt-4 mb-10 max-w-prose">Ask before you order, or after. Someone will read it.</p>
        <Answers items={ORDER_ANSWERS} />
        <Link href="/wardrobe#introduction" className="mt-9 mb-16 inline-flex min-h-12 items-center bg-[#B03236] px-6 text-[15px] text-white hover:bg-[#872027]">Write to us</Link>
        <p className="-mt-10 mb-16 text-[15px]">Or email <a href={`mailto:${HOUSE_EMAIL}`} className="underline underline-offset-4">{HOUSE_EMAIL}</a>.</p>
      </main>
      <SiteFooter />
    </div>
  );
}
