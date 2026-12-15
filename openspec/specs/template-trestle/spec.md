# Template: Trestle (Architecture Template)

## Purpose

Trestle is a single-page architecture landing template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Arcade" website template design (see TEMPLATES.md), built
under the new name **Trestle** with the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript, with React islands only where
the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Arcade" — free HTML architecture template
  (source: https://colorlib.com/wp/template/arcade/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/trestle` (sections ported copy-for-copy —
  Navbar / Hero / Studio / Services / Cta / Milestones / Projects /
  Clients / Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/arcade/ and the TEMPLATES.md
  screenshot (`arcade-free-template.jpg`).
- **Section order (1:1, from the React port):**
  1. Navbar (a React island — it owns the dark flip and the mobile
     menu): a top bar (`bg-ink`, phone **+675 334 567 223** with the
     lucide Phone glyph in brand lime, "Architecture & Interior
     Studio" hidden below `sm`) over the sticky bar — wordmark
     "Trestle**.**" (`font-black`, brand-coloured dot) → `#home`,
     five links Home / About us / Services / Portfolio / Contact
     hidden below `lg`, the "Dark mode" ↔ "Light mode" toggle, and a
     hamburger that opens a full-screen mobile menu (same links, each
     closes the menu on click).
  2. Hero (`#home`, `bg-paper`): kicker "Architecture Studio" on a
     solid lime block, h1 "Minimalistic Architecture **and more**"
     (brand-coloured span), blurb, the lime "See Project" button with
     the 4px ink border → `#projects`, seeded
     `trestle-hero/640/720` photo, and the overlapping lime badge
     "15+ / Years of craft" at `-bottom-6 -left-6` (hidden below
     `sm`).
  3. Studio (`#studio`): kicker "Who we are", h2 "We are a creative
     Architecture Studio", two blurb paragraphs, the outlined
     "See Project" button → `#projects`, seeded
     `trestle-studio/640/520` photo.
  4. Services (`#services`, `bg-paper`): centred kicker "What we do"
     → h2 "Services", six cards — Plans and Projects / Conceptual
     Architecture / Apartment Buildings / Skyscrapers Buildings /
     Documentation / Restauration Projects — each a lime-tiled lucide
     glyph (PenTool / Shapes / Building2 / Building / FileText /
     Hammer geometry), a level-3 title, a blurb and a "Read More"
     link → `#projects`.
  5. CTA (no id — the reference section has none, `bg-ink`): h2
     "Dare to dream of a **modern home**" (brand span) + blurb.
  6. Milestones (no id, `border-y`): 14 Years of Experience · 237
     Projects Taken · 11k Twitter Followers · 12 Awards Won in a
     `grid-cols-2 lg:grid-cols-4` band.
  7. Projects (`#projects`, a React island — the filter buttons drive
     card visibility): kicker "Our work" → h2 "Projects" beside the
     four filter buttons All / Restaurations / Buildings / Apartments
     (`aria-pressed`, active gets the lime fill), then six cards —
     Biggest Restaurations / Office Building / Lakeside Apartments /
     Heritage Hotel Restauration / Metro Tower / Garden Court
     Apartments — each a seeded `trestle-proj-<n>/640/480` photo under
     the ink gradient overlay with the title, the "Jan 19, 2018"
     date and a "See Project" link.
  8. Clients (no id, `border-y bg-paper`): five text placeholders
     ARQ / STL / NOVA / VERT / KOMO.
  9. Footer (`bg-coal`): brand block (wordmark → `#home`, blurb,
     phone row, five social circles Pinterest / LinkedIn / Instagram /
     Facebook / Twitter), three link columns Company / Support / Site
     Map, the Newsletter column whose form is an island (email
     validation → `role="alert"` / `role="status"`, input cleared),
     `© 2026 Trestle. All rights reserved.` and, outside the
     container, the `More templates at` + Component Dock credit.
- **Documented deviation (dangling-anchor fix):** the React reference
  links `#footer` from twelve places but never sets `id="footer"` —
  the Astro port adds the id so those anchors resolve (asserted
  `id="footer"` and twelve `href="#footer"` in the built HTML);
  layout/copy unchanged.
- **Design tokens (carried over from the React port's `index.css`):**
  - Brand **lime `#baff00`** (kickers, badges, accents, active
    filters) with hover `#a8e600` as `--color-brand-dark`.
  - Full lime `--color-primary-50…900` ramp so shared
    `Button`/`ButtonLink` `primary` variants resolve to the brand
    lime (declared AFTER the shared `tokens.css` import — later
    `@theme` wins, so the shared indigo `#4f46e5`/`#6366f1` pair is
    replaced and must not appear in the built stylesheet).
  - Near-black **ink `#222222`** (top bar, CTA band, borders), deep
    **coal `#121212`** (footer), light **paper `#ededed`** (hero /
    services bands), muted **mist `#727272`** (secondary text) and
    **line `#e6e6e6`** (borders/dividers).
  - Fonts: **Roboto** (`--font-sans`) 400–900 via one Google Fonts
    `<link>` in `index.astro` (the reference's typeface).
  - Class-based dark mode (`@custom-variant dark`), flipped by the
    navbar island.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/trestle-<n>/<w>/<h>`); the Menu/X/Phone/Arrow
  glyphs are inlined SVG paths in the islands; the five social brand
  SVG paths are copied 1:1 into a static `BrandIcon.astro`; the React
  `document.title` effect becomes the static `<title>` in
  `index.astro`. One documented copy paraphrase: the meta description
  says "built with **Astro**, Tailwind CSS, and TypeScript" (the
  React reference names its own stack).
- **Astro port:** the React pipeline's `apps/trestle` is the primary
  reference. Exactly **three** React islands ship — `Navbar` (dark
  flip + mobile menu), `Projects` (category filter) and
  `NewsletterForm` (validation states). Every other band (hero,
  studio, services, cta, milestones, clients, footer columns) is
  static `.astro` markup rendered with zero client JS; the shared
  `ButtonLink` class sets are hand-merged into plain `<a>` markup in
  the static bands (React components are not forced into static
  pages).

Trestle lives in `apps/trestle` and imports shared design tokens from
`packages/ui` (`tokens.css`); the app redeclares its own tokens in an
`@theme static` block, so later `@theme` declarations win over the
shared defaults and every declared token ships in the built
stylesheet.

## Design tokens

<!-- design-tokens-backfill:2026-12-15 -->

| Token                       | Value               | Evidence in the reference                                                       |
| --------------------------- | ------------------- | ------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#baff00`           | React port `index.css` `--color-brand` — kickers, badges, active filters        |
| Brand hover                 | `#a8e600`           | React port `index.css` `--color-brand-dark` — newsletter submit hover           |
| Primary ramp (lime)         | `#fcffe9`…`#4b670c` | React port `index.css` `--color-primary-50…900` — shared Button primary variant |
| Ink (top bar/CTA/borders)   | `#222222`           | React port `index.css` `--color-ink` — top bar, CTA band, button borders        |
| Coal (footer)               | `#121212`           | React port `index.css` `--color-coal` — footer band                             |
| Paper (light bands)         | `#ededed`           | React port `index.css` `--color-paper` — hero, services bands, button hover     |
| Mist (secondary text)       | `#727272`           | React port `index.css` `--color-mist` — blurbs, milestone labels                |
| Line (borders/dividers)     | `#e6e6e6`           | React port `index.css` `--color-line` — navbar, card and section borders        |
| Typeface                    | Roboto 400–900      | React port `index.css` `--font-sans` + `index.html` Google Fonts link           |

Recorded so the palette is machine-readable: the prep already states
these colours in its design notes, and these rows carry the same
values with the React port's stylesheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top bar with the phone number over a sticky
navbar (a React island — it owns the dark flip and the mobile menu)
with the site wordmark, five section links, a dark-mode toggle and a
hamburger menu.

#### Scenario: Navbar content

- **GIVEN** the Trestle page is rendered
- **WHEN** the navbar is displayed
- **THEN** the top bar SHALL show the phone number "+675 334 567 223"
  with the Phone glyph and the tagline "Architecture & Interior
  Studio" hidden below `sm`
- **AND** the navbar SHALL show the wordmark "Trestle" with the
  brand-coloured dot and links Home, About us, Services, Portfolio and
  Contact hidden below `lg`
- **AND** it SHALL show a "Dark mode" toggle button and an "Open
  menu" hamburger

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
  menu" button and the same five links SHALL be shown
- **AND** choosing any link SHALL hide it again

### Requirement: Hero section

The system SHALL render a light hero with a kicker block, a level-1
headline with a brand-coloured span, a blurb, a lime CTA and a photo
with an overlapping experience badge.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero (`#home`) is displayed
- **THEN** it SHALL contain exactly one level-1 heading "Minimalistic
  Architecture and more"
- **AND** it SHALL show the kicker "Architecture Studio" and a "See
  Project" link → `#projects`
- **AND** it SHALL show the seeded hero photo and the "15+ / Years of
  craft" badge

### Requirement: Studio section

The system SHALL render a studio split with a kicker, a level-2
heading, two blurbs, an outlined CTA and a photo.

#### Scenario: Studio content

- **GIVEN** the page is rendered
- **WHEN** the studio section (`#studio`) is displayed
- **THEN** it SHALL contain the kicker "Who we are" and the heading
  "We are a creative Architecture Studio"
- **AND** it SHALL show both blurb paragraphs, the "See Project"
  link → `#projects` and the seeded studio photo

### Requirement: Services section

The system SHALL render six service cards each with a lime-tiled
lucide glyph, a title, a blurb and a "Read More" link.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain the kicker "What we do" and the heading
  "Services"
- **AND** it SHALL show the six cards Plans and Projects, Conceptual
  Architecture, Apartment Buildings, Skyscrapers Buildings,
  Documentation and Restauration Projects
- **AND** each card SHALL show a "Read More" link → `#projects`

### Requirement: CTA banner

The system SHALL render a dark call-to-action band with a heading
whose second half is brand-coloured, and a blurb.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain the heading "Dare to dream of a modern
  home" and the blurb paragraph

### Requirement: Milestones

The system SHALL render four milestone statistics with numbers and
labels in a bordered band.

#### Scenario: Milestone stats

- **GIVEN** the page is rendered
- **WHEN** the milestones band is displayed
- **THEN** it SHALL show "14" Years of Experience, "237" Projects
  Taken, "11k" Twitter Followers and "12" Awards Won

### Requirement: Projects section

The system SHALL render a projects section (a React island — the
filter buttons drive card visibility) with a heading, four category
filters and six project cards each with a "See Project" link.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section (`#projects`) is displayed
- **THEN** it SHALL contain the kicker "Our work", the heading
  "Projects" and the filter buttons All, Restaurations, Buildings and
  Apartments
- **AND** it SHALL show the six project cards with their titles and
  "See Project" links
- **AND** the "All" filter SHALL be `aria-pressed="true"` initially

#### Scenario: Filtering by category

- **GIVEN** the projects section is displayed
- **WHEN** the user presses the "Buildings" filter
- **THEN** that filter SHALL become pressed and the cards outside the
  category SHALL be hidden

### Requirement: Clients strip

The system SHALL render a client strip with five text placeholders.

#### Scenario: Clients content

- **GIVEN** the page is rendered
- **WHEN** the clients band is displayed
- **THEN** it SHALL show the five placeholders ARQ, STL, NOVA, VERT
  and KOMO

### Requirement: Footer

The system SHALL render a dark footer with a brand block, three link
columns, a newsletter column whose form is a React island, the
copyright line and the Component Dock credit.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the wordmark, blurb, phone row and five
  social circles (Pinterest, LinkedIn, Instagram, Facebook, Twitter)
- **AND** it SHALL show the Company, Support and Site Map link
  columns
- **AND** it SHALL show `© 2026 Trestle. All rights reserved.`

#### Scenario: Newsletter validation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an invalid email
- **THEN** a `role="alert"` message SHALL report the invalid address
- **WHEN** the user submits a valid email
- **THEN** a `role="status"` message SHALL confirm the subscription
  and the input SHALL be cleared

### Requirement: Page composition

The system SHALL export a single static page with the expected
landmarks, title and fonts.

#### Scenario: Full page render

- **GIVEN** the build completes
- **WHEN** `dist/index.html` is inspected
- **THEN** it SHALL be a complete HTML document with `lang="en"`,
  `<title>Trestle — Architecture Template</title>` and
  header/main/footer landmarks
- **AND** it SHALL link Google Fonts for Roboto
- **AND** the meta description SHALL name this stack (Astro, Tailwind
  CSS, TypeScript)

### Requirement: Island budget

The page SHALL ship exactly three React islands, all `client:load`.

#### Scenario: Three islands

- **GIVEN** the built HTML is inspected
- **WHEN** `<astro-island>` elements are counted
- **THEN** there SHALL be exactly three
- **AND** all SHALL use `client="load"`
- **AND** they SHALL be the Navbar, the Projects section and the
  NewsletterForm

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
file under `apps/trestle/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit/PR text; where the source paints
its own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/trestle/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — top bar phone + tagline, wordmark "Trestle." + five links + dark toggle + mobile menu (React island)
- [x] Hero section — level-1 "Minimalistic Architecture and more" + lime kicker + "See Project" → `#projects` + seeded photo + "15+ / Years of craft" badge
- [x] Studio section — kicker "Who we are" + heading + two blurbs + outlined "See Project" → `#projects` + seeded photo
- [x] Services section — "What we do" / "Services" + six cards with lime lucide tiles and "Read More" → `#projects`
- [x] CTA banner — "Dare to dream of a modern home" with the brand span + blurb
- [x] Milestones — 14 Years of Experience · 237 Projects Taken · 11k Twitter Followers · 12 Awards Won
- [x] Projects section — kicker "Our work" + four filters (`aria-pressed`) + six cards with "See Project" links (React island)
- [x] Clients strip — ARQ / STL / NOVA / VERT / KOMO
- [x] Footer — brand block + five social circles + Company / Support / Site Map columns + newsletter island + `© 2026 Trestle. All rights reserved.`
- [x] Newsletter validation — `role="alert"` on invalid email, `role="status"` + cleared input on valid email
- [x] Page composition — `lang="en"`, `<title>Trestle — Architecture Template</title>`, header/main/footer landmarks, Roboto via Google Fonts, Astro-named meta description
- [x] Island budget — exactly three `<astro-island>`, all `client="load"` (Navbar, Projects, NewsletterForm)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
