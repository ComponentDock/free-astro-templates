# Template: Upswing (App Landing Page)

## Purpose

Upswing is a single-page SaaS/business landing template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib free "Favison" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Astro (static output) +
Tailwind CSS 4 + TypeScript + React islands only where behaviour demands it.

## Design reference (replication findings)

- **Original:** ColorLib "Favison" — SAAS / software landing page
  (source: https://colorlib.com/wp/template/favison/).
- **Primary reference:** the finished React recreation at
  `free-react-templates/apps/upswing` (components ported section-for-section)
  plus its spec `free-react-templates/openspec/specs/template-upswing/spec.md`.
- **Secondary reference:** live preview `https://preview.colorlib.com/theme/favison/`
  and the TEMPLATES.md screenshot (`favison-free-template.jpg`).
- **Section order (1:1):**
  1. Navbar: logo "Upswing" + Home, Features, Pricing, Contact + "Sign Up"
     button + dark-mode toggle.
  2. Hero (`#home`): "Build a better business & faster" + blurb +
     "Begin Free Trial" button + dashboard photo.
  3. Services: "Unique Design", "Business Solution", "Customer Support"
     (icon + blurb + "Read More" link).
  4. About/features (`#features`): "Form Female From Cattle Evening." +
     blurb + six tiles: "Cloud Compatibility", "On Time Delivery",
     "Easy to Use", "Mobile Application", "Add New Project",
     "Generating Leads".
  5. Feature band: dark band, right-aligned "Easy to Use Mobile
     Application" heading + two rows: "Add New Project", "Generating
     Leads".
  6. Pricing (`#pricing`): "Our Pricing Plan" + four plans (Standard $25 /
     Business $35 / Premium $45 / Ultimate $55 — 2GB Bandwidth, Two
     Account, 15GB Storage, Sale After Service, 3 Host Domain, 24/7
     Support) + "Purchase Now" buttons.
  7. Stats split: photo + "Form Female From Cattle Evening." + blurb +
     three icon rows ("Set dry signs spirit a kind First shall them.",
     "He two face one moved dominion man you're likeness", "Sea forth
     fill have divide be dominion from life").
  8. Blog: "Read Our Latest News" + three post cards (category, date,
     title, comments count).
  9. Brands: five-name client strip (Hexlab / Vantage / Northwind /
     Pixelcraft / Orbital).
  10. Footer (`#contact`): About Us / Contact Info / Important Link /
      Newsletter columns + social icons (GitHub, X, LinkedIn) + copyright
      - Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Primary **pink/rose `#f84b67`** (buttons, accents, headings; full
    50–900 scale redeclared in the app's `@theme` after the shared
    `tokens.css` import so the shared indigo never leaks — the build test
    asserts that) with **yellow `#f8b600`** accent.
  - Dark sections **`#1d1d1d`** (`ink`) / **`#2a2a2a`** (`coal`); light
    sections **`#f9f9ff`** (`paper`) / **`#f0e9ff`** (`mist`); muted body
    text **`#888888`** (`body`).
  - Secondary accent: cyan **`#4cd3e3`** (declared `@theme static` so it
    ships in the built CSS even though no class references it).
  - Font: **"Poppins"** (Google Fonts `<link>` in `index.astro`).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/upswing-<n>/<w>/<h>`); lucide icons inlined as SVG
  geometry (static `Icon.astro` with paths/circles/rects, inline paths
  inside islands); forms prevent default (no backend); no assets copied.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Upswing",
anchor links to the page's sections, a "Sign Up" button, and a dark-mode
toggle button. The navbar SHALL be a React island (`client:load`) because it
owns the dark-mode flip.

#### Scenario: Navbar content

- **GIVEN** the Upswing page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Upswing" and links to Home, Features, Pricing, and Contact
- **AND** the navbar SHALL show a "Sign Up" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed when the island unmounts

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and a
"Begin Free Trial" button, as static `.astro` markup.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Build a better business & faster"
  with "& faster" in the primary pink
- **AND** it SHALL show a supporting blurb and a "Begin Free Trial" button linking to `#pricing`
- **AND** it SHALL show a seeded dashboard photo

### Requirement: Services section

The system SHALL render a services section with three cards: "Unique
Design", "Business Solution", and "Customer Support", each with a lucide
icon (Lightbulb, Briefcase, Headset geometry), a blurb and a "Read More"
link.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show cards titled "Unique Design", "Business Solution", and "Customer Support" each with a "Read More" link

### Requirement: About/features section

The system SHALL render a features section with six tiles: "Cloud
Compatibility", "On Time Delivery", "Easy to Use", "Mobile Application",
"Add New Project", and "Generating Leads", each with a lucide icon.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show tiles titled "Cloud Compatibility", "On Time Delivery", "Easy to Use", "Mobile Application", "Add New Project", and "Generating Leads"

### Requirement: Pricing section

The system SHALL render a pricing section with a heading and four plans,
each with a price, a six-item feature list and a "Purchase Now" button.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Our Pricing Plan"
- **AND** it SHALL show a "Standard" plan at $25/month with a feature list and a purchase button
- **AND** it SHALL show the "Business" ($35), "Premium" ($45) and "Ultimate" ($55) plans

### Requirement: Feature band

The system SHALL render a dark feature band with a heading, a blurb, and
two feature rows.

#### Scenario: Feature band content

- **GIVEN** the page is rendered
- **WHEN** the feature band is displayed
- **THEN** it SHALL contain a heading "Easy to Use Mobile Application"
- **AND** it SHALL show "Add New Project" and "Generating Leads" rows with blurbs

### Requirement: Stats split

The system SHALL render a stats split section with an image, a heading, a
blurb, and three icon rows.

#### Scenario: Stats split content

- **GIVEN** the page is rendered
- **WHEN** the stats split is displayed
- **THEN** it SHALL contain the heading "Form Female From Cattle Evening."
- **AND** it SHALL show three icon rows with labels

### Requirement: Blog section

The system SHALL render a blog section with a heading and three post cards,
each with a category, a date, and a title.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Read Our Latest News"
- **AND** it SHALL show three post cards with category, date, and title

### Requirement: Brands strip

The system SHALL render a strip of five client logo tiles between the blog
and the footer.

#### Scenario: Brands content

- **GIVEN** the page is rendered
- **WHEN** the brands strip is displayed
- **THEN** it SHALL show five client logo tiles (Hexlab, Vantage, Northwind, Pixelcraft, Orbital)

### Requirement: Footer

The system SHALL render a footer with link columns, contact info, social
links, a newsletter form and a copyright line, as static `.astro` markup —
except the newsletter form, which SHALL be a React island (`client:load`)
because it holds a controlled input.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the columns "About Us", "Contact Info", "Important Link", and "Newsletter"
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a copyright line naming Upswing with the build year

#### Scenario: Newsletter form

- **GIVEN** the newsletter form is rendered
- **WHEN** the user types an email and submits
- **THEN** the typed value SHALL stay in the controlled input
- **AND** submitting SHALL NOT reload the page

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark, banner/contentinfo landmarks, and a document title.

#### Scenario: Full page render

- **GIVEN** the Upswing page is built
- **WHEN** the page loads
- **THEN** the navbar SHALL sit in a `header`, all sections SHALL sit in `main`, and the footer SHALL be a `footer`
- **AND** the document title SHALL be "Upswing — App Landing Template"
- **AND** the page SHALL show the "Easy to Use Mobile Application" feature band and the "Read Our Latest News" blog heading

### Requirement: Island budget

The system SHALL ship exactly two React islands — Navbar (dark flip) and
Newsletter (controlled form) — all `client:load`; every other band SHALL be
static `.astro` markup.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly two `<astro-island>` elements, all `client="load"`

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
`apps/upswing/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/upswing/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification strategy

- **Island tests (Vitest + Testing Library, jsdom):**
  - `src/components/Navbar.test.tsx` — brand, four anchors, Sign Up, dark
    toggle flips `.dark` on `<html>` and removes it on unmount.
  - `src/components/NewsletterForm.test.tsx` — required email field,
    controlled value, submit prevented (no reload).
- **Build-output test (`src/build-output.test.ts`):** asserts the exported
  `dist/index.html` — title, landmarks, every section's copy, seeded picsum
  URLs, lucide geometry, the footer credit, exactly 2 `client="load"`
  islands, and the app's tokens/fonts in the built stylesheet (indigo
  `#4f46e5` absent, pink `#f84b67` present, `@theme static` accents
  present).
- `.astro` files are excluded from coverage (the provider cannot instrument
  them) and are verified by `npx astro check` plus the build-output test —
  see `docs/verification.md`.

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Upswing" and links to Home, Features, Pricing, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Build a better business & faster"
- [x] Services section — it SHALL show cards titled "Unique Design", "Business Solution", and "Customer Support"
- [x] About/features section — it SHALL show the six feature tiles
- [x] Pricing section — it SHALL contain a heading "Our Pricing Plan" and all four plans
- [x] Feature band — it SHALL contain a heading "Easy to Use Mobile Application"
- [x] Stats split — it SHALL contain the heading "Form Female From Cattle Evening."
- [x] Blog section — it SHALL contain a heading "Read Our Latest News"
- [x] Brands strip — it SHALL show five client tiles
- [x] Footer — it SHALL show four columns, socials and a copyright line
- [x] Page composition — header / main / footer landmarks and the document title
- [x] Island budget — exactly two `client="load"` islands in the built HTML
