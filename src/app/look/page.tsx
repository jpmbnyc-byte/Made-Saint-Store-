import { Suspense } from "react";
import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { LookBuilder } from "@/components/look/look-builder";

export const metadata: Metadata = {
  title: "Make it your look",
  description: "Build a complete MADE SAiNT look: a trouser, a knit, a runner and a layer, in the colours you choose. Save it to your Closet or bring it into a conversation.",
};

export default function LookPage() {
  return (
    <div className="min-h-screen bg-[#f3ede4]">
      <SiteHeader active="pieces" />
      <main>
        <Suspense fallback={<div className="min-h-[80vh]" />}>
          <LookBuilder />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
