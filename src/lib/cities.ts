import { lineByRef } from "@/lib/line";
import { customerMaterial, customerStatus } from "@/lib/line-shop";

export const BEGIN_AGAIN_PATH = "/begin-again";
export const CITY_JERSEY_REF = "R011";

/** Seven cities, 11 to 77. The last number is the point: forgive seventy-seven times. */
const CITIES = [
  { id: "durban", name: "Durban", number: 11, line: "Some of us start over by the sea.", ground: "#2a1030", dark: true },
  { id: "los-angeles", name: "Los Angeles", number: 22, line: "The sun goes down here every night. It has never once stayed there.", ground: "#eab18b", dark: false, backOnly: true },
  { id: "copenhagen", name: "Copenhagen", number: 33, line: "Still water. Nobody is watching you try again.", ground: "#1c2b3f", dark: true },
  { id: "london", name: "London", number: 44, line: "It rained on the plan. You went anyway.", ground: "#bdb8ae", dark: false },
  { id: "tokyo", name: "Tokyo", number: 55, line: "You missed the last train. There is always a first one.", ground: "#9c2d27", dark: true },
  { id: "new-york", name: "New York", number: 66, line: "Nobody here asks who you used to be.", ground: "#d8d4cc", dark: false },
  { id: "istanbul", name: "Istanbul", number: 77, line: "One city, two shores. Cross over.", ground: "#c08457", dark: false },
] as const;

export type City = {
  id: string; name: string; number: number; line: string; ground: string; dark: boolean;
  back: string; front?: string; enquireHref: string;
};

export const CITY_JERSEYS: City[] = CITIES.map((city) => {
  const back = `/cities/${city.id}-back.webp`;
  return {
    ...city,
    back,
    front: "backOnly" in city ? undefined : `/cities/${city.id}-front.webp`,
    enquireHref: `/wardrobe?${new URLSearchParams({ ref: CITY_JERSEY_REF, color: city.name, image: back })}#introduction`,
  };
});

export function cityJerseyFacts() {
  const product = lineByRef(CITY_JERSEY_REF);
  return {
    price: (product && customerStatus(product).price) ?? "On enquiry",
    material: product ? customerMaterial(product) : null,
  };
}
