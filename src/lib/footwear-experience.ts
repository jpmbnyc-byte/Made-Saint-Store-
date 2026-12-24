import { footwearViews } from "@/lib/footwear-cutouts";
import { assets } from "@/lib/footwear-assets";
import { galleryModels } from "@/lib/footwear-gallery";
import { GALLERY_FOUNDER_COPY, GALLERY_LOOK_DRAFTS, galleryLookDrafts } from "@/lib/footwear-gallery-content";
import { footwearOrderById } from "@/lib/footwear-orders";
import { houseProductById, catalogueHref, framesForColor } from "@/lib/house-catalogue";
import { viewsFor } from "@/lib/catalog";
import { PRODUCTS, runnerHref } from "@/lib/business";
import { encodeState, slotOf, type LookState } from "@/lib/look-builder";

export const colorSlug = (color: string) => color.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");


const reasons: Record<string, string> = {
  "1101-taupe": "Camel echoes the warm taupe; the ivory wave brings light to the line.",
  "1101-brown-mesh": "Olive and chocolate sit close in tone; butter lifts the darker layers.",
  "1101-teal": "Graphite and carbon let the cool teal finish the understated line.",
  "1101-navy": "The navy repeats through the knit and Ink Slate, with cream at the sole.",
  "1101-blush": "Dusty Rose repeats the blush; graphite grounds the softness.",
  "1101-onyx": "Washed black and crushed nylon repeat the shoe's tonal contrast in different textures.",
  "genesis-butter-yellow": "Butter repeats the shoe's warmth; olive brings an earthy contrast.",
  "genesis-vintage-black": "Carbon and graphite soften the black into a layered tonal look.",
  "genesis-oxblood": "Oxblood repeats in the fold, so the shoe finishes the line.",
  "genesis-midnight-navy": "Ink Slate repeats the navy; the cream sole provides light.",
  "genesis-onyx-ivory": "Butter picks up the ivory sole; black continues the line.",
  "saint-fold-navy": "Ink Slate repeats the cool navy and lets the pale side wave stand out.",
  "saint-fold-espresso": "Olive Cacao repeats the espresso and balances it with olive.",
};

export type GalleryExperience = ReturnType<typeof galleryExperience>;
export function galleryExperience() {
  return galleryModels().map(model => {
    const variants = GALLERY_LOOK_DRAFTS[model.id] as Record<string, { shoeId: string }>;
    const founder = GALLERY_FOUNDER_COPY[model.id];
    const colors = Object.entries(variants).flatMap(([color, entry]) => {
      const order = footwearOrderById(entry.shoeId);
      if (!order?.available) return [];
      const houseId = model.id === "1101" ? "1101-runner" : entry.shoeId.split("--")[0];
      const house = houseProductById(houseId);
      const runner = PRODUCTS.find(p => p.id === entry.shoeId);
      const asset = assets[model.id][color];
      if (!asset) return [];
      const looks = galleryLookDrafts(model.id, color).map((look, index) => {
        const pieces = look.pieces.map((piece, i) => ({ ...piece, id: i === 0 ? houseId : piece.id }));
        const slots: LookState["slots"] = {};
        for (const p of pieces) {
          const slot = slotOf(p.id);
          if (slot) slots[slot] = { id: p.id, color: p.color };
        }
        return { ...look, pieces, label: index === 0 ? "Recommended look" : "Second look · Look 04", reason: index === 1 ? "Camel warms the espresso while the pale side wave bridges the two." : reasons[asset], href: "/look?" + encodeState({ start: "blank", slots }) };
      });
      const profile = { src: "/footwear/lineup/" + asset + ".webp", alt: model.name + " — " + color + ", outer profile", label: "Outer profile" };
      const sourceViews = runner ? viewsFor(runner).map(v => ({ src: v.src, label: v.label, alt: v.alt })) : house ? framesForColor(house, color).filter(v => v.color === color).map(v => ({ src: v.src, label: v.label, alt: model.name + " — " + color + ", " + v.label })) : [];
      const photos = footwearViews([profile, ...sourceViews.filter(v => v.src !== profile.src)], profile.src);
      return [{ color, photos, slug: colorSlug(color), asset, orderId: entry.shoeId, priceUsd: order.usd,
        edition: model.id === "genesis" ? (houseId === "0101-genesis-textile" ? "Textile Edition" : "Leather Edition") : undefined,
        material: runner?.line ?? house?.description ?? "", 
        href: runner ? runnerHref(runner.id) : catalogueHref(houseId) + "?" + new URLSearchParams({ color }).toString(), looks }];
    });
    return { ...model, colorwayCount: colors.length, fromUsd: colors.length ? Math.min(...colors.map(color => color.priceUsd)) : model.fromUsd, colors, founder: { text: founder.text, link: "link" in founder ? founder.link : undefined } };
  }).filter(model => model.colors.length > 0);
}
