import type { Direction, Fit, Occasion, Palette } from "@/lib/style-edit";

type Choice<T> = { value: T; label: string; said: string; image: string; position?: string; zoom?: number };
/** Every option is shown by a house photograph. `said` is how it reads inside the brief. */
export const OCCASION_CHOICES: (Choice<Occasion> & { alt: string })[] = [
  { value: "arrival", label: "An arrival", said: "an arrival", image: "/wardrobe/archive/brooklyn-after-dark-corridor.webp", position: "72% 40%", alt: "A woman arriving in a black wool zip jacket and wide black trouser with a denim-trim duffel" },
  { value: "dinner", label: "Dinner", said: "dinner", image: "/house-products/forerunner/made-saint-pleated-cashmere-wool-trouser-camel-black-blazer.webp", position: "50% 30%", alt: "Camel pleated trouser with a black blazer and chocolate knit outside a hotel at dinner time" },
  { value: "work", label: "Work", said: "work", image: "/editorial/tonal/launch/made-saint-single-breasted-leisure-jacket-patch-pockets-carbon-worn-set.webp", position: "50% 18%", alt: "A made-to-order carbon suit with patch pockets, worn with a dark T-shirt for work" },
  { value: "travel", label: "Travel", said: "a day of travel", image: "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-city.webp", position: "50% 45%", alt: "The camel Forerunner jacket from behind, with a leather holdall for travel" },
  { value: "everyday", label: "Every day", said: "an ordinary day", image: "/editorial/tonal/launch/made-saint-gabriel-zip-denim-jacket-washed-indigo-worn.webp", position: "50% 20%", alt: "Washed indigo Saint Gabriel denim jacket with a charcoal pleated trouser for every day" },
];
export const PALETTE_CHOICES: Choice<Palette>[] = [
  { value: "earth", label: "Earth and stone", said: "earth and stone", image: "/edit/cloth-earth.webp" },
  { value: "dark", label: "Dark tones", said: "dark tones", image: "/edit/cloth-dark.webp" },
  { value: "light", label: "Light neutrals", said: "light neutrals", image: "/edit/cloth-light.webp" },
  { value: "blue", label: "Blues", said: "blues", image: "/edit/cloth-blue.webp" },
  { value: "accent", label: "A color accent", said: "a color accent", image: "/edit/cloth-accent.webp" },
  { value: "open", label: "Surprise me", said: "any color", image: "/edit/cloth-open.webp" },
];
export const DIRECTION_CHOICES: Choice<Direction>[] = [
  { value: "minimal", label: "Quiet", said: "quiet", image: "/editorial/tonal/launch/made-saint-fine-gauge-roll-neck-sweater-graphite-worn.webp", position: "50% 15%" },
  { value: "tailored", label: "Tailored", said: "tailored", image: "/editorial/tonal/launch/made-saint-single-breasted-leisure-jacket-patch-pockets-olive-worn-set.webp", position: "50% 20%" },
  { value: "sport", label: "In motion", said: "made to move", image: "/house-products/saint-fold/made-saint-fold-nylon-track-pant-ink-slate-full-look-fort-greene.webp", position: "50% 30%" },
  { value: "expressive", label: "A statement", said: "with a statement", image: "/home/made-saint-striped-open-weave-knitted-polo-navy-worn-2.webp", position: "50% 30%" },
];
export const FIT_CHOICES: Choice<Fit>[] = [
  { value: "structured", label: "Structured", said: "structured", image: "/editorial/tonal/launch/made-saint-pleated-tapered-trouser-carbon-front.webp", position: "50% 60%" },
  { value: "balanced", label: "Balanced", said: "balanced", image: "/looks/set12/made-saint-high-waisted-column-trouser-forest-worn.webp", position: "50% 90%" },
  { value: "relaxed", label: "Relaxed", said: "relaxed", image: "/looks/set12/made-saint-wide-leg-trouser-elasticated-waist-mauve-worn.webp", position: "50% 90%" },
];
export const saidOf = <T extends string>(all: Choice<T>[], value: T) => all.find(c => c.value === value)!.said;
export const COUNT_WORD = ["", "", "", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen"];

/** How each approved photograph sits in a tile. Tiles never enlarge a frame past what it can hold. */
const FRAMES: Record<string, { mode?: "contain" | "cover"; position?: string; zoom?: number; whiten?: boolean }> = {
  "/house-products/source-views/made-saint-fine-gauge-roll-neck-sweater-butter-front.webp": { mode: "contain", zoom: 1.12, whiten: true },
  "/house-products/source-views/made-saint-gabriel-zip-denim-jacket-washed-indigo-front.webp": { mode: "contain" },
  "/house-products/gabriel-denim/made-saint-gabriel-zip-denim-jacket-washed-black-front.webp": { mode: "contain" },
  "/editorial/tonal/launch/made-saint-fine-gauge-roll-neck-sweater-graphite-worn.webp": { position: "50% 20%", zoom: 1.55 },
  "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-front-worn.webp": { position: "42% 28%", zoom: 1.7 },
  "/house-products/launch/made-saint-suede-crescent-sling-bag-butter-front.webp": { position: "50% 62%" },
};
export function frameOf(src: string): { mode: "contain" | "cover"; position: string; zoom: number; whiten?: boolean } {
  if (src.startsWith("/footwear/")) return { mode: "contain", position: "50% 50%", zoom: 1.22 };
  // Rugbys are cut out on white with the sleeves out wide; show the whole shirt.
  if (src.startsWith("/house-products/archive-knitwear/rugby")) return { mode: "contain", position: "50% 50%", zoom: 0.96 };
  if (src.startsWith("/house-products/essential-shirt/")) return { mode: "contain", position: "50% 50%", zoom: 0.97 };
  if (src.startsWith("/house-products/kildare/")) return { mode: "contain", position: "50% 50%", zoom: 1.04 };
  if (src.startsWith("/house-products/trousers/")) return { mode: "contain", position: "50% 50%", zoom: 1.08 };
  if (src.startsWith("/house-products/saint-fold/")) return { mode: "contain", position: "50% 50%", zoom: 0.92 };
  return { mode: "cover", position: "50% 50%", zoom: 1, ...FRAMES[src] };
}
