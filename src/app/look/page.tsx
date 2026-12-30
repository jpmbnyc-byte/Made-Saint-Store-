import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { LookBuilder } from "@/components/look/look-builder";

export const metadata: Metadata = {
  title: "Build a Look",
  robots: { index: false, follow: true },
  alternates: { canonical: "/look/edit" },
  description: "Build a complete MADE SAiNT look: a trouser, a knit, a runner and a layer, in the colours you choose. Save it to your Closet or bring it into a conversation.",
};

export default function LookPage() {
  return (
    <div className="min-h-screen bg-[#f3ede4]">
      <SiteHeader active="pieces" />
      <main>
        <div className="mx-auto flex max-w-[1340px] items-center justify-between gap-3 border-b border-black/15 px-5 py-4 text-sm md:px-10"><span>Start with a personal styling brief.</span><Link className="shrink-0 text-[#B03236] underline underline-offset-4" href="/look/edit">Discover The Edit</Link></div>
        <Suspense fallback={<div className="min-h-[80vh]" />}>
          <LookBuilder />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
