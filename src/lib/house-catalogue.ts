export type HouseProduct = {id:string; name:string; category:string; colors:readonly string[]; description:string; image?:string; status:"enquiry"|"development"};
export const HOUSE_PRODUCTS: readonly HouseProduct[] = [
{id:"saint-fold-sneaker",name:"Saint Fold Sneaker",category:"Footwear",colors:["Santorini Navy","Espresso"],description:"A low-profile silhouette with layered wave detailing.",status:"development"},
{id:"0101-genesis-leather",name:"0101 Genesis — Leather Edition",category:"Footwear",colors:["Butter Yellow","Vintage Black","Oxblood","Midnight Navy"],description:"Gathered collar and sculptural sole.",status:"development"},
{id:"0101-genesis-textile",name:"0101 Genesis — Textile Edition",category:"Footwear",colors:["Onyx / Ivory"],description:"A textile interpretation of the sculptural Genesis silhouette.",status:"development"},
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
{id:"oversized-jacket",name:"Oversized Jacket",category:"Outerwear",colors:["Black","Muted Mauve"],description:"Dropped shoulders and a straight hem.",image:"/wardrobe/jacket-black-denim.webp",status:"development"},
{id:"mantle-cap",name:"Mantle Cap",category:"Accessories",colors:[],description:"An adjustable reversible headwear concept.",status:"development"},
];
export const HOUSE_CATEGORIES=["Footwear","Trousers","Knitwear","Leisure & Tailoring","Outerwear","Accessories"] as const;
export const MADE_TO_ORDER="Each accepted order is made for you. Size, colour, total price, estimated delivery and applicable cancellation and return terms are confirmed before payment.";
export const catalogueHref=(id:string)=>"/collection#"+id;
export const enquiryHref=(p:HouseProduct)=>productEnquiryHref(p);

export type HouseView = {src:string; label:string; color?:string};
const EXTRA_VIEWS: Record<string, readonly HouseView[]> = {
"carrot-trouser":[{src:"/collection/mauve-nylon.webp",label:"Mauve design reference",color:"Muted Mauve"}],
"relaxed-trouser":[{src:"/wardrobe/trouser-rose-sheet.webp",label:"Dusty Rose design study",color:"Dusty Rose"}],
"saint-fold-trouser":[{src:"/saint-fold/assets/pants-front.webp",label:"Ivory front",color:"Ivory"},{src:"/saint-fold/assets/pants-side.webp",label:"Ivory profile",color:"Ivory"},{src:"/saint-fold/assets/pants-back.webp",label:"Ivory back",color:"Ivory"},{src:"/saint-fold/assets/ink-pants-front.webp",label:"Ink front",color:"Ink"},{src:"/saint-fold/assets/ink-pants-side.webp",label:"Ink profile",color:"Ink"},{src:"/saint-fold/assets/ink-pants-back.webp",label:"Ink back",color:"Ink"}],
"saint-fold-jacket":[{src:"/saint-fold/assets/jacket-front.webp",label:"Ivory front",color:"Ivory"},{src:"/saint-fold/assets/jacket-side.webp",label:"Ivory profile",color:"Ivory"},{src:"/saint-fold/assets/jacket-back.webp",label:"Ivory back",color:"Ivory"},{src:"/saint-fold/assets/ink-jacket-front.webp",label:"Ink front",color:"Ink"},{src:"/saint-fold/assets/ink-jacket-side.webp",label:"Ink profile",color:"Ink"},{src:"/saint-fold/assets/ink-jacket-back.webp",label:"Ink back",color:"Ink"}],
"cable-turtleneck":[{src:"/wardrobe/cable-knit-black.webp",label:"Black design study",color:"Black"}],
"smooth-turtleneck":[{src:"/wardrobe/turtleneck-grey.webp",label:"Light Grey design study",color:"Light Grey"},{src:"/wardrobe/turtleneck-teal-sheet.webp",label:"Petrol Teal design study",color:"Petrol Teal"}],
"textured-blouson":[{src:"/wardrobe/blouson-dusty-rose.webp",label:"Dusty Rose design study",color:"Dusty Rose"},{src:"/wardrobe/blouson-black-zip.webp",label:"Black design study",color:"Black"}],
"saint-art-suit":[{src:"/wardrobe/arrival-art-suit-blue.webp",label:"Dusty Blue design study",color:"Dusty Blue"},{src:"/wardrobe/suit-saint-michael-olive.webp",label:"Olive design study",color:"Olive"},{src:"/wardrobe/suit-saint-john-camel.webp",label:"Camel design study",color:"Camel"}],
"oversized-jacket":[{src:"/wardrobe/jacket-black-denim.webp",label:"Black design study",color:"Black"},{src:"/wardrobe/jacket-mauve-denim.webp",label:"Muted Mauve design study",color:"Muted Mauve"}],
};
export const houseProduct=(id:string)=>HOUSE_PRODUCTS.find(p=>p.id===id);
export const productHref=(id:string)=>"/collection/"+encodeURIComponent(id);
export function houseViews(p:HouseProduct):readonly HouseView[]{const extra=EXTRA_VIEWS[p.id]??[];return p.image&&!extra.some(v=>v.src===p.image)?[{src:p.image,label:"Design reference"},...extra]:extra;}
export function productEnquiryHref(p:HouseProduct,color="",size=""){return "/wardrobe?"+new URLSearchParams({house:p.id,color,size}).toString()+"#introduction";}
