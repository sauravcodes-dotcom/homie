---
name: HOMIE
description: Student housing network for USC, laid in brick and carved in stone. Find your place. Find your people.
colors:
  cardinal: "#990000"
  gold: "#ffcc00"
  cardinal-text: "#ff8a73"
  cardinal-text-day: "#990000"
  wall-night: "#130c0a"
  surface: "#1e1411"
  surface-2: "#2a1c17"
  ink: "#f4e9d8"
  ink-soft: "#cdb6a0"
  limestone: "#b3a089"
  limestone-edge: "#8a7863"
  carve-red: "#4c140b"
  on-stone: "#2a160e"
  on-stone-soft: "#523b2d"
  mortar: "#3b2620"
  brick-clay: "#8f2016"
  brick-dark: "#761812"
  brick-cream: "#f6e3cf"
  plaque-ink: "#2a1205"
  ok: "#f2c94c"
  warn: "#f2b552"
  bad: "#ff8a73"
  ashlar-day: "#e4ddd1"
  surface-day: "#f5f1ea"
  surface-2-day: "#ebe4d8"
  ink-day: "#20120d"
  ink-soft-day: "#5c4a3f"
  limestone-day: "#dcd2c1"
  limestone-edge-day: "#c8bba6"
  carve-red-day: "#6b1d10"
  mortar-day: "#c3b19b"
  ok-day: "#7a5a00"
  warn-day: "#8a5400"
  bad-day: "#a3241a"
typography:
  display:
    fontFamily: "Marcellus, 'Times New Roman', serif"
    fontSize: "clamp(2.1rem, 5.6vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "0.004em"
  inscription:
    fontFamily: "'Marcellus SC', 'Times New Roman', serif"
    fontSize: "clamp(1.5rem, 3.6vw, 3.1rem)"
    fontWeight: 400
    lineHeight: 1.18
    letterSpacing: "0.14em"
  headline:
    fontFamily: "'Marcellus SC', 'Times New Roman', serif"
    fontSize: "clamp(1.9rem, 4vw, 3.2rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "0.1em"
  title:
    fontFamily: "Marcellus, 'Times New Roman', serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.3
  price:
    fontFamily: "Marcellus, 'Times New Roman', serif"
    fontSize: "1.9rem"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'ss01', 'cv11'"
  lead:
    fontFamily: "'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 650
    lineHeight: 1.4
  chip:
    fontFamily: "'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 650
    lineHeight: 1.3
rounded:
  hairline: "2px"
  plaque: "3px"
  slab: "2px"
spacing:
  shell-inline: "16px"
  shell-inline-wide: "32px"
  slab-pad: "20px"
  brick-band: "40px"
  section: "96px"
  shell-max: "76rem"
components:
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.plaque-ink}"
    rounded: "{rounded.plaque}"
    padding: "0.72rem 1.2rem"
    typography: "{typography.label}"
  button-cardinal:
    backgroundColor: "{colors.cardinal}"
    textColor: "{colors.brick-cream}"
    rounded: "{rounded.plaque}"
    padding: "0.72rem 1.2rem"
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plaque}"
    padding: "0.72rem 1.2rem"
  button-sm:
    padding: "0.45rem 0.85rem"
    rounded: "{rounded.plaque}"
  card-slab:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.slab}"
    padding: "{spacing.slab-pad}"
  lintel:
    backgroundColor: "{colors.limestone}"
    textColor: "{colors.on-stone}"
  input:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plaque}"
    padding: "0.72rem 0.9rem"
  chip:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.plaque}"
    padding: "0.26rem 0.6rem"
    typography: "{typography.chip}"
  select-pill-on:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.plaque-ink}"
    rounded: "{rounded.plaque}"
    padding: "0.5rem 0.95rem"
  nav:
    backgroundColor: "{colors.brick-clay}"
    textColor: "{colors.brick-cream}"
    height: "64px"
---

# Design System: HOMIE

## Overview

**Creative North Star: "Campus Brick"**

The site is built the way the campus is built. The page ground is a masonry wall: shaded running-bond brick at night, pale limestone ashlar by day. Anything a student reads sits on dressed limestone or on stone slabs set into that wall, and anything carved (page titles, inscriptions, section headings) is cut into the stone in classical capitals. Brick carries the frame (nav, page headers, the home facade, bands between sections, the footer); stone carries the reading.

Night is the default theme, because students browse late. Day follows the system setting, or LA daylight when the person picks the LA clock option. Between the two, the materials stay the same and the light changes: lamp-lit brick and dark stone at night, sunlit brick and Indiana limestone by day. Cardinal and gold are the binding brand colors; gold appears as leaf on brick and as polished plaques, cardinal as fired clay and glazed tile.

Motion is masonry. Things are set down: a short drop that settles, staggered course by course. Nothing floats, drifts, blurs in or glows.

**Key Characteristics:**
- Running-bond brick drawn as crisp SVG geometry with tonal variance and visible mortar, never a photo texture.
- Limestone lintels with incised capitals for page titles; dentil rows under every cornice.
- Square-cut corners everywhere (2 to 3px) except true arches, which are always perfect semicircles.
- Buttons are bevelled gold or cardinal plaques; cards are stone slabs with a hairline of mortar.
- Glazed tile bands (cardinal, gold, stone diamonds) divide major sections.
- Masonry motion: drop-and-settle with a long-tail ease, content visible by default.

## Colors

Fired cardinal clay, gold leaf and warm limestone, lit by lamps at night and by sun by day.

### Primary
- **USC Cardinal** (cardinal): the fired brick red of the tile band, cardinal plaques, map price pins, match-factor bars and form accents (range, checkbox). Binding brand color.
- **Gold Leaf** (gold): gold plaques (primary buttons, selected pills, match score), gilt lettering on brick, stars, the nav's active sill, focus rings and text selection. Binding brand color.

### Secondary
- **Lamp-lit Cardinal Text** (cardinal-text): cardinal lifted to a readable coral for links and emphasis on the dark night ground; by day it returns to pure cardinal (cardinal-text-day).

### Neutral
- **Night Wall** (wall-night): the page ground under the shaded brick pattern at night.
- **Dark Stone** (surface) and **Deeper Stone** (surface-2): night slabs, and the recessed ground of inputs, chips and skeletons. Night slabs are dark dressed stone rather than pale limestone so long reading late at night stays comfortable; by day the same slabs become limestone (surface-day).
- **Parchment Ink** (ink) and **Weathered Ink** (ink-soft): body text and secondary text at night.
- **Limestone** (limestone) with **Limestone Edge** (limestone-edge): lintels, cornices, sills, the doorway surround, the wordmark keystone.
- **Incised Red** (carve-red): letters cut into lit limestone. By day it deepens slightly (carve-red-day).
- **Stone Ink** (on-stone) and **Stone Ink Soft** (on-stone-soft): working text that sits directly on a lintel.
- **Mortar** (mortar): joints of the page wall; brick bands use a lighter mortar (#a38c74 by day, #4a2c24 at night) set locally.
- **Clay** (brick-clay, brick-dark): the two ends of the six-tone brick range drawn in the running bond.
- **Cream on Brick** (brick-cream): every working text on brick (nav links, footer links, facade small print, doorway field).
- **Plaque Ink** (plaque-ink): dark brown text on gold plaques and selection.
- **Ashlar** (ashlar-day), **Sunlit Stone** (surface-day, surface-2-day), **Day Ink** (ink-day, ink-soft-day), **Day Limestone** (limestone-day, limestone-edge-day), **Day Mortar** (mortar-day): the day counterparts.
- **Status** (ok, warn, bad and their -day pairs): ok is a gold, warn an amber, bad a coral red. Status never uses green; the palette stays in fired-clay and gold.

### Named Rules
**The Two Metals Rule.** Gold leaf is for lettering on brick (`.gilt`, the wordmark, doorway label, wall prices). Letters cut into limestone are deep red infill (`.carved`), in both themes. Gold leaf does not read on lit stone, so it is never put there.

**The Plaque Rule.** Solid gold fills belong to plaques: the primary action on a surface, a selected pill, the match score. Gold as a page or section background is not used.

## Typography

**Display Font:** Marcellus (with Times New Roman, serif)
**Carved Font:** Marcellus SC (with Times New Roman, serif)
**Body Font:** Hanken Grotesk (with ui-sans-serif, system-ui)

**Character:** Marcellus is a flared Roman letter that reads as cut stone; its small-caps cut does the inscriptions. Hanken Grotesk is the plain working voice for everything people read, type and compare.

### Hierarchy
- **Display** (Marcellus 400, clamp(2.1rem, 5.6vw, 4.25rem), 1.04): page titles carved in the PageHeader lintel; also empty-state titles at 1.875rem.
- **Inscription** (Marcellus SC 400, clamp(1.5rem, 3.6vw, 3.1rem), 0.14em tracking, uppercase): the facade cornice. Smaller inscriptions (0.85 to 1.35rem, 0.16em) label doorways, the cornerstone, footer columns and the doorway search.
- **Headline** (Marcellus SC 400, clamp(1.9rem, 4vw, 3.2rem), 0.1em, uppercase): section headings set on the wall (`.wall-heading`): gold with a dark drop at night, incised red by day.
- **Title** (Marcellus 400, 1.125rem): panel titles inside slabs (fair price, rent check, risk).
- **Price** (Marcellus 400, 1.9rem on cards, 1.45rem gilt on wall bricks, line-height 1): rent, always set in the display face.
- **Body** (Hanken Grotesk 400, 1rem, 1.5) and **Lead** (1.125rem, 1.625, ink-soft, max about 42rem): working text and section intros.
- **Label** (Hanken Grotesk 650, 0.82rem): form labels; buttons use 650 at 0.93rem (0.84rem small).
- **Chip** (Hanken Grotesk 650, 0.76rem): status and metadata tags.

### Named Rules
**The One Weight Rule.** Marcellus and Marcellus SC have a single weight, 400. `font-synthesis: none` is set so the browser never fakes a bold; weight utilities on display text are ignored. Hierarchy in the stone comes from size, case and tracking.

**The Carved Capitals Rule.** Section headings on the wall are carved capitals (Marcellus SC, uppercase, 0.1em). Working sentences are never set in the carved face.

## Layout

Content sits in a centered shell (max 76rem, 16px side padding, 32px from 640px). Pages are stacked courses: a brick band with the lintel title, a dentil row, then the stone-floor content. Home sections breathe at 96px vertical; brick bands inside sections run 40 to 48px. Slabs pad 20px; listing cards pad 10px so the arched photo fills the stone.

The home facade is a three-column wall on desktop (listing bricks, a doorway up to 30rem wide, listing bricks), with alternate bricks stepped half a brick (20px) in or out like running bond. On phones the doorway goes full width and four bricks sit in a two-column course beneath it. Listing bricks hold a 13rem minimum width on desktop. A listing detail keeps its reading text (title, address, description, chips) together on one slab under the segmental-arched photo. Phones get a drawn SVG plan instead of the WebGL neighborhood scene. Breakpoints are Tailwind's defaults (640, 768, 1024, 1280px); the nav collapses to a stone drawer below 1024px.

## Elevation & Depth

Depth is physical: things are set into the wall or project slightly from it. Slabs are carved: light inset along the top and left edges, a dark 2px inset along the bottom, and a short, tight drop below; lintels add a soft shadow under the band; plaques are bevelled with an inner top light and inner bottom shade. Hover lifts a slab 3px and deepens its shadow. The only glow is lamp light: the warm radial wash across the top of brick.

### Shadow Vocabulary
- **Slab bevel** (`box-shadow: inset 0 1px 0 rgba(255,236,205,0.09), inset 1px 0 0 rgba(255,236,205,0.05), inset 0 -2px 0 rgba(0,0,0,0.25)`): the carved edge on every card, stacked on the slab drop.
- **Slab, night** (`box-shadow: 0 1px 0 rgba(255,236,205,0.05) inset, 0 14px 30px -22px rgba(0,0,0,0.9)`): every card's drop at night.
- **Slab, day** (`box-shadow: 0 1px 0 rgba(255,255,255,0.8) inset, 0 12px 26px -20px rgba(60,30,15,0.45)`).
- **Lintel** (`box-shadow: 0 1px 0 rgba(255,255,255,0.05) inset, 0 10px 24px -14px rgba(0,0,0,0.6)`): stone bands.
- **Gold plaque** (`box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), inset 0 -2px 0 rgba(130,86,0,0.35), 0 8px 18px -10px rgba(70,35,0,0.75)`).
- **Carved letter** (`text-shadow: 0 1px 0 rgba(255,240,220,0.35), 0 -1px 0 rgba(40,12,6,0.25)`): incision highlight.

### Named Rules
**The Lamp Light Rule.** Glow comes only from a light source in the world (the lamp wash on brick). Interface elements do not glow; hover and focus are shown by lift, border and the gold focus ring.

## Shapes

Square-cut masonry. Plaques, inputs, chips and pills are cut at 3px; slabs and tiny marks at 2px. Arches are the one curve: `.arch` is a true semicircle at any width (9999px top radius, 3px feet) for listing photos and the doorway; `.segmental` is a shallow arch (50% / 14%) for wide openings such as the listing detail photo. The wordmark sits in a trapezoid keystone, also used as the keystone over the doorway. Tear-off tabs have a perforated dashed edge. Dentils (18px stone, 10px gap) run under every lintel; the tile band is 18px of cardinal, gold and stone diamonds.

## Components

### Buttons
Bevelled plaques set in the wall.
- **Shape:** square-cut (3px).
- **Gold (primary):** vertical gold gradient (#ffd84a to #f0bb00), #b98d00 border, plaque-ink text, 0.72rem by 1.2rem, 650 weight.
- **Cardinal:** cardinal gradient (#a8150f to #860000), #5e0000 border, cream text.
- **Ghost:** translucent surface, line border; hover brings the border to gold and the fill to solid surface.
- **Press:** 1px down and 0.985 scale over 140ms. Disabled is 50% opacity.

### Chips
- **Style:** deeper-stone fill, hairline border, ink-soft text, 3px corners.
- **Variants:** gold, ok, warn, bad tint their fill at 14 to 16% and border at 40 to 45% of the status color. Over photos they sit on dark translucent clay.

### Cards / Containers
- **Corner Style:** 2px, a crisp cut stone edge.
- **Background:** surface under a visible fractal-noise grain (13% alpha), so the slab reads as dressed stone: dark at night, limestone by day.
- **Shadow Strategy:** carved bevel plus slab drop; interactive slabs lift 3px on hover with the border warming toward gold.
- **Border:** 1px line (mortar hairline).
- **Internal Padding:** 20px for panels, 10px for listing cards.

### Inputs / Fields
- **Style:** recessed into stone: deeper-stone fill, 1px line border, inset shadow, 3px corners.
- **Focus:** border to gold, plus a 3px gold ring at 28%.
- **Selected pills:** turn into gold plaques.

### Navigation
Set into the top course of brick (shaded so mortar never cuts through letters), 64px tall, on a 5px limestone sill. Links are cream at 85%, white on hover; the active link is gold with a gold sill that slides between links. The bar hides on scroll down and returns on scroll up. Below 1024px a limestone drawer drops down.

### Page Header (Lintel)
Each app page's title is carved into a limestone lintel set in a band of large brick, followed by a dentil row; the description sits below on the stone floor.

### Listing Card
A stone slab with an arched photo window (illustrated room when there is no photo), type chip over the photo, gold score plaque breaking the arch's foot, rent in the display face, and a dashed tear-off tab with the walk time.

### Wall Brick (home facade)
A listing laid as a single brick: clay gradient, gilt rent, a line under it (the neighborhood at rest; a gold fit reason such as "$150 under budget" once the search has text or a type), and a cream tear-off strip with walk minutes. Minimum width 13rem on desktop. Bricks re-lay themselves (drop 14px and settle, 50ms stagger) 320ms after typing stops.

## Do's and Don'ts

### Do:
- **Do** set page titles in a limestone lintel with incised red capitals, followed by dentils.
- **Do** use gold leaf (`#ffcc00` with a dark drop) for lettering on brick, and incised red for lettering on stone.
- **Do** keep corners at 3px (plaques, fields, chips) or 2px (slabs), and use a true semicircular arch for photos and openings.
- **Do** animate entrances as a short drop that settles (6 to 14px, cubic-bezier(0.16, 1, 0.3, 1), 0.38 to 0.5s), staggered left to right. Page and section reveals move position only, so content is visible before the animation runs; listing bricks may fade in with their drop.
- **Do** divide major home sections with the glazed tile band, and open the footer with it.
- **Do** set rent and scores in the display face, with tabular numerals for scores.

### Don't:
- **Don't** put gold-leaf lettering on lit limestone; it does not read.
- **Don't** set working text directly on unshaded brick; use the quiet (shaded) brick or put it on stone.
- **Don't** apply font-weight to Marcellus; it has one weight.
- **Don't** blur, scale up or float elements in, and never fade without a drop; masonry is set down, not conjured.
- **Don't** make interface elements glow; light comes only from the lamp wash on brick.
- **Don't** use pill or large-radius rounding on controls; the only curves are arches.
- **Don't** use USC logos, seals or trademarked marks.
