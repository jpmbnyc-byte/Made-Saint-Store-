import type { HouseProduct } from "@/lib/house-catalogue";

/**
 * What each garment is called when a picture of it has to be described: the words someone would
 * type to find it, and only what the picture shows. Read aloud by screen readers, so keep it plain.
 */
const PICTURED: Readonly<Record<string, string>> = {
  "tonal-leisure-jacket": "single-breasted leisure jacket with patch pockets",
  "tonal-leisure-trouser": "pleated tapered trouser",
  "fine-gauge-roll-neck": "fine-gauge roll neck sweater",
  "black-crushed-nylon-trouser": "tapered crushed nylon trouser",
  "gabriel-denim": "Saint Gabriel zip denim jacket",
  "sculpted-runner-black-bone": "1212 runner, a sculpted sneaker",
  "butter-crescent-sling": "suede crescent sling bag",
  "kildare-jacket": "Kildare workwear denim jacket",
  "kildare-trouser": "Kildare double-knee denim trouser",
  "burgundy-check-zip-jacket": "check wool zip jacket",
  "burgundy-check-pleated-trouser": "check wool pleated trouser",
  "cream-petrol-zip-jacket": "patterned wool zip jacket",
  "cream-petrol-pleated-trouser": "patterned wool pleated trouser",
  "suede-crossbody-butter-yellow": "suede crossbody bag",
  "suede-crossbody-deep-purple": "suede crossbody bag",
  "saint-art-rugby": "rugby shirt with saint artwork and a white collar",
  "essential-shirt": "heavyweight washed T-shirt",
  "mineral-blue-suede-shorts": "suede drawstring shorts",
  "saint-fold-sneaker": "Saint Fold low leather sneaker",
  "0101-genesis-leather": "0101 Genesis leather sneaker",
  "0101-genesis-textile": "0101 Genesis textile sneaker",
  "1101-runner": "1101 runner sneaker",
  "carrot-trouser": "carrot-fit pleated trouser with turn-ups",
  "column-trouser": "high-waisted column trouser",
  "corduroy-column-trouser": "straight-leg corduroy trouser",
  "knit-column-trouser": "knitted trouser with a centre crease",
  "leisure-column-trouser": "straight-leg fleece trouser",
  "straight-leg-trouser": "straight-leg trouser",
  "relaxed-trouser": "wide-leg trouser with an elasticated waist",
  "saint-fold-trouser": "Saint Fold nylon track pant",
  "saint-fold-jacket": "Saint Fold nylon track jacket",
  "forerunner-jacket": "Saint John the Forerunner cashmere and wool jacket",
  "forerunner-trouser": "pleated cashmere and wool trouser",
  "made-saint-jeans": "straight-leg selvedge jeans",
  "cable-turtleneck": "cable-knit roll neck sweater",
  "smooth-turtleneck": "roll neck sweater with an embroidered collar",
  "open-weave-polo": "striped open-weave knitted polo",
  "textured-blouson": "textured zip blouson with a ribbed collar",
  "saint-art-suit": "Saint Editions jacket and trouser with saint artwork",
  "oversized-jacket": "oversized virgin wool jacket",
  "tailors-tape": "retractable tailor’s tape measure",
  "brooklyn-heritage-cap": "Brooklyn corduroy baseball cap",
  "mantle-cap": "Mantle scarf cap with a sheer drape",
};

/** "MADE SAiNT carrot-fit pleated trouser with turn-ups in Navy, front, worn". Garment, colour, view. */
export function imageAlt(product: Pick<HouseProduct, "id" | "name">, color?: string, view?: string) {
  const colour = color?.replace(/ \/ /g, " and ");
  // Views read as a phrase, but names inside them keep their capitals.
  const seen = view?.replace(/^Styling visualization$/, "worn").replace(/^[A-Z](?=[a-z-]+\b)/, (c) => c.toLowerCase()).replace(/^saint /, "Saint ").replace(/^twill/, "twill");
  return `MADE SAiNT ${PICTURED[product.id] ?? product.name}${colour ? ` in ${colour}` : ""}${seen ? `, ${seen}` : ""}`;
}
