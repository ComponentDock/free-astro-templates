# Template: Herald (News / Blog Template)

## Purpose

Herald is a single-page news-portal template ported into the
free-astro-templates monorepo: a thin top utility bar (location/weather +
date/time left, social icons right); a middle header with the logo on the
left and a photo-backed ad banner with a white READ MORE button on the
right; a solid navy ten-item dropdown nav (HOME … FEATURES) with a mobile
hamburger; a breaking-news strip (red BREAKING NEWS tag + ticker headline

- search form) on the navy section; a bento hero grid of four gradient
  photo cards; a content row with a main column (TODAY FEATURED card + six
  side-thumbnail news cards) and a sidebar (STAY CONNECT social-follower
  rows, RECENT NEWS list, review card); a navy FEATURED VIDEO strip with
  four play-overlay cards; a second content row (POLITICS + SPORT cards, a
  2×2 LIFESTYLE/BUSINESS/CULTURE/TECH grid, and a sidebar of MOST READ,
  ARTICLES BY AUTHOR, a photo banner card and a NEWSLETTER form); and a
  navy footer (faint dot-map overlay, four link columns, bottom row with
  logo/blurb/socials, dark bottom bar with copyright + link list).

It is an Astro recreation of the ColorLib **"Ednews"** entry in
TEMPLATES.md, built under a different name with the monorepo stack:
Astro (static output) + React islands only where behaviour demands it +
Tailwind CSS 4 + TypeScript. The React pipeline's finished
`apps/herald` port is the primary reference — it already implemented
this design faithfully (its spec `openspec/specs/template-herald/spec.md`
records the analyzed source, stylesheet tokens and live-preview DOM
findings); this spec records the Astro-specific translation decisions
on top of it.

## Design reference (replication findings)

- **Original:** ColorLib "Ednews" — news/magazine HTML template
  (source: https://colorlib.com/wp/template/ednews/); screenshot
  `ednews-free-template.jpg` recorded in TEMPLATES.md.
- **Primary reference:** the React repo's `apps/herald` source
  (`App.tsx`, `data.ts`, `index.css`, `components/*`) — read
  2026-12-28. Its spec records the stylesheet token analysis (navy
  `#0C0E68` primary, `#0A2D8B` nav, `#050658` dark bar, red `#E3493D`
  accent) and the live-preview DOM order.
- **Structure (1:1 with the React port; section order from the React
  reference):**
  1. Top utility bar (static `.astro`, `border-b border-[#ddd]`):
     left `divide-x` list — Cloud icon + "Stockholm, Sweden 15 °C",
     "Thursda, 24 May, 2018", "09:00 AM"; right five social icon links
     (Facebook, Twitter, Pinterest, Google, RSS — `aria-label` each,
     `text-ash hover:text-primary`).
  2. Middle header (static `.astro`, `border-b border-[#eee]`): the
     `font-heading text-2xl font-bold text-primary` "HERALD" wordmark
     link on the left (4/12 cols), and on the right (8/12) the
     photo-backed banner (`herald-banner` picsum 800×200 +
     `bg-black/50` overlay): h5 "realestate.com.au", h6 subtitle, and
     the white READ MORE button.
  3. Nav (the FIRST React island, `client:load` — the whole
     `nav[aria-label="Main"]` bar): `bg-nav` (#0A2D8B), the ten items
     HOME, BUSINESS, SPORT, POLITICS, TRAVEL, LIFESTYLE, CULTURE, TECH,
     VIDEO, FEATURES each with a ChevronDown and a CSS
     `group-hover`/`group-focus-within` dropdown of PAGE 1 / PAGE 2
     (white 3px underline `after:scale-x` on hover, dropdown items
     `border-t border-primary`, hover `bg-primary` + translate); the
     `lg:hidden` hamburger button (`aria-expanded`, Menu ⇄ X) toggles
     the slide-down block menu — the ONLY interactive chrome in the
     header, hence the island.
  4. Breaking news (static `.astro`, `bg-primary`): red
     `bg-accent` BREAKING NEWS tag, the grey ticker headline link, and
     the `role="search"` form (35px transparent input `border-[#777]`
     - icon submit button). The reference's form only prevents a
       reload — a static GET form is the same behaviour with zero JS, so
       it ships as plain markup (no island).
  5. Hero grid (static `.astro`, `bg-primary`): `md:grid-cols-5` with a
     col-span-3 column of two tall cards and a col-span-2 column of two
     wide cards; each card is an `a` with a picsum background, the
     `bg-gradient-to-t from-black … opacity-80` overlay, an uppercase
     bold white headline and a meta row.
  6. Content row 1 (static `.astro`, 12-col grid): main (8 cols) —
     "TODAY FEATURED" card (700×400 image, headline, meta, excerpt)
     then six `sided-250x` cards (250×250 image left, headline + meta
     right); sidebar (4 cols) — STAY CONNECT card (four full-width
     brand-color rows: FB #4270E8 2135, Twitter #39CBF0 5176, Google
     #F63F39 2244, RSS #EDAA15 2111, each with a white 20px square
     icon chip + "followers"), RECENT NEWS list (eight 100×100
     thumbnails — the original reuses the "STAY CONNECT" heading here;
     the React port renamed it "RECENT NEWS", kept), and the review
     card (400×300 image, headline, meta, blue #2458C5 "Judge
     Overseeing: 9.2/10" rating link).
  7. Featured video (static `.astro`, `bg-primary text-white`):
     "FEATURED VIDEO" section title in the light-on-dark underline
     variant, four cards (300×300 image, dark hover overlay, circular
     Play badge, headline, meta).
  8. Content row 2 (static `.astro`): main (8 cols) — POLITICS and
     SPORT cards (lead row: 400×300 image + headline + meta + excerpt;
     divider; four left-border mini headlines), then the 2×2 grid of
     LIFESTYLE / BUSINESS / CULTURE / TECH cards (image, headline,
     meta, divider, three paragraphs); sidebar (4 cols) — MOST READ
     (six 100×100 items), ARTICLES BY AUTHOR (four 90×90 avatars +
     name + "Reporter"), the photo banner card (herald-banner-side
     300×300 + `bg-black/60` + "REAL ESTATE" + blurb + white READ MORE
     button), and the NEWSLETTER card (title, blurb, 100×150 portrait,
     email form, SUBSCRIBE NOW button) — the newsletter FORM is the
     SECOND React island (`client:load`, regex validation), everything
     around it static.
  9. Footer (static `.astro`): `bg-primary` navy with the faint
     radial-gradient dot overlay at `opacity-10` (the reference's map
     graphic abstracted, as the React port does), four columns (QUICK
     LINKS ×6, FEATURED VIDEO ×2 thumbs with a 34px play circle, OUR
     WORK ×6, RECENT POST ×2), the bottom row (white HERALD wordmark,
     blurb, five radial social icon links), the `bg-primary-dark`
     (#050658) bar with "Copyright © <year> All rights reserved |
     This template is made with ♥" left and the nine footer links
     right, and the Component Dock credit line.
- **Islands (exactly TWO, both `client:load`):** `NavBar` (hamburger
  toggle with `aria-expanded` + Menu ⇄ X; desktop dropdowns stay CSS)
  and `Newsletter` (mounted inside `SidebarTwo` — regex validation:
  invalid → inline `role="alert"` + `aria-invalid`, form stays mounted;
  valid → form replaced by `role="status"` "Thank you for
  subscribing!"). Everything else — top bar, middle header, breaking
  strip, hero grid, both content rows, video strip, both sidebars'
  static cards, footer chrome — is static `.astro` (hover states are
  CSS).
- **Anchor normalization (repo convention):** the reference's dead
  `href="#"` anchors all render `href="#home"`, with `id="home"` on
  the static `<header>`; no `href="#"` ships.
- **Imagery:** seeded picsum placeholders only
  (`picsum.photos/seed/herald-*/<w>/<h>` — hero 600×300, featured
  700×400, side thumbs 250×250, sidebar thumbs 100×100, video
  300×300, category images 400×300, avatars 100×100, newsletter
  portrait 100×150, banners 800×200 / 300×300), every `<img>`
  `loading="lazy"`; the logo is a text wordmark (no asset copied);
  brand marks are inline SVG paths, UI glyphs (Clock, User,
  MessageCircle, Eye, Search, Play, Cloud) are lucide geometry rendered
  as static SVG (islands import the same glyphs from lucide-react).
- **Typography:** Roboto (body 14px, `--font-sans`) + Encode Sans
  Expanded (headings, `--font-heading`) via ONE Google Fonts `<link>`.
- **Tokens in the app `@theme` (from the reference's `index.css`,
  verbatim):** primary `#0c0e68`, primary-dark `#050658`,
  nav `#0a2d8b`, accent `#e3493d`, linkblue `#2458c5`,
  ash `#888888`, fb `#4270e8`, twtr `#39cbf0`, gogl `#f63f39`,
  rss `#edaa15`; base layer paints `body` `#ffffff` / `#111111` at
  14px.

## Requirements

### Requirement: Top utility bar

The system SHALL render a thin top bar above the header with
location/weather, date/time on the left and social icon links on the
right.

#### Scenario: Utility bar content

- **GIVEN** the Herald page is rendered
- **WHEN** the top utility bar is displayed
- **THEN** it SHALL show a location/weather item ("Stockholm, Sweden
  15 °C" with a cloud icon), a date item, and a time item on the left
- **AND** it SHALL show five social icon links (Facebook, Twitter,
  Pinterest, Google, RSS) on the right
- **AND** the bar SHALL have a bottom border in light grey (`#ddd`)

### Requirement: Middle header with ad banner

The system SHALL render a header row with the site logo on the left and
a photo-backed ad banner with a white READ MORE button on the right.

#### Scenario: Header content

- **GIVEN** the Herald page is rendered
- **WHEN** the middle header is displayed
- **THEN** it SHALL show the site logo (text wordmark "HERALD") on the
  left
- **AND** it SHALL show a banner area with a background image and a
  dark overlay on the right
- **AND** the banner SHALL contain the title "realestate.com.au", a
  subtitle, and a white "READ MORE" button

### Requirement: Main navigation

The system SHALL render a navy horizontal nav bar with ten dropdown menu
items and a mobile hamburger toggle. The nav ships as ONE React island
(`client:load`) because the hamburger carries state; the desktop
dropdowns stay CSS-driven.

#### Scenario: Desktop menu

- **GIVEN** the Herald page is rendered
- **WHEN** the nav bar is displayed on a desktop viewport
- **THEN** it SHALL show a navy bar (`#0A2D8B`) with the items HOME,
  BUSINESS, SPORT, POLITICS, TRAVEL, LIFESTYLE, CULTURE, TECH, VIDEO,
  FEATURES
- **AND** each item SHALL have a chevron and open a dropdown with PAGE
  1 and PAGE 2 links on hover

#### Scenario: Mobile menu

- **GIVEN** the nav bar is rendered
- **WHEN** the viewport is narrow (mobile)
- **THEN** the desktop menu SHALL collapse behind a hamburger toggle
- **WHEN** the user presses the hamburger
- **THEN** the menu SHALL slide down as a block with the same items
  and dropdowns
- **AND** the toggle SHALL reflect the open state (`aria-expanded`) and
  swap the Menu glyph for X

### Requirement: Breaking news strip

The system SHALL render a breaking-news bar with a red BREAKING NEWS
tag, a ticker headline link, and a search form.

#### Scenario: Breaking news content

- **GIVEN** the Herald page is rendered
- **WHEN** the breaking-news strip is displayed
- **THEN** it SHALL show a red "BREAKING NEWS" button
- **AND** it SHALL show a grey headline link (the paraphrased ticker
  text)
- **AND** it SHALL show a search input with a search icon submit
  button inside a `role="search"` form (static markup — the
  reference's handler only suppressed a reload)

### Requirement: Hero slider grid

The system SHALL render a bento-style hero grid of four photo cards
with gradient overlays, uppercase headlines, and meta rows.

#### Scenario: Hero layout

- **GIVEN** the Herald page is rendered
- **WHEN** the hero grid is displayed
- **THEN** it SHALL show two tall stacked cards on the left and two
  wider stacked cards on the right (approx. 60/40 split on desktop)
- **AND** each card SHALL have a full-bleed image with a dark
  bottom-to-top gradient overlay
- **AND** each card SHALL show an uppercase bold headline in white and
  a meta row (date, author, comments, views) with small icons

### Requirement: Today featured + news list (main column)

The system SHALL render a "TODAY FEATURED" card followed by six
side-thumbnail news cards in the main column.

#### Scenario: Featured card

- **GIVEN** the main column is displayed
- **WHEN** the "TODAY FEATURED" card is inspected
- **THEN** it SHALL show the section title "TODAY FEATURED" with the
  brand underline treatment
- **AND** it SHALL show a 700×400 image, a headline, a meta row, and
  an excerpt paragraph

#### Scenario: Side-thumbnail cards

- **GIVEN** the main column is displayed
- **WHEN** the news list is inspected
- **THEN** it SHALL show six cards, each with a 250×250 image on the
  left and a headline plus meta row on the right

### Requirement: Sidebar — Stay Connect, news list, review

The system SHALL render a sidebar with a social-follower card, a news
list, and a review card.

#### Scenario: Stay Connect card

- **GIVEN** the sidebar is displayed
- **WHEN** the "STAY CONNECT" card is inspected
- **THEN** it SHALL show four full-width rows in brand colors: Facebook
  (#4270E8), Twitter (#39CBF0), Google (#F63F39), RSS (#EDAA15)
- **AND** each row SHALL show a white square icon chip, a bold follower
  count, and the label "followers"

#### Scenario: Sidebar news list

- **GIVEN** the sidebar is displayed
- **WHEN** the news list card is inspected
- **THEN** it SHALL show eight items, each with a 100×100 thumbnail, a
  headline, and a meta row (date + views)
- **NOTE** the original reuses the "STAY CONNECT" heading here; the
  React port renamed it "RECENT NEWS" — this port keeps the rename

#### Scenario: Review card

- **GIVEN** the sidebar is displayed
- **WHEN** the review card is inspected
- **THEN** it SHALL show a 400×300 image, a headline, a meta row, and
  a blue rating link ("Judge Overseeing: 9.2/10")

### Requirement: Featured video section

The system SHALL render a navy "FEATURED VIDEO" section with four video
cards that show a play overlay on hover.

#### Scenario: Video section content

- **GIVEN** the Herald page is rendered
- **WHEN** the video section is displayed
- **THEN** it SHALL show the section title "FEATURED VIDEO" with the
  light-on-dark underline variant
- **AND** it SHALL show four video cards, each with a 300×300 image, a
  headline, and a meta row (date, views)

#### Scenario: Video card hover

- **GIVEN** a video card is rendered
- **WHEN** the user hovers the card
- **THEN** a circular play button SHALL appear over a darkened overlay
  (pure CSS — no island)

### Requirement: Category sections (Politics, Sport)

The system SHALL render POLITICS and SPORT cards, each with a lead
image + headline + excerpt and four left-bordered mini headlines.

#### Scenario: Category card content

- **GIVEN** the Herald page is rendered
- **WHEN** a category card (POLITICS or SPORT) is displayed
- **THEN** it SHALL show the category title with the brand underline
- **AND** it SHALL show a lead row: 400×300 image, headline, meta row,
  and excerpt
- **AND** below a divider it SHALL show four mini headlines, each with
  a left border, a headline, and a meta row (date, views)

### Requirement: 2×2 category grid (Lifestyle, Business, Culture, Tech)

The system SHALL render a two-column grid of four category cards, each
with an image, headline, meta, divider, and three paragraphs.

#### Scenario: Category grid content

- **GIVEN** the Herald page is rendered
- **WHEN** the category grid is displayed
- **THEN** it SHALL show LIFESTYLE, BUSINESS, CULTURE, and TECH cards
  in a 2×2 grid on desktop (stacked on mobile)
- **AND** each card SHALL show a 400×300 image, a headline, a meta
  row, a divider, and three short paragraphs

### Requirement: Sidebar — Most Read, Authors, Banner, Newsletter

The system SHALL render a sidebar with MOST READ, ARTICLES BY AUTHOR, a
photo banner card, and a NEWSLETTER signup card. The newsletter form is
a React island (`client:load`); the rest is static `.astro`.

#### Scenario: Most Read

- **GIVEN** the second sidebar is displayed
- **WHEN** the MOST READ card is inspected
- **THEN** it SHALL show six items, each with a 100×100 thumbnail, a
  headline, and a meta row (date, views)

#### Scenario: Articles by Author

- **GIVEN** the second sidebar is displayed
- **WHEN** the ARTICLES BY AUTHOR card is inspected
- **THEN** it SHALL show four authors, each with a 90×90 avatar, a
  name, and the role "Reporter"

#### Scenario: Sidebar banner card

- **GIVEN** the second sidebar is displayed
- **WHEN** the banner card is inspected
- **THEN** it SHALL show a photo-backed card with a dark overlay, the
  title "REAL ESTATE", a blurb, and a white "READ MORE" button

#### Scenario: Newsletter card

- **GIVEN** the second sidebar is displayed
- **WHEN** the NEWSLETTER card is inspected
- **THEN** it SHALL show the heading "NEWSLETTER", a blurb, a 100×150
  portrait image, an email input, and a "SUBSCRIBE NOW" button in the
  brand color
- **WHEN** the user submits the form with an invalid email
- **THEN** the form SHALL show an inline `role="alert"` error and stay
  mounted
- **WHEN** the user submits a valid email
- **THEN** the form SHALL be replaced by a `role="status"`
  confirmation

### Requirement: Footer

The system SHALL render a navy footer with a faint map background,
four link columns, a bottom row (logo, blurb, social icons), and a
dark bottom bar.

#### Scenario: Footer columns

- **GIVEN** the Herald page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the columns QUICK LINKS (6 links), FEATURED
  VIDEO (2 thumbnails with play overlay + headline + meta), OUR WORK
  (6 links), and RECENT POST (2 thumbnails + headline + meta)
- **AND** the footer SHALL have a navy background with a faint map-like
  pattern overlay (opacity ~0.1)

#### Scenario: Footer bottom row

- **GIVEN** the footer is displayed
- **WHEN** the bottom row is inspected
- **THEN** it SHALL show the logo (white wordmark), a blurb, and five
  radial social icon links

#### Scenario: Dark bottom bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom bar is inspected
- **THEN** it SHALL show a darker navy bar (`#050658`) with a
  copyright line (current year, without the source site's attribution)
  on the left
- **AND** the footer link list (Home, Business, Sport, Politics,
  Travel, Lifestyle, Culture, Tech, Video) aligned right on desktop

### Requirement: Page composition

The system SHALL compose all sections in a single page with proper
landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Herald app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header (utility bar, middle
  header, nav island) in the banner landmark, all sections in the main
  landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Herald — News Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (README rule: footer MUST link Component Dock
branded "Component Dock"). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit
line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/herald/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit; where the source paints its own credit
line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/herald/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-herald`.
- [x] App renders every band 1:1 in the order above (utility bar →
      middle header → nav island → breaking strip → hero grid →
      content row 1 → video strip → content row 2 → footer).
- [x] Utility bar shows the weather/date/time list and five social
      icons; middle header shows the HERALD wordmark + ad banner with
      READ MORE; no anchor is a dead `href="#"`; the static `<header>`
      carries `id="home"`.
- [x] Nav island shows the ten items with CSS PAGE 1/PAGE 2 dropdowns
      and a hamburger toggling `aria-expanded` + Menu ⇄ X.
- [x] Breaking strip shows the red tag, ticker headline and the
      search form; hero grid is the 3/2 bento split with four gradient
      cards and meta rows.
- [x] Main column shows TODAY FEATURED + six 250×250 side cards;
      sidebar 1 shows the four brand-color follower rows, eight
      RECENT NEWS items and the review card with the blue rating link.
- [x] FEATURED VIDEO ships four cards with the CSS play overlay;
      POLITICS/SPORT cards have lead row + four left-border minis; the
      2×2 grid has four cards with three paragraphs each.
- [x] Sidebar 2 shows MOST READ (6), ARTICLES BY AUTHOR (4), the
      REAL ESTATE banner and the NEWSLETTER island (alert on invalid,
      status on valid).
- [x] Footer shows the four columns, the bottom row (wordmark, blurb,
      five socials), the #050658 bar with © + nine links, and the
      Component Dock link.
- [x] Tokens live in `@theme` (`#0c0e68`, `#050658`, `#0a2d8b`,
      `#e3493d`, `#2458c5`, `#888888`, `#4270e8`, `#39cbf0`,
      `#f63f39`, `#edaa15`; Roboto + Encode Sans Expanded) and compile
      into the shipped CSS — asserted token-by-token by the
      build-output test.
- [x] All images are seeded picsum placeholders
      (`picsum.photos/seed/herald-*`, all `loading="lazy"`); logo
      recreated as the text wordmark "HERALD".
- [x] Exactly TWO React islands (NavBar, Newsletter, both
      `client:load`); every other band is static `.astro`.
- [x] No app file mentions ColorLib, the source domain or the source
      name; no copied assets.
- [x] `npx astro check` clean for this app.
- [x] `npx vitest run` all green with 100% statements/branches/
      functions/lines (`.astro` files excluded from coverage — verified
      by `astro check` + the build-output test instead).
- [x] `npm run build` succeeds (dist/ produced).
