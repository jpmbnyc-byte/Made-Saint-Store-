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

## See it worn

`/look/edit` can show the composed look on one of six house models in one of three places, in a Precise, Easy or Full fit (or the client's own, if they set one). The picture is made with AI from the house's own product photographs.

- **Turning it on.** Needs `OPENAI_API_KEY` and `DATABASE_URL` on the deployment. Until both are set the button is hidden on the live site; previews show the room with its button closed.
- **Limits.** Three new pictures a day per client and `WORN_DAILY_LIMIT_USD` a day for everyone (default 10, `0` closes the room). Repeating a look opens the saved picture and costs nothing. Failed pictures don't count.
- **What is sent.** The model sheet, the place, the product photographs and the shoulder, ease and hem words. Never measurements, uploads or anything a client typed.
- **Honesty.** Every picture is labelled as made with AI, on screen and in the file. Fidelity depends on the image service: look at a few before announcing it.
- **People.** `public/worn/cast` is cropped from the house's own fictional cast sheet. Don't add a real person without a signed likeness agreement.
- **Where.** `src/lib/worn/` (choices, words, limits, storage), `src/app/api/worn/`, `src/components/look/edit/worn.tsx`. Pictures sit in the `ms_worn` table. A new product folder must be listed in `src/lib/worn/files.ts`; a test says so.
