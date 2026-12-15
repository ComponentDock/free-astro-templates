# Template: Abode (Architecture Template)

## Purpose

Abode is a single-page architecture landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Belara" website template design (see TEMPLATES.md), built under the
name **Abode** — reused 1:1 from the React pipeline — with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with React
islands only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Belara" — architecture template
  (source: https://colorlib.com/wp/template/belara/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/abode` (sections ported copy-for-copy —
  Navbar / Hero / About / Services / Projects / WhyUs / Footer /
  BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/belara/ and the TEMPLATES.md
  screenshot (`belara-colorlib-template.jpg`).
- **Section order (1:1, from the React port):**
  1. Navbar (sticky, `bg-white/95`): site name "Abode." (the dot in
     the brand gold) linking to `#home`; six section links Home /
     About / Services / Projects / Why Us / Contact (hidden below
     `lg`); the "Dark mode" ↔ "Light mode" toggle; and a hamburger
     that opens a full-screen mobile menu (same links, closes on link
     click) — React island.
  2. Hero (`#home`, `bg-coal` full-bleed photo): the location kicker
     "Salt Lake City, United States", level-1 heading "Homeownership
     never looked so affordable", and the square gold "Play Reel"
     button with the filled lucide Play glyph.
  3. About (`#about`, `bg-paper`): the seeded photo with the offset
     gold square (`-bottom-4 -right-4 h-28 w-28`), kicker "Who We Are"
     - rule, heading "About Us", blurb, and the outlined "Learn More"
       button (gold border, fills on hover) with the ArrowRight glyph.
  4. Services (`#services`, `bg-lavender`): centered kicker "Our
     Expertise" → heading "What We Do?", three white cards (Commercial
     Architecture Design / Residential Architecture Design /
     Architecture Design) each with a lucide glyph (Building2, Home,
     Ruler) in a `bg-brand/10` circle.
  5. Projects (`#projects`, white): kicker "Featured Work" → heading
     "Projects", the seeded featured photo and the "Casa la perla
     nera residential interior design" blurb with the outlined
     "Learn More" button.
  6. Why Us (`#why-us`, `bg-cream`): kicker "Why Abode" → heading
     "Curating a workplace that inspires all of us" + blurb, and three
     reason rows (People first / Timely delivery / Sustainable
     materials) with lucide Award / Clock / Leaf glyphs in
     `bg-royal` circles.
  7. Footer (`#contact`, `bg-coal`): "Abode." wordmark + blurb, the
     Quick Links / Services columns, the Newsletter form (React
     island: controlled input, submit clears it), Facebook / X /
     LinkedIn circles, `© 2026 Abode. All rights reserved.` and the
     Component Dock credit.
- **Design tokens (carried over from the React port's `index.css`):**
  primary **gold `#d6a04c`** (hover `#b98a3c`), secondary **royal
  `#415094`**, dark text **ink `#222222`**, **mist `#999999`** body
  text, light backgrounds **paper `#f9f9ff`**, **lavender `#f0e9ff`**,
  **cream `#e9e3d9`**, footer/hero base **coal `#10142a`**, full gold
  primary ramp `#fdf8ef` → `#5a3d20`, fonts **Questrial** (display) +
  **Cabin** (body) via Google Fonts, and class-based dark mode
  (`@custom-variant dark`, `.dark` on `<html>`, flipped by the Navbar
  island).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/abode-<n>/<w>/<h>` — the seeds carry the
  recreation's own name, keeping the source slug out of the app);
  icons → lucide geometries inlined as SVG (`Icon.astro` for static
  bands, inline `<svg>` in the Navbar island) + inline SVG brand icons
  (`BrandIcon.astro`); forms prevent default (no backend); no assets
  copied.

Abode lives in `apps/abode`. Static `.astro` bands inline the
equivalent markup of the shared `packages/ui` components (Button,
Card) — the class sets were resolved with the real `tailwind-merge`,
exactly as React's `cn()` resolves them; the islands use the shared
`Button` where the React port does.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Abode", anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Abode page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Abode" and links to
  Home, About, Services, Projects, Why Us, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the hamburger button
- **THEN** a full-screen mobile menu SHALL open with the same six
  section links
- **AND** pressing a link or the close button SHALL close it

### Requirement: Hero section

The system SHALL render a full-width hero with a headline and a
"Play Reel" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Homeownership never
  looked so affordable"
- **AND** it SHALL show the location label "Salt Lake City, United
  States" and a "Play Reel" button
- **AND** it SHALL show a seeded placeholder photo behind the
  headline

### Requirement: About section

The system SHALL render an about section with a heading and a
"Learn More" button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "About Us"
- **AND** it SHALL show a description, a seeded photo with the
  offset gold square, and a "Learn More" button

### Requirement: Services section

The system SHALL render a services section with a heading and at
least three service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "What We Do?"
- **AND** it SHALL show at least three service cards with titles
  (Commercial Architecture Design, Residential Architecture Design,
  Architecture Design) and blurbs

### Requirement: Projects section

The system SHALL render a projects section with a heading and a
featured project.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain a heading "Projects"
- **AND** it SHALL show a featured project image with a title and a
  "Learn More" button

### Requirement: Why Us section

The system SHALL render a "Why Us" section with a heading and
reasons.

#### Scenario: Why Us content

- **GIVEN** the page is rendered
- **WHEN** the why-us section is displayed
- **THEN** it SHALL contain a heading "Curating a workplace that
  inspires all of us"
- **AND** it SHALL show at least two reason items

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter
form, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Quick Links, Services) and a
  newsletter form
- **AND** it SHALL show social links (Facebook, X, LinkedIn)

#### Scenario: Newsletter form

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user submits an email address
- **THEN** the input SHALL be cleared without navigating

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Abode app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the
  contentinfo landmark
- **AND** the document title SHALL be "Abode — Architecture Template"

### Requirement: Island budget

The page SHALL ship exactly two React islands — `Navbar` (dark flip

- mobile menu) and `SubscribeForm` (controlled newsletter input,
  clear on submit), both `client:load`. Every other band SHALL be
  static `.astro` markup.

#### Scenario: Two islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** there SHALL be exactly two
- **AND** each SHALL carry `client="load"`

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
file under `apps/abode/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the PR; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/abode/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a
  URL pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Abode." + Home/About/Services/Projects/Why Us/Contact links + dark toggle + mobile menu (React island)
- [x] Hero section — "Salt Lake City, United States" kicker, level-1 "Homeownership never looked so affordable", "Play Reel" button, seeded photo
- [x] About section — "About Us" heading, seeded photo with the offset gold square, blurb, "Learn More" button
- [x] Services section — "What We Do?" + Commercial Architecture Design / Residential Architecture Design / Architecture Design with lucide glyphs
- [x] Projects section — "Projects" heading, "Casa la perla nera residential interior design" featured project with seeded photo
- [x] Why Us section — "Curating a workplace that inspires all of us" + People first / Timely delivery / Sustainable materials rows
- [x] Footer — Quick Links / Services columns, Newsletter form (island), Facebook/X/LinkedIn circles, `© 2026 Abode. All rights reserved.`
- [x] Page composition — banner/main/contentinfo landmarks, title "Abode — Architecture Template", Questrial + Cabin via Google Fonts
- [x] Island budget — exactly two `astro-island` (`client="load"`): Navbar, SubscribeForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
