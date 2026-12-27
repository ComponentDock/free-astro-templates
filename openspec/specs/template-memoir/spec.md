# Template: Memoir (Blog Template)

## Purpose

Memoir is a single-page personal / lifestyle blog template in the
free-astro-templates monorepo. It is the Astro recreation of the React
`apps/memoir` port of the free "Andrea" design (see TEMPLATES.md — Blog
line 242, Bootstrap line 334, Fashion line 1777; first unchecked item),
built under a different name with the monorepo stack: Astro (static
output) + React islands + Tailwind CSS 4 + TypeScript.

The original is a clean, airy editorial lifestyle blog by an author
persona ("Andrea Moore"): a **fixed white left sidebar** (off-canvas on
mobile) carrying the large serif logo, the main menu, a newsletter
subscribe form and the copyright line; beside it the **main column** shows
a vertical list of blog entries — each with a **circular 150px thumbnail**,
a Lora serif title, a meta row (date · category · comment count), a short
excerpt and a blue "Read More" link — followed by a circular-number
pagination bar; on the right, a light-grey **widget sidebar** with a search
box, Categories with post counts, Popular Articles (small square
thumbnails + date/author/comment meta), a pill Tag Cloud, a Newsletter
card (dark gradient + overlay, white Subscribe button), Archives with
counts, and a Paragraph widget. Signature look: stark white surfaces,
**Abril Fatface** script-serif logo, **Lora** serif headings, **Poppins**
sans body, and a soft sky-blue accent **`#1eafed`** on links, the active
menu item, the active pagination circle and button hovers.

## Design reference (replication findings)

- **Primary reference:** the React repo's `free-react-templates/apps/memoir`
  — it already implemented this design faithfully (section order, copy,
  colors, fonts, responsive behaviour), ported here section-for-section
  into `.astro` bands + three React islands. Its spec
  (`openspec/specs/template-memoir/spec.md`) records the original's
  analyzed DOM and stylesheet in detail; this spec inherits those findings.
- **Original:** the free "Andrea" Bootstrap 4 personal lifestyle blog
  template (source: https://colorlib.com/wp/template/andrea/). New name:
  **memoir** (a personal narrative/lifestyle term; assigned name reused
  1:1 from the React pipeline — ColorLib "Andrea" → `apps/memoir`).
- **Live preview / screenshot:** `https://preview.colorlib.com/theme/andrea/`
  and the TEMPLATES.md screenshot (`andrea-free-template.jpg`) confirm the
  three-column blog layout on white with circular post thumbnails and the
  light-grey widget column.
- **Section order (1:1):** hamburger toggle → fixed sidebar (nav →
  wordmark → subscribe box → copyright) → main column (12 blog entries →
  pagination) → widget sidebar (search → categories → popular articles →
  tag cloud → newsletter → archives → paragraph) → footer credit strip.
  The reference keeps its copyright inside the fixed sidebar and has no
  full-width footer; the recreation adds only the Component Dock credit
  strip (attribution chrome, see docs/conventions.md) below the main
  column.
- **Island split (this Astro port):** three `client:load` islands —
  Sidebar (hamburger drawer + `aria-expanded` + Escape-to-close + subscribe
  validation), Pagination (active page state, prev/next clamped at 1–5),
  WidgetNewsletter (card form validation). BlogList, Widgets and Footer
  are static `.astro` (hover states are pure CSS; the reference wires no
  JS to them). The static export ships the reference's default state: the
  drawer closed off-canvas (stuck open via `lg:translate-x-0`), page 1
  active, both newsletter forms untouched (no `role="status"` /
  `role="alert"` in the export).
- **Assets:** `picsum.photos/seed/memoir-<n>/w/h` placeholders (12
  circular 300×300 post thumbs, 3 square 160×160 popular thumbs), ONE
  Google Fonts link (Abril Fatface + Lora + Poppins), icon geometry from
  lucide-react v1.48.0 extracted into `glyphs.ts` (menu, x, send, heart,
  chevron-left/right for the islands; calendar, folder, message-circle,
  arrow-right, search, user for the static bands via `Icon.astro`) — no
  icon package ships.
- **Copy adaptation:** the source repeats one placeholder post title 8×
  and one popular-article title 3× — the recreation keeps distinct titles
  (inherited from the React port); the source's "Decob14 2018" archive
  typo renders as "December 2018". The sidebar copyright reads
  "Copyright © <year> All rights reserved | made with ♥ by Free Astro
  Templates" (the React port's "Free React Templates" line adapted to this
  stack — recreation chrome, not source copy).

## Design tokens

- **Fonts (one Google Fonts `<link>`):** **Abril Fatface** (logo
  wordmark), **Lora** (post titles, widget headings — italic), **Poppins**
  (body, nav, meta, buttons) — declared as `--font-display` /
  `--font-serif` / `--font-sans`, overriding the shared Inter default.
- **Brand accent: `#1eafed`** (`--color-sky-500`, full sky ramp
  100–900 re-declared after the shared tokens import) — links, active nav
  underline (2px, `after:` pseudo-element), pagination border + active
  fill, button hovers, subscribe icons.
- **Ink / neutrals:** headings `rgba(0,0,0,0.8)` (`--color-ink-900`,
  minified `#000c`), body `#212529`, meta grey `#bfbfbf`, newsletter
  overlay text `rgba(255,255,255,0.7)`.
- **Borders:** page top border `2px solid #dee2e6` on `body`, sidebar
  right border `1px #e6e6e6`, category/archive dividers `1px #dee2e6`,
  tag-cloud border `#ccc` → hover `#000`.
- **Surfaces:** page + sidebar `#fff`, widget column `#f8f9fa`, search
  box `#fafafa`, newsletter card `from-sky-800 via-sky-900 to-night-900`
  (`#0b2533`) + `bg-black/60` overlay.
- Declared in the app's `@theme static` in `src/styles/global.css` after
  `@import '@free-astro-templates/ui/tokens.css'` (later `@theme` wins), so
  every token ships in the built stylesheet for the build test to assert.

## Requirements

### Requirement: Fixed sidebar

The system SHALL render a fixed left sidebar (off-canvas on mobile) with
the nav, logo, subscribe form and copyright.

#### Scenario: Sidebar layout

- **GIVEN** the Memoir page is rendered on a desktop viewport
- **WHEN** the sidebar is displayed
- **THEN** it SHALL be a fixed column on the left (320px / `w-80`, full
  height, white background, right border `#e6e6e6`)
- **AND** it SHALL contain, top to bottom: the nav menu, the "Memoir"
  logo wordmark, the "Subscribe for newsletter" box, and the copyright
  line at the bottom

#### Scenario: Nav menu

- **GIVEN** the sidebar nav is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show five links (18px, weight 500): Home (active),
  Fashion, Travel, About, Contact
- **AND** the active item SHALL have a 2px brand-blue `#1eafed`
  underline

#### Scenario: Logo and subscribe

- **GIVEN** the sidebar brand block is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show the wordmark in Abril Fatface over a subtle sky
  gradient background ("Memoir" / "by A. Moore")
- **AND** a "Subscribe for newsletter" heading with an email input that
  has a paper-plane icon and accepts a valid email (client-side success
  state on submit, no backend)

#### Scenario: Copyright

- **GIVEN** the bottom of the sidebar is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show a small copyright line referencing the
  recreation ("Copyright © <year> All rights reserved | made with ♥ by
  Free Astro Templates") — no source-site attribution or link

### Requirement: Hamburger toggle / off-canvas behavior

The system SHALL provide a hamburger toggle that slides the sidebar in
and out of view.

#### Scenario: Toggle on mobile

- **GIVEN** a narrow viewport
- **WHEN** the page is rendered
- **THEN** the sidebar SHALL be hidden off-canvas (translated off the
  left edge) and a hamburger toggle SHALL be visible at the top-left with
  `aria-expanded="false"` and `aria-controls="memoir-sidebar"`
- **AND** clicking the toggle SHALL slide the sidebar in, swap the menu
  icon for the close mark, and maintain `aria-expanded`
- **AND** pressing Escape while open SHALL close it (other keys SHALL
  not)

#### Scenario: Desktop toggle

- **GIVEN** a desktop viewport with the sidebar visible
- **WHEN** the hamburger toggle is clicked
- **THEN** the sidebar SHALL slide out of view (`lg:translate-x-0` keeps
  it open by default on desktop)

#### Scenario: Closed in the static export

- **GIVEN** the built `dist/index.html` is inspected
- **WHEN** the sidebar island's server-rendered markup is read
- **THEN** it SHALL ship `aria-expanded="false"`, the menu icon and the
  `-translate-x-full` drawer — the reference's default state, with no
  client-only text

### Requirement: Blog entries list

The system SHALL render a vertical list of twelve blog entries in the
main column, each with a circular thumbnail, title, meta row, excerpt and
Read More link.

#### Scenario: Entry layout

- **GIVEN** the blog list is displayed
- **WHEN** an entry is inspected
- **THEN** it SHALL show a circular image thumbnail on the left
  (desktop; centered/stacked on mobile)
- **AND** beside it a title (Lora serif, 24px, weight 600, link), a meta
  row (calendar date, folder category, comment count — 14px, `#bfbfbf`),
  a short excerpt, and a blue "Read More" text link with a forward arrow

#### Scenario: Distinct entries

- **GIVEN** the blog list is rendered
- **WHEN** all twelve entries are inspected
- **THEN** they SHALL show twelve DISTINCT titles with distinct
  lifestyle/travel excerpts
- **AND** each entry SHALL link its title/image to `#`

#### Scenario: Mobile stacking

- **GIVEN** a narrow viewport
- **WHEN** the blog list is rendered
- **THEN** each entry SHALL stack vertically with the circular thumbnail
  centered above the text (text centered)

### Requirement: Pagination

The system SHALL render a circular-number pagination bar below the blog
list.

#### Scenario: Page circles

- **GIVEN** the pagination bar is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show `‹`, pages 1–5, and `›` as 40px circles with a
  `#1eafed` border
- **AND** page 1 SHALL be the active page — filled `#1eafed` with white
  text (`aria-current="true"`)

#### Scenario: Page switching

- **GIVEN** the pagination island is hydrated
- **WHEN** a page circle or a prev/next control is clicked
- **THEN** the active page SHALL follow the click, clamped between 1
  and 5, and `aria-current` SHALL move with it

### Requirement: Widget sidebar

The system SHALL render a light-grey right widget column with search,
categories, popular articles, tag cloud, newsletter, archives and
paragraph widgets.

#### Scenario: Search and Categories

- **GIVEN** the widget sidebar is displayed
- **WHEN** the top widgets are inspected
- **THEN** it SHALL show a search box (`#fafafa` background,
  magnifying-glass icon, placeholder "Type a keyword and hit enter")
- **AND** a "Categories" widget (italic Lora 20px heading) listing
  Fashion (6), Technology (8), Travel (2), Food (2), Photography (7) with
  `#dee2e6` dividers

#### Scenario: Popular Articles

- **GIVEN** the Popular Articles widget is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show three items, each with an 80px square
  thumbnail, a title link, and a meta row (date · author · comment count)
- **AND** the three titles SHALL be distinct

#### Scenario: Tag Cloud

- **GIVEN** the Tag Cloud widget is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show eight uppercase 11px tag pills (animals, human,
  people, cat, dog, nature, leaves, food) with 4px radius and `#ccc`
  borders
- **AND** hovering a tag SHALL darken its border to `#000`

#### Scenario: Newsletter card

- **GIVEN** the Newsletter widget is displayed
- **WHEN** it is inspected
- **THEN** it SHALL be a dark gradient card (`sky-800 → sky-900 →
night-900` + black 0.6 overlay) with a white heading, a short blurb, a
  transparent email input and a white pill "Subscribe" button (hover text
  `#1eafed`)
- **AND** submitting an invalid email SHALL raise `role="alert"`, a valid
  address SHALL swap the form for a `role="status"` thank-you

#### Scenario: Archives and Paragraph

- **GIVEN** the bottom widgets are displayed
- **WHEN** they are inspected
- **THEN** the Archives widget SHALL list six month rows with counts
  (December 2018 (10), September 2018 (6), August 2018 (8), July 2018
  (2), June 2018 (7), May 2018 (5)) — the source's "Decob14" typo fixed
- **AND** the Paragraph widget SHALL show a heading and a lorem-style
  paragraph

### Requirement: Static-first page composition

The system SHALL ship as a static `.astro` page with React islands only
where behaviour is required.

#### Scenario: Full page render

- **GIVEN** the built page is inspected
- **WHEN** the document is read top to bottom
- **THEN** it SHALL contain exactly the landmarks of the reference
  composition: one `<main>`, one `<aside>` (the sidebar), two `<nav>`
  (sidebar menu + pagination), one `<footer>` — and no `<header>` or
  `<section>` elements
- **AND** the document SHALL carry exactly three `client="load"` islands
  (Sidebar, Pagination, WidgetNewsletter), each with `props="{}"`

#### Scenario: Zero-JS static bands

- **GIVEN** the blog list, widget column and footer are inspected
- **WHEN** their markup is read
- **THEN** they SHALL be static `.astro` output — the exported HTML ships
  their content with no island wrapper around them

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (binding rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock, preceded by "More
  templates at " with its space intact

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/memoir/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/memoir/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec.
- [x] `npx astro check` reports 0 errors / 0 warnings / 0 hints for
      `apps/memoir`.
- [x] `npx eslint .` exits 0 with no diagnostics.
- [x] 100% Vitest coverage on `apps/memoir` island/unit code
      (lines/functions/branches/statements); `.astro` files excluded by
      the coverage tool and verified by `astro check` + the build-output
      test.
- [x] `npm run build` succeeds and `dist/index.html` carries the required
      sections, copy and footer credit (build-output test).
- [x] App renders all bands 1:1 in the order above (toggle → fixed
      sidebar [nav, logo, subscribe, copyright] → main [12 blog entries,
      pagination] → widget sidebar [search, categories, popular articles,
      tag cloud, newsletter, archives, paragraph] → footer credit).
- [x] Design tokens match the reference: sky `#1eafed` ramp, ink
      `rgba(0,0,0,0.8)`, body `#212529`, meta `#bfbfbf`, borders
      `#dee2e6`/`#e6e6e6`/`#ccc`, surfaces `#fff`/`#f8f9fa`/`#fafafa`,
      night `#0b2533`; Abril Fatface + Lora + Poppins in ONE Google
      Fonts link.
- [x] Exactly three `client:load` islands (Sidebar, Pagination,
      WidgetNewsletter); BlogList, Widgets and Footer static.
- [x] Twelve DISTINCT post titles; three distinct popular-article titles;
      the "Decob14" typo fixed.
- [x] Placeholder images use
      `https://picsum.photos/seed/memoir-<n>/<w>/<h>` (12 circular
      thumbs 300×300, 3 square thumbs 160×160); no assets copied.
- [x] Icons are extracted lucide geometry rendered through `Glyph.tsx`
      (islands) and `Icon.astro` (static bands) — no icon package ships.
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
- [x] Commit text records: source template (Andrea), preview URL, design
      tokens used, what differs (renames, placeholder images, island
      split, footer credit strip).
