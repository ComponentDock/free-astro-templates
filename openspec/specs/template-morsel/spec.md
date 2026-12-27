# Template: Morsel (Food Blog / Magazine)

## Purpose

Morsel is a single-page food-blog magazine template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Bona" entry in TEMPLATES.md (Blog category), built under a
different name with the monorepo stack: Astro (static output) + React
islands only where behaviour demands it + Tailwind CSS 4 + TypeScript.
The React pipeline's finished `apps/morsel` port is the primary
reference — it already implemented this design faithfully (spec
`openspec/specs/template-morsel/spec.md` in the React repo records the
analyzed source and tokens); this spec records the Astro-specific
translation decisions on top of it.

The design is a light food-blog layout: a sticky white navbar with a
rounded search field, a 300 px photographic banner strip, a masonry
post grid with four card variants (normal avatar cards, big + medium
detailed cards, small cards) each carrying a likes/comments/views meta
bar, a periwinkle "Load More" button, and a white three-column footer
with social circles, a category list and a zod-validated subscribe
form. Morsel recreates that structure section-for-section with
matching layout, colors, typography and copy (no ColorLib assets
copied).

## Design reference (replication findings)

- **Original:** ColorLib "Bona" —
  source: https://colorlib.com/wp/template/bona/;
  screenshot `bona-food-blog-website-template.jpg` recorded in
  TEMPLATES.md.
- **Primary reference:** the React repo's `apps/morsel` source
  (`App.tsx`, `data.ts`, `index.css`, `index.html`, `components/*`)
  — read 2026-12-27. Its spec records the stylesheet token analysis.
- **Structure (1:1 with the React port; section order from the React
  reference):**
  1. Navbar (sticky white bar, `shadow-[0_2px_10px_rgba(0,0,0,0.3)]`):
     wordmark "Morsel" linking `#home`, a `Primary` nav with uppercase
     links Home / Categories / Features (`#home` / `#categories` /
     `#features` — the latter two have no section targets; the
     reference's own quirk, kept), then a rounded search input
     (`placeholder="Type of search"`) with a sr-only "Search" label
     and a Search icon button. **No behaviour** — plain markup, static
     `.astro`.
  2. Banner (`role="img"`, `aria-label="Decorative banner"`): a
     300 px full-width `background-image` strip from the seeded
     `morsel-banner` picsum URL; no text, no headings.
  3. Blog band (`#blog`, `#edf3f3`, `py-16`): five stacked grid rows —
     three NormalCards (photo + overlapping round avatar + centered
     title + stats bar); one BigCard (2-col: photo | category/title/
     excerpt/author row/stats) + one MediumCard (photo on top, same
     detail block); two NormalCards + one SmallCard (short photo +
     title + stats); one BigCard + one SmallCard; then the periwinkle
     "Load More" link (`href="#blog"`, `bg-peri`). Ten `<article>`s
     total.
  4. Footer (white): three columns — brand column (wordmark `#home`,
     "Morsel @ 2026. All rights reserved.", "Designed by" + the
     Component Dock link `target="_blank"`, and five circular social
     buttons `aria-label="Footer social links"`); a `Footer
categories` nav with h2 "Categories" and six uppercase links
     (`#blog`); a Subscribe column with h2, the zod-validated email
     form (the only interactive part).
- **Design tokens (as recorded by the React spec):** brand **`#498bf9`**
  (links/hover, footer social circles, subscribe button), peri
  **`#c3d8f5`** (Load More background), blog-bg **`#edf3f3`** (body +
  blog band + stats bars), input-bg **`#f5f7f6`** (search + subscribe
  inputs), ink **`#444444`** (all text). Fonts: **Roboto** (body,
  weight 300) + **Maven Pro** (display: wordmark, headings) loaded via
  a Google Fonts `<link>` — never copy the bundled font files. The
  design has **no dark mode** (the React port ships none), so no
  `dark:` variant is declared.
- **Astro translation decisions (this repo, on top of the React
  port):**
  - Static-first: `Navbar`, `Slider`, `Blog` (all four card variants
    and the stats bars), `Footer`, `BrandIcon` and `Icon` are `.astro`
    bands (zero JS — card hovers, the search focus ring and the Load
    More lift are CSS). Exactly ONE React island ships because it owns
    real behaviour: `Newsletter` (zod validation → `role="alert"` /
    `role="status"` messages, mounted inside `Footer.astro` —
    `client:load`).
  - The React `App.tsx` `document.title` effect becomes the static
    `<title>Morsel</title>` in the page head.
  - `data.ts` (nav links, post sets, footer lists, socials, banner) is
    imported by the static bands AND by the Newsletter island
    (`subscribePlaceholder`), so it stays a plain TS module and is
    coverage-instrumented.
  - lucide glyphs: inside the island `Mail` comes from `lucide-react`;
    in the static bands the stats-bar geometry (Heart, MessageCircle,
    Eye) ships as inline SVG through `Icon.astro`, and the five
    social brand marks live in `BrandIcon.astro`.
  - The subscribe schema keeps the reference's two-tier messages with
    a zod v4 pipe (`z.string().min(1, …).pipe(z.email({ message: … }))`,
    verified against the real zod 4.6.7: empty → "Please enter your
    email", malformed → "Please enter a valid email", valid → OK) —
    `z.string().email()` is deprecated in zod v4 and would surface an
    `astro check` hint.
  - On success the reference keeps the form mounted (cleared input)
    below the `role="status"` message — the island reproduces that
    exactly (it does NOT unmount the form like some other templates).
  - All images are seeded picsum placeholders
    (`picsum.photos/seed/morsel-*`), Roboto + Maven Pro via Google
    Fonts `<link>`; no assets copied.
  - Tokens go through `@theme` in `src/styles/global.css` (after the
    shared `tokens.css` import, so this app's font wins); `.astro`
    files are excluded from coverage and verified by `astro check` +
    the build-output test (see docs/verification.md).

Morsel lives in `apps/morsel` and uses the shared
`@free-astro-templates/ui` package — its `tokens.css` design-token
base is imported by `src/styles/global.css` (the app's `@theme`
overrides land after it).

## Requirements

### Requirement: Navbar

The system SHALL render a sticky white navbar with the wordmark, three
primary anchors and a search field.

#### Scenario: Brand and primary navigation

- **GIVEN** the Morsel page is rendered
- **WHEN** the navbar displays
- **THEN** the wordmark SHALL read "Morsel" and link to `#home`
- **AND** the `Primary` navigation SHALL list Home, Categories and
  Features as uppercase links to `#home`, `#categories` and
  `#features`

#### Scenario: Search field

- **GIVEN** the navbar is displayed
- **WHEN** the search group renders
- **THEN** the input SHALL carry the placeholder "Type of search"
  behind an sr-only "Search" label
- **AND** a button labelled "Search" SHALL sit beside it
- **AND** the search SHALL ship as static markup (the reference wires
  no behaviour to it)

### Requirement: Banner strip

The system SHALL render the 300 px decorative banner as a background
image with an accessible role and no text content.

#### Scenario: Banner rendering

- **GIVEN** the page loads
- **WHEN** the banner renders
- **THEN** it SHALL be a 300 px tall full-width element with
  `role="img"` and `aria-label="Decorative banner"`
- **AND** its background SHALL be the seeded `morsel-banner` picsum
  image
- **AND** it SHALL contain no headings, paragraphs or links

### Requirement: Blog grid

The system SHALL render the post grid with all four card variants,
each normal/small card carrying the likes/comments/views meta bar.

#### Scenario: Card anatomy

- **GIVEN** the blog band is displayed
- **WHEN** the cards render
- **THEN** there SHALL be ten `<article>` cards in five grid rows
- **AND** each normal card SHALL show a photo, an overlapping round
  avatar, a centered title and a three-column stats bar
- **AND** each small card SHALL show a short photo, a title and the
  stats bar

#### Scenario: Detailed cards

- **GIVEN** the blog band is displayed
- **WHEN** a big or medium card renders
- **THEN** it SHALL show the category tag, the title (linked to
  `#blog`), the excerpt, an avatar row with author and date, and the
  stats bar
- **AND** the big card SHALL place its photo beside the text at the
  `sm` breakpoint and span two columns at `lg`

#### Scenario: Load More

- **GIVEN** the blog band is displayed
- **WHEN** the grid ends
- **THEN** a "Load More" link to `#blog` SHALL render with the
  periwinkle `bg-peri` background (static — the reference wires no
  behaviour to it)

### Requirement: Footer columns

The system SHALL render the white footer with a brand column, a
categories column and a subscribe column.

#### Scenario: Brand column

- **GIVEN** the footer is displayed
- **WHEN** the first column renders
- **THEN** it SHALL show the wordmark, "Morsel @ 2026. All rights
  reserved." and the "Designed by" credit
- **AND** the credit SHALL link to https://www.componentdock.com/
  labelled "Component Dock" with `target="_blank"`
- **AND** five circular social buttons SHALL render with the labels
  Facebook, Twitter, Instagram, Vimeo and Pinterest

#### Scenario: Categories column

- **GIVEN** the footer is displayed
- **WHEN** the categories column renders
- **THEN** the `Footer categories` navigation SHALL show the heading
  "Categories" and six uppercase links (Beauty, Health, Music, Sport,
  Design, Travel) to `#blog`

### Requirement: Subscribe form

The system SHALL render a footer subscribe form that validates the
address with the reference's two-tier messages and confirms a valid
subscription while keeping the form mounted.

#### Scenario: Empty submission

- **GIVEN** the subscribe form is displayed
- **WHEN** the user submits it with an empty address
- **THEN** an inline `role="alert"` message SHALL read "Please enter
  your email"
- **AND** no confirmation SHALL be shown

#### Scenario: Malformed submission

- **GIVEN** the subscribe form is displayed
- **WHEN** the user submits a non-email value
- **THEN** the `role="alert"` message SHALL read "Please enter a
  valid email"
- **AND** editing the field SHALL clear the error

#### Scenario: Valid submission

- **GIVEN** the subscribe form is displayed
- **WHEN** the user submits a valid email address
- **THEN** a `role="status"` message SHALL read "Thanks! You are
  subscribed to the Morsel newsletter."
- **AND** the input SHALL be cleared while the form stays mounted
- **AND** the error SHALL be gone

#### Scenario: Collapsed state in the export

- **GIVEN** the static export is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the untouched form SHALL ship (label, placeholder "Enter
  your email", Subscribe button, `noValidate`)
- **AND** `role="status"`, `role="alert"` and the confirmation/error
  texts SHALL count 0 (island state, asserted in the island tests)

### Requirement: Page composition

The system SHALL compose all sections in a single page with the
document title and the banner/main/contentinfo landmarks.

#### Scenario: Full page render

- **GIVEN** the Morsel app is rendered
- **WHEN** the page loads
- **THEN** the document title SHALL be "Morsel"
- **AND** the navbar SHALL sit in the banner landmark, the banner and
  blog band in main, and the footer in contentinfo
- **AND** the meta description SHALL name the Astro stack

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer (AGENTS.md rule
5). The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/morsel/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the PR; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/morsel/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Spec validated — `npx openspec validate --specs` passes (0 failed)
- [x] App renders all bands 1:1 in the order above (navbar → banner →
      blog grid → footer), composed as banner / main / contentinfo with
      `<title>Morsel</title>`
- [x] Design tokens match the reference: brand `#498bf9`, peri
      `#c3d8f5`, blog-bg `#edf3f3`, input-bg `#f5f7f6`, ink `#444444`;
      Roboto body (weight 300) + Maven Pro display; sticky white
      navbar with its shadow; periwinkle Load More button
- [x] Roboto + Maven Pro loaded via Google Fonts `<link>`; no font or
      image assets copied from the original
- [x] All images are seeded picsum placeholders
      (`picsum.photos/seed/morsel-*`)
- [x] Static-first: exactly ONE React island (`Newsletter`,
      `client:load`, inside `Footer.astro`); Navbar, Slider, Blog,
      Footer, BrandIcon and Icon are `.astro`
- [x] `npx astro check` clean for this app (0 errors / 0 warnings /
      0 hints)
- [x] `npx eslint .` exit 0
- [x] `npx vitest run` all green with 100% statements/branches/
      functions/lines (`.astro` files excluded from coverage — verified
      by `astro check` + the build-output test instead)
- [x] `npm run build` succeeds and emits `apps/morsel/dist/index.html`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and
      the commit
- [x] Navbar — wordmark, three primary anchors, search input +
      Search button (static markup)
- [x] Banner — `role="img"` 300 px strip with the seeded background,
      no text content
- [x] Blog grid — ten article cards across the five rows, four card
      variants, stats bars, category/author/excerpt detail, Load More
      `bg-peri` link
- [x] Footer — brand column with credit + five social circles,
      categories nav with six links, subscribe column (island tests
      for the form)
- [x] Subscribe — empty → "Please enter your email", malformed →
      "Please enter a valid email", valid → `role="status"` thanks
      with the form kept mounted and input cleared (island tests)
- [x] PR/commit text records: source template (ColorLib "Bona"),
      design tokens used, what differs (name, placeholder images,
      static/island split)
