# Template: Scribble (Blog Template)

## Purpose

Scribble is a minimal single-page blog landing template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Suppablog" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with React islands only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Suppablog" — minimal creative blog template for
  writers (source: https://colorlib.com/wp/template/suppablog/).
- **Primary reference:** the finished React recreation in
  `free-react-templates/apps/scribble` (same assigned name, same copy,
  same measured tokens), ported section-for-section.
- **Secondary reference:** live preview
  https://preview.colorlib.com/theme/suppablog/ and the screenshot in
  TEMPLATES.md (`suppablog-free-creative-blog-template-for-writters.jpg`,
  1200×927): a sophisticated split-screen blog layout on a white
  background. Far-left: a fixed dark charcoal rail (~100px) with a teal
  square logo (white up-arrow mark) at top, a hamburger toggle below it,
  and a vertical stack of white social icons (Twitter, YouTube, Facebook,
  Vimeo, Behance, RSS). Middle: the blog column — a featured post with
  the large bold headline "Whatever is begun in anger ends in shame"
  (Montserrat 48px), a category tag (CRAFTING) + date (FEBRUARY 12, 2016) in small uppercase above it, a serif excerpt paragraph with a
  small arrow link; below it five more posts each with bold headline,
  small uppercase category (SCIENCE, ART, LIFE, CODING, ADVOCACY) and
  date. Right half: a full-height vertical portrait photograph as a
  fixed visual anchor. Serif body text gives a literary, editorial
  feel; teal/cyan accents on logo, categories, hover states; pink accent
  on category links.
- **Section order (1:1):** Left rail (`#sidebar .menu-right-part`,
  always-visible 100px strip: logo mark + hamburger toggle + vertical
  social list + scroll-top caret) → slide-in sidebar (`#sidebar`, 420px,
  closed off-canvas so only the rail shows; `.menu-left-part` 320px
  #333333: search field → site title + description → nav Home / About /
  Scroll / Contact → copyright line) → content (margin-left 100px):
  featured post article (category + date → h2 headline → excerpt +
  read-more arrow) → 5 regular posts (headline → category + date) →
  "LOAD MORE ENTRIES" → right-half fixed featured image panel → page
  footer ("More templates at Component Dock").
- **Design tokens extracted from the reference CSS (`style.css`):**
  - Brand accent: **#0697AE** (teal) — entry-title hover, logo
    background, toggle/social hover states. `--color-brand` in `@theme`.
  - Secondary accent: **#D8588C** (pink) — category links.
  - Dark surfaces: **#2D2D2D** (rail/sidebar bg, search-field bg),
    **#333333** (menu panel), **#242424** (entry-title color).
  - Text: **#5B5B5B** (body/excerpt), **#848484** (site-description,
    nav/footer lines), **#AABDBD** (entry dates), **#C0D3D3**
    (load-more), white #FFF content bg.
  - Fonts: **"Montserrat"** (titles, nav, meta, buttons; 400/700) +
    **"Libre Baskerville"** (body/excerpt serif), both via Google Fonts
    `<link>` in `index.astro`.
  - Sidebar mechanics: 420px shell (85vw on mobile), closed translated
    so only the 100px rail shows at the screen's left edge; open it
    slides in and the content column shifts right (margin-left 420px on
    md+).
  - Featured image: fixed, full height, right half (`calc(50% - 50px)`
    wide), cover-fit; hidden below `lg` so the blog column stays
    readable on small screens.
- **Recreation decisions:** the sidebar/rail is the navigation shell and
  the blog list is the only real page — the About / Scroll / Contact nav
  links stay decorative anchors, keeping the same _kind_ of content (the
  reference's about/scroll/contact pages are separate demo pages not
  part of the home landing). Featured portrait image → seeded picsum
  placeholder (`picsum.photos/seed/scribble-1/900/1200`); icons →
  lucide-react (ArrowUp, SquareChevronUp, ArrowRight) + inline SVG
  simple-icons brand paths for the rail social stack; fonts via Google
  Fonts `<link>`; brand teal #0697AE in `@theme`; no assets copied. The
  source's attribution line in the sidebar becomes the standard
  placeholder copyright copy (paraphrased) and the page footer credits
  Component Dock.
- **Island boundaries (Astro-specific):** ONE React island ships with
  `client:load` — the Sidebar (menu-open state: the shell's
  translate classes, the toggle's `aria-expanded`/label swap, and the
  `sidebar-open` class it toggles on `<html>` so the static content
  column can shift right). It renders the whole shell (panel + rail)
  because the rail's toggle button owns the state. Everything else is
  static `.astro` markup with zero JS: BlogList (featured post + five
  posts + load-more), FeaturedImage (fixed cover panel), Footer
  (Component Dock credit line). The document title is the static
  `<title>` (the reference's `document.title` effect has no equivalent).
- **Content shift (documented deviation):** the reference shifts the
  content column from React state (`menuOpen && 'md:ml-[420px]'` on
  `<main>`). A static `.astro` `<main>` cannot read island state, so the
  island toggles `sidebar-open` on `<html>` (the repo's dark-mode class
  pattern) and `global.css` carries
  `@media (min-width: 768px) { html.sidebar-open main { margin-left: 420px } }`.
  Same behaviour, zero extra JS.
- **Copyright year:** the reference hardcodes `© 2026`; this port
  resolves `new Date().getFullYear()` at build time (repo convention),
  and the build-output test asserts the year at test time (PIPELINE
  year-needle rule).

Scribble lives in `apps/scribble` and uses shared components from
`packages/ui` (`cn`).

## Requirements

### Requirement: Left navigation rail

The system SHALL render a fixed dark left rail with the site logo, a
menu toggle button, social icons, and a scroll-to-top control. The rail
SHALL be rendered inside the Sidebar island (it owns the toggle state).

#### Scenario: Rail content

- **GIVEN** the Scribble page is rendered
- **WHEN** the page loads
- **THEN** the rail SHALL show the site logo, a hamburger menu toggle, a
  vertical stack of social icons, and a scroll-to-top icon
- **AND** the rail SHALL be visually distinct (dark background, ~100px wide)

#### Scenario: Accessible controls

- **GIVEN** the rail is displayed
- **WHEN** the user tabs through the page
- **THEN** the menu toggle and social links SHALL be keyboard-focusable
- **AND** icon-only controls SHALL have aria-labels

### Requirement: Slide-in sidebar

The system SHALL render a slide-in sidebar (hidden off-canvas by
default) containing a search field, the site title and description,
navigation links, and a copyright line; the menu toggle SHALL open and
close it, and the content column SHALL shift while it is open. The
sidebar SHALL be a React island hydrated with `client:load`, because it
owns the menu-open state.

#### Scenario: Sidebar default state

- **GIVEN** the page is rendered
- **WHEN** the sidebar is closed
- **THEN** the sidebar content (search, site info, nav, copyright) SHALL
  be translated off-canvas so only the rail is visible at the screen's
  left edge
- **AND** the toggle SHALL ship `aria-expanded="false"` in the
  server-rendered HTML

#### Scenario: Opening the sidebar

- **GIVEN** the sidebar is closed
- **WHEN** the user activates the menu toggle
- **THEN** the sidebar SHALL slide in showing the search field, site
  title, site description, and nav links Home, About, Scroll, Contact
- **AND** the content area SHALL shift right on md+ viewports

#### Scenario: Closing the sidebar

- **GIVEN** the sidebar is open
- **WHEN** the user activates the menu toggle again
- **THEN** the sidebar SHALL slide back out of view
- **AND** the content area SHALL return to its default margin

#### Scenario: Sidebar content

- **GIVEN** the sidebar is open
- **WHEN** its sections are displayed
- **THEN** a search input with placeholder "Type here to search..." SHALL
  be present
- **AND** the site title SHALL be "Scribble"
- **AND** the copyright line SHALL include a copyright notice

### Requirement: Blog post list

The system SHALL render the blog list with one featured post and five
regular posts, each with a title, category, and date; the featured post
SHALL also have an excerpt with a read-more link. The list SHALL be
static `.astro` markup (no behaviour → no island).

#### Scenario: Featured post

- **GIVEN** the page is rendered
- **WHEN** the blog list is displayed
- **THEN** the first item SHALL be a featured post with a category, a
  date, a large headline, an excerpt, and a read-more link

#### Scenario: Regular posts

- **GIVEN** the page is rendered
- **WHEN** the blog list is displayed
- **THEN** five additional posts SHALL follow the featured post
- **AND** each SHALL show a title, a category link, and a date

#### Scenario: Load more

- **GIVEN** the blog list is displayed
- **WHEN** the list ends
- **THEN** a "LOAD MORE ENTRIES" label SHALL be shown below the posts

### Requirement: Featured image panel

The system SHALL render a fixed full-height featured image panel on the
right half of the viewport as static `.astro` markup.

#### Scenario: Image panel

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** a full-height image panel SHALL occupy the right portion of
  the viewport with a cover-fit placeholder image
- **AND** the panel SHALL be hidden below the `lg` breakpoint and
  decorative (`aria-hidden`)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Scribble page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the sidebar/rail navigation, the blog
  list in the main landmark, the page footer, and the featured image
  panel
- **AND** the document title SHALL be "Scribble — Blog Template"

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
`apps/scribble/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/scribble/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npm run spec:validate` passes
- [ ] `npx astro check` clean inside `apps/scribble`
- [ ] `npx eslint .` reports 0 errors
- [ ] `npx vitest run` all green with 100% lines/functions/branches/statements (islands + data instrumented; `.astro` files excluded per docs/verification.md)
- [ ] Build-output test asserts the exported HTML: section order, landmarks, island markup (`<astro-island client="load">` × 1), collapsed sidebar state (toggle `aria-expanded="false"`), the single picsum background image, Google Fonts link, Component Dock footer link
- [ ] `npm run build` succeeds and produces `apps/scribble/dist/`
- [ ] Section order matches the reference 1:1; brand tokens (#0697AE, #D8588C, #2D2D2D, #333333, #242424, Montserrat + Libre Baskerville) used via `@theme`
- [ ] No design-site assets copied (picsum seed `scribble-1`, Google Fonts link, lucide + inline SVG icons only)
- [ ] Content column shifts via `html.sidebar-open` while the sidebar is open (documented deviation from the reference's React state)
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Left rail — logo, hamburger toggle, 6 social icons, scroll-to-top (inside the Sidebar island)
- [ ] Slide-in sidebar — search field, site title/description, nav Home/About/Scroll/Contact, copyright line (island)
- [ ] Blog list — featured post with excerpt + read-more arrow, 5 posts, LOAD MORE ENTRIES (static `.astro`)
- [ ] Featured image panel + page composition — title "Scribble — Blog Template", main/contentinfo landmarks (static `.astro`)
