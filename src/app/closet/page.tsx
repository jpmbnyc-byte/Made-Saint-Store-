import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/house/site-chrome";
import { ClosetWorkspace } from "@/components/closet/workspace";

export const metadata: Metadata = {
  title: "My Closet",
  description: "Saved pieces and looks. Selections stay on this browser and are not a reservation.",
};

export default function ClosetPage() {
  return (
    <div className="min-h-screen bg-[#f3ede4] text-[#1c1a17]">
      <SiteHeader active="closet" />
      <main>
        <ClosetWorkspace />
      </main>
      <SiteFooter />
    </div>
  );
}
