---
version: 1
slug: audience-navigation
primary_target: src/components/ui/SiteHeader.tsx
related_targets: [src/components/ui/SiteHeader.module.css, src/components/home/CreatorHome.tsx, src/app/creators/page.tsx, src/app/marcas/page.tsx, src/components/creator-tools/CreatorStudio.tsx]
---

# Uma entrada, dois caminhos

Mode: Operate for navigation; existing marketing pages remain Persuade. Precisely requested extension inside the established 1M identity. The owner supplied screenshots of an audience switch and contextual navigation and requested top-level map/free tools, a clear creator/company starting choice, and a page/menu for each audience. No new identity, comp, asset or concept roll.

Thesis: decide who you are once, then see the actions that help you do your work. Keep O mapa and Ferramentas grátis as common destinations, with a labelled Creator/Empresa switch always available. Existing /creators and /marcas are the audience pages. Contextual Plataforma/Como funciona menus and role-specific start/sign-in actions lead into the actual existing features and workspaces. Never manufacture plans or agency features.

First viewport: one 1M mark, a visible Comece aqui audience switch, compact shared navigation and a purposeful start action. On phones, preserve the switch and collapse the detailed links into one keyboard-accessible menu. The same header serves home, entries and tools; tools retain a subordinate task toolbar. Public creator-owned pages and archived examples retain their existing exceptions. The home montage, full-width second map block and all existing business/authentication flows stay intact.

Behavior: links navigate to actual pages, not pretend tabs; the selected audience is visually explicit. Remember only the local navigation preference for shared pages, with safe storage failure. Known role routes override that preference. Menus close on route/link/outside click and Escape, restoring trigger focus for Escape. No animation sequence is added; ordinary brief state feedback only.

Quality bar: a newcomer can immediately choose Creator or Empresa, then find that area's page, features, process, login and actual starting action. Verify all role routes, shared links, start/login destinations, anchor scroll, keyboard/outside dismissal, remembered choice, storage-disabled fallback, no duplicate marks, mobile320/390 and desktop1440/1560/1880 without overflow. Preserve the approved photographic motion and stable map geometry. Finish with independent review and documentation.


## Verification

Verified on 13 December 2026 (America/Sao_Paulo). The final implementation keeps one common header on home, audience and tools routes, preserves the public-profile/archive exceptions, and uses the existing Creator and Empresa pages, actions and access gates. Session preference is only navigation state; known role routes override it and the homepage stays neutral.

The final browser report (`.impeccable/qa/audience-navigation-report.json`, 2026-12-14T00:20:24.982Z) contains 24 captures and 32 passing behavior cases with zero JavaScript errors or failures. The 24 individual captures cover home at 1440/1560/1880/390/320, creator/brand pages and their menus at 1440/390/320, tools at 1440/390/320, start choices at 1440/390/320 and neutral login choices at 1440. Contact sheets are indexes rather than replacement evidence.

Independent review found one material issue: same-path hash/logo/current-page links left menus open. The final header-level link handler resolves it; `navigation-hash-check.json` records four cases with zero open menus, including logo return to scroll 0. The independent final verdict is `ship` (`audience-navigation-verdict.md`). The final production build passed TypeScript and generated 78 routes.

`DESIGN.md` and the sidecar now describe the implemented shared header and responsive behavior. The self-contained native-disclosure preview was rendered and inspected at 1440/390/320; all three match viewport width without overflow. Global tokens, unrelated previews and embedded raster data were preserved. The known pre-existing home motion-mask documentation drift remains informational and outside this navigation extension. Full evidence and preservation checks are in `.impeccable/qa/audience-navigation-documentation.md`.
