import { PRODUCT_COPY } from "@/lib/product-copy";
import { LAUNCH_ASSORTMENT } from "./launch-assortment";
import { KILDARE_PRODUCTS } from "@/lib/kildare";
import { TERRACE_PRODUCTS } from "@/lib/terrace-assortment";
import { GARMENT_VIEWS, garmentView } from "@/lib/garment-views";
export type HouseProduct = {id:string; seoTitle?:string; info?:readonly (readonly [string,string])[]; name:string; category:string; colors:readonly string[]; description:string; image?:string; film?:string; gallery?:readonly {src:string; label:string; color?:string; /** CSS aspect ratio, e.g. "3 / 4"; defaults to 4 / 5. */ aspect?:string; detail?: { src: string; x: number; y: number }}[]; /** Editorial frames, one per colour, shown as "Worn" on the product page. */ looks?:readonly {color:string; src:string; alt:string; styling:string}[]; status:"enquiry"|"development"|"order"; /** Orderable pieces that live on their own pages (e.g. the 1101 runner). */ href?:string; priceUsd?:number; /** The matching piece that completes the set. */ pairWith?:string; /** Product-specific fit guide. */ fitHref?:string; /** Design specification from the founder's product deck (in development; may change). */ details?:readonly string[]; /** Named tones within each colourway. */ colorNotes?:Readonly<Record<string,string>>; /** Named editions keyed by the stable catalogue colour. */ variants?:Readonly<Record<string,{name:string; title:string; colorLabel?:string}>>};
const SUEDE_CROSSBODY_COLORS = [
  { slug: "butter-yellow", name: "Butter Yellow" },
  { slug: "deep-purple", name: "Burgundy" },
] as const;

const SUEDE_CROSSBODY_BAGS: HouseProduct[] = SUEDE_CROSSBODY_COLORS.map(({ slug, name: color }) => {
  const image = slug === "deep-purple" ? "/bags/suede-crossbody/burgundy-front.webp" : `/bags/suede-crossbody/${slug}-front.webp`;
  return {
    id: `suede-crossbody-${slug}`,
    name: `Suede Crossbody Bag — ${color}`,
    category: "Accessories",
    colors: [color],
    description: "A compact crescent bag in fine-nap suede, with a rounded piped edge and a tonal adjustable strap.",
    image,
    gallery: [
      { src: image, label: "Three-quarter view", color },
      ...(slug === "deep-purple" ? [] : [{ src: `/bags/suede-crossbody/${slug}-strap.webp`, label: "Opposite side and strap", color }]),
    ],
    details: [
      "Suede exterior and tonal strap",
      "Sculpted crescent profile with piped edges",
      "Adjustable buckle with silver-tone hardware",
      "Studio design visualization",
    ],
    status: "enquiry",
  };
});

const JEANS_VIEWS = GARMENT_VIEWS["made-saint-jeans"];

const PIECES: readonly HouseProduct[] = [
  ...LAUNCH_ASSORTMENT.map(({ product }) => product),
  ...KILDARE_PRODUCTS,
  ...TERRACE_PRODUCTS,
  ...SUEDE_CROSSBODY_BAGS,
  {
    id: "saint-art-rugby",
    name: "Saint Art Rugby",
    category: "Essentials",
    colors: ["Cobalt", "Black", "Forest / Navy", "Cobalt / Ivory", "Charcoal / Black"],
    variants: {
      "Cobalt": { name: "St Anne", title: "St Anne Rugby" },
      "Black": { name: "St Sebastian", title: "St Sebastian Rugby" },
      "Forest / Navy": { name: "St Catherine of Alexandria", title: "St Catherine of Alexandria Rugby" },
      "Cobalt / Ivory": { name: "St John the Baptist", title: "St John the Baptist Rugby", colorLabel: "Blue / White" },
      "Charcoal / Black": { name: "St George", title: "St George Rugby" },
    },
    status: "enquiry",
    priceUsd: 188,
    description: "A long-sleeved rugby shirt, with a contrasting white collar and saint artwork across the front. Five expressions drawn from the house archive.",
    image: "/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-cobalt-front.webp",
    gallery: [
      {src:"/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-cobalt-front.webp",label:"Front",color:"Cobalt",aspect:"1 / 1"},
      {src:"/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-black-front.webp",label:"Front",color:"Black",aspect:"1 / 1"},
      {src:"/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-forest-navy-front.webp",label:"Front",color:"Forest / Navy",aspect:"1 / 1"},
      {src:"/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-cobalt-ivory-front.webp",label:"Front",color:"Cobalt / Ivory",aspect:"1 / 1"},
      {src:"/house-products/archive-knitwear/made-saint-rugby-shirt-artwork-white-collar-charcoal-black-front.webp",label:"Front",color:"Charcoal / Black",aspect:"1 / 1"},
    ],
    details: ["Contrasting white collar and long sleeves", "Artwork and colour taken from the house design archive", "Design visualization; final fabric, print placement, fit and availability confirmed by Client Services before payment"],
  },
  {
    id: "essential-shirt",
    name: "Essential Shirt",
    category: "Essentials",
    colors: ["Washed Black", "Washed Indigo", "Butter Yellow"],
    status: "enquiry",
    priceUsd: 145,
    description: "A relaxed crew-neck shirt with dropped shoulders, generous short sleeves and a washed finish. The MADE SAiNT signature sits in Saint red at the neckline.",
    image: "/house-products/essential-shirt/made-saint-heavyweight-washed-t-shirt-black-front.webp",
    gallery: [
      { src: "/house-products/essential-shirt/made-saint-heavyweight-washed-t-shirt-black-front.webp", label: "Front", color: "Washed Black", aspect: "3 / 4" },
      { src: "/house-products/essential-shirt/made-saint-heavyweight-washed-t-shirt-indigo-front.webp", label: "Front", color: "Washed Indigo", aspect: "3 / 4" },
      { src: "/house-products/essential-shirt/made-saint-heavyweight-washed-t-shirt-butter-yellow-front.webp", label: "Front", color: "Butter Yellow", aspect: "3 / 4" },
      { src: "/house-products/essential-shirt/made-saint-heavyweight-washed-t-shirt-indigo-worn.webp", label: "Styling visualization", color: "Washed Indigo", aspect: "1024 / 1285" },
      { src: "/house-products/essential-shirt/made-saint-heavyweight-washed-t-shirt-indigo-worn-2.webp", label: "Styling visualization", color: "Washed Indigo", aspect: "1125 / 1398" },
    ],
    details: [
      "Long-staple cotton jersey, heavyweight — proposed; composition and weight confirmed before order.",
      "Relaxed, dropped-shoulder silhouette with a ribbed crew neck.",
      "Saint red neckline wordmark.",
      "Washed finish; final fabric and colour approved with Client Services.",
      "Shirt only. Styling pieces are not included.",
    ],
  },
  {
    id: "mineral-blue-suede-shorts",
    name: "Suede Drawstring Shorts",
    category: "Trousers",
    colors: ["Mineral Blue"],
    description: "An elongated, relaxed short in mineral blue, with a gathered drawstring waist and horizontal panel seams. Conceived in soft suede and styled with the integrated jersey.",
    image: "/house-page/made-saint-suede-drawstring-shorts-mineral-blue-detail.webp",
    gallery: [
      { src: "/house-page/made-saint-suede-drawstring-shorts-mineral-blue-detail.webp", label: "Shorts detail", color: "Mineral Blue", aspect: "4 / 5" },
      { src: "/house-page/made-saint-suede-drawstring-shorts-mineral-blue-detail.webp", label: "Complete look", color: "Mineral Blue", aspect: "468 / 1500" },
    ],
    details: ["Suede shell — final leather and lining to be confirmed", "Elasticated waistband with tonal drawcord", "Relaxed, knee-length leg", "Horizontal panel seam above the hem", "Made-to-order enquiry; final price and fit confirmed before payment"],
    status: "enquiry",
  },
{id:"saint-fold-sneaker",name:"Saint Fold Sneaker",category:"Footwear",colors:["Santorini Navy","Espresso"],description:"A low-profile silhouette with layered wave detailing.",image:"/house-products/saint-fold-santorini-navy-side.webp",gallery:[{"src":"/house-products/saint-fold-santorini-navy-side.webp","label":"Side profile","color":"Santorini Navy"},{"src":"/house-products/saint-fold-santorini-navy-three-quarter.webp","label":"Three-quarter from above","color":"Santorini Navy"},{"src":"/house-products/saint-fold-santorini-navy-front.webp","label":"Front","color":"Santorini Navy"},{"src":"/house-products/saint-fold-santorini-navy-heel.webp","label":"Heel","color":"Santorini Navy"},{"src":"/house-products/saint-fold-santorini-navy-toe-detail.webp","label":"Toe and wave detail","color":"Santorini Navy"},{"src":"/house-products/saint-fold-santorini-navy-pair-above.webp","label":"Pair from above","color":"Santorini Navy"},{"src":"/house-products/saint-fold-sneaker-espresso.webp","label":"Side profile","color":"Espresso"},{"src":"/house-products/saint-fold-sneaker-espresso-three-quarter.webp","label":"Three-quarter from above","color":"Espresso"},{"src":"/house-products/saint-fold-sneaker-espresso-front.webp","label":"Front","color":"Espresso"},{"src":"/house-products/saint-fold-sneaker-espresso-heel.webp","label":"Heel","color":"Espresso"},{"src":"/house-products/saint-fold-sneaker-espresso-toe.webp","label":"Toe detail","color":"Espresso"}],status:"order",priceUsd:450},
{id:"0101-genesis-leather",name:"0101 Genesis — Leather Edition",category:"Footwear",colors:["Butter Yellow","Vintage Black","Oxblood","Midnight Navy"],description:"Gathered collar and sculptural sole.",image:"/house-products/0101-genesis-leather-butter-yellow.webp",gallery:[{"src":"/house-products/0101-genesis-leather-butter-yellow.webp","label":"Profile","color":"Butter Yellow"},{"src":"/house-products/0101-genesis-leather-butter-yellow-three-quarter.webp","label":"Three-quarter","color":"Butter Yellow"},{"src":"/house-products/0101-genesis-leather-butter-yellow-side.webp","label":"Side, on silk","color":"Butter Yellow"},{"src":"/house-products/0101-genesis-leather-vintage-black.webp","label":"Profile","color":"Vintage Black"},{"src":"/house-products/0101-genesis-leather-oxblood.webp","label":"Profile","color":"Oxblood"},{"src":"/house-products/0101-genesis-leather-midnight-navy.webp","label":"Profile","color":"Midnight Navy"}],status:"order",priceUsd:550},
{id:"0101-genesis-textile",name:"0101 Genesis — Textile Edition",category:"Footwear",colors:["Onyx / Ivory"],description:"A textile interpretation of the sculptural Genesis silhouette.",image:"/house-products/genesis-textile-onyx.webp",
  gallery: [
    {src:"/house-products/genesis-textile-onyx.webp",label:"Profile",color:"Onyx / Ivory"},
    {src:"/house-products/genesis-textile-onyx-three-quarter.webp",label:"Three-quarter",color:"Onyx / Ivory"},
    { src: "/house-products/source-views/genesis-onyx-top.webp", label: "Top", color: "Onyx / Ivory", aspect: "2 / 3" },
    { src: "/house-products/source-views/genesis-onyx-lace-detail.webp", label: "Tongue and lacing", color: "Onyx / Ivory", aspect: "3 / 2" },
    { src: "/house-products/source-views/genesis-onyx-sole.webp", label: "Profile and outsole", color: "Onyx / Ivory", aspect: "2 / 1" }
  ],
  status:"order",priceUsd:420},
{id:"1101-runner",name:"1101 Runner",category:"Footwear",colors:["Taupe","Brown Mesh","Teal","Navy","Blush","Onyx"],description:"A sculptural runner with wave panels. Available to order, made to order.",image:"/art/studio-v1/1101-taupe-pair-corrected.webp",status:"enquiry",href:"/shop#1101",priceUsd:550},
{id:"carrot-trouser",name:"Carrot Trouser",category:"Trousers",colors:["Navy","Charcoal","Chocolate","Taupe","Ivory","Camel"],description:"Room through the thigh with a controlled taper.",image:"/house-products/carrot/made-saint-carrot-fit-pleated-trouser-turn-ups-navy-front-worn.webp",gallery:[{src:"/house-products/carrot/made-saint-carrot-fit-pleated-trouser-turn-ups-navy-front-worn.webp",label:"Front, worn",color:"Navy"},{src:"/house-products/carrot/made-saint-carrot-fit-pleated-trouser-turn-ups-charcoal-front-worn.webp",label:"Front, worn",color:"Charcoal"},{src:"/house-products/carrot/made-saint-carrot-fit-pleated-trouser-turn-ups-chocolate-front-worn.webp",label:"Front, worn",color:"Chocolate"},{src:"/house-products/carrot/made-saint-carrot-fit-pleated-trouser-turn-ups-taupe-front-worn.webp",label:"Front, worn",color:"Taupe"},{src:"/house-products/carrot/made-saint-carrot-fit-pleated-trouser-turn-ups-ivory-front-worn.webp",label:"Front, worn",color:"Ivory"},{src:"/house-products/carrot/made-saint-carrot-fit-pleated-trouser-turn-ups-camel-front-worn.webp",label:"Front, worn",color:"Camel"}],status:"development",priceUsd:350},
{id:"column-trouser",name:"Column Trouser",category:"Trousers",colors:["Black","Forest","Cobalt","Lilac","Mustard"],description:"A long, composed leg line.",image:"/house-products/made-saint-high-waisted-column-trouser-black-front.webp",gallery:[{src:"/house-products/made-saint-high-waisted-column-trouser-black-front.webp",label:"Front",color:"Black"},{src:"/looks/set12/made-saint-high-waisted-column-trouser-forest-worn.webp",label:"Worn",color:"Forest"},{src:"/looks/set12/studio/column-trouser-cobalt.webp",label:"Front",color:"Cobalt"},{src:"/looks/set12/made-saint-high-waisted-column-trouser-cobalt-worn.webp",label:"Worn",color:"Cobalt"},{src:"/looks/set12/studio/column-trouser-lilac.webp",label:"Front",color:"Lilac"},{src:"/looks/set12/made-saint-high-waisted-column-trouser-lilac-worn.webp",label:"Worn",color:"Lilac"},{src:"/looks/set12/studio/column-trouser-mustard.webp",label:"Front",color:"Mustard"},{src:"/looks/set12/made-saint-high-waisted-column-trouser-mustard-worn.webp",label:"Worn",color:"Mustard"}],status:"enquiry",priceUsd:390},
{id:"corduroy-column-trouser",name:"Corduroy Column Trouser",category:"Trousers",colors:["Rust"],description:"Fine-wale corduroy in a straight column.",image:"/looks/set12/studio/column-trouser-rust.webp",gallery:[{src:"/looks/set12/studio/column-trouser-rust.webp",label:"Front",color:"Rust"},{src:"/looks/set12/made-saint-straight-leg-corduroy-trouser-rust-worn.webp",label:"Worn",color:"Rust"}],status:"enquiry",priceUsd:390,details:["Fine-wale stretch corduroy, proposed","Final cloth, fit and availability confirmed by Client Services before payment"]},
{id:"knit-column-trouser",name:"Knit Column Trouser",category:"Trousers",colors:["Warm Taupe"],description:"A creased leisure column in a fine-gauge knit.",image:"/looks/set12/studio/knit-trouser-taupe.webp",gallery:[{src:"/looks/set12/studio/knit-trouser-taupe.webp",label:"Front",color:"Warm Taupe"},{src:"/looks/set12/made-saint-knitted-trouser-centre-crease-warm-taupe-worn.webp",label:"Worn",color:"Warm Taupe"}],status:"enquiry",priceUsd:390,details:["Fine-gauge double knit, merino and cotton, proposed","Elastic waist","Final cloth, fit and availability confirmed by Client Services before payment"]},
{id:"leisure-column-trouser",name:"Leisure Column Trouser",category:"Trousers",colors:["Bone"],description:"A straight leisure cut with a soft structure.",image:"/looks/set12/studio/leisure-trouser-bone.webp",gallery:[{src:"/looks/set12/studio/leisure-trouser-bone.webp",label:"Front",color:"Bone"},{src:"/looks/set12/made-saint-straight-leg-fleece-trouser-bone-worn.webp",label:"Worn",color:"Bone"}],status:"enquiry",priceUsd:320,details:["Heavyweight brushed fleece, proposed","Elastic waist","Final cloth, fit and availability confirmed by Client Services before payment"]},
{id:"straight-leg-trouser",name:"Straight-Leg Trouser",category:"Trousers",colors:["Tobacco"],description:"A clean straight leg, finished just above the shoe.",image:"/looks/city-in-stride.webp",gallery:[{src:"/looks/city-in-stride.webp",label:"Worn",color:"Tobacco"}],status:"enquiry",priceUsd:390,details:["Final cloth, fit and availability confirmed by Client Services before payment"]},
{id:"relaxed-trouser",name:"Relaxed Trouser",category:"Trousers",colors:["Dusty Rose","Mauve"],description:"An easy silhouette for everyday dressing.",image:"/house-products/made-saint-wide-leg-trouser-elasticated-waist-dusty-rose-front.webp",gallery:[{src:"/house-products/made-saint-wide-leg-trouser-elasticated-waist-dusty-rose-front.webp",label:"Front",color:"Dusty Rose"},{src:"/looks/set12/made-saint-wide-leg-trouser-elasticated-waist-mauve-worn.webp",label:"Worn",color:"Mauve"}],status:"enquiry",priceUsd:320},
{id:"saint-fold-trouser",name:"Saint Fold Track Pant",category:"Trousers",colors:["Ivory Oxblood","Ink Slate","Olive Cacao"],description:"The Saint Fold track pant carries the jacket's wave down the leg in contrasting fold panels, over a relaxed straight cut that falls to an open hem. Wear it with the jacket as a set, or alone beneath a knit.",image:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-ivory-oxblood-front.webp",gallery:[{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-ivory-oxblood-full-look-fort-greene.webp",label:"Full look in Fort Greene",color:"Ivory Oxblood",aspect:"2 / 3"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-ivory-oxblood-front.webp",label:"Front",color:"Ivory Oxblood",aspect:"2 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-ivory-oxblood-back.webp",label:"Back",color:"Ivory Oxblood",aspect:"2 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-ivory-oxblood-side.webp",label:"Side",color:"Ivory Oxblood",aspect:"2 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-ink-slate-full-look-fort-greene.webp",label:"Full look in Fort Greene",color:"Ink Slate",aspect:"2 / 3"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-ink-slate-front.webp",label:"Front",color:"Ink Slate",aspect:"2 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-ink-slate-back.webp",label:"Back",color:"Ink Slate",aspect:"2 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-ink-slate-side.webp",label:"Side",color:"Ink Slate",aspect:"2 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-olive-cacao-full-look-fort-greene.webp",label:"Full look in Fort Greene",color:"Olive Cacao",aspect:"2 / 3"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-olive-cacao-front.webp",label:"Front",color:"Olive Cacao",aspect:"2 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-olive-cacao-back.webp",label:"Back",color:"Olive Cacao",aspect:"2 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-olive-cacao-side.webp",label:"Side",color:"Olive Cacao",aspect:"2 / 5"}],status:"enquiry",priceUsd:350,pairWith:"saint-fold-jacket",fitHref:"/saint-fold/index.html#measure",details:["Elasticated waist with drawcord","Two oblique zip pockets","Wave fold panels at the knee","Saint Michael crest at the left thigh; faded wordmark at the rear right hip","Straight, open hem","Nylon taffeta, cotton mesh pocket bags"],colorNotes:{"Ivory Oxblood":"Ivory Cream · Oxblood · Washed Sky · Faded Mint · Camel Tan · Muted Mustard","Ink Slate":"Ink Navy · Carbon · Blue Slate · Ash · Chalk · Graphite","Olive Cacao":"Espresso · Dark Olive · Lichen · Clay · Butter · Tobacco"}},
{id:"saint-fold-jacket",name:"Saint Fold Jacket",category:"Leisure & Tailoring",colors:["Ivory Oxblood","Ink Slate","Olive Cacao"],description:"Cut from lightweight nylon taffeta, the Saint Fold jacket carries vintage sportswear into the house's tailored line. A high funnel collar frames the face; the signature wave sweeps across body and sleeves in contrasting fold panels, with the Saint Michael crest at the left chest and a faded wordmark across the back.",image:"/house-products/saint-fold/made-saint-fold-nylon-track-jacket-ivory-oxblood-front.webp",gallery:[{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-ivory-oxblood-full-look-fort-greene.webp",label:"Full look in Fort Greene",color:"Ivory Oxblood",aspect:"2 / 3"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-jacket-ivory-oxblood-front.webp",label:"Front",color:"Ivory Oxblood",aspect:"4 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-jacket-ivory-oxblood-collar-crest-wave-detail.webp",label:"Collar, crest and wave detail",color:"Ivory Oxblood",aspect:"561 / 701"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-jacket-ivory-oxblood-back.webp",label:"Back",color:"Ivory Oxblood",aspect:"4 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-jacket-ivory-oxblood-side.webp",label:"Side",color:"Ivory Oxblood",aspect:"4 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-ink-slate-full-look-fort-greene.webp",label:"Full look in Fort Greene",color:"Ink Slate",aspect:"2 / 3"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-jacket-ink-slate-front.webp",label:"Front",color:"Ink Slate",aspect:"4 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-jacket-ink-slate-collar-crest-wave-detail.webp",label:"Collar, crest and wave detail",color:"Ink Slate",aspect:"561 / 701"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-jacket-ink-slate-back.webp",label:"Back",color:"Ink Slate",aspect:"4 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-jacket-ink-slate-side.webp",label:"Side",color:"Ink Slate",aspect:"4 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-pant-olive-cacao-full-look-fort-greene.webp",label:"Full look in Fort Greene",color:"Olive Cacao",aspect:"2 / 3"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-jacket-olive-cacao-front.webp",label:"Front",color:"Olive Cacao",aspect:"4 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-jacket-olive-cacao-collar-crest-wave-detail.webp",label:"Collar, crest and wave detail",color:"Olive Cacao",aspect:"561 / 701"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-jacket-olive-cacao-back.webp",label:"Back",color:"Olive Cacao",aspect:"4 / 5"},{src:"/house-products/saint-fold/made-saint-fold-nylon-track-jacket-olive-cacao-side.webp",label:"Side",color:"Olive Cacao",aspect:"4 / 5"}],status:"enquiry",priceUsd:790,pairWith:"saint-fold-trouser",fitHref:"/saint-fold/index.html#measure",details:["High funnel stand collar","Long sleeves with elasticated cuffs","Adjustable drawcord hem with stoppers","Oblique zip pockets","Two-way metal zip front","Saint Michael crest at the left chest; faded wordmark across the back","Nylon taffeta shell, cotton mesh lining","A refined, tailored sport fit"],colorNotes:{"Ivory Oxblood":"Ivory Cream · Oxblood · Washed Sky · Faded Mint · Camel Tan · Muted Mustard","Ink Slate":"Ink Navy · Carbon · Blue Slate · Ash · Chalk · Graphite","Olive Cacao":"Espresso · Dark Olive · Lichen · Clay · Butter · Tobacco"}},
{"id": "forerunner-jacket", "name": "Saint John the Forerunner Jacket", "category": "Leisure & Tailoring", "colors": ["Camel"], "description": "Brushed from a cashmere and wool blend in warm camel, the Forerunner is an easy zip blouson with a point collar and a concealed placket. The back carries Saint John the Forerunner, after a Renaissance portrait, beneath his name in ivory script; the front keeps only the house signature at the chest.", "image": "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-back.webp", "gallery": [{"src": "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-back.webp", "label": "The back: Saint John the Forerunner", "color": "Camel", "aspect": "2 / 3"}, {"src": "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-at-chest.webp", "label": "MADE SAiNT at the chest", "color": "Camel", "aspect": "3 / 4"}, {"src": "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-front-worn.webp", "label": "Front, worn", "color": "Camel", "aspect": "4 / 5"}, {"src": "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-back-at-home.webp", "label": "Back, at home", "color": "Camel", "aspect": "4 / 5"}, {"src": "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-city.webp", "label": "In the city", "color": "Camel", "aspect": "4 / 5"}], "status": "enquiry", "priceUsd": 1450, "pairWith": "forerunner-trouser", "details": ["Point collar", "Concealed zip placket", "Welt pockets at the hip", "Saint John the Forerunner artwork across the back, named in ivory script", "MADE SAiNT script embroidered at the left chest", "Cashmere and wool blend; the exact blend is confirmed in your proposal", "A relaxed, slightly cropped blouson fit"]},
{"id": "forerunner-trouser", "name": "Saint John the Forerunner Trouser", "category": "Trousers", "colors": ["Camel"], "description": "Cut from the same cashmere and wool blend, the Forerunner trouser has double front pleats, a pressed crease and a full, straight leg that falls cleanly over a sneaker. Wear it with the jacket as a set, or with tailoring.", "image": "/house-products/forerunner/made-saint-pleated-cashmere-wool-trouser-camel-black-blazer.webp", "gallery": [{"src": "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-front-worn.webp", "label": "Worn as a set", "color": "Camel", "aspect": "4 / 5"}, {"src": "/house-products/forerunner/made-saint-pleated-cashmere-wool-trouser-camel-black-blazer.webp", "label": "With a black blazer", "color": "Camel", "aspect": "4 / 5"}, {"src": "/house-products/forerunner/made-saint-john-forerunner-cashmere-wool-jacket-camel-back.webp", "label": "From behind", "color": "Camel", "aspect": "2 / 3"}, {"src": "/house-products/forerunner/made-saint-pleated-cashmere-wool-trouser-camel-coast.webp", "label": "On the coast", "color": "Camel", "aspect": "3 / 4"}], "status": "enquiry", "priceUsd": 1095, "pairWith": "forerunner-jacket", "details": ["Double front pleats", "Pressed centre crease", "Slant side pockets; two jetted back pockets", "Full, straight leg", "Cashmere and wool blend; the exact blend is confirmed in your proposal"]},
{id:"made-saint-jeans",name:"MADE SAiNT Jeans",category:"Denim",colors:["Oxblood","Olive","Rinse Indigo","Light Blue","Plum","Washed Black"],description:"A five-pocket jean with a straight leg, in six washes. Contrast stitching, a house button and a woven label at the back.",image:JEANS_VIEWS["Oxblood"].src,gallery:[{src:JEANS_VIEWS["Rinse Indigo"].src,label:"Front",color:"Rinse Indigo",aspect:"3 / 4"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-rinse-indigo-back.webp",label:"Back",color:"Rinse Indigo",aspect:"3 / 4"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-rinse-indigo-side-profile.webp",label:"Side profile",color:"Rinse Indigo",aspect:"3 / 4"},{src:JEANS_VIEWS["Light Blue"].src,label:"Front",color:"Light Blue",aspect:"3 / 4"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-light-blue-back.webp",label:"Back",color:"Light Blue",aspect:"3 / 4"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-light-blue-side-profile.webp",label:"Side profile",color:"Light Blue",aspect:"3 / 4"},{src:JEANS_VIEWS["Plum"].src,label:"Front",color:"Plum",aspect:"3 / 4"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-plum-back.webp",label:"Back",color:"Plum",aspect:"3 / 4"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-plum-folded-waistband-detail.webp",label:"Folded waistband detail",color:"Plum",aspect:"3 / 4"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-rinse-indigo-worn.webp",label:"Worn",color:"Rinse Indigo",aspect:"512 / 1170"},{src:"/runners/1213/made-saint-straight-leg-selvedge-jeans-rinse-indigo-worn-1101-taupe.webp",label:"Worn with the 1101 in Taupe",color:"Rinse Indigo",aspect:"1128 / 1394"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-light-blue-worn.webp",label:"Worn",color:"Light Blue",aspect:"512 / 1170"},{src:JEANS_VIEWS["Olive"].src,label:"Front",color:"Olive",aspect:"3 / 4"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-olive-flat-full-length.webp",label:"Flat, full length",color:"Olive",aspect:"1 / 1"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-olive-back-pocket-label.webp",label:"Back pocket and label",color:"Olive",aspect:"1 / 1"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-olive-waistband-button.webp",label:"Waistband and button",color:"Olive",aspect:"1 / 1"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-olive-twill.webp",label:"Twill",color:"Olive",aspect:"1 / 1"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-olive-worn.webp",label:"Worn",color:"Olive",aspect:"512 / 1245"},{src:JEANS_VIEWS["Oxblood"].src,label:"Front",color:"Oxblood",aspect:"3 / 4"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-oxblood-flat-full-length.webp",label:"Flat, full length",color:"Oxblood",aspect:"1 / 1"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-oxblood-back-pocket-label.webp",label:"Back pocket and label",color:"Oxblood",aspect:"1 / 1"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-oxblood-waistband-button.webp",label:"Waistband and button",color:"Oxblood",aspect:"1 / 1"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-oxblood-twill.webp",label:"Twill",color:"Oxblood",aspect:"1 / 1"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-oxblood-worn.webp",label:"Worn",color:"Oxblood",aspect:"512 / 1245"},{src:JEANS_VIEWS["Washed Black"].src,label:"Front",color:"Washed Black",aspect:"3 / 4"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-washed-black-back.webp",label:"Back",color:"Washed Black",aspect:"3 / 4"},{src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-washed-black-worn.webp",label:"Worn",color:"Washed Black",aspect:"543 / 1270"}],looks:[{color:"Oxblood",src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-oxblood-worn.webp",alt:"MADE SAiNT Jeans in Oxblood, worn with an oxblood angel-print jersey over an ivory shirt",styling:"With an oxblood angel-print jersey over an ivory shirt."},{color:"Olive",src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-olive-worn.webp",alt:"MADE SAiNT Jeans in Olive, worn with a sage angel-print jersey over a pink shirt and burgundy tie",styling:"With a sage angel-print jersey over a pink shirt and burgundy tie."},{color:"Rinse Indigo",src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-rinse-indigo-worn.webp",alt:"MADE SAiNT Jeans in Rinse Indigo, worn with a camel angel-print jersey over a light blue shirt and brown tie",styling:"With a camel angel-print jersey over a light blue shirt and brown tie."},{color:"Light Blue",src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-light-blue-worn.webp",alt:"MADE SAiNT Jeans in Light Blue, worn with a blue angel-print jersey over a white shirt and navy tie",styling:"With a blue angel-print jersey over a white shirt and navy tie."},{color:"Washed Black",src:"/house-products/jeans/made-saint-straight-leg-selvedge-jeans-washed-black-worn.webp",alt:"MADE SAiNT Jeans in Washed Black, worn with a black and red angel-print jersey over a pink shirt",styling:"With a black and red angel-print jersey over a pink shirt."}],status:"development",priceUsd:320},
{id:"cable-turtleneck",name:"Cable Turtleneck",category:"Knitwear",colors:["Black","Muted Mauve"],description:"All-over cable and diamond texture, with a ribbed roll collar, cuffs and hem.",image:"/house-products/archive-knitwear/made-saint-cable-knit-roll-neck-sweater-black-front.webp",
  gallery: [
    { src: "/house-products/archive-knitwear/made-saint-cable-knit-roll-neck-sweater-black-front.webp", label: "Front", color: "Black", aspect: "4 / 5" },
    { src: "/house-products/archive-knitwear/made-saint-cable-knit-roll-neck-sweater-muted-mauve-front.webp", label: "Front", color: "Muted Mauve", aspect: "4 / 5" },
    { src: "/wardrobe/made-saint-cable-knit-roll-neck-sweater-black-diamond.webp", label: "Cable and diamond knit", color: "Black", aspect: "4 / 3" },
    { src: "/house-products/source-views/made-saint-cable-knit-roll-neck-sweater-muted-mauve-front-back-detail.webp", label: "Front, back and knit detail", color: "Muted Mauve", aspect: "3 / 2" }
  ],
  details:["All-over cable and diamond knit design","Ribbed collar, cuffs and hem","Studio design visualization; final yarn, fit, swatch and availability confirmed by Client Services before payment"],
  status:"enquiry",priceUsd:298},
{id:"smooth-turtleneck",name:"Smooth Turtleneck",category:"Knitwear",colors:["Light Grey","Petrol Teal"],description:"A smooth layering knit with a Saint red collar signature and ribbed trims, in Light Grey or Petrol Teal.",image:"/house-products/archive-knitwear/made-saint-roll-neck-sweater-embroidered-collar-light-grey-front.webp",
  gallery: [
    { src: "/house-products/archive-knitwear/made-saint-roll-neck-sweater-embroidered-collar-light-grey-front.webp", label: "Front", color: "Light Grey", aspect: "4 / 5" },
    { src: "/house-products/archive-knitwear/made-saint-roll-neck-sweater-embroidered-collar-petrol-teal-front.webp", label: "Front", color: "Petrol Teal", aspect: "4 / 5" },
    { src: "/wardrobe/made-saint-roll-neck-sweater-embroidered-collar-petrol-teal-front-back.webp", label: "Front, back and collar", color: "Petrol Teal", aspect: "3 / 2" },
    { src: "/wardrobe/made-saint-roll-neck-sweater-embroidered-collar-light-grey-front-back.webp", label: "Front, back and collar", color: "Light Grey", aspect: "4 / 3" }
  ],
  details:["Smooth knit body with ribbed roll collar, cuffs and hem","Saint red collar signature","Studio design visualization; final yarn, fit, swatch and availability confirmed by Client Services before payment"],
  status:"enquiry",priceUsd:248},
{id:"open-weave-polo",name:"Open Weave Polo",category:"Knitwear",colors:["Navy"],description:"Open-weave cashmere and mohair, striped in red, teal and ash on navy.",image:"/house-products/open-weave-polo/made-saint-striped-open-weave-knitted-polo-navy-three-quarter.webp",gallery:[{src:"/house-products/open-weave-polo/made-saint-striped-open-weave-knitted-polo-navy-three-quarter.webp",label:"Three-quarter",color:"Navy"},{src:"/house-products/open-weave-polo/made-saint-striped-open-weave-knitted-polo-navy-back.webp",label:"Back",color:"Navy"},{src:"/house-products/open-weave-polo/made-saint-striped-open-weave-knitted-polo-navy-collar-label-placket.webp",label:"Collar, label and placket",color:"Navy",aspect:"1 / 1"},{src:"/house-products/open-weave-polo/made-saint-striped-open-weave-knitted-polo-navy-rib-cuff-hem.webp",label:"Rib cuff and hem",color:"Navy",aspect:"1 / 1"},{src:"/home/made-saint-striped-open-weave-knitted-polo-navy-worn.webp",label:"Worn",color:"Navy",aspect:"1480 / 2108"},{src:"/home/made-saint-striped-open-weave-knitted-polo-navy-worn-2.webp",label:"Worn",color:"Navy",aspect:"1484 / 2108"},{src:"/house-products/open-weave-polo/made-saint-striped-open-weave-knitted-polo-navy-knit-colour.webp",label:"Knit and colour",color:"Navy",aspect:"1199 / 1312"}],status:"enquiry",details:["70% cashmere, 30% mohair","Fully fashioned open-weave knit","Relaxed, boxy fit with a dropped shoulder","Three-button placket and a ribbed knit collar","Rib cuff and hem"],priceUsd:650,colorNotes:{"Navy":"Navy · Red · Teal · Ash"}},
{id:"textured-blouson",name:"Textured Blouson",category:"Leisure & Tailoring",colors:["Dusty Rose","Black"],description:"Relaxed volume and a point collar.",image:"/house-products/made-saint-textured-zip-blouson-ribbed-collar-dusty-rose-front.webp",
  gallery: [
    {src:"/house-products/made-saint-textured-zip-blouson-ribbed-collar-dusty-rose-front.webp",label:"Front",color:"Dusty Rose"},
    {src:"/wardrobe/made-saint-textured-zip-blouson-ribbed-collar-dusty-rose-front-back-details.webp",label:"Front, back and details",color:"Dusty Rose",aspect:"4 / 3"},
    { src: "/house-products/source-views/made-saint-textured-zip-blouson-ribbed-collar-black-front-back-details.webp", label: "Front, back and zip details", color: "Black", aspect: "2 / 3" }
  ],
  status:"development",priceUsd:850},
{id:"saint-art-suit",name:"Saint Editions",category:"Leisure & Tailoring",colors:["Dusty Blue","Olive","Camel"],description:"Artwork-led coordinated leisure tailoring.",image:"/house-products/source-views/made-saint-editions-jacket-trouser-artwork-dusty-blue-mary-magdalene-front-back.webp",
  gallery: [
    { src: "/house-products/source-views/made-saint-editions-jacket-trouser-artwork-dusty-blue-mary-magdalene-front-back.webp", label: "Saint Mary Magdalene, front and back", color: "Dusty Blue", aspect: "2 / 3" },
    { src: "/house-products/source-views/made-saint-editions-jacket-trouser-artwork-olive-michael-front-back.webp", label: "Saint Michael, front and back", color: "Olive", aspect: "2 / 3" },
    { src: "/house-products/source-views/made-saint-editions-jacket-trouser-artwork-camel-john-forerunner-front-back.webp", label: "Saint John the Forerunner, front and back", color: "Camel", aspect: "2 / 3" }
  ],
  status:"development",priceUsd:1250},
{
  id: "oversized-jacket",
  name: "Oversized Jacket",
  category: "Outerwear",
  colors: ["Muted Mauve", "Black"],
  description: "An oversized virgin wool jacket with a relaxed fit, dropped shoulders and a pointed collar.",
  image: "/house-products/oversized-jacket/made-saint-oversized-virgin-wool-jacket-muted-mauve-front.webp",
  gallery: [
    { src: "/house-products/oversized-jacket/made-saint-oversized-virgin-wool-jacket-muted-mauve-front.webp", label: "Front", color: "Muted Mauve" },
    { src: "/house-products/oversized-jacket/made-saint-oversized-virgin-wool-jacket-muted-mauve-back.webp", label: "Back", color: "Muted Mauve" },
    { src: "/house-products/oversized-jacket/made-saint-oversized-virgin-wool-jacket-muted-mauve-worn.webp", label: "Worn", color: "Muted Mauve", aspect: "2 / 3" },
    { src: "/house-products/oversized-jacket/made-saint-oversized-virgin-wool-jacket-black-front.webp", label: "Front", color: "Black" },
    { src: "/house-products/oversized-jacket/made-saint-oversized-virgin-wool-jacket-black-back.webp", label: "Back", color: "Black" },
    { src: "/house-products/oversized-jacket/made-saint-oversized-virgin-wool-jacket-black-worn-butter-suede-crossbody.webp", label: "Worn", color: "Black", aspect: "2 / 3" },
    { src: "/house-products/source-views/made-saint-oversized-virgin-wool-jacket-black-collar-pocket-button-details.webp", label: "Collar, pocket and button details", color: "Black", aspect: "1145 / 1374" },
  ],
  details: [
    "Oversized, relaxed fit",
    "Virgin wool",
    "Pointed collar",
    "Long sleeves",
    "Side pockets",
    "Interior welt pocket",
    "Ribbed waistband and cuffs",
    "Embroidered chest logo",
    "Monochrome buttons",
    "Fully lined",
  ],
  status: "development",
  priceUsd: 890,
},
{
  id:"tailors-tape", name:"Object — Tailor’s Tape", category:"Accessories", status:"enquiry", priceUsd:50,
  colors:["Oxblood"],
  description:"A retractable tailor’s tape in a round oxblood case with stitched edges. Press the silver-tone center button to rewind the white tape, printed with black measurement markings.",
  image:"/house-products/made-saint-retractable-tailors-tape-measure-oxblood-case-pull-tab.webp",
  gallery:[{src:"/house-products/made-saint-retractable-tailors-tape-measure-oxblood-case-pull-tab.webp", label:"Oxblood case and pull tab", color:"Oxblood", aspect:"1 / 1"}],
  details:["Round oxblood case with perimeter stitching","Silver-tone push-button retraction","White flexible tape with black measurement markings","Silver-tone end tip"],
},
{
  id:"brooklyn-heritage-cap", name:"Brooklyn Heritage Cap", category:"Accessories",
  colors:["Midnight Navy","Black","Saint Red","Petrol Teal"], status:"enquiry", priceUsd:195,
  description:"Fine-wale corduroy with a miniature bridge crest and Brooklyn script in champagne thread.",
  image:"/brooklyn/red-front-v2.webp",
  gallery: ([["Midnight Navy","navy"],["Black","black"],["Saint Red","red"],["Petrol Teal","teal"]] as const).flatMap(([color,slug])=>[
    {src:`/brooklyn/${slug}-front-v2.webp`,label:"Front",color},
    {src:`/brooklyn/${slug}-rear-v2.webp`,label:"Rear",color},
  ]),
},
{
  id:"mantle-cap", name:"Mantle Cap", category:"Accessories", status:"development",priceUsd:195,
  description:"An adjustable, reversible scarf cap with a sheer overlay and a gathered back.",
  image:"/house-products/made-saint-mantle-scarf-cap-sheer-drape-teal-chocolate-worn.webp",
  film:"/house-products/mantle-cap-film.mp4",
  colors:["Teal / Chocolate", "Sand", "Oxblood", "Chocolate", "Olive Botanical", "Chocolate / Butter", "Dusty Rose Floral"],
  gallery:[
    {"src": "/house-products/made-saint-mantle-scarf-cap-sheer-drape-sand-model-rear-view.webp", "label": "On model, rear view", "color": "Sand"},
    {"src": "/house-products/made-saint-mantle-scarf-cap-sheer-drape-oxblood-front.webp", "label": "Front", "color": "Oxblood"},
    {"src": "/house-products/made-saint-mantle-scarf-cap-sheer-drape-chocolate-front.webp", "label": "Front", "color": "Chocolate"},
    {"src": "/house-products/made-saint-mantle-scarf-cap-sheer-drape-olive-botanical-front.webp", "label": "Front", "color": "Olive Botanical"},
    {"src": "/house-products/made-saint-mantle-scarf-cap-sheer-drape-chocolate-butter-front.webp", "label": "Front", "color": "Chocolate / Butter"},
    {"src": "/house-products/made-saint-mantle-scarf-cap-sheer-drape-dusty-rose-floral-front.webp", "label": "Front", "color": "Dusty Rose Floral"},
    {src: "/house-products/made-saint-mantle-scarf-cap-sheer-drape-teal-chocolate-worn.webp", label: "Worn", color: "Teal / Chocolate"},
    {src: "/house-products/made-saint-mantle-scarf-cap-sheer-drape-teal-chocolate-three-quarter.webp", label: "Three-quarter", color: "Teal / Chocolate"},
    {src: "/house-products/made-saint-mantle-scarf-cap-sheer-drape-teal-chocolate-side.webp", label: "Side", color: "Teal / Chocolate"},
    {src: "/house-products/made-saint-mantle-scarf-cap-sheer-drape-teal-chocolate-rear.webp", label: "Rear", color: "Teal / Chocolate", detail: {src: "/house-products/made-saint-mantle-scarf-cap-sheer-drape-teal-chocolate-rear-adjustment-detail.webp", x: 50, y: 51}},
    {src: "/house-products/made-saint-mantle-scarf-cap-sheer-drape-teal-chocolate-inside.webp", label: "Inside", color: "Teal / Chocolate"},
    {src: "/house-products/made-saint-mantle-scarf-cap-sheer-drape-teal-chocolate-rear-adjustment-detail.webp", label: "Rear adjustment detail", color: "Teal / Chocolate", aspect: "365 / 265"},
  ],
},
];
/** Every piece, with its customer copy applied. */
export const HOUSE_PRODUCTS: readonly HouseProduct[] = PIECES.map((piece) => {
  const words = PRODUCT_COPY[piece.id];
  return words ? { ...piece, description: words.description, seoTitle: words.title, info: words.info, details: words.info.map(([label, value]) => `${label}: ${value}`) } : piece;
});
export const HOUSE_CATEGORIES=["Footwear","Trousers","Denim","Essentials","Knitwear","Leisure & Tailoring","Outerwear","Accessories"] as const;
export const COLLECTION_SECTIONS = ["Denim", "Printed Jerseys", ...HOUSE_CATEGORIES.filter((category) => category !== "Denim")]
  .map((label) => ({ id: label.toLowerCase().replace(/[^a-z]+/g, "-"), label }));
export const MADE_TO_ORDER="Your piece is made after you order it. We agree the cloth, size, total price and delivery with you before you pay.";
export const houseProductById=(id:string)=>HOUSE_PRODUCTS.find(p=>p.id===id);
export const variantTitle = (p:HouseProduct,color:string) => p.variants?.[color]?.title ?? p.name;
export const variantColorLabel = (p:HouseProduct,color:string) => p.variants?.[color]?.colorLabel ?? color;
export const variantChoiceLabel = (p:HouseProduct,color:string) => p.variants?.[color] ? p.variants[color].name + " · " + variantColorLabel(p,color) : color;
export const catalogueHref=(id:string)=>houseProductById(id)?.href??"/collection/"+encodeURIComponent(id);
/** Every frame for a product: its gallery (or main image), then a garment cut-out for each colour the gallery does not picture. */
export const productImages=(p:HouseProduct):NonNullable<HouseProduct["gallery"]>=>{
  const base:NonNullable<HouseProduct["gallery"]>=p.gallery?.length?p.gallery:p.image?[{src:p.image,label:"Front"}]:[];
  const extra=p.colors.flatMap(c=>{
    if(base.some(f=>f.color===c))return [];
    const v=garmentView(p.id,c);
    return v?[{src:v.src,label:v.rendered?"Colour rendered digitally":"Product view",color:c}]:[];
  });
  return [...base,...extra];
};
/** Frames for one colour: that colour's own frames first, then frames that picture no particular colour. */
export const framesForColor=(p:HouseProduct,color:string)=>{
  const all=productImages(p);
  const own=all.filter(f=>f.color===color);
  const neutral=all.filter(f=>!f.color);
  return own.length?[...own,...neutral]:neutral.length?neutral:all;
};
export const enquiryHref=(p:HouseProduct,color="",size="")=>"/wardrobe?"+new URLSearchParams({house:p.id,...(p.colors.includes(color)?{color}:{}),...(size.trim()?{size:size.trim().slice(0,80)}:{})}).toString()+"#introduction";

export function saintFoldFitHref(id: string, color: string, size: string) {
  const tone = { "Ivory Oxblood": "ivory", "Ink Slate": "ink", "Olive Cacao": "olive" }[color] ?? "ivory";
  return `/saint-fold/index.html?${new URLSearchParams({
    piece: id === "saint-fold-set" ? "set" : id === "saint-fold-jacket" ? "jacket" : "pants",
    color: tone,
    ...(size.trim() ? { size: size.trim() } : {}),
  })}#measure`;
}

/** Illustrative swatch tones for colour studies. Not production colour standards. */
export const COLOR_SWATCH: Record<string, readonly string[]> = {
  "Santorini Navy": ["#26364f"],
  Espresso: ["#3d2b22"],
  "Butter Yellow": ["#e8d08c"],
  "Burgundy": ["#641f36"],
  "Cognac / Oxblood / Ivory": ["#b85e27", "#641f36", "#e8d9c5"],
  "Vintage Black": ["#262422"],
  Oxblood: ["#5b2124"],
  "Midnight Navy": ["#1d2537"],
  "Onyx / Ivory": ["#161616", "#eee8db"],
  "Forest / Navy": ["#263d2c", "#172d44"],
  "Cobalt / Ivory": ["#184398", "#eee6d8"],
  "Charcoal / Black": ["#44413f", "#1c1b1a"],
};

export type Silhouette = { id: string; name: string; role: string; line: string; body: string; editions: readonly string[] };

/** Footwear available to order now. Shown above the new silhouettes on the home page. */
export const AVAILABLE_FOOTWEAR: readonly Silhouette[] = [
  {
    id: "1101",
    name: "1101 Runner",
    role: "Available to order",
    line: "Sculptural runner",
    body: "Leather and open mesh with ivory wave panels on a sculpted sole. Made to order in Taupe, Brown Mesh, Teal, Navy, Blush and Onyx.",
    editions: ["1101-runner"],
  },
];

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

export const categoryAnchor = (category: string) => category.toLowerCase().replace(/[^a-z]+/g, "-");


