import type { CapsuleSide } from "@/lib/capsules";
import type { HouseProduct } from "@/lib/house-catalogue";

const mainFabric = "25% mohair, 75% virgin wool";

const terrace = [
  {
    id: "burgundy-check",
    name: "The Burgundy Check Set",
    color: "Burgundy Check",
    pieceName: "Burgundy Check",
    description: "A checked zip jacket and pleated trouser in deep burgundy, with the embroidered Made Saint script at the left chest.",
    jacket: "A point-collar zip jacket in deep burgundy check, finished with the embroidered Made Saint script at the left chest.",
    trouser: "A tapered trouser with front pleats and a clean hem, cut in the same burgundy check as the jacket.",
    capsule: { slug: "gallery-opening", side: "men" },
  },
  {
    id: "cream-petrol",
    name: "The Cream and Petrol Set",
    color: "Cream Petrol",
    pieceName: "Cream and Petrol",
    description: "A cream zip jacket and pleated trouser with a repeating petrol motif and the embroidered Made Saint script at the left chest.",
    jacket: "A point-collar zip jacket in cream with a repeating petrol motif and the embroidered Made Saint script at the left chest.",
    trouser: "A pleated, tapered trouser in cream with the same repeating petrol motif as the jacket.",
    capsule: { slug: "blue-hour", side: "women" },
  },
] satisfies readonly {
  id: string;
  name: string;
  color: string;
  pieceName: string;
  description: string;
  jacket: string;
  trouser: string;
  capsule: { slug: string; side: CapsuleSide };
}[];

export const TERRACE_SETS = terrace.map(({ id, name, color, description, capsule }) => ({
  id, name, color, description, capsule, jacketId: `${id}-zip-jacket`, mainFabric,
}));

export const TERRACE_PRODUCTS: HouseProduct[] = terrace.flatMap(({ id, color, pieceName, jacket, trouser }) => {
  const look = { src: `/house-products/terrace/${id}-signature-look.webp`, label: "Worn as a set", color, aspect: "853 / 1280" };
  const jacketId = `${id}-zip-jacket`;
  const trouserId = `${id}-pleated-trouser`;
  const jacketPhoto = `/house-products/terrace/${id}-signature-jacket.webp`;
  const trouserPhoto = `/house-products/terrace/${id}-trouser.webp`;
  return [
    {
      id: jacketId, name: `${pieceName} Zip Jacket`, category: "Leisure & Tailoring",
      colors: [color], status: "enquiry", description: jacket, image: jacketPhoto, pairWith: trouserId,
      gallery: [look, { src: jacketPhoto, label: "Front", color }],
      details: [`Main fabric · ${mainFabric}`, "Point collar and zip front"],
    },
    {
      id: trouserId, name: `${pieceName} Pleated Trouser`, category: "Trousers",
      colors: [color], status: "enquiry", description: trouser, image: trouserPhoto, pairWith: jacketId,
      gallery: [look, { src: trouserPhoto, label: "Front", color }],
      details: [`Main fabric · ${mainFabric}`, "Front pleats and a tapered leg"],
    },
  ];
});
