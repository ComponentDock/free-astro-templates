# Template: Trailhead (Hiking Blog Template)

## Purpose

Trailhead is a single-page blog/magazine template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Hikers" website template design (see TEMPLATES.md: the Hikers row
is line 266 under Blog — ONE copy), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript +
React islands.

The reference is a clean white hiking/outdoor magazine page (demo brand
in the preview: "Hikers"): a white header — row 1 = bold black wordmark
left + right side = black circular social icons + a hamburger toggle
(hidden ≥xl); row 2 = a centered nav bar under a top border (hidden
<xl): Homepage (active, brand blue), Lifestyle, Inspiration (dropdown:
Architect, Minimal, Interior, Furniture), Technology, Latest — a
full-width hero slider (2 slides: dark-overlay photo, green/red category
chip, big white title, 30px circular author avatar + byline + date,
circular prev/next arrows at the edges) — a bordered strip of three
small featured post cards (110px rounded thumbs that fade on hover,
colored chip, bold serif title) — a "retro" photo section (left: one
400px tall card; right: one 300px medium card + two 220px cards side by
side; each with a gradient scrim, chip, white title, semi-transparent
date) — "Popular Posts" (left: one large card with avatar byline and
excerpt; right: three compact rows with the 150×120 thumb on the right)
— four category columns (Sports, Travel, Lifestyle, Nature), each with a
heading + grey "View All" pill + one large post + three small rows — and
a dark `#333333` footer (About Us, Quick Menu in two link columns, a
Subscribe email form with a blue button, Connect With Us with five
social circles, a copyright bar, and a Component Dock credit line).

Design tokens (measured from the reference stylesheet in the React
pipeline's spec): brand blue `#2f89fc` (active nav, nav hover, dropdown
top border, subscribe button) with a full primary scale; ink `#000`
(logo, nav, headings, social circles); body `#808080` (weight 300);
entry body `#666666`; meta `#b3b3b3`; light surfaces `#edf0f5` /
`#f4f5f9`, view-all grey `#d9d9d9` (hover `#bfbfbf`); category chips —
Nature green `#28a745`, Travel red `#dc3545`, Lifestyle amber
`#ffc107`, Sports blue `#007bff`; footer `#333333`, footer links
`#999999`, footer paragraph `#737373`. Type: "Muli" everywhere (body
300; nav/headings 700; logo 900) via one Google Fonts `<link>` (font
files NOT copied). Geometry: 4px radii on chips/cards/thumbs/view-all,
50% circles only for social icons, author avatars and the 50px slider
arrows.

## Design reference (replication findings)

- **Original:** ColorLib "Hikers" — blog / magazine template
  (source: https://colorlib.com/wp/template/hikers/). TEMPLATES.md has
  ONE copy of this item (line 266). Screenshot: `hikers-free-template.jpg`.
  The demo brands itself "Hikers"; our recreation uses the NEW name
  **Trailhead**.
- **Primary reference:** the React pipeline's finished app
  `free-react-templates/apps/trailhead` — its source is ported
  section-for-section (layout, copy, colors, fonts, responsive
  behaviour) into Astro bands + React islands.
- **Live preview URL:** https://preview.colorlib.com/theme/hikers/ —
  secondary reference for visual fidelity.
- **Section order (1:1):** 1. Header (`#home` wordmark target lives on
  the hero) — row 1: logo "Trailhead" left (black, weight 900, 40px) +
  right: 3 × 30px black social circles (Facebook, Twitter, Instagram,
  white glyphs, hover grey) + hamburger (hidden ≥xl); row 2: centered
  nav under `border-t` (hidden <xl): Homepage (active), Lifestyle,
  Inspiration (dropdown with a 2px brand-blue top edge: Architect,
  Minimal, Interior, Furniture), Technology, Latest · 2. Hero slider
  (`#home`, `aria-label="Featured stories"`: 2 slides, 420px / 560px
  `sm`, `bg-black/60` overlay, chip, white serif title 3rem/2rem,
  30px circular avatar + "By <Author> – <date>", 50px circular
  prev/next at left/right 10px) · 3. Featured strip
  (`aria-label="Featured posts"`: `rounded border border-soft p-4`,
  `md:grid-cols-3`, 110px rounded thumbs fading to 50% on hover, chip +
  bold serif title) · 4. Retro layout (`aria-label="Photo highlights"`:
  `md:grid-cols-12` — left `col-span-5` one 400px tall card, right
  `col-span-7` one 300px medium card + two 220px cards in `sm:grid-cols-2`;
  each with a bottom gradient scrim, chip, white serif title, date at
  `text-white/50`) · 5. Popular Posts (h2 + `lg:grid-cols-2`: left one
  large card — rounded image, chip, 24px title, avatar byline, date,
  excerpt `text-entry`; right three compact rows — text block `order-1
mr-4` + 150×120 thumb `order-2` fading on hover) · 6. Category
  columns (`aria-label="Categories"`: `md:grid-cols-2 xl:grid-cols-4`,
  Sports / Travel / Lifestyle / Nature — heading + grey View All pill,
  one large card, three 100×70 thumb rows) · 7. Footer (`bg-footer`:
  About Us (col-4) + Quick Menu (col-3, two link columns) + Subscribe
  (col-4, email input + blue submit, confirmation on submit) + Connect
  With Us bar (`border-t border-white/10`: heading + 5 social circles +
  a 300×120 rounded photo + copyright/credit text right) + the
  Component Dock credit line).
- **Nav anchors normalized to real section ids** (the reference links to
  inner pages / non-existent `#…` fragments this recreation does not
  ship): Homepage → `#home`; Lifestyle → `#popular`; Technology →
  `#featured`; Latest → `#categories`; the Inspiration dropdown items
  (Architect, Minimal, Interior, Furniture) → `#highlights`; footer and
  social links → `#home`. Section ids shipped: `home` (hero island),
  `featured` (strip), `highlights` (retro), `popular`, `categories`,
  `footer`. Zero `href="#"`, zero `href="/"`, every target id present.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/trailhead-<n>/<w>/<h>`); icons → lucide-react
  inside islands, inline SVG (lucide geometry + the five brand glyphs)
  in static bands; Muli via one Google Fonts `<link>`; no assets
  copied. Copy paraphrased into hiking/outdoor-themed post titles but
  same content kinds (post titles, category chips, bylines, dates,
  excerpts, footer blocks). The source paints its own credit line —
  this recreation credits Component Dock
  (`https://www.componentdock.com/`).
- **Astro architecture (islands vs static):** the design's behaviour
  lives in exactly THREE React islands, all `client:load`:
  `Header` (the Inspiration dropdown state + the slide-in mobile menu
  with backdrop and close control), `HeroSlider` (prev/next wrap-around
  slide switching) and `Subscribe` (mounted inside the static footer's
  subscribe column; submit prevents navigation and shows a
  `role="status"` confirmation while the form stays mounted — the
  reference's behaviour). FeaturedStrip, RetroLayout, PopularPosts,
  CategoryColumns, Footer chrome, Chip and BrandIcon ship as static
  `.astro` (zero JS — the reference wires no other behaviour; hover
  states are pure CSS).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                               |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#2f89fc` | live sheet paints it ×13 — `background` on `.tags li a:hover`; style.css (24,504 B, sha256 b8402afcea58) · <https://preview.colorlib.com/theme/hikers/> |

Recorded so the palette is machine-readable: the prep already states
this colour in its design notes, and this row carries the same value
with the live-sheet evidence.

## Requirements

### Requirement: Header and navigation

The system SHALL render a white header with a bold logo, social icon
circles, a centered navigation bar with a dropdown, and a mobile menu
toggle.

#### Scenario: Logo and social icons

- **GIVEN** the Trailhead page is rendered
- **WHEN** the header is displayed
- **THEN** the header SHALL show a bold black "Trailhead" logo (weight
  900, ~40px) on the left
- **AND** the header SHALL show 3 circular black social icon buttons
  (Facebook, Twitter, Instagram) on the right, turning grey on hover
- **AND** selecting a social icon SHALL resolve to a real section
  (`#home`)

#### Scenario: Navigation bar

- **GIVEN** the Trailhead page is rendered on a wide viewport
- **WHEN** the header is displayed
- **THEN** a centered navigation bar SHALL appear below the logo row,
  separated by a top border
- **AND** the nav SHALL show links Homepage (active), Lifestyle,
  Inspiration, Technology, and Latest in bold black text
- **AND** the Inspiration control SHALL be a button toggling a dropdown
  with sub-links (Architect, Minimal, Interior, Furniture) bordered with
  a 2px brand-blue top edge, closing when a sub-link is chosen
- **AND** links SHALL turn brand blue `#2f89fc` on hover and for the
  active Homepage item
- **AND** every nav link SHALL point at a real section id (see Design
  reference — zero dead anchors)

#### Scenario: Mobile menu toggle

- **GIVEN** the Trailhead page is rendered on a narrow viewport
- **WHEN** the hamburger toggle (`aria-expanded="false"` when closed) is
  activated
- **THEN** a slide-in menu SHALL open as `role="dialog"` with a close
  control, the nav links, the Inspiration sub-links, and the social icons
- **AND** the menu SHALL close when the close control, a link, or the
  backdrop is activated

### Requirement: Hero slider

The system SHALL render a full-width hero carousel with overlaid post
content and circular prev/next controls.

#### Scenario: Hero slide content

- **GIVEN** the Trailhead page is rendered
- **WHEN** the hero section (`id="home"`, `aria-label="Featured
stories"`) is displayed
- **THEN** each slide SHALL show a large photo with a `bg-black/60`
  overlay
- **AND** each slide SHALL show a category chip, a large white serif
  post title, and a byline with a 30px circular author avatar, "By
  <Author>", an en-dash and a date
- **AND** the slider SHALL cycle through its 2 slides with wrap-around
  prev/next controls (50px circular buttons at the left/right edges,
  `aria-label`ed "Previous slide" / "Next slide")
- **AND** only the active slide SHALL be visible (the export ships
  slide 1)

### Requirement: Featured strip

The system SHALL render a bordered strip of three small featured post
links.

#### Scenario: Featured entries

- **GIVEN** the Trailhead page is rendered
- **WHEN** the featured strip below the hero is displayed
- **THEN** the strip SHALL show 3 columns, each a post link with a
  110px rounded thumbnail, a colored category chip (Travel red,
  Lifestyle amber, Nature green), and a short bold serif title
- **AND** the thumbnail SHALL fade to half opacity on hover

### Requirement: Retro layout

The system SHALL render a photo-card section with one tall card, one
medium card, and two small cards, each with overlaid text.

#### Scenario: Retro photo cards

- **GIVEN** the Trailhead page is rendered
- **WHEN** the retro layout section (`aria-label="Photo highlights"`) is
  displayed
- **THEN** the left column SHALL show one tall photo card (400px) with a
  bottom gradient scrim, a category chip, and a bottom-left white serif
  title (26px) with a date
- **AND** the right column SHALL show one medium photo card (300px) and
  two smaller cards side by side, each with a chip, a white serif title,
  and a date
- **AND** the date text SHALL be semi-transparent white
  (`text-white/50`)

### Requirement: Popular Posts

The system SHALL render a "Popular Posts" section with one large
featured post and three compact post rows.

#### Scenario: Featured post and rows

- **GIVEN** the Trailhead page is rendered
- **WHEN** the Popular Posts section is displayed
- **THEN** the section SHALL show the heading "Popular Posts" in bold
  black serif
- **AND** the left column SHALL show a large post card (rounded image,
  chip, 24px bold title, author byline with 30px avatar, date, and
  excerpt paragraph)
- **AND** the right column SHALL show 3 compact rows, each with a
  150×120 rounded thumbnail on the right, and on the left a chip, an
  18px bold title, a date, and a short excerpt
- **AND** the row thumbnails SHALL fade to half opacity on hover

### Requirement: Category columns

The system SHALL render four category columns (Sports, Travel,
Lifestyle, Nature), each with a heading, a View All button, one large
post, and three small posts.

#### Scenario: Category column content

- **GIVEN** the Trailhead page is rendered
- **WHEN** the category columns section (`aria-label="Categories"`) is
  displayed
- **THEN** the section SHALL show 4 columns headed Sports, Travel,
  Lifestyle, and Nature in bold black serif
- **AND** each column SHALL show a grey "View All" pill button (bg
  `#d9d9d9`, 12px bold, radius 4px, hover `#bfbfbf`) aligned right of
  the heading, linking to a real section
- **AND** each column SHALL show one large post card (image, category
  chip, 24px title, byline, excerpt) followed by 3 small post rows
  (100×70 thumbnail, chip, 16px bold title, date)
- **AND** the category chips SHALL be colored per category: Sports blue
  `#007bff`, Travel red `#dc3545`, Lifestyle amber `#ffc107`, Nature
  green `#28a745`

### Requirement: Footer

The system SHALL render a dark footer with About Us text, Quick Menu
links, a Subscribe island, social links, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the Trailhead page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL have a dark background (`#333333`) with
  white headings and `#737373` paragraph text
- **AND** the About Us block SHALL show a short description paragraph
- **AND** the Quick Menu block SHALL show two link columns (About Us,
  Advertise, Careers, Subscribes and Travel, Lifestyle, Sports, Nature)
- **AND** the Subscribe block SHALL render the React `Subscribe` island:
  a `type="email" required` input with an `sr-only` label and a blue
  "Subscribe" submit button
- **AND** the Connect With Us block SHALL show 5 social icon links
  (Facebook, Twitter, Instagram, RSS, Email) plus a rounded 300×120
  photo and the copyright/credit text
- **AND** submitting the Subscribe form SHALL NOT navigate away and
  SHALL show a `role="status"` confirmation while the form stays mounted

#### Scenario: Copyright bar

- **GIVEN** the Trailhead page is rendered
- **WHEN** the footer bottom is displayed
- **THEN** a copyright line SHALL show the current year and "All rights
  reserved", and a credit line SHALL link to
  `https://www.componentdock.com/` branded "Component Dock"
- **AND** the "More templates at Component Dock" credit line SHALL also
  be present

### Requirement: Astro static architecture

The page SHALL be a static Astro export: `.astro` components for every
band with no behaviour, and `client:load` React islands ONLY for the
three behaviour holders (Header, HeroSlider, Subscribe).

#### Scenario: Static-first export

- **GIVEN** `npm run build` runs for `apps/trailhead`
- **WHEN** `dist/index.html` is inspected
- **THEN** it SHALL contain exactly THREE `<astro-island>` elements with
  `client="load"` (Header, HeroSlider, Subscribe) and their collapsed
  SSR state
- **AND** the `.astro` bands SHALL ship no client JavaScript of their
  own (no `<script src>`, no inline behaviour scripts)

#### Scenario: Coverage boundary

- **GIVEN** `npx vitest run` runs with coverage
- **WHEN** the thresholds are evaluated
- **THEN** instrumented files (islands, data, build-output test) SHALL
  be at 100% lines/functions/branches/statements
- **AND** `.astro` files SHALL be excluded from the coverage tool and
  verified instead by `npx astro check` plus the build-output test
  asserting the exported HTML (per docs/verification.md)

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/trailhead/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit/PR text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/trailhead/` (content + filenames,
  excluding node_modules/dist/.astro) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** none SHALL contain the source template's name (the build-output
  test assembles both words at runtime per docs/verification.md)
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Spec-first, TDD and gates

The implementation SHALL follow the pipeline's binding rules: a spec
file committed before any implementation, tests authored first and
executed red before the implementation exists, and all four gates
(`npx astro check`, `npx eslint .`, `npx vitest run` with coverage, `npm
run build`) run for real on the final tree before every push.

#### Scenario: Red then green

- **GIVEN** the spec is committed
- **WHEN** the tests are authored
- **THEN** `npx vitest run apps/trailhead` SHALL fail (red) before the
  implementation files exist
- **AND** after the implementation, the same command SHALL pass (green)
  with 100% coverage on the instrumented files

## Verification checklist

- [x] `npm run spec:validate` passes (218 passed / 0 failed)
- [x] `apps/trailhead` created with package `@free-astro-templates/trailhead`
- [x] TDD: tests written first and the RED state executed before the
      implementation (`npx vitest run apps/trailhead` → 4 test files
      failed on unresolved `./Header` / `./HeroSlider` / `./Subscribe` /
      `../data` imports), then implementation → green (5 files, 31/31
      tests)
- [x] 100% coverage lines/functions/branches/statements on instrumented
      files (islands + data; `.astro` excluded per docs/verification.md
      and verified by the build-output test) — gate measured
      11013/11013 stmts, 4495/4495 branches, 4605/4605 funcs,
      10167/10167 lines, 810/810 files fully covered; trailhead scoped:
      4 files 100% ×4 (71 lines)
- [x] Design tokens in `@theme`: primary scale `#2f89fc … #093a78`
      (primary-500 `#2f89fc`), ink `#000000`, body `#808080`, entry
      `#666666`, meta `#b3b3b3`, soft `#edf0f5`, faint `#d9d9d9`,
      fainter `#bfbfbf`, nature `#28a745`, travel `#dc3545`, lifestyle
      `#ffc107`, sports `#007bff`, footer `#333333`, footer-link
      `#999999`, footer-text `#737373`; Muli via Google Fonts
- [x] Section order matches the original 1:1 (see Design reference)
      — build-output asserts the id order home → featured → highlights →
      popular → categories → footer
- [x] Hero slider with slide switching and accessible controls
      (aria-labels); overlay + chip + white serif title + avatar byline
- [x] Category chips colored per category, uppercase, letter-spaced,
      radius 4px (29 `tracking-[0.2em]` chips in the export)
- [x] Retro layout cards with gradient overlays and bottom-left titles;
      hentry radius 4px (4 `bg-gradient-to-t` / `from-black/80` scrims)
- [x] Radii: 4px on chips/cards; 50% circles only for social icons,
      author avatars, and slider arrows (`rounded-full` ×20 = 15 socials + 3 avatars + 2 arrows)
- [x] Footer `#333333` with white headings, two quick-menu columns,
      Subscribe island (prevented default + status confirmation), 5
      social icons, Component Dock credit
- [x] Placeholder images via `picsum.photos/seed/trailhead-<n>/<w>/<h>`;
      no assets copied; brand glyphs as inline SVG (33 images, 33
      unique seeds, 4 island preloads)
- [x] Exactly THREE `client:load` islands (Header, HeroSlider,
      Subscribe); all other bands static `.astro`
- [x] Anchor hygiene: 0 `href="#"`, 0 `href="/"`, every target id
      present (57× #home, 5× #highlights, 2× each #popular #featured
      #categories)
- [x] After the green gate: TEMPLATES.md Hikers (line 266) `[~]` →
      `[x]` + README status (total 2928 · done 509 · wip 0 · todo 2419) + PIPELINE record
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in
      this spec, TEMPLATES.md and the commit text (sweeps: 0/0 in
      content + filenames, 0 in dist)
