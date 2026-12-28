import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { FitRoom } from "@/components/look/edit/fit";

export const metadata: Metadata = { title: "My Fit: How to Measure Yourself at Home", alternates: { canonical: "/look/fit" }, description: "Choose how you like clothes to fall, add the measurements you have, and bring both to The Edit." };
export default function FitPage() {
  return <div className="min-h-screen bg-[#f3ede4]"><SiteHeader active="wardrobe" /><main className="!p-0"><FitRoom /></main><SiteFooter /></div>;
}
