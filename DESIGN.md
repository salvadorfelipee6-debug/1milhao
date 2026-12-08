---
name: "1 Milhão de Influencer - homepage"
description: "Homepage-only photographic creator network; existing operational and saved-example worlds remain separate."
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
  button-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "13px 17px"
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

# Design System: 1 Milhão de Influencer - Homepage

## Overview

**Creative North Star: "The Creator Contact Sheet"**

The homepage presents a creator network through people, bold lettering and a photographic contact sheet. Cool paper, large cobalt fields, yellow accents and ink type support a welcoming, direct voice. Editorial photography illustrates ways of creating; it never stands in for registered members or testimonials.

This system applies only to `/`, implemented by `src/components/home/CreatorHome.tsx` and `home.module.css`. The saved cream/lime example and operational pages retain their existing visual worlds. The shared interactive pixel grid is an embedded legacy surface, not a source of new homepage primitives.

**Key Characteristics:**
- People and substantial photographic frames carry the identity.
- Broad Archivo headings pair with compact Inter reading copy.
- Committed color fields, thin rules and precise controls establish hierarchy.
- Coordinated photographic scroll/tilt and a decorative map reveal respect reduced-motion preferences.
- Homepage-local scope preserves existing operational surfaces.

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
- **Map Ground:** the new wrapper only; internal pink, gold and dark map tokens remain legacy component styles.

**The Cobalt Field Rule.** Cobalt can carry a complete community field as well as a primary action; yellow provides the contrasting action on that field. Accent color is structural in this world.

## Typography

**Display Font:** Archivo, with sans-serif fallback; loaded on the homepage by `next/font/google`.
**Body Font:** Inter, with sans-serif fallback; inherited from the existing root layout.

Broad, assertive display forms meet compact reading text. Headings use balanced wrapping. The frontmatter records representative roles, not a requirement to force every heading to one size.

- **Display:** the hero role, capped at 96px. At 1150px and below: 7.1vw; at 800px: `clamp(52px, 9vw, 72px)`; at 540px: `clamp(41px, 10.8vw, 58px)` with line-height 1.08.
- **Headline:** community statement; other section-heading clamp bounds range from 34–62px according to content.
- **Title:** community tab-panel heading; the compact map story uses 24px / 1.2, increasing to 25px on phones.
- **Body:** recurring 14px / 1.8 copy. Hero introduction uses 15px / 1.65; supporting text ranges from 12–14px. Observed compact measures are roughly 30–54ch, with FAQ answers up to 65ch.
- **Label / Navigation:** action text uses the label role; desktop navigation has its own lighter role. Header outline text is 12px at weight 600. Supplementary notes use 9–11px without replacing the main offer.

**The Heading Voice Rule.** Use Archivo for homepage display and headings, Inter for reading copy and controls. Preserve the broad, tightly set heading character without tracking below -0.04em.

## Layout

Header and hero share a centered maximum width (1540px) and desktop side padding (4.5%). Lower fields use `max(4.5%, calc((100% - 1400px) / 2))` side padding. Most section entries use the generous section-spacing token; brand and footer use 90px and 70px entries. Gaps recur around 8px, 12px, 20px and 24px, with percent gaps and larger compositional values retained where observed.

Desktop pairs the flexible hero title with a 300px introduction column. A full-width strip of three equally weighted primary actions follows the title/introduction row before the four-photo band and its narrow note column. The map is the second section, immediately after the hero: its dark field spans the viewport without a sidebar, while the complete square canvas remains available through ordinary page scrolling. Compact pricing, real availability and an action sit below it. Header navigation and the hero-bottom link lead to this map section. Community uses three tabs over two equal copy/photo columns, brands equal columns and FAQ a 0.8fr / 1.2fr split. Fine rules divide rows without putting all content into cards.

Responsive thresholds are 1150px, 800px and 540px, plus a 1600px wide-photo adjustment. At 800px the menu replaces desktop navigation and the hero stacks; the below-map story spans a row above its availability and action. At 540px the three hero actions stack before photography; the map story, community, brands and FAQ also stack. The map field stays full width at every breakpoint; lower text padding is usually 6%, with section entry around 50–58px. The compact photo band intentionally extends beyond the text grid; text and controls remain contained. Photo captions hide at this smallest size. Section anchor margins are 25px; the map wrapper uses 24px.

## Elevation & Depth

Flat fields and fine rules provide most structure. Depth belongs to photography and overlaid mobile navigation. The embedded map retains its existing internal overlays outside this system.

- **Photo lift:** `0 12px 22px #172e6212`.
- **Menu overlay:** `0 18px 35px #172e6226`.

**The Soft Depth Rule.** Use soft, offset depth for photographic frames and the mobile menu. Ordinary sections, tabs and FAQ rows are organized with flat color and fine rules.

The photographic band uses 1200px perspective and unfolds from 12 degrees on the X axis and 0.96 scale to a level, full-size composition (scrub 0.7). Frames retain 900px perspective and initial rotations of -7, 4, -5 and 7 degrees, aligning to zero on scroll with alternating vertical offsets. Cropped images move from -3% to 3% vertically while scaling from 1.12 to 1.04. Fine pointers alone receive bounded tilt (approximately ±6 degrees) with 0.6s `power3.out` recovery. Already-visible title/frame entrances use `expo.out`; the community statement reads from a cobalt tint into white. These coordinated GSAP adaptations follow the 21st.dev Container Scroll Animation and Zoom Parallax references recorded in `.impeccable/home-redesign-sources.md`.

The map reveal clips only two decorative white edge masks (4.5% wide, scrub 0.5). The canvas and its containing geometry stay untransformed and unclipped by authored scroll motion, preserving pointer coordinates and the mobile fixed selection panel. Reduced-motion preferences disable authored GSAP behavior, CSS animation and transitions; the decorative masks remain hidden and the map stays fully open.

## Shapes

Controls use the gently rounded control radius; mark/menu use the panel radius and photo frames use the photo radius. Phone frames adapt to 11px. The tab-stage photograph uses 14px corners; its caption uses 9px. These are component forms, not a requirement to round every container.

Photographs stay rectangular with ordinary cropping. The embedded hero portrait uses 25% corners. A circular yellow invitation (97px desktop) is hidden below 800px. Precise square pixel geometry remains in the mark and map motifs.

## Components

### Buttons

Compact, confident and directional. Primary actions use cobalt/white; actions inside cobalt and the footer use yellow/ink. Both have 14px by 21px padding and a 52px minimum height, with a Lucide up-right arrow across a 24px gap. Hover changes fill, lifts 2px and shifts the arrow 2px right/up over 0.22s. These link actions have no extra authored active or disabled state.

The header action has a thin neutral outline, control radius and 13px by 17px padding; hover becomes white. Text actions use a fine bottom rule and 9px vertical padding. Keyboard focus uses a 3px orange outline with 5px offset.

### Navigation

Compact Inter links reveal a fine underline from the left over 0.22s. Below 800px a 44px menu control opens a white rounded overlay with ruled links, expanded-state semantics, link closure and Escape handling. The login link hides below 540px. This homepage owns its navigation; shared mobile navigation remains on other routes.

### Photographic Frames

Four individually rotated editorial frames use cropped images, soft depth and white inset captions with 10px padding. These are not profile cards or links. Pointer tilt and scroll alignment belong to one coordinated montage. Every raster retains its verified origin in `.impeccable/home-redesign-sources.md`.

### Community Tabs

Three equal tabs sit between cobalt-tinted rules. Selected text is white with a 3px yellow indicator; inactive text is tinted. Minimum height is 68px, reducing to 64px on phones. A roving tab stop supports arrow keys, Home and End; the current panel refers to its active tab. Panel changes use a 0.4s entrance with a reduced-motion fallback.

### FAQ Disclosure

Native `details`/`summary` rows have fine separators, an 84px desktop minimum height and 22px vertical padding. The SVG plus rotates 45 degrees when expanded. Answers have generous line-height and a 65ch maximum measure. Phone rows retain an 83px minimum height.

### Embedded Pixel Map

The homepage adds a full-width dark wrapper, toolbar and truthful empty state around shared `PixelGrid`, followed by compact pricing, real availability and an action. Real records, canvas selection, filters, zoom, purchase controls and profile popups retain legacy implementation. The homepage supplies a Lucide pointer for its instruction. Its internal dark/pink/gold chips and controls do not define homepage-wide primitives. No new homepage input or chip system is synthesized in the sidecar.

## Do's and Don'ts

### Do:
- **Do** keep these tokens scoped to the redesigned homepage and preserve each incumbent surface's visual authority.
- **Do** let editorial photography and the real interactive map carry visual evidence.
- **Do** use the cobalt/yellow action pair according to the surrounding field.
- **Do** preserve keyboard focus, semantic tabs, native disclosure and reduced-motion behavior.
- **Do** retain raster attribution and distinguish editorial imagery from actual profiles.

### Don't:
- **Don't** apply the homepage palette, Archivo face or rounded photo language to operational pages or the saved cream/lime example by default.
- **Don't** turn the old emoji feature-tile layout or glowing pricing funnel into reusable homepage patterns.
- **Don't** treat editorial photographs as members, endorsements, testimonials or campaign results.
- **Don't** replace real map records or its empty state with invented profiles or counts.
- **Don't** introduce labels above headings or emoji/glyph substitutes for the homepage's SVG icon system.
