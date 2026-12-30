# Template: Newswire (News Template)

## Purpose

Newswire is a single-page news/magazine website template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib free "Meranda" website template design
(source: https://colorlib.com/wp/template/meranda/), built under a DIFFERENT
name (Newswire — a wire-service name matching the design's editorial news
character) per the monorepo naming mandate, with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript, with three React islands
for the top bar (mobile menu + search), the hero carousel and the newsletter
form.

## Design reference (replication findings)

- **Original:** ColorLib "Meranda" — news template. TEMPLATES.md has TWO
  copies of this item (lines 274 under Blog and 2287 under Magazine;
  duplicate lines exist for some items; implementer must mark ALL copies
  when done — ROW-MULTI, grouped by demo URL
  `componentdock-demo-newswire.surge.sh`).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/newswire` (app source + `src/index.css` tokens),
  ported section-for-section. **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/meranda/` and the TEMPLATES.md
  screenshot (`meranda-free-template.jpg`) — cross-checked, all match. The
  demo brands itself "Newswire"; the recreation keeps that assigned name.
- **Visual design:** clean light editorial layout on white. A sticky header
  (border-bottom) with the bold "Newswire" wordmark left, three social glyph
  circles + a pill search input + a dark circular search button right (all
  `hidden lg:flex`) and a hamburger below `lg` that reveals a mobile nav of
  uppercase mono links, over a bordered desktop nav bar (B612 Mono, uppercase
  links, Home active with a lime underline). Below: a hero carousel
  (`lg:grid-cols-2` panel on `bg-soft` — 3:2 photo left, "Editor's Pick"
  caption + title + excerpt + meta right — with lime bar dots and prev/next
  arrows), an "Editor's Pick" section (one large post + three text rows), a
  numbered "Trending" list (01–04 + "See All Trends" accent link), a
  standalone `bg-soft` half-post panel, Politics + Business category columns
  (2 × 3 rows with 120×90 photos), "Recent News" rows (first carrying the
  "Editor's Pick" caption), a numbered "Popular Posts" list (01–04 + "See All
  Popular"), numbered pagination (1–4, page 1 current), a `bg-soft`
  newsletter band (pill email input + dark circular send button, inline
  validation) and a minimal white footer (single copyright line with a red
  ♥ and the Component Dock credit).
- **Structure (1:1, index page):** header (TopBar island + static Navbar) →
  `main` (HeroCarousel island → EditorsPick → TrendingList → FeaturedPost →
  CategoryColumns → RecentNews → PopularPosts → Pagination → Subscribe
  island) → footer.
- **Design tokens (from the React reference `src/index.css`, which measured
  them from the original stylesheet):** accent lime **`#8bc34a`** (caption /
  "more" links, active nav underline, dot/button hover, primary scale), ink
  **`#000000`** (wordmark, headlines, dark buttons), body **`#808080`**, soft
  **`#f8f9fa`** (hero panel, featured panel, subscribe band), line
  **`#dee2e6`** (borders), plus a full primary scale (50 `#f7fbf0` … 900
  `#445f27`, 500 `#8bc34a`, 600 `#7cb342`, 700 `#689a38`) so the shared
  Button renders accent lime; fonts **Cabin** (400/500/600/700, sans) and
  **B612 Mono** (400/700, nav) via one Google Fonts `<link>`, body 15px
  weight 400 on white.
- **Recreation decisions (carried over from the React reference):** photos →
  seeded picsum placeholders (`picsum.photos/seed/newswire-<slug>/<w>/<h>` —
  hero-1…3, edit-main, edit-row-1…3, trend-1…4, featured, politics-1…3,
  business-1…3, recent-1…4, popular-1…4); icons → lucide-react geometry
  (Menu, X, Search, ChevronLeft, ChevronRight, Send, Star) rendered inside
  the islands and inlined as SVG in the static bands, plus 3 inline-SVG brand
  glyphs (Facebook, Twitter, Instagram — `viewBox="0 0 24 24"`); fonts via
  Google Fonts `<link>`; no assets copied.
- **Astro interactivity policy (this repo):** everything ships as static
  `.astro` markup except **exactly THREE React islands, all `client:load`:
  `TopBar`** (hamburger ⇄ mobile nav, controlled search form), **`HeroCarousel`**
  (index-based slide switching via bar dots + prev/next arrows) and
  **`Subscribe`** (email validation → `role="alert"` error / `role="status"`
  success). Navbar, EditorsPick, TrendingList, FeaturedPost, CategoryColumns,
  RecentNews, PopularPosts, Pagination, Footer and the static PostMeta /
  SectionTitle markup carry no handlers in the reference, so they ship as
  `.astro` with zero JS. `.astro` files are excluded from the coverage tool
  and are verified by `npx astro check` plus the build-output test (see
  docs/verification.md).
- **Anchor normalization (documented deviations):** the reference ships
  `href="#top"` (×17) everywhere but no `id="top"`. The port gives every
  internal link a real target: the page wrapper carries `id="top"` (all
  content/nav/mobile-menu/footer links → `#top`) and the newsletter section
  carries `id="subscribe"` for symmetry with the other ports. 0 `href="#"`,
  0 `href="/"`, 0 dead targets.

Newswire lives in `apps/newswire` and uses shared code from `packages/ui`
(the Button inside the TopBar and Subscribe islands; `@source` registers the
ui classes in the stylesheet).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token               | Value                                                    | Evidence in the reference                                             |
| ------------------- | -------------------------------------------------------- | --------------------------------------------------------------------- |
| Accent (links/CTAs) | `#8bc34a` (primary-500)                                  | React `src/index.css` `--color-accent` / `--color-primary-500`        |
| Ink / body          | `#000000` / `#808080`                                    | React `src/index.css` `--color-ink` / `--color-body`                  |
| Soft / line         | `#f8f9fa` / `#dee2e6`                                    | React `src/index.css` `--color-soft` / `--color-line`                 |
| Primary scale       | 50 `#f7fbf0` … 900 `#445f27` (600 `#7cb342`)             | React `src/index.css` `--color-primary-*`                             |
| Fonts               | Cabin 400/500/600/700 (body 15px/400), B612 Mono 400/700 | React `index.html` Google Fonts `<link>` + `src/index.css` base layer |

## Requirements

### Requirement: Top bar

The system SHALL render a top bar with the brand wordmark linking `#top`,
three social glyph links and a pill search form (desktop), plus a hamburger
below `lg` that toggles a mobile navigation.

#### Scenario: Header content

- **GIVEN** the Newswire page is rendered
- **WHEN** the top bar is displayed
- **THEN** it SHALL contain the "Newswire" wordmark linking to `#top`,
  social links Facebook, Twitter, Instagram, and (at `lg` and up) a
  `role="search"` form with a `type="search"` input labelled "Search"
  (placeholder "Search...") and a dark circular submit button also
  labelled "Search"
- **AND** the hamburger SHALL start with `aria-expanded="false"` and the
  label "Open menu"

#### Scenario: Mobile navigation

- **GIVEN** the top bar is rendered at any width
- **WHEN** the hamburger is pressed
- **THEN** a `nav` labelled "Mobile" SHALL list Home (accent-coloured),
  Categories, Politics, Business, Health, Design, Sport and Contact
- **AND** the toggle SHALL flip to `aria-expanded="true"` with the label
  "Close menu"
- **AND** pressing the toggle again or choosing any mobile link SHALL
  close the nav

#### Scenario: Search submits without navigating

- **GIVEN** the search form is displayed
- **WHEN** the user types a query and presses the submit button
- **THEN** the form SHALL be prevented from navigating away and the
  typed query SHALL remain in the input

### Requirement: Desktop navigation

The system SHALL render the bordered desktop nav bar (hidden below `lg`)
with the uppercase B612 Mono links.

#### Scenario: Nav links

- **GIVEN** the page is rendered at `lg` or wider
- **WHEN** the `nav` labelled "Main" is displayed
- **THEN** it SHALL list Home, Categories, Politics, Business, Health,
  Design, Sport and Contact as `#top` anchors
- **AND** Home SHALL carry `aria-current="page"` with the lime
  `border-accent` active underline; the other links SHALL start
  `border-transparent` and reveal the lime underline on hover

### Requirement: Hero carousel

The system SHALL render a hero carousel panel with a photo and an
"Editor's Pick" captioned slide, switched by bar dots and prev/next
arrows as a React island.

#### Scenario: First slide

- **GIVEN** the page is rendered
- **WHEN** the hero section (`aria-label="Featured stories"`) is displayed
- **THEN** it SHALL show the first slide's seeded photo, the caption
  "Editor's Pick", its title (an `h2` linking `#top`), excerpt and the
  PostMeta row (author in category · date • read time + star)

#### Scenario: Arrow navigation wraps

- **GIVEN** the hero carousel is hydrated
- **WHEN** "Next slide" is pressed three times from slide 1
- **THEN** the second, third and then first slide titles SHALL be shown
  (index wrap), and "Previous slide" from slide 1 SHALL show the third
  slide

#### Scenario: Dot navigation

- **GIVEN** the hero carousel is hydrated
- **WHEN** "Go to slide 2" is pressed
- **THEN** the second slide SHALL be shown and that dot SHALL carry
  `bg-accent` while the first dot SHALL not

### Requirement: Editor's Pick section

The system SHALL render an Editor's Pick section with one large post card
and three text-only post rows.

#### Scenario: Section content

- **GIVEN** the page is rendered
- **WHEN** the section (`aria-label="Editor's Pick"`) is displayed
- **THEN** the `SectionTitle` heading SHALL read "Editor's Pick"
- **AND** the left column SHALL show the main post's photo, title, excerpt
  and meta row
- **AND** the right column SHALL list three posts, each with title and
  meta row

### Requirement: Trending list

The system SHALL render a numbered Trending list (01–04) with an accent
"See All Trends" link.

#### Scenario: Numbered entries

- **GIVEN** the page is rendered
- **WHEN** the section (`aria-label="Trending stories"`) is displayed
- **THEN** it SHALL render four rows, each with the two-digit index
  (01–04), the post title linking `#top` and its meta row
- **AND** the "See All Trends" link SHALL be accent-coloured and link
  `#top`

### Requirement: Featured post panel

The system SHALL render the standalone `bg-soft` half-post panel with a
photo and the featured post's title and meta.

#### Scenario: Panel content

- **GIVEN** the page is rendered
- **WHEN** the section (`aria-label="Featured post"`) is displayed
- **THEN** it SHALL be a `lg:grid-cols-2` panel on `bg-soft` with the
  seeded photo left and the title (h2, linking `#top`) plus meta row right

### Requirement: Category columns

The system SHALL render Politics and Business category columns, each a
heading plus three post rows with a 120×90 photo.

#### Scenario: Category columns

- **GIVEN** the page is rendered
- **WHEN** the section (`aria-label="Category news"`) is displayed
- **THEN** the `lg:grid-cols-2` grid SHALL show headings "Politics" and
  "Business", each over three rows of photo + title link + meta row

### Requirement: Recent News list

The system SHALL render the Recent News list where the first row carries
the "Editor's Pick" caption.

#### Scenario: Recent rows

- **GIVEN** the page is rendered
- **WHEN** the section (`aria-label="Recent news"`) is displayed
- **THEN** four rows SHALL render, the first prefixed by the accent
  uppercase caption "Editor's Pick"
- **AND** each row SHALL show its title linking `#top` and meta row

### Requirement: Popular posts and pagination

The system SHALL render a numbered Popular Posts list (01–04) with an
accent "See All Popular" link, followed by a numbered pagination control.

#### Scenario: Popular entries

- **GIVEN** the page is rendered
- **WHEN** the section (`aria-label="Popular posts"`) is displayed
- **THEN** four numbered rows SHALL render as in Trending, ending with
  the "See All Popular" accent link

#### Scenario: Pagination

- **GIVEN** the page is rendered
- **WHEN** the `nav` labelled "Pagination" is displayed
- **THEN** it SHALL list pages 1–4 as `#top` anchors
- **AND** page 1 SHALL carry `aria-current="page"` with the darker
  `font-medium text-ink` styling while 2–4 render muted

### Requirement: Subscribe section

The system SHALL render the newsletter band with a pill email input, a
dark circular send button and inline email validation as a React island.

#### Scenario: Validation and success

- **GIVEN** the Subscribe island is hydrated
- **WHEN** the user submits an invalid address (or empty)
- **THEN** a `role="alert"` SHALL show "Please enter a valid email
  address." and no success message SHALL appear
- **AND** when a valid address is submitted the error SHALL clear, the
  input SHALL be emptied and a `role="status"` SHALL show "Thanks for
  subscribing — watch your inbox."

### Requirement: Footer

The system SHALL render a minimal centered white footer with the copyright
line and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL read "Copyright © <year> All rights reserved | This
  template is made with ♥ by …" where the credit anchor names Component
  Dock and links to `https://www.componentdock.com/`

### Requirement: Page composition

The system SHALL compose all sections in a single static page with the
header/main/footer landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Newswire page is built
- **WHEN** `astro build` emits `dist/index.html`
- **THEN** the page SHALL compose header (TopBar + Navbar) → main
  (HeroCarousel → EditorsPick → Trending → Featured → Politics/Business →
  Recent News → Popular Posts → Pagination → Subscribe) → footer in the
  expected order
- **AND** the document title SHALL be "Newswire — News Template"
- **AND** the export SHALL contain exactly THREE `<astro-island>` elements
  (TopBar, HeroCarousel, Subscribe) with `client="load"`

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
`apps/newswire/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

**Note:** the reference's own copy never names the source template — the
title is "Newswire — News Template" — so there is NO carve-out: the source
template's name SHALL occur zero times anywhere under `apps/newswire/`.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/newswire/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the source template's name SHALL appear zero times
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `apps/newswire` exists with package name `@free-astro-templates/newswire`
- [x] `astro.config.mjs` sets `output: 'static'` with the react + tailwindcss
      integrations (no server adapter)
- [x] Cabin + B612 Mono via Google Fonts `<link>` in `index.astro`
- [x] Accent `#8bc34a`, ink `#000000`, body `#808080`, soft `#f8f9fa`,
      line `#dee2e6` and the primary scale defined in `@theme`
- [x] Section order matches the reference 1:1 (header → hero carousel →
      Editor's Pick → Trending → featured panel → Politics/Business →
      Recent News → Popular Posts → Pagination → Subscribe → footer)
- [x] Exactly THREE React islands (`TopBar`, `HeroCarousel`, `Subscribe`,
      all `client:load`); all other bands are static `.astro` with zero JS
- [x] Every internal anchor resolves (0 `href="#"`, 0 `href="/"`, 0 dead
      targets — wrapper `id="top"` per the spec's anchor notes)
- [x] `.astro` files excluded from coverage; verified by `astro check` +
      `src/build-output.test.ts` (docs/verification.md)
- [x] TDD red executed before implementation
- [x] Four gates pass: `npx astro check` · `npx eslint .` ·
      `npx vitest run` (100% coverage) · `npm run build`
- [x] TEMPLATES.md: mark BOTH Meranda copies (lines 274, 2287) `[~]` → `[x]`
- [x] `npm run readme:status` regenerates README Templates status table
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
