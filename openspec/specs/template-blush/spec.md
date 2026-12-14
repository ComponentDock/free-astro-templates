# Template: Blush (App Landing Page)

## Purpose

Blush is a single-page app landing template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "Selene"
website template design (see TEMPLATES.md), built under a DIFFERENT name
("Blush") with the monorepo stack: Astro (static output) + Tailwind CSS
4 + TypeScript, with exactly two React islands for behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Selene" — app landing page template
  (source: https://colorlib.com/wp/template/selene/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/blush` (sections ported copy-for-copy).
  The live preview `https://preview.colorlib.com/theme/selene/` and the
  TEMPLATES.md screenshot (`selene-free-template.jpg`) are the secondary
  visual references.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky): logo "Blush" + Home, About, Features, Pricing,
     Contact links, "Get the App" pill → `#pricing`, dark-mode toggle.
  2. Hero (`#home`): h1 "Blush The App" — blurb + **available on Google
     Store / available on Apple Store** pills (Play / Apple icons) +
     device image (right, seeded placeholder).
  3. About split (`#about`): h2 "Mobile ready" — 4-image grid (left) +
     blurb + 4 feature icons (Rocket "Fast Setup", Shield "Secure",
     Smartphone "Smart Sync", Heart "Lovable Design").
  4. FAQ: h2 "An app for Each & Everyone" + blurb + 3 collapsible
     accordion panels (left) and a "Used worldwide" map card (right)
     with 4 MapPin markers (New York / London / Dubai / Singapore) on a
     dotted background.
  5. Stats: 5 counters — 10 Years of Experience, +500 Happy Clients,
     17k Followers on FB, 132 Finished Projects, 3 Coffees a day (ink
     band).
  6. Features (`#features`): h2 "All the best features" + blurb + 6
     cards (No1 in Sales!, Online Marketing, Modern Design, Documented,
     Easy to use, Google Font — Award / MousePointerClick / Palette /
     FileText / Zap / PenTool icons).
  7. Pricing (`#pricing`): h2 "Purchase App" + blurb + 3 plans (Free /
     Pro / Business — tags Beginner / Recommended / Always; $0 Free /
     $29 / $59 per month; 2 Email Addresses, 25 GB Space, 24h Live
     Support, Documentation inside, + SEO Plan on Pro/Business) + **Buy
     Now** buttons.
  8. Footer (`#contact`): logo + **available on Google Store /
     available on Apple Store** pills + social links (GitHub / X /
     LinkedIn) + copyright line + Component Dock credit.
- **Design tokens (carried over from the React port's `index.css`):**
  - Primary **pink `#ff4c8b`** (buttons, links, accents) with a 50–600
    ramp (`#fb397d` darker, `#fa91b9` light pink); accent **lime
    `#ccfa87`** (pricing tag badges); muted text `smoke #9597a6`;
    dark ink `#292d4f`.
  - Fonts: **"Poppins"** (headings/display) + **"Open Sans"** (body)
    via Google Fonts `<link>`.
- **Copy fixes (paraphrase allowed):** "SELENE THE APP" → "Blush The
  App"; "Coffes a day" → "Coffees a day"; "begginer" → "Beginner";
  "Documetation inside" → "Documentation inside"; "2 E-mail Addresess"
  → "2 Email Addresses"; product name in copy → "Blush".
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/blush-<n>/<w>/<h>`); icons → lucide geometry
  inlined as SVG (`Icon.astro`); the map area is recreated as a
  stylized "used worldwide" band with MapPin markers (no copyrighted
  map asset); forms prevent default (no backend); no assets copied.
- **Astro port:** the React pipeline's `apps/blush` is the primary
  reference. Two React islands ship — `Navbar` (dark-mode flip) and
  `FaqAccordion` (expand/collapse state) — each a genuine behaviour
  static markup cannot provide. Every other band is static `.astro`
  markup (the FAQ heading/blurb/map card live in the static `Faq.astro`
  wrapper around the accordion island); the static Buy Now class set is
  the shared `ButtonLink` classes resolved with the real
  `tailwind-merge` (exactly what the React `cn()` produces), and the
  Navbar island imports the shared `ButtonLink` so its pill merges at
  runtime like the reference.

Blush lives in `apps/blush` and imports shared design tokens from
`packages/ui` (`tokens.css`); its Navbar island uses the shared
`ButtonLink`, the accordion island renders plain markup.

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                     |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#ff4c8b` | live sheet paints it ×45 — `background-color` on `.search-button a`; style.css (39,631 B, sha256 e861256b655f) · <https://preview.colorlib.com/theme/selene/> |

Recorded so the palette is machine-readable: the prep already states this colour in its design notes, and this row carries the same value with the live-sheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Blush",
anchor links to the page's sections, and a dark-mode toggle button. The
navbar SHALL be a React island (it owns state).

#### Scenario: Navbar content

- **GIVEN** the Blush page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Blush" and links to Home, About, Features, Pricing, and Contact
- **AND** the navbar SHALL show a "Get the App" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, two
store buttons, and a placeholder device image.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Blush the App"
- **AND** it SHALL show "Google Store" and "Apple Store" download buttons
- **AND** it SHALL show a seeded placeholder device image

### Requirement: About app split section

The system SHALL render a split section with the heading "Mobile ready",
a blurb, four feature icons, and an image grid.

#### Scenario: About split content

- **GIVEN** the page is rendered
- **WHEN** the about split section is displayed
- **THEN** it SHALL contain the heading "Mobile ready"
- **AND** it SHALL show four feature icons with labels (Fast Setup, Secure, Smart Sync, Lovable Design)
- **AND** it SHALL show four seeded placeholder images

### Requirement: FAQ section

The system SHALL render an FAQ section with a heading, a blurb, three
collapsible accordion panels, and a "Used worldwide" map card with four
markers. The accordion SHALL be a React island (it owns state).

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain the heading "An app for Each & Everyone"
- **AND** it SHALL show three accordion questions
- **AND** it SHALL show the "Used worldwide" card with New York, London, Dubai, and Singapore markers

#### Scenario: Accordion toggle

- **GIVEN** the FAQ section is displayed
- **WHEN** the user clicks an accordion question
- **THEN** the matching answer SHALL expand and collapse on subsequent clicks

### Requirement: Stats section

The system SHALL render a stats section with five metrics.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats section is displayed
- **THEN** it SHALL show "10 Years of Experience", "+500 Happy Clients", "17k Followers on FB", "132 Finished Projects", and "3 Coffees a day"

### Requirement: Features section

The system SHALL render a features section with a heading and six
feature cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain the heading "All the best features"
- **AND** it SHALL show six feature cards with titles and blurbs

### Requirement: Pricing section

The system SHALL render a pricing section with a heading, a blurb, and
three plans with prices and purchase buttons.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain the heading "Purchase App"
- **AND** it SHALL show three plans priced Free, $29, and $59 per month
- **AND** each plan SHALL list its features and show a "Buy Now" button

### Requirement: Footer

The system SHALL render a footer with store download buttons, social
links, a copyright line, and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show store download buttons and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Blush page is built
- **WHEN** the build completes
- **THEN** the exported HTML SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Blush — App Landing Template"

### Requirement: Island budget

The system SHALL ship exactly two React islands — `Navbar` and
`FaqAccordion`, both `client:load` — and SHALL render every other band
as static `.astro` markup. `.astro` files are excluded from coverage
(the provider cannot instrument them) and are verified instead by
`npx astro check` and by the build-output test asserting the exported
HTML.

#### Scenario: Island count

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** there SHALL be exactly two, both with `client="load"`
- **AND** the static sections SHALL ship as plain HTML

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/blush/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/blush/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Blush" and links to Home, About, Features, Pricing, and Contact
- [x] Dark mode toggle — the `.dark` class SHALL toggle on the document root
- [x] Hero section — it SHALL contain a level-1 heading "Blush the App"
- [x] About app split section — it SHALL contain the heading "Mobile ready" with four feature icons
- [x] FAQ section — it SHALL contain the heading "An app for Each & Everyone" and three accordion questions
- [x] Accordion toggle — the matching answer SHALL expand and collapse on subsequent clicks
- [x] Stats section — it SHALL show "10 Years of Experience", "+500 Happy Clients", "17k Followers on FB", "132 Finished Projects", and "3 Coffees a day"
- [x] Features section — it SHALL contain the heading "All the best features" with six cards
- [x] Pricing section — it SHALL show three plans priced Free, $29, and $59 per month with "Buy Now" buttons
- [x] Footer — it SHALL show store download buttons, social links and a copyright line
- [x] Page composition — Navbar in banner, sections in main, footer in contentinfo, title "Blush — App Landing Template"
- [x] Island budget — exactly two `client="load"` islands; static sections ship as plain HTML
