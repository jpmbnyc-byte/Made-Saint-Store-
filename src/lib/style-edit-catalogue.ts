import { HOUSE_PRODUCTS, catalogueHref, productImages } from "@/lib/house-catalogue";
import { imageFor, picturedColor } from "@/lib/look-builder";
import type { Candidate, Palette, Role, Direction, Fit, Occasion } from "@/lib/style-edit";

type Profile = [Role, Direction[], Fit, Occasion[]];
const all: Occasion[] = ["everyday","travel","arrival","dinner","work"];
const profiles: Record<string, Profile> = {
  "essential-shirt":["top",["minimal","sport"],"relaxed",["everyday","travel","arrival"]],
  "fine-gauge-roll-neck":["top",["minimal","tailored"],"balanced",all],
  "smooth-turtleneck":["top",["minimal","tailored"],"balanced",all],
  "cable-turtleneck":["top",["expressive","tailored"],"relaxed",["everyday","dinner","arrival"]],
  "open-weave-polo":["top",["expressive","tailored"],"balanced",["everyday","dinner","arrival"]],
  "tonal-leisure-jacket":["layer",["minimal","tailored"],"structured",all],
  "tonal-leisure-trouser":["bottom",["minimal","tailored"],"structured",all],
  "black-crushed-nylon-trouser":["bottom",["tailored","sport"],"structured",all],
  "gabriel-denim":["layer",["expressive","sport"],"relaxed",["everyday","travel","arrival"]],
  "made-saint-jeans":["bottom",["minimal","sport"],"balanced",["everyday","travel","arrival"]],
  "carrot-trouser":["bottom",["tailored","minimal"],"relaxed",all],
  "column-trouser":["bottom",["tailored","minimal"],"structured",all],
  "relaxed-trouser":["bottom",["minimal","expressive"],"relaxed",all],
  "saint-fold-trouser":["bottom",["sport","expressive"],"relaxed",["everyday","travel","arrival"]],
  "saint-fold-jacket":["layer",["sport","expressive"],"relaxed",["everyday","travel","arrival"]],
  "textured-blouson":["layer",["expressive","tailored"],"relaxed",all],
  "oversized-jacket":["layer",["expressive","tailored"],"relaxed",all],
  "forerunner-jacket":["layer",["sport","tailored"],"structured",all],
  "forerunner-trouser":["bottom",["sport","tailored"],"relaxed",all],
  "1101-runner":["shoe",["minimal","sport"],"balanced",["everyday","travel","arrival"]],
  "sculpted-runner-black-bone":["shoe",["sport","expressive"],"balanced",["everyday","travel","arrival"]],
  "saint-fold-sneaker":["shoe",["minimal","tailored"],"balanced",all],
  "0101-genesis-leather":["shoe",["expressive","tailored"],"balanced",all],
  "0101-genesis-textile":["shoe",["minimal","sport"],"balanced",["everyday","travel","arrival"]],
  "butter-crescent-sling":["accessory",["minimal","expressive"],"balanced",all],
  "brooklyn-heritage-cap":["accessory",["sport","expressive"],"balanced",["everyday","travel","arrival"]],
  "mantle-cap":["accessory",["sport","minimal"],"balanced",["everyday","travel","arrival"]],
};
function tonesFor(color: string): Palette[] {
  const tones: Palette[] = [];
  if (/black|onyx|carbon|charcoal|graphite|ink|midnight/i.test(color)) tones.push("dark");
  if (/camel|brown|taupe|chocolate|espresso|cognac|olive|forest|cacao|stone|sand/i.test(color)) tones.push("earth");
  if (/ivory|cream|butter|bone|light grey|white|stone/i.test(color)) tones.push("light");
  if (/navy|indigo|blue|teal|petrol|cobalt/i.test(color)) tones.push("blue");
  if (/oxblood|burgundy|rose|mauve|plum|red|cobalt|blush|yellow|petrol|teal/i.test(color)) tones.push("accent");
  return tones.length ? tones : ["open"];
}
export function stylingCatalogue(): Candidate[] {
  return HOUSE_PRODUCTS.flatMap(p=>{
    const profile=profiles[p.id];
    if (!profile || p.status==="development" || !p.priceUsd || p.priceUsd<=0) return [];
    const [role,styles,fit,occasions]=profile;
    return p.colors.flatMap(color=>{
      // Use existing colour-matched asset; never silently display another colour.
      const hasFrame=productImages(p).some(f=>f.color===color);
      const image=imageFor(p,color);
      if (!image || picturedColor(p,color) || (!hasFrame && p.id!=="1101-runner")) return [];
      return [{id:p.id,name:p.name,color,price:p.priceUsd!,role,image,href:catalogueHref(p.id),status:p.status as Candidate["status"],styles,fit,occasions,tones:tonesFor(color)}];
    });
  });
}
