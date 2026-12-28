# Template: Marlowe (Blog / Magazine)

## Purpose

Marlowe is a single-page blog/magazine template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Callie" entry in TEMPLATES.md (Blog category), built under a
different name with the monorepo stack: Astro (static output) + React
islands only where behaviour demands it + Tailwind CSS 4 + TypeScript.
The React pipeline's finished `apps/marlowe` port is the primary
reference — it already implemented this design faithfully (spec
`openspec/specs/template-marlowe/spec.md` in the React repo records the
analyzed source and tokens); this spec records the Astro-specific
translation decisions on top of it.

The design is a classic white magazine blog: a top row with social
icons, a centered text wordmark and search/menu toggles, an uppercase
nav row with two CSS-hover dropdowns, a full-screen dark search overlay
and a fixed dark aside menu panel (both toggled), a "hot posts" hero
(one large featured post + two stacked), a two-column layout (post rows
with excerpts on the left, a sidebar with ad/social/categories/
newsletter/popular-posts widgets on the right), a full-width Instagram
tile strip, and a near-black four-column footer with a bottom bar. The
brand accent is hot pink/red `#ee4266`. Marlowe recreates that
structure section-for-section with matching layout, colors, typography
and content (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Callie" — blog/magazine template
  (source: https://colorlib.com/wp/template/callie/); screenshot
  `callie-free-template.jpg` recorded in TEMPLATES.md.
- **Primary reference:** the React repo's `apps/marlowe` source
  (`App.tsx`, `data.ts`, `index.css`, `index.html`, `components/*`)
  — read 2026-12-28. Its spec records the stylesheet token analysis
  and the live-preview DOM findings (section order 1:1).
- **Structure (1:1 with the React port; section order from the React
  reference):**
  1. Navbar (banner, `border-b border-line bg-white`): top row — four
     social icon links LEFT (Facebook, Twitter, Google+, Instagram),
     centered wordmark "Marlowe" (`font-display text-2xl font-bold`,
     `#home`), search + menu icon buttons RIGHT — then the `Main` nav
     (hidden below `lg`, uppercase `text-xs font-bold tracking-widest`
     links Home / Lifestyle ▾ / Fashion ▾ / Technology / Health /
     Travel; Lifestyle → Fashion, Health; Fashion → Travel, Technology
     as `group-hover` dropdowns — CSS only, no JS), then the two
     toggled panels: a full-screen dark search overlay
     (`role="search"`, `aria-label="Search overlay"`, bg `#1b1c1e`,
     auto-focused `type="search"` input, close button) and a fixed
     right aside panel (`aria-label="Menu"`, 360px, bg `#1b1c1e`,
     same six links + a social row). **Behaviour:** the two toggles →
     the ONE React island (`client:load`); the dropdowns stay CSS.
  2. Hot posts hero (`aria-label="Hot posts"`): left 2/3 — one large
     featured post (800×500 image, `from-night/80 via-night/30`
     gradient overlay, pink uppercase category, white title, white
     meta) + right 1/3 — two stacked 400×250 posts (image left 45%,
     pink tag, ink title, grey meta) — static `.astro` (hover zoom
     `group-hover:scale-110` is CSS).
  3. Main row (`flex max-w-7xl lg:flex-row`): left column — four
     titled post sections (`aria-label` per section): Recent Posts
     (5), Lifestyle (3), Fashion & Travel (3), Technology & Health
     (3); each title is an uppercase `font-display` span on a
     `h-0.5 flex-1 bg-line` rule; each post row = 40% image (lazy,
     4/3 zoom on hover) + 60% body (pink uppercase category, ink
     title, grey uppercase meta `John Doe • <date>`, grey excerpt) —
     then the centered `Load More` square pink button (no behaviour in
     the reference → static `<button>`), static `.astro`.
  4. Sidebar (`aria-label="Sidebar"`, 320px): `Sample Ad 728x90`
     dashed-border box → SOCIAL MEDIA widget (three brand-color tiles
     `bg-fb`/`bg-tw`/`bg-gp` with brand icon + follower counts) →
     CATEGORIES widget (5 rows with counts) → NEWSLETTER widget
     (dashed left/right borders, rotated Mail watermark, email input +
     SUBSCRIBE button) → POPULAR POSTS (4 rows: 64px thumb + pink tag
     - title) — static `.astro`; the reference's form only
       `preventDefault`s, so it ships `onsubmit="return false"` (the
       repo's no-JS form precedent) — no island.
  5. Instagram strip (`aria-label="Instagram"`): centered uppercase
     title + 6-tile grid (`grid-cols-2 sm:grid-cols-3`, max-w-4xl,
     300×300 lazy images with zoom-on-hover), each tile a link with an
     `aria-label` — static `.astro`.
  6. Footer (`bg-night`): four columns — wordmark + blurb + four social
     icons; CATEGORIES (5 rows); TAGS (11 pills); NEWSLETTER (rotated
     Mail watermark + email input + SUBSCRIBE, `onsubmit="return
false"`) — then the bottom bar (`border-t border-[#323335]`):
     `Copyright © <year> All rights reserved | This template is made
with ♥ by <a>Component Dock</a>` left, five footer links right —
     static `.astro`.
- **Design tokens (from the React port's measured stylesheet
  analysis):** brand `#ee4266` (buttons, tags, hovers), ink `#323335`
  (body/headings), meta `#97989b` (uppercase meta, footer text), line
  `#e8eaed` (rules, dashed borders), secondary `#353535`, night
  `#1b1c1e` (overlay, aside, footer), social tiles `#225b99` /
  `#00adf2` / `#dc4d2d` / `#d341b2` (+ pin `#cc2127`), Montserrat
  (display/headings) + Muli (body) via ONE Google Fonts `<link>`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/marlowe-*`: hot-feature 800×500, hot 400×250,
  rows 400×300, popular 100×100, insta 300×300); brand glyphs →
  inline SVG `BrandIcon` (React `BrandIcon.tsx` for the island,
  `BrandIcon.astro` for static bands); lucide glyphs (Search, Menu,
  X, ChevronDown in the island; Mail, Heart in static bands) → the
  island imports `lucide-react`, the static bands render the matching
  geometry through `Icon.astro` (paths + rects); logo image → text
  wordmark; ad → bordered placeholder box; no assets copied.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with social icons, a
centered logo, a category menu, a search toggle and an aside-menu
toggle.

#### Scenario: Navbar content

- **GIVEN** the Marlowe page is rendered
- **WHEN** the navbar is displayed
- **THEN** it SHALL show social icon links on the left, each with an
  aria-label
- **AND** it SHALL show the centered wordmark "Marlowe" as the logo
- **AND** it SHALL show the menu links Home, Lifestyle, Fashion,
  Technology, Health and Travel in the `Main` navigation
- **AND** it SHALL show a search toggle button and an aside-menu
  toggle button on the right

#### Scenario: Search overlay

- **GIVEN** the navbar is rendered
- **WHEN** the user clicks the search toggle
- **THEN** a dark full-screen search overlay SHALL appear with a
  search input (placeholder "Search…")
- **AND** clicking the close button SHALL hide it again

#### Scenario: Aside panel

- **GIVEN** the navbar is rendered
- **WHEN** the user clicks the aside-menu toggle
- **THEN** a fixed right-side dark panel SHALL appear with the menu
  links and social icons
- **AND** clicking its close button SHALL hide it again

#### Scenario: Category dropdowns

- **GIVEN** the navbar is rendered
- **WHEN** the desktop nav row is displayed
- **THEN** Lifestyle and Fashion SHALL show a chevron and reveal a
  dropdown (Lifestyle → Fashion, Health; Fashion → Travel,
  Technology) on hover — CSS only, no client JS

### Requirement: Hot posts hero

The system SHALL render a hot-posts hero with one large featured post
and two stacked posts.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hot posts area is displayed
- **THEN** it SHALL show a large featured post (about two-thirds
  width) with a full-width image, a dark gradient overlay, an uppercase
  pink category tag, a title and meta overlaid on the image
- **AND** it SHALL show two smaller stacked posts on the right, each
  with an image, a pink category tag, a title and meta

### Requirement: Post sections

The system SHALL render the main column with four titled post sections
(Recent Posts, Lifestyle, Fashion & Travel, Technology & Health) of
post rows and a Load More button.

#### Scenario: Post row content

- **GIVEN** the main column is displayed
- **WHEN** a post row is shown
- **THEN** it SHALL show a post image on the left (about 40% width)
  and content on the right: an uppercase pink category link, a title,
  a meta row (author • date) and a short excerpt

#### Scenario: Section titles

- **GIVEN** the main column is displayed
- **WHEN** the sections are shown
- **THEN** each section title SHALL be uppercase text sitting on a
  thin grey rule line

#### Scenario: Load more

- **GIVEN** the main column is displayed
- **WHEN** the last section is shown
- **THEN** a centered "Load More" button SHALL appear below the posts
  — static markup, no behaviour (the reference wires none)

### Requirement: Sidebar

The system SHALL render a right sidebar with an ad placeholder, a
social media widget, a categories widget, a newsletter form and a
popular posts widget.

#### Scenario: Social media widget

- **GIVEN** the sidebar is displayed
- **WHEN** the social widget is shown
- **THEN** it SHALL show three brand-colored tiles with follower
  counts (Facebook 21.2K Followers, Twitter 10.2K Followers, Google+
  5K Followers)

#### Scenario: Categories widget

- **GIVEN** the sidebar is displayed
- **WHEN** the categories widget is shown
- **THEN** it SHALL list Lifestyle, Fashion, Technology, Travel and
  Health with post counts (451, 230, 40, 38, 24)

#### Scenario: Newsletter widget

- **GIVEN** the sidebar is displayed
- **WHEN** the newsletter widget is shown
- **THEN** it SHALL show an email input and a "Subscribe" button
- **AND** the widget SHALL have dashed side borders and a rotated
  envelope watermark
- **AND** submitting SHALL NOT navigate (static `onsubmit="return
false"` — no client JS ships for this form)

#### Scenario: Popular posts widget

- **GIVEN** the sidebar is displayed
- **WHEN** the popular posts widget is shown
- **THEN** it SHALL list four post rows with a small thumbnail, an
  uppercase pink category tag and a title

#### Scenario: Ad placeholder

- **GIVEN** the sidebar is displayed
- **WHEN** the top of the sidebar is shown
- **THEN** a bordered placeholder box labeled "Sample Ad 728x90" SHALL
  appear

### Requirement: Instagram section

The system SHALL render a full-width Instagram strip with a title and
a grid of square image tiles.

#### Scenario: Instagram content

- **GIVEN** the page is rendered
- **WHEN** the Instagram section is displayed
- **THEN** it SHALL show the title "Instagram"
- **AND** it SHALL show a grid of six square image tiles, each a link
  with an accessible name

### Requirement: Footer

The system SHALL render a dark footer with four widgets and a bottom
bar.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show four widget columns: brand/about with social
  icons, Categories, Tags and Newsletter
- **AND** the footer SHALL use a near-black background with grey text
  and pink link hovers

#### Scenario: Footer bottom bar

- **GIVEN** the footer is rendered
- **WHEN** the bottom bar is displayed
- **THEN** it SHALL show the footer nav links Home, About Us,
  Contacts, Advertise and Privacy
- **AND** it SHALL show the copyright line "Copyright © <year> All
  rights reserved | This template is made with ♥ by …"

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Marlowe page is built
- **WHEN** the exported HTML is inspected
- **THEN** the page SHALL compose the navbar in the banner landmark,
  all sections in the main landmark, and the footer in the contentinfo
  landmark
- **AND** the `<title>` SHALL be "Marlowe — Blog Template" (the React
  port's `document.title`, static in Astro)

#### Scenario: Island split

- **GIVEN** the exported HTML is inspected
- **WHEN** the React islands are counted
- **THEN** exactly ONE `client:load` island SHALL ship — the Navbar
  (search overlay + aside menu toggles)
- **AND** every other band SHALL be static `.astro` markup with zero
  client JS (the newsletter forms use `onsubmit="return false"`)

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

The application SHALL NOT carry the source design's provenance: no
file under `apps/marlowe/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/marlowe/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-marlowe`.
- [x] App renders all sections 1:1 in the order above (navbar → hot
      posts → post sections + sidebar → Instagram → footer).
- [x] Design tokens match the reference: brand `#ee4266`, ink
      `#323335`, meta `#97989b`, line `#e8eaed`, secondary `#353535`,
      night `#1b1c1e` (overlay/aside/footer), social tile colors
      `#225b99`/`#00adf2`/`#dc4d2d`/`#d341b2`; Montserrat (display) +
      Muli (body); flat square buttons with the inset-shadow hover
      pattern; uppercase pink category tags; uppercase grey meta.
- [x] Fonts (Montserrat + Muli) loaded via ONE Google Fonts `<link>`;
      no font or image assets copied from the original.
- [x] All images are seeded picsum placeholders
      (`picsum.photos/seed/marlowe-*`); logo recreated as text
      wordmark; ad as a bordered placeholder box.
- [x] Exactly ONE React island (`Navbar`, `client:load`); every other
      band is static `.astro`; newsletter forms are no-JS
      (`onsubmit="return false"`).
- [x] `npx astro check` clean for this app.
- [x] `npx vitest run` all green with 100% statements/branches/
      functions/lines (`.astro` files excluded from coverage — verified
      by `astro check` + the build-output test instead).
- [x] `npm run build` succeeds (dist/ produced).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and
      the commit
