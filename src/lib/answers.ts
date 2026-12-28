/**
 * Questions people ask a tailor, a stylist or an AI assistant, answered in the first sentence.
 * The visible page and its structured data both read from here, so they can never disagree.
 */
export type Answer = { q: string; a: string };

export const SERVICE_ANSWERS: readonly Answer[] = [
  { q: "What is a virtual tailor?", a: "A virtual tailor takes your measurements, fit preferences and occasion online, then has the clothes made for you. At MADE SAiNT you share how you like your clothes to fall, and we agree the garment measurements with you before anything is cut." },
  { q: "What does a made-to-measure wardrobe stylist do?", a: "A made-to-measure wardrobe stylist chooses which pieces belong together, then has them made to your measurements. MADE SAiNT does both: The Edit composes the look, and Private Wardrobe turns it into a proposal with cloth, fit, price and delivery." },
  { q: "How do I get measured online?", a: "Lay a jacket and a trouser that already fit you flat, and measure those. My Fit shows where to place the tape. You can also describe the fit in words, and we confirm the final garment measurements with you before you pay." },
  { q: "What is the difference between made to measure, made to order and bespoke?", a: "Made to order means a piece is produced only after you order it. Made to measure means an existing pattern is adjusted to your measurements. Bespoke means a new pattern is drafted for one person. MADE SAiNT makes to order and adjusts to your measurements; it does not draft bespoke patterns." },
  { q: "What is the best way to build a made-to-measure wardrobe?", a: "Start with one suit you can wear as separates, one knit and one shoe. A matched jacket and trouser gives you a full look, and each half works with the other pieces. Add the next piece only when it completes at least two looks you already own." },
  { q: "Do you make for men and women?", a: "Yes. The Kildare Suit and the capsules are shown on him and on her, and couples can request two suits together. Each piece is sized to the person who will wear it." },
  { q: "How much does a made-to-order suit cost at MADE SAiNT?", a: "A matched jacket and trouser starts at $960 for the Signature Leisure Suit. The Kildare Suit is $1,600 with its fleece vest, and Saint John the Forerunner is $2,545. Prices are in US dollars, before tax and delivery." },
];

export const ORDER_ANSWERS: readonly Answer[] = [
  { q: "What does made to order mean?", a: "Your piece is made after you order it. Size, colour, total price and estimated delivery are agreed with you before payment." },
  { q: "Do I pay when I send a request?", a: "No. A request costs nothing. We reply with your size, total price and delivery estimate, and you pay only when you accept." },
  { q: "How do I choose a size?", a: "Tell us your usual size and how you like it to fit. For tailoring, add the measurements of a piece that already fits you. We confirm the final measurements before you pay." },
  { q: "When will my piece arrive?", a: "Your estimated delivery window is given in your proposal, before payment. If you have a date in mind, tell us when you write." },
  { q: "Can I cancel or return an order?", a: "The cancellation and return terms for your piece are set out in your proposal before you pay. Your statutory rights are not affected." },
];
