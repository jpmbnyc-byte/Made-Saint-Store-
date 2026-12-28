import type { Direction, Fit, Occasion, Palette } from "@/lib/style-edit";

type Choice<T> = { value: T; label: string; said: string; image: string; position?: string; zoom?: number };
/** Every option is shown by a house photograph. `said` is how it reads inside the brief. */
export const OCCASION_CHOICES: Choice<Occasion>[] = [
  { value: "arrival", label: "An arrival", said: "an arrival", image: "/wardrobe/archive/brooklyn-after-dark-corridor.webp", position: "72% 40%" },
  { value: "dinner", label: "Dinner", said: "dinner", image: "/house-products/forerunner/hotel.webp", position: "50% 30%" },
  { value: "work", label: "Work", said: "work", image: "/editorial/tonal/launch/carbon-umber-look.webp", position: "50% 18%" },
  { value: "travel", label: "Travel", said: "a day of travel", image: "/house-products/forerunner/city-walk.webp", position: "50% 45%" },
  { value: "everyday", label: "Every day", said: "an ordinary day", image: "/editorial/tonal/launch/st-gabriel-denim-on-model.webp", position: "50% 20%" },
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
  { value: "minimal", label: "Quiet", said: "quiet", image: "/editorial/tonal/launch/graphite-roll-neck-crushed-nylon.webp", position: "50% 15%" },
  { value: "tailored", label: "Tailored", said: "tailored", image: "/editorial/tonal/launch/olive-umber-look.webp", position: "50% 20%" },
  { value: "sport", label: "In motion", said: "made to move", image: "/house-products/saint-fold/ink-fort-greene.webp", position: "50% 30%" },
  { value: "expressive", label: "A statement", said: "with a statement", image: "/home/open-texture-seated.webp", position: "50% 30%" },
];
export const FIT_CHOICES: Choice<Fit>[] = [
  { value: "structured", label: "Structured", said: "structured", image: "/editorial/tonal/launch/carbon-umber-trouser.webp", position: "50% 60%" },
  { value: "balanced", label: "Balanced", said: "balanced", image: "/looks/set12/ivory-forest.webp", position: "50% 90%" },
  { value: "relaxed", label: "Relaxed", said: "relaxed", image: "/looks/set12/polo-mauve.webp", position: "50% 90%" },
];
export const saidOf = <T extends string>(all: Choice<T>[], value: T) => all.find(c => c.value === value)!.said;
export const COUNT_WORD = ["", "", "", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen"];

/** How each approved photograph sits in a tile. Tiles never enlarge a frame past what it can hold. */
const FRAMES: Record<string, { mode?: "contain" | "cover"; position?: string; zoom?: number; whiten?: boolean }> = {
  "/house-products/source-views/roll-neck-butter-front.webp": { mode: "contain", zoom: 1.12, whiten: true },
  "/house-products/source-views/gabriel-denim-front.webp": { mode: "contain" },
  "/house-products/gabriel-denim/washed-black-front.webp": { mode: "contain" },
  "/editorial/tonal/launch/graphite-roll-neck-crushed-nylon.webp": { position: "50% 20%", zoom: 1.55 },
  "/house-products/forerunner/stoop-front.webp": { position: "42% 28%", zoom: 1.7 },
  "/house-products/launch/butter-crescent-sling.webp": { position: "50% 62%" },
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
