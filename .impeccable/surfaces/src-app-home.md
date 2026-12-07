---
version: 1
slug: "src-app-home"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/exemplos/inicio/page.tsx"]
---

# Homepage restoration

Mode: Persuade.

The owner requested the previous homepage only, while keeping the new cream/lime homepage as an example. Restore `src/app/page.tsx` exactly from `e415d60`, using the existing dark/gold components unchanged. Preserve the newer page at `/exemplos/inicio` with noindex metadata. Its content and visual treatment remain intact.

Scope is limited to these two entry pages. The community, admin, enrollment, database, shared styles and navigation remain unchanged. The prior homepage is the pinned visual authority; do not redesign inherited components or change their behavior during this restoration.

Verify both entry pages at desktop and mobile sizes, working primary links and map anchors, and a public community smoke check. Build and typecheck must pass. Keep the saved example outside the sitemap.
