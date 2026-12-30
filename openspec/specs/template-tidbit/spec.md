# Template: Tidbit (Blog Template)

## Purpose

Tidbit is a single-page blog website template in the free-astro-templates
monorepo. It is an original Astro recreation of the ColorLib free "Miniblog"
website template design (source: https://colorlib.com/wp/template/miniblog/),
built under a DIFFERENT name (Tidbit — a small-bite editorial name matching the
design's compact news-card character) per the monorepo naming mandate, with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with two
React islands for the header (search toggle + off-canvas mobile menu) and the
newsletter form.

## Design reference (replication findings)

- **Original:** ColorLib "Miniblog" — blog template. TEMPLATES.md has THREE
  copies of this item (lines 275 under Blog, 456, 1171; duplicate lines exist
  for some items; implementer must mark ALL copies when done — ROW-MULTI,
  grouped by demo URL `componentdock-demo-tidbit.surge.sh`).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/tidbit` (app source + `src/index.css` tokens),
  ported section-for-section. **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/miniblog/` and the TEMPLATES.md
  screenshot (`miniblog-free-template.jpg`). The demo brands itself
  "Mini Blog"; the recreation keeps the assigned name **Tidbit**.
- **Visual design:** clean editorial blog on white. White header (relative,
  `z-[1999]`): bold "Tidbit" wordmark left, bold nav links right (Home active
  in accent blue), a search toggle that drops a full-width search row under the
  header, and a hamburger below `lg` that opens an off-canvas right-hand menu
  (`w-72`, dark backdrop). Below: an asymmetric 3-column hero grid of photo
  cards with a dark bottom gradient carrying white headlines + dates (left
  column 2 cards, middle column ONE tall card with Travel/Food pills, right
  column 2 cards) on a `bg-soft` band; "Recent Posts" heading + a 3×3 grid of
  cards (rounded photo, colored uppercase pill, bold black headline, avatar +
  "By Carrol Atkinson — July 19, 2019" byline, lorem excerpt, blue "Read
  More" link); circular pagination (1 2 3 4 … 15, current = solid accent
  circle); a second `bg-soft` "retro" asymmetric photo grid (tall Travel card
  right, Nature + Sports/Lifestyle two-column row left); a centered
  "Subscribe to our newsletter" form (square blue Subscribe button, inline
  validation); a dark `#333333` footer (About Us text, two link columns,
  "Connect With Us" social circles, copyright line with a red heart, Component
  Dock credit).
- **Structure (1:1, index page):** header (Navbar island) → `main` (Hero →
  RecentPosts + Pagination → RetroSection → Subscribe island) → footer.
- **Design tokens (from the React reference `src/index.css`, which measured
  them from the original stylesheet):** accent blue **`#2f89fc`** (links,
  active nav link, active pagination circle, primary pill, Subscribe button),
  accent hover **`#046df4`** (primary-700), ink **`#000000`** (headlines, nav
  links), body **`#808080`** (weight 300, lh 1.7), meta **`#b3b3b3`**
  (bylines, placeholders), soft **`#f8f9fa`** (hero + retro bands), footer
  **`#333333`**, plus a full primary scale (50 `#eaf4ff` … 900 `#0d4a9e`,
  500/600 `#2f89fc`, 700 `#046df4`) so the shared Button renders accent blue;
  pill category colors primary `#2f89fc` / danger `#dc3545` / success
  `#28a745` / warning `#ffc107` / secondary `#6c757d`; font **Muli**
  (300/400/700) via one Google Fonts `<link>`, body white.
- **Recreation decisions (carried over from the React reference):** photos →
  seeded picsum placeholders (`picsum.photos/seed/tidbit-<slug>/<w>/<h>` —
  hero-1…5, post-1…9, author-1…9, retro-1…4); icons → lucide-react geometry
  (Menu, X, Search, Heart) rendered inside the islands and inlined as SVG in
  the static bands, plus 5 inline-SVG brand glyphs (Facebook, Twitter,
  Instagram, RSS, Envelope — `viewBox="0 0 24 24"`, `fill="currentColor"`);
  fonts via Google Fonts `<link>`; no assets copied; hero/retro cards render
  as `img` with `object-cover` + a bottom gradient overlay. No carousel on
  this template.
- **Astro interactivity policy (this repo):** everything ships as static
  `.astro` markup except **exactly TWO React islands, both `client:load`:
  `Navbar`** (search toggle row + off-canvas mobile menu — both need live
  state) and **`Subscribe`** (email validation → `role="alert"` / `role="status"`
  swap — a validation demo). Hero, RecentPosts, Pagination, RetroSection and
  Footer are static `.astro` with zero JS; the CategoryPill and BrandIcon
  helpers are static `.astro` twins (no React copies needed — no island uses
  them).
- **Anchor normalization (documented deviation):** the reference's cards link
  to `single.html` (nonexistent) and header/footer links to `#`; the port
  targets the wrapper `id="top"` everywhere — 0 `href="#"`, 0 `href="/"`, 0
  dead targets (volt/tome precedent).

## Requirements

### Requirement: Header navigation

The system SHALL render a white header with the site name, a navigation menu
with section links, a search toggle, and a mobile off-canvas menu.

#### Scenario: Header content

- **GIVEN** the Tidbit page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the site name "Tidbit" on the left
- **AND** nav links Home, Politics, Tech, Entertainment, Travel, and Sports
  SHALL be visible on the right
- **AND** the Home link SHALL be marked as the active section in the accent
  color

#### Scenario: Search toggle

- **GIVEN** the header is rendered
- **WHEN** the user presses the search icon
- **THEN** a search form SHALL appear under the header with a text input and
  a submit button
- **AND** submitting the form SHALL NOT navigate

#### Scenario: Mobile menu

- **GIVEN** the header is rendered on a narrow viewport
- **WHEN** the user presses the hamburger toggle
- **THEN** an off-canvas menu SHALL open with the same section links over a
  dark backdrop
- **AND** pressing the toggle, the close button, a nav link, or the backdrop
  SHALL close it

### Requirement: Hero featured grid

The system SHALL render an asymmetric 3-column hero grid of featured-post
cards, each with a background image, a dark bottom gradient, a white headline,
and a date; the middle card SHALL include category tags.

#### Scenario: Hero cards

- **GIVEN** the hero section is displayed
- **WHEN** the page loads
- **THEN** three columns SHALL be shown: two cards stacked in the left column,
  one tall card in the middle column, and two cards stacked in the right
  column
- **AND** every card SHALL show a white headline and a date over the image
  with a dark bottom gradient
- **AND** the middle card SHALL show category tags (Travel, Food) as colored
  pills above the headline

### Requirement: Recent Posts grid

The system SHALL render a "Recent Posts" heading followed by a 3×3 grid of
post cards, each with a rounded image, a category pill, a headline, post
metadata, an excerpt, and a "Read More" link.

#### Scenario: Recent Posts content

- **GIVEN** the Recent Posts section is displayed
- **WHEN** the page loads
- **THEN** a heading "Recent Posts" SHALL be shown
- **AND** nine post cards SHALL appear in a 3-column grid
- **AND** each card SHALL show a rounded image, a category pill, a black
  headline, metadata ("By <author> — <date>"), an excerpt, and a "Read More"
  link

### Requirement: Pagination

The system SHALL render circular pagination with the current page highlighted
in the accent color.

#### Scenario: Pagination content

- **GIVEN** the page is rendered
- **WHEN** the pagination control is displayed
- **THEN** circular page links (1, 2, 3, 4, …, 15) SHALL be shown
- **AND** the current page SHALL be a solid accent-colored circle with white
  text

### Requirement: Retro layout section

The system SHALL render a light-background asymmetric "retro" section with
featured-post cards (image, category tag, headline, date).

#### Scenario: Retro cards

- **GIVEN** the retro layout section is displayed
- **WHEN** the page loads
- **THEN** a tall card with a Travel category tag SHALL appear on the right
- **AND** a Nature card SHALL appear on the left with a smaller text style
- **AND** two more cards (Sports, Lifestyle) SHALL appear in a two-column row
  below
- **AND** each card SHALL show a headline and a date

### Requirement: Newsletter subscribe

The system SHALL render a centered subscribe section with a heading, a
description, an email input, and a square subscribe button.

#### Scenario: Subscribe form

- **GIVEN** the subscribe section is displayed
- **WHEN** the user enters a valid email and presses the Subscribe button
- **THEN** a success message SHALL be shown and the input cleared

#### Scenario: Invalid email

- **GIVEN** the subscribe form is displayed
- **WHEN** the user submits without a valid email
- **THEN** a validation error SHALL be shown and no success message SHALL
  appear

### Requirement: Footer

The system SHALL render a dark footer with an About Us column, two link
columns, social icons, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show an "About Us" heading with descriptive text
- **AND** a two-column link list (About Us / Advertise / Careers / Subscribes
  and Travel / Lifestyle / Sports / Nature)
- **AND** a "Connect With Us" heading with social icons
- **AND** a copyright line "Copyright © <year> All rights reserved" with a
  credit to the template author

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Tidbit app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header in the banner landmark, the
  hero, Recent Posts, pagination, retro layout, and subscribe sections in the
  main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Tidbit — Blog Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/tidbit/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/tidbit/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing
  at it
- **AND** the source template's name SHALL appear zero times
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `apps/tidbit` exists with package name `@free-astro-templates/tidbit`
- [ ] `astro.config.mjs` sets `output: 'static'` with the react + tailwindcss
      integrations (no server adapter)
- [ ] Muli (300/400/700) via Google Fonts `<link>` in `index.astro`
- [ ] Accent `#2f89fc`, hover `#046df4`, ink `#000000`, body `#808080`,
      meta `#b3b3b3`, soft `#f8f9fa`, footer `#333333` and the primary scale
      defined in `@theme`
- [ ] Section order matches the reference 1:1 (header → hero grid → Recent
      Posts + pagination → retro layout → subscribe → footer)
- [ ] Exactly TWO React islands (`Navbar`, `Subscribe`, both `client:load`);
      all other bands are static `.astro` with zero JS
- [ ] Square buttons (radius 0), rounded post images (4px), category pills
      (2px 10px, .2em tracking, .6rem, white text on bg-* colors), 40px
      circular pagination with active accent circle
- [ ] Hero/retro cards: image + dark bottom gradient + white headline + date;
      off-canvas mobile menu with dark backdrop
- [ ] Every internal anchor resolves (0 `href="#"`, 0 `href="/"`, 0 dead
      targets — wrapper `id="top"` per the spec's anchor notes)
- [ ] Placeholder images are seeded picsum (no copied assets); icons from
      lucide-react geometry / inline SVG for brands
- [ ] `.astro` files excluded from coverage; verified by `astro check` +
      `src/build-output.test.ts` (docs/verification.md)
- [ ] TDD red executed before implementation
- [ ] Four gates pass: `npx astro check` · `npx eslint .` ·
      `npx vitest run` (100% coverage) · `npm run build`
- [ ] TEMPLATES.md: mark ALL THREE Miniblog copies (lines 275, 456, 1171)
      `[~]` → `[x]`
- [ ] `npm run readme:status` regenerates README Templates status table
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
