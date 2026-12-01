---
name: 7MD Corporation
description: Tibeb on unbleached cotton. A muted Ethiopian woven world for a phased US–Ethiopia holding-company plan.
colors:
  forest: "#22392d"
  forest-deep: "#1a2d23"
  green: "#3f6b50"
  ochre: "#c39a4b"
  ochre-hover: "#d3ad62"
  ochre-ink: "#7f6123"
  madder: "#9a3f34"
  wood: "#6e4a2c"
  wood-light: "#7d5634"
  wood-shade: "#5a3b22"
  cotton: "#f3f1e9"
  cotton-2: "#e9e6d9"
  paper: "#fbfaf6"
  ink: "#1f2a23"
  muted: "#535e57"
  line: "#d3cfbf"
  on-forest: "#eef1ea"
  on-forest-2: "#bccabf"
  error-line: "#e7a79c"
  error-text: "#f2c1b8"
  scrim: "rgba(20,32,25,.88)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.5rem, 5.4vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  display-page:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.85rem, 3.4vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  share-figure:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.2rem, 4vw, 3.2rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  cloth-figure:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.4rem, 3vw, 2.4rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  numeral:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1
  statement:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.35rem, 2.6vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  figure:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.3rem, 2.2vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  pass-title:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.15rem, 1.8vw, 1.45rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  title-xl:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title-lg:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title-sm:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.6vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "\"tnum\""
  button:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.2
  body-sm:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 600
    lineHeight: 1.5
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    lineHeight: 1.5
  micro:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 700
    lineHeight: 1.4
rounded:
  hairline: "2px"
  sm: "3px"
  beam: "10px"
  full: "50%"
spacing:
  gutter: "clamp(20px, 4vw, 56px)"
  section: "clamp(64px, 9vw, 120px)"
  container: "1240px"
  container-wide: "1400px"
  row: "22px"
  stack: "12px"
  touch-target: "44px"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.on-forest}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "14px 22px"
  button-primary-hover:
    backgroundColor: "{colors.green}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.forest}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "14px 22px"
  button-line-hover:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.on-forest}"
  button-ochre:
    backgroundColor: "{colors.ochre}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "14px 22px"
  button-ochre-hover:
    backgroundColor: "{colors.ochre-hover}"
  button-disabled:
    backgroundColor: "transparent"
    textColor: "{colors.on-forest}"
    rounded: "{rounded.sm}"
    padding: "14px 22px"
  button-header:
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
  nav-link:
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  nav-link-hover:
    backgroundColor: "{colors.cotton-2}"
    textColor: "{colors.ink}"
  filter-segment:
    backgroundColor: "transparent"
    textColor: "{colors.forest}"
    typography: "{typography.ui}"
    padding: "10px 16px"
    height: "{spacing.touch-target}"
  filter-segment-active:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.on-forest}"
  cloth-legend-item:
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    padding: "6px 0"
  back-to-top:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.on-forest}"
    rounded: "{rounded.full}"
    size: "48px"
  lightbox-close:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: "{spacing.touch-target}"
  zoom-disc:
    textColor: "{colors.forest}"
    rounded: "{rounded.full}"
    size: "40px"
  status-label:
    textColor: "{colors.ochre-ink}"
    typography: "{typography.micro}"
    rounded: "{rounded.hairline}"
    padding: "2px 8px"
  brand-mark:
    backgroundColor: "{colors.forest}"
    rounded: "{rounded.sm}"
    size: "44px"
  brand-mark-footer:
    backgroundColor: "{colors.forest}"
    rounded: "{rounded.sm}"
    size: "40px"
  band:
    height: "18px"
  band-thin:
    height: "10px"
  band-wide:
    height: "32px"
---

# Design System: 7MD Corporation

## Overview

**Creative North Star: "The Cloth Still on the Loom"**

The site is a length of unbleached cotton with tibeb woven into it. Everything that is decided (funded phases, the two first sectors, the capital split) appears as woven cloth: forest ground carrying a band of ochre diamonds, madder chevrons and green zigzags. Everything still planned stays as bare warp: fine vertical forest lines on a pale cotton ground, or a dashed outline. The visitor reads the plan's sequence from the material itself, not from badges or labels.

The palette is the source artifact's green, gold and red on white cloth, deliberately muted: sage-forest instead of flag green, ochre instead of yellow gold, madder instead of scarlet, on a warm off-white instead of pure white. Density is calm and documentary: wide margins, ruled lists, generous section breathing room, tabular numbers. Structure comes from rules, bands and threads, never from boxes floating on a background.

Type pairs a characterful grotesque (Bricolage Grotesque, tight and heavy at display sizes) with a civic, plain-spoken sans (Public Sans) for reading. Reveals have one grammar: weaving. Cloth (bands, passes, the allocation cloth, the mark's tibeb) is laid down left-to-right or top-to-bottom with a clip-path, as if a pass of the shuttle wove it; the text and blocks that sit on the cloth settle into place with a short rise. Interaction is quiet and material: a chosen share stays woven while the rest of the cloth falls back to bare warp; a filter unweaves the threads it is not about. Selection never fades text or lifts a stripe.

**Key Characteristics:**
- Tibeb bands are the only ornament and the primary divider; they edge the header, the contact block, the footer, statements, images and the allocation cloth.
- Woven versus bare warp encodes decided versus planned, everywhere it appears.
- Ruled lists and hairline columns instead of card grids.
- Forest is the structural ink; ochre, madder and green appear as thread colours and status accents, not as large fills (except in the allocation cloth, where they are data).
- Flat, square-ish surfaces (3px corners); circles only where an object is round by meaning (the loom beam, route markers, floating round controls).
- The brand mark is made of the same cloth: a forest tile, an ochre "7" and a tibeb band, so identity and world are one material.

## Colors

Muted tibeb thread colours on unbleached cotton, with forest as the dominant ink.

### Primary
- **Loom Forest** (forest): the structural colour. Primary buttons, heavy 1.5px top rules on lists and tables, the sector filter's outline and active segment, woven loom passes, the statement and contact grounds, the tibeb band's ground, the back-to-top button, the bare-warp thread lines (at 28–30% alpha).
- **Deep Forest** (forest-deep): footer ground only, one step darker than the contact block above it so the two dark fields read as separate cloths.

### Secondary
- **Sage Thread** (green): hover state for primary buttons, the second woven phase pass, the Agribusiness share of the allocation cloth, sector numerals, priority percentages, the allocation readout's amount, first ruled-list icons, caret and scrollbar thumb.

### Tertiary
- **Ochre Weft** (ochre): focus rings, the active-nav underline, the selected cloth-legend underline, the contact form's submit button, the Real Estate share of the allocation cloth, the route connector dashes, selection highlight (at 40%), the highlighted allocation table row (at 16%), the sector filter's matching-thread tint (at 13%).
- **Ochre Ink** (ochre-ink): the text-safe ochre. Status lines' info icon, phase numbers, the "starting first" thread status, sector position lines on page heads, illustrative-image labels.
- **Madder** (madder): the third thread. Numerals of woven (first-priority) sectors, Working Capital in the allocation cloth, every third ruled-list icon.
- **Loom Wood** (wood, wood-light, wood-shade): only the loom beams and the shuttle. The beam is a turned rod shaded top-to-bottom from wood-light through wood (at 60%) to wood-shade. Never a UI colour.

### Neutral
- **Unbleached Cotton** (cotton): page ground. At 70% (thread) over 18% (gaps) it is the bare-warp overlay laid on unselected allocation stripes.
- **Cotton Shade** (cotton-2): warp ground behind bare threads, image wells, nav hover, the scrollbar track.
- **Paper** (paper): raised quiet surfaces: the sticky header, alternate full-bleed sections, row hover on ruled links, form inputs on forest, the selected allocation stripe's inset ring, the lightbox close button, the zoom disc on images (at 92%).
- **Ink** (ink): body and heading text.
- **Muted Ink** (muted): secondary text, ledger terms, captions, nav at rest.
- **Rule** (line): hairline dividers between rows and columns.
- **On Forest / On Forest Soft** (on-forest, on-forest-2): primary and secondary text on forest grounds. On-forest at 55% is the outline of a disabled button on forest.
- **Pale Madder** (error-line, error-text): form errors on the forest contact block only. Error-line outlines the invalid field; error-text is the message. Both are madder lifted to read on forest; never use them on cotton.
- **Loom Night** (scrim): the lightbox backdrop, a near-black forest at 88%. The modal scrim for any future dialog. The same near-black at 25–35% is the shadow tint for the small round controls that sit over images.

### Named Rules
**The Thread Rule.** Ochre, madder and green are thread colours. They appear in narrow amounts (bands, numerals, icons, a 2–3px underline, a faint row tint) except where a chart makes them data. No section is ever filled with ochre or madder.

**The Woven-Means-Decided Rule.** A woven fill (forest or green with tibeb edges, or the tibeb-v pattern) marks something funded or starting first. Bare warp (fine vertical lines at forest 28–30% alpha over cotton-2, or a 1.5px dashed forest outline at 45%) marks what is planned for later. Never use the woven treatment for decoration on something undecided.

## Typography

**Display Font:** Bricolage Grotesque (with Trebuchet MS, sans-serif), self-hosted variable 200–800
**Body Font:** Public Sans (with system-ui, Segoe UI, sans-serif), self-hosted variable 100–900

**Character:** A warm, slightly quirky grotesque at heavy weights for the voice of the plan, set against a neutral government-grade sans for the plan's facts. Numbers are tabular throughout.

### Hierarchy
- **Display** (800, clamp 2.5–4.75rem, 1.06, -0.035em): the home H1, max 13ch.
- **Display Page** (800, clamp 2.4–4.25rem): the H1 on every section-page head; one step smaller because it shares the row with an illustration.
- **Headline** (700, clamp 1.85–2.75rem, 1.06, -0.025em): section H2s, paired with a muted paragraph in a two-column section head.
- **Share Figure** (800, clamp 2.2–3.2rem, 1, -0.03em, green): the percentage on a priority sector, with its dollar amount set beside it in 1rem 600 muted.
- **Cloth Figure** (800, clamp 1.4–2.4rem, 1, -0.03em): the percentage inside each allocation-cloth stripe.
- **Numeral** (800, 2rem; 1.4rem under 640px): thread numerals.
- **Statement** (500, clamp 1.35–2rem, 1.3): pull statements on forest, max 34ch.
- **Figure** (700, clamp 1.3–1.75rem, 1.15): ledger values.
- **Pass Title** (700, clamp 1.15–1.45rem, 1.15): titles on loom passes.
- **Title XL / LG / base / SM** (700; 1.6 / 1.4 / 1.2 / 1.05rem): H3s. XL heads the health feature and the two priority sectors; LG heads explore rows and vision/mission; base is every other H3; SM sits in the seven narrow thread columns and sets the logo wordmark.
- **Lead** (400, clamp 1.1–1.3rem, 1.55, muted): the paragraph under each H1, max 56ch.
- **Body** (400, 1.0625rem, 1.6): reading text, max 48–75ch. Steps to 1rem under 640px and 1.125rem at 1600px and up.
- **Button** (700, 1rem): button and form-field text.
- **Body Small** (400, 0.98rem, muted): supporting text in ruled lists and phase columns.
- **UI** (600, 0.92rem): controls and wayfinding: header button, filter segments, cloth stripes and legend, crumbs, position lines, figure captions, footer text.
- **Label** (600–700, 0.85rem, sentence case, no tracking): table heads, phase numbers, loom key, footer headings, prev/next captions, field errors.
- **Micro** (700, 0.8rem): outlined status labels.

### Named Rules
**The Sentence-Case Rule.** Labels are small, semibold and sentence case with zero letter-spacing. No uppercase tracked microcopy anywhere.

**The Figures-Speak-Display Rule.** Every money figure, percentage and numeral is set in Bricolage Grotesque at 700–800 with tabular numerals. Body copy never carries the plan's numbers at display weight.

## Layout

A single centred container (1240px max, 1400px at 1600px and up) with a fluid gutter (clamp 20–56px). Sections breathe with clamp(64px, 9vw, 120px) vertical padding; a "tight" section drops its top padding to chain related content. Section heads are a two-column grid (headline left, muted paragraph right, aligned to baseline end) collapsing to one column at 900px.

Grids are ruled, not gapped boxes: the four-cell ledger (three-cell variant), seven-column threads, four-column phases (three-column variant) and two-column ruled lists all hang from a 1.5px forest top rule and divide with 1px rule-colour hairlines. The home hero is asymmetric (1.2fr text / 1fr loom); page heads use 1.15fr text / 1fr illustration.

Breakpoints: 1600px (container widens to 1400px, body to 1.125rem), 1080px (threads to 4 columns, phases to 2), 900px (nav collapses to a drawer, all two-column heads and heroes stack, page-head art moves above the text at 16:8), 640px (everything single column; threads become rows with a 56px vertical strip on the left; the filter spans the full width; the cloth legend stacks; body drops to 1rem; the brand mark shrinks to 38px), 480px (the wordmark drops to "7MD" alone).

Touch: on devices without hover, the explore-row nudge and the priority image zoom are switched off, and every tap target on phones (filter segments, legend items, lightbox close) is at least 44px tall.

## Elevation & Depth

Content is flat. Depth is conveyed by cloth layering: forest fields edged with tibeb bands sit "on top of" the cotton ground, and paper sections lift subtly from cotton. Shadows exist only on things that physically float above the cloth, all in a soft forest tint: the wooden loom beam, the sticky header once content scrolls under it, the fixed back-to-top button, and the small round controls laid over images (the zoom disc and the lightbox close). The lightbox itself sits on a near-black forest scrim rather than a shadow. Selection is not elevation: a selected allocation stripe takes an inset paper ring and stays in the plane of the cloth. Likewise the footer mark's faint ochre ring (`0 0 0 1px rgba(195,154,75,.35)`) is an edge, not a lift.

### Shadow Vocabulary
- **Beam** (`box-shadow: 0 4px 10px rgba(34,57,45,.25)`): the loom beams only; it belongs to the wooden object.
- **Header scrolled** (`box-shadow: 0 6px 18px rgba(34,57,45,.1)`): added to the sticky header once the page has scrolled 8px, fading in over .3s.
- **Floating control** (`box-shadow: 0 6px 16px rgba(34,57,45,.3)`): the fixed back-to-top button.
- **Overlay control** (`box-shadow: 0 2px 8px rgba(20,32,25,.35)`; `.25` on the zoom disc): small round controls resting on an image, so they separate from any photograph beneath.

### Named Rules
**The Cloth-Not-Paper Rule.** No card shadows, no floating panels in content. If a surface needs separation, give it a tibeb edge, a forest top rule or a cotton/paper ground change. A shadow is earned only by something that actually hovers over the page.

## Shapes

Nearly square. Buttons, inputs, nav pills, the filter control and notices use a 3px corner; small outlined labels and focus rings use 2px. Images and illustration wells are square-cornered and carry a tibeb band along their bottom edge. Round shapes exist by meaning: the loom beam (10px, a turned wooden rod), the numbered route markers, and the floating round controls (back-to-top, lightbox close, the zoom disc on images). Rules are 1px hairlines (line colour) or 1.5px structural rules (forest); the bare-warp outline is 1.5px dashed.

## Components

### Buttons
- **Shape:** gently squared (3px), 1.5px border slot, 14px × 22px padding, Public Sans 700 at 1rem; 10px × 16px at 0.92rem in the header.
- **Primary:** forest ground, on-forest text; hover to sage green.
- **Line:** transparent with a 1.5px forest border and forest text; hover fills forest.
- **Ochre:** ochre ground with ink text, used for the submit action on forest grounds; hover lightens to ochre-hover.
- **Arrow:** a trailing 18px stroke arrow slides 3px right on hover with the house ease.
- **Disabled (on forest):** transparent fill, on-forest text, a 1.5px on-forest outline at 55%, not-allowed cursor. Used while the contact form is not yet connected, beside a 3px-cornered notice outlined in ochre at 60%.

### Sector Filter
A segmented control of three buttons (All seven, Starting first, Later phase) joined inside a 1.5px forest outline with 3px corners, divided by 1.5px forest rules. Segments are UI type in forest, 10px × 16px, at least 44px tall; the pressed segment fills forest with on-forest text. Full width with equal segments under 640px.
- **Matching threads** take a faint ochre tint (ochre at 13%) across the whole column.
- **Excluded threads unweave:** a woven strip fades away over .4s to the bare warp beneath; a bare strip's warp drops to 45%. Their H3 and numeral turn muted. Text opacity is never reduced, so excluded threads stay fully legible and the seven-column cloth keeps its shape.

### Inputs / Fields
- **Style:** paper fill, ink text, 1.5px transparent border, 3px corners, 12px × 14px padding, green caret; labels sit above in on-forest UI type. Fields live on the forest contact block.
- **Focus:** 3px ochre outline, 1px offset.
- **Error:** the field's border and outline turn error-line; the message below is error-text in Label type.

### Navigation
- **Style:** Public Sans 600, muted at rest, 8px × 12px with a 3px corner.
- **Hover:** cotton-2 fill, ink text. **Current:** ink text with a 3px ochre inset underline.
- **Header:** sticky, translucent paper (96%, 8px backdrop blur) over a hairline rule, with a thin tibeb band across its top edge (the selvedge); gains the header-scrolled shadow once the page moves.
- **Mobile (≤900px):** links hide; a compact primary Contact button and an outlined Menu button open a paper drawer of ruled links, the current one in green.
- **Brand lockup:** the woven mark (44px) beside an HTML wordmark; see Brand Mark below.
- **Back to top:** a 48px forest circle fixed 20px from the bottom-right corner (14px on phones), rising 12px into place once the reader is past 1.2 viewports.

### Brand Mark and Wordmark
The logo is the skyline mark the user chose on 2026-12-01 (logo concept "02"). It is redrawn as vector in `assets/mark.svg` and as inline SVG `.mark` (viewBox 0 0 100 106) in the header and footer. Six towers stand over a green arc. From left: two navy towers rising, the tallest navy tower with a cross-stitched tilet (ጥለት) panel, after the user's embroidery reference. On a 15-stitch-wide grid on cream, stepped diamonds tile the panel edge to edge from the slanted roof down to the base, offset by half a repeat so half-diamonds fill the sides. From the centre out each diamond has a yellow stitch, red, a navy cross, cream, red stitched dots, then yellow, orange and red bands, ending in a navy outline shared with its neighbours. Black from the reference is the logo's navy. The pattern is one SVG `<pattern id="tilet">` in each page's icon sprite `<defs>`, used by both header and footer marks; `assets/mark.svg` carries its own copy, then a gold tower, and two green towers stepping down. Each roof slants toward the centre peak. Tower bases follow the arc's curve with a small gap. The logo has its own colours, which appear nowhere else on the site: navy `#1c2b55`, gold `#c39a4b` (the site's ochre), green `#2f6a43`, and arc green `#2a5c3a`.
- **Header:** 52px tall mark (44px under 640px) with a 12px gap, then a stacked wordmark. Above is "7MD" in Bricolage Grotesque 800 at 1.6rem: the 7 navy, the M green, and the D gold `#b58a3c`, a touch deeper than the mark's gold so it holds on paper. Below is "CORPORATION" in Public Sans 600 at 0.6rem with 0.34em tracking, in navy. The old "United States and Ethiopia" subline is gone.
- **Footer:** on the deep-forest ground the navy would vanish, so the mark sits on a paper tile (3px corners, 6px padding). Beside it the wordmark turns light: 7 in on-forest, M in `#9cc5a6`, D in ochre, and "CORPORATION" in on-forest-2.
- **Favicon:** the same art on a paper tile with 14px corners, so it reads on dark tab bars.
- **Motion:** on load the arc weaves in left to right (.6s), then the towers rise from their bases left to right (scaleY, .7s each, staggered 70ms from .15s). This is only under `.motion`, and reduced motion shows the finished mark. See Woven Reveals.
- **Touch icon:** `assets/apple-touch-icon.png` (180×180) is the skyline mark on a full-bleed paper square, since iOS rounds the corners.
- **Share image:** `assets/og.png` (1200×630) is the Open Graph/Twitter preview on every page. It is cotton ground between two wide tibeb bands, with the skyline mark and stacked wordmark, the home H1 and the one-line description on the left. On the right is a seven-thread loom with the first two threads woven. It was rendered with headless Chrome from site assets only (fonts, `mark.svg`, `tibeb-wide.svg`, `tibeb-v.svg`). If the H1 changes, regenerate it.
- The wordmark is live HTML text, never an image. The supplied navy/blue "7MD and Ship" PNG (`assets/logo.png`) is retired by the user's choice and must not be used.

### Tibeb Band (signature)
Two repeating SVG bands on a forest ground. The standard band (ochre edge lines, ochre/madder diamonds, madder/green chevrons) runs at 10px (header selvedge), 12–18px (edges of woven passes, statements, images, the allocation cloth). The wide band (a doubled ochre-and-madder edge, a nested diamond, green-over-ochre zigzags and an ochre cross) runs at 32px only at the two big boundaries: above the contact block and the footer. It is the only ornament and the only decorative divider. The user tried cross-stitched bands on 2026-12-01 and reverted them, so the cross-stitch tilet lives only in the logo's tower.

### Loom (signature)
Two wooden beams framing a warp of fine vertical forest lines. Funded phases are woven passes (forest or green, 12px tibeb edges top and bottom, on-forest text); later phases are bare passes (dashed forest outline, text on a cotton-2 slip). On load a shuttle crosses each woven pass while it reveals left-to-right via clip-path, ease `cubic-bezier(.16,1,.3,1)`, ~1.1s, staggered 0.25s / 0.9s. Reduced motion shows the woven state directly.

### Threads (signature)
Seven columns hanging from a forest rule, each topped by a 150px strip: bare warp for later sectors, the vertical tibeb pattern on forest for the two first priorities, which weave downward on scroll into view. Numerals in the display face: green for later, madder for woven. A sector filter above can unweave either group.

### Allocation Cloth (signature, interactive)
The capital split as a single woven strip framed top and bottom by 16px tibeb bands: stripes flex to their percentages in green, ochre, madder and forest with 3px gaps. Every stripe carries a 135° weave sheen, 2px threads of white at 7% every 6px, which is part of the cloth's material, not a surface colour. Each stripe and each legend item is a toggle button.
- **At rest:** nothing is selected. The readout below the legend, a ruled row between hairlines, carries a muted hint telling the reader to select an area.
- **Selected (click or tap):** the stripe keeps its full weave and gains a 3px inset paper ring; it does not lift. Every other stripe takes a bare-warp overlay (cotton thread lines at 70% over 18%, 7px pitch) fading in over .3s, so the chosen share reads as the one still woven. The legend item gets a 2px ochre underline and turns bold, the matching table row tints ochre at 16%, and the readout shows the share name (display, 1.2rem), its amount in green and a muted description.
- **Clear:** pressing the selected stripe or legend item again clears the selection and restores the hint.
- **Hover and focus never select.** Focus draws a 3px paper outline inset 3px. Table rows only highlight; they are not controls.
- Under 640px the stripe labels hide, the legend stacks with 44px items, and the readout goes single column.

### Woven Reveals (motion)
Page-level motion is the user-chosen "woven reveals" level. It runs only when the root carries `.motion`, set by an inline script in `<head>` when `prefers-reduced-motion` is not `reduce` and the page is not under automation (`navigator.webdriver`); without it everything renders in its finished state. All reveals use the house ease (`--ease`, `cubic-bezier(.16,1,.3,1)`).
- **On load:** the logo's arc weaves in and its towers rise (above); the capital page-head cloth weaves left-to-right (1.1s, .25s delay). The loom's shuttle passes keep their own on-load weave (Loom, above).
- **Below the fold only:** `js/site.js` tags an element for reveal only when its top starts below 92% of the viewport height, so nothing visible on arrival is ever hidden. Each reveals once, at 12% visibility.
- **Rise (`.rv`):** section heads, ledgers, priority sectors, explore rows, vision/mission, features, screenshots, the route, the contact text and the threads fade in while rising 18px (opacity .7s, transform .8s).
- **Band draw (`.rv-band`):** tibeb bands in main and the footer draw left-to-right with a clip-path over 1.1s.
- **Weave (`.rv-w`):** the allocation cloth weaves over 1.2s (.15s delay) as its two frame bands draw (.9s; the lower one .3s later); phase strips weave in sequence, .9s each with .18s steps; a statement's two bands draw in from opposite ends (the lower one from the right, .15s later) while the quote rises 12px and fades in (.25s delay).
- **List stagger (`.rv-list`):** ruled-list items rise 14px and fade in, 60ms apart, capped at .3s from the sixth item on.
- **Between pages:** cross-document view transitions. The header holds still (`view-transition-name: site-top`); the old page fades out over .18s and the new page rises 10px and fades in over .5s.
- **Print** forces every revealed element visible (no opacity, transform or clip), and a `beforeprint` handler marks pending reveals as shown.

### Ruled Lists and Ledgers
Two-column lists of icon + title + muted text, each row ruled by a hairline under a forest top rule; icons rotate green / ochre-ink / madder. The ledger is a four-cell (or three-cell) definition list of key figures with hairline column dividers. Explore rows are full-width links with a small art thumbnail, which nudge 12px right with a paper fill on hover (not on touch).

### Image Lightbox
Used only where there are real screenshots to enlarge (the health page). Each zoomable image becomes an unstyled button with a zoom-in cursor and a 40px paper disc (92%) at its bottom-right corner, 12px in, carrying a forest expand icon and the overlay-control shadow. It opens a native modal dialog over the scrim: the image up to 82% of viewport height, an on-forest caption below, and a 44px paper circle close button inside the dialog at the top right (10px in), with the overlay-control shadow. Clicking the scrim also closes it.

### Status Line
The required plan disclaimer: an ochre-ink info icon beside muted Label-sized text, max 62ch, placed under the hero actions on every page.

## Do's and Don'ts

### Do:
- **Do** separate and edge major surfaces with the tibeb band (10px, 18px, or the 32px wide band at the contact and footer boundaries) or a 1.5px forest top rule.
- **Do** mark decided things as woven and planned things as bare warp, and keep that mapping consistent across loom, threads, phases and roadmap.
- **Do** set every money figure and percentage in Bricolage Grotesque with tabular numerals.
- **Do** use ochre-ink (not ochre) for any ochre text on cotton or paper.
- **Do** keep reveals woven: cloth draws in with a clip-path, content on it rises 10–18px and fades, all on the house ease `cubic-bezier(.16,1,.3,1)`; state changes stay short fades and small nudges. Gate page motion behind `.motion`, reveal only what starts below the fold, and show the finished state under reduced motion, automation and print.
- **Do** unweave rather than remove or fade when filtering or selecting: what is not chosen falls back to bare warp and muted headings while its text stays at full opacity, so the cloth keeps its shape and stays legible.
- **Do** make selection an explicit toggle (press to choose, press again to clear), starting from nothing selected with a hint; hover and focus never select.
- **Do** give every tap target at least 44px on touch screens and drop hover-only movement there.
- **Do** keep the status disclaimer visible near the top of every page.
- **Do** pick font sizes from the typography tokens; a near-miss size (0.88 for 0.85, 0.9 or 0.95 for 0.92) is drift, not a new step.

### Don't:
- **Don't** build card grids with shadows or rounded boxes; use ruled lists, bands and threads.
- **Don't** put a shadow on anything that does not actually float over the page.
- **Don't** hide anything visible on arrival behind a reveal, or animate page content without the `.motion` gate.
- **Don't** fill sections or large areas with ochre or madder outside a data chart.
- **Don't** use saturated flag green, yellow or red; the threads stay muted.
- **Don't** use pure white as a surface or text colour; on forest the lightest text is on-forest. The only white in the system is the 7% weave sheen on allocation stripes.
- **Don't** use uppercase tracked labels or eyebrow text above headings.
- **Don't** apply the woven treatment to a sector or phase that is not funded or starting first.
- **Don't** recolour or rasterise the skyline mark (beyond the light footer wordmark), set the wordmark as an image, or bring back the retired woven "7" mark or `assets/logo.png`.

## Dark theme (added 2026-12-01)

"Night cloth": the same tibeb world on a dark ground. Set by `data-theme="dark"` on `<html>` (system setting by default, header toggle remembers the visitor's choice; `client/public/assets/theme.js` applies it before paint). Page tokens flip: cotton `#121a15`, cotton-2 `#1c2620`, paper `#172019`, ink `#e6ebe4`, muted `#a3b0a7`, line `#2f3c34`, forest-deep `#0c120f`. Thread colours used as text or rules have `-ink` tokens that lift in dark: forest-ink `#c5d3c9`, green-ink `#8fc29f`, madder-ink `#e8998b`, ochre-ink `#dcb468`. Woven bands, cloth cells, coloured panels and illustrations keep their light-mode colours. The logo mark sits on a light tile (`tile`) in dark mode.
