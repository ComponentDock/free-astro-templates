# Template: Quill (Blog / Magazine)

## Purpose

Quill is a single-page blog-and-magazine template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Blogger" entry in TEMPLATES.md (Blog category), built under a
different name with the monorepo stack: Astro (static output) + React
islands only where behaviour demands it + Tailwind CSS 4 + TypeScript.
The React pipeline's finished `apps/quill` port is the primary
reference — it already implemented this design faithfully (spec
`openspec/specs/template-quill/spec.md` in the React repo records the
analyzed source and tokens); this spec records the Astro-specific
translation decisions on top of it.

The design is a light editorial magazine layout: a sticky white
navbar, a full-bleed photographic hero with a story meta bar, a
three-card "latest news" carousel, a travel media-list band, a
four-column fashion grid with "Load More", a team band with a
brand-tinted hover overlay, and a dark three-column footer carrying a
zod-validated newsletter form. Quill recreates that structure
section-for-section with matching layout, colors, typography and copy
(no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Blogger" —
  source: https://colorlib.com/wp/template/blogger/; live preview
  https://preview.colorlib.com/theme/blogger/ (the React pipeline
  verified it over IPv4: `curl -4` — plain `curl` hangs on this host
  because colorlib.com answers IPv6 first).
- **Diagnostic page title:** `Travel, style & everyday curiosity |
Blogger` (the 2026 refreshed preview build; the skeleton is
  unchanged — the live DOM still exposes `section#home`,
  `section#news`, `section#travel`, `section#fashion`, `section#team`
  and one `footer`, i.e. the exact bands below).
- **Primary reference:** the React repo's `apps/quill` source
  (`App.tsx`, `data.ts`, `index.css`, `index.html`, `components/*`) —
  read 2026-12-27. Its spec records the stylesheet token analysis
  (declaration counts from `css/main.min.css`).
- **Structure (1:1 with the React port; section order from the
  React reference):**
  1. Navbar island (sticky white bar): brand mark + wordmark "Quill",
     uppercase links Home / News / Travel / Fashion / Team, a Pages
     dropdown (Single, Category, Search, Archive, Generic, Elements),
     a dark-mode toggle and a mobile menu toggle.
  2. Hero (`#home`): full-height river-cruise photograph under a
     brand-gradient + `#222`/40 % overlay; h1 "A Discount Toner
     Cartridge Is Better Than Ever." in white; a meta bar along the
     bottom — left `15 Likes` / `02 Comments`, right an avatar +
     "Mark wiens" + "12 Dec, 2017 11:21 am".
  3. Category band (`#news`): centred h2 "Latest News from all
     categories" + lorem subtext; three article cards (4:3 image,
     black date chip "Jan 2018", title, comment count) with a
     stacked up/down carousel control at the right that rotates the
     card set.
  4. Travel band (`#travel`, `#f9f9ff`): h2 "Hot topics from Travel
     Section"; 2 × 2 media list; each row = dark date block (big day
     number + month) beside a thumbnail, then title and comment meta.
  5. Fashion band (`#fashion`, white): h2 "Fashion News This Week";
     four-column card grid (3:2 image, black date chip, title,
     comments) plus a centred "Load More" outline button that appends
     the remaining four cards, then disappears.
  6. Team band (`#team`, `#f9f9ff`): h2 "About Quill Team" + blurb;
     four portrait cards; hovering a portrait fades in a brand-at-70 %
     overlay carrying the member name and role, and the name/role also
     sit below the image.
  7. Footer (`#222`): three widget columns — **Top Products** link
     list, **Newsletter** (headline, blurb, rounded email input,
     gradient "Subscribe" pill, zod-validated), **Instagram Feed**
     (2 × 2 image grid); then a copyright bar with a parity line, four
     social chips (`#111`, brand gradient on hover) and the Component
     Dock credit line.
- **Design tokens (from the reference stylesheet, as recorded by the
  React spec):** brand light blue **`#69b4fd`** (nav/link hover, team
  overlay `#69b4fdb3`), gradient **`#62bdfc` → `#8490ff`** at 45deg
  (primary CTA, hero overlay, footer social hover), ink **`#222222`**
  (headings, nav links, footer bg, date blocks, body), muted
  **`#777777`** (body copy, meta), soft **`#f9f9ff`** (alternate
  section bg), chip **`#111111`** (footer social chips), line
  **`#eeeeee`** (rules). Fonts: **Poppins** throughout (body 14px /
  300, headings 600, hero h1 48px / 700), loaded via a Google Fonts
  `<link>` — never copy the bundled font files.
- **Astro translation decisions (this repo, on top of the React
  port):**
  - Static-first: `Hero`, `TravelSection`, `TeamSection`, `Footer`,
    `BrandIcon` and `Icon` are `.astro` bands (zero JS; card hovers
    and the team overlay are CSS). FOUR React islands ship because
    each owns real behaviour: `Navbar` (Pages dropdown, mobile menu,
    persisted dark flip — `client:load`), `CategorySection` (the
    up/down card rotation — `client:load`), `FashionSection` (Load
    More reveal — `client:load`) and `Newsletter` (zod validation →
    `role="status"` swap, mounted inside `Footer.astro` —
    `client:load`). The React reference's `App.tsx` title effect
    becomes the static `<title>` in the page head.
  - `data.ts` (nav links, hero, post sets, team, footer lists,
    socials, dark storage key) is shared by the islands and the
    static bands; it stays a plain TS module so it is
    coverage-instrumented.
  - lucide glyphs: inside islands they are imported from
    `lucide-react` (Navbar: PenLine / ChevronDown / Moon / Sun / Menu
    / X; CategorySection: ChevronUp / ChevronDown / MessageCircle;
    FashionSection: MessageCircle); in the static bands the same
    geometry ships as inline SVG through `Icon.astro` (Hero: Heart +
    MessageCircle; TravelSection: MessageCircle) and the social brand
    marks live in `BrandIcon.astro`.
  - The dark flip uses the repo's light-first restore pattern: a
    read-only restore effect declared FIRST, the persist effect
    SECOND, so the SSR markup and the hydrated first render stay
    identical (light) and the stored `quill:dark` preference applies
    after hydration.
  - All images are seeded picsum placeholders
    (`picsum.photos/seed/quill-*`), Poppins via Google Fonts
    `<link>`; no assets copied.
  - Tokens go through `@theme` in `src/styles/global.css` (after the
    shared `tokens.css` import, so this app's font wins), plus the
    `brand-gradient` custom utility; `.astro` files are excluded from
    coverage and verified by `astro check` + the build-output test
    (see docs/verification.md).

Quill lives in `apps/quill` and uses the shared
`@free-astro-templates/ui` package — its `tokens.css` design-token
base is imported by `src/styles/global.css` (the app's `@theme`
overrides land after it). Conditional classes in the static bands use
Astro's `class:list`, so no class-merging helper is needed.

## Requirements

### Requirement: Navbar and section anchors

The system SHALL render a sticky white navbar with the five primary
anchors, a Pages dropdown, a dark-mode toggle and a mobile menu.

#### Scenario: Primary navigation

- **GIVEN** the Quill page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL link to `#home`, `#news`, `#travel`,
  `#fashion` and `#team`
- **AND** it SHALL show the uppercase labels Home, News, Travel,
  Fashion, Team

#### Scenario: Pages dropdown

- **GIVEN** the navbar is displayed
- **WHEN** the user activates the "Pages" button
- **THEN** it SHALL reveal Single, Category, Search, Archive, Generic
  and Elements
- **AND** `aria-expanded` SHALL be `true` while the list is open

#### Scenario: Mobile menu

- **GIVEN** the viewport is narrower than the desktop breakpoint
- **WHEN** the user activates the menu button
- **THEN** a stacked mobile menu SHALL show the primary links plus
  the Pages entries
- **AND** selecting a link SHALL close the menu

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL toggle on the document root
- **AND** the preference SHALL persist across reloads (localStorage
  key `quill:dark`)
- **AND** the export SHALL ship the light default (the stored
  preference applies only after hydration)

### Requirement: Hero banner

The system SHALL render a full-height photographic hero with a dark
overlay, the story headline and a bottom meta bar.

#### Scenario: Hero content

- **GIVEN** the hero section is displayed
- **WHEN** it renders
- **THEN** it SHALL show the headline "A Discount Toner Cartridge Is
  Better Than Ever."
- **AND** it SHALL show `15 Likes` and `02 Comments` on the left of
  the meta bar
- **AND** it SHALL show the author "Mark wiens", the timestamp "12
  Dec, 2017 11:21 am" and the author avatar on the right

#### Scenario: Overlay legibility

- **GIVEN** the hero background image is loaded
- **WHEN** the headline is painted
- **THEN** a `#222` overlay at 40 % opacity SHALL sit between the
  image and the copy
- **AND** the headline SHALL be white at the 48 px display size (36 px
  on small screens)

### Requirement: Category carousel

The system SHALL render three latest-story cards with a stacked
up/down carousel control that rotates the card set without a page
reload.

#### Scenario: Card anatomy

- **GIVEN** the category band is displayed
- **WHEN** the cards render
- **THEN** each card SHALL show its image, a black date chip, its
  title and a comment count
- **AND** the band SHALL show the heading "Latest News from all
  categories" with a subtext

#### Scenario: Rotating the cards

- **GIVEN** three category cards are visible
- **WHEN** the user activates the "Next category" control
- **THEN** the visible cards SHALL rotate by one position
- **AND** activating "Previous category" SHALL rotate them back
- **AND** the card count SHALL stay at three

### Requirement: Travel band

The system SHALL render the travel section as a two-column media list
on the soft `#f9f9ff` background.

#### Scenario: Travel rows

- **GIVEN** the travel band is displayed
- **WHEN** the posts render
- **THEN** it SHALL show the heading "Hot topics from Travel Section"
- **AND** each row SHALL show a dark date block with the day number
  and month, a thumbnail image, a title and a comment count
- **AND** the band background SHALL be `#f9f9ff`

### Requirement: Fashion grid and Load More

The system SHALL render a four-column fashion grid that reveals four
further cards through a "Load More" control.

#### Scenario: Initial grid

- **GIVEN** the fashion band is displayed
- **WHEN** it first renders
- **THEN** it SHALL show the heading "Fashion News This Week"
- **AND** it SHALL show four cards with image, date chip, title and
  comment count
- **AND** a "Load More" button SHALL be visible

#### Scenario: Loading more cards

- **GIVEN** the four initial fashion cards are visible
- **WHEN** the user activates "Load More"
- **THEN** four additional cards SHALL be appended
- **AND** the "Load More" button SHALL be removed once every card is
  shown

### Requirement: Team band

The system SHALL render four team portraits on `#f9f9ff` with a
brand-coloured hover overlay.

#### Scenario: Team cards

- **GIVEN** the team band is displayed
- **WHEN** the cards render
- **THEN** it SHALL show the heading "About Quill Team" with a
  supporting blurb
- **AND** it SHALL show four members with a name and role below each
  portrait

#### Scenario: Hover overlay

- **GIVEN** a team portrait is displayed
- **WHEN** the pointer hovers the portrait
- **THEN** a `#69b4fd`-at-70 % overlay SHALL fade in over the image
- **AND** it SHALL reveal the member's name and role

### Requirement: Newsletter form

The system SHALL render a footer newsletter form that validates the
address before confirming the subscription.

#### Scenario: Invalid address

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an empty or malformed email address
- **THEN** the form SHALL show an inline validation message
- **AND** it SHALL mark the input `aria-invalid` and wire it to the
  error text
- **AND** no confirmation SHALL be shown

#### Scenario: Valid address

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits a valid email address
- **THEN** the form SHALL be replaced by a confirmation status message

### Requirement: Footer attribution and chrome

The system SHALL render the dark footer with its widget columns,
social chips, parity line and the Component Dock attribution link.

#### Scenario: Footer content

- **GIVEN** the page is scrolled to the footer
- **WHEN** the footer is displayed
- **THEN** it SHALL show the Top Products links, the newsletter column
  and the 2 × 2 Instagram grid
- **AND** it SHALL show the copyright line, the stack parity line and
  four social chips
- **AND** it SHALL link to https://www.componentdock.com/

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Quill app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Quill — Blog Template"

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

The application SHALL NOT carry the source design's provenance: no file
under `apps/quill/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/quill/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Spec validated — `npx openspec validate --specs` passes (0 failed)
- [x] App renders all bands 1:1 in the order above (navbar → hero →
      category → travel → fashion → team → footer), composed as
      banner / main / contentinfo with
      `<title>Quill — Blog Template</title>`
- [x] Design tokens match the reference: brand `#69b4fd`, gradient
      `#62bdfc` → `#8490ff` at 45deg, ink `#222222`, muted `#777777`,
      soft `#f9f9ff`, chip `#111111`; Poppins throughout; sticky white
      navbar; black date chips; brand-at-70 % team overlay
- [x] Poppins loaded via Google Fonts `<link>`; no font or image
      assets copied from the original
- [x] All images are seeded picsum placeholders
      (`picsum.photos/seed/quill-*`)
- [x] Static-first: exactly FOUR React islands (`Navbar`,
      `CategorySection`, `FashionSection`, `Newsletter`, all
      `client:load`); Hero, TravelSection, TeamSection, Footer,
      BrandIcon and Icon are `.astro`
- [x] `npx astro check` clean for this app (0 errors / 0 warnings /
      0 hints)
- [x] `npx eslint .` exit 0
- [x] `npx vitest run` all green with 100% statements/branches/
      functions/lines (`.astro` files excluded from coverage — verified
      by `astro check` + the build-output test instead)
- [x] `npm run build` succeeds and emits `apps/quill/dist/index.html`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and
      the commit
- [x] Navbar — brand mark + "Quill", five section anchors, Pages
      dropdown (`aria-expanded`), mobile menu closing on link click,
      persisted dark toggle (island tests)
- [x] Hero — headline, likes/comments meta, author + timestamp +
      avatar over the gradient + `#222`/40 % overlay
- [x] Category carousel — three cards with date chips, rotation via
      the up/down controls keeping the count at three (island tests)
- [x] Travel band — `#f9f9ff`, two-column media rows with dark day +
      month date blocks
- [x] Fashion grid — four cards + Load More appending four more, then
      removing itself (island tests)
- [x] Team band — four portraits, `bg-brand/70` hover overlay with
      name + role, caption below
- [x] Newsletter — invalid input shows the inline error with
      `aria-invalid`, a valid one swaps in the `role="status"`
      confirmation (island tests)
- [x] PR/commit text records: source template (ColorLib "Blogger"),
      preview URL, design tokens used, what differs (name, placeholder
      images, static/island split)
