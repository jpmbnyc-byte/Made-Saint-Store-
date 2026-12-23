import { FootwearEntry } from "@/components/house/footwear-entry";

export function SignatureFootwear() {
  return (
    <section id="footwear" className="scroll-mt-24 border-t border-[#1c1a17]/10 bg-[#f7f7f5] text-[#1c1a17]" aria-labelledby="footwear-heading">
      <div className="mx-auto max-w-[1200px] px-5 py-12 md:px-8 md:py-16">
        <h2 id="footwear-heading" className="ms-display">Footwear</h2>
        <FootwearEntry />
      </div>
    </section>
  );
}
