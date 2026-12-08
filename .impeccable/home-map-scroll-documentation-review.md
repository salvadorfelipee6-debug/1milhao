# Homepage map and scroll documentation review

Scope: the owner's full-width map and 21st.dev scroll-effect request extends the existing Creator Contact Sheet world. This pass updates only narrow descriptive prose in `DESIGN.md` and writes this report. It does not edit the UI.

Evidence checked: `src/components/home/CreatorHome.tsx`, `home.module.css`, the existing shared `src/components/grid/PixelGrid.tsx`, `PRODUCT.md`, `.impeccable/surfaces/src-app-home.md`, `.impeccable/home-redesign-sources.md`, `.impeccable/review/map-scroll/checks.json`, and `.impeccable/home-map-scroll-detection.json`.

The map is now the second section, immediately after the hero. Its dark field spans the viewport without a sales sidebar; its complete square canvas remains available through ordinary page scrolling. Pricing, real availability and the existing action follow the canvas. Header navigation and the hero-bottom link target the map. The below-map story adapts at 800px and stacks at 540px. The three equally weighted hero actions, community tabs and statement motion remain.

The photographic band now unfolds from 12 degrees and 0.96 scale to a level, full-size composition, with bounded image parallax inside the existing frames. The source ledger records 21st.dev Container Scroll Animation, the inspected official Aceternity implementation, and Zoom Parallax; this pass makes no independent claim of browsing those references. The map reveal clips only decorative white edge masks. Authored scroll motion leaves the canvas and its ancestors' geometry stable, and reduced motion keeps the masks hidden and the map fully open.

Preservation verified: DESIGN.md frontmatter and `.impeccable/design.json` are byte-for-byte unchanged. All eight canonical sections remain in their existing order. No token, primitive or raster asset was introduced; no sidecar or preview was regenerated. Sidecar SHA-256: `DABFC86189401293FD19C3AE6B2020E5CCB3D48A07F85941058F27D13E0D0D65`.

Validation: the implementation pass reports build and typecheck passed. The recorded checks pass at 360px (reduced motion), 390px, 768px, 1440px and 1759px: the map stage spans each viewport, the canvas remains square with no transform, and no page overflow or recorded errors occur. Desktop and mobile selection and zoom checks pass. The coordinating agent additionally reports verified second-section DOM order, changed scroll motion, static reduced-motion behavior, selection-button hit testing, zoom reset and keyboard tabs. The final scoped layout detector is empty (`[]`).

Final finish review: ship. The independent reviewer inspected all 12 captures, checks and source and found no visual or functional blocker in this delta. The full-square map height is an authorized adaptation and the empty state is truthful. The coordinating agent reconciled this verdict after the documentation handoff; the persisted review is `.impeccable/home-map-scroll-finish-review.md`.

Not canonized or repaired: legacy internal map tokens remain confined to the embedded component. No broader system cleanup or sidecar refresh was performed in this ordinary extension.
