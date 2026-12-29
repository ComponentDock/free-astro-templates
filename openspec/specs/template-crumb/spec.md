# Template: Crumb (Food Blog Template)

## Purpose

Crumb is a single-page food-blog template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "Foode" website
template design (see TEMPLATES.md: Foode row line 264 under Blog), built
under a different name with the monorepo stack: Astro (static output) +
Tailwind CSS 4 + TypeScript + React islands.

The reference is a food-blog / magazine page (demo brand in the preview:
"foode"): a white header with a search form and seven social icons on the
top bar, a centered serif-italic wordmark and an uppercase letter-spaced
nav; a full-width hero slider (480px, photos under a bottom-up dark
gradient, uppercase date/category + white serif title bottom-left,
prev/next controls); a featured-posts carousel (large photo with overlay
copy beside a warm off-white numbered 01–05 indicator panel); a two-column
body — main feed of five posts (thumbnail + content, wavy divider between,
Newer/Older pagination) and a sidebar (About Me circle photo + script
signature, Subscribe & Follow icon row, Latest Posts list, Newsletter
form, Popular Tags chips); an Instagram strip ("Follow Us On Instagram",
six square tiles); and a footer with seven labeled social links and a
centered copyright bar crediting Component Dock.

Design tokens (measured from the reference stylesheet in the React
pipeline's spec): terracotta/salmon `#e59f80` (dates, categories, link
hovers, search icon, newsletter submit, hero title hover) with a full
primary scale; ink `#191919` (dark text, `.foode-btn` background); body
`#595959` (post excerpts); muted `#a6a6a6` / mist `#bbbbbb` (meta);
surfaces `#f2f4f5` (newsletter input), `#ebebeb` (tag chips), warm
off-white `#f8f2ef` (featured indicator panel); white page. Type:
headings "Merriweather" serif (300/400 + italics), body/meta "Poppins"
sans (300–600), wordmark + About signature "Dancing Script" — all three
via one Google Fonts `<link>` (original font files are NOT copied).
Geometry: only the About photo is a circle (200×200); everything else
square. Radii 0; shadows on the top bar (`0 3px 10px 2px rgba(0,0,0,0.15)`)
and featured carousel (`0 0 10px 3px rgba(0,0,0,0.15)`).

## Design reference (replication findings)

- **Original:** ColorLib "Foode" — food blog / magazine template (source:
  https://colorlib.com/wp/template/foode/). Screenshot:
  `foode-free-template.jpg`. The demo brands itself "foode"; our
  recreation uses the NEW name **Crumb**.
- **Primary reference:** the React pipeline's finished app
  `free-react-templates/apps/crumb` — its source is ported
  section-for-section (layout, copy, colors, fonts, responsive
  behaviour) into Astro bands + React islands.
- **Live preview URL:** https://preview.colorlib.com/theme/foode/ —
  secondary reference for visual fidelity.
- **Section order (1:1):** 1. Header (top bar: search form left + 7
  social icons right; centered serif-italic "Crumb" wordmark; uppercase
  nav Home · Pages · Categories · Travel · About · Contact; mobile
  hamburger → toggle menu) · 2. Hero slider (`#home`: 4 seeded slides,
  400px mobile / 480px desktop, bottom gradient, uppercase meta + white
  serif title, prev/next chevrons) · 3. Featured carousel (`#featured`:
  photo + overlay copy, `bg-panel` 01–05 indicator list, `aria-pressed`
  active) · 4. Two-column body: main feed (`#blog`: 5 posts — 50%
  thumbnail + 44% content, uppercase terracotta meta, serif title, italic
  byline with views/comments, excerpt, Continue Reading; wavy divider
  between posts; Newer/Older `bg-ink` pagination) + sidebar (`#about`
  widget first: 200px circle photo + script signature + bio; Subscribe &
  Follow 7 icons; Latest Posts 5 items; Newsletter form; Popular Tags
  chips) · 5. Instagram strip (`#instagram`: heading + handle + 6 square
  tiles) · 6. Footer (`#footer`: 7 labeled social links row, centered
  copyright bar, Component Dock credit line).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/crumb-<n>/<w>/<h>`); icons → lucide-react inside
  islands, inline SVG (lucide geometry + brand glyphs) in static bands;
  Merriweather + Poppins + Dancing Script via Google Fonts `<link>`; no
  assets copied; copy paraphrased but same content kinds (post titles,
  bylines, widget headings, tag words, footer text).
- The template's inner pages (blog, single post) are NOT required —
  recreate the single page only, with nav anchors normalized to the real
  section ids (mapping table in the Header requirement).

Crumb lives in `apps/crumb` and uses shared code from `packages/ui`
(`cn`, tokens.css; the shared Button is not needed — the reference's
buttons are plain links styled inline).

## Requirements

### Requirement: Header with search, socials, wordmark and nav

The system SHALL render the header as a React island (`Header`,
`client:load`) because the mobile menu toggle is behaviour: a top bar
with a search form (placeholder "Search and hit enter...", submit
preventDefault) and seven social icons, a centered serif-italic "Crumb"
wordmark linking `#home`, the uppercase desktop nav, and a
hamburger-toggled mobile menu.

#### Scenario: Top bar content

- **GIVEN** the Crumb page is rendered
- **WHEN** the header loads
- **THEN** `form[role="search"]` SHALL show a search input with
  placeholder "Search and hit enter...", `aria-label="Search"` and a
  submit button with the lucide search glyph
- **AND seven `aria-label`ed social links (Facebook, Twitter, Google
  Plus, LinkedIn, Instagram, Vimeo, YouTube) SHALL sit in the top bar,
  `text-ink` with primary hover
- **AND the header SHALL sit on white with the reference's soft drop
  shadow (`shadow-[0_3px_10px_2px_rgba(0,0,0,0.15)]`)**

#### Scenario: Logo and navigation

- **WHEN** the header is displayed
- **THEN** a centered serif-italic light "Crumb" h1 SHALL link `#home`
  above the nav
- **AND `nav[aria-label="Primary"]` SHALL list Home, Pages, Categories,
  Travel, About, Contact at `text-[13px] uppercase tracking-[1px]`,
  hidden below `lg`, with anchors normalized to real section ids:
  Home → `#home`, Pages → `#featured`, Categories → `#blog`, Travel →
  `#instagram`, About → `#about`, Contact → `#footer`
- **AND a burger button (`aria-label="Toggle menu"`,
  `aria-expanded="false"` in the export) SHALL show below `lg`**

#### Scenario: Mobile menu toggle

- **WHEN** the user clicks the toggle
- **THEN** `aria-expanded` SHALL become `true`, the Menu glyph SHALL
  swap to X, and `nav[aria-label="Mobile"]` SHALL become visible with
  the six links
- **AND activating a link inside the mobile menu SHALL close it**

### Requirement: Hero slider

The system SHALL render the hero as a React island (`HeroSlider`,
`client:load`) — a carousel with prev/next controls.

#### Scenario: Slide content

- **GIVEN** the Crumb page is rendered
- **WHEN** the hero section (`#home`) displays
- **THEN** it SHALL be 400px tall on mobile and 480px from `md`, with
  the active slide's photo covering the section under a bottom-up dark
  gradient (`bg-gradient-to-t from-black/70 via-black/10 to-transparent`)
- **AND the active slide SHALL show an uppercase
  `date / category` meta line and a white serif title anchored
  bottom-left
- **AND four seeded `picsum.photos/seed/crumb-hero-N/1600/480` images
  SHALL be stacked with opacity crossfade (`duration-700`)

#### Scenario: Prev/next controls cycle

- **WHEN** the user clicks "Next slide" / "Previous slide"
- **THEN** the active slide SHALL advance / retreat with wrap-around
  (4 slides, index modulo length)

### Requirement: Featured posts carousel

The system SHALL render the featured section as a React island
(`FeaturedCarousel`, `client:load`) — a photo panel plus a numbered
indicator list that switches the featured post.

#### Scenario: Featured carousel

- **GIVEN** the Crumb page is rendered
- **WHEN** the featured section (`#featured`) displays
- **THEN** it SHALL show the active post's photo (900×502 seed) with
  bottom gradient, uppercase meta and serif title overlaid bottom-left,
  beside a `bg-panel` list of five indicators `01`–`05` with post titles
- **AND each indicator SHALL be a button with
  `aria-label="Show featured post N"` and `aria-pressed` following the
  selection; the active one SHALL be `text-primary`
- **WHEN** an indicator is clicked
- **THEN** the photo, meta and title SHALL switch to that post

### Requirement: Blog post list

The system SHALL render the main feed as static `.astro` markup: five
posts and pagination.

#### Scenario: Post card layout

- **GIVEN** the Crumb page is rendered
- **WHEN** the blog section (`#blog`) displays
- **THEN** each post SHALL show a thumbnail (50% width, `md:w-1/2`)
  beside a content block (`md:w-[44%]`): uppercase terracotta
  `date / category`, serif title, `by Author` italic byline with view
  and comment counts, a short excerpt, and a "Continue Reading" link
- **AND consecutive posts SHALL be separated by the wavy divider SVG
  (220×12, `text-primary`, `aria-hidden`)

#### Scenario: Pagination

- **WHEN** the feed bottom is reached
- **THEN** `nav[aria-label="Pagination"]` SHALL show "Newer" and "Older"
  `bg-ink` square buttons (h-30px, min-w-80px) hovering to primary

### Requirement: Sidebar widgets

The system SHALL render the sidebar as static `.astro` markup (the
newsletter form is the one island, see below) with About, Subscribe &
Follow, Latest Posts, Newsletter and Popular Tags widgets, each titled
by an h2 + wavy divider.

#### Scenario: About widget

- **WHEN** the sidebar displays (`id="about"` on the About section)
- **THEN** it SHALL show a 200×200 circular seeded photo (the only
  rounded element in the design), a Dancing Script signature "Sarah",
  and a short bio paragraph

#### Scenario: Subscribe & Follow widget

- **WHEN** the sidebar displays
- **THEN** it SHALL show a row of seven `aria-label`ed brand icon
  links (`text-ink`, primary hover)

#### Scenario: Latest Posts widget

- **WHEN** the sidebar displays
- **THEN** it SHALL list five recent posts, each with a 77×77 thumbnail,
  a serif title and a date

#### Scenario: Popular Tags widget

- **WHEN** the sidebar displays
- **THEN** it SHALL show eight uppercase tag chips (Creative, Unique,
  Template, Photography, Travel, Lifestyle, Food, Idea) on `bg-chip`
  squares hovering to primary

### Requirement: Newsletter subscription

The system SHALL render the newsletter form as a React island
(`Newsletter`, `client:load`, mounted inside the static sidebar) because
the submit behaviour is JS.

#### Scenario: Newsletter form works

- **GIVEN** the sidebar newsletter widget renders
- **WHEN** it loads
- **THEN** it SHALL show the blurb, an `type="email" required` input
  (`bg-soft`, placeholder "Your email") and a 50×50 `bg-primary` submit
  button (`aria-label="Subscribe to the newsletter"`) with the lucide
  send glyph, hovering to ink
- **AND submitting SHALL prevent navigation and replace the form with a
  `role="status"` line "Thanks for subscribing!"

### Requirement: Instagram strip

The system SHALL render the Instagram section as static `.astro`
markup.

#### Scenario: Instagram section

- **WHEN** the section (`#instagram`) displays
- **THEN** it SHALL show `h2` "Follow Us On Instagram", the
  `@crumbblog` handle in uppercase terracotta, and a row of six square
  seeded tiles (`grid-cols-3 md:grid-cols-6`, `gap-1`)

### Requirement: Footer

The system SHALL render the footer as static `.astro` markup.

#### Scenario: Footer content

- **WHEN** the footer (`#footer`) displays
- **THEN** it SHALL show seven labeled social links (Facebook, Twitter,
  Google Plus, LinkedIn, Instagram, Vimeo, YouTube) in a centered row,
  uppercase letter-spaced, hovering to primary
- **AND the copyright bar SHALL read "Copyright © <year> All rights
  reserved | Made with ♥ by Crumb"
- **AND a credit line SHALL link `https://www.componentdock.com/`
  branded "Component Dock"**

### Requirement: Page composition

The system SHALL compose all sections on `src/pages/index.astro` with
proper landmarks, the document title and the Google Fonts link.

#### Scenario: Full page render

- **WHEN** the page loads
- **THEN** the header SHALL sit in the banner landmark, hero, featured,
  blog grid and Instagram sections in the main landmark, and the footer
  in the contentinfo landmark
- **AND the document title SHALL be "Crumb — Food & Lifestyle Blog"
- **AND the meta description SHALL name the Astro stack
- **AND the page SHALL be responsive from 320px to 1920px (nav collapses
  below `lg`, two-column grid collapses to one, Instagram grid 3 → 6
  columns)

### Requirement: Island policy and JavaScript budget

The page SHALL ship exactly FOUR React islands — `Header`,
`HeroSlider`, `FeaturedCarousel` and `Newsletter`, all `client:load` —
and zero JavaScript for every static band (blog feed, sidebar widgets,
Instagram strip, footer chrome, wavy dividers). Static content SHALL be
`.astro` markup; island code SHALL be covered at 100%
lines/functions/branches/statements while `.astro` files are verified by
`astro check` and the build-output test.

#### Scenario: Island budget

- **GIVEN** the built `dist/index.html`
- **WHEN** the export is inspected
- **THEN** it SHALL contain exactly four `astro-island` elements, each
  with `client="load"`
- **AND the island names SHALL be Header, HeroSlider,
  FeaturedCarousel and Newsletter
- **AND every static band SHALL ship as plain HTML with no hydration
  markup around it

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
under `apps/crumb/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/crumb/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npm run spec:validate` passes
- [x] `apps/crumb` created with package `@free-astro-templates/crumb`
- [ ] TDD: tests written first (red), then implementation (green) —
      tests WERE authored before the implementation files, but the red
      state was never executed as a separate run (first execution was
      already green: 21/21)
- [x] 100% coverage lines/functions/branches/statements on instrumented
      files (islands + data; `.astro` excluded per docs/verification.md
      and verified by the build-output test)
- [x] Design tokens in `@theme`: primary scale `#e59f80 … #7d452e`
      (primary-500 `#e59f80`), ink `#191919`, body `#595959`, muted
      `#a6a6a6`, mist `#bbbbbb`, soft `#f2f4f5`, chip `#ebebeb`, panel
      `#f8f2ef`; Merriweather + Poppins + Dancing Script via Google
      Fonts
- [x] Section order matches the original 1:1 (see Design reference)
- [x] Wavy divider between blog posts and under widget titles; circular
      About photo; square buttons and chips — only the About photo is
      rounded
- [x] Exactly four islands (`Header`, `HeroSlider`, `FeaturedCarousel`,
      `Newsletter`), all `client:load`; static bands ship no JS
- [x] Placeholder images via `picsum.photos/seed/crumb-*`; no assets
      copied; brand icons inline SVG
- [x] `npx astro check` clean · `npx eslint .` 0 errors ·
      `npx vitest run` all pass with 100% coverage · `npm run build`
      succeeds
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or to the source
      template name in any app file or filename — provenance stays in
      this spec, TEMPLATES.md and the commit
