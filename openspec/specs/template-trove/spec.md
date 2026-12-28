# Template: Trove (Blog / Magazine)

## Purpose

Trove is a single-page blog/magazine template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Bounty" entry in TEMPLATES.md (Blog category), built under a
different name with the monorepo stack: Astro (static output) + React
islands only where behaviour demands it + Tailwind CSS 4 + TypeScript.
The React pipeline's finished `apps/trove` port is the primary
reference — it already implemented this design faithfully (spec
`openspec/specs/template-trove/spec.md` in the React repo records the
analyzed source and tokens); this spec records the Astro-specific
translation decisions on top of it.

The design is a light blog/magazine layout: a white header with a
purple wordmark and a search trigger, an uppercase nav row with Pages
and Blog dropdowns, a gradient search overlay that toggles open, a
six-item top-stories strip, a three-up featured post band with
bottom-left overlay panels, an eight-card post grid with overlapping
white detail panels, a gradient pagination row, four dark sidebar
widgets, and a black four-column footer with a zod-validated
newsletter form. Trove recreates that structure section-for-section
with matching layout, colors, typography and copy (no ColorLib assets
copied).

## Design reference (replication findings)

- **Original:** ColorLib "Bounty" — blog/magazine template
  (source: https://colorlib.com/wp/template/bounty/); screenshot
  `bounty-free-template.jpg` recorded in TEMPLATES.md. The live preview
  `https://preview.colorlib.com/theme/bounty/` renders the same design
  (its internal title reads "Ruft Blog" — ColorLib leftover naming;
  content matches the screenshot 1:1).
- **Primary reference:** the React repo's `apps/trove` source
  (`App.tsx`, `data.ts`, `index.css`, `index.html`, `components/*`)
  — read 2026-12-28. Its spec records the stylesheet token analysis.
- **Structure (1:1 with the React port; section order from the React
  reference):**
  1. Header (white, `bg-white`): header-top row — wordmark "Trove"
     (`font-display text-3xl font-semibold text-brand`, `#home`) on the
     left, a search trigger icon button on the right — then the `Main`
     nav (uppercase links Home / Category / Archive / Pages ▾ / Blog ▾
     / Contact; Pages → Elements / Blog / Blog Details, Blog → Blog
     Details) and the search overlay (hidden until the trigger is
     clicked: full-width `brand-gradient` bar with the white
     placeholder "Search or enter website name." and a close icon).
     **Behaviour:** search toggle + two independent dropdowns → the ONE
     header React island (`client:load`).
  2. Top stories strip (`aria-label="Top stories"`): six items
     (thumbnail 120×90 + `font-display` title + uppercase date),
     separated by `border-r border-indigo-deep/15` dividers — static
     `.astro`.
  3. Featured posts band (`aria-label="Featured posts"`): three
     `16/10` image cards with a bottom-left gradient overlay carrying
     the title, an author row (circular avatar + name + uppercase
     date) and an excerpt — static `.astro` (the reference's slider is
     a plain 3-up grid; no carousel behaviour ships).
  4. Main grid (`lg:grid-cols-3`): the two-column span holds the post
     grid (`aria-label="Recent posts"`, eight cards: image + white
     detail panel overlapping the image bottom with indigo title,
     excerpt, meta row Calendar-date + MessageCircle-comments) and the
     pagination nav (`aria-label="Blog pagination"`: Previous · 01 02
     03 04 09 · Next, active page on the brand gradient); the sidebar
     span holds four dark `bg-widget` widgets (About "Peter Anderson"
     with avatar/bio/socials, Popular Posts ×8, Post Categories with
     counts, Post Tags pills) — all static `.astro`.
  5. Footer (`bg-night`, black): four columns — About Us paragraph,
     Newsletter (email input + gradient Subscribe button, the only
     interactive part → `Newsletter` island `client:load`), Instagram
     Feed (8-image grid), Follow Us socials — plus the footer-bottom
     row: "Copyright © 2026 Trove. All rights reserved." and the
     Component Dock credit.
- **Design tokens (as recorded by the React spec):** brand
  **`#7c32ff`** (wordmark, hovers, selection) with gradient end
  **`#c738d8`** (`linear-gradient(90deg, #7c32ff 0%, #c738d8 100%)`,
  the `brand-gradient` utility: search overlay, subscribe button,
  active/hover pagination page, tag/social hovers), indigo-deep
  **`#415094`** (post titles, nav hover, search-trigger icon, card
  shadow tint `rgba(65, 80, 148, 0.1)`), muted slate **`#828bb2`**
  (body/meta text), widget charcoal **`#1e1c27`** (sidebar widgets),
  night **`#000000`** (footer bg). Fonts: **Roboto** (body) +
  **Rubik** (display: wordmark, headings) loaded via a Google Fonts
  `<link>` — never copy the bundled font files. The React port
  declares a class-based `dark` variant but uses no `dark:` class
  anywhere, so this port declares **no dark variant**.
- **Astro translation decisions (this repo, on top of the React
  port):**
  - Static-first: `StoriesStrip`, `FeaturedSlider`, `PostGrid`,
    `Pagination`, `Sidebar`, `Footer`, `BrandIcon` and `Icon` are
    `.astro` bands (zero JS — image zooms, title hovers, gradient
    hovers are CSS). Exactly TWO React islands ship because they own
    real behaviour: `Header` (search overlay toggle + Pages/Blog
    dropdowns, mounted at the top of the page) and `Newsletter` (zod
    validation → `role="alert"` / `role="status"`, mounted inside
    `Footer.astro`), both `client:load`.
  - `Newsletter` keeps the reference's success shape: a valid
    submission **unmounts the form** and shows
    `role="status"` "Thanks for subscribing!" (unlike other apps that
    keep the form mounted — the reference here replaces it).
  - zod v4: `z.string().email()` is deprecated and would surface an
    `astro check` hint, so the schema is `z.email({ message: 'Please
    enter a valid email address.' })` — one message for empty and
    malformed input, matching the reference's single-tier message
    (verified against the installed zod before use).
  - lucide glyphs used by static markup (Calendar, MessageCircle,
    ChevronLeft, ChevronRight) are rendered as inline SVG from
    `Icon.astro` with the exact lucide geometry; the islands import
    the real `lucide-react` components (Search, X, ChevronDown).
  - Images are seeded picsum placeholders
    (`picsum.photos/seed/trove-*`), Google Fonts for type, inline SVG
    brand icons — no assets copied.
- **Copy notes:** titles/excerpts follow the reference's content
  (the same repeated post titles are kept as in the React port); the
  tag typo "Techlology" is corrected to "Technology" (documented
  deviation). All internal anchors point at `#home` (the reference
  quirk, kept).

Trove lives in `apps/trove` and imports shared tokens from
`packages/ui` (`tokens.css`) plus this app's own `@theme` block.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top header with the site name "Trove", a
search trigger icon, and a navigation menu.

#### Scenario: Header content

- **GIVEN** the Trove page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the site name "Trove" on the left and
  a search trigger icon on the right
- **AND** the navigation SHALL show uppercase links Home, Category,
  Archive, Pages, Blog, and Contact

#### Scenario: Search overlay

- **GIVEN** the header is rendered
- **WHEN** the user clicks the search trigger icon
- **THEN** a full-width search bar SHALL appear with the placeholder
  "Search or enter website name." on a purple-gradient background
- **AND** clicking the close icon SHALL hide it again

#### Scenario: Pages and Blog dropdowns

- **GIVEN** the header is rendered
- **WHEN** the user clicks the Pages trigger
- **THEN** a dropdown SHALL open listing Elements, Blog, and Blog
  Details
- **AND** the Blog trigger SHALL open its own dropdown (Blog Details)
  independently, and choosing an entry SHALL close the dropdown

### Requirement: Top stories strip

The system SHALL render a full-width strip of story cards above the
featured band, each with a thumbnail, title, and date.

#### Scenario: Stories display

- **GIVEN** the page is rendered
- **WHEN** the stories strip is displayed
- **THEN** it SHALL show at least four story cards, each with a small
  thumbnail image, a story title, and an uppercase date
- **AND** cards SHALL be separated by thin vertical dividers

### Requirement: Featured post band

The system SHALL render a featured area of large image cards with
bottom-left overlay text.

#### Scenario: Featured card content

- **GIVEN** the featured area is rendered
- **WHEN** a card is displayed
- **THEN** it SHALL show a background image with a white title
  overlaid at the bottom-left
- **AND** the overlay SHALL include an author row (circular avatar,
  author name, uppercase date) and an excerpt paragraph
- **AND** hovering the card SHALL zoom the image slightly

### Requirement: Post grid and pagination

The system SHALL render a two-column grid of post cards plus a
pagination row.

#### Scenario: Post card

- **GIVEN** the post grid is rendered
- **WHEN** a post card is displayed
- **THEN** it SHALL show a post image with a white details panel
  overlapping its bottom edge
- **AND** the panel SHALL show a dark-indigo title, an excerpt, and a
  meta row with an uppercase date and a comments count (e.g. "05")

#### Scenario: Pagination

- **GIVEN** the post grid is rendered
- **WHEN** the pagination row is displayed
- **THEN** it SHALL show Previous / Next links and page links 01, 02,
  03, 04, 09
- **AND** the active page link SHALL have a purple-gradient background

### Requirement: Sidebar widgets

The system SHALL render a right-side sidebar with four dark widgets:
about, popular posts, categories, and tags.

#### Scenario: Sidebar content

- **GIVEN** the sidebar is rendered
- **WHEN** the page loads
- **THEN** the About widget SHALL show an avatar, the name "Peter
  Anderson", a short bio, and social icon links
- **AND** the Popular Posts widget SHALL list eight posts with
  thumbnails, titles, and uppercase dates
- **AND** the Post Categories widget SHALL list categories with counts
  (e.g. International (56), Tours and Travels (45))
- **AND** the Post Tags widget SHALL list tag pills (e.g. Lifestyle,
  Art, Adventure, Food, Technology, Fashion)

### Requirement: Footer

The system SHALL render a black footer with an About Us column, a
Newsletter subscribe form, an Instagram feed, and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** the About Us column SHALL show a description paragraph
- **AND** the Newsletter column SHALL show an email input with a
  subscribe button
- **AND** an Instagram Feed column SHALL show an 8-image grid
- **AND** a Follow Us column SHALL show social icon links

#### Scenario: Newsletter validation

- **GIVEN** the footer is rendered
- **WHEN** the user submits the newsletter form with a valid email
- **THEN** the form SHALL be replaced by a success message
- **AND** an invalid email SHALL show a per-field error

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Trove page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Header in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document SHALL have the title "Trove"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not
source content: it SHALL NOT change the footer's own layout or copy
beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/trove/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/trove/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npx openspec validate --specs` passes for `template-trove`.
- [ ] All four gates run for real before push: `npx astro check` clean
      (0 errors / 0 warnings / 0 hints), `npx eslint .` exit 0,
      `npx vitest run` green with 100% coverage, `npm run build`
      emits `apps/trove/dist/index.html`.
- [ ] Section order matches the reference 1:1: header-top (wordmark +
      search trigger) → nav → search overlay (toggled) → stories strip
      (6) → featured band (3) → post grid (8 cards) → pagination →
      sidebar (about/popular/categories/tags) → footer
      (about/newsletter/instafeed/socials + credit).
- [ ] Brand tokens (gradient `#7c32ff → #c738d8`, `#415094`,
      `#828bb2`, `#1e1c27` widget bg, `#000` footer) are in `@theme`
      and used via Tailwind classes; `brand-gradient` utility works.
- [ ] Fonts Roboto + Rubik loaded via Google Fonts `<link>`; no font
      or image assets copied from the original.
- [ ] All images are seeded picsum placeholders
      (`picsum.photos/seed/trove-*`).
- [ ] Exactly TWO React islands (`Header`, `Newsletter`, both
      `client:load`); every other band is `.astro`.
- [ ] `npx astro check` clean for this app.
- [ ] `npx vitest run` all green with 100% statements/branches/
      functions/lines (`.astro` files excluded from coverage — verified
      by `astro check` + the build-output test instead).
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and
      the commit
- [ ] Navigation bar — wordmark, six nav entries (two with
      dropdowns), search trigger + toggleable gradient overlay
      (island tests)
- [ ] Top stories strip — six story cards with thumbnails, titles,
      uppercase dates and vertical dividers
- [ ] Featured band — three cards with gradient overlay, author row
      and excerpt
- [ ] Post grid and pagination — eight cards with overlapping detail
      panels + Previous/01/02/03/04/09/Next with the gradient active
      page
- [ ] Sidebar widgets — About (Peter Anderson) / 8 popular posts /
      categories with counts / tag pills
- [ ] Footer — About Us, Newsletter (island tests), 8-image Instagram
      grid, Follow Us socials, copyright + Component Dock credit
- [ ] Commit text records: source template (ColorLib "Bounty"),
      design tokens used, what differs (name, placeholder images,
      static/island split)
