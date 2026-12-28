# Template: Savory (Food Blog)

## Purpose

Savory is a single-page food-blog template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Bueno" entry in TEMPLATES.md (Beauty category — the design
is a food/recipe blog), built under a different name with the monorepo
stack: Astro (static output) + React islands only where behaviour
demands it + Tailwind CSS 4 + TypeScript. The React pipeline's
finished `apps/savory` port is the primary reference — it already
implemented this design faithfully (spec
`openspec/specs/template-savory/spec.md` in the React repo records
the analyzed source and tokens); this spec records the Astro-specific
translation decisions on top of it.

The design is a clean, minimalist food blog: a dark photo-overlay top
bar with social icons + search, a script/serif wordmark logo with a
"Food Blog" tagline, a slide-in trending-posts panel opened by a
hamburger trigger, a hero carousel whose slides carry a centered white
overlay card (tag + title + meta), a 3-card category row, alternating
big posts with square sage-green "Read More" buttons, a 3-column post
grid with a sidebar, an Instagram tile strip, and a minimal footer.
The brand accent is a pale sage/pistachio green (`#b0c364`). Savory
recreates that structure section-for-section with matching layout,
colors, typography and content types (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Bueno" — Food Blog HTML Template
  (source: https://colorlib.com/wp/template/bueno/); screenshot
  `bueno-free-template.jpg` recorded in TEMPLATES.md. The live preview
  `https://preview.colorlib.com/theme/bueno/` was analyzed in the React
  repo (DOM + `style.css` token extraction) — see the React spec for
  the full findings; this spec does not repeat them.
- **Primary reference:** the React repo's `apps/savory` source
  (`App.tsx`, `data.ts`, `index.css`, `components/*`) — read
  2026-12-28. Its spec records the stylesheet token analysis.
- **Structure (1:1 with the React port; section order from the React
  reference):**
  1. Preloader — full-screen sage-green overlay with "Cooking in
     progress.." text + pot/bubbles animation, removed after load →
     React island (`Preloader`, `client:load`).
  2. Top header bar (`aria-label="Social header"`): background photo
     with a dark overlay, social icon links LEFT (Pinterest, Facebook,
     Twitter/X, Instagram — inline SVG brand marks with aria-labels),
     search form RIGHT (input + submit icon button, clear button while
     typed) — static `.astro` band with the **`SearchForm` island**
     (`client:load`) inside it (input state, clear button, submit
     without navigating).
  3. Main navbar (banner landmark): hamburger trigger (three lines,
     opens the trending panel) far left; centered wordmark "Savory"
     (`font-display`) + "Food Blog" tagline; "Login / Register" link
     right; nav row Home, About Us, Pages, Recipes (mega menu:
     Recipe, Bread, Breakfast, Meat, Fastfood, Salad, Soup), Blog,
     Contact → React island (`Navbar`, `client:load`).
  4. Trending panel — fixed right slide-in panel (light grey
     `#dadfe5`), titled "Trending Posts" with a close (×) icon, six
     compact rows (thumbnail + tag + title + meta); opened by the
     hamburger, closed by × or Escape. It ships **inside the Navbar
     island** (the open state lives in one component tree — Astro
     islands cannot share React state, so the panel is not a second
     island), rendered as a sibling of `<header>` in the island
     fragment.
  5. Hero carousel (`aria-label="Featured posts carousel"`): 4 slides,
     full-width image + centered white double-bordered overlay card
     (uppercase tag, `font-display` title, date / author meta), PREV /
     NEXT buttons at the bottom corners, auto-advance every 5s →
     React island (`Hero`, `client:load`).
  6. Category cards: 3-col grid — image + centered white box
     (`w-[calc(100%-60px)]`) with tag + title, hover flips the box to
     sage green with white text — static `.astro` (CSS hovers only).
  7. Big posts: 2 alternating rows — image + centered content (tag,
     title, meta, lorem excerpt, square sage-green "Read More" button
     that turns black on hover) — static `.astro`.
  8. Posts area (`lg:grid-cols-3`): main column = 3-col grid of 9
     small posts (thumbnail + tag + title + meta); sidebar = ad widget
     - "Recent Posts" widget (5 rows) — static `.astro`.
  9. Instagram feed: 10 square tiles (`grid-cols-5`), each a link
     with an accessible name — static `.astro`.
  10. Footer: copyright line (12px `#666666`, "© <year> All rights
      reserved | This template is made with ♥ by …"), footer nav
      (Home, Recipes, About Us, Blog, Contact — hover sage green +
      green underline) and the Component Dock credit — static
      `.astro`.
- **Design tokens (as recorded by the React spec):** brand
  **`#b0c364`** (pale sage/pistachio — preloader bg, buttons, tags,
  hovers, footer underline) with darker variant **`#a3b65a`**; nav
  links **`#404040`**; post meta **`#7a7a7a`**; trending panel bg
  **`#dadfe5`**; footer text **`#666666`**; white content on white
  page. Font: **Montserrat** 300–700 (body — the only font-family in
  the reference stylesheet) + **Playfair Display** for the logo
  wordmark and post titles (the reference's logo is an image; the
  marketing screenshot shows a script/serif wordmark), both loaded
  via a Google Fonts `<link>` — never copy font files. Square buttons
  (radius 0, 50px height, min-width 160px), uppercase 12px tags,
  post-title sizes 30/24/18/14px.
- **Astro translation decisions (this repo, on top of the React
  port):**
  - Static-first: `TopBar`, `SocialIcons`, `CategoryCards`,
    `BigPosts`, `PostGrid`, `Sidebar`, `InstagramFeed` and `Footer`
    are `.astro` bands (zero JS — image zooms, box flips, button and
    link hovers are CSS). Exactly FOUR React islands ship because
    they own real behaviour: `Preloader` (timed overlay removal),
    `SearchForm` (input state + clear button + no-navigation submit),
    `Navbar` (Recipes dropdown with click-away close + hamburger →
    trending panel state, the panel rendered in the same island) and
    `Hero` (auto-advance carousel with prev/next), all `client:load`.
  - The React port's `App.tsx` state (`panelOpen`) folds into the
    `Navbar` island; there is no page-level React shell.
  - The React port's `document.title` effect becomes a static
    `<title>Savory — Food Blog Template</title>` in the page head.
  - lucide glyphs used by the islands (Search, X, Menu, ChevronDown,
    ArrowLeft, ArrowRight) import the real `lucide-react` components;
    the static bands' inline SVG brand icons (Pinterest, Facebook, X,
    Instagram) live in `SocialIcons.astro`.
  - `BigPosts`' shared `ButtonLink` from `packages/ui` becomes a
    plain styled `<a>` in the static band (no React component forced
    into static markup).
  - Images are seeded picsum placeholders
    (`picsum.photos/seed/savory-<n>/<w>/<h>`), Google Fonts for type
    — no assets copied.
- **Copy notes:** content follows the React port 1:1 (same seeded
  post titles, lorem excerpts, dates/authors); the reference's
  "Treading Post" typo is rendered as "Trending Posts" (the React
  port's documented deviation, kept). All internal anchors point at
  `#home`-style fragments as in the React port.

Savory lives in `apps/savory` and imports shared tokens from
`packages/ui` (`tokens.css`) plus this app's own `@theme` block.

## Requirements

### Requirement: Preloader

The system SHALL render a full-screen sage-green preloader with a
cooking animation that disappears once the page has loaded.

#### Scenario: Preloader content

- **GIVEN** the Savory page is loading
- **WHEN** the page first renders
- **THEN** a full-viewport overlay SHALL show with the brand green
  (`#b0c364`) background
- **AND** it SHALL show the text "Cooking in progress.." above a simple
  cooking animation (pot + bubbles)
- **AND** after load the overlay SHALL be removed so the page is visible

### Requirement: Top header bar

The system SHALL render a dark photo-overlay top bar with social icons on
the left and a search form on the right.

#### Scenario: Top bar content

- **GIVEN** the page is rendered
- **WHEN** the top bar is displayed
- **THEN** it SHALL use a background image with a dark overlay so white
  content stays readable
- **AND** it SHALL show social icon links on the left (Pinterest,
  Facebook, Twitter/X, Instagram)
- **AND** each social link SHALL have an accessible name (aria-label)
- **AND** it SHALL show a search input with a search icon button on the
  right
- **AND** typing in the search input SHALL show a clear button that
  empties the input, and submitting SHALL not navigate away

### Requirement: Navigation bar

The system SHALL render a navigation bar with the site wordmark, page
links, a Recipes mega menu, a Login/Register link and a hamburger
trigger.

#### Scenario: Navbar content

- **GIVEN** the page is rendered
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the site wordmark "Savory" with a "Food Blog"
  tagline
- **AND** it SHALL show the nav links Home, About Us, Pages, Recipes,
  Blog and Contact
- **AND** it SHALL show a "Login / Register" link on the right
- **AND** it SHALL show a hamburger trigger (three lines) that opens the
  trending panel

#### Scenario: Recipes mega menu

- **GIVEN** the navbar is rendered
- **WHEN** the user opens the Recipes menu
- **THEN** a mega menu SHALL show the recipe categories Recipe, Bread,
  Breakfast, Meat, Fastfood, Salad and Soup
- **AND** the menu SHALL close when the user clicks a link or clicks away

### Requirement: Trending panel

The system SHALL render a slide-in trending posts panel on the right edge,
opened by the hamburger trigger and closed by its close icon.

#### Scenario: Panel open/close

- **GIVEN** the page is rendered
- **WHEN** the user clicks the hamburger trigger
- **THEN** a fixed right-side panel SHALL slide in (light grey `#dadfe5`
  background)
- **AND** it SHALL be titled "Trending Posts" with a close (×) icon
- **AND** it SHALL list trending post rows (thumbnail + tag + title +
  date/author meta)
- **AND** clicking the close icon SHALL slide the panel back out
- **AND** the Escape key SHALL also close it

### Requirement: Hero carousel

The system SHALL render a hero carousel of post slides, each with a
full-width image and a centered white overlay card, with previous/next
controls.

#### Scenario: Slide content

- **GIVEN** the hero carousel is rendered
- **WHEN** a slide is active
- **THEN** it SHALL show a full-width post image
- **AND** it SHALL show a centered white card with an uppercase tag
  (e.g. "Healthy Food"), a post title (e.g. "Chicken Salad") and a
  date/author meta row
- **AND** the card SHALL sit above the image so text stays readable

#### Scenario: Carousel controls

- **GIVEN** the hero carousel is rendered
- **WHEN** the user clicks the next arrow
- **THEN** the carousel SHALL advance to the following slide
- **AND** the previous arrow SHALL go back to the prior slide
- **AND** the carousel SHALL auto-advance on an interval

### Requirement: Category cards

The system SHALL render a 3-column row of category cards, each an image
with a centered white content box that flips to sage green on hover.

#### Scenario: Category card content

- **GIVEN** the category area is rendered
- **WHEN** the cards are displayed
- **THEN** three cards SHALL show (e.g. Healthy Food, Organic Cuisine,
  Vegetarian Food)
- **AND** each card SHALL show an image with a centered white box
  containing an uppercase tag and the category title
- **AND** hovering a card SHALL turn the box sage green with a white title

### Requirement: Big posts

The system SHALL render two alternating large post rows, each with an image
and centered text content including a Read More button.

#### Scenario: Big post row content

- **GIVEN** the big posts area is rendered
- **WHEN** a big post is displayed
- **THEN** it SHALL show a post image on one side and centered content on
  the other: uppercase tag, title, date/author meta, short excerpt
- **AND** it SHALL show a square sage-green "Read More" button that turns
  black on hover

#### Scenario: Alternating layout

- **GIVEN** the big posts area is rendered
- **WHEN** more than one big post is displayed
- **THEN** the second row SHALL mirror the first (image on the opposite
  side)

### Requirement: Post grid and sidebar

The system SHALL render a 3-column grid of small posts beside a sidebar
with an ad widget and a recent-posts list.

#### Scenario: Post grid content

- **GIVEN** the posts area is rendered
- **WHEN** the grid is displayed
- **THEN** it SHALL show a 3-column grid of small post cards (thumbnail +
  uppercase tag + title + date/author meta)

#### Scenario: Sidebar widgets

- **GIVEN** the posts area is rendered
- **WHEN** the sidebar is displayed
- **THEN** it SHALL show an ad widget (image placeholder)
- **AND** it SHALL show a "Recent Posts" widget listing rows of small
  thumbnail + title + date/author meta
- **AND** the sidebar SHALL sit to the right of the grid on desktop

### Requirement: Instagram feed

The system SHALL render a strip of 10 square image tiles labeled as an
Instagram feed.

#### Scenario: Feed content

- **GIVEN** the page is rendered
- **WHEN** the Instagram section is displayed
- **THEN** it SHALL show a horizontal strip of square tiles (10)
- **AND** each tile SHALL be a link with an accessible name

### Requirement: Footer

The system SHALL render a footer with a copyright line and navigation links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the copyright line ("© <year> All rights
  reserved | This template is made with <heart> by ...")
- **AND** it SHALL show the footer nav links Home, Recipes, About Us,
  Blog and Contact
- **AND** hovering a footer link SHALL turn it sage green with a green
  underline

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Savory page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in the banner landmark, all
  sections in the main landmark, and the footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Savory — Food Blog Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/savory/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/savory/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-savory`.
- [x] All four gates run for real before push: `npx astro check` clean
      (0 errors / 0 warnings / 0 hints), `npx eslint .` exit 0,
      `npx vitest run` green with 100% coverage, `npm run build` emits
      `apps/savory/dist/index.html`.
- [x] Section order matches the reference 1:1: preloader → top bar →
      navbar → trending panel (inside the Navbar island) → hero
      carousel → category cards → big posts → post grid + sidebar →
      Instagram feed → footer.
- [x] Design tokens match the reference: brand sage green `#b0c364`
      (darker `#a3b65a`), nav `#404040`, meta `#7a7a7a`, trending
      panel `#dadfe5`, footer text `#666666`, white content; Montserrat
      300–700 + Playfair Display; square buttons (radius 0, 50px
      height, min-width 160px); uppercase 12px tags; post-title sizes
      30/24/18/14px.
- [x] Fonts (Montserrat + Playfair Display wordmark/titles) loaded via
      Google Fonts `<link>`; no font or image assets copied from the
      original.
- [x] All images are seeded picsum placeholders
      (`picsum.photos/seed/savory-<n>/<w>/<h>`).
- [x] Exactly FOUR React islands (`Preloader`, `SearchForm`, `Navbar`
      — carrying the trending panel — and `Hero`, all `client:load`);
      every other band is `.astro`.
- [x] `npx astro check` clean for this app.
- [x] `npx vitest run` all green with 100% statements/branches/
      functions/lines (`.astro` files excluded from coverage — verified
      by `astro check` + the build-output test instead).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
- [x] Commit text records: source template (ColorLib "Bueno"),
      design tokens used, what differs (name, placeholder images,
      "Treading Post" typo rendered as "Trending Posts", static/island
      split)
