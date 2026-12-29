# Template: Flamingo (Blog Template)

## Purpose

Flamingo is a single-page blog template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "Fantom" website
template (see TEMPLATES.md, Blog section line 262 and Fashion section
line 1786), built under a different name with the monorepo stack: Astro
(static output) + Tailwind CSS 4 + TypeScript + React islands.

The reference is a modern, minimal blog/magazine site (demo brand in the
preview: "Fantom Blog"): a two-row header (a centered cursive-script
wordmark logo on white, then a bright magenta navigation bar with
uppercase white links and a search icon); a hero featured-posts row
(photo cards with a deep-purple overlay, category pill, headline,
excerpt and date/comments meta, 4-up on desktop); a main blog listing
(large photo with a white card overlapping its bottom edge, category
pill, headline, excerpt, date/comments meta; 2 full-width + 2 half-width

- 2 full-width posts) with numbered pagination; a right sidebar (pill
  search box, centered author widget with circular avatar and social
  icons, popular-posts thumbnail list, ad banner, post-categories list with
  counts, tag cloud); and a dark footer with an About column, a newsletter
  subscribe form (email input + magenta arrow button), an Instagram-feed
  thumbnail grid, social icons and a copyright bar. The whole design is a
  light, white editorial layout: magenta `#ff2f92` brand accent, black
  `#222222` Roboto headings, grey `#777777` Open Sans body text, and a
  dark `#222222` footer.

Brand colors: primary magenta `#ff2f92` (nav bar background, category
pill borders, hover states, active pagination page, newsletter arrow
button, tag-cloud hover, widget-title left border); darker pink
`#cc2675` (nav item hover/active background); headings `#222222`; body
text `#777777`; meta `#999999` / `#cccccc`; borders `#eeeeee`; page
background white; footer background `#222222`. Fonts: Roboto 500
(headings, nav, pills) and Open Sans (body) per the stylesheet's
`font-family` declarations; the script wordmark uses Great Vibes.

## Design reference (replication findings)

- **Original:** ColorLib "Fantom" — blog template (source:
  https://colorlib.com/wp/template/fantom/). Listed in TEMPLATES.md under
  Blog (line 262) and Fashion (line 1786) — both rows carry the same
  demo URL and are marked together (ROW-MULTI). Screenshot:
  `fantom-free-template.jpg`.
- **Primary reference:** the React pipeline's finished app
  `free-react-templates/apps/flamingo` — its source is ported
  section-for-section (layout, copy, colors, fonts, responsive
  behaviour) into Astro bands + React islands.
- **Live preview URL:** https://preview.colorlib.com/theme/fantom/ —
  secondary reference for visual fidelity.
- **Fonts:** body `Open Sans` (400/500); headings, nav and pills
  `Roboto` (500); wordmark `Great Vibes`. Google Fonts via the page
  `<link>` (original font files are NOT copied). The wordmark logo of
  the original is an image asset — recreated as styled text.
- **Section order (1:1):** 1. Header (white wordmark row + magenta
  `#ff2f92` nav bar: Home · Category · Archive · Pages (dropdown: Blog
  Details · Elements) · Contact, search icon, hamburger → mobile menu) · 2. Featured-posts row (`#home`, four 420px cards: photo + deep-purple
  `rgba(42,20,112,0.5)` overlay + pill + headline + excerpt + meta;
  horizontal scroll below `md`, 4-up grid at `lg`) · 3. Blog listing
  (`#posts`, six posts: photo + white card overlapping its bottom edge
  by 100px + pill + headline + excerpt + meta, laid out 2 full / 2 half /
  2 full) with numbered pagination (`#pages`, 01–04 + 09, active page
  magenta) · 4. Sidebar (pill search box, author widget, four popular
  posts, ad banner, seven counted categories `#categories`, twelve tag
  pills) · 5. Dark footer (`#footer`: About Us + newsletter island +
  Instagram feed of eight thumbs + "Let us be social" row, copyright bar,
  Component Dock credit).
- **Buttons/links:** category pills = 1px `#ff2f92` border + 15px
  radius; newsletter submit = square magenta arrow button; pagination
  active page magenta with white text; widget titles carry the 3px
  `#ff2f92` left border; tag pills fill magenta on hover.
- The template ships multiple inner pages (single post, pages, contact) —
  NOT required; recreate the single page only.

## Requirements

### Requirement: Two-row header with script wordmark, magenta nav bar and search

The system SHALL render a two-row header: a centered script-style
wordmark above a magenta navigation bar with uppercase links and a
search icon. The header ships as a React island (`Navbar`,
`client:load`) because the mobile menu toggle is behaviour, not markup.

#### Scenario: Desktop header

- **GIVEN** the Flamingo page is rendered
- **WHEN** the header loads
- **THEN** the white top row SHALL show the brand wordmark "Flamingo"
  in Great Vibes 44px (`py-[34px]`, centered), wrapped in the page's
  single `h1`, recreated as styled text — never a copied asset
- **AND** below it a magenta `#ff2f92` bar (`aria-label="Primary"`,
  `h-[60px]`) SHALL list Home (active, `aria-current="page"`) ·
  Category · Archive · Pages · Contact in uppercase white Roboto 12px,
  hidden below `lg`
- **AND** the active/hover nav item SHALL get the darker pink `#cc2675`
  background
- **AND** a search button labelled "Search" SHALL sit on the right of
  the nav bar, white

#### Scenario: Pages dropdown and mobile menu

- **GIVEN** the nav is rendered
- **WHEN** "Pages" is hovered
- **THEN** a white dropdown SHALL open listing Blog Details and
  Elements (both `#posts`), the trigger carrying
  `aria-haspopup="true"` / `aria-expanded="false"`
- **AND** on a viewport narrower than `lg` a hamburger button labelled
  "Toggle menu" SHALL toggle `aria-expanded` and reveal the five links
  stacked in `nav#mobile-menu[aria-label="Mobile"]`, closed by default
  (the closed SSR markup carries the `hidden` class)
- **AND** activating any link inside the mobile menu SHALL close it

### Requirement: Featured-posts row

The system SHALL render the hero band as static `.astro` markup: four
featured post cards over photos.

#### Scenario: Featured cards

- **GIVEN** the hero section is rendered (`id="home"`,
  `aria-label="Featured posts"`)
- **WHEN** it loads
- **THEN** it SHALL show four 420px cards in a `snap-x` row that scrolls
  horizontally below `md` and becomes a 2-up (`md`) / 4-up (`lg`) grid
- **AND** each card SHALL have a picsum photo with the deep-purple
  overlay `rgba(42,20,112,0.5)` (lightening to `rgba(42,20,112,0.35)`
  on hover), a category pill (1px `#ff2f92` border, 15px radius, white
  12px text), a white 24px Roboto headline (hover `#ff2f92`), a white
  excerpt, and a date/comments meta row (calendar icon + "March 14,
  2018", message icon + "05")
- **AND** every card link SHALL resolve to a real section (`#posts`) —
  no dead `href="#"`

### Requirement: Blog listing with overlapping cards

The system SHALL render the blog listing of six posts with white cards
overlapping their photos, as static `.astro` markup.

#### Scenario: Post cards

- **GIVEN** the blog listing section is rendered (`id="posts"`,
  `aria-label="Blog posts"`)
- **WHEN** it loads
- **THEN** it SHALL lay out six posts on the left column (`lg:col-span-8`):
  2 full-width, then a 2-column row of 2 smaller posts, then 2 full-width
- **AND** each post SHALL contain a full-width photo with a white card
  (shadow `0 10px 20px 0 rgba(153,153,153,0.1)`, padding 40px)
  overlapping its bottom edge by `-mt-[100px]`
- **AND** each card SHALL contain a category pill (`#777777` text, 1px
  `#ff2f92` border, 15px radius), a 24px `#222222` headline (hover
  `#ff2f92`), an excerpt, and a `#777777` 12px date/comments meta row

#### Scenario: Pagination

- **GIVEN** the blog listing is rendered
- **WHEN** the posts end
- **THEN** a centered `nav#pages[aria-label="Pagination"]` SHALL show
  prev/next chevron links ("Previous" / "Next") and pages 01 02 03 04
  09 with page 01 active in magenta `#ff2f92` white text
  (`aria-current="page"`)

### Requirement: Sidebar widgets

The system SHALL render the right sidebar (`lg:col-span-4`) with search,
author, popular posts, ad, categories and tag-cloud widgets as static
`.astro` markup.

#### Scenario: Sidebar layout

- **GIVEN** the sidebar is rendered
- **WHEN** it loads
- **THEN** a search widget SHALL show a pill input (`rounded-[45px]`,
  `#eeeeee` border, placeholder "Search Posts", `id="search-input"`)
  with a magnifier button labelled "Search"
- **AND** an author widget SHALL be centered: circular avatar, name
  "Charlie Barber", role "Senior blog writer", four social icon links
  (facebook · twitter · github · behance, `#222222`, hover `#ff2f92`,
  each `aria-label`ed), and a short bio paragraph
- **AND** a popular-posts widget titled "Popular Posts" SHALL list four
  80px thumbnail rows (thumb + linked title + relative time such as
  "02 Hours ago")
- **AND** an ad banner image SHALL appear after it
  (`aria-label="Advertisement"`)

#### Scenario: Categories and tag cloud

- **GIVEN** the sidebar widgets render
- **WHEN** the category widget is shown
- **THEN** it SHALL be titled "Post Categories" (`id="categories"`) and
  SHALL list seven categories with zero-padded counts (Technology 37 ·
  Lifestyle 24 · Fashion 59 · Art 29 · Food 15 · Architecture 09 ·
  Adventure 44), each with a dotted `#eeeeee` bottom border turning
  `#ff2f92` on hover
- **AND** a tag-cloud widget titled "Tag Clouds" SHALL show twelve
  inline pill links (1px `#eeeeee` border, white background) that fill
  magenta with white text on hover

### Requirement: Footer with about, newsletter, Instagram and socials

The system SHALL render the dark footer with four widget columns and a
copyright bar as static `.astro` markup, mounting the newsletter island.

#### Scenario: Footer widgets

- **GIVEN** the footer is rendered (`id="footer"`, `#222222`,
  `pt-[150px] pb-[100px]`)
- **WHEN** it loads
- **THEN** it SHALL show four columns: About Us (white 16px title +
  `max-w-[235px]` grey paragraph), the newsletter island
  (`lg:col-span-4`), Instagram Feed (eight 64px thumbnails) and Follow
  Us ("Let us be social" + four social icons: facebook · twitter ·
  dribbble · behance)
- **AND** the centered lower bar SHALL read "© 2026 Flamingo. All
  rights reserved." with the credit line "Crafted with warmth and a
  little noise."
- **AND** below it SHALL sit "More templates at Component Dock" with the
  Component Dock link

### Requirement: Newsletter signup

The system SHALL render the newsletter signup inside the footer as a
React island (`Newsletter`, `client:load`) because it validates the
email address.

#### Scenario: Newsletter form

- **GIVEN** the footer is rendered
- **WHEN** the signup loads
- **THEN** it SHALL show the heading "Stay updated with our latest
  trends", a labelled email input (`id="newsletter-email"`, placeholder
  "Email Address") and a magenta submit button labelled "Subscribe"
  with a right-arrow icon
- **AND** the form SHALL be `noValidate`

#### Scenario: Validation

- **WHEN** the user submits an empty or malformed address
- **THEN** an inline `role="alert"` line SHALL show "Please enter a
  valid email address."
- **AND** the input SHALL be marked `aria-invalid="true"` and described
  by the error (`aria-describedby`)
- **AND** the form SHALL stay mounted (no success message)

#### Scenario: Success

- **WHEN** the user submits a valid address
- **THEN** the error SHALL clear, a `role="status"` line SHALL show
  "Thanks for subscribing!"
- **AND** the input SHALL be cleared while the form stays mounted

### Requirement: Page composition

The system SHALL compose all sections on `src/pages/index.astro` with
proper landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Flamingo page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL sit in the banner landmark, the hero and
  blog sections in the main landmark and the footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Flamingo — Blog Template"
- **AND** the meta description SHALL name the Astro stack
- **AND** the page SHALL be responsive from 320px to 1920px (featured
  row scrolls then goes 2-up/4-up, the listing stacks below `lg`, the
  sidebar stacks below the listing, the footer collapses to one column)

### Requirement: Island policy and JavaScript budget

The page SHALL ship exactly TWO React islands — `Navbar` and
`Newsletter`, both `client:load` — and zero JavaScript for every static
band (featured row, blog listing, pagination, sidebar, footer chrome).
Static content SHALL be `.astro` markup; island code SHALL be covered at
100% lines/functions/branches/statements while `.astro` files are
verified by `astro check` and the build-output test.

#### Scenario: Island budget

- **GIVEN** the built `dist/index.html`
- **WHEN** the export is inspected
- **THEN** it SHALL contain exactly two `astro-island` elements, each
  with `client="load"` and `props="{}"`
- **AND** the island names SHALL be `Navbar` and `Newsletter`
- **AND** the featured row, blog listing, pagination, sidebar and
  footer chrome SHALL ship as plain HTML with no hydration markup
  around them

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

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/flamingo/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/flamingo/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npm run spec:validate` passes.
- [x] `npx astro check` clean (0 errors) for `apps/flamingo`.
- [x] `npx eslint .` exits 0.
- [x] `npx vitest run` all pass with 100% lines/functions/branches/
      statements coverage (islands + data instrumented; `.astro` excluded
      per docs/verification.md and verified by the build-output test).
- [x] `npm run build` succeeds and emits `apps/flamingo/dist/index.html`.
- [ ] Visual fidelity: two-row header (Great Vibes "Flamingo" wordmark
      on white + magenta `#ff2f92` nav with uppercase links, `#cc2675`
      hover, Pages dropdown, search icon, hamburger), featured row (4
      cards: photo + purple overlay + pill + headline + excerpt + meta),
      blog listing (6 posts: photo + overlapping white card + pill +
      headline + excerpt + meta + numbered pagination), sidebar (search
      pill, author widget, popular posts, ad, seven counted categories,
      twelve tag pills), dark footer (about + newsletter + Instagram grid + socials + copyright + Component Dock credit) match the reference
      1:1.
- [x] Design tokens in `@theme`: primary `#ff2f92`, hover pink
      `#cc2675`, heading `#222222`, body `#777777`, meta `#999999`,
      muted `#cccccc`, line `#eeeeee`, footer `#222222`; Great Vibes +
      Open Sans + Roboto via Google Fonts.
- [x] Placeholder images use `picsum.photos/seed/flamingo-*` (featured
      photos, post photos, popular thumbs, author avatar, ad banner,
      Instagram grid); icons are inline SVG (lucide geometry for static
      bands, lucide-react inside islands, brand glyphs inline); no
      source assets copied (wordmark recreated as styled text).
- [x] Exactly two islands (`Navbar`, `Newsletter`), both `client:load`;
      static bands ship no JS.
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit
