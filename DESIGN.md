---
name: "1 Milhão de Influencer"
description: "One creator-network identity across discovery, creation, purchase, learning and operation; archived example remains separate."
colors:
  cobalt: "#2544d8"
  cool-paper: "#f6f7fb"
  yellow: "#ffe24b"
  ink: "#161b26"
  white: "#ffffff"
  cobalt-hover: "#1832b8"
  yellow-hover: "#fff08a"
  reading-muted: "#586071"
  cobalt-reading: "#dce2ff"
  cobalt-inactive: "#c3ceff"
  cobalt-rule: "#6d82e7"
  footer-ground: "#151a27"
  footer-rule: "#3c4354"
  map-ground: "#10121a"
  focus-orange: "#de5c13"
  surface-tint: "#edf0ff"
  line: "#d5dbea"
  control-border: "#bdc7dd"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(62px, 6.9vw, 96px)"
    fontWeight: 650
    lineHeight: 1.03
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(40px, 4.7vw, 68px)"
    fontWeight: 650
    lineHeight: 1.08
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(32px, 3.1vw, 46px)"
    fontWeight: 650
    lineHeight: 1.12
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.55
  action:
    fontFamily: "Inter, sans-serif"
    fontSize: "14px"
    fontWeight: 650
    lineHeight: 1.45
  operation-title:
    fontFamily: "Archivo, sans-serif"
    fontSize: "36px"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  navigation:
    fontFamily: "Inter, sans-serif"
    fontSize: "13px"
    fontWeight: 550
    lineHeight: 1.55
rounded:
  control: "8px"
  panel: "12px"
  photo: "16px"
spacing:
  inline: "8px"
  compact: "12px"
  group: "20px"
  content: "24px"
  section: "105px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "12px 21px"
  home-action:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "14px 21px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-hover}"
  button-yellow:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "14px 21px"
  button-yellow-hover:
    backgroundColor: "{colors.yellow-hover}"
  button-secondary:
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: "12px 21px"
  button-secondary-hover:
    backgroundColor: "{colors.surface-tint}"
  button-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "13px 17px"
  input-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 14px"
  operation-panel:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  filter-chip-selected:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.white}"
    padding: "8px 14px"
  text-link:
    textColor: "{colors.ink}"
    padding: "9px 0"
  navigation:
    textColor: "{colors.ink}"
    typography: "{typography.navigation}"
  path-tab:
    textColor: "{colors.cobalt-inactive}"
  path-tab-selected:
    textColor: "{colors.white}"
  photo-card:
    rounded: "{rounded.photo}"
    height: "315px"
  faq-row:
    textColor: "{colors.ink}"
    padding: "22px 0"
  mobile-menu:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "13px 22px"
---

# Design System: 1 Milhão de Influencer

## Overview

**Creative North Star: "The Creator Contact Sheet"**

The product presents a creator network through people, broad lettering and clear working surfaces. Cool paper, cobalt, yellow and ink connect discovery, profile creation, map purchase, learning and account operation. On the homepage, substantial editorial photography illustrates ways of creating; it never stands in for registered members or testimonials.

The owner extended the approved homepage identity across the product on 9 December 2026. Shared styling is implemented in `src/app/brand.css`, the root layout and shared navigation; community, builder and tools retain their task-specific layouts. The homepage keeps its composition and coordinated photography. `/exemplos/inicio` remains the explicitly preserved cream/lime archive. Dark spatial maps and camera previews, actual social-platform colors and user-owned photographs or profile colors retain their functional meaning.

**Key Characteristics:**
- One paper/ink/cobalt/yellow identity connects the product.
- Broad Archivo headings pair with compact Inter reading copy and controls.
- Persuasion, exploration, operation and reading use different density within one brand.
- Thin rules, native forms, visible focus and restrained panels establish usable hierarchy.
- The homepage hero carries the orbit scene (owner request, 15 December 2026); workspaces do not inherit that motion.

## Colors

Cool paper and ink anchor reading; cobalt and yellow form confident fields. The frontmatter owns the normative values.

### Primary
- **Creator Cobalt:** primary actions, community field, emphasized heading words and pixel geometry.
- **Cobalt Hover:** deeper primary-action hover.

### Secondary
- **Network Yellow:** mark, actions within cobalt/dark fields, brand section, small highlights and text selection.
- **Yellow Hover:** lighter yellow-action hover.

### Tertiary
- **Focus Orange:** keyboard outline, not a decorative accent.

### Neutral
- **Cool Paper / White / Ink:** reading grounds, photo captions, menu surfaces, default text and reversed field text.
- **Reading Muted:** repeated secondary copy on light grounds.
- **Cobalt Reading / Cobalt Inactive / Cobalt Rule:** field-tinted copy, unselected tabs and separators.
- **Footer Ground / Footer Rule:** final dark field and dividers.
- **Surface Tint / Line / Control Border:** pale cobalt support fields, neutral separators and form outlines reused across operations, purchase, builder and community.
- **Map Ground:** the homepage wrapper; dark map internals and camera previews remain functional surfaces, not an alternate platform theme.

Semantic success, warning and error treatments remain tied to state. Social-platform colors, niche colors and personal profile choices are content/data colors; they do not expand the global brand palette.

**The Cobalt Field Rule.** Cobalt can carry the homepage community field and public-community emphasis band as well as a primary action; yellow provides the contrasting action on those fields. Accent color is structural in this world.

## Typography

**Display Font:** Archivo, with sans-serif fallback; loaded in the root layout by `next/font/google`.
**Body Font:** Inter, with sans-serif fallback; inherited from the existing root layout.

Broad, assertive display forms meet compact reading text. Headings use balanced wrapping. The frontmatter records representative roles, not a requirement to force every heading to one size.

- **Display:** the hero role, capped at 96px. At 1150px and below: 7.1vw; at 800px: `clamp(52px, 9vw, 72px)`; at 540px: `clamp(41px, 10.8vw, 58px)` with line-height 1.08.
- **Headline:** community statement; other section-heading clamp bounds range from 34–62px according to content.
- **Title:** community tab-panel heading; the compact map story uses 24px / 1.2, increasing to 25px on phones.
- **Body:** recurring 14px / 1.8 copy. Hero introduction uses 15px / 1.65; supporting text ranges from 12–14px. Observed compact measures are roughly 30–54ch, with FAQ answers up to 65ch.
- **Label / Navigation:** homepage action text uses the label role; desktop navigation has its own lighter role. Shared header action text is 12px, with weight 650 on the outlined start action. Supplementary notes use 9–11px without replacing the main offer.

- **Operation titles:** fixed sizes support task recognition: community 36px / 1.15 (30px on phones), tools 34px / 1.2, builder 44px / 1.1 (34px on phones), and purchase/market 48px / 1.08-1.1 (34px on phones). These local roles do not inherit the homepage hero clamp.
- **Read mode:** articles use a contained measure, 14-15px body copy and generous line-height; privacy caps its container at 780px with 15px / 1.8 copy. Community lessons use a 72ch article and 15px / 1.85 copy. Reading metadata follows the title.
- **Working controls:** the shared action role is 14px / 1.45 at weight 650; community uses a compact 13px variant. Main form values are 14-15px. Small metadata is supplementary.
- **Authentication title:** Clerk's inner form title explicitly uses Archivo, weight 650, ordinary title casing and 22px / 1.25; it does not inherit the archived Bebas family from earlier global declarations.

**The Heading Voice Rule.** Use Archivo for broad page/display headings and Inter for reading copy, controls and compact working subheadings. Preserve the tightly set heading character without tracking below -0.04em. The archived example retains its established type.

## Layout

One identity supports different tasks. The shared header serves the homepage, audience pages, tools and working routes with one yellow 1M mark, paper background, fine rule and Inter links. Its centered inner frame has a maximum width (1540px), desktop minimum height (106px) and side padding (4.5%); the homepage variant uses a minimum height (110px) and a transparent bottom rule. The header adds its 1px border outside those inner heights. At 1350px, gaps and control padding tighten. At 1100px, contextual desktop links move into the full menu while common links remain. At 900px, the header forms two rows: mark and actions above the labelled audience switch; the full menu carries navigation. At 360px, side padding becomes 20px and gaps tighten without removing the audience choice.

Operate routes keep usable fixed-size titles and native forms. Purchase uses a 1120px container with a 750px working column and 280px explanatory aside, stacking at 850px. Builder uses a 1170px shell, form/preview columns and a sticky preview, stacking at 800px. Community uses a 1440px frame with a 235px contextual sidebar; its narrow-screen layout preserves access to local navigation and lets tables scroll inside their own region. Tools use their existing 250px sidebar/work area. Reading pages keep contained text rather than stretching legal or lesson prose across a dashboard grid.

The following choreography is specific to the homepage and remains pinned by the owner; it is not the layout template for every route.

Homepage header and hero share a centered maximum width (1540px) and desktop side padding (4.5%). Lower fields use `max(4.5%, calc((100% - 1400px) / 2))` side padding. Most section entries use the generous section-spacing token; brand and footer use 90px and 70px entries. Gaps recur around 8px, 12px, 20px and 24px, with percent gaps and larger compositional values retained where observed.

Since 15 December 2026 (owner request) the hero is centered: a two-line title, a short introduction (16px, 44ch) and two pill actions, an ink "Garantir meu lugar" that leads to the map and a white "Garantir meu link na bio" with a yellow icon disc that leads to `/criar`. The orbit scene (`src/components/ui/orbit-cards-hero.tsx`) follows and rises under the title through `--oh-pull` (236 on desktop), so its side cards flank the headline. The map is the second section, immediately after the hero. Since 16 December 2026 its heading is the title alone ("Um milhão de pixels." / cobalt "Seu lugar para sempre."), with no paragraph or link: its words light up one by one as it rises through the viewport (Text Reveal adapted from Magic UI in `src/components/ui/text-reveal.tsx`, no extra scroll height; reduced motion shows it lit). Below the heading, the dark field spans the viewport without a sidebar, while the complete square canvas remains available through ordinary page scrolling. Compact pricing, real availability and an action sit below it. Header navigation and the hero-bottom link lead to this map section. Community uses three tabs over two equal copy/photo columns, brands equal columns and FAQ a 0.8fr / 1.2fr split. Fine rules divide rows without putting all content into cards.

Since 16 December 2026 (owner request, inspired by the scroll of venturaweb.com.br) a cobalt scroll ribbon (`src/components/ui/scroll-ribbon.tsx`, 28px stroke, a yellow pixel at its tip) draws itself as the page scrolls on desktop (1000px and up). It leaves the "Explore o mapa" arrow, passes beside the map title, dives under the map, runs down the right margin, crosses the gap between the Ferramentas columns and the gap between the FAQ columns. The map, community, brands and footer sit above it (z-index 2), so it seems to weave under them. Its route is measured from the DOM in `ribbonRoute` (`CreatorHome.tsx`) and must only cross empty areas; after changing section order or column layout, check every width from 1000 to 1920. It is hidden on phones and drawn complete, without motion, under reduced motion. The Ferramentas and FAQ titles also use Text Reveal, so the page reads with the same word-by-word rhythm.

Responsive thresholds are 1150px, 800px and 540px, plus the 999px orbit-scene crop. At 800px the hero stacks; the below-map story spans a row above its availability and action. Up to 999px the orbit scene shows a centered crop of the portrait and ring; side cards, connecting lines, corner notes and the badge hide. At 540px the two hero pills stack (up to 340px wide); the map story, community, brands and FAQ also stack. The map field stays full width at every breakpoint; lower text padding is usually 6%, with section entry around 50–58px. Section anchor margins are 25px; the map wrapper uses 24px.

## Elevation & Depth

Flat fields, white panels and fine rules provide most structure. Depth belongs to photography and temporary overlays rather than every card. Spatial maps retain their internal overlays for selection and inspection.

- **Photo lift:** `0 12px 22px #172e6212`.
- **Menu overlay:** `0 18px 35px #172e6226`.
- **Consent overlay:** `0 12px 30px #172e621a`.

**The Soft Depth Rule.** Use soft depth for photographic frames and temporary navigation/consent overlays. Ordinary work panels, sections, tabs and FAQ rows rely on flat color and fine rules. Both the authentication card and its outer provider wrapper have no shadow.

Homepage-only motion: the hero orbit scene is a fixed 1440×781 stage scaled to its container. Fourteen panels, each sliced into strips of at most 3.4 degrees, sit on a 339px cylinder tilted by rotateX(15.7deg) rotateZ(-2.8deg) under 1980px perspective. requestAnimationFrame turns it once every 46s and pauses it off-screen (IntersectionObserver); faces turned away show as blank glass. Side cards float, connecting lines pulse and the badge text circles every 22s. Reduced motion, automated browsers (`navigator.webdriver`) and `?still` render it still at its starting angle. The scene adapts the 21st.dev orbit-cards-hero the owner supplied; its embedded fonts and images were not used. Title entrances retain `expo.out`; the community statement reads from a cobalt tint into white.

The former photographic band (replaced on 15 December 2026) used 1200px perspective and resolves from 20 degrees on the X axis / 0.9 scale on desktop, or 10 degrees / 0.94 scale at widths up to 800px, to a level, full-size composition. One reversible, linear scroll scene runs from scroll 0 through 40% of viewport height, clamped to 250–400px (scrub 0.35). Frames retain 900px perspective and start at rotations of -14, 9, -11 and 14 degrees. Desktop horizontal starts are +24, -16, +16 and +48px, preserving the band note; phone starts span -20 to +20px. Vertical starts alternate -44/+44px on desktop and -24/+18px on phones. Frames settle at zero horizontal/vertical translation and rotation, with alternating +5%/-8% vertical offsets. Cropped images share that scene, moving from -3% to +3% vertically while scaling from 1.12 to 1.04. A separate inner arrival layer moves 36px on desktop or 20px on phones and removes a 24% bottom crop (0.85s `expo.out`, index × 0.07s delay), once the band enters at the viewport's 95% line, then clears its transform and crop. Fine pointers alone retain bounded inner-surface tilt (approximately ±6 degrees) with 0.6s `power3.out` recovery. Title entrances retain `expo.out`; the community statement reads from a cobalt tint into white. These coordinated GSAP adaptations follow the 21st.dev Container Scroll Animation and Zoom Parallax references recorded in `.impeccable/home-redesign-sources.md`.

The map reveal clips only two decorative white edge masks (4.5% wide, scrub 0.5). The canvas and its containing geometry stay untransformed and unclipped by authored scroll motion, preserving pointer coordinates and the mobile fixed selection panel. Reduced-motion preferences disable authored GSAP behavior, CSS animation and transitions; the decorative masks remain hidden and the map stays fully open.

## Shapes

Controls and form fields use the gently rounded control radius; shared work panels, mark and menu use the panel radius, and photographic frames use the photo radius. Filter chips retain their observed pill silhouette; statuses and ruled learning rows need not become rounded cards. Builder preview/reading callouts also use 16px corners without making that the standard work-panel radius. Phone frames adapt to 11px. The tab-stage photograph uses 14px corners; its caption uses 9px. These are component forms, not a requirement to round every container.

Photographs stay rectangular with ordinary cropping. Since 16 December 2026 the hero center is a cut-out portrait with no background: black and white, with only the brown irises kept in color. The ring passes behind and in front of the head, and the shoulders fade out toward the base of the scene. A circular yellow badge (116px on the 1440 stage) with circling text leads to the community and hides at 999px and below. Precise square pixel geometry remains in the mark and map motifs.

## Components

### Buttons

Compact, confident controls share cobalt/white primary and neutral outlined secondary treatments. The common action uses 12px by 21px padding, a 46px minimum height and the action type role. Secondary hover adds surface tint with a cobalt border. Disabled controls lower opacity and retain their actual unavailable state. Community and market actions keep local 46-48px working heights and compact padding. State transitions are brief color/border changes (0.16-0.18s ease-out); operating controls do not inherit the photographic montage.

Homepage actions retain 14px by 21px padding and a 52px minimum height, with a Lucide up-right arrow across a 24px gap. Yellow/ink actions contrast with cobalt and dark fields. Hover changes fill, lifts 2px and shifts the arrow 2px right/up over 0.22s. The hero uses pill actions instead (52px minimum height, 14px label): ink with a right arrow that turns cobalt on hover, and white with a yellow icon disc. Header/text actions retain their local outlined/ruled forms. Shared keyboard focus is a 3px orange outline with 3px offset; homepage focus keeps its 5px offset.

### Navigation

The shared responsive header keeps O mapa and Ferramentas grátis as common destinations. A visible Comece aqui label introduces pill-shaped Creator/Empresa links to their own audience pages; the active audience uses cobalt/white. Compact Inter navigation retains the current-page cobalt underline. Each audience adds its own Plataforma disclosure, Como funciona anchor, Entrar destination and outlined start action. The neutral homepage presents role choices for Começar and Entrar.

The 44px menu button becomes available when contextual navigation collapses. White, ruled popovers use the panel radius, menu shadow, bounded height and internal scrolling. Menus close on link/route navigation, outside pointer input and Escape; Escape restores focus to the opening trigger. The selected audience is a session-only navigation preference on shared pages; known audience routes override it, the homepage stays neutral, and unavailable storage is safe. Navigation preference does not grant account permissions.

The same header serves the homepage and tools. Tools retain a subordinate task toolbar with a section icon/title and local shortcuts, without a second 1M mark. Contextual account/community navigation remains below the shared header. Public creator-owned pages retain their own presentation and archived examples retain their existing navigation. No route should display a duplicate platform mark merely to repeat the brand.

### Inputs / Fields

White fields use ink values, muted placeholders, a neutral border and the control radius. The shared field uses 12px by 14px padding and a 46px minimum height; builder, community and market forms retain close native variants. Cobalt marks caret, checked state and focused field borders; the orange keyboard outline remains visible. Labels stay attached to their input, help/error copy stays beside the relevant field, and select/checkbox/radio controls preserve native behavior. Errors and notices use readable semantic foreground/background pairs rather than a second brand accent.

### Icons

Platform-owned tools, form callouts, category illustrations and empty states use the existing Lucide/SVG drawing language. User-authored link emojis remain profile content and are preserved; they do not become platform control icons.

### Chips / Filters

Dicas category filters use small pill controls: cobalt/white when selected, neutral outline and muted text otherwise, with a cobalt hover border and pressed-state semantics on category choices. Form multi-select choices use rounded rectangular native-checkbox labels with pale cobalt checked backgrounds. Status labels communicate actual state; they are not decorative categories.

### Cards / Containers

Shared operation panels are white with a thin neutral rule and the panel radius, normally flat at rest. Builder/market cards use 28px interior padding, reducing to 22px on small screens. Community uses ruled rows, sections and task grids rather than wrapping every item in a card. The layout keeps real empty states, actual counts and an appropriate next action.

### Orbit Scene

The homepage ring keeps the reference's two layers (fourteen panels). The upper layer (y near -58) crosses the forehead and hair; the lower layer (y 128 and below) crosses cheeks and mouth. The gap between them sits on the portrait's eye line, so no panel covers the colored eyes during a full turn. Panels are cards for real 1M features (pixel, free page, proposals, media kit, ranking, community, UGC videos), cropped editorial photographs, a deep gradient and blank glass. The ring center is 729/550 on the stage with perspective origin 907/608. After changing panels, the ring or the portrait, measure a full turn again. Photographs are not profile cards or links and never stand in for members; the scene carries no member counts or testimonials. Two floating side cards state the map promise ("Apareça para sempre." / "Para empresas e novos seguidores." — visibility, never a promise of followers) and the free link in bio. A branch leaves each card's connector line to a small "Seu painel" chip (left: "Visitas e cliques"; right: "Propostas de marcas"), showing that the creator follows both in the panel. Chips only name features the panel really has. Every raster retains its verified origin in `.impeccable/home-redesign-sources.md`.

### Community Tabs

The homepage's three equal tabs sit between cobalt-tinted rules. Selected text is white with a 3px yellow indicator; inactive text is tinted. Minimum height is 68px, reducing to 64px on phones. A roving tab stop supports arrow keys, Home and End; the current panel refers to its active tab. Panel changes use a 0.4s entrance with a reduced-motion fallback. This signature belongs to the homepage, distinct from the operational community sidebar.

### FAQ Disclosure

Native `details`/`summary` homepage rows have fine separators, an 84px desktop minimum height and 22px vertical padding. The SVG plus rotates 45 degrees when expanded. Answers have generous line-height and a 65ch maximum measure. Phone rows retain an 83px minimum height.

### Pixel Map / Profile Preview

The homepage retains its full-width dark wrapper, toolbar and truthful empty state around shared `PixelGrid`, followed by compact pricing, real availability and an action. Canvas selection, filters, zoom and profile popups retain their actual data/geometry. Purchase keeps quantity/orientation/location controls and an explicitly illustrative enlarged selection preview. Dark map space makes tiny colored pixels legible; it does not license dark/gold purchase-form chrome. The builder preview updates from the local draft and labels itself illustrative; account/publication requirements remain explicit.

### Feedback / Loading / Consent

Not-found, loading and error pages use paper, ink, Archivo purpose headings and the common action pair. Loading exposes a status and hides decorative skeletons from assistive technology. Consent uses a compact white panel with fine rule, panel radius, brief explanatory copy and explicit choices. Authentication receives the shared paper/cobalt/form appearance, explicit Archivo form titles, flat provider card wrappers and Portuguese Clerk localization; no visual change bypasses an access gate.

## Do's and Don'ts

### Do:
- **Do** use one shared paper/ink/cobalt/yellow identity across the product while retaining each task's structure.
- **Do** let editorial photography and the real interactive map carry visual evidence.
- **Do** use the cobalt/yellow action pair according to the surrounding field.
- **Do** preserve keyboard focus, native forms, semantic tabs, disclosure and reduced-motion behavior.
- **Do** retain raster attribution and distinguish editorial imagery from actual profiles.
- **Do** keep the homepage hero's two pill actions (map place, free link in bio) and the full-width map as its second section.
- **Do** call the free creator page a "link na bio" in actions, with claim language adapted from link-in-bio tools: "Garantir meu link na bio" (primary), "Comece grátis" (secondary/closing), "Link na bio grátis" (menus and footers), "Tudo o que você cria. Em um link só." (headline). Never name a competitor's brand.
- **Do** preserve the explicitly archived example and functional map/camera/content-color exceptions.

### Don't:
- **Don't** give purchase, creation, community or account pages independent platform palettes or display faces.
- **Don't** apply the homepage's orbit scene or hero sizing to working forms and reading pages.
- **Don't** turn the old emoji feature-tile layout or glowing pricing funnel into reusable product patterns.
- **Don't** treat editorial photographs as members, endorsements, testimonials or campaign results.
- **Don't** replace real map records or truthful empty states with invented profiles or counts.
- **Don't** introduce labels above headings or emoji/glyph substitutes for the SVG icon system.
