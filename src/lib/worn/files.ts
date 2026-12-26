import path from "node:path";

/**
 * Pictures the server reads to dress a model. Hosted functions only receive files that are named
 * here (see next.config.ts), so a test checks that every rack image falls in one of these folders.
 */
export const WORN_FILES = [
  "public/worn/cast/*.webp", "public/worn/scenes/*.webp",
  "public/brooklyn/*-front-v2.webp", "public/editorial/tonal/launch/*.webp", "public/footwear/lineup/*.webp",
  "public/house-products/archive-knitwear/*.webp", "public/house-products/essential-shirt/*.webp", "public/house-products/forerunner/*.webp",
  "public/house-products/gabriel-denim/*.webp", "public/house-products/launch/*.webp", "public/house-products/open-weave-polo/*.webp",
  "public/house-products/saint-fold/*-front.webp", "public/house-products/source-views/*.webp",
  "public/house-products/column-trouser-black.webp", "public/house-products/relaxed-trouser-dusty-rose.webp", "public/looks/set12/*.webp",
];
export const isBundled = (src: string) => WORN_FILES.some(p => new RegExp(`^${p.replace(/[.]/g, "\\.").replace(/\*/g, "[^/]*")}$`).test(`public${src}`));
/** Left opaque to the packager on purpose: a literal "public" here would ship every picture in the shop with this route. */
export const wornFile = (src: string) => path.resolve(src.replace(/^\//, "public/"));
