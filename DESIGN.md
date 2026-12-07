---
name: "Field Explorer's Ring-Bound Fieldbook"
description: "An airy three-ring engineering fieldbook theme for NotionNext uniting shipped software blueprints, glassine-mounted photography, and long-form technical essays."
colors:
  blueprint-cobalt: "#2b5c9e"
  blueprint-cobalt-hover: "#1f467c"
  blueprint-tint: "#f3f7fc"
  blueprint-line: "rgba(43, 92, 158, 0.22)"
  blueprint-grid: "rgba(43, 92, 158, 0.045)"
  terracotta-stamp: "#c96442"
  terracotta-seal-ink: "#944125"
  sage-linen-rim: "#e7e9e4"
  rim-seam: "#d5d9d1"
  cotton-paper: "#faf8f3"
  cotton-paper-soft: "#f4f1e8"
  glassine-coat: "color-mix(in srgb, #faf8f3 92%, transparent)"
  essay-wash: "color-mix(in srgb, #faf8f3 82%, transparent)"
  pine-ink: "#1e2421"
  sage-muted-ink: "#55605b"
  sage-subtle-ink: "#78837e"
  hairline-rule: "rgba(30, 36, 33, 0.10)"
  nickel-ring-metal: "#d6dad4"
  nickel-ring-stroke: "#838b82"
  nickel-ring-glint: "#f7f8f5"
  loupe-backdrop: "rgba(22, 30, 26, 0.38)"
  night-rim: "#121513"
  night-rim-seam: "#232925"
  night-paper: "#1b1f1c"
  night-paper-soft: "#222723"
  night-blueprint-bg: "#182230"
  night-ink: "#edf0ec"
  night-muted: "#a4afa9"
  night-subtle: "#7c8781"
  night-cobalt: "#78a9ff"
  night-cobalt-hover: "#a0c4ff"
  night-terracotta: "#e07b58"
  night-seal-ink: "#f29673"
  night-line: "rgba(237, 240, 236, 0.15)"
  night-blue-line: "rgba(120, 169, 255, 0.28)"
  night-grid: "rgba(120, 169, 255, 0.05)"
  night-ring-metal: "#5e6660"
  night-ring-stroke: "#8e968f"
  night-ring-glint: "#9da69f"
typography:
  mark:
    fontFamily: "'Archivo', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', sans-serif"
    fontSize: "clamp(2.15rem, 3.8vw, 3.4rem)"
    fontWeight: 700
    lineHeight: 0.88
    letterSpacing: "-0.04em"
  display:
    fontFamily: "'Archivo', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.3rem)"
    fontWeight: 600
    lineHeight: 1.19
    letterSpacing: "-0.02em"
  display-bio:
    fontFamily: "'Archivo', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', sans-serif"
    fontSize: "clamp(1.35rem, 2.1vw, 2.05rem)"
    fontWeight: 500
    lineHeight: 1.22
    letterSpacing: "-0.024em"
  headline:
    fontFamily: "'Archivo', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', sans-serif"
    fontSize: "clamp(1.45rem, 2.3vw, 2.15rem)"
    fontWeight: 600
    lineHeight: 1.19
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Archivo', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', sans-serif"
    fontSize: "1.13rem"
    fontWeight: 600
    lineHeight: 1.19
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'Source Serif 4', 'Noto Serif SC', 'Songti SC', Georgia, serif"
    fontSize: "clamp(1.06rem, 1.3vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.75
  body-compact:
    fontFamily: "'Source Serif 4', 'Noto Serif SC', 'Songti SC', Georgia, serif"
    fontSize: "0.94rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Archivo', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', sans-serif"
    fontSize: "0.88rem"
    fontWeight: 500
  chip:
    fontFamily: "'Archivo', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', sans-serif"
    fontSize: "0.73rem"
    fontWeight: 400
    lineHeight: 1.3
  stamp:
    fontFamily: "'Archivo', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', sans-serif"
    fontSize: "0.7rem"
    fontWeight: 600
    lineHeight: 1.3
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.78rem"
    fontWeight: 400
  mono-colophon:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.72rem"
    fontWeight: 400
    letterSpacing: "0.04em"
rounded:
  asset: "1px"
  card: "2px"
  control: "3px"
  panel: "4px"
  sheet: "5px"
  tab: "7px 9px 0 0"
  none: "0"
spacing:
  rim-y: "clamp(8px, 1vw, 14px)"
  rim-x: "clamp(12px, 1.3vw, 20px)"
  gutter: "clamp(52px, 5.6vw, 88px)"
  margin: "clamp(22px, 3.5vw, 56px)"
  grid-cell: "24px"
  blueprint-cell: "12px"
  tab-gap: "3px"
  xs: "5px"
  sm: "8px"
  md: "12px"
  lg: "24px"
  section-gap: "clamp(20px, 2.4vw, 30px)"
components:
  tab-default:
    backgroundColor: "{colors.cotton-paper-soft}"
    textColor: "{colors.sage-muted-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.tab}"
    padding: "7px clamp(14px, 2.5vw, 36px) 6px"
  tab-active:
    backgroundColor: "{colors.cotton-paper}"
    textColor: "{colors.pine-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.tab}"
    padding: "8px clamp(14px, 2.5vw, 36px)"
  button-primary:
    backgroundColor: "{colors.cotton-paper}"
    textColor: "{colors.blueprint-cobalt}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "6px 11px"
    height: "36px"
  button-primary-hover:
    textColor: "{colors.blueprint-cobalt-hover}"
  button-icon:
    backgroundColor: "transparent"
    textColor: "{colors.pine-ink}"
    rounded: "{rounded.control}"
    width: "36px"
    height: "36px"
  button-icon-hover:
    backgroundColor: "{colors.cotton-paper-soft}"
    textColor: "{colors.blueprint-cobalt-hover}"
  seal-status:
    backgroundColor: "transparent"
    textColor: "{colors.terracotta-seal-ink}"
    typography: "{typography.stamp}"
    rounded: "{rounded.card}"
    padding: "2px 6px"
  badge-colophon:
    backgroundColor: "{colors.blueprint-tint}"
    textColor: "{colors.blueprint-cobalt}"
    typography: "{typography.mono-colophon}"
    rounded: "{rounded.card}"
    padding: "4px 8px"
  pill-category:
    backgroundColor: "{colors.cotton-paper}"
    textColor: "{colors.sage-muted-ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.card}"
    padding: "2px 7px"
  input-search:
    backgroundColor: "{colors.cotton-paper}"
    textColor: "{colors.pine-ink}"
    padding: "7px 8px 7px 14px"
  card-project:
    backgroundColor: "{colors.blueprint-tint}"
    textColor: "{colors.pine-ink}"
    rounded: "{rounded.card}"
    padding: "15px clamp(12px, 1.3vw, 21px)"
  card-photo:
    backgroundColor: "{colors.glassine-coat}"
    textColor: "{colors.pine-ink}"
    rounded: "{rounded.card}"
    padding: "6px 6px 8px"
  card-essay:
    backgroundColor: "{colors.essay-wash}"
    textColor: "{colors.pine-ink}"
    padding: "20px 16px 25px"
  panel-dialog:
    backgroundColor: "{colors.cotton-paper}"
    textColor: "{colors.pine-ink}"
    rounded: "{rounded.panel}"
    padding: "clamp(20px, 3.5vw, 38px)"
    width: "min(650px, 100%)"
  sheet-page:
    backgroundColor: "{colors.cotton-paper}"
    textColor: "{colors.pine-ink}"
    rounded: "{rounded.sheet}"
  binder-ring:
    width: "calc(clamp(52px, 5.6vw, 88px) * 0.62)"
    height: "22px"
---

# Design System: Field Explorer's Ring-Bound Fieldbook

## Overview

**Creative North Star: "Field Explorer's Ring-Bound Fieldbook"**

Every pillar of JAY's personal NotionNext publication—shipped software projects (Portfolio), original photography collections (Photos), and software engineering essays (Blog)—is bound as distinct, crisp inserts inside a single flat-lay ring-bound engineering fieldbook. Rather than relying on generic SaaS card grids or dark, distressed vintage leather skeuomorphism, the system adopts a light, breathable architectural stationery register: a soft sage-linen perimeter (`#e7e9e4`), slender matte-nickel left-gutter binder rings, warm gridded cotton paper (`#faf8f3`), technical blueprint cobalt (`#2b5c9e`), and restrained terracotta indexing stamps (`#c96442`).

While browsing surfaces (Overview, Portfolio, Photos, Blog, Archive) foreground tactile paper metaphors—top divider tabs, blueprint specification sheets, translucent glassine photo sleeves, and an L3 frosted-glass Loupe Lightbox—long-form articles (`LayoutSlug`) shed decorative framing to center an uncrowded `72ch` serif reading column alongside a sticky table-of-contents rail. A matching Night Fieldbook dark mode (`#1b1f1c` matte dark paper inside a `#121513` rim) preserves legibility and spatial discipline across day and night reading.

Note on build evolution: early concept comps explored a dark slate canvas (`#232a27`), deeper paper (`#f5f1e6`), and `#1f4e8c` / `#c85a32` accents, while the surface brief recorded `#131614` for the dark rim; per user refinement toward a lighter, cleaner aesthetic and the final shipped implementation in `themes/fieldbook/style.js`, the live system settles on `#e7e9e4` / `#faf8f3` / `#2b5c9e` / `#c96442` in light mode and `#121513` for the dark rim.

**Key Characteristics:**
- Light sage-linen binding frame (`#e7e9e4`) surrounding a `24px × 24px` fine-grid warm cotton sheet (`#faf8f3`) with `1px` structural hairlines (`rgba(30, 36, 33, 0.10)`).
- Three co-equal media idioms on one page: folded blueprint spec sheets (`#f3f7fc`), translucent glassine photo sleeves (`92%` paper mix), and grid-ruled essay folios (`82%` paper mix).
- Slender matte-nickel binder hardware along the left desktop gutter (`3` rings on overview and index pages, `5` rings on individual article pages).
- Crisp architectural stationery corners (`2px`–`5px`), asymmetric index tabs (`7px 9px 0 0`), and a single restrained ambient drop shadow (`0 6px 20px -8px rgba(30, 36, 33, 0.08)`).
- Dual-mode palette pairing light cotton paper with a calibrated Night Fieldbook dark mode (`#1b1f1c` sheet, `#78a9ff` blueprint line, `#e07b58` terracotta).
- Physical-causality motion (`cubic-bezier(0.22, 1, 0.36, 1)`) restricted to subtle `-2px` tab/sleeve lifts and disclosure rotation, completely disabled under `prefers-reduced-motion: reduce`.

## Colors

The palette pairs warm architectural cotton grounds and muted pine-slate ink with technical blueprint cobalt for interactive engineering metadata and restrained terracotta strictly for active binder indexing and status seals.

### Primary
- **Blueprint Cobalt** (`#2b5c9e`; Night: `#78a9ff`): Engineering project headings, `Tech` / `Scope` keys, colophon text, action links, primary button text, keyboard focus outline (`2px solid`), text caret, and selection background.
- **Blueprint Cobalt Hover** (`#1f467c`; Night: `#a0c4ff`): Hover state across text links and interactive buttons.
- **Blueprint Tint** (`#f3f7fc`; Night: `#182230`): Background paper surface for Blueprint Project Cards, project link chips, the log colophon badge, search highlight marks, article project banners, and Notion callout/inline-code blocks.
- **Blueprint Line** (`rgba(43, 92, 158, 0.22)`; Night: `rgba(120, 169, 255, 0.28)`): Structural `1px` border on project cards, spec table dividers, search trigger buttons, search inputs, empty portfolio dashed slots, and Notion callout frames.
- **Blueprint Grid** (`rgba(43, 92, 158, 0.045)`; Night: `rgba(120, 169, 255, 0.05)`): Fine `1px` orthogonal ruling for the `24px × 24px` main cotton sheet and `12px × 12px` project diagram cells.

### Secondary
- **Terracotta Stamp** (`#c96442`; Night: `#e07b58`): Strictly reserved for the `2px` top edge bar on the active binder divider tab (`[aria-current]`) and the border of project status seals.
- **Terracotta Seal Ink** (`#944125`; Night: `#f29673`): High-contrast darkened stamp ink for text inside `.fb-seal` badges over light blueprint or cotton grounds.

### Neutral
- **Sage-Linen Rim** (`#e7e9e4`; Night: `#121513`): Outer canvas perimeter framing the bound sheet and filling punched paper holes on the binder spine.
- **Rim Seam** (`#d5d9d1`; Night: `#232925`): `1px` outer border on the main paper sheet, binder divider tabs, punched ring hole strokes, loupe body frame, and search/drawer panels.
- **Cotton Paper** (`#faf8f3`; Night: `#1b1f1c`): Primary sheet surface, active binder tab fill, primary button fill, category pills, search input/dialog panels, and text selection foreground.
- **Soft Cotton Paper** (`#f4f1e8`; Night: `#222723`): Secondary recessed paper surface for inactive binder tabs, announcement notice bar, photo mount framing, loupe lightbox stage, icon button hover fill, and Notion code blocks.
- **Glassine Coat** (`color-mix(in srgb, #faf8f3 92%, transparent)`): Semi-translucent protective sleeve surface on photo contact cards so the underlying `24px` sheet grid remains faintly perceptible.
- **Essay Wash** (`color-mix(in srgb, #faf8f3 82%, transparent)`): Light paper wash over essay rows preserving subtle grid texture beneath article excerpts.
- **Pine Ink** (`#1e2421`; Night: `#edf0ec`): Deep charcoal-pine primary ink for masthead mark, headings, body reading prose, and active tab labels.
- **Muted Sage Ink** (`#55605b`; Night: `#a4afa9`): Secondary copy for role subtitle, inactive tab labels, card excerpts, metadata dates/tags, filter labels, and footer colophon.
- **Subtle Sage Ink** (`#78837e`; Night: `#7c8781`): Decorative muted stroke reserved for the empty photo-sleeve aperture placeholder.
- **Hairline Rule** (`rgba(30, 36, 33, 0.10)`; Night: `rgba(237, 240, 236, 0.15)`): Standard `1px` structural divider across spine gutter boundary, masthead rule, essay rows, archive accordion rules, filter underlines, and glassine sleeve borders.
- **Nickel Ring Hardware** (`#d6dad4` metal fill, `#838b82` ring stroke, `#f7f8f5` glint highlight; Night: `#5e6660` metal fill, `#8e968f` stroke, `#9da69f` glint): Matte-nickel three-ring and five-ring SVG hardware along the left binder gutter.
- **Loupe Backdrop** (`rgba(22, 30, 26, 0.38)`): Translucent dark scrim behind modal dialogs and the blurred photo lightbox.

### Named Rules
**The Airy Linen & Cotton Paper Rule.** Keep the outer perimeter in light sage-linen (`#e7e9e4`, or `#121513` in Night Fieldbook) and the bound sheet in crisp warm cotton (`#faf8f3`, or `#1b1f1c` in dark mode) with faint blueprint grid hairlines (`rgba(43, 92, 158, 0.045)`). Never wrap the sheet in heavy dark leather or distressed paper textures that crowd technical reading.

**The Blueprint vs. Terracotta Split Rule.** Reserve Blueprint Cobalt (`#2b5c9e`, `#78a9ff` dark) for engineering specs, links, colophons, focus outlines, and interactive triggers; reserve Terracotta Stamp (`#c96442`, `#e07b58` dark; seal text `#944125`, `#f29673` dark) strictly for the active top divider tab (`border-top: 2px solid`) and project status seals. Never mix terracotta onto ordinary text links or body buttons.

## Typography

**Display Font:** `Archivo` (self-hosted variable `.woff2` `100`–`900` in Latin/Latin-ext, falling back to `'PingFang SC'`, `'Hiragino Sans GB'`, `'Noto Sans SC'`, `sans-serif`)
**Body Font:** `Source Serif 4` (self-hosted normal & italic variable `.woff2` `200`–`900` in Latin/Latin-ext, falling back to `'Noto Serif SC'`, `'Songti SC'`, `Georgia`, `serif`)
**Label/Mono Font:** `JetBrains Mono` (self-hosted variable `.woff2` `100`–`800` in Latin/Latin-ext, falling back to `ui-monospace`, `SFMono-Regular`, `monospace`)

**Character:** A crisp technical editorial pairing—tightly tracked geometric sans headers (`Archivo`) anchor navigation, card titles, and masthead identity; generous serif prose (`Source Serif 4`) carries essays and summaries with high long-form comfort; and tabular monospace (`JetBrains Mono`) stamps dates, frame counters, log tallies, and engineering specs across every page. Note that `/public/fonts/fieldbook/` bundles Latin and Latin-ext subsets only, so `zh-CN` CJK text resolves cleanly through the system CJK font stacks.

### Hierarchy
- **Brand Mark** (`700`, `clamp(2.15rem, 3.8vw, 3.4rem)`, line-height `0.88`, letter-spacing `-0.04em`): Top-left `JAY` identity anchor in the masthead.
- **Display** (`600`, `clamp(2rem, 4vw, 3.3rem)`, line-height `1.19`, letter-spacing `-0.02em`, `text-wrap: balance`): Primary `<h1>` titles on section pages, article headers, search, archive, and 404 pages.
- **Bio Statement** (`500`, `clamp(1.35rem, 2.1vw, 2.05rem)`, line-height `1.22`, letter-spacing `-0.024em`): Homepage `<h1>` thesis statement in the masthead (switches to a `0.94rem` muted `<p>` byline on sub-pages).
- **Headline** (`600`, `clamp(1.45rem, 2.3vw, 2.15rem)`, line-height `1.19`, letter-spacing `-0.02em`): `<h2>` section headings (`Portfolio`, `Photos`, `Blog`) paired with `0.58em` weight `500` Chinese translations (`· 作品集`).
- **Title** (`600`, `1.13rem` base, `1.19rem` in project cards, `clamp(1.16rem, 1.6vw, 1.6rem)` in essay cards, line-height `1.19`, letter-spacing `-0.02em`): Card titles and panel headings. Note: photo captions, search results, archive titles, and accordion years use variable weight `550`.
- **Body** (`400`, `clamp(1.06rem, 1.3vw, 1.2rem)`, line-height `1.75`): Long-form reading prose inside `.fb-reading` and `#notion-article` (`72ch` max measure).
- **Body Compact** (`400`, `0.94rem`, line-height `1.5`): Two-line clamped summaries inside project cards and essay cards.
- **Label** (`500`, `0.88rem` on divider tabs, `0.86rem` on buttons): Top index tabs, primary triggers, and UI controls.
- **Chip** (`400`, `0.73rem`, line-height `1.3`): Category pills (`.fb-pill`) and isolated project external link tabs.
- **Stamp** (`600`, `0.7rem`, line-height `1.3`): Project status seals (`.fb-seal`) and photo contact-sheet stamp rows (`.fb-stamps`).
- **Mono** (`400`, `0.78rem` with `font-variant-numeric: tabular-nums`): `Tech`/`Scope` spec keys, timestamps, frame numbers, archive dates, and inline/block code (`0.85em` inside Notion code blocks).
- **Colophon** (`400`, `0.72rem`, letter-spacing `0.04em`): Header `LOG · XX` live entry counter badge.

### Named Rules
**The Three-Voice Paper Hierarchy Rule.** Use `Archivo` (`500`–`700`, `-0.02em` to `-0.04em` tracking) for display headlines, navigation tabs, and section titles; use `Source Serif 4` (`400`, `1.75` line-height in long-form reading, `1.5` in card excerpts) for body prose; and use `JetBrains Mono` with `tabular-nums` strictly for dates, frame numbers, log counts, spec labels, and code blocks.

## Layout

The outer viewport acts as a quiet linen mat (`padding: clamp(8px, 1vw, 14px) clamp(12px, 1.3vw, 20px)` on desktop, collapsing to `6px` below `768px`) centering a `1660px` max-width `.fb-binding` frame, with thin themed scrollbars (`#89938b` thumb light; `#657169` thumb on `#121513` dark). Top physical divider tabs (`.fb-tabs`) sit flush above the `.fb-sheet` (`min-height: calc(100vh - 58px)`), overlapping the top border by `margin-bottom: -1px`. Inside the sheet, a left gutter (`--fb-gutter: clamp(52px, 5.6vw, 88px)`) houses the vertical `.fb-spine` rail (`inset: 38px auto 38px 0; width: calc(var(--fb-gutter) * 0.57)`) with `3` matte-nickel rings on browsing views or `5` rings on individual article views, while `--fb-margin` (`clamp(22px, 3.5vw, 56px)`) pads the right side.

- **Homepage Open Spread (`/`):** Above the fold, an optional full-width notice bar precedes `.fb-upper`. Below `1024px`, `.fb-upper` stacks with a `2.4rem` gap; at `min-width: 1024px`, it splits into an equal 2-column open spread (`repeat(2, minmax(0, 1fr))`) separated by a `1px` central hairline and `clamp(20px, 2.25vw, 36px)` horizontal inner padding: up to `3` Portfolio blueprint cards on the left and a `2×2` grid of up to `4` Glassine Photo Sleeves on the right (with dashed reserved pockets if 1–3 photos exist). Below, `.fb-lower` (`margin-top: clamp(20px, 2.4vw, 30px)`) presents up to `6` Latest Essays in a `1`-column (`<768px`), `2`-column (`>=768px`), or `3`-column (`>=1024px`) ruled grid with internal vertical dividers.
- **Dedicated Section Views (`Portfolio`, `Photos`, `Blog`):** Project grids switch to `2` columns at `>=768px`; photo contact sheets use `2` columns on mobile (`gap: 8px`) and `3` columns (`4:3` mount aspect ratio) at `>=768px`; blog essays remain a `1`-column ruled folio list with `72ch` excerpt measure.
- **Article Reading Mode (`LayoutSlug`):** Centered inside a `1110px` container (`fb-article`), header breadcrumbs and metadata lead into an optional kind-specific header stage (blueprint `.fb-banner` for projects, centered `820px` `.fb-mounted-stage` with `max-height: min(56vh, 520px)` photo mount for photos), then switch into `.fb-reading-layout`: a calm `72ch` single column, expanding at `>=1024px` to `minmax(0, 72ch) minmax(155px, 15rem)` (`gap: clamp(24px, 4vw, 70px)`) with a sticky desktop TOC sidebar (`top: 24px`).
- **Search, Archive & Modals:** Standalone `/search` caps at `940px` with a `2`-column Category/Tag index at `>=768px`; search and mobile TOC drawers cap at `650px`; the Loupe Lightbox interior caps at `1320px` (`1fr` / `minmax(215px, 25%)` split on desktop, stacking to `1fr` below `768px`).
- **Responsive Breakpoints:**
  - `max-width: 767px`: Hides `.fb-spine` rings and `.fb-colophon`, tightens outer padding to `6px` and `--fb-gutter` / `--fb-margin` to `clamp(14px, 4.5vw, 28px)`, distributes tabs equally (`flex: 1`), hides search `<kbd>/</kbd>`, pins `.fb-tools` top-right, stacks Loupe Lightbox (`46vh` max stage image), and reflows archive rows to 3-column compact headers.
  - `min-width: 768px`: Activates `2`-column section project grid, `2`-column search index, `3`-column section photo grid, and `2`-column homepage essay grid.
  - `min-width: 1024px`: Activates `2`-column `.fb-upper` spread with central spine hairline, `3`-column homepage essay grid, and sticky desktop TOC rail.

### Named Rules
**The Three-Pillar Spread & Reading Mode Shift Rule.** Present Portfolio (`3` project cards) and Photos (`4` contact-sheet pockets) as a side-by-side 2-column open spread at `>= 1024px` separated by a `1px` central vertical rule, anchored by a `3`-column Latest Essays band below; on individual post pages (`ArticleView`), collapse multi-column showcase chrome into a single `72ch` calm reading column (paired with a sticky `15rem` TOC rail on desktop).

**The Honest Dashed Slot Rule.** When a Notion category or overview photo pocket has fewer entries than its frame expects, render dashed-rule empty slots (`1px dashed`) with clear status copy or reserved contact-sheet sleeves (`fb-pocket-empty`) rather than fabricating placeholder works or hiding the binder structure.

## Elevation & Depth

Fieldbook relies on tonal surface distinction, `1px` structural rules, and semi-translucent paper layering rather than heavy Z-axis drop shadows. At rest, surfaces sit cleanly on the grid; only physical sheets, floating cards, and modal overlays carry a single soft ambient shadow (`--fb-shadow`). Translucent `color-mix` layers on photo sleeves (`92%`) and essay rows (`82%`) allow the `24px` paper grid to subtly register beneath content, while only the L3 Loupe Lightbox dims and blurs the desk behind it.

### Shadow Vocabulary
- **Ambient Paper Lift (`--fb-shadow`)** (`box-shadow: 0 6px 20px -8px rgba(30, 36, 33, 0.08)`): Applied sparingly to `.fb-sheet`, `.fb-menu nav`, `.fb-project`, `.fb-sleeve` (non-empty), `.fb-loupe-body`, `.fb-search-panel`, and `.fb-drawer-panel` to separate paper inserts from the backing rim or grid.
- **Dialog Scrim & Loupe Frosted Blur** (`background: rgba(22, 30, 26, 0.38)` on `.fb-dialog::backdrop`; `backdrop-filter: blur(10px)` on `.fb-loupe::backdrop`): Isolates inspected full-resolution photography from the underlying binder grid without heavy black borders.

### Named Rules
**The Paper-And-Hairline Hierarchy Rule.** Convey surface depth primarily through crisp `1px` structural hairlines (`rgba(30, 36, 33, 0.10)` and `rgba(43, 92, 158, 0.22)`), translucent paper layering (`color-mix` at `92%` for glassine sleeves and `82%` for essay rows), and one restrained ambient drop shadow (`0 6px 20px -8px rgba(30, 36, 33, 0.08)`). Never use heavy multi-layer drop shadows, hard neobrutalist offsets, or glowing borders; reserve `backdrop-filter: blur(10px)` exclusively for the L3 Loupe Lightbox backdrop.

## Shapes

All geometry follows crisp cut-paper and drafting-stationery conventions—zero pill buttons or soft 12px+ SaaS rounding:

- **Corner Radius Scale:** `0` flush bottom-rule on filter `<select>` controls; `1px` on Notion callout image assets; `2px` on blueprint project cards, status seals, colophon badges, category pills, project link chips, glassine photo sleeves, and Notion callouts; `3px` on icon buttons, search triggers, action buttons, and lightbox pagers; `4px` on search and drawer panels; `5px` on the outer `.fb-sheet` page; and asymmetric `7px 9px 0 0` ears exclusively on top binder divider tabs.
- **Binder Ring SVG Hardware (`BinderSpine`):** Each ring renders inside a `44 × 20` `viewBox` (`.fb-ring-svg` `width: calc(var(--fb-gutter) * 0.62); height: 22px; margin-right: -6px`) consisting of a punched circular hole (`cx="31" cy="10" r="5.5"`, `1.2px` stroke), a curved matte-nickel D-loop (`1.25px` stroke), and a thin specular highlight arc (`1.3px` stroke, round caps).
- **Drafting & Line Iconography:** Project fallback art and article banners render an isometric dashed-axis blueprint schematic (`viewBox="0 0 160 108"`, `1.1px` `currentColor` stroke). UI icons (`Icons.js`) share a unified `24 × 24` viewBox (`1.5px` stroke, `round` caps and joins, `18px` default size).

### Named Rules
**The Sharp Stationery Corner Rule.** Keep paper cards, badges, and project link chips crisp at `2px` radius, interactive buttons and pagers at `3px`, modal panels at `4px`, and the main sheet at `5px`. Reserve asymmetric `7px 9px 0 0` ears strictly for top binder index tabs, and keep filter selects flush (`0px` radius, bottom hairline only).

## Components

Every component adopts a restrained, tactile stationery feel—clean edges, high-contrast labels, explicit focus rings (`2px solid #2b5c9e; outline-offset: 3px`), and physical hover responses with `cubic-bezier(0.22, 1, 0.36, 1)`.

### Buttons
- **Search Trigger & Primary Button (`.fb-search-trigger`, `.fb-button`):**
  - **Shape:** Crisp button frame (`3px` radius, `min-height: 36px`).
  - **Primary:** Cotton paper background (`#faf8f3`), `1px solid rgba(43, 92, 158, 0.22)` stroke, blueprint cobalt text (`#2b5c9e`), `6px 11px` padding (`6px 8px` mobile), with an inline monospace `<kbd>/</kbd>` or `<kbd>Esc</kbd>` keycap (`2px` radius, `0 4px` padding, `0.72rem`).
  - **Hover / Focus:** Text shifts to `#1f467c`; disabled buttons step to `opacity: 0.65`.
- **Icon Control Button (`.fb-icon-button`):**
  - **Shape:** Square `36px × 36px` hit target (`3px` radius).
  - **Default / Hover:** Transparent with `1px solid transparent` border at rest, shifting to `#f4f1e8` background and `1px solid rgba(30, 36, 33, 0.10)` hairline on hover (used for dark mode toggle, GitHub icon link, custom menu trigger, modal close, and lightbox prev/next controls).
- **Inline Section & Pagination Links (`.fb-action`, `.fb-pagination a`):**
  - **Style:** `0.79rem` (`0.74rem` mobile) blueprint cobalt text (`#2b5c9e`) paired with a `14px`–`15px` inline arrow SVG; underlines on hover.

### Chips
- **Status Seal (`.fb-seal`):**
  - **Style:** Transparent background, `1px solid #c96442` border, `#944125` ink (`0.7rem`, weight `600`, `line-height: 1.3`), `2px` radius, `2px 6px` padding; sits inline beside project card titles when `ext.status` is present.
- **Log Colophon (`.fb-colophon`):**
  - **Style:** `#f3f7fc` blueprint background, `1px solid rgba(43, 92, 158, 0.22)` border, `#2b5c9e` `JetBrains Mono` (`0.72rem`, `letter-spacing: 0.04em`), `2px` radius, `4px 8px` padding; hidden below `768px`.
- **Category Pill (`.fb-pill`):**
  - **Style:** `#faf8f3` fill, `1px solid rgba(30, 36, 33, 0.10)` hairline, `#55605b` text (`0.73rem`, `line-height: 1.3`), `2px` radius, `2px 7px` padding.
- **Project External Link Chips (`.fb-project-links a`):**
  - **Style:** `#f3f7fc` fill, `1px solid rgba(43, 92, 158, 0.22)` border, `#2b5c9e` ink (`0.73rem`), `2px` radius, `4px 7px` padding, `position: relative; z-index: 1` so `Repository` / `Live Demo` links remain independently clickable above the stretched card link; border shifts to `#2b5c9e` on hover.

### Cards / Containers
- **Blueprint Project Card (`.fb-project`):**
  - **Corner Style:** `2px` radius.
  - **Background & Border:** `#f3f7fc` fill, `1px solid rgba(43, 92, 158, 0.22)` border (shifting to `#2b5c9e` on `:hover` / `:focus-within`), split into `minmax(75px, 0.55fr)` left schematic art cell (`12px × 12px` grid background) and `minmax(0, 1.5fr)` specification column.
  - **Shadow Strategy:** Ambient `--fb-shadow` (`0 6px 20px -8px rgba(30, 36, 33, 0.08)`).
  - **Internal Padding & Structure:** `15px clamp(12px, 1.3vw, 21px)` copy padding (`gap: 8px`), 2-line clamped serif summary, bottom-anchored `dl.fb-spec` (`Tech` / `Scope` with `1px` top blueprint hairlines), and external action chips.
- **Glassine Photo Card (`.fb-sleeve`):**
  - **Corner Style:** `2px` radius.
  - **Background & Border:** `color-mix(in srgb, #faf8f3 92%, transparent)` translucent coat, `1px solid rgba(30, 36, 33, 0.10)` hairline, lifting `translateY(-2px)` (`0.22s var(--fb-ease)`) and shifting border to blueprint line on pointer hover.
  - **Internal Padding & Structure:** `6px 6px 8px` frame enclosing a `16:10` (overview) or `4:3` (Photos section) `.fb-mount` (`#f4f1e8` background), `0.91rem` caption (`font-weight: 550`), and `0.7rem` `.fb-stamps` row where the first stamp (`Frame`) takes `#2b5c9e` cobalt.
- **Grid-Ruled Essay Folio (`.fb-essay`):**
  - **Corner Style:** `0` (borderless top/bottom hairline cell inside `.fb-essay-grid`).
  - **Background & Border:** `color-mix(in srgb, #faf8f3 82%, transparent)` over the `24px` sheet grid, `1px solid rgba(30, 36, 33, 0.10)` horizontal dividers (plus right column borders on multi-column desktop grids).
  - **Internal Padding:** `20px 16px 25px` (`4px` horizontal padding below `768px`); hovering the folio highlights the `Archivo` heading in `#2b5c9e`.
- **Honest Empty Slots (`.fb-empty`, `.fb-pocket-empty`):**
  - **Style:** `1px dashed` top/bottom rules (`rgba(43, 92, 158, 0.22)` for portfolio, muted `34%` mix for photo/blog); empty photo section includes a tilted `-3deg` `72px` `4:3` sleeve icon with `outline: 1px solid #d5d9d1; outline-offset: 3px`. Reserved overview photo pockets (`.fb-pocket-empty`) render dashed transparent sleeves with `aria-hidden="true"`.
- **Announcement Notice (`.fb-notice`):**
  - **Style:** `#f4f1e8` soft paper band with `1px solid rgba(30, 36, 33, 0.10)` top/bottom borders (`padding: 6px 17px; margin-bottom: 28px`).

### Inputs / Fields
- **Blueprint Search Form (`.fb-search-form`):**
  - **Style:** `#faf8f3` fill, `1px solid rgba(43, 92, 158, 0.22)` border, `7px 8px 7px 14px` padding (`gap: 12px`), `22px` cobalt search icon, `min-height: 34px` transparent input, and integrated `.fb-button` submit trigger.
  - **Focus:** Inherits `#theme-fieldbook :focus-visible` (`2px solid #2b5c9e; outline-offset: 3px`).
- **Section Filter Select (`.fb-filter select`):**
  - **Style:** Transparent background, `0` border-radius, `1px solid rgba(30, 36, 33, 0.10)` bottom hairline only, `3px 4px` padding, `0.82rem` ink text (`max-width: 14em`).

### Navigation
- **Binder Index Divider Tabs (`.fb-tabs a`):**
  - **Style:** `7px 9px 0 0` asymmetric ear radius, `padding: 7px clamp(14px, 2.5vw, 36px) 6px`, `#f4f1e8` soft paper fill, `#55605b` muted text (`0.88rem`, weight `500`), `1px solid #d5d9d1` border, `gap: 3px`.
  - **States:** Inactive tabs lift `translateY(-2px)` (`0.18s var(--fb-ease)`) on hover; the active tab (`[aria-current="page"]`) shifts forward (`z-index: 1`), fills with `#faf8f3` cotton paper, removes its bottom border (`margin-bottom: -1px; padding: 8px ...`), and displays a `2px solid #c96442` terracotta top bar.
- **Custom Menu Dropdown, Breadcrumbs, Archive & Article Navigation:**
  - `.fb-menu nav`: Floating `#faf8f3` panel (`1px solid rgba(30, 36, 33, 0.10)`, `--fb-shadow`, `min-width: 10rem`, `max-height: 60vh`) anchored below the header list button.
  - `.fb-crumbs`: Inline `0.8rem` breadcrumb trail with `#2b5c9e` section links.
  - `.fb-year` & `.fb-archive-row`: Native `<details>` accordion per year (`1.75rem` weight `550` summary rotating its `17px` `+` icon `45deg` when open) and `4`-column tabular archive rows.
  - `.fb-around`: `1px` top/bottom ruled previous/next article bar (`max-width: 48%` per link).

### Signature Hardware & Overlays
- **Loupe Lightbox (`.fb-loupe` & `.fb-film-plate`):**
  - Full-viewport `<dialog>` (`padding: 72px 20px 20px`, `10px` blurred backdrop) housing fixed top close (`Esc`) and `1 / N` pager controls above a `1320px` two-pane specimen viewer: `.fb-loupe-stage` (`#f4f1e8` mat, `object-contain` image up to `min(70vh, 800px)`) beside `.fb-film-plate` (`minmax(215px, 25%)` `Frame` / `日期` / `地点` / `相机` / `胶片` spec plate and link to full notes). Restores focus to the invoking sleeve on close and traps `←` / `→` / `Esc` keyboard navigation.
- **Search Overlay & Mobile TOC Drawer (`.fb-search-dialog`, `.fb-drawer`):**
  - Native modal `<dialog>` containers (`4px` radius `#faf8f3` panel, `min(650px, 100%)` width, `80dvh`/`82dvh` max height) with live client-side `<mark>` search highlighting (`#2b5c9e` on `#f3f7fc`) and scroll lock.

### Named Rules
**The Physical-Causality Motion Rule.** Interactive movement mimics light paper and hardware mechanics using exponential ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`): inactive divider tabs and non-empty photo sleeves lift `translateY(-2px)` on pointer hover (`0.18s` / `0.22s`), and archive year disclosures rotate their `+` icon `45deg`. Under `prefers-reduced-motion: reduce`, strip all animations, transitions, and static/hover transforms.

**The Independent Link Hit-Area Rule.** Stretch card-level navigation to fill the card via a pseudo-element on the primary title link (`.fb-stretched::after`), while lifting secondary `Repository` / `Live Demo` links above it (`position: relative; z-index: 1`) with `stopPropagation` so blueprint cards remain cleanly clickable without nested-anchor conflicts.

## Do's and Don'ts

### Do:
- **Do** keep every surface inside the `24px × 24px` cotton grid sheet (`#faf8f3` light / `#1b1f1c` dark) framed by the quiet sage-linen rim (`#e7e9e4` light / `#121513` dark).
- **Do** pair Blueprint Cobalt (`#2b5c9e`) strictly with engineering specs, links, colophon badges, focus rings, and interactive triggers, while reserving Terracotta (`#c96442` / `#944125`) strictly for the active divider tab bar and project status seals.
- **Do** enforce the three-font contract: `Archivo` for headings/UI labels, `Source Serif 4` for essay prose and summaries (`72ch` max measure in reading mode), and `JetBrains Mono` with `tabular-nums` for dates, frames, spec keys, and code.
- **Do** render honest `1px dashed` empty slots or reserved photo pockets when Notion categories are sparse rather than hiding structural pillars or fabricating content.
- **Do** keep all overlays (`LoupeLightbox`, `SearchOverlay`, mobile TOC drawer) built on native `<dialog>` with scroll lock, `Esc` dismissal, and focus restoration to the invoking control.

### Don't:
- **Don't** introduce heavy dark-leather textures, multi-layered drop shadows, hard neobrutalist offsets, or large pill border radii (`> 5px` outside the `7px 9px 0 0` divider tabs).
- **Don't** trap long-form reading inside split grids, blueprint boxes, or heavy card chrome; `LayoutSlug` prose must breathe in a clean `72ch` single column.
- **Don't** expose decorative left-gutter binder rings or the header `LOG` colophon below `768px`, where horizontal margin belongs to readable copy.
- **Don't** apply terracotta to general text links, body buttons, or photo stamps, and don't add floating eyebrow kickers above section headings.
- **Don't** ship hover transforms or animations that ignore `@media (prefers-reduced-motion: reduce)`.
