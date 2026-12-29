# Template: Savor (Food Blog Template)

## Purpose

Savor is a single-page food-blog template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "Foodeiblog"
website template design (see TEMPLATES.md: Foodeiblog rows lines 265 and
1864), built under a different name with the monorepo stack: Astro
(static output) + Tailwind CSS 4 + TypeScript + React islands.

The reference is a food-magazine page (demo brand in the preview:
"foodeiblog"): a white header with a top row (hamburger, uppercase nav
with a Pages mega-dropdown, search form, orange Subscribe button) and a
logo row (centered cursive-ish serif-italic "Savor" wordmark beside
social icons); a full-width hero slider (633px, photos under a bottom-up
dark gradient, 110×110 dark date block + uppercase orange category +
white serif title + byline, circular prev/next arrows); a row of four
square category tiles with hover reveals; a two-column body — main feed
of six mixed-variant post cards (standard with photo, plain text card,
small thumbnail card; each with a date, orange category, serif title,
excerpt, byline, share icons on standard cards) plus a centered Load
More button, and a sidebar (About Me circle photo + italic blurb, Follow
icon row, Featured Posts large + list, Categories with counts, Subscribe
form); and a footer with an Instagram strip (avatar block + six square
tiles), a wordmark + socials row, a copyright bar, and a Component Dock
credit line.

Design tokens (measured from the reference stylesheet in the React
pipeline's spec): brand orange `#f4952f` (category labels/dates, link
hovers, active nav underline, Subscribe button, hero label) with a full
primary scale; ink `#111111` (headings, nav, load-more text); body
`#444444`; muted `#888888` (bylines, counts); surfaces `#f5f5f5`
(footer bg), `#ebebeb` (load-more button, chips), borders `#e1e1e1`;
white page. Type: body/nav/meta "Nunito Sans" sans (300–800, uppercase
letter-spaced nav), headings/post titles "Unna" serif (400/700) — both
via one Google Fonts `<link>` (original font files are NOT copied).
Geometry: square corners everywhere except the two circular hero arrows
(50×50, `bg-black/30`) and the circular author/avatar photos.

## Design reference (replication findings)

- **Original:** ColorLib "Foodeiblog" — food blog / magazine template
  (source: https://colorlib.com/wp/template/foodeiblog/). TEMPLATES.md
  has TWO copies of this item (lines 265 and 1864) — mark BOTH when
  done. Screenshot: `foodeiblog-free-template.jpg`. The demo brands
  itself "foodeiblog"; our recreation uses the NEW name **Savor**.
- **Primary reference:** the React pipeline's finished app
  `free-react-templates/apps/savor` — its source is ported
  section-for-section (layout, copy, colors, fonts, responsive
  behaviour) into Astro bands + React islands.
- **Live preview URL:** https://preview.colorlib.com/theme/foodeiblog/ —
  secondary reference for visual fidelity.
- **Section order (1:1):** 1. Header — top row (hamburger left; nav
  Home · Recipes · Dinner · Desserts · Pages with dropdown: Categories
  Grid, Categories List, Single Post, About, Contact; search form;
  orange Subscribe button) + logo row (serif-italic "Savor" wordmark
  beside six social icons) · 2. Hero slider (`#home`: 4 seeded slides,
  480px mobile / 633px `md`, bottom gradient, 110×110 `bg-ink` date
  block, uppercase orange category, white serif title, byline, circular
  prev/next) · 3. Category tiles (`#categories`: 4 square tiles, hover
  reveals name + post count over `bg-black/40`) · 4. Two-column body:
  main feed (`#blog`: 6 posts in three variants — standard photo card,
  plain bordered text card, small thumbnail card — each with uppercase
  orange date, serif title, excerpt, `by Admin` byline; standard cards
  add a footer row with category + Share2 icon; centered Load More on
  `bg-chip`) + sidebar (`#about` About Me: 160px circle photo + italic
  serif blurb; Follow: 6 icons; Featured Posts: large + 4-item list;
  Categories: 4 links with counts; `#subscribe` Subscribe: email form) · 5. Footer (`#footer`: Instagram strip — 60px avatar + `@savorblog`
  - followers + 6 square tiles `grid-cols-3 md:grid-cols-6`; wordmark +
    6 socials; `© <year> Savor. All rights reserved.` bar; Component Dock
    credit line).
- **Nav anchors normalized to real section ids** (the source links to
  inner pages this recreation does not ship): Home → `#home`, Recipes →
  `#blog`, Dinner → `#categories`, Desserts → `#categories`; dropdown:
  Categories Grid → `#categories`, Categories List → `#categories`,
  Single Post → `#blog`, About → `#about`, Contact → `#footer`; the
  Subscribe button → `#subscribe`. Zero `href="#"`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/savor-<n>/<w>/<h>`); icons → lucide-react inside
  islands, inline SVG (lucide geometry + brand glyphs) in static bands;
  Nunito Sans + Unna via Google Fonts `<link>`; no assets copied; copy
  paraphrased but same content kinds (post titles, categories, bylines,
  widget headings, subscribe form).

Savor lives in `apps/savor` and uses shared code from `packages/ui`
(`cn`, tokens.css; the shared Button is not needed — the reference's
buttons are plain links/buttons styled inline).

## Requirements

### Requirement: Header and navigation

The system SHALL render the header as a React island (`Header`,
`client:load`) because the Pages dropdown and the mobile menu are
behaviour: a top row with a hamburger button, the main navigation, a
search form and a Subscribe button, plus a logo row with the centered
wordmark and social icons.

#### Scenario: Top row content

- **GIVEN** the Savor page is rendered
- **WHEN** the header loads
- **THEN** a hamburger button (`aria-label="Open menu"`) SHALL sit on
  the left, hidden from `lg` up
- **AND `nav[aria-label="Primary"]` SHALL list Home, Recipes, Dinner,
  Desserts and Pages in uppercase `text-[13px] font-bold
tracking-[1px]`, hidden below `lg`
- **AND the Pages item SHALL be a button (`aria-label="Toggle pages
dropdown"`, `aria-expanded="false"` in the export) that toggles a
  dropdown of five sub-links (Categories Grid, Categories List, Single
  Post, About, Contact) pointing at real section ids
- **AND `form[role="search"]` SHALL show a search input
  (`aria-label="Search"`) with an icon submit button whose submit is
  prevented (no navigation)
- **AND an orange Subscribe link (`bg-primary`, hidden below `md`)
  SHALL point at `#subscribe`**

#### Scenario: Logo row

- **WHEN** the header is displayed
- **THEN** a serif-italic h1 wordmark "Savor" SHALL link `#home`
- **AND six `aria-label`ed social icon links (Facebook, Twitter,
  Pinterest, Instagram, Google Plus, YouTube) SHALL sit beside it
  (`hidden lg:flex`), `text-meta` with primary hover**

#### Scenario: Mobile menu toggle

- **WHEN** the hamburger is activated
- **THEN** a slide-in menu SHALL open over a `bg-black/40` scrim
  (`aria-label="Mobile menu"`) showing the wordmark, a close button
  (`aria-label="Close menu"`), the five nav links, an "About the
  author" blurb with the six social icons, and the Subscribe link
- **AND activating the close control, a nav link, or the Subscribe link
  SHALL close the menu**

### Requirement: Hero slider

The system SHALL render the hero as a React island (`HeroSlider`,
`client:load`) — a carousel with prev/next controls.

#### Scenario: Hero slide content

- **GIVEN** the Savor page is rendered
- **WHEN** the hero section (`#home`) displays
- **THEN** it SHALL be 480px tall on mobile and 633px from `md`, with
  the active slide's photo covering it under a bottom-up dark gradient
  (`bg-gradient-to-t from-black/70 via-black/20 to-transparent`)
- **AND the content SHALL show a 110×110 `bg-ink` date block (day over
  month), an uppercase orange category label, a white serif title and
  the byline (author · read time · comment count)
- **AND four seeded `picsum.photos/seed/savor-hero-N/1600/633` images
  SHALL be stacked with opacity crossfade (`duration-700`)**

#### Scenario: Prev/next controls cycle

- **WHEN** the user clicks "Next slide" / "Previous slide"
- **THEN** the active slide SHALL advance / retreat with wrap-around
  (4 slides, index modulo length), the arrows being circular 50×50
  `bg-black/30` buttons hovering to primary

### Requirement: Category tiles

The system SHALL render the categories section as static `.astro`
markup.

#### Scenario: Category tiles

- **GIVEN** the Savor page is rendered
- **WHEN** the section (`#categories`) displays
- **THEN** it SHALL show four square seeded tiles (Dinner, Desserts,
  Vegan, Breakfast) in a `grid-cols-2 md:grid-cols-4` row
- **AND hovering a tile SHALL reveal an overlay (`bg-black/40`, fade
  `duration-300`) with the serif category name and its post count
  (uppercase), while the photo scales `group-hover:scale-105`**

### Requirement: Blog post grid

The system SHALL render the blog feed as static `.astro` markup: six
post cards in mixed variants plus a Load More button.

#### Scenario: Post card variants

- **GIVEN** the Savor page is rendered
- **WHEN** the blog section (`#blog`) displays
- **THEN** the `sm:grid-cols-2` grid SHALL mix three variants: a
  standard card (600×420 photo, excerpt, footer row with category +
  Share2 icon), a plain bordered text card, and a small card (110×110
  thumbnail, `line-clamp-2` excerpt)
- **AND every card SHALL show an uppercase orange date, a serif title,
  an excerpt and a `by Admin` byline**
- **AND at least one card SHALL render the share icon link
  (`aria-label="Share this post"`)**

#### Scenario: Load more

- **WHEN** the grid bottom is reached
- **THEN** a centered "Load More" button SHALL render on `bg-chip`
  (`sm:px-[125px]`), uppercase dark text hovering to primary on white**

### Requirement: Sidebar widgets

The system SHALL render the sidebar as static `.astro` markup (the
subscribe form is the one island, see below) with About Me, Follow,
Featured Posts and Categories widgets.

#### Scenario: About Me widget

- **WHEN** the sidebar displays (`id="about"` on the About section)
- **THEN** it SHALL show a 160×160 circular seeded photo (alt naming
  the author) and the italic serif blurb "Hi every one! I'm Lena
  Mollein."

#### Scenario: Follow and Featured widgets

- **WHEN** the sidebar displays
- **THEN** the Follow widget SHALL show six `aria-label`ed brand icon
  links (`text-ink`, primary hover)
- **AND the Featured Posts widget SHALL show one large featured post
  (400×260 photo, serif title, orange date) plus a list of four recent
  posts (70×70 thumbnails)**

#### Scenario: Categories widget

- **WHEN** the sidebar displays
- **THEN** it SHALL list four category links with counts in parentheses
  (`Dinner (128)`, `Desserts (96)`, `Vegan (74)`, `Breakfast (52)`),
  separated by bottom borders, hovering to primary

### Requirement: Subscribe form

The system SHALL render the subscribe form as a React island
(`Subscribe`, `client:load`, mounted inside the static sidebar section
`id="subscribe"`) because the submit behaviour is JS.

#### Scenario: Subscribe form works

- **GIVEN** the sidebar subscribe widget renders
- **WHEN** it loads
- **THEN** it SHALL show the blurb, an `type="email" required` input
  (placeholder "Enter your email") and a `bg-primary` submit button
  labeled "Subscribe" hovering to ink
- **AND submitting SHALL prevent navigation and replace the form with a
  `role="status"` line "Thanks for subscribing!"**

### Requirement: Footer

The system SHALL render the footer as static `.astro` markup.

#### Scenario: Instagram strip

- **WHEN** the footer (`#footer`) displays
- **THEN** it SHALL open with an Instagram strip: a 60×60 circular
  avatar beside the `@savorblog` handle (serif) and "128k Followers"
  (uppercase meta), then six square seeded tiles
  (`grid-cols-3 md:grid-cols-6`, `gap-1`)

#### Scenario: Footer text and copyright

- **WHEN** the footer is displayed
- **THEN** a serif-italic wordmark "Savor" SHALL sit above six social
  icon links (`text-meta`, primary hover)
- **AND the copyright bar (top border) SHALL read "© <year> Savor. All
  rights reserved."**
- **AND a credit line SHALL link `https://www.componentdock.com/`
  branded "Component Dock"**

### Requirement: Page composition

The system SHALL compose all sections on `src/pages/index.astro` with
proper landmarks, the document title, the meta description and the
Google Fonts link.

#### Scenario: Full page render

- **WHEN** the page loads
- **THEN** the header SHALL sit in the banner landmark, the hero,
  categories, blog grid, sidebar and footer sections in the main /
  contentinfo landmarks
- **AND the document title SHALL be "Savor — Food Magazine Blog"**
- **AND the meta description SHALL name the Astro stack**
- **AND Nunito Sans + Unna SHALL load via one Google Fonts `<link>`**
- **AND the page SHALL be responsive from 320px to 1920px (nav
  collapses below `lg`, two-column grid collapses to one, category grid
  2 → 4, Instagram grid 3 → 6)**

### Requirement: Island policy and JavaScript budget

The page SHALL ship exactly THREE React islands — `Header`,
`HeroSlider` and `Subscribe`, all `client:load` — and zero JavaScript
for every static band (category tiles, blog grid, sidebar widgets,
Instagram strip, footer chrome). Static content SHALL be `.astro`
markup; island code SHALL be covered at 100%
lines/functions/branches/statements while `.astro` files are verified by
`astro check` and the build-output test.

#### Scenario: Island budget

- **GIVEN** the built `dist/index.html`
- **WHEN** the export is inspected
- **THEN** it SHALL contain exactly three `astro-island` elements, each
  with `client="load"`
- **AND the island names SHALL be Header, HeroSlider and Subscribe**
- **AND every static band SHALL ship as plain HTML with no hydration
  markup around it**

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/` with text naming Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/savor/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/savor/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND the footer credit SHALL link to `https://www.componentdock.com/`**

## Verification checklist

- [x] `npm run spec:validate` passes (217 passed / 0 failed)
- [x] `apps/savor` created with package `@free-astro-templates/savor`
- [x] TDD: tests written first and the RED state executed before the
      implementation (`npx vitest run apps/savor` → 4 test files failed
      on unresolved `./Header` / `./HeroSlider` / `./Subscribe` /
      `../data` imports), then implementation → green (5 files,
      28/28 tests)
- [x] 100% coverage lines/functions/branches/statements on instrumented
      files (islands + data; `.astro` excluded per docs/verification.md
      and verified by the build-output test) — gate measured
      10935/10935 stmts, 4481/4481 branches, 4578/4578 funcs,
      10096/10096 lines, 807/807 files fully covered
- [x] Design tokens in `@theme`: primary scale `#f4952f … #7a3f10`
      (primary-500 `#f4952f`), ink `#111111`, body `#444444`, muted
      `#888888`, soft `#f5f5f5`, chip `#ebebeb`, line `#e1e1e1`;
      Nunito Sans + Unna via Google Fonts
- [x] Section order matches the original 1:1 (see Design reference)
- [x] Hero carousel with square date block + orange category + serif
      title; circular arrows are the only rounded controls (plus the
      two author/avatar photos)
- [x] Exactly three islands (`Header`, `HeroSlider`, `Subscribe`), all
      `client:load`; static bands ship no JS
- [x] Placeholder images via `picsum.photos/seed/savor-*`; no assets
      copied; brand icons inline SVG
- [x] `npx astro check` clean · `npx eslint .` 0 errors ·
      `npx vitest run` all pass with 100% coverage · `npm run build`
      succeeds (gate3, GATE_EXIT=0)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or to the source
      template name in any app file or filename — provenance stays in
      this spec, TEMPLATES.md and the commit
