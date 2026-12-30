import sizes from "./sizes.json" with { type: "json" };

/** The house's own product photographs with their ground removed (scripts/locker/cut.py), by the photograph each came from. */
export const SIZES = sizes as unknown as Record<string, readonly [number, number]>;
/** Which cut-out belongs to a rack photograph. Shoes, caps, Carrot and most Column trousers follow their file names. */
const NAMED: Readonly<Record<string, string>> = {
  "/house-products/archive-knitwear/made-saint-roll-neck-sweater-embroidered-collar-light-grey-front.webp": "smooth-grey", "/house-products/archive-knitwear/made-saint-roll-neck-sweater-embroidered-collar-petrol-teal-front.webp": "smooth-petrol",
  "/house-products/archive-knitwear/made-saint-cable-knit-roll-neck-sweater-black-front.webp": "cable-black", "/house-products/archive-knitwear/made-saint-cable-knit-roll-neck-sweater-muted-mauve-front.webp": "cable-mauve",
  "/house-products/source-views/made-saint-fine-gauge-roll-neck-sweater-butter-front.webp": "roll-butter", "/editorial/tonal/launch/made-saint-fine-gauge-roll-neck-sweater-graphite-worn.webp": "roll-graphite",
  "/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-cobalt-front.webp": "rugby-cobalt", "/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-black-front.webp": "rugby-black",
  "/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-forest-navy-front.webp": "rugby-forest-navy", "/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-cobalt-ivory-front.webp": "rugby-cobalt-ivory",
  "/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-charcoal-black-front.webp": "rugby-charcoal-black",
  "/house-products/essential-shirt/washed-black-cutout-flat.webp": "tee-flat-washed-black", "/house-products/essential-shirt/washed-indigo-cutout-flat.webp": "tee-flat-washed-indigo", "/house-products/essential-shirt/butter-yellow-cutout-flat.webp": "tee-flat-butter-yellow",
  "/house-products/open-weave-polo/made-saint-striped-open-weave-knitted-polo-navy-three-quarter.webp": "polo-navy",
  "/house-products/saint-fold/made-saint-fold-nylon-track-jacket-ink-slate-front.webp": "fold-jacket-ink", "/house-products/saint-fold/made-saint-fold-nylon-track-jacket-ivory-oxblood-front.webp": "fold-jacket-ivory", "/house-products/saint-fold/made-saint-fold-nylon-track-jacket-olive-cacao-front.webp": "fold-jacket-olive",
  "/editorial/tonal/launch/made-saint-single-breasted-leisure-jacket-patch-pockets-carbon-front.webp": "leisure-jacket-carbon", "/editorial/tonal/launch/made-saint-single-breasted-leisure-jacket-patch-pockets-olive-front.webp": "leisure-jacket-olive",
  "/house-products/source-views/made-saint-gabriel-zip-denim-jacket-washed-indigo-front.webp": "gabriel-indigo", "/house-products/gabriel-denim/made-saint-gabriel-zip-denim-jacket-washed-black-front.webp": "gabriel-black", "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-front-worn.webp": "john-jacket",
  "/house-products/saint-fold/made-saint-fold-nylon-track-pant-ink-slate-front.webp": "fold-pant-ink", "/house-products/saint-fold/made-saint-fold-nylon-track-pant-ivory-oxblood-front.webp": "fold-pant-ivory", "/house-products/saint-fold/made-saint-fold-nylon-track-pant-olive-cacao-front.webp": "fold-pant-olive",
  "/house-products/trousers/leisure-carbon.webp": "leisure-trouser-carbon",
  "/house-products/trousers/leisure-olive.webp": "leisure-trouser-olive",
  "/house-products/trousers/column-forest.webp": "forest",
  "/house-products/trousers/relaxed-mauve.webp": "mauve",
  "/house-products/trousers/column-black.webp": "column-black",
  "/house-products/trousers/relaxed-rose.webp": "rose",
  "/house-products/trousers/forerunner-camel.webp": "john-trouser",
  "/house-products/trousers/nylon-black.webp": "nylon-black",
  "/house-products/launch/made-saint-suede-crescent-sling-bag-butter-front.webp": "sling",
};
export function cutoutFor(image: string): string | null {
  const shoe = /^\/footwear\/lineup\/(.+)\.webp$/.exec(image), carrot = /^\/house-products\/trousers\/((?:carrot|column)-.+)\.webp$/.exec(image), kildare = /^\/house-products\/kildare\/(.+)-(jacket|trouser)-(?:front|rack)\.webp$/.exec(image), cap = /^\/brooklyn\/(.+)-front-v2\.webp$/.exec(image);
  const id = NAMED[image] ?? (kildare && `kildare-${kildare[2]}-${kildare[1]}`) ?? (shoe && `shoe-${shoe[1]}`) ?? (cap && `cap-${cap[1]}`) ?? carrot?.[1];
  return id && SIZES[id] ? id : null;
}
