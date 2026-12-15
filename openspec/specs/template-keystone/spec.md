# Template: Keystone (Architecture Template)

## Purpose

Keystone is a single-page architecture studio landing template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Archi" website template design (see TEMPLATES.md), built
under the new name **Keystone** with the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript, with React islands only where
the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Archi" — architecture / design quality
  template (source: https://colorlib.com/wp/template/archi/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/keystone` (sections ported copy-for-copy
  — Navbar / Hero / About / Services / Work / Experience / Team /
  Blog / Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/archi/ and the TEMPLATES.md
  screenshot (`archi-free-template.jpg`).
- **Section order (1:1, from the React port):**
  1. Navbar (a React island — it owns the dark flip and the mobile
     menu): the sticky bar with the wordmark "Keystone**.**"
     (`font-display`, brand-coloured dot) → `#home`, seven links Home
     / About / Services / Work / Team / Blog / Contact hidden below
     `lg`, the "Dark mode" ↔ "Light mode" toggle, and a hamburger
     that opens a full-screen mobile menu (same seven links, each
     closes the menu on click).
  2. Hero (`#home`, `bg-navy`, `min-h-[560px]`): the seeded
     `keystone-hero/1600/900` photo at `opacity-60` under the
     `from-navy/90 via-navy/70 to-navy/40` gradient, kicker "#1
     Architecture Studio in United State" + red rule, h1 "Focus on
     Design Quality", blurb, the red "Contact Us" button → `#contact`,
     and the `01` slide marker at `bottom-8 right-8`.
  3. About (`#about`, `bg-white`): kicker "About Us" + red rule, h2
     "52 Years of Experience in This Area", blurb, red "About Us"
     button → `#contact`, and the two-photo collage
     (`keystone-about-1/500/700`, `keystone-about-2/500/500` offset
     by `mt-10`).
  4. Services (`#services`, `bg-lilac`): kicker "Our Services" → h2
     "We Provide the Best Interior Solution for You", three white
     cards — Architecture / Interior Design / Urban Design — each
     with a brand-tiled lucide glyph (DraftingCompass / Sofa / Map
     geometry) in a `h-14 w-14` red tile and a blurb.
  5. Popular work (`#work`, `bg-white`): kicker "Popular Work" → h2
     "Our Best Recent Popular Work", a four-photo grid
     (`keystone-work-1..4/400/500`) and three bordered cards —
     Downside Low House / Top Commercial Building / Big Building
     Concept, each "Melbourne, Australia".
  6. Experience band (`#experience`, `bg-navy`,
     `aria-labelledby="experience-heading"`): the labelled h2 "Built
     on Half a Century of Craft", blurb, red "About Us" button →
     `#about`.
  7. Team (`#team`, `bg-paper`): kicker "Our Team" → h2 "The Best
     Team We Have Ever Had", three member cards (portrait
     `keystone-team-1..3/400/420`, name, brand role label) — Jhon
     Sunsa · Designer, Smith J White · Architect, Jayson Brouni ·
     Engineer.
  8. Blog (`#blog`, `bg-white`): kicker "From the Blog" → h2 "All
     Recent Articles From Us", two bordered article cards
     (`keystone-blog-1..2/600/380`, `alt=""`) with meta, headline,
     blurb and a "Read More" link carrying the lucide ArrowRight
     glyph.
  9. Footer (`#contact`, `bg-coal`): brand block (wordmark → `#home`,
     blurb, four social circles Facebook / Twitter / LinkedIn /
     YouTube → `https://<name>.com` with the four brand SVG paths),
     the Quick Links / New Products / Support columns, the
     `© 2026 Keystone. All rights reserved.` line and, outside the
     container, the `More templates at` + Component Dock credit.
- **Design tokens (carried over from the React port's `index.css`):**
  - Brand **red `#ff1f1f`** (accents, kickers, icon tiles, role
    labels) with hover red **`#d91818`** as `--color-brand-dark`.
  - Full red `--color-primary-50…900` ramp so shared
    `Button`/`ButtonLink` `primary` variants resolve to the brand red
    (declared AFTER the shared `tokens.css` import — later `@theme`
    wins, so the shared indigo `#4f46e5`/`#6366f1` pair is replaced
    and must not appear in the built stylesheet).
  - **Navy `#1f2b7b`** (hero/experience bands, headlines), ink
    `#1d2434` (section titles), light **paper `#f9f9ff`** (team
    band) + **lilac `#f0e9ff`** (services band), muted **mist
    `#888888`** (secondary text) and footer **coal `#292c37`**.
  - The reference stylesheet declares **no `--color-line` token** —
    the `border-line` classes ride Tailwind's default border colour
    in the React build and in this port alike (fidelity: same
    classes, same rendering; the built stylesheet contains no
    `.border-line` rule, asserted).
  - Fonts: **Rajdhani** (`--font-display`) + **Poppins**
    (`--font-sans`) via one Google Fonts `<link>` in `index.astro`
    (the reference's typefaces; shared Inter pruned).
  - Class-based dark mode (`@custom-variant dark`), flipped by the
    navbar island.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/keystone-<n>/<w>/<h>`); the Menu/X glyphs are
  inlined SVG paths in the island, the DraftingCompass/Sofa/Map/
  ArrowRight geometries are inlined in the static bands; the four
  social brand SVG paths are copied 1:1 into a static
  `BrandIcon.astro`; the React `document.title` effect becomes the
  static `<title>` in `index.astro`. One documented copy paraphrase:
  the meta description says "built with **Astro**, Tailwind CSS, and
  TypeScript" (the React reference names its own stack).
- **Astro port:** the React pipeline's `apps/keystone` is the primary
  reference. Exactly **one** React island ships — `Navbar` (dark flip
  - mobile menu). Every other band (hero, about, services, work,
    experience, team, blog, footer columns) is static `.astro` markup
    rendered with zero client JS.

Keystone lives in `apps/keystone` and imports shared design tokens from
`packages/ui` (`tokens.css`); the app redeclares its own tokens in an
`@theme static` block, so later `@theme` declarations win over the
shared defaults and every declared token ships in the built
stylesheet.

## Design tokens

<!-- design-tokens-backfill:2026-12-15 -->

| Token                       | Value               | Evidence in the reference                                                       |
| --------------------------- | ------------------- | ------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#ff1f1f`           | React port `index.css` `--color-brand` — kickers, icon tiles, role labels       |
| Brand hover                 | `#d91818`           | React port `index.css` `--color-brand-dark` — CTA hover states                  |
| Primary ramp (red)          | `#fff1f1`…`#7d1010` | React port `index.css` `--color-primary-50…900` — shared Button primary variant |
| Navy (bands/headlines)      | `#1f2b7b`           | React port `index.css` `--color-navy` — hero, experience band, h1/h2            |
| Ink (section titles)        | `#1d2434`           | React port `index.css` `--color-ink` — body text, headings                      |
| Paper (light band)          | `#f9f9ff`           | React port `index.css` `--color-paper` — team band, button hover                |
| Lilac (services band)       | `#f0e9ff`           | React port `index.css` `--color-lilac` — services section background            |
| Mist (secondary text)       | `#888888`           | React port `index.css` `--color-mist` — blurbs, locations                       |
| Coal (footer)               | `#292c37`           | React port `index.css` `--color-coal` — footer band                             |
| Typeface                    | Rajdhani + Poppins  | React port `index.css` `--font-display`/`--font-sans` + `index.html` Fonts link |

Recorded so the palette is machine-readable: the prep already states
these colours in its design notes, and these rows carry the same
values with the React port's stylesheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky navbar (a React island — it owns the
dark flip and the mobile menu) with the site wordmark, seven section
links, a dark-mode toggle button and a hamburger menu.

#### Scenario: Navbar content

- **GIVEN** the Keystone page is rendered
- **WHEN** the navbar is displayed
- **THEN** the navbar SHALL show the site name "Keystone" with the
  brand-coloured dot and links to Home, About, Services, Work, Team,
  Blog, and Contact (hidden below `lg`)
- **AND** the navbar SHALL show a dark-mode toggle button and an
  "Open menu" hamburger

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" ↔
  "Light mode")

#### Scenario: Mobile menu

- **GIVEN** the navbar is displayed
- **WHEN** the user presses the "Open menu" button
- **THEN** a full-screen mobile menu with the wordmark, a "Close
  menu" button and the same seven links SHALL be shown
- **AND** choosing any link SHALL hide it again

### Requirement: Hero section

The system SHALL render a full-width hero over a darkened building
photo with a kicker, a level-1 headline, a blurb, a "Contact Us"
button and a slide indicator.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero (`#home`) is displayed
- **THEN** it SHALL contain exactly one level-1 heading "Focus on
  Design Quality"
- **AND** it SHALL show the kicker "#1 Architecture Studio in United
  State", a blurb, a "Contact Us" button → `#contact` and the "01"
  slide indicator
- **AND** it SHALL show the seeded hero photo

### Requirement: About section

The system SHALL render an about section with a heading "52 Years of
Experience in This Area", a blurb, an "About Us" button, and two
photos.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section (`#about`) is displayed
- **THEN** it SHALL contain the heading "52 Years of Experience in
  This Area"
- **AND** it SHALL show a blurb, an "About Us" button and two images

### Requirement: Services section

The system SHALL render a services section with a heading and three
service cards: "Architecture", "Interior Design", and "Urban Design".

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain a heading "We Provide the Best Interior
  Solution for You"
- **AND** it SHALL show cards titled "Architecture", "Interior
  Design", and "Urban Design", each with an icon tile and a blurb

### Requirement: Popular work section

The system SHALL render a portfolio section with a heading, a photo
grid, and three project cards with locations.

#### Scenario: Work content

- **GIVEN** the page is rendered
- **WHEN** the popular work section (`#work`) is displayed
- **THEN** it SHALL contain a heading "Our Best Recent Popular Work"
- **AND** it SHALL show the projects "Downside Low House", "Top
  Commercial Building", and "Big Building Concept", each with the
  location "Melbourne, Australia"

### Requirement: Experience band

The system SHALL render an experience band with a labelled heading,
a blurb and an "About Us" button.

#### Scenario: Band content

- **GIVEN** the page is rendered
- **WHEN** the experience band (`#experience`) is displayed
- **THEN** it SHALL show the heading "Built on Half a Century of
  Craft" labelled by `aria-labelledby`
- **AND** it SHALL show a blurb and an "About Us" button → `#about`

### Requirement: Team section

The system SHALL render a team section with a heading and three team
member cards (name + role + photo).

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section (`#team`) is displayed
- **THEN** it SHALL contain a heading "The Best Team We Have Ever
  Had"
- **AND** it SHALL show the members "Jhon Sunsa", "Smith J White",
  and "Jayson Brouni" with their roles

### Requirement: Blog section

The system SHALL render a blog section with a heading and two
article cards, each with a "Read More" link.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section (`#blog`) is displayed
- **THEN** it SHALL contain a heading "All Recent Articles From Us"
- **AND** it SHALL show two article cards, each with a title and a
  "Read More" link with the arrow glyph

### Requirement: Footer

The system SHALL render a dark footer with a brand block, link
columns, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer (`#contact`) is displayed
- **THEN** it SHALL show link columns (Quick Links, New Products,
  Support) and the line "© 2026 Keystone. All rights reserved."
- **AND** it SHALL show social links (Facebook, Twitter, LinkedIn,
  YouTube)

### Requirement: Page composition

The system SHALL export a single static page with the expected
landmarks, title and fonts.

#### Scenario: Full page render

- **GIVEN** the build completes
- **WHEN** `dist/index.html` is inspected
- **THEN** it SHALL be a complete HTML document with `lang="en"`,
  `<title>Keystone — Architecture Template</title>` and
  header/main/footer landmarks
- **AND** it SHALL link Google Fonts for Poppins and Rajdhani
- **AND** the meta description SHALL name this stack (Astro, Tailwind
  CSS, TypeScript)

### Requirement: Island budget

The page SHALL ship exactly one React island, `client:load`.

#### Scenario: One island

- **GIVEN** the built HTML is inspected
- **WHEN** `<astro-island>` elements are counted
- **THEN** there SHALL be exactly one
- **AND** it SHALL use `client="load"`
- **AND** it SHALL be the Navbar

### Requirement: Component Dock attribution

The footer SHALL link to Component Dock branded with the exact name.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/keystone/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the commit/PR text; where the
source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/keystone/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — wordmark "Keystone." + seven links + dark toggle + mobile menu (React island)
- [x] Hero section — level-1 "Focus on Design Quality" + kicker + "Contact Us" → `#contact` + seeded photo + "01" marker
- [x] About section — heading "52 Years of Experience in This Area" + blurb + "About Us" → `#contact` + two photos
- [x] Services section — "Our Services" / "We Provide the Best Interior Solution for You" + three cards with red lucide tiles
- [x] Popular work section — "Our Best Recent Popular Work" + four-photo grid + three project cards (Melbourne, Australia)
- [x] Experience band — "Built on Half a Century of Craft" (aria-labelledby) + blurb + "About Us" → `#about`
- [x] Team section — "The Best Team We Have Ever Had" + Jhon Sunsa / Smith J White / Jayson Brouni with roles
- [x] Blog section — "All Recent Articles From Us" + two article cards with "Read More" + arrow glyph
- [x] Footer — brand block + four social circles + Quick Links / New Products / Support columns + `© 2026 Keystone. All rights reserved.`
- [x] Page composition — `lang="en"`, `<title>Keystone — Architecture Template</title>`, header/main/footer landmarks, Poppins + Rajdhani via Google Fonts, Astro-named meta description
- [x] Island budget — exactly one `<astro-island>`, `client="load"` (Navbar)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
