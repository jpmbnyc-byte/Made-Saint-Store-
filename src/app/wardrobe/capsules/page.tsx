import type { Metadata } from "next";
import { PageIntro } from "@/components/house/page-intro";
import { Mast } from "@/components/house/mast";
import { ShopFooter } from "@/components/shop/chrome";
import { CapsuleGrid } from "@/components/wardrobe/capsule-grid";
import { copy } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Twelve Capsule Wardrobes for Him and Her",
  description: copy.wardrobe.capsulesIntro,
};

export default function CapsulesPage() {
  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#1c1a17]">
      <Mast />
      <main>
        <PageIntro
          title={copy.wardrobe.capsulesHeading}
          description="Coordinated looks for him and for her, each brought together by colour and texture."
          links={[{ href: "/pieces", label: "Explore The Looks" }, { href: "/wardrobe", label: "Explore Private Wardrobe" }]}
        />
        <CapsuleGrid showIntro={false} />
      </main>
      <ShopFooter />
    </div>
  );
}
