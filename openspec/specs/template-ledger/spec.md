# Template: Ledger (Blog / Magazine)

## Purpose

Ledger is a single-page editorial blog landing page in the classic
magazine shape, ported into the free-astro-templates monorepo: a white
wordmark navbar with a focus-expanding search field and a Pages
dropdown, a two-panel photographic hero whose white overlay cards carry
a red uppercase eyebrow and a serif headline, a three-story feature
row, a three-card category grid with white category chips on the image
edge, a five-row post list with a four-widget sidebar ("LOADING MORE"
beneath it), and a near-black three-column footer with a newsletter
form.

It is an Astro recreation of the ColorLib **"Daren"** entry in
TEMPLATES.md, built under a different name with the monorepo stack:
Astro (static output) + React islands only where behaviour demands it +
Tailwind CSS 4 + TypeScript. The React pipeline's finished
`apps/ledger` port is the primary reference — it already implemented
this design faithfully (its spec `openspec/specs/template-ledger/spec.md`
records the analyzed source, stylesheet tokens and live-preview DOM
findings); this spec records the Astro-specific translation decisions
on top of it.

## Design reference (replication findings)

- **Original:** ColorLib "Daren" — blog/magazine template
  (source: https://colorlib.com/wp/template/daren/); screenshot
  `daren-free-template.jpg` recorded in TEMPLATES.md (1200 × 946).
- **Primary reference:** the React repo's `apps/ledger` source
  (`App.tsx`, `data.ts`, `index.css`, `components/*`) — read
  2026-12-28. Its spec records the stylesheet token analysis
  (brand `#ef1313` with 46 declarations, the 5 px `#ffe4e4` divider
  band, the `#111516` footer canvas) and the live-preview DOM order.
- **Structure (1:1 with the React port; section order from the React
  reference):**
  1. Header (`relative bg-white`): wordmark "Ledger." LEFT
     (`font-display text-2xl font-bold`, target `#home`), the centered
     `Main` nav (hidden below `lg`, absolutely centered: Home (active,
     brand), Archive, Category, Contact, Pages ▾ — the Pages dropdown
     holds "Single blog" and "elements" on `group-hover`
     `bg-dropdown`), then RIGHT: the focus-expanding search input
     (`type="search"`, placeholder "Search here", `w-0` → `w-44` on
     focus, `border-2 border-brand-tint` on `#fafafa`, magnifier glyph
     pinned over its right edge) with the three social icon links
     (Facebook, Twitter, Instagram — 18 px `#2a2a2a`, `hidden lg:flex`)
     and the burger toggle (`lg:hidden`). **Behaviour:** search
     expand/collapse, burger panel, Pages dropdown `aria-expanded` and
     the sticky-past-50 px header → the ONE React island
     (`client:load`).
  2. Hero band (`aria-label="Featured story"`): two cover-cropped
     photograph panels side by side with no gutter — panel 1
     (`lg:w-[36%]`, 400 px tall / 810 px at `lg`) with a centred white
     card pinned to its bottom edge (`max-w-[490px]`, `p-[45px]`,
     centered text), panel 2 (`lg:w-[63.5%]`) with its card anchored
     `bottom-[-96px] left-[23%]` at `lg` (`p-[45px_144px_50px_50px]`)
     so the headline is clipped by the section edge as in the
     reference screenshot. Each card: 11 px uppercase brand eyebrow,
     serif headline (`text-2xl`/`lg:text-[30px]`), 13 px meta byline
     "By Michal / March 30, 2019". **Static `.astro`.**
  3. Feature row (`aria-label="Featured posts"`): three
     photograph-beside-text blocks in a `md:grid-cols-3` grid —
     eyebrow 11 px uppercase brand, serif `text-[18px]` title, byline,
     then the comment/like/share icon row over a `#ecf0f2` hairline;
     the MIDDLE block reverses to text-above-image at `md`
     (`md:flex md:flex-col-reverse`). **Static `.astro`.**
  4. Divider — `h-[5px] w-[1110px] max-w-[90%] bg-brand-tint`,
     centred (`.border_top`). **Static `.astro`** (used twice).
  5. Category grid (`aria-label="Categories"`): three cards in a
     `md:grid-cols-3` grid — image with a white category chip pinned
     `bottom-[-5px] left-0` (`rounded-tr-[10px]`, `px-[30px]
py-[15px]`, 11 px uppercase brand), then byline, serif `text-2xl`
     title and the icon row. **Static `.astro`.**
  6. Post list + sidebar (`aria-label="All posts"`, `py-[100px]`,
     `max-w-[1200px]` grid `lg:grid-cols-[1fr_340px]`):
     `col-1` = **five** `.post_3` rows (square photo column
     `lg:w-[300px]` with its pill pinned `bottom-0 right-0
rounded-tl-[10px]`, text column with byline, serif `text-xl`
     title, icon row) and the centred **LOADING MORE** control
     (`bg-brand px-[22px] py-[14.5px]`, hover `bg-ink`, trailing
     arrow); `col-2` = the sidebar. **Behaviour:** LOADING MORE
     appends a second batch of five rows → the SECOND React island
     (`client:load`); the export ships the first five rows.
  7. Sidebar (`aria-label="Sidebar"`): four widgets in order —
     **Search Objects** (input, placeholder "Search Keyword", 13 px
     `#999999` on `border-line` + a 50 × 52 px square brand button with
     a magnifier glyph; the form is a no-op
     `onsubmit="return false"` so nothing navigates), **Popular Feeds**
     (three 110 px thumbnail rows, byline above serif title, `gap-6`),
     **Categories** (six serif 18 px `#888888` links with counts),
     **Popular Tags** (five white chips: Nature, business, tech, News,
     html). Every widget title sits over the red underline pair
     (`15 × 4 px` + `40 × 1 px` at `left-[25px]`). **Static
     `.astro`.**
  8. Footer (`bg-footer-bg #111516`, `pt-[100px] pb-[30px]`): three
     columns — **About Me** (paragraph), **Contact us** (two rows with
     brand home/headphone glyphs: "Los angeles, United States" /
     "659, Rocky beach bullevard, santa monica, Rocky beach, USA." and
     "+44 6532 986 652" / "Mon to Fri 9am to 6 pm."), **Newsletter**
     (intro paragraph + email field `h-12 border-footer-border` +
     49 × 48 px square brand arrow button). Then the centred
     copyright bar (`mt-[83px] border-t border-footer-top pt-[30px]`):
     "© <year> All rights reserved | This template is made with ♥ by
     Component Dock" (the heart glyph, the link to
     https://www.componentdock.com/ in brand red). **Newsletter form →
     the THIRD React island (`client:load`)** because it validates;
     the rest of the footer is static `.astro`.
- **Design tokens (from the React port's measured stylesheet
  analysis):** brand `#ef1313` (eyebrows, chips, buttons, underline
  pair, hovers) + brand-tint `#ffe4e4` (divider band, search border),
  ink `#2a2a2a` (nav links, titles, button hover fill), heading
  `#2f373d` (global headings/body), meta `#8a8a8a` (bylines), muted
  `#888888` (post icons, tag/category links), author `#0a0a0a`,
  soft `#f9f9ff`, line `#e9ecee` (list-card border), hairline
  `#ecf0f2`, footer-bg `#111516`, footer-top `#41404f`, footer-text
  `#8f8f8f`, input-text `#999999`, dropdown `#fafafa`, footer-border
  `#3b3f40`; Open Sans (body/meta/buttons/inputs) + Source Serif Pro
  (headings/nav/serif titles) via ONE Google Fonts `<link>`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/ledger-*`: banners 900×810 / 1600×810, cards
  700×470, list rows 470×350, feed thumbs 110×110); brand glyphs →
  inline SVG `BrandIcon.tsx` for the island header (Facebook, Twitter,
  Instagram); lucide glyphs in the islands (ChevronDown, Menu, Search,
  X, ArrowRight, MessageCircle, Heart, Share2, Home, Headphones) via
  `lucide-react`; logo → text wordmark "Ledger."; no assets copied.
- **Anchor policy:** the reference's dead `href="#"` anchors render as
  `href="#home"` (the repo convention) and the header carries
  `id="home"` so the target genuinely exists; zero `href="#"` ship.

## Requirements

### Requirement: Header and navigation

The system SHALL render the white wordmark navbar with the five
primary entries, a Pages dropdown, a focus-expanding search field and
the social icon row.

#### Scenario: Navigation entries

- **GIVEN** the page is loaded at a desktop width
- **WHEN** the header is displayed
- **THEN** it SHALL show the wordmark "Ledger." and the links Home,
  Archive, Category, Contact and Pages
- **AND** every entry SHALL resolve to a real in-page target (`#home`,
  which exists on the header) — no dead `href="#"` anchor ships

#### Scenario: Pages dropdown

- **GIVEN** the header is displayed
- **WHEN** the user activates "Pages"
- **THEN** it SHALL reveal "Single blog" and "elements"
- **AND** its trigger SHALL carry `aria-expanded="true"` while open
  and `aria-expanded="false"` once dismissed

#### Scenario: Search field

- **GIVEN** the header is displayed
- **WHEN** the user focuses the search input
- **THEN** it SHALL grow from zero width to `w-44` and take focus
- **AND** its border SHALL be `2px solid #ffe4e4` on a `#fafafa` fill
- **AND** blurring it SHALL collapse it back to zero width

#### Scenario: Sticky header

- **GIVEN** the page is at the top
- **WHEN** the user scrolls past 50 px
- **THEN** the header SHALL become fixed at the viewport top
- **AND** it SHALL return to its static position at or below that
  threshold

#### Scenario: Social icons

- **GIVEN** the header is displayed at a desktop width
- **WHEN** it renders
- **THEN** it SHALL show three social icon links (Facebook, Twitter,
  Instagram) at 18 px in `#2a2a2a`
- **AND** they SHALL be hidden below the `lg` breakpoint

#### Scenario: Mobile menu

- **GIVEN** the viewport is narrower than the `lg` breakpoint
- **WHEN** the user activates the menu toggle
- **THEN** a stacked panel SHALL show the primary links plus the Pages
  entries
- **AND** toggling again SHALL hide it (`aria-expanded` flips both
  ways)

### Requirement: Hero band

The system SHALL render two side-by-side photographic panels, each
carrying a white overlay card with the red eyebrow, the serif headline
and the byline.

#### Scenario: Two panels

- **GIVEN** the hero band is displayed
- **WHEN** it renders
- **THEN** it SHALL show two cover-cropped photographs side by side
  with no gutter (36 % / 63.5 % split at `lg`)
- **AND** the second panel's card SHALL be anchored to its bottom-right
  at `lg` (`bottom-[-96px] left-[23%]`) so the headline is clipped by
  the section edge

#### Scenario: Overlay card anatomy

- **GIVEN** a hero panel is displayed
- **WHEN** its card renders
- **THEN** it SHALL show a white `#fff` card with `45px` padding
- **AND** the eyebrow SHALL be "Creative & Design" in 11 px uppercase
  `#ef1313`
- **AND** the headline SHALL be the panel's serif title in `#2a2a2a`
- **AND** the byline SHALL read "By Michal / March 30 , 2019" in 13 px
  `#8a8a8a`

### Requirement: Feature row

The system SHALL render three photograph-and-text feature blocks with
eyebrow, title, byline and the comment/like/share row.

#### Scenario: Three feature blocks

- **GIVEN** the feature row is displayed
- **WHEN** it renders at a desktop width
- **THEN** it SHALL show three blocks, each a photograph beside a text
  column
- **AND** each eyebrow SHALL be 11 px uppercase `#ef1313` and each
  title serif `#2a2a2a` at 18 px

#### Scenario: Icon row

- **GIVEN** a feature block is displayed
- **WHEN** its meta area renders
- **THEN** it SHALL show "2 Comment", "0 Like" and "Share" in 13 px
  `#8a8a8a`
- **AND** a `1px solid #ecf0f2` rule SHALL separate them from the
  byline above

#### Scenario: Middle block reversal

- **GIVEN** the row renders at any width
- **WHEN** the middle block is inspected
- **THEN** at `md` and above it SHALL stack photograph-first like its
  neighbours
- **AND** below `md` its text column SHALL stack above its photograph
  (flex column-reverse)

### Requirement: Band divider

The system SHALL separate the feature row and the category grid with
the brand-tint rule.

#### Scenario: Divider rule

- **GIVEN** the page is scrolled between the two bands
- **WHEN** the divider renders
- **THEN** it SHALL be a `5px` tall `#ffe4e4` bar
- **AND** its width SHALL be `1110px` capped at `90%`, centred

### Requirement: Category grid

The system SHALL render three category cards whose white chip sits on
the bottom edge of the image.

#### Scenario: Card anatomy

- **GIVEN** the category grid is displayed
- **WHEN** the cards render
- **THEN** each card SHALL show its photograph with a white chip
  reading its category in 11 px uppercase `#ef1313`
- **AND** the chip SHALL carry `border-top-right-radius: 10px` and
  `padding: 15px 30px`, pinned `bottom-[-5px] left-0`
- **AND** the title below SHALL be serif `#2a2a2a` at 24 px with the
  comment/like/share row

#### Scenario: Responsive grid

- **GIVEN** the viewport is at least `md` wide
- **WHEN** the grid renders
- **THEN** the three cards SHALL sit in one row
- **AND** below `md` they SHALL stack in a single column

### Requirement: Post list and Load More

The system SHALL render a five-row post list with a "LOADING MORE"
control beneath it.

#### Scenario: List rows

- **GIVEN** the post-list band is displayed
- **WHEN** it renders
- **THEN** it SHALL show five rows, each with a square photograph, a
  category chip, a byline, a serif title and the comment/like/share
  row
- **AND** each row SHALL be boxed by a `1px solid #e9ecee` border

#### Scenario: Load more

- **GIVEN** five rows are visible
- **WHEN** the user activates "LOADING MORE"
- **THEN** five further rows SHALL be appended with the same anatomy
- **AND** the list SHALL keep its single column and the control SHALL
  be removed once the second batch is shown

### Requirement: Sidebar widgets

The system SHALL render four sidebar widgets in the documented order,
each titled with the brand underline pair.

#### Scenario: Widget order

- **GIVEN** the sidebar is displayed
- **WHEN** it renders
- **THEN** it SHALL show Search Objects, Popular Feeds, Categories and
  Popular Tags in that order
- **AND** each title SHALL carry the `15 × 4px` and `40 × 1px`
  `#ef1313` rules beneath it

#### Scenario: Search widget

- **GIVEN** the search widget is displayed
- **WHEN** it renders
- **THEN** the input SHALL use the placeholder "Search Keyword" in 13
  px `#999999` on a `#e9ecee` border
- **AND** the submit control SHALL be a 50 px wide square brand-filled
  button with no radius
- **AND** submitting SHALL be handled in-page, never by a navigation

#### Scenario: Popular feeds, categories, tags

- **GIVEN** the sidebar is displayed
- **WHEN** those three widgets render
- **THEN** Popular Feeds SHALL list three 110 px thumbnail rows with
  byline and title
- **AND** Categories SHALL list its six category links with counts
- **AND** Popular Tags SHALL show Nature, business, tech, News and
  html as serif `#888888` chips on white

### Requirement: Footer and newsletter

The system SHALL render the near-black three-column footer with the
newsletter form and the Component Dock attribution.

#### Scenario: Column content

- **GIVEN** the page is scrolled to the footer
- **WHEN** the footer renders on `#111516`
- **THEN** it SHALL show About Me, Contact us (address and phone
  blocks) and Newsletter
- **AND** the copyright bar SHALL be separated by `1px solid #41404f`
- **AND** the footer SHALL link to https://www.componentdock.com/
  branded "Component Dock"

#### Scenario: Newsletter validation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an empty or malformed address
- **THEN** it SHALL show an inline error and mark the input
  `aria-invalid="true"`
- **AND** no confirmation SHALL be shown
- **AND** when a valid address is submitted the form SHALL be replaced
  by a status message

### Requirement: Page composition

The page SHALL ship as static `.astro` bands plus exactly three
React islands, all `client:load`.

#### Scenario: Island split

- **GIVEN** the built page
- **WHEN** it is inspected
- **THEN** the three islands SHALL be Header, PostList and
  NewsletterForm (all `client:load`)
- **AND** the hero, feature row, dividers, category grid, sidebar and
  the rest of the footer SHALL be static `.astro` markup with no
  client JS

#### Scenario: Static forms

- **GIVEN** the sidebar search form
- **WHEN** it is submitted
- **THEN** it SHALL NOT navigate (inline `onsubmit="return false"`)

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/ledger/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/ledger/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-ledger`.
- [x] App renders all eight bands 1:1 in the order above (header →
      hero → feature row → divider → category grid → divider → post
      list + sidebar → footer).
- [x] Header shows the wordmark, five entries, the Pages dropdown
      (aria-expanded), the focus-expanding search field and three
      social icons; no anchor is a dead `href="#"`; the header carries
      `id="home"`.
- [x] Header sticks fixed past 50 px of scroll and returns to static
      at/below it.
- [x] Hero renders two gutters-free panels with white `45px`-padded
      cards; the second card is clipped at the bottom-right at `lg`.
- [x] Eyebrows are 11 px uppercase `#ef1313`; card titles are
      "Source Serif Pro" in `#2a2a2a`; bylines are 13 px `#8a8a8a`.
- [x] Dividers are 5 px `#ffe4e4`, `w-[1110px] max-w-[90%]`, centred.
- [x] Category chips are white with `#ef1313` 11 px uppercase text,
      `padding: 15px 30px`, `border-top-right-radius: 10px`.
- [x] Post list shows five boxed rows; "LOADING MORE" appends five
      more and then disappears.
- [x] Sidebar shows the four widgets in order with the red underline
      pair; the search button is a 50 px square with no radius and the
      form never navigates.
- [x] Footer is `#111516` with the `#41404f` copyright rule and the
      Component Dock link; the newsletter rejects invalid input
      (inline error, `aria-invalid`) and confirms a valid one.
- [x] Tokens live in `@theme` (`#ef1313`, `#ffe4e4`, `#2a2a2a`,
      `#2f373d`, `#8a8a8a`, `#888888`, `#8f8f8f`, `#999999`,
      `#111516`, `#fafafa`, `#e9ecee`, `#ecf0f2`, `#3b3f40`,
      `#41404f`, plus `#0a0a0a` declared; Open Sans + Source Serif
      Pro) and the painted ones compile into the shipped CSS —
      asserted token-by-token by the build-output test.
- [x] Exactly THREE React islands (Header, PostList, NewsletterForm,
      all `client:load`); every other band is static `.astro`.
- [x] All images are seeded picsum placeholders
      (`picsum.photos/seed/ledger-*`); logo recreated as text wordmark
      "Ledger.".
- [x] No app file mentions ColorLib, the source domain or the source
      name; no copied assets.
- [x] `npx astro check` clean for this app.
- [x] `npx vitest run` all green with 100% statements/branches/
      functions/lines (`.astro` files excluded from coverage — verified
      by `astro check` + the build-output test instead).
- [x] `npm run build` succeeds (dist/ produced).
