export type HouseProduct = {id:string; name:string; category:string; colors:readonly string[]; description:string; image?:string; status:"enquiry"|"development"};
export const HOUSE_PRODUCTS: readonly HouseProduct[] = [
{id:"saint-fold-sneaker",name:"Saint Fold Sneaker",category:"Footwear",colors:["Santorini Navy","Espresso"],description:"A low-profile silhouette with layered wave detailing.",status:"development"},
{id:"0101-genesis-leather",name:"0101 Genesis — Leather Edition",category:"Footwear",colors:["Butter Yellow","Vintage Black","Oxblood","Midnight Navy"],description:"Gathered collar and sculptural sole.",status:"development"},
{id:"0101-genesis-textile",name:"0101 Genesis — Textile Edition",category:"Footwear",colors:["Onyx / Ivory"],description:"A textile interpretation of the sculptural Genesis silhouette.",status:"development"},
{id:"carrot-trouser",name:"Carrot Trouser",category:"Trousers",colors:["Black","Muted Mauve"],description:"Room through the thigh with a controlled taper.",status:"development"},
{id:"column-trouser",name:"Column Trouser",category:"Trousers",colors:["Black","Forest"],description:"A long, composed leg line.",image:"/looks/set12/ivory-forest.webp",status:"enquiry"},
{id:"relaxed-trouser",name:"Relaxed Trouser",category:"Trousers",colors:["Dusty Rose","Mauve"],description:"An easy silhouette for everyday dressing.",image:"/looks/set12/polo-mauve.webp",status:"enquiry"},
{id:"saint-fold-trouser",name:"Saint Fold Trouser",category:"Trousers",colors:["Ivory","Ink"],description:"A coordinated leisure silhouette.",image:"/saint-fold/assets/pants-front.webp",status:"enquiry"},
{id:"saint-fold-jacket",name:"Saint Fold Jacket",category:"Leisure & Tailoring",colors:["Ivory","Ink"],description:"A structured leisure layer.",image:"/saint-fold/assets/jacket-front.webp",status:"enquiry"},
{id:"cable-turtleneck",name:"Cable Turtleneck",category:"Knitwear",colors:["Black","Muted Mauve"],description:"All-over cable and diamond texture.",status:"development"},
{id:"smooth-turtleneck",name:"Smooth Turtleneck",category:"Knitwear",colors:["Butter Yellow","Petrol Teal","Light Grey"],description:"A restrained layering piece.",status:"development"},
{id:"textured-blouson",name:"Textured Blouson",category:"Leisure & Tailoring",colors:["Dusty Rose","Black"],description:"Relaxed volume and a point collar.",status:"development"},
{id:"saint-art-suit",name:"Saint Editions",category:"Leisure & Tailoring",colors:["Dusty Blue","Olive","Camel"],description:"Artwork-led coordinated leisure tailoring.",status:"development"},
{id:"gabriel-denim",name:"St Gabriel Zip Denim Jacket",category:"Outerwear",colors:["Washed Indigo"],description:"Boxy zip jacket with a saint artwork back.",status:"development"},
{id:"oversized-jacket",name:"Oversized Jacket",category:"Outerwear",colors:["Black","Muted Mauve"],description:"Dropped shoulders and a straight hem.",status:"development"},
{id:"mantle-cap",name:"Mantle Cap",category:"Accessories",colors:[],description:"An adjustable reversible headwear concept.",status:"development"},
];
export const HOUSE_CATEGORIES=["Footwear","Trousers","Knitwear","Leisure & Tailoring","Outerwear","Accessories"] as const;
export const MADE_TO_ORDER="Each accepted order is made for you. Size, colour, total price, estimated delivery and applicable cancellation and return terms are confirmed before payment.";
export const catalogueHref=(id:string)=>"/collection#"+id;
export const enquiryHref=(p:HouseProduct)=>"/wardrobe?"+new URLSearchParams({note:p.name,ref:p.id}).toString()+"#introduction";

/** Illustrative swatch tones for colour studies. Not production colour standards. */
export const COLOR_SWATCH: Record<string, readonly string[]> = {
  "Santorini Navy": ["#26364f"],
  Espresso: ["#3d2b22"],
  "Butter Yellow": ["#e8d08c"],
  "Vintage Black": ["#262422"],
  Oxblood: ["#5b2124"],
  "Midnight Navy": ["#1d2537"],
  "Onyx / Ivory": ["#161616", "#eee8db"],
};

export type Silhouette = { id: string; name: string; role: string; line: string; body: string; editions: readonly string[] };

/** The two signature footwear silhouettes and the catalogue entries (editions) that belong to each. */
export const SILHOUETTES: readonly Silhouette[] = [
  {
    id: "saint-fold",
    name: "Saint Fold",
    role: "Signature footwear",
    line: "Low-profile leather sneaker",
    body: "Layered leather waves, a refined toe and a sculpted heel. The more sartorial of the two, between a sneaker and casual tailoring.",
    editions: ["saint-fold-sneaker"],
  },
  {
    id: "0101-genesis",
    name: "0101 Genesis",
    role: "Everyday footwear",
    line: "Sculptural lifestyle runner",
    body: "A gathered upper on a sculptural wave sole, made for everyday movement. Offered in leather and textile editions.",
    editions: ["0101-genesis-leather", "0101-genesis-textile"],
  },
];

export const productById = (id: string) => HOUSE_PRODUCTS.find((p) => p.id === id);
export const categoryAnchor = (category: string) => category.toLowerCase().replace(/[^a-z]+/g, "-");
