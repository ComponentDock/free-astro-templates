# Template: Tome (Blog Template)

## Purpose

Tome is a single-page blog template in the free-astro-templates monorepo.
It is an Astro recreation of the ColorLib free "Libro" website template
design (see TEMPLATES.md: the single item at line 270 under Blog, carrying
the `componentdock-demo-tome.surge.sh` demo URL), built under a different
name with the monorepo stack: Astro (static output) + Tailwind CSS 4 +
TypeScript + React islands.

Tome recreates the split-screen fashion-blog design: a white page with a
pink (`#ee76ad`) accent, a fixed transparent header (uppercase wordmark +
circular hamburger), a half-width slide-out navigation panel with a
cyan→pink gradient that carries the copyright/credit line, a left
sticky full-height photo hero slider with an overlaid category tag and
headline, and a right column with an eight-entry two-column article grid
and circular pagination. Type is Work Sans (body, weight 300) + Playfair
Display (headings).

## Design reference (replication findings)

- **Original:** ColorLib "Libro" — blog template, Blog category (source:
  https://colorlib.com/wp/template/libro/). TEMPLATES.md has ONE copy of
  this item (line 270 under Blog — its demo URL appears nowhere else).
  Screenshot: `libro-free-template.jpg` (1200×993) — white split layout,
  fixed header with spaced uppercase wordmark + round hamburger, left
  photo hero with bordered category tag and serif headline, right
  two-column post grid with pink meta lines, circular pagination, and a
  half-width gradient slide-out menu. The demo brands itself "libro";
  our recreation uses the NEW name **Tome**.
- **Primary reference:** the React pipeline's finished app
  `free-react-templates/apps/tome` — its source is ported
  section-for-section (layout, copy, colors, fonts, responsive
  behaviour) into Astro bands + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/libro/ and the TEMPLATES.md
  screenshot — cross-checked for visual fidelity.
- **Layout (1:1), section order:** the React reference's own component
  boundaries are preserved:
  1. Fixed header (React `Header` + `SlideOutNav` share one open-state →
     **island `Header`, client:load**, rendering the fixed bar AND the
     slide-out panel as a fragment): a `fixed inset-x-0 top-0 z-50` bar
     with the uppercase spaced "Tome" wordmark (link → `#top`, white,
     `drop-shadow-md`) and a circular `bg-white/90` hamburger whose
     three black bars cn-merge into an X when open
     (`aria-expanded`, label "Open menu" ⇄ "Close menu"). The
     slide-out panel is `nav[aria-label="Main menu"]`,
     `fixed inset-y-0 left-0 z-[100] w-1/2` with
     `bg-gradient-to-br from-cyan to-brand`, a rounded close button
     (lucide X geometry), six `font-display text-3xl` white links
     (Home marked `aria-current="page"`, hover/focus underline bar
     sweeping in from the left, link click closes), and the copyright
     line "Copyright © <year>. All rights reserved | This template is
     made with ♥ by Component Dock" (lucide Heart geometry + the
     Component Dock credit link → https://www.componentdock.com/).
     Escape closes the panel.
  2. Hero slider (React `HeroSlider` → **island `HeroSlider`,
     client:load**): `section aria-label="Featured slides"`,
     `relative h-[70vh] overflow-hidden bg-black lg:sticky lg:top-0
     lg:h-screen lg:w-[44%]` — one 900×1200 seeded photo
     (`object-cover`, `alt` = the slide headline) that swaps on a 5 s
     autoplay interval (wrap-around), a `bg-black/40` scrim, the
     lower-left bordered uppercase category tag (Fashion / Model) and
     the `font-display` h1 headline, plus 2 indicator dots
     (`aria-label="Go to slide N"`, `aria-current` reflects the active
     slide, active dot `bg-brand`).
  3. Blog grid (React `BlogGrid` → **static `BlogGrid.astro`**,
     `section aria-label="Blog entries"`, `sm:grid-cols-2` with
     `gap-x-8 gap-y-14`): eight `article` cards, each a photo link
     (600×400 seeded, `h-56 w-full object-cover`,
     `group-hover:scale-110`), then the uppercase `tracking-[2px]`
     pink meta line (`date · author`, both links → `#top`), the
     `font-display text-[28px]` title link (black → brand on group
     hover) and the `text-sm font-light` excerpt.
  4. Pagination (React `Pagination` → **static `Pagination.astro`**,
     `nav aria-label="Pagination"`): a centered row of circular
     controls — prev (lucide ChevronLeft geometry), five numbered
     page buttons (page 1 `aria-current="page"` on
     `bg-brand text-white`, others `border-line` with brand
     hover/focus), next (lucide ChevronRight geometry). The reference
     buttons carry no handlers, so they ship as static `<button>`s.
- **Design tokens (from the reference stylesheet):** brand pink
  **`#ee76ad`** (meta lines, active page, hover); cyan **`#29bae4`**
  (the panel gradient's other stop); body text **`#737373`**;
  pagination border **`#cccccc`**; loader orange `#f96d00` (declared by
  the reference, unused by the markup). The primary scale 50–900 is
  redeclared after the shared tokens import so shared Button/ButtonLink
  classes would render brand pink. Type: **Work Sans** (body, weight
  300) + **Playfair Display** (headings/display), both via ONE Google
  Fonts `<link>` (font files NOT copied).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/tome-<seed>/<w>/<h>` — `tome-hero-1..2` at
  900×1200, `tome-b1..b8` at 600×400); icons → lucide 1.89.0 geometry
  rendered inline (ChevronLeft/ChevronRight in the static pagination,
  X + Heart inside the island from `lucide-react`); no assets copied;
  copy ported verbatim from the React reference (including the `’`
  typographic apostrophes).
- **Deviation from the React reference (documented, one):** the React
  reference unmounts `SlideOutNav` while closed
  (`if (!open) return null`), so its Component Dock credit line never
  appears in a static export. The build-output test contract
  (docs/verification.md) requires the Component Dock link in the
  exported HTML, so the panel ships **SSR'd in its closed state** —
  `-translate-x-full`, `aria-hidden="true"` and `inert` while closed,
  `translate-x-0` and interactive when open. The visible design and
  the behaviour are unchanged (the panel is off-screen until the
  hamburger is pressed; Escape and link-click still close it), only
  the closed-state DOM differs.
- **Island policy for this template:** exactly TWO `client:load`
  islands — `Header` (owns the menu open state; renders the fixed bar
  and the slide-out panel) and `HeroSlider` (stateful 5 s autoplay
  carousel). Everything else is static `.astro` markup — the eight
  article cards and the pagination row ship zero JS. The
  `@custom-variant dark` declaration is kept (repo convention,
  docs/conventions.md); the reference ships no `dark:` utilities.

Tome will live in `apps/tome` and uses shared code from `packages/ui`
(`cn` for class merges in `.astro` frontmatter and in islands).

## Requirements

### Requirement: Page shell

The system SHALL export a static HTML page with the template title, the
reference typefaces, and a Component Dock credit link.

#### Scenario: Document shell

- **GIVEN** the Tome page is built
- **WHEN** `dist/index.html` is read
- **THEN** it SHALL carry `<html lang="en">`, the title "Tome — Blog
  Template", a meta description and a viewport tag
- **AND** the head SHALL load Work Sans and Playfair Display from one
  Google Fonts stylesheet link (no bundled font files)
- **AND** the body SHALL paint a white background with body text
  `#737373` at font weight 300 and an `id="top"` anchor target

#### Scenario: Design tokens

- **GIVEN** the app stylesheet is built
- **WHEN** the CSS is inspected
- **THEN** it SHALL define `--color-brand: #ee76ad`, `--color-cyan:
  #29bae4`, `--color-body: #737373`, `--color-line` (minified
  `#cccccc`), plus `--font-sans` (Work Sans) and `--font-display`
  (Playfair Display)
- **AND** the primary scale SHALL be redeclared after the shared tokens
  import so shared Button/ButtonLink classes render brand pink
- **AND** it SHALL NOT carry the shared indigo `#4f46e5`/`#6366f1` or
  the shared `Inter` font as a used token

### Requirement: Fixed header with hamburger

The system SHALL render a fixed header with the site wordmark and a
hamburger toggle. The header SHALL ship as part of a single React
island (`Header`, `client:load`) because it owns the menu open state.

#### Scenario: Header content

- **GIVEN** the Tome page is rendered
- **WHEN** the fixed header bar is displayed
- **THEN** it SHALL show the uppercase spaced "Tome" wordmark linking
  to `#top` with an accessible name of "Tome"
- **AND** it SHALL show a hamburger toggle button whose accessible
  label is "Open menu" while closed and `aria-expanded` is `false`

#### Scenario: Toggle reflects the open state

- **GIVEN** the header is displayed
- **WHEN** the user presses the hamburger toggle
- **THEN** the toggle SHALL report `aria-expanded="true"` with the
  label "Close menu" and its three bars SHALL animate into an X shape
- **AND** pressing it again SHALL close the panel and restore
  `aria-expanded="false"` with the label "Open menu"

### Requirement: Slide-out navigation

The system SHALL render a half-width slide-out navigation panel with
the reference link list and the Component Dock credit line, mounted
inside the `Header` island.

#### Scenario: Panel content

- **GIVEN** the slide-out panel is open
- **WHEN** the panel (`aria-label="Main menu"`) is displayed
- **THEN** it SHALL fill the left half of the viewport with the
  cyan-to-brand diagonal gradient
- **AND** it SHALL show six display-font white links — Home, Fashion,
  Model, Travel, About us, Contact — with Home marked
  `aria-current="page"`
- **AND** it SHALL show a close button labelled "Close menu" with the
  lucide X glyph

#### Scenario: Closing the panel

- **GIVEN** the panel is open
- **WHEN** the user activates a panel link, the close button, or
  presses the Escape key
- **THEN** the panel SHALL close (hamburger back to "Open menu" /
  `aria-expanded="false"`)
- **AND** pressing other keys SHALL NOT close it

#### Scenario: Credit line in the static export

- **GIVEN** the Tome page is built
- **WHEN** `dist/index.html` is read
- **THEN** the panel SHALL be present in its closed state
  (`-translate-x-full`, `aria-hidden`, `inert`) — the documented
  deviation from the reference, which unmounts it
- **AND** the panel SHALL carry the copyright line "Copyright ©
  <year>. All rights reserved | This template is made with ♥ by
  Component Dock" with a heart glyph
- **AND** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/` whose text names Component Dock

### Requirement: Hero slider

The system SHALL render the left split of the page as a full-height
photo hero slider with an overlaid category tag and headline. The
slider SHALL ship as a React island (`HeroSlider`, `client:load`).

#### Scenario: Hero content

- **GIVEN** the Tome page is rendered
- **WHEN** the hero section (`aria-label="Featured slides"`) is
  displayed
- **THEN** it SHALL show the current slide's 900×1200 seeded photo
  with `alt` set to the slide headline, under a `bg-black/40` scrim
- **AND** the lower-left overlay SHALL show the bordered uppercase
  category tag (Fashion on the first slide) and the display-font h1
  headline ("Popular Lifestyle with Fashion & Modeling")
- **AND** it SHALL be `h-[70vh]` on small screens and sticky
  full-height 44%-wide on `lg:`

#### Scenario: Slider behaviour

- **GIVEN** the slider has two slides
- **WHEN** the page has been open for the 5000 ms interval
- **THEN** the visible slide SHALL advance and wrap around at the end
- **AND** activating a dot (`aria-label="Go to slide N"`) SHALL jump
  directly to that slide and mark it `aria-current` while the other
  dot is `aria-current="false"`

### Requirement: Blog grid

The system SHALL render eight article cards in a two-column grid as
static `.astro` markup.

#### Scenario: Card content

- **GIVEN** the Tome page is rendered
- **WHEN** the blog section (`aria-label="Blog entries"`) is displayed
- **THEN** it SHALL show eight `article` cards in a `sm:grid-cols-2`
  grid
- **AND** each card SHALL show a 600×400 seeded photo link, the
  uppercase pink `date · author` meta line, a display-font title link
  (black, brand on hover) and the excerpt
- **AND** the eight titles and excerpts SHALL match the reference
  copy verbatim

### Requirement: Pagination

The system SHALL render a centered circular pagination row as static
`.astro` markup.

#### Scenario: Page controls

- **GIVEN** the blog grid is displayed
- **WHEN** the pagination nav (`aria-label="Pagination"`) is shown
- **THEN** it SHALL show prev/next circular buttons with lucide
  chevron geometry labelled "Previous page" / "Next page"
- **AND** it SHALL show five numbered buttons labelled "Page N" with
  page 1 marked `aria-current="page"` on the brand-pink filled style
- **AND** exactly one page SHALL be marked current

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/tome/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/tome/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the credit SHALL link to `https://www.componentdock.com/`

#### Scenario: Export hygiene

- **GIVEN** the built export is inspected
- **WHEN** the HTML and CSS are swept for provenance
- **THEN** neither the source-site word nor the source-template word
  SHALL appear anywhere in `apps/tome` (content, filenames or
  `dist/`) — provenance lives only in this spec, TEMPLATES.md and the
  commit text
- **AND** every seeded placeholder, font and credit host in the export
  SHALL be from the allowed set (picsum.photos, fonts.googleapis.com,
  fonts.gstatic.com, www.w3.org, www.componentdock.com)

## Verification checklist

- [ ] `npx openspec validate --specs` passes (0 failed)
- [ ] `apps/tome` created (package `@free-astro-templates/tome`, same
      skeleton as the other Astro apps)
- [ ] TDD: tests written first (red — files fail on missing island
      modules), then implementation (green)
- [ ] 100% coverage lines/functions/branches/statements on the
      instrumented sources (`data.ts` + the three island modules);
      `.astro` files excluded per docs/verification.md and verified by
      `astro check` + the build-output test
- [ ] `npx astro check` clean (0 errors / 0 warnings / 0 hints)
- [ ] `npx eslint .` exit 0; `npm run build` emits `dist/index.html`
- [ ] `npx vitest run` all green including `src/build-output.test.ts`
      (needles pre-measured against the real `dist/`)
- [ ] Tokens: brand `#ee76ad`, cyan `#29bae4`, body `#737373`,
      line `#cccccc`; Work Sans + Playfair Display via ONE Google
      Fonts link
- [ ] Section order matches the reference 1:1 (fixed header →
      `lg:flex` main: sticky hero left / blog grid + pagination right)
- [ ] Header island: spaced uppercase wordmark → `#top`; hamburger
      `aria-expanded` + label swap, bars animate to X
- [ ] Slide-out panel (in the Header island): `Main menu` nav,
      gradient cyan→brand, six display links, Home current, close via
      button / link click / Escape; SSR'd closed with the Component
      Dock credit line in the export
- [ ] Hero island: 2 slides (900×1200) with 5 s autoplay wrap-around,
      category tag + reference headline, 2 dots with `aria-current`
- [ ] Blog grid (static): 8 cards, two-column `sm:grid-cols-2`,
      pink meta line, display titles, excerpts verbatim
- [ ] Pagination (static): prev/next chevron circles + 5 pages, page
      1 current
- [ ] Placeholder images via `picsum.photos/seed/tome-*`; lucide
      geometry (inline static, `lucide-react` in the island); no
      assets copied
- [ ] After green gates: TEMPLATES.md Libro row 270 `[x]`, README
      status regenerated, PIPELINE.md updated; HEAD == origin/main
