import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { Salon } from "@/components/look/edit/salon";
import { stylingCatalogue } from "@/lib/style-edit-catalogue";

export const metadata: Metadata = {
  title: "The Edit: a Wardrobe Stylist Within Your Budget",
  alternates: { canonical: "/look/edit" },
  description: "Tell the house where you are going. It composes a look or a capsule from pieces you can have made, within your ceiling.",
};
export default function EditPage() {
  return <div className="min-h-screen bg-[#f3ede4]"><SiteHeader active="wardrobe" /><main className="!p-0"><Salon catalogue={stylingCatalogue()} /></main><SiteFooter /></div>;
}
