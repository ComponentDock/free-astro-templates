# Template: Glyph (Blog Template)

## Purpose

Glyph is a single-page blog template in the free-astro-templates monorepo.
It is an original Astro recreation of the ColorLib free "Opium" website
template design (source: https://colorlib.com/wp/template/opium/), built
under a DIFFERENT name (Glyph — a neutral wordmark, per the monorepo naming
mandate), with the monorepo stack: Astro (static output) + Tailwind CSS 4 +
TypeScript, with THREE React islands: the navbar (Pages dropdown + mobile
menu), the hero banner slider and the newsletter form (mounted twice —
sidebar + footer).

## Design reference (replication findings)

- **Original:** ColorLib "Opium" — blog template
  (source: https://colorlib.com/wp/template/opium/). TEMPLATES.md has THREE
  copies of this item (lines 279, 1803 and 2495 — mark EVERY copy `[x]` when
  done; one demo URL `componentdock-demo-glyph.surge.sh`, ROW-MULTI).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/glyph` (app source + `src/index.css` tokens),
  ported section-for-section. **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/opium/` and the TEMPLATES.md
  screenshot (`opium-free-template.jpg`).
- **Visual design (from the reference port + the source stylesheet):** clean
  minimal blog on white. Transparent header over the hero: bold uppercase
  "Glyph" wordmark left, centered uppercase nav (Home / Category / Archive /
  Contact + a "Pages" dropdown with Single Blog / Elements), four social
  icons right (bordered by a left hairline), `lg:hidden` hamburger opening a
  right-hand slide-in dialog (overlay + `nav[aria-label="Mobile"]` with the
  same links, an expandable Pages submenu and the socials). Hero banner:
  full-width seeded photo (`bg-cover`, `#f9f9ff` fallback) with a white
  content card overlaid on the right — black pill "Gadgets" category tag,
  date "March 14, 2018" + comment count "05" (lucide Calendar /
  MessageSquare), bold 24px title, excerpt, outlined "Read More" button
  (38px, 5px radius, hover → accent) — auto-advancing every 4000ms with
  square prev/next controls. Blog grid (`max-w-6xl`, `lg:grid-cols-12` with
  an 8-col content column): nine `blog_style1` cards in
  `md:grid-cols-2 lg:grid-cols-3` — photo on top, white text panel pulled
  `-mt-25` (100px) over it with the soft `0px 10px 20px 0px
rgba(153,153,153,0.1)` shadow, light bordered category pill, meta row,
  24px black title (hover → accent), excerpt, "Read More". Pagination:
  square 01–04 + 09 links, active page black/white, `aria-current="page"`.
  Right sidebar (five bordered `#f9f9ff` widget cards, 30px padding, titles
  with a 30×4px accent bar): Search (`role="search"` input + square icon
  submit), About author (150px round avatar, "Charlie Barber" / "Senior
  blog writer", bio, four socials), Popular Posts (four 80×80 thumb rows
  with relative times), Newsletter (blurb + the shared newsletter island —
  black Subscribe button), Post Categories (Technology 37 / Lifestyle 24 /
  Fashion 59 / Art 29 / Food 15 / Architecture 09 / Adventure 44, dotted
  separators, hover → accent). Footer: dark `#222222`, four columns (About
  Us / Newsletter "Stay updated with our latest trends" + the newsletter
  island with an accent arrow button / Instagram Feed 3×2 grid / Follow Us
  "Let us be social" + socials), bottom bar over a `#191919` border —
  "Copyright © All rights reserved | This template is made with ♥ by
  Component Dock" with the accent heart and credit link.
- **Design tokens (from the React reference `src/index.css`, measured from
  the original stylesheet):** accent **`#6f6fff`** (nav hover/active, widget
  title bars, button hover, category/title hovers, footer links + heart),
  ink **`#000000`** (headings, nav, active pagination), body/meta
  **`#777777`**, soft **`#f9f9ff`** (banner fill, light pills, blog button,
  widget cards), line **`#e9e9e9`** (1px borders), footer **`#222222`**,
  foot-input **`#191919`**, plus a full primary scale (50 `#efefff` … 900
  `#3a3aa6`, 500/600 `#6f6fff`, 700 `#5a5aef`) so the shared Button renders
  accent fills; font **Inconsolata** (Google Fonts, 400 + 700) for
  everything, body line-height 1.7.
- **Recreation decisions (carried over from the React reference):** photos →
  seeded picsum placeholders (`picsum.photos/seed/glyph-<n>/<w>/<h>` — hero
  background 1600×700, grid cards 750×500, author 150×150, popular thumbs
  80×80, instagram 80×80); icons → lucide-react geometry inside the islands
  (ChevronDown / Menu / X / ArrowRight / Calendar / MessageSquare /
  ChevronLeft / ChevronRight) and inline SVG in the static bands (the five
  brand glyphs `viewBox="0 0 24 24"` `fill="currentColor"`, the footer
  heart); Inconsolata via ONE Google Fonts `<link>`; the logo is recreated
  as a text wordmark; the hero slider auto-advances (owl-carousel in the
  original) with prev/next controls; the newsletter forms validate email
  client-side and show a success state; nav has a "Pages" submenu
  (dropdown on desktop, expandable inside the mobile dialog).
- **Structure (1:1, section order):** header (wordmark / desktop nav with
  the Pages dropdown / socials / hamburger + mobile dialog) → hero banner
  slider → content row (`max-w-6xl`, 8-col blog grid + pagination | 4-col
  sidebar) → dark four-column footer (newsletter island in the Newsletter
  column) → copyright bar with the Component Dock credit.
- **Component Dock attribution:** the source's own credit line ("…made
  with ♥ by …") is recreated with the Component Dock credit (link to
  https://www.componentdock.com/) — chrome, not source copy.

Glyph lives in `apps/glyph` and uses shared components from `packages/ui`
(Button, cn) plus the shared tokens stylesheet.

## Design tokens

| Token                       | Value     | Evidence in the reference                                                                                                                |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#6f6fff` | measured from the React reference `src/index.css` (extracted from the live sheet) — nav hover, widget bars, button hover, footer accents |

Recorded so the palette is machine-readable: the value above is the accent
the reference port ships in `@theme`, and the same value is redeclared on
the shared primary scale so the shared Button renders accent fills.

## Requirements

### Requirement: Navigation bar

The system SHALL render a transparent header over the hero with the site
name, social icons, an uppercase desktop nav with a "Pages" dropdown, and a
mobile dialog menu, as a React island.

#### Scenario: Header content

- **GIVEN** the Glyph page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the site name "Glyph" (replacing the
  original's logo)
- **AND** it SHALL show four social icon links (Facebook, Twitter, Behance,
  Dribbble) on the right
- **AND** it SHALL show the nav links Home, Category, Archive, and Contact,
  with Home marked `aria-current="page"` in the accent color
- **AND** it SHALL show a "Pages" toggle (`aria-expanded` /
  `aria-haspopup`) opening Single Blog and Elements

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** a dialog SHALL list every nav link plus an expandable Pages
  submenu and the socials
- **AND** choosing any link, pressing the close button, or clicking the
  overlay SHALL close the menu

### Requirement: Hero banner slider

The system SHALL render a hero banner with a background photo and an
auto-advancing text slider of featured posts on the right side, as a React
island.

#### Scenario: Hero slide content

- **GIVEN** the page is rendered
- **WHEN** the hero slider displays a slide
- **THEN** the slide SHALL show a black category pill ("Gadgets")
- **AND** it SHALL show the date "March 14, 2018" and a comment count
  ("05") with lucide calendar/message geometry
- **AND** it SHALL show a bold post title and a short excerpt
- **AND** it SHALL show an outlined "Read More" button

#### Scenario: Slider navigation

- **GIVEN** any hero slide is displayed
- **WHEN** the user presses the next or previous control
- **THEN** the slider SHALL show the corresponding slide, wrapping around
  at both ends
- **AND** the slider SHALL auto-advance every 4000ms and stop when
  unmounted

### Requirement: Blog post grid

The system SHALL render a grid of nine blog posts, three per row on
desktop, each with an image and an overlapping white text panel — as static
`.astro` markup (no behaviour to port).

#### Scenario: Post card content

- **GIVEN** the page is rendered
- **WHEN** the blog grid is displayed
- **THEN** it SHALL show nine post cards in three columns
- **AND** each card SHALL show a light category pill, the date "March 14,
  2018" and a comment count "05"
- **AND** each card SHALL show a 24px black title that turns accent on
  hover, an excerpt and a "Read More" button

#### Scenario: Card layout

- **GIVEN** a post card is displayed
- **WHEN** the card is rendered
- **THEN** the text panel SHALL overlap the top of the image (`-mt-25`,
  100px) with the soft shadow

### Requirement: Pagination

The system SHALL render pagination below the blog grid as static markup.

#### Scenario: Pagination content

- **GIVEN** the blog grid is displayed
- **WHEN** the pagination is rendered
- **THEN** it SHALL show page numbers 01 through 04 and 09 in a nav
  labelled "Blog pagination"
- **AND** the active page SHALL have a black background, white text and
  `aria-current="page"`

### Requirement: Sidebar widgets

The system SHALL render a right sidebar with search, author, popular posts,
newsletter, and post categories widgets — static `.astro` except the
newsletter form island.

#### Scenario: Search widget

- **GIVEN** the sidebar is displayed
- **WHEN** the search widget is rendered
- **THEN** it SHALL show a `role="search"` form with a labelled input
  (placeholder "Search Keyword") and a square submit button

#### Scenario: Author widget

- **GIVEN** the sidebar is displayed
- **WHEN** the author widget is rendered
- **THEN** it SHALL show an avatar, the name "Charlie Barber", the role
  "Senior blog writer", a short bio, and four social links

#### Scenario: Popular posts widget

- **GIVEN** the sidebar is displayed
- **WHEN** the popular posts widget is rendered
- **THEN** it SHALL show the title "Popular Posts"
- **AND** it SHALL show four posts, each with an 80×80 thumbnail, a title
  and a relative time (e.g. "02 Hours ago")

#### Scenario: Newsletter widget

- **GIVEN** the sidebar is displayed
- **WHEN** the newsletter widget is rendered
- **THEN** it SHALL show the title "Newsletter" with a blurb and the
  newsletter island (black Subscribe button)
- **AND** submitting a valid email SHALL show a success state
- **AND** submitting an invalid email SHALL show a validation error

#### Scenario: Post categories widget

- **GIVEN** the sidebar is displayed
- **WHEN** the categories widget is rendered
- **THEN** it SHALL show the title "Post Categories"
- **AND** it SHALL list Technology 37, Lifestyle 24, Fashion 59, Art 29,
  Food 15, Architecture 09, and Adventure 44 on dotted separators
- **AND** hovering a category SHALL turn it the accent color

### Requirement: Newsletter form

The system SHALL render the newsletter form as a React island mounted twice
(sidebar and footer variants) with client-side email validation.

#### Scenario: Newsletter submit

- **GIVEN** a newsletter form is displayed
- **WHEN** the user enters a valid email and presses Subscribe
- **THEN** the form SHALL show a success message (`role="status"`) and
  clear the input
- **AND** submitting an invalid email SHALL show a per-field error
  (`role="alert"`, `aria-invalid`) and no success message
- **AND** a valid submit after an error SHALL recover to the success state

#### Scenario: Variant styling

- **GIVEN** both mounts are rendered
- **WHEN** they are compared
- **THEN** the sidebar variant SHALL use the light input + black Subscribe
  button
- **AND** the footer variant SHALL use the dark `#191919` input + the
  accent icon-only (ArrowRight) submit button from `packages/ui`

### Requirement: Footer

The system SHALL render a dark footer with four columns and a copyright bar
— static `.astro` except the newsletter island in the Newsletter column.

#### Scenario: Footer columns

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show an About Us column with a short description
- **AND** it SHALL show a Newsletter column titled "Stay updated with our
  latest trends" with the newsletter island
- **AND** it SHALL show an Instagram Feed column with a 3×2 grid of square
  thumbnails
- **AND** it SHALL show a Follow Us column ("Let us be social") with four
  social icons

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the copyright bar is rendered
- **THEN** it SHALL show "Copyright © All rights reserved" and a made-with
  line whose heart + credit link name Component Dock in the accent color

### Requirement: Page composition

The system SHALL compose all sections in a single static Astro page with
header/main/footer landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Glyph page is built
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar island in the banner landmark,
  the hero slider island, the blog grid + pagination + sidebar in main, and
  the static footer in contentinfo
- **AND** the document title SHALL be "Glyph — Blog Template"
- **AND** the page wrapper SHALL carry `id="top"` (every internal anchor
  targets it)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the application

The application SHALL NOT carry the source design's provenance: no file
under `apps/glyph/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/glyph/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npm run spec:validate` passes for this spec
- [x] App typechecks (`npx astro check` clean for `apps/glyph`)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for the
      app's instrumented source (islands + data + shared React helpers;
      `.astro` files are excluded from the coverage tool and verified by
      the build-output test)
- [x] Build succeeds (`npm run build -w @free-astro-templates/glyph`)
- [x] Section order matches the reference 1:1 (header → hero banner →
      blog grid + pagination | sidebar → footer → copyright bar)
- [x] Design tokens from the reference used in `@theme` (accent #6f6fff,
      ink #000, body/meta #777777, soft #f9f9ff, line #e9e9e9, footer
      #222222, foot-input #191919, full primary scale for the shared
      Button, Inconsolata font)
- [x] Navbar island: wordmark, Home `aria-current`, Pages dropdown
      (aria-expanded/aria-haspopup), four header socials, hamburger →
      dialog menu with expandable Pages submenu that closes on link click
- [x] Hero island: black pill + meta + title + excerpt + Read More,
      prev/next wrap, 4000ms autoplay, timer cleared on unmount
- [x] Blog grid: nine cards, `-mt-25` overlapping white panel with the
      soft shadow, light pills, 24px titles
- [x] Pagination: 01–04 + 09, active page black with aria-current
- [x] Sidebar: search form, author card, four popular posts, newsletter
      island, seven categories with counts
- [x] Newsletter island ×2: sidebar (black button) + footer (dark input +
      accent arrow Button), validation → alert/status, input cleared
- [x] Footer: four columns, Instagram 3×2 grid, dark bottom bar with the
      Component Dock credit + accent heart
- [x] Placeholder images are seeded picsum (no copied assets); icons from
      lucide-react (islands) / inline SVG (static bands); Inconsolata via
      ONE Google Fonts link
- [x] `build-output.test.ts` asserts the export: title, section order,
      islands collapsed, image seeds, anchor targets, and the Component
      Dock footer link
- [x] `TEMPLATES.md` updated by the implementer (`[~]` → `[x]` on lines
      279, 1803 AND 2495 "Opium")
- [x] README status counts regenerated after bookkeeping
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
