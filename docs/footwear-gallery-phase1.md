# Footwear gallery — static approval gate

- Existing Next 15.5 / React 19 / Tailwind 4. Original SiteHeader, ShopFooter, order routes, product details and look builder retained.
- Data: business.ts (six live 1101 variants), house-catalogue.ts (four Genesis leather shades, one textile, two Saint Fold shades), footwear-orders.ts (server-side variant IDs).
- Prices match the brief: $550 / $420–550 / $450. Development 1212 links to the existing development page. Existing product URLs and #1101 and #faq preserved.
- OrderRequestForm posts to /api/preorders; that handler resolves available variants through footwearOrderById. No form or backend edits at this gate.
- Palette reuses #1c1a17, #f5f0e8 and #9b2930; white and soft gallery added locally. Existing Geist and Instrument Serif are inherited.
- Three right-facing stand-in illustrations were produced from the existing lateral product references. The Saint Fold is a newly generated opposite-side interpretation, never mirrored. Not release-approved photography. Check lettering, lace counts and material/panel fidelity against originals before launching; the supplied aligned-genesis folder was not available in the workspace.
- PNG alpha geometry enforced at build. Assets must remain under 180,000 bytes per browser export. 13-colorway assets and photo fidelity QA are later gates.
- Mobile: three model labels plus single horizontal snap stage; desktop: equal row. Links go to the existing product pages until stateful controls are approved.
- No selection logic, outfit data, form, First Light, sound or founder-copy change in Phase 1.
- No merge before founder visual approval. Design references are not finished production samples.
