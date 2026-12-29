/**
 * Garment cut-outs on a transparent ground, one per product per colour, for the outfit
 * preview and for product pages. `rendered` marks a colour shown digitally from a sibling
 * photograph because the house has not yet photographed it.
 */
export type GarmentView = { src: string; rendered?: boolean };

export const GARMENT_VIEWS: Readonly<Record<string, Readonly<Record<string, GarmentView>>>> = {
  "open-weave-polo": { "Navy": { src: "/house-products/garments/open-weave-polo--navy.webp" } },
  "column-trouser": { "Forest": { src: "/house-products/garments/column-trouser--forest.webp" }, "Black": { src: "/house-products/garments/column-trouser--black.webp" } },
  "relaxed-trouser": { "Mauve": { src: "/house-products/garments/relaxed-trouser--mauve.webp" }, "Dusty Rose": { src: "/house-products/garments/relaxed-trouser--dusty-rose.webp" } },
  "forerunner-trouser": { "Camel": { src: "/house-products/garments/forerunner-trouser--camel.webp" } },
  "forerunner-jacket": { "Camel": { src: "/house-products/garments/forerunner-jacket--camel.webp" } },
  "made-saint-jeans": {
    Oxblood: { src: "/house-products/garments/made-saint-jeans--oxblood.webp" },
    Olive: { src: "/house-products/garments/made-saint-jeans--olive.webp" },
    "Rinse Indigo": { src: "/house-products/garments/made-saint-jeans--rinse-indigo-studio-front.webp" },
    "Light Blue": { src: "/house-products/garments/made-saint-jeans--light-blue-studio-front.webp" },
    Plum: { src: "/house-products/garments/made-saint-jeans--plum-studio-front.webp" },
    "Washed Black": { src: "/house-products/garments/made-saint-jeans--washed-black-studio-front.webp" },
  },
  "saint-fold-trouser": { "Ivory Oxblood": { src: "/house-products/garments/saint-fold-trouser--ivory-oxblood.webp" }, "Ink Slate": { src: "/house-products/garments/saint-fold-trouser--ink-slate.webp" }, "Olive Cacao": { src: "/house-products/garments/saint-fold-trouser--olive-cacao.webp" } },
  "saint-fold-jacket": { "Ivory Oxblood": { src: "/house-products/garments/saint-fold-jacket--ivory-oxblood.webp" }, "Ink Slate": { src: "/house-products/garments/saint-fold-jacket--ink-slate.webp" }, "Olive Cacao": { src: "/house-products/garments/saint-fold-jacket--olive-cacao.webp" } },
  "smooth-turtleneck": { "Light Grey": { src: "/house-products/garments/smooth-turtleneck--light-grey.webp" }, "Butter Yellow": { src: "/house-products/garments/smooth-turtleneck--butter-yellow.webp", rendered: true }, "Petrol Teal": { src: "/house-products/garments/smooth-turtleneck--petrol-teal.webp", rendered: true } },
  "cable-turtleneck": { "Black": { src: "/house-products/garments/cable-turtleneck--black.webp" }, "Muted Mauve": { src: "/house-products/garments/cable-turtleneck--muted-mauve.webp", rendered: true } },
  "textured-blouson": { "Dusty Rose": { src: "/house-products/garments/textured-blouson--dusty-rose.webp" }, "Black": { src: "/house-products/garments/textured-blouson--black.webp", rendered: true } },
  "gabriel-denim": { "Washed Black": { src: "/house-products/gabriel-denim/made-saint-gabriel-zip-denim-jacket-washed-black-front.webp", rendered: true } },
  "oversized-jacket": {
    "Muted Mauve": { src: "/house-products/garments/oversized-jacket--muted-mauve.webp" },
    Black: { src: "/house-products/garments/oversized-jacket--black.webp", rendered: true },
  },
  "1101-runner": { "Taupe": { src: "/house-products/garments/1101-runner--taupe.webp" }, "Brown Mesh": { src: "/house-products/garments/1101-runner--brown-mesh.webp" }, "Teal": { src: "/house-products/garments/1101-runner--teal.webp" }, "Navy": { src: "/house-products/garments/1101-runner--navy.webp" }, "Blush": { src: "/house-products/garments/1101-runner--blush.webp" }, "Onyx": { src: "/house-products/garments/1101-runner--onyx.webp" } },
  "saint-fold-sneaker": { "Santorini Navy": { src: "/house-products/garments/saint-fold-sneaker--santorini-navy.webp" }, "Espresso": { src: "/house-products/garments/saint-fold-sneaker--espresso.webp" } },
  "0101-genesis-leather": { "Butter Yellow": { src: "/house-products/garments/0101-genesis-leather--butter-yellow.webp" }, "Vintage Black": { src: "/house-products/garments/0101-genesis-leather--vintage-black.webp" }, "Oxblood": { src: "/house-products/garments/0101-genesis-leather--oxblood.webp" }, "Midnight Navy": { src: "/house-products/garments/0101-genesis-leather--midnight-navy.webp" } },
  "saint-art-suit": { "Dusty Blue": { src: "/house-products/garments/saint-art-suit--dusty-blue.webp" }, "Olive": { src: "/house-products/garments/saint-art-suit--olive.webp", rendered: true }, "Camel": { src: "/house-products/garments/saint-art-suit--camel.webp", rendered: true } },
};

export function garmentView(productId: string, color: string): GarmentView | undefined {
  return GARMENT_VIEWS[productId]?.[color];
}
