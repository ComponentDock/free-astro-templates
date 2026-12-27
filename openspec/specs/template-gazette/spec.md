# Template: Gazette (Blog & Magazine)

## Purpose

Gazette is a single-page blog/magazine template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "Balita" minimal
blog website template design (see TEMPLATES.md, Blog category, line 246),
built under a different name with the monorepo stack: Astro (static output)

- TWO React islands + Tailwind CSS 4 + TypeScript. The React pipeline's
  finished `apps/gazette` port is the primary reference — it already
  implemented this design faithfully (spec
  `openspec/specs/template-gazette/spec.md` in the React repo records the
  analyzed source and tokens); this spec records the Astro-specific
  translation decisions on top of it.

The design is a clean editorial/magazine blog: a thin black utility top bar
(social icons + search), a giant centered wordmark, a centered uppercase
nav with two dropdowns, a full-width hero slider of featured posts over
photo backgrounds, a 3-card photo grid, a two-column body (blog card grid +
pagination + "More Blog Posts" entries on the left, sidebar with search /
author bio / popular posts / categories / tags on the right), and a black
3-column footer with a copyright bar.

## Design reference (replication findings)

- **Original:** ColorLib "Balita" — https://colorlib.com/wp/template/balita/
  (preview screenshot `balita-free-template.jpg`, Blog category line 246 in
  `TEMPLATES.md`; react demo `componentdock-demo-gazette.surge.sh`).
- **Primary reference:** the React repo's `apps/gazette` source
  (`App.tsx`, `data.ts`, `index.css`, `index.html`, `components/*`) — read
  2026-12-27. Its spec records the live-preview DOM/stylesheet analysis
  (Josefin Sans, Bootstrap blue `#007bff`, black top bar/footer, section
  order 1:1).
- **Structure (1:1, section order from the React reference):**
  1. Black top bar — 6 white social icons left (50% opacity, 100% on
     hover), dark search input right (`#212121`, focus `#333333`,
     placeholder "Type keyword to search...", `min-w-[300px]`).
  2. Sticky white header — giant centered wordmark "Gazette" (90px
     desktop / 40px mobile, `font-bold`), mobile burger button on narrow
     viewports.
  3. Centered uppercase nav (13px, `tracking-[0.05em]`, padding
     `py-[1.7rem]`): Home (active, blue), Travel ▾ (Asia, Europe, Dubai,
     Africa, South America), Categories ▾ (Lifestyle, Food, Adventure,
     Travel, Business), About, Contact; a dark-mode moon/sun toggle pinned
     right; dropdown panels white with `shadow-[0_2px_30px_rgba(0,0,0,.2)]`,
     items hover blue `#007bff` → white text.
  4. Hero slider — 500px-tall slide with cover photo + black overlay
     (30%, 40% on hover), text confined to `max-w-[50%]`: blue category
     chip, white uppercase meta (date + comment icon + count), white
     headline, white excerpt; prev/next chevrons at the sides, 10px dots
     bottom-left (active = blue, others = white/50 ring), 5s autoplay.
  5. Photo card grid — three 400px cards (3-up on desktop) with overlay,
     chip, date, headline at the bottom.
  6. Blog section — `h2` "Lifestyle Category", six cards in a 2-col grid
     (photo + `#efefef`-bordered body with no top border, meta line with
     blue chip, 18px headline, card fades to 70% opacity on hover), then
     circular 60px pagination Prev / 1 (active blue) / 2 / 3 / Next.
  7. "More Blog Posts" — three horizontal entries: 200px photo left,
     `#e6e6e6`-bordered text right (meta + 20px headline), lift shadow
     `0 4px 20px rgba(0,0,0,.1)` on hover.
  8. Right sidebar (`lg:pl-[5em]`) — search input on `#f7f7f7`
     (placeholder "Type a keyword and hit enter"), author bio card with a
     circular avatar overlapping the box top (`-mt-[4em]`, name "Meagan
     Smith", blurb, blue sharp-cornered "Read my bio" button, black social
     icons), Popular Posts (3 × 90px thumb + 18px title + meta), Categories
     (dotted separators, right-aligned `#ccc` counts, first item italic),
     Tags (pills on `#f2f2f2`, hover blue + white).
  9. Black footer (`py-20`) — "Paragraph" (image + `white/50` blurb),
     "Latest Post" (3 × 90px thumb entries), "Quick Links" (5 links),
     "Social" (6 brand links); headings white uppercase 14px
     `tracking-[0.2em]`, links fade to 50% opacity on hover.
  10. Copyright bar — centered `white/60` text with a blue heart icon
      ("Made with ♥ by Free Astro Templates"), then the Component Dock
      credit line.
- **Design tokens (measured from the React reference `src/index.css`, whose
  `@theme` block is this app's token source):**

| Token                 | Value                        | Role                                     |
| --------------------- | ---------------------------- | ---------------------------------------- |
| `--color-brand`       | `#007bff`                    | chips, active nav/pagination/dot, hovers |
| `--color-brand-hover` | `#3395ff`                    | button hover                             |
| `--color-ink`         | `#000000`                    | top bar, wordmark, footer bg             |
| `--color-body`        | `#6c757d`                    | body copy                                |
| `--color-meta`        | `#b3b3b3`                    | card meta lines                          |
| `--color-line`        | `#e6e6e6`                    | navbar/entry/sidebar borders             |
| `--color-cardline`    | `#efefef`                    | blog card body border                    |
| `--color-surface`     | `#f7f7f7`                    | sidebar search input                     |
| `--color-tag`         | `#f2f2f2`                    | tag pills                                |
| `--color-search`      | `#212121`                    | top-bar search input                     |
| `--color-searchfocus` | `#333333`                    | top-bar search focus                     |
| `--font-sans`         | `Josefin Sans` (300/400/700) | body, wordmark, nav, headings            |

- **Provenance:** re-recorded for this spec by the Astro run of 2026-12-27;
  the source URL and screenshot above live only here, in `TEMPLATES.md`
  and in the commit text — never under `apps/gazette/`.

## Recreation decisions (Astro-specific)

- **Static shell + TWO islands.** `src/pages/index.astro` is zero-JS by
  default. Exactly two React islands ship, both `client:load`:
  - `Navbar` — genuine behaviour: mobile burger toggle, the two dropdown
    menus (aria-expanded state), and the class-based dark-mode flip
    (`.dark` on `<html>`).
  - `HeroSlider` — genuine behaviour: 5s autoplay interval, prev/next
    chevrons, dot navigation, `aria-current` on the active dot.
- **Everything else is static `.astro`:** `TopBar`, `PhotoCards`,
  `BlogSection`, `MorePosts`, `Sidebar`, `Footer`, `BrandIcon`. The two
  search inputs are plain forms (the reference's controlled state only
  mirrored a controlled input — no user-visible behaviour beyond CSS focus
  styling, so no island), and the pagination buttons were no-ops in the
  reference too — they ship as static markup.
- **Brand glyphs are inline SVG paths** in `BrandIcon.astro` (the
  reference's `BrandIcon` path table, ported verbatim) — no icon library.
- **Josefin Sans loads via the Google Fonts `<link>` in the page head**
  (preconnect + css2 with weights 300;400;700) and resolves through
  `--font-sans`.
- **Class-based dark mode** via `@custom-variant dark (&:where(.dark, .dark *))`
  — the Navbar island owns the flip, exactly like the React reference
  (no localStorage persistence, matching the reference).
- **Placeholder imagery** stays `https://picsum.photos/seed/gazette-<n>/<w>/<h>`
  (same seeds as the reference); no asset is copied from the source.
- **Copyright line** is paraphrased to the recreation ("Free Astro
  Templates"); the source's own credit is never reproduced — the footer
  instead carries the Component Dock credit.
- Shared tokens come from `packages/ui/tokens.css` (`--font-sans` Inter
  value) which this app's later `@theme` overrides with Josefin Sans; no
  shared React components are used, so no `@source` registration is needed.

## Requirements

### Requirement: Top bar

The system SHALL render a black utility top bar with social icons on the
left and a search field on the right.

#### Scenario: Social icons

- **GIVEN** the Gazette page is rendered
- **WHEN** the top bar is displayed
- **THEN** it SHALL have a black background (`#000`) with ~10px vertical
  padding
- **AND** it SHALL show six social links aligned left in white at 50%
  opacity
- **AND** the icons SHALL become fully opaque on hover

#### Scenario: Search field

- **GIVEN** the top bar is displayed
- **WHEN** the search area is inspected
- **THEN** it SHALL show a dark search input (`#212121`, white text) with
  a search icon and placeholder "Type keyword to search..."
- **AND** the input SHALL darken to `#333333` on focus

### Requirement: Header

The system SHALL render a centered giant wordmark logo and a centered
uppercase navigation bar with two dropdowns.

#### Scenario: Logo

- **GIVEN** the header is displayed
- **WHEN** the logo area is rendered
- **THEN** it SHALL show the wordmark "Gazette" centered in black, 90px
  on desktop (40px on mobile)
- **AND** it SHALL show a mobile burger toggle on narrow viewports

#### Scenario: Navigation

- **GIVEN** the header is displayed
- **WHEN** the nav bar is rendered
- **THEN** it SHALL show centered uppercase links: Home (active), Travel,
  Categories, About, Contact
- **AND** the Travel link SHALL open a dropdown with Asia, Europe, Dubai,
  Africa, South America
- **AND** the Categories link SHALL open a dropdown with Lifestyle, Food,
  Adventure, Travel, Business
- **AND** dropdown items SHALL highlight blue (`#007bff`) on hover

#### Scenario: Mobile menu

- **GIVEN** the header is rendered on a narrow viewport
- **WHEN** the burger button is activated
- **THEN** a mobile navigation panel SHALL open with `aria-expanded="true"`
- **AND** activating the button again SHALL close it

#### Scenario: Dark mode toggle

- **GIVEN** the header is displayed
- **WHEN** the dark-mode button is activated
- **THEN** the `dark` class SHALL be toggled on `<html>`
- **AND** the button SHALL swap between the moon and sun glyphs

### Requirement: Hero slider

The system SHALL render a full-width featured-post slider with three photo
slides, each carrying a category chip, meta line, headline, and excerpt
over a dark overlay.

#### Scenario: Slide content

- **GIVEN** the hero section is displayed
- **WHEN** a slide is rendered
- **THEN** it SHALL show a 500px-tall background photo with a black overlay
  at 30% opacity (40% on hover)
- **AND** it SHALL show a blue uppercase category chip, a white uppercase
  meta line (date + comment count), a white headline, and a white excerpt
  confined to the left half (max-width 50%)

#### Scenario: Slider controls

- **GIVEN** the hero slider is displayed
- **WHEN** the user navigates slides
- **THEN** the slider SHALL cycle through the three featured posts (5s
  autoplay)
- **AND** it SHALL expose Previous/Next buttons and dots near the bottom
  with the active dot in blue (`#007bff`) and `aria-current` set

#### Scenario: Photo card grid

- **GIVEN** the hero section is displayed
- **WHEN** the grid below the slider is rendered
- **THEN** it SHALL show three 400px-tall photo cards in a row (3 columns
  on desktop)
- **AND** each card SHALL show a category chip, date, and headline over
  the overlay

### Requirement: Blog card grid

The system SHALL render a "Lifestyle Category" section with six blog cards
in a two-column grid plus circular pagination.

#### Scenario: Blog cards

- **GIVEN** the blog section is displayed
- **WHEN** the card grid is rendered
- **THEN** it SHALL show a heading "Lifestyle Category"
- **AND** it SHALL show six cards in a 2×3 grid, each with a photo, a
  `#efefef`-bordered body (no top border), a meta line (blue category
  chip, date, comment count), and an 18px headline
- **AND** a card SHALL fade to 70% opacity on hover

#### Scenario: Pagination

- **GIVEN** the blog card grid is displayed
- **WHEN** the pagination is rendered
- **THEN** it SHALL show circular 60px items: Prev, 1 (active, blue), 2,
  3, Next
- **AND** hovering any item SHALL turn it blue with white text

### Requirement: More blog posts

The system SHALL render a horizontal "More Blog Posts" list of three
entries, each with a 200px photo and a bordered text block.

#### Scenario: Horizontal entries

- **GIVEN** the "More Blog Posts" section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "More Blog Posts"
- **AND** it SHALL show three horizontal entries (photo left, `#e6e6e6`
  bordered text right) each with meta line and 20px headline
- **AND** an entry SHALL lift with `0 4px 20px rgba(0,0,0,.1)` shadow on
  hover

### Requirement: Sidebar

The system SHALL render a right sidebar with a search box, an author bio
card, popular posts, categories, and tags.

#### Scenario: Search + bio

- **GIVEN** the sidebar is displayed
- **WHEN** the top sidebar boxes are rendered
- **THEN** it SHALL show a search input on `#f7f7f7` with placeholder "Type
  a keyword and hit enter"
- **AND** it SHALL show an author bio card with a circular avatar
  overlapping the box top, the name "Meagan Smith", a blurb, a blue "Read
  my bio" button, and social icons

#### Scenario: Popular posts

- **GIVEN** the sidebar is displayed
- **WHEN** the Popular Posts box is rendered
- **THEN** it SHALL show the heading "Popular Posts" with a bottom border
- **AND** it SHALL list three entries, each with a 90px thumbnail, an 18px
  title, and a small meta line

#### Scenario: Categories and tags

- **GIVEN** the sidebar is displayed
- **WHEN** the remaining boxes are rendered
- **THEN** it SHALL show a Categories list (Courses, News, Design, HTML,
  Web Development) with right-aligned counts and dotted separators
- **AND** it SHALL show a Tags cloud of pill links on `#f2f2f2` that turn
  blue with white text on hover

### Requirement: Footer

The system SHALL render a black footer with a paragraph column, latest
posts, quick links, social links, and a copyright bar.

#### Scenario: Footer columns

- **GIVEN** the footer is displayed
- **WHEN** it is rendered
- **THEN** it SHALL have a black background with `py-20` vertical padding
- **AND** it SHALL show the "Paragraph" column (image + blurb in
  semi-transparent white), "Latest Post" (3 thumbnail entries with white
  titles), "Quick Links" (5 links), and "Social" (6 brand links)
- **AND** footer headings SHALL be white, uppercase, 14px, letterspaced

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom row is rendered
- **THEN** it SHALL show centered white copyright text referencing the
  recreation ("Free Astro Templates") — no source-site attribution or
  assets

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (README binding rule). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: Static-first delivery

The page SHALL ship as static HTML with exactly two React islands
(`Navbar`, `HeroSlider`), both `client:load`; every other band SHALL be
`.astro` markup with no client JavaScript.

#### Scenario: Island budget

- **GIVEN** the built page is inspected
- **WHEN** `astro-island` elements are counted
- **THEN** there SHALL be exactly two, both with `client="load"`
- **AND** the top bar, photo grid, blog section, more-posts list, sidebar
  and footer SHALL be server-rendered static markup

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/gazette/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/gazette/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec validated — `npx openspec validate --specs` passes (0 failed)
- [x] Section order matches the original 1:1 (top bar → wordmark → navbar →
      hero slider → photo card grid → blog card grid + pagination → More
      Blog Posts → sidebar → footer → copyright bar → Component Dock credit)
- [x] Tokens wired through `@theme`: brand `#007bff` / hover `#3395ff`,
      ink `#000`, body `#6c757d`, meta `#b3b3b3`, surfaces `#fff` / `#000` /
      `#f7f7f7` / `#f2f2f2`, borders `#e6e6e6` / `#efefef`, search
      `#212121` → `#333333`
- [x] Josefin Sans (300/400/700) loaded via Google Fonts `<link>` in the
      page head and resolving through `--font-sans`
- [x] Category chips blue uppercase 12px radius 4px; buttons sharp
      (radius 0); pagination/dots circular
- [x] Placeholder images use `https://picsum.photos/seed/gazette-<n>/<w>/<h>`;
      no assets copied from the original
- [x] Hero slides 500px tall with black overlay (30% → 40% hover), text
      confined to ~50% width; card grid 400px tall, 3-up
- [x] Nav dropdowns (Travel, Categories) with blue hover items; mobile
      burger toggle with aria-expanded; dark-mode toggle flips `.dark`
- [x] Sidebar: search input, bio card (overlapping circular avatar),
      Popular Posts thumbs, Categories counts, Tags pills — all present
- [x] Footer black with 3 content columns + copyright bar; links fade to
      50% opacity on hover
- [x] Static-first — exactly TWO islands (`Navbar`, `HeroSlider`, both
      `client:load`); every other band is `.astro`
- [x] `npx astro check` clean for this app (0 errors / 0 warnings / 0
      hints)
- [x] `npx eslint .` exit 0
- [x] `npx vitest run` all green with 100% statements/branches/functions/
      lines (`.astro` files excluded from coverage — verified by
      `astro check` + the build-output test instead)
- [x] `npm run build` succeeds and emits `apps/gazette/dist/index.html`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
