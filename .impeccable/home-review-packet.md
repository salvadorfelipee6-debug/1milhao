# Homepage restoration — review input

Project: `C:/Users/Salvador/Documents/1milhao`.

Original user request: “so a parte da tela inicial precisa ser como era antes, somente essa parte,deixe esse que voce fez salvo de exemplo”. The supplied screenshot identifies the cream/lime homepage being saved as an example. The requested earlier homepage is available in Git at `e415d60:src/app/page.tsx`.

Direction contract: `.impeccable/surfaces/src-app-home.md`. This is a narrow restoration, not a redesign or new visual world. The old homepage file must equal `e415d60` exactly. Its existing dark/gold components, styles, wording, animation and auto-scroll are pinned and must remain unchanged. The example's rendered main markup must equal `3866b14:src/app/page.tsx`; only its title, robots metadata and exported function name differ. New route: `/exemplos/inicio`. Community and other routes remain unchanged.

There is no new approved comp or quality-bar card. The visual authorities are the exact existing sources above and the owner's screenshot, not generic style preferences. PRODUCT.md is legacy and DESIGN.md is absent; do not repair system drift during this task.

Craft floor: `C:/Users/Salvador/.agents/skills/impeccable/reference/craft-floor.md`.
Manual detector was run once against both changed TSX files: `.impeccable/home-detection.json` (no findings).

Required screenshots in `.impeccable/review/home/`, actual production-build pages, all unaltered rendered content:
- `home-desktop.png`, `example-desktop.png` (1440 × 1000).
- `home-mobile.png`, `example-mobile.png` (390 × 844).
- `home-user-1747.png`, `example-user-1747.png` (1747 × 924, matching the supplied browser content width).

Checks: `.impeccable/review/home/checks.json`. Exact original-source equality and saved-main-markup equality verified with Node. Production build and TypeScript verification. Browser checks test HTTP 200, real rendered headings, no document overflow or page errors, expected links/sections, saved example noindex, map anchor and the preserved mobile menu path into the community. No data writes or authentication changes.

Review boundary: read-only source, screenshots and evidence. Find material regressions caused by this restoration or failure to satisfy the user's exact scope. Do not propose redesign of pinned legacy components. Follow the shipped finish reviewer contract and return its five sections and disposition. Write report only to `.impeccable/home-finish-review.md`.
