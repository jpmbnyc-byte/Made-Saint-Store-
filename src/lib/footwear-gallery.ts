import { isArchived, productsIn, runnerHref } from "@/lib/business";
import { catalogueHref, houseProductById } from "@/lib/house-catalogue";

export type GalleryModel = {
  id: "1212" | "1101" | "genesis" | "saint-fold";
  name: string;
  color: string;
  asset: string;
  fromUsd: number;
  colorwayCount: number;
  href: string;
};

/** The first three frames are approval-stage design studies, not production photographs. */
export function galleryModels(): GalleryModel[] {
  const runners = productsIn("1101").filter((p) => !isArchived(p));
  const taupe = runners.find((p) => p.id === "ms-runner-1101-taupe");
  const leather = houseProductById("0101-genesis-leather");
  const textile = houseProductById("0101-genesis-textile");
  const fold = houseProductById("saint-fold-sneaker");
  const genesis = [leather, textile].filter((p) => p?.status === "order" && p.priceUsd != null);
  const models: GalleryModel[] = [];
  if (taupe) models.push({
    id: "1101", name: "1101 Runner", color: "Taupe", asset: "1101-taupe",
    fromUsd: Math.min(...runners.map((p) => p.usd)), colorwayCount: runners.length,
    href: runnerHref(taupe.id),
  });
  if (leather?.status === "order" && genesis.length) models.push({
    id: "genesis", name: "0101 Genesis", color: "Butter Yellow", asset: "genesis-butter-yellow",
    fromUsd: Math.min(...genesis.map((p) => p!.priceUsd!)),
    colorwayCount: genesis.reduce((sum, p) => sum + p!.colors.length, 0),
    href: catalogueHref(leather.id) + "?color=Butter+Yellow",
  });
  if (fold?.status === "order" && fold.priceUsd != null) models.push({
    id: "saint-fold", name: "Saint Fold", color: "Santorini Navy", asset: "saint-fold-navy",
    fromUsd: fold.priceUsd, colorwayCount: fold.colors.length,
    href: catalogueHref(fold.id) + "?color=Santorini+Navy",
  });
  const runner1212 = houseProductById("sculpted-runner-black-bone");
  if (runner1212?.status === "order" && runner1212.priceUsd != null) models.push({
    id: "1212", name: runner1212.name, color: "Cognac", asset: "1212-cognac",
    fromUsd: runner1212.priceUsd, colorwayCount: runner1212.colors.length,
    href: catalogueHref(runner1212.id),
  });
  return models;
}
