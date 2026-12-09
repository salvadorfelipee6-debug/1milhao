---
version: 1
slug: "src-app-home"
primary_target: "src/app/page.tsx"
related_targets: ["src/components/home", "src/components/ui/MobileNav.tsx"]
---

# Homepage — a creator network in motion

Mode: Persuade. The owner requested a complete homepage redesign, replacing the restoration brief, then confirmed all three entry actions should be primary: community enrollment, a free link page and paid map space. Keep internal routes, the saved cream/lime example, actual map data and product terms intact.

## Direction contract

THESIS: A creator contact sheet becomes a network. Large photography and spatial composition replace the old emoji feature tiles and glowing pricing funnel.

OWN-WORLD: Cool white reading ground, cobalt fields, ink type and the incumbent yellow mark. Archivo's broad bold forms, small Inter reading copy, rounded photographic frames and precise outlined controls. People carry the imagery; stock photography never represents registered members or testimonials.

STORY: Choose an entry path, explore the real pixel map as the second section and main attraction, use the free creator tools, then see the community and preparation/profile/partnership paths or find creators as a brand. The map spans the viewport with no sales sidebar; pricing and real availability sit below it. Its entire square remains visible through ordinary page scrolling, without cropping the million-pixel grid into a narrow internal viewport. The owner explicitly reaffirmed that the paid space is permanent: one purchase from 1 pixel at R$ 0,99 per pixel, no recurring fee or renewal. No guaranteed campaigns, earnings or invented audience counts.

FIRST VIEWPORT: An oversized two-line title and side-column introduction lead into three equally weighted entry actions: join the community, build a link page or choose map space. The first two explicitly state free access; map space states R$ 0,99 per pixel. The photo fan bleeds across the content grid below. A portrait embedded in the headline links type to photography. On mobile, all three actions stack before the compact overlapping image band.

FORM: Code-led, working interactive homepage. Seven grounded directions were considered: creator magazine, collaboration festival, contact sheet, cultural circuit, studio session, record-label roster and short-video montage. The direction roll assigned candidate seven. SEED REFERENCE: seed: none (unavailable). The installed launcher emits raw keys only and does not implement public-reference validation; the reproduced output is retained locally at `.impeccable/review/redesign/seed-launcher.txt`, never shipped or committed. Chosen montage borrows the contact sheet's clarity. The user's ongoing instruction delegates execution through completion. The signature is a photographic fan gathering into alignment on scroll, plus pointer tilt; the community paths use an accessible tabbed stage. Real map remains a working selection canvas. No image comp is treated as approved.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Reference decisions

Reviewed 21st.dev's scroll-animation collection, React Bits Tilted Card/Scroll Stack and official GSAP React guidance. The Instagram reel could not be opened; no claim of watching it is made. GSAP coordinates motion with matchMedia, cleanup and reduced-motion fallback. References inform behavior, rather than being pasted as disconnected visual styles.

The owner subsequently made the map the homepage's main attraction and requested further 21st.dev scroll effects. The photographic band now unfolds in perspective with restrained image parallax, informed by Container Scroll Animation (Manu Arora) and Zoom Parallax (Shaban). A scroll-linked edge mask opens the map to full width. The canvas itself is never rotated, scaled or pinned by authored scroll motion, preserving pointer geometry and native zoom/selection. No smooth-scroll interception or new dependency is introduced. The focal sequence is the transition from the photographic creator montage to the real shared map; later sections retain their existing behavior. Reduced motion keeps the map fully open and photography static.

The 9 December extension preserves that composition and motion. Plain-language permanence copy appears in the introduction, map heading, sales row, FAQ and metadata. A calm ruled-link section after the map introduces the free idea-to-recording workflow at `/ferramentas`; the tool workspace has its own Operate brief. Homepage navigation exposes the tools and wraps at intermediate widths. The seven-video research and implementation decisions are recorded in `.impeccable/creator-tools-research.md`.

Catalog challengers were declined on audience identification and product clarity: indoor weather obscures the offer; streetwear quotation grammar labels a costume rather than creator workflow; acetate manual miscasts a community as documentation; desert sign program suggests lodging; laboratory counter makes metrics lead a human community; monochrome data field removes its human photography. Their discipline raises the montage respectively through committed color, unambiguous labels, clear navigation, legible actions, honest numbers and one coherent motion system.

## Site-wide identity scope clarification

The 9 December site-wide identity approval supersedes the earlier homepage-only brand boundary. Cool paper, ink, cobalt, yellow and Archivo/Inter now guide the whole product through the shared brand system. This does not move the homepage's three equally weighted entry actions, full-width second-section map, photographic direction or motion into other task layouts. The saved `/exemplos/inicio` remains exempt. See `site-wide-identity.md` and root `DESIGN.md`.
