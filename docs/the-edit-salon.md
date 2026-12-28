# The Edit: private styling salon

| Route | What it does |
| --- | --- |
| `/look/edit` | One question, then a finished look. The brief is a sentence; each underlined word opens a visual chooser. |
| `/look/studies` | Six styling exercises, read by the same judgement the stylist uses. No scores, streaks or purchase. |
| `/look/fit` | Shoulder, leg, hem, and an optional tape measure. |

## Sizes

A look is 3 to 5 pieces, a capsule 5 to 8, a full wardrobe 10 to 16. The ceiling tops out at $15,000 (`MAX_CEILING`). A wardrobe holds at least two layer styles and two shoe models, is judged across all five occasions, and offers only looks above a quality floor. Each occasion opens on its own look (`weekFrom`), chosen together so the layers and shoes are used. Clients change the occasion, layer or shoe and the look recomposes from their own pieces.

## Where the judgement lives

- `src/lib/style-traits.ts`: color, cloth, weight, volume, formality and voice for each approved colorway. **A new product needs a row here** and an approved image in `style-edit-catalogue.ts`; a test fails if either is missing or the image is too small.
- `src/lib/style-reading.ts`: how a look is read (color, proportion, cloth, occasion) and the stylist's note.
- `src/lib/style-edit.ts`: composes whole looks and capsules. The ceiling, kept pieces, completeness and layering are hard limits. Price is never a ranking term; the cheaper look wins a tie.
- `src/lib/style-studies.ts`: the studies and the house's answers.

## What is stored

All of it on the client's device. Nothing is sent until they submit a request.

| Key | Written when | Holds |
| --- | --- | --- |
| `ms.style-taste.v1` | The client says "Remember" | Keeps, passes, saves and owned pieces. No prices or ceilings. |
| `ms.fit.v1` | The client says "Keep it on this device"; otherwise this visit only | Fit choices and measurements in cm |
| `made-saint-edit-handoff` (session) | "Request" | Pieces, note and fit for the enquiry form. Removed once sent. |

Shared links carry the brief and pieces, never the ceiling, taste or measurements.

## Not included

Purchases do not feed the taste profile automatically, because the shop has no client accounts. A client marks a piece "I already own this" instead.

## Fit Locker

"Open the Fit Locker" hangs the composed look as a set: layer and top on rails, trousers on a clip, shoes on the bench, cap or bag on the shelf. Tapping a piece opens its usual sheet, so it can be swapped, kept or passed, and the locker rehangs.

- **Scale.** Everything is drawn at 7 pixels to a centimetre, from the garment lengths in `centimetres()` (`src/lib/locker/locker.ts`). Those are house standards for a medium; correct them there if a spec sheet says otherwise.
- **Alignment.** Straight front views only. Rails, shelf, ledge and each piece's centre line never move between looks.
- **On a phone.** The whole locker fits above the bar; swipe for another look, tap a piece to change it, Request sends the look on. It is drawn at 1.5 times its layout size (`FINE`) to stay sharp.
- **Capsules and wardrobes, up to 16 pieces and $15,000.** "Look" shows one outfit, "All 16" the whole run at the same scale. The price and Request always cover every piece. A wardrobe can be dressed by occasion, layer or shoe without leaving the locker.
- **Trousers.** `public/house-products/trousers` holds the studio fronts from the founder's review set (26 December 2026, pull request 221). They are design visualizations, not photographs of finished garments. Saint Fold keeps its original photographs, because the crest in the review set is approximate. The Looks trousers follow house prices: $390 as Column (cobalt, lilac, mustard, rust, taupe, tobacco) and $320 as Relaxed (bone). Terrace is not on the rack, because its trousers have no price.
- **Turning looks.** The outfit follows the finger, carries a counter on phones (1 / 8) and leans once toward the next look until the client has turned one. A capsule lists its looks as small flat-lays under the outfit. With more than five, it leads with the five strongest that differ clearly and wear every piece (`src/lib/style-cut.ts`); "See all" opens the rest. On a phone the outfit keeps one compact height, so it, the looks and the note are seen together.
- **Essential Shirt.** The original fronts were shot with the hem folded up. The `-flat` images finish the shirt with a straight stitched hem, as worn: the lower body and hem are a retouch made from the shirt's own cloth, not a new photograph.
- **Finishes.** Limestone, Oak, Walnut and Black. Black is lacquer: no grain, steel rails, light behind the clothes.
- Drawn in the browser from the house's own product photographs with their ground removed (`public/locker`). No image service, key, database or cost, and nothing leaves the client's device.
- `src/lib/locker/pieces.ts` ties each cut-out to the rack photograph it came from. A test fails if a rack piece has no cut-out. Without one, the piece still appears in the list, marked as not pictured.
- New product: `python3 scripts/locker/cut.py photo.webp name` (`--tall` for trousers), check the result, then add its line to `pieces.ts`. Shoes in `footwear/lineup` and caps in `brooklyn` are matched by file name.
