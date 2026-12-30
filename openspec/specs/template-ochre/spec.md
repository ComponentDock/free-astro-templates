# Template: Ochre (Blog Template)

## Purpose

Ochre is a single-page lifestyle/fashion blog website template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib free "Lifeleck" website template design
(source: https://colorlib.com/wp/template/lifeleck/), built under a DIFFERENT
name (Ochre — a natural earth pigment, matching the design's rust-orange
`#fc4600` accent) per the monorepo naming mandate, with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript, with a single React
island for the interactive header.

## Design reference (replication findings)

- **Original:** ColorLib "Lifeleck" — lifestyle blog template. TEMPLATES.md
  has TWO copies of this item (lines 271 and 441 under Blog; duplicate lines
  exist for some items; implementer must mark ALL copies when done).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/ochre` (app source + `src/index.css` tokens),
  ported section-for-section. **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/lifeleck/` and the TEMPLATES.md
  screenshot (`lifeleck-free-template.jpg`, 1200×946) — cross-checked, all
  match. The demo brands itself "Lifeleck"; the recreation uses the NEW name
  **Ochre** (brand orange #fc4600).
- **Visual design:** minimalist, high-contrast white lifestyle-blog aesthetic
  with a rust-orange accent. White sticky header (serif logo left, centered
  nav, search icon + dark-mode toggle + social icons right, hamburger below
  `md`). Hero banner: 3 equal image columns; each has an overlapping white
  text card pulled up over the bottom of the image (`-mt-16`, `max-width:
320px`) with an orange category line ("Fashion / Life style"), a serif h2
  title, and a gray "Posted on …" date line. Below: a 2-column blog grid (8
  entries) with the same overlapping white card pattern (`-mt-10`,
  `max-width: 300px`), a right sidebar (search box, Categories list, Popular
  Feeds with thumbnails, Subscribe email form with arrow button), a centered
  orange "Load More" button, and plain-text pagination (Previous 1 2 3 Next).
  A full-width Instagram-style social strip (6 square image tiles with hover
  overlay + camera icon), then a light-gray footer (`#f7f7f7`) with four
  widget columns (About Us, Contact Info, Important Link, Newsletter) and a
  copyright bar.
- **Structure (1:1, index page):** header (site name, nav Home/Archive/
  Category/Contact, search button, dark-mode toggle, 4 social icons,
  hamburger → mobile nav) → banner (3 posts) → `main` wrapper → blog grid
  (8 posts, 2-col) + Load More + Pagination in the left column, sidebar in
  the right column of a `lg:grid-cols-3` grid → social strip (6 tiles) →
  footer (4 widgets + copyright + 4 socials).
- **Design tokens (from the React reference `src/index.css`, which measured
  them from the original stylesheet):** brand orange **`#fc4600`** (category
  lines, Load More bg, arrow-button bg), dark **`#2a2a2a`** (headings,
  pagination links, Load More hover), footer/soft **`#f7f7f7`**, date/excerpt
  gray **`#888888`** (body), muted **`#999999`**, border line **`#eeeeee`**;
  fonts **Lora** (serif body + headings, 400/700) and **Cardo** (400/700),
  both via one Google Fonts `<link>`; no sans font.
- **Recreation decisions (carried over from the React reference):** photos →
  seeded picsum placeholders (`picsum.photos/seed/ochre-<n>/<w>/<h>` —
  3 banner + 8 posts + 3 popular feeds + 6 social tiles = 20 seeds); icons →
  lucide-react geometry rendered inline in `.astro` / in the island; brand
  social icons as inline SVG (`viewBox="0 0 24 24"`, `fill="currentColor"`);
  fonts via Google Fonts `<link>`; the header search button is a plain icon
  button (no overlay); pagination is a static 4-link control (Previous 1 2 3
  Next) with Previous `aria-disabled`; no assets copied.
- **Astro interactivity policy (this repo):** everything ships as static
  `.astro` markup except **exactly ONE React island — `Navbar`
  (`client:load`)** — because the dark-mode toggle (class flip on
  `<html>` + `localStorage` persistence) and the hamburger→mobile-menu swap
  are genuine behaviour. Banner, BlogGrid, LoadMore, Pagination, Sidebar,
  SocialConnect and Footer carry no handlers in the reference, so they ship
  with zero JS. `.astro` files are excluded from the coverage tool and are
  verified by `npx astro check` plus the build-output test (see
  docs/verification.md).

Ochre lives in `apps/ochre` and uses shared code from `packages/ui`
(`cn` in `.astro` frontmatter, `ButtonLink` classes cn()-merged for LoadMore,
React components only inside islands).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                              |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Brand (stated in this prep) | `#fc4600` | live sheet paints it ×44 — `background-color` on `.btn_1`; style.css (152,893 B, sha256 84578427ca0e) · <https://preview.colorlib.com/theme/lifeleck/> |

Recorded so the palette is machine-readable: the prep already states this colour in its design notes, and this row carries the same value with the live-sheet evidence.

## Requirements

### Requirement: Header with logo, navigation, search and social icons

The system SHALL render a white sticky header with the site name, a centered
link list, a search icon button, a dark-mode toggle, social icon links, and a
hamburger that reveals a mobile nav below `md`.

#### Scenario: Header content

- **GIVEN** the Ochre page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the site name "Ochre" linking to `#top`
- **AND** it SHALL show links Home, Archive, Category, and Contact in a
  `nav` labelled "Main"
- **AND** it SHALL show a search icon button with an accessible label
- **AND** it SHALL show social icon links (Facebook, X, Instagram, Pinterest)
- **AND** Home SHALL carry `aria-current="page"`

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle (label "Toggle dark mode")
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the preference SHALL be persisted to `localStorage` under
  `ochre-theme` (`dark` / `light`)
- **AND** the toggle SHALL swap the Sun/Moon glyph to reflect the mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at any width
- **WHEN** the user presses the hamburger (`aria-expanded="false"`,
  label "Open menu")
- **THEN** a `nav` labelled "Mobile" with the four links SHALL appear
- **AND** pressing the control again (label "Close menu") or choosing a link
  SHALL close it again

### Requirement: Banner posts

The system SHALL render three banner image posts, each with an overlapping
white card containing a category, a title, and a date.

#### Scenario: Banner content

- **GIVEN** the page is rendered
- **WHEN** the banner section is displayed
- **THEN** it SHALL show three banner posts in a `section` labelled
  "Featured posts"
- **AND** each post SHALL show a category line "Fashion / Life style"
- **AND** each post SHALL show a title and a "Posted on" date line

### Requirement: Blog grid

The system SHALL render a two-column grid of blog posts, each with an image
and an overlapping white card with a category, a title, and a date.

#### Scenario: Post entries

- **GIVEN** the page is rendered
- **WHEN** the blog grid is displayed
- **THEN** it SHALL show eight posts in a two-column grid (`sm:grid-cols-2`)
  in a `section` labelled "Blog posts"
- **AND** each post SHALL show a category, a title, and a date

### Requirement: Sidebar

The system SHALL render a sidebar with a search form, a Categories list, a
Popular Feeds list, and a Subscribe form.

#### Scenario: Sidebar widgets

- **GIVEN** the page is rendered
- **WHEN** the sidebar is displayed
- **THEN** it SHALL show a `role="search"` form with a search input and a
  submit button
- **AND** it SHALL show a "Categories" heading with six category links
- **AND** it SHALL show a "Popular Feeds" heading with three feed items
- **AND** it SHALL show a "Subscribe" heading with an email input and a
  subscribe button

### Requirement: Load more button and pagination

The system SHALL render a centered "Load More" button and plain-text
pagination below the grid.

#### Scenario: More content controls

- **GIVEN** the blog grid is displayed
- **WHEN** the user scrolls past the grid
- **THEN** a "Load More" link styled as the reference's orange button
  (`bg-brand … hover:bg-ink`) SHALL be visible
- **AND** pagination links (Previous, 1, 2, 3, Next) SHALL be visible with
  Previous `aria-disabled` and page 1 `aria-current="page"`

### Requirement: Social connect strip

The system SHALL render a full-width strip of six image tiles with
Instagram-style hover overlays.

#### Scenario: Social tiles

- **GIVEN** the page is rendered
- **WHEN** the social connect section is displayed
- **THEN** it SHALL show six square image tiles in a `section` labelled
  "Instagram"
- **AND** each tile SHALL expose an accessible label "Instagram tile N"

### Requirement: Footer

The system SHALL render a light-gray footer with four widget columns and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show widget headings About Us, Contact Info, Important
  Link, and Newsletter
- **AND** it SHALL show a copyright line "Copyright © <year> Ochre. All
  rights reserved | This template is made with ♥ by Component Dock"
  (heart glyph inline, credit link `target="_blank"`)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Ochre page is built
- **WHEN** `astro build` emits `dist/index.html`
- **THEN** the page SHALL compose the header, banner, blog grid with
  sidebar, load-more and pagination, social strip, and footer in the
  expected order
- **AND** the document title SHALL be "Ochre — Blog Template"
- **AND** the export SHALL contain exactly ONE `<astro-island>` (the
  Navbar) with `client="load"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/ochre/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/ochre/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `apps/ochre` exists with package name `@free-astro-templates/ochre`
- [x] `astro.config.mjs` sets `output: 'static'` with the react + tailwindcss
      integrations (no server adapter)
- [x] Fonts Lora (400/700) + Cardo (400/700) via Google Fonts `<link>` in
      `index.astro`
- [x] Brand orange `#fc4600`, dark `#2a2a2a`, footer `#f7f7f7`, gray
      `#888888`, muted `#999999`, line `#eeeeee` defined in `@theme`
- [x] Section order matches the reference 1:1 (header → banner (3) → blog
      grid (8, 2-col) + sidebar (search/categories/feeds/subscribe) → load
      more + pagination → social strip (6 tiles) → footer (4 widgets))
- [x] Overlapping white card pattern on banner and post cards
- [x] Exactly ONE React island (`Navbar`, `client:load`); all other bands
      are static `.astro` with zero JS
- [x] `.astro` files excluded from coverage; verified by `astro check` +
      `src/build-output.test.ts` (docs/verification.md)
- [x] TDD red executed before implementation
- [x] Four gates pass: `npx astro check` · `npx eslint .` ·
      `npx vitest run` (100% coverage) · `npm run build`
- [x] TEMPLATES.md: mark BOTH Lifeleck copies (lines 271 and 441) `[~]` →
      `[x]`
- [x] `npm run readme:status` regenerates README Templates status table
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
