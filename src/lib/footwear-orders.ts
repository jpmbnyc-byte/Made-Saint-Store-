import { isArchived, offerLine, productById } from "@/lib/business";
import { framesForColor, HOUSE_PRODUCTS } from "@/lib/house-catalogue";

export function footwearVariantId(id: string, color: string) {
  return id + "--" + color.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

const editions = HOUSE_PRODUCTS.filter(p => p.status === "order" && p.priceUsd).flatMap(p =>
  p.colors.map(color => ({
    id: footwearVariantId(p.id, color),
    name: p.name + " — " + color,
    image: framesForColor(p, color)[0].src,
    usd: p.priceUsd!,
    available: true,
    offer: "Made to order · delivery confirmed before payment",
  })),
);

/** Resolve the ordered colour, price and image from the catalogue on the server. */
export function footwearOrderById(id: string) {
  const runner = productById(id);
  if (runner) return {
    id: runner.id, name: runner.name, image: runner.image, usd: runner.usd,
    available: runner.launch && !isArchived(runner), offer: offerLine(runner.series),
  };
  return editions.find(edition => edition.id === id);
}
