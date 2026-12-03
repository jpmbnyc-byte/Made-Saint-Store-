import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { PrivateHouse } from "@/components/wardrobe/house";
import { copy } from "@/lib/copy";

export const metadata: Metadata = {
  title: { absolute: copy.seo.wardrobe.title },
  description: copy.seo.wardrobe.description,
};

export default function WardrobePage() {
  return (
    <div className="min-h-screen bg-[#f3ede4] text-[#1c1a17]">
      <SiteHeader active="wardrobe" />
      <main>
        <PrivateHouse />
      </main>
      <SiteFooter />
    </div>
  );
}
