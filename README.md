# MADE SAiNT

A pre-order footwear house in Felgueiras, Portugal, and a private wardrobe built on the same silhouettes. A client can buy one piece, compose a look, or commission the year. Exceptional proportions change the manufacturing pathway, not the design.

Public origin: [madesaint.store](https://madesaint.store). Point the Namecheap DNS at Vercel (see Domain below), then set `SITE_URL=https://madesaint.store` in the Vercel project.

| Route | What it is |
| --- | --- |
| `/` | The made-to-order rule on a silk ground, three conditions, a founding-colorway slider, then a pair, a look, or the year. Six example looks slide into the occasion lookbooks. Leather and the next three colorways are shown and not reserved. |
| `/line` | 2027 line. Seventy-five proposed list prices and the 59 photographs from the October sheets. Not checkout prices. |
| `/shop` | Founding Edition pre-order storefront |
| `/wardrobe` | Private wardrobe. Discover, compose, and commission. Same products; ready-to-wear, made-to-measure, or a technical review. Seasonal figures from $6,500 and annual figures from $20,000 are preliminary targets, not checkout prices. Only published runner prices are added into a look. |
| `/wardrobe/study` | Internal cost sheet. Not linked, and disallowed in `robots.txt`. |
| `/launch` | Pricing, unit economics, pre-order tracker, cash flow, size run, marketing plan, reservations |
| `/studio` | Collection Studio |
| `/brand` | The house wordmark: MADE in the block, Saint in the blackletter |
| `/package` | MS-TM01 Trail Mule technical package |
| `/admin/visual-atelier` | Internal image pipeline. Plans batches, calls OpenAI only when `OPENAI_API_KEY` is set, and holds every frame for approval. Not linked from the shop. |

## Pre-order shop (`/shop`)

Three launch colorways ($545–$695) open for reservation; three more collect a waitlist. Each colorway is made only if it reaches 120 pairs by the close date, otherwise every reservation for it is refunded. Prices, colorways and campaign dates live in `src/lib/business.ts`.

Payments:

- **No keys (default).** Reservations are recorded in `data/preorders.json` without taking a card, and the customer sees a confirmation with a founding number. Good for testing and for a soft launch to a private list.
- **Stripe.** Set `STRIPE_SECRET_KEY` and the reserve button goes to Stripe Checkout for the full price. Payment is confirmed on the return page and by the webhook at `/api/stripe/webhook` (set `STRIPE_WEBHOOK_SECRET`, events `checkout.session.completed` and `checkout.session.expired`). Set `SITE_URL` to the public origin if it sits behind a proxy.

Set `ADMIN_TOKEN` to protect customer details on `/launch` (open with `/launch?token=…`) and on `GET /api/preorders?token=…`. Without it, details are shown only in development.

## Domain (`madesaint.store`)

The registrar is Namecheap. Nameservers stay on `dns1.registrar-servers.com` / `dns2.registrar-servers.com`. The apex currently uses Namecheap URL Forward to a parking page — that has to come off before Vercel can serve the shop.

In **Namecheap → Domain List → madesaint.store → Advanced DNS**:

1. Delete the URL Redirect / Redirect Domain record on `@`.
2. Delete the parking `CNAME` on `www` (`parkingpage.namecheap.com`).
3. Add:

| Type | Host | Value | TTL |
| --- | --- | --- | --- |
| A | `@` | `10.0.1.2` | Automatic |
| CNAME | `www` | `cname.vercel-dns.com.` | Automatic |

In **Vercel → Project → Settings → Domains**, add `madesaint.store` and `www.madesaint.store`. Keep `www` as the primary (apex already redirects there). Set Production env `SITE_URL` to `https://madesaint.store`.

In **Vercel → Project → Settings → General → Build & Development Settings**:

| Field | Value |
| --- | --- |
| Framework Preset | Next.js |
| Root Directory | `.` (repo root) |
| Build Command | `npm run build` |
| Output Directory | *empty* (not `public`) |
| Node.js Version | 24.x |
| Install Command | `npm ci` |

If Output Directory is left as `public`, Vercel serves only static files: the App Router, `/api/*`, the Stripe webhook and the internal-tool password protection would not run. The repository no longer commits a prerendered snapshot into `public/`, so that setting now shows a 404 rather than a stale copy of the site. Keep Output Directory empty. `vercel.json` pins Framework to Next.js and Node 24 (`engines` in `package.json`). If a deploy is Ready in ~30 seconds, it did not compile Next.js — click **Redeploy** on the latest `main` commit.

Set Production env `ADMIN_TOKEN`. `/launch`, `/studio`, `/package`, `/wardrobe/study`, `/admin` and `/ms-tm01` ask for it as the password (any username); without it they return 404 in production.

Propagation is usually a few minutes; SSL issues until both DNS and the Vercel domain are in place.

The JSON store suits one long-running server. Move it to a database before deploying to serverless hosting, where the filesystem does not persist.

## Visual Atelier (`/admin/visual-atelier`)

The atelier plans five-view sets from the product catalog, queues one job per image, and writes masters under `data/atelier` (gitignored). It calls `POST https://api.openai.com/v1/images/edits` with `gpt-image-2.5-sunburst` when a product has a reference, and `/images/generations` when it does not. Parameters are `quality: high`, `background: opaque`, `output_format: png`, `n: 1`. `input_fidelity` is omitted.

Set `OPENAI_API_KEY` on the server. Without it, a batch is refused and no file is invented. Dollar estimates are withheld because OpenAI does not publish a fixed output-token count for this model; actual cost is computed from the response `usage` at $8 / $5 / $30 per million image-input, text-input, and image-output tokens. Set `ATELIER_SPEND_CEILING_USD` or a ceiling in the batch form to pause after recorded spend.

A generated image lands in `quality_review`. Approve, reject, or requeue it in the atelier. Publish copies a web derivative to `public/atelier` and adds it beside the existing product views. It does not replace a locked overhead. In production, set `ADMIN_TOKEN`. A long batch should be drained with `npm run atelier:work`, because a single web request only runs one job.

The provider does not guarantee that a model or a garment stays identical across frames. Automated checks flag size, missing references, and an unverified material. They do not certify construction.

## Launch plan (`/launch`)

- Price position against Brunello Cucinelli ($795–$1,400) and Bogner ($339–$550), with sources.
- Unit economics per colorway at luxury spec: studio FOB from the matched MEES materials plus calf lining, calf suede, packaging and hand finishing, landed with duty and freight, then fulfilment and card fees. Per-pair figures are estimates until MEES quotes.
- Live pre-order tracker with go / no-go per colorway and the size curve.
- Cash timeline against MEES terms (design and sampling upfront, production 50/50) and the size run for the PO.
- Positioning, launch sequence, channels with budget, and targets.
- Reservation list with CSV export.

# MS-TM01 Trail Mule

Prototype 001 technical package for one handmade pair. US men’s 12 wide (2E). Powder blue / fog grid / black.

The reference card is the design authority. Drawings are proportion studies for a patternmaker. They are not measured patterns.

## Package

All source files are in `ms-tm01/`:

- `drawings/` — eight editable A3 SVGs
- `pdf/MS-TM01-P001-technical-package.pdf` — A3 landscape
- `patterns/` — provisional DXF nets
- `bom/MS-TM01-bom.csv`
- `manual/MS-TM01-prototype-construction.md`
- `notes/ambiguity-register.md`

Regenerate drawings, DXF, and CSV with:

```bash
python3 ms-tm01/generate.py
```

## View

```bash
npm install
npm run dev
```

The local site shows the eight sheets and links the PDF, the bill of materials, and the construction manual.

## Collection Studio (`/studio`)

Feed a palette and get a three-look collection on the locked flats, with every component matched to a real MEES material card.

- **Palette.** Up to 7 hex colors, typed, picked, or extracted from an image. Share one with `/studio?p=e4dccd,7f5f65,3d2c31`.
- **Roles.** Colors are assigned to Ground (mesh, lining, laces), Body (overlays, shell), Depth (outsole, sockliner), Signal (print accent), and Bridge (midsole band, logo tab). Missing roles are derived and marked.
- **Looks.** Each look picks a locked flat (bubble-lug runner or Trail Mule) and a recipe (Hero, Tonal, Inverse). Lining and the printed MADE SAiNT tongue wordmark stay fixed across the collection.
- **Sourcing.** Each component searches only the MEES families that make sense for it, picks the card with the closest swatch (OKLab ΔE ×100), and prefers cards already used elsewhere in the collection. Under 2.5 is on card, 2.5–8 is a lab dip, over 8 is dye to target. Components outside the MEES library are listed as trims to specify.
- **Colorway stories.** Six runner colorways from the founder renders (navy intrecciato, espresso/oxblood, graphite tonal, chalk/navy, navy weave/rust, washed denim). Each fixes exact colors and constructions, pins construction-specific MEES cards where they exist, prints the wordmark on the tongue, and drops the grid band. Share a lineup with `/studio?looks=navy-intrecciato,chalk-navy,washed-denim`.
- **Cost.** Per-pair build-up (materials, trims, sole, make, packaging, freight, duty, development) to retail and margin, per look and for the collection. Per-pair rates are estimates until MEES quotes.
- **Production chat.** Bottom-right. Runs the studio from plain sentences, in the browser, no API key.
- **Export.** Material list CSV and a print layout, one look per page.

Card colors are measured from the MEES photos on Google Drive, so treat every ΔE as a starting point and confirm on physical swatches.

Rebuild the MEES catalog (crawls the public Drive folders, about 20 seconds):

```bash
pip install pillow numpy
python3 studio/build_catalog.py   # writes src/data/mees-catalog.json
python3 studio/make_thumbs.py     # writes public/mees/thumbs/*.webp
```
