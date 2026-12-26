# The Edit: private styling salon

| Route | What it does |
| --- | --- |
| `/look/edit` | One question, then a finished look. The brief is a sentence; each underlined word opens a visual chooser. |
| `/look/studies` | Six styling exercises, read by the same judgement the stylist uses. No scores, streaks or purchase. |
| `/look/fit` | Shoulder, leg, hem, and an optional tape measure. |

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
