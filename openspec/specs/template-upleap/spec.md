# Template: Upleap (App Landing Page)

## Purpose

Upleap is a single-page software landing template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib free "GaaS" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Astro (static output) +
Tailwind CSS 4 + TypeScript + React islands only where behaviour demands it.

## Design reference (replication findings)

- **Original:** ColorLib "GaaS" — software-as-a-service landing page
  (source: https://colorlib.com/wp/template/gaas/).
- **Primary reference:** the finished React recreation at
  `free-react-templates/apps/upleap` (components ported section-for-section)
  plus its spec `free-react-templates/openspec/specs/template-upleap/spec.md`.
- **Secondary reference:** live preview `https://preview.colorlib.com/theme/gaas/`
  and the TEMPLATES.md screenshot (`gaas-free-template.jpg`).
- **Section order (1:1):**
  1. Navbar: brand "Upleap" + Home, Features, Pricing, Contact anchors +
     "Free Trial" pill → `#pricing` + dark-mode toggle.
  2. Hero (`#home`): "Mass People Oriented Software" + blurb + "Get
     Started" → `#pricing` + "watch the video" play button → `#features`
     - dashboard photo.
  3. Features: "Exclusive Stunning Features / A Complete Software Based
     Website" + blurb + "Start Free Trial Now!" → `#pricing`.
  4. Feature tiles: "Stunning Visuals" + three cards — Design Trends
     (Palette), Development (Code2), Delivery (Truck).
  5. Splits: three rows "Modern Daesign Trends / We Believe that Inner
     beauty Lasts Long" + blurb + "Learn More" → `#features`; the middle
     row flips its image to the right at `lg` via
     `lg:[&>*:first-child]:order-2`.
  6. Features specs: "Features Specifications / Amazing Features That
     make it Awesome!" + three cards — Pixel Perfect Design (Layers),
     Secure by Default (ShieldCheck), Blazing Fast Load (Zap).
  7. Pricing (`#pricing`): "Our Pricing Plan" + three plans (Real Basic
     $19 / Real Standard $39 / Real Ultimate $59 — four features each,
     12 Check rows) + "Purchase Now" buttons.
  8. Brands: "What Our Clients Say About Us" + five seeded logo tiles.
  9. Impress band: `bg-primary-600` "Got Impressed to our features?" +
     "Start Free Trial" → `#pricing`.
  10. Footer (`#contact`): About Us / Contact Info / Important Link /
      Newsletter columns + inverted socials (GitHub, X, LinkedIn) +
      copyright + Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Primary **purple `#8252fa`** (buttons, accents, headings; full
    50–900 scale redeclared in the app's `@theme` after the shared
    `tokens.css` import so the shared indigo never leaks — the build test
    asserts that) with **pink `#eca2f1` (`blossom`)** accent.
  - Dark sections **`#222222`** (`ink`); light sections **`#f9f9ff`**
    (`paper`); muted body text **`#777777`** (`body`).
  - Secondary accents: yellow **`#f8b600`** (`sun`) and cyan
    **`#4cd3e3`** (`aqua`) — declared `@theme static` so they ship in the
    built CSS even though no class references them.
  - Fonts: **"Rajdhani"** (display) + **"Roboto"** (body), both via
    Google Fonts `<link>` in `index.astro`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/upleap-<n>/<w>/<h>`); lucide icons inlined as SVG
  geometry (static `Icon.astro` with paths/circles/dots/rects, inline
  paths inside islands); forms prevent default (no backend); no assets
  copied.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Upleap",
anchor links to the page's sections, a "Free Trial" button, and a
dark-mode toggle button. The navbar SHALL be a React island (`client:load`)
because it owns the dark-mode flip.

#### Scenario: Navbar content

- **GIVEN** the Upleap page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Upleap" and links to Home, Features, Pricing, and Contact
- **AND** the navbar SHALL show a "Free Trial" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed when the island unmounts

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and
two calls to action, as static `.astro` markup.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Mass People Oriented Software"
- **AND** it SHALL show "Get Started" (→ `#pricing`) and "watch the video"
  (→ `#features`) actions
- **AND** it SHALL show a seeded dashboard photo

### Requirement: Features section

The system SHALL render a features section with a heading, a blurb, and a
"Start Free Trial Now!" button.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "A Complete Software Based Website"
- **AND** it SHALL show a blurb and a "Start Free Trial Now!" button

### Requirement: Feature tiles

The system SHALL render three feature tiles: "Design Trends",
"Development", and "Delivery", each with a lucide icon (Palette, Code2,
Truck geometry) and a blurb.

#### Scenario: Feature tiles content

- **GIVEN** the page is rendered
- **WHEN** the feature tiles are displayed
- **THEN** it SHALL show tiles titled "Design Trends", "Development", and "Delivery"

### Requirement: Split sections

The system SHALL render three split sections sharing the heading "We
Believe that Inner beauty Lasts Long", each with a blurb, a seeded photo
and a "Learn More" button; the middle section SHALL flip the image to the
right column at the `lg` breakpoint.

#### Scenario: Split content

- **GIVEN** the page is rendered
- **WHEN** the split sections are displayed
- **THEN** it SHALL contain the heading "We Believe that Inner beauty Lasts Long" three times
- **AND** it SHALL show three seeded photos and three "Learn More" buttons
- **AND** the middle split SHALL carry the `lg:[&>*:first-child]:order-2`
  flip class (escaped as `&amp;` in the exported HTML)

### Requirement: Features specs

The system SHALL render a features-specs section with the heading
"Amazing Features That make it Awesome!" and three cards: "Pixel Perfect
Design", "Secure by Default", and "Blazing Fast Load".

#### Scenario: Features specs content

- **GIVEN** the page is rendered
- **WHEN** the features-specs section is displayed
- **THEN** it SHALL contain the heading "Amazing Features That make it Awesome!"
- **AND** it SHALL show the three spec cards with lucide icons

### Requirement: Pricing plans

The system SHALL render three pricing plans named "Real Basic" ($19),
"Real Standard" ($39), and "Real Ultimate" ($59), each with a four-item
feature list, a Check icon per row, and a "Purchase Now" button.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show plans titled "Real Basic", "Real Standard", and "Real Ultimate" with their prices
- **AND** each plan SHALL show a "Purchase Now" button
- **AND** the section SHALL contain twelve Check icon rows

### Requirement: Client brands

The system SHALL render a brands strip with a "What Our Clients Say
About Us" heading and five seeded brand logos.

#### Scenario: Brands content

- **GIVEN** the page is rendered
- **WHEN** the brands section is displayed
- **THEN** it SHALL contain the heading "What Our Clients Say About Us"
- **AND** it SHALL show five brand logo tiles

### Requirement: Impress band

The system SHALL render a full-width primary call-to-action band with the
heading "Got Impressed to our features?" and a "Start Free Trial" button.

#### Scenario: Impress band content

- **GIVEN** the page is rendered
- **WHEN** the impress band is displayed
- **THEN** it SHALL contain the heading "Got Impressed to our features?"
- **AND** it SHALL show a "Start Free Trial" button linking to `#pricing`

### Requirement: Footer

The system SHALL render a footer with link columns, contact info, social
links, a newsletter form and a copyright line, as static `.astro`
markup — except the newsletter form, which SHALL be a React island
(`client:load`) because it holds a controlled input.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the columns "About Us", "Contact Info", "Important Link", and "Newsletter"
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a copyright line naming Upleap with the build year

#### Scenario: Newsletter form

- **GIVEN** the newsletter form is rendered
- **WHEN** the user types an email and submits
- **THEN** the typed value SHALL stay in the controlled input
- **AND** submitting SHALL NOT reload the page

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark, banner/contentinfo landmarks, and a document title.

#### Scenario: Full page render

- **GIVEN** the Upleap page is built
- **WHEN** the page loads
- **THEN** the navbar SHALL sit in a `header`, all sections SHALL sit in `main`, and the footer SHALL be a `footer`
- **AND** the document title SHALL be "Upleap — App Landing Template"
- **AND** the page SHALL show the hero heading and the "Our Pricing Plan" heading

### Requirement: Island budget

The system SHALL ship exactly two React islands — Navbar (dark flip) and
Newsletter (controlled form) — all `client:load`; every other band SHALL
be static `.astro` markup.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly two `<astro-island>` elements, all `client="load"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer. The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/upleap/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit; where the source paints its own credit
line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/upleap/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification strategy

- **Island tests (Vitest + Testing Library, jsdom):**
  - `src/components/Navbar.test.tsx` — brand, four anchors, Free Trial,
    dark toggle flips `.dark` on `<html>` and removes it on unmount.
  - `src/components/NewsletterForm.test.tsx` — required email field,
    controlled value, submit prevented (no reload).
- **Build-output test (`src/build-output.test.ts`):** asserts the
  exported `dist/index.html` — title, landmarks, every section's copy,
  seeded picsum URLs, lucide geometry, the footer credit, exactly 2
  `client="load"` islands, and the app's tokens/fonts in the built
  stylesheet (indigo `#4f46e5` absent, purple `#8252fa` present,
  `@theme static` accents present).
- `.astro` files are excluded from coverage (the provider cannot
  instrument them) and are verified by `npx astro check` plus the
  build-output test — see `docs/verification.md`.

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Upleap" and links to Home, Features, Pricing, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Mass People Oriented Software"
- [x] Features section — it SHALL contain a heading "A Complete Software Based Website"
- [x] Feature tiles — it SHALL show tiles titled "Design Trends", "Development", and "Delivery"
- [x] Split sections — it SHALL contain the heading "We Believe that Inner beauty Lasts Long" three times
- [x] Features specs — it SHALL show the three spec cards
- [x] Pricing plans — it SHALL show plans "Real Basic", "Real Standard", "Real Ultimate" with twelve Check rows
- [x] Client brands — it SHALL contain the heading "What Our Clients Say About Us"
- [x] Impress band — it SHALL contain the heading "Got Impressed to our features?"
- [x] Footer — it SHALL show four columns, socials and a copyright line
- [x] Page composition — header / main / footer landmarks and the document title
- [x] Island budget — exactly two `client="load"` islands in the built HTML
