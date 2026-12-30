import { KILDARE_SET } from "@/lib/kildare";
import { TERRACE_SETS } from "@/lib/terrace-assortment";
import { garmentView } from "@/lib/garment-views";
import { catalogueHref, framesForColor, houseProductById, type HouseProduct } from "@/lib/house-catalogue";

export const COLLECTION_SETS: readonly {
  id: string;
  name: string;
  jacketId: string;
  description: string;
  mainFabric?: string;
  /** Label of the picture that opens the page, when it should come before the complete look. */
  openWith?: string;
}[] = [
  KILDARE_SET,
  { id: "signature-leisure-suit", name: "The Signature Leisure Suit", jacketId: "tonal-leisure-jacket", description: "Softly structured tailoring in Italian stretch fabric. A notch-lapel jacket with patch pockets and a matching pleated trouser." },
  ...TERRACE_SETS,
  { id: "forerunner", name: "The Forerunner", jacketId: "forerunner-jacket", description: "A camel zip blouson with Saint John artwork, paired with the double-pleated trouser." },
  { id: "saint-fold", name: "The Saint Fold Set", jacketId: "saint-fold-jacket", description: "A high-collar jacket and straight-leg track pant, joined by the house’s signature wave." },
];

export function toneSlug(color: string) {
  return color.toLowerCase().replaceAll(" ", "-");
}

export function collectionSetHref(setId: string, color: string) {
  return `/collection/sets/${setId}/${toneSlug(color)}`;
}

export function setHrefForPiece(product: HouseProduct, color: string) {
  const set = COLLECTION_SETS.find(({ jacketId }) => jacketId === product.id || jacketId === product.pairWith);
  return set && collectionSet(set.id, toneSlug(color)) ? collectionSetHref(set.id, color) : undefined;
}

export function pieceHrefInSet(id: string, color: string, size = "") {
  return `${catalogueHref(id)}?${new URLSearchParams({ color, ...(size.trim() ? { size: size.trim() } : {}) })}`;
}

export function collectionSet(setId: string, tone?: string) {
  const entry = COLLECTION_SETS.find(({ id }) => id === setId);
  if (!entry) return;
  const jacket = houseProductById(entry.jacketId);
  const trouser = jacket?.pairWith ? houseProductById(jacket.pairWith) : undefined;
  if (!jacket || !trouser) return;
  const colors = jacket.colors.filter((color) => trouser.colors.includes(color));
  const color = tone ? colors.find((candidate) => toneSlug(candidate) === tone) : colors[0];
  if (!color) return;
  const pieces = [
    { label: "Jacket", product: jacket },
    { label: "Trouser", product: trouser },
  ].map(({ label, product }) => {
    const frames = framesForColor(product, color);
    const front = frames.find((frame) => frame.label === "Front");
    const image = front?.src ?? garmentView(product.id, color)?.src ?? frames[0]?.src ?? product.image;
    return { label, id: product.id, name: product.name, price: product.priceUsd, image, hasFitGuide: Boolean(product.fitHref) };
  });
  const jacketFrames = framesForColor(jacket, color);
  const trouserFrames = framesForColor(trouser, color);
  const hero = [...jacketFrames, ...trouserFrames].find((frame) => /worn as a set|full look/i.test(frame.label));
  const opening = entry.openWith ? jacketFrames.find((frame) => frame.label === entry.openWith) : undefined;
  const naturalOak = entry.id === "kildare" && color === "Natural Oak";
  const views = hero ? [
    ...(opening ? [opening] : []),
    hero,
    ...(naturalOak ? jacketFrames.filter((frame) => ["The knee", "Removable fleece lining (render)", "Jacket and trouser"].includes(frame.label)) : entry.id === "forerunner"
      ? trouserFrames.filter((frame) => ["On the coast", "From behind"].includes(frame.label))
      : [
          ...jacketFrames.filter((frame) => ["On her", "On him", "Jacket and trouser", "Inside the collar", "The red line", "The left sleeve", "The oak badge", "The knee", "The removable lining, drawn", "Front", "Back", "Collar, crest and wave detail"].includes(frame.label))
            .map((frame) => frame.label === "Front" ? { ...frame, label: "Jacket detail" } : frame),
          ...trouserFrames.filter((frame) => frame.label === "Front").map((frame) => ({ ...frame, label: "Trouser detail" })),
        ]),
  ].map((frame) => ({
    src: frame.src,
    aspect: frame.aspect,
    label: frame === hero ? "Complete look" : frame.label,
    alt: `${entry.name} in ${color} · ${frame === hero ? "complete look" : frame.label}`,
  })) : [];
  const total = jacket.priceUsd !== undefined && trouser.priceUsd !== undefined ? jacket.priceUsd + trouser.priceUsd : undefined;
  return { ...entry, color, colors, pieces, hero, opening: opening ?? hero, views, total };
}

export function setEnquiryHref(set: NonNullable<ReturnType<typeof collectionSet>>, sizes: readonly string[]) {
  const match = set.pieces.map(({ name }) => `${name} — ${set.color}`).join("|");
  const note = [`${set.name} in ${set.color}.`, ...set.pieces.map((piece, index) => {
    const size = sizes[index]?.trim().slice(0, 60);
    return `${piece.name}${size ? ` · Fit preference: ${size}` : ""}.`;
  })].join(" ");
  return `/wardrobe?${new URLSearchParams({ scope: "look", note, match, ...(set.hero ? { image: set.hero.src } : {}) })}#introduction`;
}
