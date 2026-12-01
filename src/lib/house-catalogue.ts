export type HouseProduct = {id:string; name:string; category:string; colors:readonly string[]; description:string; image?:string; gallery?:readonly {src:string; label:string; color?:string}[]; status:"enquiry"|"development"};
export const HOUSE_PRODUCTS: readonly HouseProduct[] = [
{id:"saint-fold-sneaker",name:"Saint Fold Sneaker",category:"Footwear",colors:["Santorini Navy","Espresso"],description:"A low-profile silhouette with layered wave detailing.",status:"development"},
{id:"0101-genesis-leather",name:"0101 Genesis — Leather Edition",category:"Footwear",colors:["Butter Yellow","Vintage Black","Oxblood","Midnight Navy"],description:"Gathered collar and sculptural sole.",status:"development"},
{id:"0101-genesis-textile",name:"0101 Genesis — Textile Edition",category:"Footwear",colors:["Onyx / Ivory"],description:"A textile interpretation of the sculptural Genesis silhouette.",image:"/house-products/genesis-textile-onyx.png",status:"development"},
{id:"carrot-trouser",name:"Carrot Trouser",category:"Trousers",colors:["Black","Muted Mauve"],description:"Room through the thigh with a controlled taper.",image:"/wardrobe/look-crushed-nylon.webp",status:"development"},
{id:"column-trouser",name:"Column Trouser",category:"Trousers",colors:["Black","Forest"],description:"A long, composed leg line.",image:"/looks/set12/ivory-forest.webp",status:"enquiry"},
{id:"relaxed-trouser",name:"Relaxed Trouser",category:"Trousers",colors:["Dusty Rose","Mauve"],description:"An easy silhouette for everyday dressing.",image:"/looks/set12/polo-mauve.webp",status:"enquiry"},
{id:"saint-fold-trouser",name:"Saint Fold Trouser",category:"Trousers",colors:["Ivory","Ink"],description:"A coordinated leisure silhouette.",image:"/saint-fold/assets/pants-front.webp",status:"enquiry"},
{id:"saint-fold-jacket",name:"Saint Fold Jacket",category:"Leisure & Tailoring",colors:["Ivory","Ink"],description:"A structured leisure layer.",image:"/saint-fold/assets/jacket-front.webp",status:"enquiry"},
{id:"cable-turtleneck",name:"Cable Turtleneck",category:"Knitwear",colors:["Black","Muted Mauve"],description:"All-over cable and diamond texture.",image:"/wardrobe/cable-knit-black.webp",status:"development"},
{id:"smooth-turtleneck",name:"Smooth Turtleneck",category:"Knitwear",colors:["Butter Yellow","Petrol Teal","Light Grey"],description:"A restrained layering piece.",image:"/wardrobe/turtleneck-grey.webp",status:"development"},
{id:"textured-blouson",name:"Textured Blouson",category:"Leisure & Tailoring",colors:["Dusty Rose","Black"],description:"Relaxed volume and a point collar.",image:"/wardrobe/blouson-dusty-rose.webp",status:"development"},
{id:"saint-art-suit",name:"Saint Editions",category:"Leisure & Tailoring",colors:["Dusty Blue","Olive","Camel"],description:"Artwork-led coordinated leisure tailoring.",image:"/wardrobe/arrival-art-suit-blue.webp",status:"development"},
{id:"gabriel-denim",name:"St Gabriel Zip Denim Jacket",category:"Outerwear",colors:["Washed Indigo"],description:"Boxy zip jacket with a saint artwork back.",image:"/wardrobe/gabriel-seven.webp",status:"development"},
{id:"oversized-jacket",name:"Oversized Jacket",category:"Outerwear",colors:["Black","Muted Mauve"],description:"Dropped shoulders and a straight hem.",image:"/wardrobe/jacket-mauve-denim.webp",status:"development"},
{id:"mantle-cap",name:"Mantle Cap",category:"Accessories",colors:[],description:"An adjustable reversible headwear concept.",status:"development"},
];
export const HOUSE_CATEGORIES=["Footwear","Trousers","Knitwear","Leisure & Tailoring","Outerwear","Accessories"] as const;
export const MADE_TO_ORDER="Each accepted order is made for you. Size, colour, total price, estimated delivery and applicable cancellation and return terms are confirmed before payment.";
export const catalogueHref=(id:string)=>"/collection/"+encodeURIComponent(id);
export const houseProductById=(id:string)=>HOUSE_PRODUCTS.find(p=>p.id===id);
export const productImages=(p:HouseProduct)=>p.gallery?.length?p.gallery:p.image?[{src:p.image,label:"Design reference"}]:[];
export const enquiryHref=(p:HouseProduct,color="",size="")=>"/wardrobe?"+new URLSearchParams({house:p.id,...(p.colors.includes(color)?{color}:{}),...(size.trim()?{size:size.trim().slice(0,80)}:{})}).toString()+"#introduction";

