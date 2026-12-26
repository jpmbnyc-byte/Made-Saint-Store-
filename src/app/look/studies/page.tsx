import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { Studies } from "@/components/look/edit/studies";
import { stylingCatalogue } from "@/lib/style-edit-catalogue";

export const metadata: Metadata = { title: "Styling Studies", description: "Six exercises in getting dressed, with a reading from the house. Compose an answer and share it." };
export default function StudiesPage() {
  return <div className="min-h-screen bg-[#f3ede4]"><SiteHeader active="wardrobe" /><main className="!p-0"><Studies catalogue={stylingCatalogue()} /></main><SiteFooter /></div>;
}
