# Template: Nodely (App Landing Page)

## Purpose

Nodely is a single-page app/business landing template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib free "Ecobit" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Astro (static output) +
Tailwind CSS 4 + TypeScript + React islands only where behaviour demands it.

## Design reference (replication findings)

- **Original:** ColorLib "Ecobit" — app / networking landing page
  (source: https://colorlib.com/wp/template/ecobit/).
- **Primary reference:** the finished React recreation at
  `free-react-templates/apps/nodely` (components ported section-for-section)
  plus its spec `free-react-templates/openspec/specs/template-nodely/spec.md`.
- **Secondary reference:** live preview `https://preview.colorlib.com/theme/ecobit/`
  and the TEMPLATES.md screenshot (`ecobit-free-template.jpg`).
- **Section order (1:1):**
  1. Navbar: logo "Nodely" + Home, Features, Pricing, Contact + "Sign up"
     button + dark-mode toggle.
  2. Hero (`#home`): "Building Networks For People" + blurb + "Try for free"
     button + app-dashboard photo.
  3. Feature tiles (`#features`): "Fully Secured", "Unique Design",
     "A Volunteer" (icon + title + blurb).
  4. Split (`#about`): "Easy To Access Social Media" + blurb + "Learn More".
  5. Split (`#opportunity`, image right): "With efficiency to unlock more
     opportunities" + blurb + "Learn More".
  6. Pricing (`#pricing`): "Simple Pricing" + four plans (Standard $50.00 /
     Business $50.00 / Premium $60.00 / Ultimate $80.00 — 2GB Bandwidth,
     Two Account, 15GB Storage, Sale After Service, 3 Host Domain, 24/7
     Support) + "Purchase Now" buttons.
  7. Reviews (`#reviews`): 3-quote carousel with prev/next arrows + dots.
  8. Subscribe (`#subscribe`): "Experience the most simple way to manage
     business" + free-trial blurb + email + subscribe button.
  9. Clients: five-name client strip (Hexlab / Vantage / Northwind /
     Pixelcraft / Orbital).
  10. Footer (`#contact`): About Nodely / Quick Links / My Account columns +
      social icons (GitHub, X, LinkedIn) + copyright + Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Primary **orange `#ff4800`** (buttons, accents, h1 span; full 50–900
    scale redeclared in the app's `@theme` after the shared `tokens.css`
    import so the shared indigo never leaks — the build test asserts that).
  - Light section backgrounds **`#f9f9ff`** and **`#f0e9ff`**; footer strip
    **`#f7f7f7`**; dark heading text **`#182028`**; muted body text
    **`#888888`**.
  - Secondary accents: cyan **`#4cd3e3`**, blue **`#38a4ff`**, purple
    **`#7c32ff`**, yellow **`#f4e700`** (declared `@theme static` so they
    ship in the built CSS even though no class references them).
  - Fonts: **"Barlow Semi Condensed"** (body + headings) and **"Rajdhani"**
    (blurbs, subtext, buttons) via Google Fonts `<link>` in `index.astro`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/nodely-<n>/<w>/<h>`); lucide icons inlined as SVG
  geometry (static `Icon.astro`, inline paths inside islands); forms prevent
  default (no backend); no assets copied.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Nodely",
anchor links to the page's sections, a "Sign up" button, and a dark-mode
toggle button. The navbar SHALL be a React island (`client:load`) because it
owns the dark-mode flip.

#### Scenario: Navbar content

- **GIVEN** the Nodely page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Nodely" and links to Home, Features, Pricing, and Contact
- **AND** the navbar SHALL show a "Sign up" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed when the island unmounts

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and a
"Try for free" button, as static `.astro` markup.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Building Networks For People"
  with "For People" in the primary orange
- **AND** it SHALL show a supporting blurb and a "Try for free" button linking to `#features`
- **AND** it SHALL show a seeded app-preview photo

### Requirement: Feature tiles

The system SHALL render three feature tiles: "Fully Secured", "Unique
Design", and "A Volunteer", each with a lucide icon (ShieldCheck, PenTool,
HeartHandshake geometry) and a blurb.

#### Scenario: Feature tiles content

- **GIVEN** the page is rendered
- **WHEN** the feature tiles are displayed
- **THEN** it SHALL show tiles titled "Fully Secured", "Unique Design", and "A Volunteer"

### Requirement: Split sections

The system SHALL render two split sections with headings "Easy To Access
Social Media" and "With efficiency to unlock more opportunities", each with
a blurb, a seeded photo and a "Learn More" link; the second split SHALL put
the copy on the right (`lg:order-2`) and the image on the left
(`lg:order-1`).

#### Scenario: Split content

- **GIVEN** the page is rendered
- **WHEN** a split section is displayed
- **THEN** it SHALL contain one of the split headings
- **AND** it SHALL show a blurb and a "Learn More" link

### Requirement: Pricing section

The system SHALL render a pricing section with a heading and four plans,
each with a price, a six-item feature list and a "Purchase Now" button.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Simple Pricing"
- **AND** it SHALL show a "Standard" plan at $50.00/month and a "Business" plan, each with a feature list and a "Purchase Now" button
- **AND** it SHALL show the "Premium" plan at $60.00/month and the "Ultimate" plan at $80.00/month

### Requirement: Reviews section

The system SHALL render a reviews carousel as a React island
(`client:load`) with quotes, attribution, prev/next arrows and dots.

#### Scenario: Reviews content

- **GIVEN** the page is rendered
- **WHEN** the reviews section is displayed
- **THEN** it SHALL show a quote with an attribution
- **AND** the visible quote SHALL change when the next arrow is pressed
- **AND** only one review figure SHALL be mounted at a time

### Requirement: Subscribe band

The system SHALL render a subscribe band as a React island
(`client:load`) with a heading, a blurb, a controlled email input and a
subscribe button whose submit does not reload the page.

#### Scenario: Subscribe content

- **GIVEN** the subscribe band is rendered
- **WHEN** the subscribe band is displayed
- **THEN** it SHALL contain the heading "Experience the most simple way to manage business"
- **AND** it SHALL show a required email input and a subscribe button
- **AND** submitting the form SHALL NOT reload the page
- **AND** the typed email SHALL stay in the controlled input

### Requirement: Clients strip

The system SHALL render a strip of client name tiles between the subscribe
band and the footer, as static `.astro` markup.

#### Scenario: Clients content

- **GIVEN** the page is rendered
- **WHEN** the clients strip is displayed
- **THEN** it SHALL show at least four client tiles (Hexlab, Vantage, Northwind, Pixelcraft, Orbital)

### Requirement: Footer

The system SHALL render a footer with link columns, social links, a
copyright line and the Component Dock credit, as static `.astro` markup.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns and a copyright line naming Nodely with the build year
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark, banner/contentinfo landmarks, and a document title.

#### Scenario: Full page render

- **GIVEN** the Nodely page is built
- **WHEN** the page loads
- **THEN** the navbar SHALL sit in a `header`, all sections SHALL sit in `main`, and the footer SHALL be a `footer`
- **AND** the document title SHALL be "Nodely — App Landing Template"

### Requirement: Island budget

The system SHALL ship exactly three React islands — Navbar (dark flip),
Reviews (carousel) and Subscribe (controlled form) — all `client:load`;
every other band SHALL be static `.astro` markup.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly three `<astro-island>` elements, all `client="load"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer. The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/nodely/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/nodely/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification strategy

- **Island tests (Vitest + Testing Library, jsdom):**
  - `src/components/Navbar.test.tsx` — brand, four anchors, Sign up, dark
    toggle flips `.dark` on `<html>` and removes it on unmount.
  - `src/components/Reviews.test.tsx` — first quote rendered, arrows and
    dots move the single mounted figure through all three reviews.
  - `src/components/Subscribe.test.tsx` — required email field, controlled
    value, submit prevented (no reload).
- **Build-output test (`src/build-output.test.ts`):** asserts the exported
  `dist/index.html` — title, landmarks, every section's copy, seeded picsum
  URLs, lucide geometry, the footer credit, exactly 3 `client="load"`
  islands, and the app's tokens/fonts in the built stylesheet (indigo
  `#4f46e5` absent, orange `#ff4800` present, `@theme static` accents
  present).
- `.astro` files are excluded from coverage (the provider cannot instrument
  them) and are verified by `npx astro check` plus the build-output test —
  see `docs/verification.md`.

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Nodely" and links to Home, Features, Pricing, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Building Networks For People"
- [x] Feature tiles — it SHALL show tiles titled "Fully Secured", "Unique Design", and "A Volunteer"
- [x] Split sections — it SHALL contain both split headings
- [x] Pricing section — it SHALL contain a heading "Simple Pricing" and all four plans
- [x] Reviews section — it SHALL show a quote with an attribution and cycle three reviews
- [x] Subscribe band — it SHALL contain the heading "Experience the most simple way to manage business"
- [x] Clients strip — it SHALL show five client tiles
- [x] Footer — it SHALL show link columns, socials and a copyright line
- [x] Page composition — header / main / footer landmarks and the document title
- [x] Island budget — exactly three `client="load"` islands in the built HTML
