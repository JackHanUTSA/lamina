---
name: LAMINA
description: Implemented carbon, clearcoat and aramid visual system for the rebuilt
  landing page.
colors:
  carbon: '#101214'
  panel: '#191c1e'
  raised: '#25292b'
  clear: '#eceef1'
  tow: '#b6babc'
  muted: '#a3a9ac'
  line: '#373c3f'
  gold: '#c8a94b'
  ink: '#181b1d'
  light-line: '#c5c9cc'
  light-muted: '#555d63'
typography:
  display:
    fontFamily: Archivo,Arial,sans-serif
    fontSize: clamp(60px,6.7vw,96px)
    fontWeight: 550
    lineHeight: 1.04
    letterSpacing: -.04em
  headline:
    fontFamily: Archivo,Arial,sans-serif
    fontSize: clamp(36px,4.4vw,64px)
    fontWeight: 550
    lineHeight: 1.04
    letterSpacing: -.04em
  title:
    fontFamily: Archivo,Arial,sans-serif
    fontSize: clamp(25px,2.4vw,36px)
    fontWeight: 550
    lineHeight: 1.04
    letterSpacing: -.025em
  body:
    fontFamily: Archivo,Arial,sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  lead:
    fontFamily: Archivo,Arial,sans-serif
    fontSize: 20px
    lineHeight: 1.55
  button:
    fontFamily: Archivo,Arial,sans-serif
    fontSize: 15px
    fontWeight: 550
    lineHeight: 1.4
  label:
    fontFamily: Archivo,Arial,sans-serif
    fontSize: 14px
  note:
    fontFamily: Archivo,Arial,sans-serif
    fontSize: 13px
    lineHeight: 1.6
rounded:
  control: 2px
spacing:
  control-y: 12px
  control-x: 20px
  field: 14px
  section: 112px
  section-mobile: 72px
  grid: 72px
  grid-compact: 40px
  grid-mobile: 32px
  gutter: 40px
  gutter-compact: 28px
  gutter-mobile: 20px
components:
  button-primary:
    backgroundColor: '{colors.clear}'
    textColor: '{colors.ink}'
    typography: '{typography.button}'
    rounded: '{rounded.control}'
    padding: 12px 20px
  button-primary-hover:
    backgroundColor: '{colors.gold}'
  button-secondary:
    backgroundColor: transparent
    textColor: '{colors.clear}'
    typography: '{typography.button}'
    rounded: '{rounded.control}'
    padding: 12px 20px
  button-secondary-hover:
    backgroundColor: '{colors.raised}'
  input:
    backgroundColor: '{colors.panel}'
    textColor: '{colors.clear}'
    rounded: '{rounded.control}'
    padding: 14px
    width: 100%
  view-chip:
    backgroundColor: transparent
    textColor: '{colors.light-muted}'
    rounded: '{rounded.control}'
    padding: 6px 14px
  view-chip-selected:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.clear}'
  product-stage:
    backgroundColor: '{colors.clear}'
    textColor: '{colors.ink}'
    height: 580px
  construction-panel:
    backgroundColor: '{colors.panel}'
---

# Design System: LAMINA

## Overview

**Creative North Star: "Carbon / clearcoat / aramid"**

Carbon-dark surfaces carry clearcoat-white type and quiet tow-grey supporting copy. A light product stage isolates the real cover visualization; aramid gold identifies interaction and reinforcement rather than filling the page. Archivo provides one coherent voice from large, tightly spaced headings to practical field labels.

This is an implementation inventory, not a proposed redesign or an official certification. Scope: `index.html`, `landing.css`, `landing.js`, `product-preview.js` and `fitment-brief.mjs`. Frontmatter tokens describe the rebuilt landing only; their source mapping and source hashes are recorded in `.impeccable/design.json`. Extracted spacing names describe observed literals, not a pre-existing CSS spacing-variable scale.

Documentation author: Hermes Agent (Nous Research), prepared for the LAMINA project. This documentation grants no new rights over project assets; existing asset and source licenses remain applicable. See `DESIGN-SOURCES.md`, `README.md` and `.impeccable/raster-provenance.json` for attribution and limitations. No new official design-system endorsement is implied.

**Key Characteristics:**
- Carbon, clearcoat, tow and aramid roles retained from the project identity.
- Flat, rule-separated surfaces; nearly square controls.
- Real shell photography and a photo-guided runtime 3D cover.
- Responsive two-column layouts with progressive enhancement.

## Colors

### Primary

Aramid gold (`gold`) is the interaction accent: selection, default focus, primary hover, schematic reinforcement, caret and bike-study progress. Links and buttons inside the light product stage use ink focus outlines instead. Primary action buttons rest in clearcoat white rather than gold.

### Neutral

- Carbon (`carbon`): page, header and motorcycle-stage ground.
- Panel (`panel`): construction section, inputs, brief output and film ground.
- Raised (`raised`): secondary-button hover only.
- Clearcoat (`clear`): headings, foreground and primary-button fill; also the light product stage.
- Tow (`tow`): body copy and secondary content; muted (`muted`) handles notes and labels.
- Dark rule (`line`): section and field boundaries. Ink (`ink`): text, selected chips and link/button focus outlines on the light stage.
- Light rule (`light-line`) and light muted (`light-muted`): stage dividers, inactive view controls and captions.

No tonal ramp is defined in the landing CSS; the sidecar does not synthesize one. Dark color-scheme is global, with a light override on the product stage. All primitive values above live in frontmatter, not a separately invented theme.

## Typography

Self-hosted variable Archivo (`fonts/Archivo-Variable.ttf`, supported weights 100–900, `font-display: swap`), with Arial and generic sans-serif fallbacks. The landing does not load the older JetBrains Mono or BarlowCondensed faces. Normal body weight is the browser default 400; heading weight is 550. There is no declared mathematical type-scale ratio.

- Display: responsive frontmatter size, tight tracking; at widths up to 1050px the hero uses 72px, then up to 760px uses 64px / 1.02.
- Headline: frontmatter clamp; 42px at widths up to 760px.
- Title: frontmatter clamp, with slightly looser tracking than display.
- Body: frontmatter role, paragraphs capped at 65ch; the hero lead is 20px / 1.55, capped at 29ch (18px and 28ch on mobile).
- Button: frontmatter role; header and form labels 14px, stage buttons 13px and stage captions 12px. Small notes are 13px / 1.6; figure captions 12px / 1.5.
- Wordmark text: 23px / 650 with .08em tracking; 20px on mobile. Preserve the existing mark rather than re-typesetting a replacement identity.

Headings balance text, allow word breaking and use zero minimum inline size to avoid grid overflow. Fitment brief output deliberately uses Archivo at 14px, not a new monospace system.

## Layout

Centered container: maximum 1280px; width is viewport minus twice the gutter. Gutters are 40px by default, 28px at max-width 1050px, 20px at max-width 760px. Section vertical padding is 112px, falling to 72px on mobile. These are exact implemented media boundaries, not generic framework breakpoints.

- Hero uses .85fr / 1.15fr columns, 48px gap, 660px minimum height and 40px block padding. At 1050px the gap becomes 28px; at 760px it stacks with a 36px gap and no minimum height. At min-width 1700px its minimum height is 760px.
- Shared editorial, product-detail, film and fitment grids use equal columns with 72px gaps. Construction uses 1.1fr / 1fr. Shared gaps become 40px at 1050px, then 32px with one-column stacking at 760px.
- Header is a normal-flow row, not a fixed overlay: 88px minimum height; mobile 72px minimum with 16px block padding and wrapping. Navigation has no invented desktop active-state indicator.
- Product stage heights: default 580px; min-width 1700px 640px; max-width 1050px 540px; max-width 760px 420px. Caption and controls remain below the render area.
- Top photograph is contained on a light plate (540px tall, 480px mobile). Underside uses a 720px cover crop on desktop; mobile switches to contained auto height, capped at 600px. Film uses contain in a 540px stage, 440px mobile.
- Form make/model and year remain paired on mobile (1.6fr / 1fr, 16px gap), versus desktop 1.8fr / 1fr, 20px gap. Brief action controls wrap.
- Bike study starts in a 420px fallback region. Ready state gives 360vh of scroll travel (300vh mobile) with a 100vh sticky stage. Failed state is 280px; its fallback is explicitly restored to flex and its canvas hidden, including failures after the ready class has been applied. Reduced motion replaces the ready region and sticky stage with a non-sticky 520px presentation.

## Elevation & Depth

Flat UI: no card drop-shadow vocabulary, blur layer or floating navigation. Depth comes from tonal planes, one-pixel rules, actual gloss photography and lit 3D. The view-picker hover uses only an inset one-pixel light-rule shadow. The hero renderer uses a neutral procedural environment, symmetric white directional lights, ACES tone mapping at .95 exposure and no automatic rotation; this is not a measured material calibration.

## Shapes

Controls have a minimal 2px corner radius. Editorial images and the product stage remain rectangular without an ornamental radius. Buttons and fields use one-pixel borders; dividers are one pixel. Line icons are 20px with 1.5 stroke, round caps and joins. The two-layer material SVG is a conceptual separation diagram, explicitly not an engineering cross-section or a declared ply count.

## Components

### Buttons and links

Primary: clearcoat fill, ink text; aramid hover. Secondary: transparent with dark rule, clearcoat text; raised hover with muted border. Both use frontmatter padding, 52px minimum height, 20px icon gap and 2px radius. Active state translates down 1px. Disabled buttons show half opacity and a wait cursor. Text links retain underlines; header navigation links remove them and brighten from tow to clearcoat on hover.

Button background, border and transform transitions take 180ms with `cubic-bezier(.16,1,.3,1)`. These transitions and CSS animation are disabled under reduced motion; anchor scrolling switches from smooth to auto. There are no scroll-reveal visibility gates on essential content.

### Navigation and accessibility defaults

A skip link appears on focus and targets the main landmark. Links, buttons, fields and focusable brief output receive a 3px aramid outline, offset 5px. Within the light product stage, links and buttons retain that width and offset but use ink outline color. Parent review reported approximately 14.8898:1 contrast for that ink outline against the light panel; this is a specific reported contrast measurement, not runtime verification by this documentation pass, complete WCAG conformance, certification or a comprehensive contrast audit. Inline decorative icons and duplicate logo artwork are hidden from assistive technology; informative photographs have descriptive alternative text.

On mobile JavaScript reveals a menu toggle, adds the enhanced class and collapses navigation until open. The button maintains `aria-expanded` and `aria-controls`; selecting a link closes it, and Escape closes it and returns focus to the toggle. Without JavaScript, navigation stays visible and the toggle stays hidden. The separate header viewer link hides below 1050px; other viewer links remain available.

### Product stage and view chips

Runtime Three.js loads the existing `model/tank-cover-smooth.glb`. The prior raster preview stays visible until model success, and remains the fallback on failure/no JavaScript; it is not a newly generated hero image. Status text uses `role="status"`. Angle, Top and Under are native buttons with `aria-pressed`; they are disabled until model load. Light-stage unselected chips are transparent with muted ink, selected chips invert to ink and clearcoat; hover adds the inset border. All stage buttons and links use ink focus outlines against the clearcoat panel. A native Full viewer link stays available.

Drag is optional: preset buttons provide a keyboard-operable alternative. The preview disables pan, zoom and damping, uses vertical touch panning and renders on interaction/resize, not continuous automatic motion. It refits each selected view to model bounds. The renderer caps device pixel ratio at 1.5. Do not replace or reshape the approved model geometry in site styling work.

### Evidence panels and specifications

Actual top/underside photographs, small captions, a rule-separated definition list and a three-step process list carry product evidence. Specification rows use .7fr / 1.3fr columns, 20px gap and 16px vertical padding. Construction uses a tonal panel rather than detached floating cards. The SVG material study is labeled as illustrative. Native video controls, no autoplay, `playsinline` and `preload="none"` keep the existing ten-second silent film optional.

### Fitment fields and local result

Visible enclosing labels, dark panel fill, clear text, 14px padding, one-pixel rule and 2px radius. Textarea resizes vertically. Make/model is required and capped at 100 characters; year is a required four-digit numeric-pattern string; notes cap at 1200 characters. Browser validity is used; whitespace-only make/model receives a custom validity message. No custom red error token exists.

Create is initially disabled and becomes enabled through JavaScript. Successful generation reveals a focusable, wrapping `pre`, calls `output.focus()`, then brings the result section to the start of the viewport with `result.scrollIntoView({block:'start',behavior:'instant'})`, and exposes Copy and Download text controls with live status. The result reveal uses an immediate scroll, not smooth motion or suppressed scrolling. Clipboard failure explains the download/manual-copy alternative. The brief is created locally: no order, request submission or business contact endpoint. Without JavaScript, explanatory manual instructions remain visible.

### Preserved viewer and motorcycle source boundary

`cover.html`, `cover.css` and `cover.js` are the unchanged separate viewer. It loads the legacy `styles.css`, not `landing.css`: its darker legacy carbon, font stacks, controls, lighting, orbit/zoom, optional slow rotation, two surface modes and camera presets are not redefined by this inventory. The landing's simpler hero controls must not be treated as a replacement API for that viewer. Cover GLBs remain existing, unmeasured photo-guided geometry.

The existing `bike.js` and `bike-model.js` provide the donor motorcycle study, not the real cover or compatibility evidence. Its scroll sequence assembles, explodes, approaches the tank, swaps selected bodywork to carbon and reassembles. Existing JavaScript samples reduced motion at startup and uses fixed progress .5; landing CSS removes the sticky scroll runway and hint. Its generic donor, ambientCG fabric maps and Poly Haven light probe retain their prior source notices in README. The landing only supplies container styling and honest framing; this document does not claim the bike renderer was rebuilt.

## Do's and Don'ts

### Do:
- Do use the source CSS custom properties for palette and shared layout values.
- Do retain real top and underside photographs and explicit visualization limits.
- Do provide native links, labeled controls, visible focus and non-WebGL alternatives.
- Do keep the separate cover viewer and existing bike source distinct from the rebuilt landing system.

### Don't:
- Don't interpret the schematic, donor bike or unmeasured cover mesh as fitment, structural or manufacturing evidence.
- Don't invent prices, compatibility, stock, certifications, measured dimensions or additional finish options.
- Don't introduce a new image-generation claim, prompt history or license grant for retained assets.
- Don't turn the new landing tokens into an instruction to restyle the preserved cover viewer.
