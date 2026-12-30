/**
 * Customer copy for each piece, in tailoring order: garment, cut, collar, closure, pockets, cloth.
 * Describe only what the picture or the house specification shows. Percentages appear only when the
 * cloth is confirmed. `title` is the search title; the page keeps the piece's own name.
 */
export type ProductCopy = { title: string; description: string; info: readonly (readonly [string, string])[] };

export const PRODUCT_COPY: Readonly<Record<string, ProductCopy>> = {
  "kildare-jacket": {
    title: "Kildare Work Jacket with Button-In Fleece Vest",
    description: "A straight work jacket with a point collar and five dark buttons, for people who use their hands. There is room to reach, and a fleece vest that buttons in when the evening turns cold. Three oak leaves sit on the left sleeve, for Saint Brigid.",
    info: [["Fabric", "Selvedge denim, washed denim, or cotton and linen"], ["Fit", "Easy. Body and sleeve length are set with you"], ["Collar", "Point"], ["Closure", "Five dark matte buttons, one at each cuff"], ["Vest", "Fleece, matched to the cloth and included. Eleven buttons hold it in"], ["Pocket", "Inside, at the left chest. Only its stitching shows"], ["Elbow", "Second layer of cloth"], ["Red line", "Down the front, on Vintage Black and Raw Indigo"], ["Badge", "Three oak leaves and an acorn, embroidered on the left sleeve"]],
  },
  "kildare-trouser": {
    title: "Kildare Double-Knee Work Trouser",
    description: "A straight, easy trouser with a second layer at each knee, because that is where trousers give out first. Two patch pockets sit at the front, and the back is left plain. It is the other half of the suit, and good on its own.",
    info: [["Fabric", "Selvedge denim, washed denim, or cotton and linen"], ["Fit", "Straight and easy. Rise, leg and hem are set with you"], ["Closure", "Concealed zip and one button"], ["Knee", "Second layer of cloth, cut to a point"], ["Pockets", "Two at the front, reinforced at the corners. None behind"], ["Hem", "Hidden elastic cuff inside. Wear it straight or gathered"]],
  },
  "tonal-leisure-jacket": {
    title: "Signature Leisure Jacket in Stretch Fabric, Patch Pockets",
    description: "A single-breasted jacket with a notch lapel, two buttons and patch pockets. The shoulder is lightly structured, and the Italian stretch cloth gives when you reach. Wear it with the matching trouser, or over a roll neck.",
    info: [["Composition", "85% polyamide, 15% elastane, Italian stretch fabric"], ["Model", "Single-breasted, two buttons"], ["Lapel", "Notch"], ["Shoulder", "Lightly structured"], ["Pockets", "Two patch pockets"], ["Detail", "Tonal embroidery at the chest, plain back"]],
  },
  "tonal-leisure-trouser": {
    title: "Pleated Leisure Trouser in Stretch Fabric",
    description: "A pleated trouser with room through the thigh and a tapered leg, cut from the same Italian stretch cloth as the Signature Leisure Jacket. A pressed crease keeps the line straight when you have been sitting all day.",
    info: [["Composition", "85% polyamide, 15% elastane, Italian stretch fabric"], ["Fit", "Easy thigh, tapered leg"], ["Front", "Forward pleats, pressed crease"], ["Waistband", "Shaped"], ["Pockets", "Reinforced openings"], ["Hem", "Left with an allowance, so it can be let down"]],
  },
  "fine-gauge-roll-neck": {
    title: "Fine-Gauge Roll Neck in Merino, Cashmere and Silk",
    description: "A fine-gauge roll neck, smooth enough to sit under a jacket. The collar folds double and carries the house name in Saint red. They see the collar first.",
    info: [["Fabric", "Merino, cashmere and silk"], ["Collar", "Double-layer roll neck, name in Saint red"], ["Shoulder", "Fully fashioned"], ["Trim", "Ribbed cuffs and hem"]],
  },
  "black-crushed-nylon-trouser": {
    title: "Black Crushed Nylon Trouser, Tapered",
    description: "A tapered trouser in matte crushed nylon, so there is nothing to iron and nothing to protect. A seam runs down the front of each leg, and the knee is shaped to bend.",
    info: [["Fabric", "Crushed nylon, matte"], ["Fit", "Easy thigh, tapered leg"], ["Closure", "Zip and one button"], ["Knee", "Shaped"], ["Pockets", "Reinforced openings"]],
  },
  "gabriel-denim": {
    title: "St Gabriel Zip Denim Jacket with Back Artwork",
    description: "A boxy zip jacket in washed cotton denim, with a point collar and slanted welt pockets. Saint Gabriel is across the back. He was sent with good news, and he delivered it.",
    info: [["Fabric", "13 oz cotton denim, washed"], ["Fit", "Boxy"], ["Collar", "Point"], ["Closure", "Full metal zip"], ["Pockets", "Two slanted welt pockets"], ["Artwork", "Saint Gabriel, across the back"]],
  },
  "sculpted-runner-black-bone": {
    title: "1212 Runner, Sculpted Leather and Mesh Sneaker",
    description: "A runner built in layers. Perforated leather follows the curve of a mesh upper, and the sculpted sole carries that wave through to the heel. Made to order in seven colours.",
    info: [["Upper", "Perforated leather over open mesh"], ["Midsole", "Sculpted foam in two densities"], ["Outsole", "Rubber where it wears first"], ["Heel", "Padded counter"], ["Footbed", "Contoured and removable"]],
  },
  "butter-crescent-sling": {
    title: "Butter Suede Crescent Sling Bag",
    description: "A crescent bag in butter suede, worn across the body. The strap adjusts at a metal buckle, and a curved zip closes the top. It holds what a pocket shouldn't.",
    info: [["Fabric", "Goatskin suede, cotton twill lining"], ["Shape", "Crescent, with piped edges"], ["Strap", "Adjustable, with a buckle"], ["Closure", "Curved metal zip"], ["Inside", "One slip pocket"]],
  },
  "burgundy-check-zip-jacket": {
    title: "Burgundy Check Zip Jacket in Mohair and Virgin Wool",
    description: "A short zip jacket in burgundy check, with a point collar and the house script at the left chest. Mohair gives the wool its light. Wear it zipped with the matching trouser.",
    info: [["Composition", "25% mohair, 75% virgin wool"], ["Collar", "Point"], ["Closure", "Full zip"], ["Pattern", "Check"], ["Detail", "Embroidered script at the chest"]],
  },
  "burgundy-check-pleated-trouser": {
    title: "Burgundy Check Pleated Trouser in Mohair and Virgin Wool",
    description: "A pleated trouser in burgundy check, full at the hip and tapered to the ankle. It completes the zip jacket, and settles down on its own under a plain knit.",
    info: [["Composition", "25% mohair, 75% virgin wool"], ["Fit", "Full hip, tapered leg"], ["Front", "Pleats"], ["Pattern", "Check"]],
  },
  "cream-petrol-zip-jacket": {
    title: "Cream and Petrol Patterned Zip Jacket in Mohair and Virgin Wool",
    description: "A short zip jacket with a repeating petrol motif on cream, a point collar and the house script at the left chest. Leave it open over a petrol roll neck.",
    info: [["Composition", "25% mohair, 75% virgin wool"], ["Collar", "Point"], ["Closure", "Full zip"], ["Pattern", "Repeating petrol motif"], ["Detail", "Embroidered script at the chest"]],
  },
  "cream-petrol-pleated-trouser": {
    title: "Cream and Petrol Patterned Pleated Trouser",
    description: "A pleated trouser in the same cream and petrol pattern as the zip jacket, with a tapered leg. One patterned half is enough for most days. Both, for the others.",
    info: [["Composition", "25% mohair, 75% virgin wool"], ["Fit", "Easy hip, tapered leg"], ["Front", "Pleats"], ["Pattern", "Repeating petrol motif"]],
  },
  "suede-crossbody-butter-yellow": {
    title: "Butter Yellow Suede Crossbody Bag",
    description: "A curved crossbody in butter yellow suede, with piped edges and a buckled strap. Wear it high on the chest or let it sit at the hip.",
    info: [["Fabric", "Suede"], ["Shape", "Curved, with piped edges"], ["Strap", "Tonal, adjustable"], ["Hardware", "Silver-tone buckle"]],
  },
  "suede-crossbody-deep-purple": {
    title: "Burgundy Suede Crossbody Bag",
    description: "A curved crossbody in deep burgundy suede, with piped edges and a buckled strap. It behaves like a dark shoe and goes with nearly everything.",
    info: [["Fabric", "Suede"], ["Shape", "Curved, with piped edges"], ["Strap", "Tonal, adjustable"], ["Hardware", "Silver-tone buckle"]],
  },
  "saint-art-rugby": {
    title: "Saint Art Rugby Shirt with White Collar",
    description: "A long-sleeved rugby shirt with a white collar and a saint across the front, after an old painting. There are five: Anne, Sebastian, Catherine, John the Baptist and George. Choose the one whose story you'd like to be asked about.",
    info: [["Fabric", "Cotton jersey"], ["Collar", "White, contrasting"], ["Sleeve", "Long"], ["Artwork", "One saint, across the front"]],
  },
  "essential-shirt": {
    title: "Essential Shirt, Heavyweight Washed Cotton T-Shirt",
    description: "A heavyweight crew neck in washed cotton, with a dropped shoulder and a wide short sleeve. The house name sits at the neckline in Saint red. The hem is straight, so leave it out.",
    info: [["Fabric", "Long-staple cotton jersey, heavyweight"], ["Fit", "Relaxed, dropped shoulder"], ["Collar", "Ribbed crew neck"], ["Hem", "Straight"], ["Finish", "Washed"]],
  },
  "mineral-blue-suede-shorts": {
    title: "Mineral Blue Suede Drawstring Shorts",
    description: "A knee-length short in mineral blue suede, gathered at the waist with a drawstring. One seam crosses each leg above the hem. Wear it with a shirt and tie, as here, or a plain white T-shirt.",
    info: [["Fabric", "Suede"], ["Fit", "Relaxed, knee length"], ["Waistband", "Elasticated, tonal drawstring"], ["Detail", "Horizontal seam above the hem"]],
  },
  "saint-fold-sneaker": {
    title: "Saint Fold Sneaker, Low Leather Trainer",
    description: "A low leather sneaker with a wave folded along the side, a slim toe and a gum-coloured sole. It is quiet enough for a pressed trouser. Made to order in Santorini Navy or Espresso.",
    info: [["Upper", "Leather"], ["Shape", "Low, with a slim toe"], ["Detail", "Layered wave along the side"], ["Closure", "Laces"], ["Sole", "Flat rubber cupsole"]],
  },
  "0101-genesis-leather": {
    title: "0101 Genesis Sneaker, Leather Edition",
    description: "A soft-shouldered sneaker with a gathered collar and a deep wave sole. Upper, laces and sole stay close in colour, so it reads as one shape. Made to order.",
    info: [["Upper", "Leather"], ["Collar", "Gathered and padded"], ["Closure", "Laces"], ["Sole", "Sculpted wave"]],
  },
  "0101-genesis-textile": {
    title: "0101 Genesis Sneaker, Textile Edition in Onyx and Ivory",
    description: "The Genesis in black textile, on an ivory wave sole. The collar is gathered, and the toe is overlaid to take the knocks. Made to order.",
    info: [["Upper", "Textile, with overlays at the toe and heel"], ["Collar", "Gathered"], ["Closure", "Laces"], ["Sole", "Sculpted wave, ivory and black"]],
  },
  "1101-runner": {
    title: "1101 Runner",
    description: "A sculptural runner with wave panels in leather and open mesh. Made to order in six colours.",
    info: [["Upper", "Leather and open mesh"], ["Sole", "Sculpted"]],
  },
  "carrot-trouser": {
    title: "Carrot-Fit Pleated Trouser in Wool Blend",
    description: "A carrot-fit trouser: one pleat and room at the thigh, then a clean taper to a turned-up hem. The waistband closes with an extended tab, so it looks finished without a belt.",
    info: [["Fabric", "Wool blend"], ["Fit", "Carrot. Easy thigh, tapered leg"], ["Front", "Single pleat, pressed crease"], ["Waistband", "Extended tab, with belt loops"], ["Pockets", "Slanted at the side"], ["Hem", "Turn-ups"]],
  },
  "column-trouser": {
    title: "Pleated Column Trouser in Wool Blend",
    description: "A high-waisted trouser with two deep pleats and a long, pressed line. The width sits at the top of the leg, where you need it to sit down. Wear it with a fitted knit.",
    info: [["Fabric", "Wool blend"], ["Fit", "High waist, full leg"], ["Front", "Double pleats, pressed crease"], ["Closure", "Zip and one button"], ["Pockets", "Slanted at the side"]],
  },
  "corduroy-column-trouser": {
    title: "Rust Corduroy Trouser, Straight Leg",
    description: "A straight five-pocket trouser in fine-wale stretch corduroy. The rib catches the light and the rust deepens in the shade. Treat it like your best jeans.",
    info: [["Fabric", "Fine-wale stretch corduroy"], ["Fit", "Straight leg"], ["Closure", "Zip and one button"], ["Pockets", "Five"]],
  },
  "knit-column-trouser": {
    title: "Knitted Trouser in Merino and Cotton, Warm Taupe",
    description: "A knitted trouser with a sewn crease, so it holds its line and still feels like a day off. The waist is elasticated. Wear it with the matching colour on top.",
    info: [["Fabric", "Merino and cotton double knit"], ["Fit", "Straight leg"], ["Waistband", "Elasticated"], ["Front", "Centre crease"], ["Pockets", "Side"]],
  },
  "leisure-column-trouser": {
    title: "Bone Fleece Trouser, Straight Leg",
    description: "A straight trouser in heavyweight brushed fleece, with a centre crease and an elasticated waist. It keeps its shape with a hoodie, and it holds up under a coat.",
    info: [["Fabric", "Heavyweight brushed fleece"], ["Fit", "Straight leg"], ["Waistband", "Elasticated"], ["Front", "Centre crease"], ["Pockets", "Side"]],
  },
  "straight-leg-trouser": {
    title: "Tobacco Straight-Leg Trouser",
    description: "A straight trouser in tobacco that finishes just above the shoe. It is made for walking, and it lets a good sneaker be seen.",
    info: [["Fabric", "Cotton blend"], ["Fit", "Straight leg"], ["Length", "Just above the shoe"]],
  },
  "relaxed-trouser": {
    title: "Relaxed Wide-Leg Trouser with Elasticated Waist",
    description: "A wide trouser with a gathered, elasticated waist and a soft fall. There is no crease to keep and nothing to do up. Balance it with a fitted knit or a short jacket.",
    info: [["Fabric", "Soft brushed blend"], ["Fit", "Relaxed, wide leg"], ["Waistband", "Elasticated and gathered"], ["Pockets", "Side"]],
  },
  "saint-fold-trouser": {
    title: "Saint Fold Track Pant in Nylon Taffeta",
    description: "A track pant in light nylon taffeta, with the jacket's wave crossing at the knee. The leg is straight and the hem is open. Wear it with the jacket, or alone under a plain knit.",
    info: [["Fabric", "Nylon taffeta, cotton mesh pocket bags"], ["Fit", "Relaxed, straight leg"], ["Waistband", "Elasticated, with a drawstring"], ["Pockets", "Two angled zip pockets"], ["Detail", "Saint Michael crest at the thigh"], ["Hem", "Open"]],
  },
  "saint-fold-jacket": {
    title: "Saint Fold Track Jacket in Nylon Taffeta",
    description: "A track jacket in light nylon taffeta, with a high collar and a two-way zip. One wave crosses the body and both sleeves. Saint Michael is on the crest at the left chest.",
    info: [["Fabric", "Nylon taffeta, cotton mesh lining"], ["Collar", "High funnel"], ["Closure", "Two-way metal zip"], ["Pockets", "Two angled zip pockets"], ["Cuffs", "Elasticated"], ["Hem", "Adjustable drawstring"], ["Detail", "Saint Michael crest"]],
  },
  "forerunner-jacket": {
    title: "Saint John the Forerunner Jacket in Cashmere and Wool",
    description: "A zip blouson in brushed cashmere and wool, with a point collar and a covered placket. The front is quiet. Saint John is on the back, his name above him in ivory script. He wore camel hair, so this is camel.",
    info: [["Fabric", "Cashmere and wool blend"], ["Fit", "Relaxed, slightly short"], ["Collar", "Point"], ["Closure", "Zip, under a covered placket"], ["Pockets", "Two welt pockets"], ["Artwork", "Saint John the Forerunner, across the back"]],
  },
  "forerunner-trouser": {
    title: "Camel Pleated Trouser in Cashmere and Wool",
    description: "A double-pleated trouser in the same cashmere and wool as the Forerunner Jacket. The leg is full and straight, and the crease falls cleanly over a sneaker. It also belongs under a black jacket.",
    info: [["Fabric", "Cashmere and wool blend"], ["Fit", "Full, straight leg"], ["Front", "Double pleats, pressed crease"], ["Pockets", "Slanted at the side, two jetted at the back"]],
  },
  "made-saint-jeans": {
    title: "MADE SAiNT Straight-Leg Selvedge Jeans",
    description: "A straight five-pocket jean in six washes, with contrast stitching, a house button and a woven label at the back. Buy the colour you'd wear three days running.",
    info: [["Fabric", "Selvedge denim"], ["Fit", "Straight leg"], ["Pockets", "Five"], ["Detail", "Contrast stitching, woven back label"]],
  },
  "cable-turtleneck": {
    title: "Cable-Knit Roll Neck in Wool Blend",
    description: "A heavy roll neck with cables down each side and a diamond stitch through the middle. The collar, cuffs and hem are ribbed. One of these replaces a jacket until December.",
    info: [["Fabric", "Wool blend"], ["Stitch", "Cable and diamond"], ["Collar", "Ribbed roll neck"], ["Trim", "Ribbed cuffs and hem"]],
  },
  "smooth-turtleneck": {
    title: "Smooth Roll Neck in Wool Blend with Embroidered Collar",
    description: "A plain, smooth roll neck with the house name on the collar in Saint red. Everything else about it is quiet. Wear it under a jacket and let the collar do the talking.",
    info: [["Fabric", "Wool blend"], ["Stitch", "Smooth"], ["Collar", "Ribbed roll neck, name in Saint red"], ["Trim", "Ribbed cuffs and hem"]],
  },
  "open-weave-polo": {
    title: "Open-Weave Knitted Polo in Cashmere and Mohair",
    description: "A long-sleeved knitted polo in cashmere and mohair, loose enough in the weave to let the air through. Red, teal and ash stripes cross the navy. Wear it over a plain T-shirt.",
    info: [["Composition", "70% cashmere, 30% mohair"], ["Fit", "Boxy, dropped shoulder"], ["Collar", "Ribbed polo collar"], ["Closure", "Three buttons"], ["Trim", "Ribbed cuffs and hem"], ["Pattern", "Horizontal stripe"]],
  },
  "textured-blouson": {
    title: "Textured Zip Blouson with Ribbed Collar",
    description: "A full-cut zip blouson in a textured cloth, with a ribbed point collar. The cuffs and hem are gathered, so the volume stays in the body.",
    info: [["Fabric", "Textured wool blend"], ["Fit", "Relaxed"], ["Collar", "Ribbed, point"], ["Closure", "Full metal zip"], ["Pockets", "Two slanted welt pockets"], ["Cuffs and hem", "Elasticated"]],
  },
  "saint-art-suit": {
    title: "Saint Editions, Jacket and Trouser with Saint Artwork",
    description: "A plain-fronted jacket and a pleated trouser in one cloth, with a saint across the back. Mary Magdalene is dusty blue, Michael the Archangel is olive, John the Forerunner is camel.",
    info: [["Fabric", "Brushed wool blend"], ["Jacket", "Point collar, covered placket, two welt pockets"], ["Trouser", "Front pleats, pressed crease, straight leg"], ["Artwork", "Across the back of the jacket"]],
  },
  "oversized-jacket": {
    title: "Oversized Virgin Wool Jacket",
    description: "An oversized button jacket in virgin wool, with a dropped shoulder and a point collar. Two flap pockets sit at the chest and two more at the side. There is room for a heavy knit underneath.",
    info: [["Fabric", "Virgin wool, fully lined"], ["Fit", "Oversized, dropped shoulder"], ["Collar", "Point"], ["Closure", "Tonal buttons"], ["Pockets", "Two at the chest, two at the side, one inside"], ["Detail", "Embroidered at the chest"]],
  },
  "tailors-tape": {
    title: "Tailor’s Tape Measure in Oxblood Case",
    description: "A retractable tape in a round, stitched oxblood case. Press the centre to rewind it. Measure the trousers you already love, and send us the numbers.",
    info: [["Case", "Round, oxblood, stitched at the edge"], ["Tape", "White, with black markings"], ["Button", "Silver-tone, press to rewind"]],
  },
  "brooklyn-heritage-cap": {
    title: "Brooklyn Heritage Cap in Fine-Wale Corduroy",
    description: "A six-panel cap in fine-wale corduroy, with a small bridge crest and Brooklyn in champagne thread. The house name is at the side, where only your neighbour on the train will read it.",
    info: [["Fabric", "Fine-wale corduroy"], ["Embroidery", "Bridge crest and Brooklyn script"], ["Back", "Adjustable strap"]],
  },
  "mantle-cap": {
    title: "Mantle Cap, Reversible Scarf Cap with Sheer Drape",
    description: "A scarf cap that is already tied. The band sits clean on the hairline, and a sheer overlay falls from the back, held by a gold M on a red cord. Turn it inside out for the second colour.",
    info: [["Fabric", "Satin, with a sheer overlay"], ["Wear", "Reversible"], ["Back", "Gathered and adjustable"], ["Hardware", "Gold M on a red cord"]],
  },
};
