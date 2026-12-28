import sizes from "./sizes.json" with { type: "json" };

/** The house's own product photographs with their ground removed (scripts/locker/cut.py), by the photograph each came from. */
export const SIZES = sizes as unknown as Record<string, readonly [number, number]>;
/** Which cut-out belongs to a rack photograph. Shoes, caps, Carrot and most Column trousers follow their file names. */
const NAMED: Readonly<Record<string, string>> = {
  "/house-products/archive-knitwear/smooth-grey.webp": "smooth-grey", "/house-products/archive-knitwear/smooth-petrol.webp": "smooth-petrol",
  "/house-products/archive-knitwear/cable-black.webp": "cable-black", "/house-products/archive-knitwear/cable-mauve.webp": "cable-mauve",
  "/house-products/source-views/roll-neck-butter-front.webp": "roll-butter", "/editorial/tonal/launch/graphite-roll-neck-crushed-nylon.webp": "roll-graphite",
  "/house-products/archive-knitwear/rugby-cobalt-framed.webp": "rugby-cobalt", "/house-products/archive-knitwear/rugby-black-framed.webp": "rugby-black",
  "/house-products/archive-knitwear/rugby-forest-navy-framed.webp": "rugby-forest-navy", "/house-products/archive-knitwear/rugby-cobalt-ivory-framed.webp": "rugby-cobalt-ivory",
  "/house-products/archive-knitwear/rugby-charcoal-black-framed.webp": "rugby-charcoal-black",
  "/house-products/essential-shirt/washed-black-cutout-flat.webp": "tee-flat-washed-black", "/house-products/essential-shirt/washed-indigo-cutout-flat.webp": "tee-flat-washed-indigo", "/house-products/essential-shirt/butter-yellow-cutout-flat.webp": "tee-flat-butter-yellow",
  "/house-products/open-weave-polo/front.webp": "polo-navy",
  "/house-products/saint-fold/ink-jacket-front.webp": "fold-jacket-ink", "/house-products/saint-fold/ivory-jacket-front.webp": "fold-jacket-ivory", "/house-products/saint-fold/olive-jacket-front.webp": "fold-jacket-olive",
  "/editorial/tonal/launch/carbon-umber-jacket.webp": "leisure-jacket-carbon", "/editorial/tonal/launch/olive-umber-jacket.webp": "leisure-jacket-olive",
  "/house-products/source-views/gabriel-denim-front.webp": "gabriel-indigo", "/house-products/gabriel-denim/washed-black-front.webp": "gabriel-black", "/house-products/forerunner/stoop-front.webp": "john-jacket",
  "/house-products/saint-fold/ink-pants-front.webp": "fold-pant-ink", "/house-products/saint-fold/ivory-pants-front.webp": "fold-pant-ivory", "/house-products/saint-fold/olive-pants-front.webp": "fold-pant-olive",
  "/house-products/trousers/leisure-carbon.webp": "leisure-trouser-carbon",
  "/house-products/trousers/leisure-olive.webp": "leisure-trouser-olive",
  "/house-products/trousers/column-forest.webp": "forest",
  "/house-products/trousers/relaxed-mauve.webp": "mauve",
  "/house-products/trousers/column-black.webp": "column-black",
  "/house-products/trousers/relaxed-rose.webp": "rose",
  "/house-products/trousers/forerunner-camel.webp": "john-trouser",
  "/house-products/trousers/nylon-black.webp": "nylon-black",
  "/house-products/launch/butter-crescent-sling.webp": "sling",
};
export function cutoutFor(image: string): string | null {
  const shoe = /^\/footwear\/lineup\/(.+)\.webp$/.exec(image), carrot = /^\/house-products\/trousers\/((?:carrot|column)-.+)\.webp$/.exec(image), kildare = /^\/house-products\/kildare\/(.+)-(jacket|trouser)-(?:front|rack)\.webp$/.exec(image), cap = /^\/brooklyn\/(.+)-front-v2\.webp$/.exec(image);
  const id = NAMED[image] ?? (kildare && `kildare-${kildare[2]}-${kildare[1]}`) ?? (shoe && `shoe-${shoe[1]}`) ?? (cap && `cap-${cap[1]}`) ?? carrot?.[1];
  return id && SIZES[id] ? id : null;
}
