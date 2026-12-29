import { HOUSE_PRODUCTS, catalogueHref, variantTitle, variantColorLabel } from "@/lib/house-catalogue";
import type { Candidate, Palette, Role, Direction, Fit, Occasion } from "@/lib/style-edit";

type Profile = [Role, Direction[], Fit, Occasion[]];
const all: Occasion[] = ["everyday","travel","arrival","dinner","work"];
const profiles: Record<string, Profile> = {
  "saint-art-rugby":["top",["sport","expressive"],"relaxed",["everyday","travel","arrival"]],
  "essential-shirt":["top",["minimal","sport"],"relaxed",["everyday","travel","arrival"]],
  "fine-gauge-roll-neck":["top",["minimal","tailored"],"balanced",all],
  "smooth-turtleneck":["top",["minimal","tailored"],"balanced",all],
  "cable-turtleneck":["top",["expressive","tailored"],"relaxed",["everyday","dinner","arrival"]],
  "open-weave-polo":["top",["expressive","tailored"],"balanced",["everyday","dinner","arrival"]],
  "tonal-leisure-jacket":["layer",["minimal","tailored"],"structured",all],
  "tonal-leisure-trouser":["bottom",["minimal","tailored"],"structured",all],
  "black-crushed-nylon-trouser":["bottom",["tailored","sport"],"structured",all],
  "kildare-jacket":["layer",["minimal","expressive"],"relaxed",all],
  "kildare-trouser":["bottom",["minimal","expressive"],"relaxed",all],
  "gabriel-denim":["layer",["expressive","sport"],"relaxed",["everyday","travel","arrival"]],
  "made-saint-jeans":["bottom",["minimal","sport"],"balanced",["everyday","travel","arrival"]],
  "carrot-trouser":["bottom",["tailored","minimal"],"relaxed",all],
  "column-trouser":["bottom",["tailored","minimal"],"structured",all],
  "corduroy-column-trouser":["bottom",["expressive","tailored"],"balanced",all],
  "knit-column-trouser":["bottom",["minimal","tailored"],"relaxed",all],
  "leisure-column-trouser":["bottom",["sport","minimal"],"relaxed",["everyday","travel","arrival"]],
  "straight-leg-trouser":["bottom",["tailored","minimal"],"balanced",all],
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
/** Where the photographed colour and its name part company, the photograph decides. */
const photographedTones: Record<string, Palette[]> = {
  "kildare-jacket~Raw Indigo": ["dark","blue"],
  "kildare-jacket~Vintage Black": ["dark"],
  "kildare-jacket~Ice Blue": ["light","blue"],
  "kildare-jacket~Natural Oak": ["earth","light"],
  "kildare-jacket~Mineral Blue": ["blue"],
  "kildare-trouser~Raw Indigo": ["dark","blue"],
  "kildare-trouser~Vintage Black": ["dark"],
  "kildare-trouser~Ice Blue": ["light","blue"],
  "kildare-trouser~Natural Oak": ["earth","light"],
  "kildare-trouser~Mineral Blue": ["blue"],
  "saint-art-rugby~Cobalt": ["blue","accent"],
  "saint-art-rugby~Black": ["dark","accent"],
  "saint-art-rugby~Forest / Navy": ["earth","dark","blue"],
  "saint-art-rugby~Cobalt / Ivory": ["blue","light","accent"],
  "saint-art-rugby~Charcoal / Black": ["dark","accent"],
  "smooth-turtleneck~Light Grey": ["light"],
  "smooth-turtleneck~Petrol Teal": ["blue","dark"],
  "cable-turtleneck~Black": ["dark"],
  "cable-turtleneck~Muted Mauve": ["accent","earth"],
  "sculpted-runner-black-bone~Cognac": ["accent","earth"],
  "sculpted-runner-black-bone~Petrol": ["blue","dark"],
  "open-weave-polo~Navy": ["dark","blue","accent"],
  "relaxed-trouser~Mauve": ["earth","accent"],
  "saint-fold-jacket~Ivory Oxblood": ["light","accent"],
  "saint-fold-trouser~Ivory Oxblood": ["light","accent"],
  "saint-fold-jacket~Ink Slate": ["blue","dark"],
  "saint-fold-trouser~Ink Slate": ["blue","dark"],
  "essential-shirt~Washed Indigo": ["blue","dark"],
  "column-trouser~Forest": ["earth","dark"],
  "column-trouser~Lilac": ["accent"],
  "column-trouser~Mustard": ["accent","earth"],
  "corduroy-column-trouser~Rust": ["accent","earth"],
  "straight-leg-trouser~Tobacco": ["earth"],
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
/** Still marked in development on their own pages, but opened to The Edit by the founder (26 December 2026): requests go to Client Services like any other. */
const OPENED = new Set(["carrot-trouser"]);
// Art-directed, colour-specific image rack. Unreviewed variants do not enter The Edit.
// Product pages and the manual builder retain their own imagery.
const editorialRack: Record<string, readonly [string, "styled" | "product" | "footwear"]> = {
  "kildare-jacket~Raw Indigo": ["/house-products/kildare/raw-indigo-jacket-rack.webp", "product"],
  "kildare-jacket~Vintage Black": ["/house-products/kildare/vintage-black-jacket-rack.webp", "product"],
  "kildare-jacket~Ice Blue": ["/house-products/kildare/ice-blue-jacket-rack.webp", "product"],
  "kildare-jacket~Natural Oak": ["/house-products/kildare/natural-oak-jacket-rack.webp", "product"],
  "kildare-jacket~Mineral Blue": ["/house-products/kildare/mineral-blue-jacket-rack.webp", "product"],
  "kildare-trouser~Raw Indigo": ["/house-products/kildare/raw-indigo-trouser-rack.webp", "product"],
  "kildare-trouser~Vintage Black": ["/house-products/kildare/vintage-black-trouser-rack.webp", "product"],
  "kildare-trouser~Ice Blue": ["/house-products/kildare/ice-blue-trouser-rack.webp", "product"],
  "kildare-trouser~Natural Oak": ["/house-products/kildare/natural-oak-trouser-rack.webp", "product"],
  "kildare-trouser~Mineral Blue": ["/house-products/kildare/mineral-blue-trouser-rack.webp", "product"],
  "tonal-leisure-jacket~Carbon": ["/editorial/tonal/launch/made-saint-single-breasted-leisure-jacket-patch-pockets-carbon-front.webp", "styled"],
  "tonal-leisure-jacket~Olive": ["/editorial/tonal/launch/made-saint-single-breasted-leisure-jacket-patch-pockets-olive-front.webp", "styled"],
  "tonal-leisure-trouser~Carbon": ["/house-products/trousers/leisure-carbon.webp", "product"],
  "tonal-leisure-trouser~Olive": ["/house-products/trousers/leisure-olive.webp", "product"],
  "saint-art-rugby~Cobalt": ["/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-cobalt-front.webp", "product"],
  "saint-art-rugby~Black": ["/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-black-front.webp", "product"],
  "saint-art-rugby~Forest / Navy": ["/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-forest-navy-front.webp", "product"],
  "saint-art-rugby~Cobalt / Ivory": ["/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-cobalt-ivory-front.webp", "product"],
  "saint-art-rugby~Charcoal / Black": ["/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-charcoal-black-front.webp", "product"],
  "cable-turtleneck~Black": ["/house-products/archive-knitwear/made-saint-cable-knit-roll-neck-sweater-black-front.webp", "product"],
  "cable-turtleneck~Muted Mauve": ["/house-products/archive-knitwear/made-saint-cable-knit-roll-neck-sweater-muted-mauve-front.webp", "product"],
  "smooth-turtleneck~Light Grey": ["/house-products/archive-knitwear/made-saint-roll-neck-sweater-embroidered-collar-light-grey-front.webp", "product"],
  "smooth-turtleneck~Petrol Teal": ["/house-products/archive-knitwear/made-saint-roll-neck-sweater-embroidered-collar-petrol-teal-front.webp", "product"],
  "fine-gauge-roll-neck~Graphite": ["/editorial/tonal/launch/made-saint-fine-gauge-roll-neck-sweater-graphite-worn.webp", "styled"],
  "fine-gauge-roll-neck~Butter": ["/house-products/source-views/made-saint-fine-gauge-roll-neck-sweater-butter-front.webp", "product"],
  "black-crushed-nylon-trouser~Black": ["/house-products/trousers/nylon-black.webp", "product"],
  "carrot-trouser~Navy": ["/house-products/trousers/carrot-navy.webp", "product"],
  "carrot-trouser~Charcoal": ["/house-products/trousers/carrot-charcoal.webp", "product"],
  "carrot-trouser~Chocolate": ["/house-products/trousers/carrot-chocolate.webp", "product"],
  "carrot-trouser~Taupe": ["/house-products/trousers/carrot-taupe.webp", "product"],
  "carrot-trouser~Ivory": ["/house-products/trousers/carrot-ivory.webp", "product"],
  "carrot-trouser~Camel": ["/house-products/trousers/carrot-camel.webp", "product"],
  "gabriel-denim~Washed Indigo": ["/house-products/source-views/made-saint-gabriel-zip-denim-jacket-washed-indigo-front.webp", "product"],
  "gabriel-denim~Washed Black": ["/house-products/gabriel-denim/made-saint-gabriel-zip-denim-jacket-washed-black-front.webp", "product"],
  "sculpted-runner-black-bone~Cognac": ["/footwear/lineup/1212-cognac.webp", "footwear"],
  "sculpted-runner-black-bone~Butter": ["/footwear/lineup/1212-butter.webp", "footwear"],
  "sculpted-runner-black-bone~Chocolate": ["/footwear/lineup/1212-chocolate.webp", "footwear"],
  "sculpted-runner-black-bone~Stone": ["/footwear/lineup/1212-stone.webp", "footwear"],
  "sculpted-runner-black-bone~Black": ["/footwear/lineup/1212-black.webp", "footwear"],
  "sculpted-runner-black-bone~Cobalt": ["/footwear/lineup/1212-cobalt.webp", "footwear"],
  "sculpted-runner-black-bone~Petrol": ["/footwear/lineup/1212-petrol.webp", "footwear"],
  "butter-crescent-sling~Butter": ["/house-products/launch/made-saint-suede-crescent-sling-bag-butter-front.webp", "product"],
  "essential-shirt~Washed Black": ["/house-products/essential-shirt/washed-black-cutout-flat.webp", "product"],
  "essential-shirt~Washed Indigo": ["/house-products/essential-shirt/washed-indigo-cutout-flat.webp", "product"],
  "essential-shirt~Butter Yellow": ["/house-products/essential-shirt/butter-yellow-cutout-flat.webp", "product"],
  "saint-fold-sneaker~Santorini Navy": ["/footwear/lineup/saint-fold-navy.webp", "footwear"],
  "saint-fold-sneaker~Espresso": ["/footwear/lineup/saint-fold-espresso.webp", "footwear"],
  "0101-genesis-leather~Butter Yellow": ["/footwear/lineup/genesis-butter-yellow.webp", "footwear"],
  "0101-genesis-leather~Vintage Black": ["/footwear/lineup/genesis-vintage-black.webp", "footwear"],
  "0101-genesis-leather~Oxblood": ["/footwear/lineup/genesis-oxblood.webp", "footwear"],
  "0101-genesis-leather~Midnight Navy": ["/footwear/lineup/genesis-midnight-navy.webp", "footwear"],
  "0101-genesis-textile~Onyx / Ivory": ["/footwear/lineup/genesis-onyx-ivory.webp", "footwear"],
  "1101-runner~Taupe": ["/footwear/lineup/1101-taupe.webp", "footwear"],
  "1101-runner~Brown Mesh": ["/footwear/lineup/1101-brown-mesh.webp", "footwear"],
  "1101-runner~Teal": ["/footwear/lineup/1101-teal.webp", "footwear"],
  "1101-runner~Navy": ["/footwear/lineup/1101-navy.webp", "footwear"],
  "1101-runner~Blush": ["/footwear/lineup/1101-blush.webp", "footwear"],
  "1101-runner~Onyx": ["/footwear/lineup/1101-onyx.webp", "footwear"],
  "column-trouser~Black": ["/house-products/trousers/column-black.webp", "product"],
  "column-trouser~Forest": ["/house-products/trousers/column-forest.webp", "product"],
  "column-trouser~Cobalt": ["/house-products/trousers/column-cobalt.webp", "product"],
  "column-trouser~Lilac": ["/house-products/trousers/column-lilac.webp", "product"],
  "column-trouser~Mustard": ["/house-products/trousers/column-mustard.webp", "product"],
  "corduroy-column-trouser~Rust": ["/house-products/trousers/column-rust.webp", "product"],
  "knit-column-trouser~Warm Taupe": ["/house-products/trousers/column-taupe.webp", "product"],
  "leisure-column-trouser~Bone": ["/house-products/trousers/column-bone.webp", "product"],
  "straight-leg-trouser~Tobacco": ["/house-products/trousers/column-tobacco.webp", "product"],
  "relaxed-trouser~Dusty Rose": ["/house-products/trousers/relaxed-rose.webp", "product"],
  "relaxed-trouser~Mauve": ["/house-products/trousers/relaxed-mauve.webp", "product"],
  "saint-fold-trouser~Ivory Oxblood": ["/house-products/saint-fold/made-saint-fold-nylon-track-pant-ivory-oxblood-front.webp", "product"],
  "saint-fold-trouser~Ink Slate": ["/house-products/saint-fold/made-saint-fold-nylon-track-pant-ink-slate-front.webp", "product"],
  "saint-fold-trouser~Olive Cacao": ["/house-products/saint-fold/made-saint-fold-nylon-track-pant-olive-cacao-front.webp", "product"],
  "saint-fold-jacket~Ivory Oxblood": ["/house-products/saint-fold/made-saint-fold-nylon-track-jacket-ivory-oxblood-front.webp", "product"],
  "saint-fold-jacket~Ink Slate": ["/house-products/saint-fold/made-saint-fold-nylon-track-jacket-ink-slate-front.webp", "product"],
  "saint-fold-jacket~Olive Cacao": ["/house-products/saint-fold/made-saint-fold-nylon-track-jacket-olive-cacao-front.webp", "product"],
  "forerunner-jacket~Camel": ["/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-front-worn.webp", "styled"],
  "forerunner-trouser~Camel": ["/house-products/trousers/forerunner-camel.webp", "product"],
  "open-weave-polo~Navy": ["/house-products/open-weave-polo/made-saint-striped-open-weave-knitted-polo-navy-three-quarter.webp", "product"],
  "brooklyn-heritage-cap~Midnight Navy": ["/brooklyn/navy-front-v2.webp", "product"],
  "brooklyn-heritage-cap~Black": ["/brooklyn/black-front-v2.webp", "product"],
  "brooklyn-heritage-cap~Saint Red": ["/brooklyn/red-front-v2.webp", "product"],
  "brooklyn-heritage-cap~Petrol Teal": ["/brooklyn/teal-front-v2.webp", "product"],
};

export function stylingCatalogue(): Candidate[] {
  return HOUSE_PRODUCTS.flatMap(p=>{
    const profile=profiles[p.id];
    if (!profile || (p.status==="development" && !OPENED.has(p.id)) || !p.priceUsd || p.priceUsd<=0) return [];
    const [role,styles,fit,occasions]=profile;
    return p.colors.flatMap(color=>{
      const frame=editorialRack[p.id+"~"+color];
      if (!frame) return [];
      const [image,presentation]=frame;
      return [{id:p.id,name:variantTitle(p,color),color,...(p.variants?.[color] ? {editionName:p.variants[color].name} : {}),...(p.variants?.[color]?.colorLabel ? {colorLabel:variantColorLabel(p,color)} : {}),price:p.priceUsd!,role,image,presentation,href:catalogueHref(p.id),status:(p.status==="order" ? "order" : "enquiry") as Candidate["status"],...(p.status==="development" ? {unconfirmed:true} : {}),styles,fit,occasions,tones:photographedTones[p.id+"~"+color]??tonesFor(color)}];
    });
  });
}


