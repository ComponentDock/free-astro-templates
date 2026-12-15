# Template: Elevation (Architecture Template)

## Purpose

Elevation is a single-page architecture landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Buildarch" website template design (see TEMPLATES.md), built under the
name **Elevation** — reused 1:1 from the React pipeline — with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript,
with React islands only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Buildarch" — architecture template
  (source: https://colorlib.com/wp/template/buildarch/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/elevation` (sections ported copy-for-copy —
  Navbar / Hero / Concept / Features / FunFacts / Testimonials /
  Projects / ClientsLogo / Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/buildarch/ and the TEMPLATES.md
  screenshot (`buildarch-free-template.jpg`).
- **Section order (1:1, from the React port):**
  1. Navbar (absolute over the hero, transparent): site name
     "Elevation." (the dot in the brand lime) linking to `#home`; five
     section links Home / About Us / Services / Projects / Contact
     (hidden below `lg`); the "Dark mode" ↔ "Light mode" toggle; and a
     hamburger that opens a full-screen `bg-coal` mobile menu (same
     links, closes on link click) — React island.
  2. Hero (`#home`, `bg-coal` full-bleed skyline photo): a centered
     white content box with the offset white frame
     (`-bottom-5 -right-5 border-4 border-white`), level-1 heading
     "Precise Concept", the blurb, and the lime "Get Started" button.
  3. Concept (`#about`): the seeded photo on the left, the black
     (`bg-ink`) panel on the right with the heading "Precise Concept
     Design for Stylish Living", blurb and the lime "More About Us"
     button.
  4. Features (`#services`): three "Architecture" items with the lucide
     Building2 glyph (stroke 1.5, `text-brand`) beside the seeded
     detail photo.
  5. Fun Facts (`bg-paper`): the "CAREER OVERVIEW" eyebrow, heading
     "Quick Facts" and the four counters 596 / 552 / 1009 / 435.
  6. Testimonials (`bg-coal`, photo backdrop at `opacity-40`): the
     white card with the seeded avatar, the Fanny Spencer quote, and
     the 4.5-star rating (four filled Stars + one StarHalf in
     `text-sun`).
  7. Projects (`#projects`): the "CAREER OVERVIEW" eyebrow, heading
     "Recent Projects" and the four-image gallery with a hover
     overlay and the Maximize2 expand link.
  8. Clients Logo strip: four client names (Vertex & Co, Arcform
     Studio, Skyline Works, Granite Group).
  9. Footer (`#contact`, `bg-coal`): the centered "Newsletter"
     heading + blurb, the newsletter form (React island: controlled
     input, submit clears it), Facebook / X / LinkedIn / Instagram
     circles, `© 2026 Elevation. All rights reserved.` and the
     Component Dock credit.
- **Design tokens (carried over from the React port's `index.css`):**
  primary **lime `#a7cb00`** (hover `#8fae00`), secondary **sun
  `#f8b600`** (star rating), dark text **ink `#000000`**, **mist
  `#777777`** body text, light background **paper `#f9f9ff`**,
  footer/hero base **coal `#000410`**, full lime primary ramp
  `#fbfee6` → `#48570c`, fonts **Roboto** (body + headings) +
  **Heebo** (display) via Google Fonts, and class-based dark mode
  (`@custom-variant dark`, `.dark` on `<html>`, flipped by the Navbar
  island).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/elevation-<n>/<w>/<h>` — the seeds carry the
  recreation's own name, keeping the source slug out of the app);
  icons → lucide geometries inlined as SVG (`Icon.astro` for static
  bands, inline `<svg>` in the Navbar island) + inline SVG brand icons
  (`BrandIcon.astro`); forms prevent default (no backend); no assets
  copied.

Elevation lives in `apps/elevation`. Static `.astro` bands inline the
equivalent markup of the shared `packages/ui` components (Button,
ButtonLink) — the class sets were resolved with the real
`tailwind-merge`, exactly as React's `cn()` resolves them; the islands
use the shared `Button` where the React port does.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Elevation", anchor links to the page's sections, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Elevation page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Elevation" and links
  to Home, About Us, Services, Projects, and Contact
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
- **THEN** a full-screen mobile menu SHALL open with the same five
  section links
- **AND** pressing a link or the close button SHALL close it

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb,
and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Precise Concept"
- **AND** it SHALL show a blurb and a "Get Started" button
- **AND** it SHALL show a seeded placeholder photo behind a centered
  white content box with an offset white frame

### Requirement: Concept section

The system SHALL render a concept section with an image and a text
panel containing a heading, a blurb, and a "More About Us" button.

#### Scenario: Concept content

- **GIVEN** the page is rendered
- **WHEN** the concept section is displayed
- **THEN** it SHALL show a heading "Precise Concept Design for Stylish
  Living"
- **AND** it SHALL show a blurb and a "More About Us" button

### Requirement: Features section

The system SHALL render a features section with at least three feature
items, each with an icon, a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show at least three items titled "Architecture"
- **AND** each item SHALL have a blurb

### Requirement: Fun facts section

The system SHALL render a fun facts band with a section title and at
least four stat counters.

#### Scenario: Fun facts content

- **GIVEN** the page is rendered
- **WHEN** the fun facts section is displayed
- **THEN** it SHALL show the heading "Quick Facts"
- **AND** it SHALL show counters 596, 552, 1009, and 435 with labels

### Requirement: Testimonials section

The system SHALL render a testimonial section with a quote, a star
rating, and an author.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonial section is displayed
- **THEN** it SHALL show a quote and an author name "Fanny Spencer"
- **AND** it SHALL show a 4.5-out-of-5 star rating

### Requirement: Projects section

The system SHALL render a projects section with a heading and a
project gallery.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain a heading "Recent Projects"
- **AND** it SHALL show at least three project images

### Requirement: Clients logo strip

The system SHALL render a client logo strip with at least four client
names.

#### Scenario: Clients logo content

- **GIVEN** the page is rendered
- **WHEN** the clients logo section is displayed
- **THEN** it SHALL show at least four client names

### Requirement: Footer

The system SHALL render a footer with a newsletter form, social links,
and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a newsletter heading, an email input, and a
  subscribe button
- **AND** it SHALL show social links (Facebook, X, LinkedIn,
  Instagram) and a copyright line

#### Scenario: Newsletter form

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user submits an email address
- **THEN** the input SHALL be cleared without navigating

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Elevation app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the
  contentinfo landmark
- **AND** the document title SHALL be "Elevation — Architecture
  Template"

### Requirement: Island budget

The page SHALL ship exactly two React islands — `Navbar` (dark flip +
mobile menu) and `SubscribeForm` (controlled newsletter input, clear
on submit), both `client:load`. Every other band SHALL be static
`.astro` markup.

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
file under `apps/elevation/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the PR; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/elevation/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a
  URL pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Elevation." + Home/About Us/Services/Projects/Contact links + dark toggle + mobile menu (React island)
- [x] Hero — level-1 "Precise Concept", blurb, "Get Started" button, skyline photo behind the white box with the offset frame
- [x] Concept — "Precise Concept Design for Stylish Living" heading, seeded photo, `bg-ink` panel, "More About Us" button
- [x] Features — three "Architecture" items with the Building2 glyph (stroke 1.5) + seeded detail photo
- [x] Fun facts — "CAREER OVERVIEW" / "Quick Facts" + counters 596 / 552 / 1009 / 435
- [x] Testimonials — Fanny Spencer quote, seeded avatar, 4.5-star rating (4 Star + 1 StarHalf in `text-sun`)
- [x] Projects — "Recent Projects" + four seeded gallery images with Maximize2 hover links
- [x] Clients logo strip — Vertex & Co / Arcform Studio / Skyline Works / Granite Group
- [x] Footer — Newsletter heading + island form, Facebook/X/LinkedIn/Instagram circles, `© 2026 Elevation. All rights reserved.`
- [x] Page composition — banner/main/contentinfo landmarks, title "Elevation — Architecture Template", Roboto + Heebo via Google Fonts
- [x] Island budget — exactly two `astro-island` (`client="load"`): Navbar, SubscribeForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
