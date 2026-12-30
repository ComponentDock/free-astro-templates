# Template: Newsprint (Magazine Template)

## Purpose

Newsprint is a single-page magazine website template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib free "Magdesign" website template design
(source: https://colorlib.com/wp/template/magdesign/), built under a DIFFERENT
name (Newsprint — a print-newsroom name matching the design's magazine
character) per the monorepo naming mandate, with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript, with four React islands
for the sticky header, the two sliders and the newsletter form.

## Design reference (replication findings)

- **Original:** ColorLib "Magdesign" — magazine template. TEMPLATES.md has
  THREE copies of this item (lines 273, 605 and 2282; duplicate lines exist
  for some items; implementer must mark ALL copies when done — ROW-MULTI,
  grouped by demo URL `componentdock-demo-newsprint.surge.sh`).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/newsprint` (app source + `src/index.css` tokens),
  ported section-for-section. **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/magdesign/` and the TEMPLATES.md
  screenshot (`magdesign-free-template.jpg`) — cross-checked, all match. The
  demo brands itself "Newsprint"; the recreation keeps that assigned name.
- **Visual design:** clean light magazine layout on white. A sticky header
  (white → solid black after 60px of scroll) with a pill search input left,
  the centered bold "Newsprint" wordmark, 4 social glyph circles right and a
  hamburger below `md`, over a bordered desktop nav bar (Home / Categories
  click dropdown / About / Contact + an accent Subscribe pill). Below: a
  "Trending" section (one large `lg:grid-cols-2` feature card — 3:2 photo +
  meta/title/excerpt/author — with tns-style dot navigation), a 3-column
  "featured" card grid, a "Most Popular Posts" section (2 rows per page with
  circular prev/next chevrons), Sports + Business category blocks (2 columns
  of 80px-thumb rows), a `bg-soft` Subscribe band (email input + accent
  button, inline validation) and a white footer (accent CTA heading, three
  widget columns, social circles, copyright bar with Terms/Privacy links and
  the Component Dock credit line).
- **Structure (1:1, index page):** header (Navbar island) → `main`
  (TrendingSlider island → FeaturedGrid → PopularSlider island →
  CategoryBlock → Subscribe island) → footer.
- **Design tokens (from the React reference `src/index.css`, which measured
  them from the original stylesheet):** accent orange **`#f79918`** (nav
  hover/active, dots, footer CTA heading, button), dark teal **`#10495c`**
  (footer widget headings), heading **`#212529`**, body **`#888888`**,
  soft **`#f8f9fa`**, line **`#dee2e6`**, plus a full primary scale
  (50 `#fef4e6` … 900 `#8f4f09`, 500/600 both `#f79918`, 700 `#d97f0e`) so
  the shared Button renders accent orange; font **Poppins** (400/500/600/700)
  via one Google Fonts `<link>`, body 14px weight 400 on white.
- **Recreation decisions (carried over from the React reference):** photos →
  seeded picsum placeholders (`picsum.photos/seed/newsprint-<slug>/<w>/<h>` —
  trend-1…3, feat-1…3, pop-1…4, sport-1…3, biz-1…3, avatar-1…4); icons →
  lucide-react geometry (Search, Menu, X, ChevronDown, ChevronLeft,
  ChevronRight) rendered inside the islands, plus 4 inline-SVG brand glyphs
  (Facebook, Twitter, LinkedIn, YouTube — `viewBox="0 0 24 24"`); fonts via
  Google Fonts `<link>`; no assets copied.
- **Astro interactivity policy (this repo):** everything ships as static
  `.astro` markup except **exactly FOUR React islands, all `client:load`:
  `Navbar`** (scroll → solid-black header state, Categories dropdown,
  hamburger ⇄ mobile menu), **`TrendingSlider`** (dot navigation between
  three feature slides), **`PopularSlider`** (prev/next paging, two rows per
  page) and **`Subscribe`** (email validation → `role="alert"` error /
  `role="status"` success). FeaturedGrid, CategoryBlock, Footer and the
  shared PostMeta/PostAuthor/BrandIcon markup for static bands carry no
  handlers in the reference, so they ship as `.astro` with zero JS.
  `.astro` files are excluded from the coverage tool and are verified by
  `npx astro check` plus the build-output test (see docs/verification.md).
- **Anchor normalization (documented deviations):** the reference ships
  `href="#top"` everywhere but no `id="top"`, and `aria-labelledby`
  `trending-heading` / `featured-heading` / `popular-heading` with no matching
  ids. The port gives every internal link a real target: the page wrapper
  carries `id="top"` (all content/nav/dropdown/footer links → `#top`), the
  Subscribe CTA → `#subscribe` (the section's real id), the Trending and
  Most Popular headings carry `id="trending-heading"` / `id="popular-heading"`
  (optional `id` prop on the shared SectionHeading), and the featured section
  switches to `aria-label="Featured posts"` (it renders no heading).
  0 `href="#"`, 0 `href="/"`, 0 dead targets.

Newsprint lives in `apps/newsprint` and uses shared code from `packages/ui`
(the Button inside the Subscribe island; `@source` registers the ui classes
in the stylesheet).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token               | Value                                            | Evidence in the reference                                             |
| ------------------- | ------------------------------------------------ | --------------------------------------------------------------------- |
| Accent (CTAs/dots)  | `#f79918` (primary-500/600)                      | React `src/index.css` `--color-accent` / `--color-primary-600`        |
| Teal (footer heads) | `#10495c`                                        | React `src/index.css` `--color-teal`                                  |
| Heading / body      | `#212529` / `#888888`                            | React `src/index.css` `--color-ink` / `--color-body`                  |
| Soft / line         | `#f8f9fa` / `#dee2e6`                            | React `src/index.css` `--color-soft` / `--color-line`                 |
| Primary scale       | 50 `#fef4e6` … 900 `#8f4f09` (500/600 `#f79918`) | React `src/index.css` `--color-primary-*`                             |
| Font                | Poppins 400/500/600/700 (body 14px/400)          | React `index.html` Google Fonts `<link>` + `src/index.css` base layer |

## Requirements

### Requirement: Sticky header

The system SHALL render a sticky header with a pill search input
(desktop), the centered brand wordmark linking `#top`, four social glyph
links and a hamburger below `md`, over a bordered desktop navigation bar.

#### Scenario: Header content

- **GIVEN** the Newsprint page is rendered
- **WHEN** the header is displayed
- **THEN** it SHALL be a `banner` containing a `type="search"` input
  labelled "Search" with placeholder "Search...", the "Newsprint" wordmark
  linking to `#top`, and social links Facebook, Twitter, LinkedIn, YouTube
- **AND** the desktop `nav` labelled "Main" SHALL list Home (with
  `aria-current="page"`), the "Categories" dropdown trigger, About and
  Contact, plus an accent Subscribe pill linking to `#subscribe`

#### Scenario: Categories dropdown

- **GIVEN** the desktop nav is displayed
- **WHEN** the "Categories" button (`aria-expanded="false"`) is pressed
- **THEN** a dropdown SHALL reveal the links Travel, Food, Technology,
  Business
- **AND** choosing a category link SHALL close the dropdown again

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at any width
- **WHEN** the hamburger (`aria-expanded="false"`, label "Open menu") is
  pressed
- **THEN** a `nav` labelled "Mobile" SHALL appear with the four nav links
  and the four category links
- **AND** pressing the control again (label "Close menu") or choosing any
  link SHALL close it again

#### Scenario: Scroll state

- **GIVEN** the header is rendered with the page at scroll offset 0
- **WHEN** the user scrolls past 60px
- **THEN** the header SHALL switch from `bg-white` to `bg-black` with the
  raised shadow, and back on scroll up

### Requirement: Trending slider

The system SHALL render a "Trending" section with one large feature card
(3:2 photo + meta/title/excerpt/author) and dot navigation between the
three trending posts.

#### Scenario: Feature card

- **GIVEN** the page is rendered
- **WHEN** the Trending section is displayed
- **THEN** it SHALL be a `section` labelled by `id="trending-heading"`
  showing the first post's category links, date, title, excerpt and author
  byline
- **AND** the heading SHALL read "Trending" with the accent underline

#### Scenario: Dot navigation

- **GIVEN** the Trending section is displayed
- **WHEN** the user presses "Show trending slide 2"
- **THEN** the second post SHALL be displayed, the second dot SHALL carry
  the `bg-accent` active class, and the sr-only text SHALL read
  "Slide 2 of 3"

### Requirement: Featured grid

The system SHALL render a three-column grid of vertical post cards, each
with a 3:2 photo, meta line, title and author byline.

#### Scenario: Three featured cards

- **GIVEN** the page is rendered
- **WHEN** the featured section is displayed
- **THEN** it SHALL render exactly three `article` cards in a
  `md:grid-cols-3` grid
- **AND** each card SHALL show its category links, date, title (linking
  `#top`) and author

### Requirement: Most Popular slider

The system SHALL render a "Most Popular Posts" section paging two post
rows at a time with circular prev/next controls.

#### Scenario: Paging

- **GIVEN** the section is displayed
- **WHEN** the page loads
- **THEN** posts 1 and 2 SHALL be visible and "Previous posts" SHALL be
  disabled
- **AND** pressing "Next posts" SHALL show posts 3 and 4 and disable
  "Next posts"; pressing "Previous posts" SHALL return to posts 1 and 2

### Requirement: Category blocks

The system SHALL render Sports and Business category blocks, each a
two-column list of three compact post rows.

#### Scenario: Category lists

- **GIVEN** the page is rendered
- **WHEN** the Categories section (`aria-label="Categories"`) is displayed
- **THEN** the headings "Sports" and "Business" SHALL each introduce three
  rows with a 120px photo, meta line and title linking `#top`

### Requirement: Subscribe section

The system SHALL render the `id="subscribe"` newsletter band with an
accent Subscribe button and inline email validation as a React island.

#### Scenario: Validation and success

- **GIVEN** the Subscribe island is hydrated
- **WHEN** the user submits an invalid address
- **THEN** a `role="alert"` SHALL show "Please enter a valid email
  address." and no success message SHALL appear
- **AND** when a valid address is submitted the form SHALL be replaced by
  a `role="status"` showing "Thank you for subscribing to the newsletter!"
  and the input SHALL be cleared
- **AND** a subsequent invalid submission SHALL clear the error and show
  the success state again

### Requirement: Footer

The system SHALL render a white footer with an accent CTA heading, three
widget columns, social circles, a copyright bar and the Component Dock
credit line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the h2 "Newsprint Magazine", the widget headings
  Categories / Company / Legal with their links, and social links Facebook,
  Twitter, LinkedIn, YouTube
- **AND** the copyright bar SHALL read "Copyright © <year> All rights
  reserved" with Terms & Conditions and Privacy Policy links
- **AND** the credit line SHALL link "Component Dock" to
  `https://www.componentdock.com/`

### Requirement: Page composition

The system SHALL compose all sections in a single static page with the
header/main/footer landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Newsprint page is built
- **WHEN** `astro build` emits `dist/index.html`
- **THEN** the page SHALL compose header (Navbar) → main (Trending →
  Featured → Most Popular → Categories → Subscribe) → footer in the
  expected order
- **AND** the document title SHALL be "Newsprint — Magazine Template"
- **AND** the export SHALL contain exactly FOUR `<astro-island>` elements
  (Navbar, TrendingSlider, PopularSlider, Subscribe) with `client="load"`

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
`apps/newsprint/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

**Note:** unlike most ports, the reference's own copy never names the source
template — the title is "Newsprint — Magazine Template" — so there is NO
carve-out: the source template's name SHALL occur zero times anywhere under
`apps/newsprint/`.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/newsprint/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the source template's name SHALL appear zero times
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `apps/newsprint` exists with package name
      `@free-astro-templates/newsprint`
- [ ] `astro.config.mjs` sets `output: 'static'` with the react + tailwindcss
      integrations (no server adapter)
- [ ] Poppins 400/500/600/700 via Google Fonts `<link>` in `index.astro`
- [ ] Accent `#f79918`, teal `#10495c`, ink `#212529`, body `#888888`,
      soft `#f8f9fa`, line `#dee2e6` and the primary scale defined in `@theme`
- [ ] Section order matches the reference 1:1 (header → Trending (1 card +
      dots) → 3-card featured grid → Most Popular (2 rows + arrows) →
      Sports/Business categories → Subscribe → footer (CTA + 3 widgets +
      socials + copyright + credit))
- [ ] Exactly FOUR React islands (`Navbar`, `TrendingSlider`,
      `PopularSlider`, `Subscribe`, all `client:load`); all other bands are
      static `.astro` with zero JS
- [ ] Every internal anchor resolves (0 `href="#"`, 0 `href="/"`, 0 dead
      targets — normalized per the spec's anchor notes)
- [ ] `.astro` files excluded from coverage; verified by `astro check` +
      `src/build-output.test.ts` (docs/verification.md)
- [ ] TDD red executed before implementation
- [ ] Four gates pass: `npx astro check` · `npx eslint .` ·
      `npx vitest run` (100% coverage) · `npm run build`
- [ ] TEMPLATES.md: mark ALL THREE Magdesign copies (lines 273, 605, 2282)
      `[~]` → `[x]`
- [ ] `npm run readme:status` regenerates README Templates status table
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
