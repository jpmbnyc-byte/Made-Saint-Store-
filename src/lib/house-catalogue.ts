export type HouseProduct = {id:string; name:string; category:string; colors:readonly string[]; description:string; image?:string; film?:string; gallery?:readonly {src:string; label:string; color?:string; /** CSS aspect ratio, e.g. "3 / 4"; defaults to 4 / 5. */ aspect?:string}[]; /** Editorial frames, one per colour, shown as "Worn" on the product page. */ looks?:readonly {color:string; src:string; alt:string; styling:string}[]; status:"enquiry"|"development"; /** Orderable pieces that live on their own pages (e.g. the 1101 runner). */ href?:string; priceUsd?:number; /** The matching piece that completes the set. */ pairWith?:string; /** Product-specific fit guide. */ fitHref?:string; /** Design specification from the founder's product deck (in development; may change). */ details?:readonly string[]; /** Named tones within each colourway. */ colorNotes?:Readonly<Record<string,string>>};
export const HOUSE_PRODUCTS: readonly HouseProduct[] = [
{id:"saint-fold-sneaker",name:"Saint Fold Sneaker",category:"Footwear",colors:["Santorini Navy","Espresso"],description:"A low-profile silhouette with layered wave detailing.",image:"/house-products/saint-fold-santorini-navy-pair-above.webp",gallery:[{"src":"/house-products/saint-fold-santorini-navy-pair-above.webp","label":"Pair from above","color":"Santorini Navy"},{"src":"/house-products/saint-fold-santorini-navy-side.webp","label":"Side profile","color":"Santorini Navy"},{"src":"/house-products/saint-fold-santorini-navy-three-quarter.webp","label":"Three-quarter from above","color":"Santorini Navy"},{"src":"/house-products/saint-fold-santorini-navy-front.webp","label":"Front","color":"Santorini Navy"},{"src":"/house-products/saint-fold-santorini-navy-toe-detail.webp","label":"Toe and wave detail","color":"Santorini Navy"},{"src":"/house-products/saint-fold-santorini-navy-heel.webp","label":"Heel","color":"Santorini Navy"},{"src":"/house-products/saint-fold-sneaker-espresso.webp","label":"Annotated profile","color":"Espresso"}],status:"development"},
{id:"0101-genesis-leather",name:"0101 Genesis — Leather Edition",category:"Footwear",colors:["Butter Yellow","Vintage Black","Oxblood","Midnight Navy"],description:"Gathered collar and sculptural sole.",image:"/house-products/0101-genesis-leather-butter-yellow.webp",gallery:[{"src":"/house-products/0101-genesis-leather-butter-yellow.webp","label":"Profile","color":"Butter Yellow"},{"src":"/house-products/0101-genesis-leather-vintage-black.webp","label":"Profile","color":"Vintage Black"},{"src":"/house-products/0101-genesis-leather-oxblood.webp","label":"Profile","color":"Oxblood"},{"src":"/house-products/0101-genesis-leather-midnight-navy.webp","label":"Profile","color":"Midnight Navy"}],status:"development"},
{id:"0101-genesis-textile",name:"0101 Genesis — Textile Edition",category:"Footwear",colors:["Onyx / Ivory"],description:"A textile interpretation of the sculptural Genesis silhouette.",image:"/house-products/genesis-textile-onyx.png",status:"development"},
{id:"1101-runner",name:"1101 Runner",category:"Footwear",colors:["Brown Mesh","Teal","Navy","Blush","Onyx"],description:"A sculptural runner with wave panels. Available to order, made to order.",image:"/runners/1213/1101-navy-pair.webp",status:"enquiry",href:"/shop#1101",priceUsd:550},
{id:"carrot-trouser",name:"Carrot Trouser",category:"Trousers",colors:["Black","Muted Mauve"],description:"Room through the thigh with a controlled taper.",image:"/wardrobe/look-crushed-nylon.webp",status:"development"},
{id:"column-trouser",name:"Column Trouser",category:"Trousers",colors:["Black","Forest"],description:"A long, composed leg line.",image:"/looks/set12/ivory-forest.webp",status:"enquiry"},
{id:"relaxed-trouser",name:"Relaxed Trouser",category:"Trousers",colors:["Dusty Rose","Mauve"],description:"An easy silhouette for everyday dressing.",image:"/looks/set12/polo-mauve.webp",status:"enquiry"},
{id:"saint-fold-trouser",name:"Saint Fold Track Pant",category:"Trousers",colors:["Ivory Oxblood","Ink Slate","Olive Cacao"],description:"Vintage sport, with a signature wave. A nylon taffeta track pant with wave fold panels and a straight, open hem. Pairs with the jacket as a set.",image:"/house-products/saint-fold/ivory-pants-front.webp",gallery:[{src:"/house-products/saint-fold/ivory-pants-front.webp",label:"Front",color:"Ivory Oxblood",aspect:"2 / 5"},{src:"/house-products/saint-fold/ivory-pants-back.webp",label:"Back",color:"Ivory Oxblood",aspect:"2 / 5"},{src:"/house-products/saint-fold/ivory-pants-side.webp",label:"Side",color:"Ivory Oxblood",aspect:"2 / 5"},{src:"/house-products/saint-fold/ivory-wave.webp",label:"Signature wave",color:"Ivory Oxblood",aspect:"16 / 9"},{src:"/house-products/saint-fold/ink-pants-front.webp",label:"Front",color:"Ink Slate",aspect:"2 / 5"},{src:"/house-products/saint-fold/ink-pants-back.webp",label:"Back",color:"Ink Slate",aspect:"2 / 5"},{src:"/house-products/saint-fold/ink-pants-side.webp",label:"Side",color:"Ink Slate",aspect:"2 / 5"},{src:"/house-products/saint-fold/ink-wave.webp",label:"Signature wave",color:"Ink Slate",aspect:"16 / 9"},{src:"/house-products/saint-fold/olive-pants-front.webp",label:"Front",color:"Olive Cacao",aspect:"2 / 5"},{src:"/house-products/saint-fold/olive-pants-back.webp",label:"Back",color:"Olive Cacao",aspect:"2 / 5"},{src:"/house-products/saint-fold/olive-pants-side.webp",label:"Side",color:"Olive Cacao",aspect:"2 / 5"},{src:"/house-products/saint-fold/olive-wave.webp",label:"Signature wave",color:"Olive Cacao",aspect:"16 / 9"}],status:"enquiry",pairWith:"saint-fold-jacket",fitHref:"/saint-fold/index.html#fit-map",details:["Nylon taffeta with cotton mesh pocket bags","Elastic waist with drawcord","Two oblique zip pockets","Wave fold panels","Saint Michael crest on the wearer's left thigh","Faded wordmark at the rear right hip","Straight, open hem"],colorNotes:{"Ivory Oxblood":"Ivory Cream · Oxblood · Washed Sky · Faded Mint · Camel Tan · Muted Mustard","Ink Slate":"Ink Navy · Carbon · Blue Slate · Ash · Chalk · Graphite","Olive Cacao":"Espresso · Dark Olive · Lichen · Clay · Butter · Tobacco"}},
{id:"saint-fold-jacket",name:"Saint Fold Jacket",category:"Leisure & Tailoring",colors:["Ivory Oxblood","Ink Slate","Olive Cacao"],description:"Vintage sport, with a signature wave. A multi-colour nylon taffeta jacket with the high Saint Fold collar and the Saint Michael crest. Pairs with the track pant as a set.",image:"/house-products/saint-fold/ivory-jacket-front.webp",gallery:[{src:"/house-products/saint-fold/ivory-jacket-front.webp",label:"Front",color:"Ivory Oxblood",aspect:"4 / 5"},{src:"/house-products/saint-fold/ivory-jacket-back.webp",label:"Back",color:"Ivory Oxblood",aspect:"4 / 5"},{src:"/house-products/saint-fold/ivory-jacket-side.webp",label:"Side",color:"Ivory Oxblood",aspect:"4 / 5"},{src:"/house-products/saint-fold/ivory-collar.webp",label:"High collar and zip",color:"Ivory Oxblood",aspect:"3 / 2"},{src:"/house-products/saint-fold/ivory-wave.webp",label:"Signature wave",color:"Ivory Oxblood",aspect:"16 / 9"},{src:"/house-products/saint-fold/ivory-crest.webp",label:"Crest",color:"Ivory Oxblood",aspect:"16 / 10"},{src:"/house-products/saint-fold/ink-jacket-front.webp",label:"Front",color:"Ink Slate",aspect:"4 / 5"},{src:"/house-products/saint-fold/ink-jacket-back.webp",label:"Back",color:"Ink Slate",aspect:"4 / 5"},{src:"/house-products/saint-fold/ink-jacket-side.webp",label:"Side",color:"Ink Slate",aspect:"4 / 5"},{src:"/house-products/saint-fold/ink-collar.webp",label:"High collar and zip",color:"Ink Slate",aspect:"3 / 2"},{src:"/house-products/saint-fold/ink-wave.webp",label:"Signature wave",color:"Ink Slate",aspect:"16 / 9"},{src:"/house-products/saint-fold/ink-crest.webp",label:"Crest",color:"Ink Slate",aspect:"16 / 10"},{src:"/house-products/saint-fold/olive-jacket-front.webp",label:"Front",color:"Olive Cacao",aspect:"4 / 5"},{src:"/house-products/saint-fold/olive-jacket-back.webp",label:"Back",color:"Olive Cacao",aspect:"4 / 5"},{src:"/house-products/saint-fold/olive-jacket-side.webp",label:"Side",color:"Olive Cacao",aspect:"4 / 5"},{src:"/house-products/saint-fold/olive-collar.webp",label:"High collar and zip",color:"Olive Cacao",aspect:"3 / 2"},{src:"/house-products/saint-fold/olive-wave.webp",label:"Signature wave",color:"Olive Cacao",aspect:"16 / 9"},{src:"/house-products/saint-fold/olive-crest.webp",label:"Crest",color:"Olive Cacao",aspect:"16 / 10"}],status:"enquiry",pairWith:"saint-fold-trouser",fitHref:"/saint-fold/index.html#fit-map",details:["Nylon taffeta shell with cotton mesh lining","High funnel Saint Fold collar and two-way metal zip","Oblique zip pockets and elastic cuffs","Adjustable hem cord and stopper","Saint Michael crest and faded back logo","Designed for a refined, tailored sport fit"],colorNotes:{"Ivory Oxblood":"Ivory Cream · Oxblood · Washed Sky · Faded Mint · Camel Tan · Muted Mustard","Ink Slate":"Ink Navy · Carbon · Blue Slate · Ash · Chalk · Graphite","Olive Cacao":"Espresso · Dark Olive · Lichen · Clay · Butter · Tobacco"}},
{id:"made-saint-jeans",name:"MADE SAiNT Jeans",category:"Denim",colors:["Oxblood","Olive","Rinse Indigo","Light Blue","Plum","Washed Black"],description:"A five-pocket jean with a straight leg, in six washes. Contrast stitching, a house button and a woven label at the back.",image:"/house-products/jeans/oxblood-front.webp",gallery:[{src:"/house-products/jeans/rinse-indigo-worn.webp",label:"Worn",color:"Rinse Indigo",aspect:"512 / 1170"},{src:"/house-products/jeans/light-blue-worn.webp",label:"Worn",color:"Light Blue",aspect:"512 / 1170"},{src:"/house-products/jeans/olive-front.webp",label:"Front",color:"Olive",aspect:"3 / 4"},{src:"/house-products/jeans/olive-flat.webp",label:"Flat, full length",color:"Olive",aspect:"1 / 1"},{src:"/house-products/jeans/olive-back-pocket.webp",label:"Back pocket and label",color:"Olive",aspect:"1 / 1"},{src:"/house-products/jeans/olive-waistband.webp",label:"Waistband and button",color:"Olive",aspect:"1 / 1"},{src:"/house-products/jeans/olive-fabric.webp",label:"Twill",color:"Olive",aspect:"1 / 1"},{src:"/house-products/jeans/olive-worn.webp",label:"Worn",color:"Olive",aspect:"512 / 1245"},{src:"/house-products/jeans/oxblood-front.webp",label:"Front",color:"Oxblood",aspect:"3 / 4"},{src:"/house-products/jeans/oxblood-flat.webp",label:"Flat, full length",color:"Oxblood",aspect:"1 / 1"},{src:"/house-products/jeans/oxblood-back-pocket.webp",label:"Back pocket and label",color:"Oxblood",aspect:"1 / 1"},{src:"/house-products/jeans/oxblood-waistband.webp",label:"Waistband and button",color:"Oxblood",aspect:"1 / 1"},{src:"/house-products/jeans/oxblood-fabric.webp",label:"Twill",color:"Oxblood",aspect:"1 / 1"},{src:"/house-products/jeans/oxblood-worn.webp",label:"Worn",color:"Oxblood",aspect:"512 / 1245"},{src:"/house-products/jeans/plum-worn.webp",label:"Worn",color:"Plum",aspect:"543 / 1270"},{src:"/house-products/jeans/washed-black-worn.webp",label:"Worn",color:"Washed Black",aspect:"543 / 1270"}],looks:[{color:"Oxblood",src:"/house-products/jeans/oxblood-worn.webp",alt:"MADE SAiNT Jeans in Oxblood, worn with an oxblood angel-print jersey over an ivory shirt",styling:"With an oxblood angel-print jersey over an ivory shirt."},{color:"Olive",src:"/house-products/jeans/olive-worn.webp",alt:"MADE SAiNT Jeans in Olive, worn with a sage angel-print jersey over a pink shirt and burgundy tie",styling:"With a sage angel-print jersey over a pink shirt and burgundy tie."},{color:"Rinse Indigo",src:"/house-products/jeans/rinse-indigo-worn.webp",alt:"MADE SAiNT Jeans in Rinse Indigo, worn with a camel angel-print jersey over a light blue shirt and brown tie",styling:"With a camel angel-print jersey over a light blue shirt and brown tie."},{color:"Light Blue",src:"/house-products/jeans/light-blue-worn.webp",alt:"MADE SAiNT Jeans in Light Blue, worn with a blue angel-print jersey over a white shirt and navy tie",styling:"With a blue angel-print jersey over a white shirt and navy tie."},{color:"Plum",src:"/house-products/jeans/plum-worn.webp",alt:"MADE SAiNT Jeans in Plum, worn with a plum angel-print jersey over a green striped shirt",styling:"With a plum angel-print jersey over a green striped shirt."},{color:"Washed Black",src:"/house-products/jeans/washed-black-worn.webp",alt:"MADE SAiNT Jeans in Washed Black, worn with a black and red angel-print jersey over a pink shirt",styling:"With a black and red angel-print jersey over a pink shirt."}],status:"development"},
{id:"cable-turtleneck",name:"Cable Turtleneck",category:"Knitwear",colors:["Black","Muted Mauve"],description:"All-over cable and diamond texture.",image:"/wardrobe/cable-knit-black.webp",status:"development"},
{id:"smooth-turtleneck",name:"Smooth Turtleneck",category:"Knitwear",colors:["Butter Yellow","Petrol Teal","Light Grey"],description:"A restrained layering piece.",image:"/wardrobe/turtleneck-grey.webp",status:"development"},
{id:"textured-blouson",name:"Textured Blouson",category:"Leisure & Tailoring",colors:["Dusty Rose","Black"],description:"Relaxed volume and a point collar.",image:"/wardrobe/blouson-dusty-rose.webp",status:"development"},
{id:"saint-art-suit",name:"Saint Editions",category:"Leisure & Tailoring",colors:["Dusty Blue","Olive","Camel"],description:"Artwork-led coordinated leisure tailoring.",image:"/wardrobe/arrival-art-suit-blue.webp",status:"development"},
{id:"gabriel-denim",name:"St Gabriel Zip Denim Jacket",category:"Outerwear",colors:["Washed Indigo"],description:"Boxy zip jacket with a saint artwork back.",image:"/wardrobe/gabriel-seven.webp",status:"development"},
{id:"oversized-jacket",name:"Oversized Jacket",category:"Outerwear",colors:["Black","Muted Mauve"],description:"Dropped shoulders and a straight hem.",image:"/wardrobe/jacket-mauve-denim.webp",status:"development"},
{
  id:"mantle-cap", name:"Mantle Cap", category:"Accessories", status:"development",
  description:"An adjustable, reversible scarf cap with a sheer overlay and a gathered back.",
  image:"/house-products/mantle-cap.webp",
  film:"/house-products/mantle-cap-film.mp4",
  colors:["Sand", "Oxblood", "Chocolate", "Olive Botanical", "Chocolate / Butter", "Dusty Rose Floral", "Teal / Chocolate"],
  gallery:[
    {"src": "/house-products/mantle-cap.webp", "label": "On model, rear view", "color": "Sand"},
    {"src": "/house-products/mantle-oxblood.webp", "label": "Product view", "color": "Oxblood"},
    {"src": "/house-products/mantle-chocolate.webp", "label": "Product view", "color": "Chocolate"},
    {"src": "/house-products/mantle-olive.webp", "label": "Product view", "color": "Olive Botanical"},
    {"src": "/house-products/mantle-chocolate-butter.webp", "label": "Product view", "color": "Chocolate / Butter"},
    {"src": "/house-products/mantle-rose.webp", "label": "Product view", "color": "Dusty Rose Floral"},
    {"src": "/house-products/mantle-teal-front.webp", "label": "Front view", "color": "Teal / Chocolate"},
    {"src": "/house-products/mantle-teal-side.webp", "label": "Side view", "color": "Teal / Chocolate"},
    {"src": "/house-products/mantle-teal-back.webp", "label": "Rear opening and clasp", "color": "Teal / Chocolate"},
    {"src": "/house-products/mantle-teal-model.webp", "label": "On model", "color": "Teal / Chocolate"},
  ],
},
];
export const HOUSE_CATEGORIES=["Footwear","Trousers","Denim","Knitwear","Leisure & Tailoring","Outerwear","Accessories"] as const;
export const MADE_TO_ORDER="Each accepted order is made for you. Size, colour, total price, estimated delivery and applicable cancellation and return terms are confirmed before payment.";
export const catalogueHref=(id:string)=>HOUSE_PRODUCTS.find(p=>p.id===id)?.href??"/collection/"+encodeURIComponent(id);
export const houseProductById=(id:string)=>HOUSE_PRODUCTS.find(p=>p.id===id);
export const productImages=(p:HouseProduct)=>p.gallery?.length?p.gallery:p.image?[{src:p.image,label:"Design reference"}]:[];
export const enquiryHref=(p:HouseProduct,color="",size="")=>"/wardrobe?"+new URLSearchParams({house:p.id,...(p.colors.includes(color)?{color}:{}),...(size.trim()?{size:size.trim().slice(0,80)}:{})}).toString()+"#introduction";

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

/** Footwear available to order now. Shown above the new silhouettes on the home page. */
export const AVAILABLE_FOOTWEAR: readonly Silhouette[] = [
  {
    id: "1101",
    name: "1101 Runner",
    role: "Available to order",
    line: "Sculptural runner",
    body: "Leather and open mesh with ivory wave panels on a sculpted sole. Made to order in Brown Mesh, Teal, Navy, Blush and Onyx.",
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
