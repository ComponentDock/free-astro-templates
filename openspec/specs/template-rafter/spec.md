# Template: Rafter (Architecture Template)

## Purpose

Rafter is a single-page architecture & furniture landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Woodrox" website template (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with React islands only where the design needs
behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Woodrox" — architecture template
  (source: https://colorlib.com/wp/template/woodrox/).
- **Primary reference for this port:** the React recreation at
  `/root/free-react-templates/apps/rafter` — it already implemented the
  design faithfully, so this app ports it section-for-section (layout,
  copy, colours, fonts, responsive behaviour). The live preview
  (https://preview.colorlib.com/theme/woodrox/) and the TEMPLATES.md
  screenshot (`woodrox-free-template.jpg`) are secondary references.
- **Section order (1:1):**
  1. Navbar (React island): "Rafter" wordmark (yellow "R" tile) + five
     links (Home, About, Projects, Blog, Contact) + Moon/Sun dark-mode
     toggle + hamburger menu.
  2. Hero (static): full-width photo hero — "Architecture & Interiors"
     eyebrow, h1 "Precise concept design for stylish living", blurb,
     "Get Started" CTA → `#projects`.
  3. Furniture (static): "Our furniture" eyebrow, heading "Most Popular
     Furnitures", three "Green Butter Sofa" cards.
  4. Projects (static): "Our projects" eyebrow, heading "Alex Complex
     for esidence", four captioned gallery cards → `#contact`.
  5. Features (static): "Why choose us" eyebrow, heading "Some Features
     that Made us Unique", six cards (Expert Technicians, Professional
     Service, Great Support, Technical Skills, Highly Recommended,
     Positive Reviews) with yellow icon chips.
  6. Blog (static): "Our blog" eyebrow, heading "Recent Posts from our
     blog", three post cards (Travel / 31st January, 2018 / Low Cost
     Advertising) each with a "Read Details" button.
  7. Footer (static): brand block + blurb + four socials (X, Facebook,
     LinkedIn, Instagram), "Newsletter" column with a `mailto:` link,
     "Quick Links" nav, copyright line + Component Dock credit.
- **Design tokens extracted from the reference stylesheet (via the React
  port's `index.css`):**
  - Primary **yellow `#faba00`** (buttons, accents); hover
    `#d89f00`; accent `#ffc93c`.
  - Dark `#222222` (headings, charcoal hero/footer); body text
    `#777777`; light surface `#f9f9ff`.
  - Fonts: **"Roboto"** (body) + **"Heebo"** (display), Google Fonts
    link in the page head.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/rafter-<n>/<w>/<h>`, 11 images, none lazy — the
  React port ships no `loading` attributes); icons → lucide geometries
  inlined as SVG (Wrench, BadgeCheck, Headphones, GraduationCap, Star,
  ThumbsUp, Mail); Montserrat-replacement webfonts via Google Fonts
  `<link>`; yellow primary in `@theme static`; repo-standard dark-mode
  toggle + Component Dock footer chrome. No source assets copied.

Rafter lives in `apps/rafter`. Interactive behaviour ships as exactly
**one React island** (`Navbar` — dark flip + hamburger + mobile menu,
`client:load`); every other section is static `.astro` markup importing
nothing but markup. Islands may use shared React components from
`packages/ui` (`ButtonLink`, `cn`); static pages render the same class
sets as plain anchors.

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                                                                        |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#faba00` | live sheet paints it ×50 — `background` on `.header_area .navbar .nav .nav-item.submenu ul .nav-item:hover .nav-link`; style.css (66,690 B, sha256 6066da362eac) · <https://preview.colorlib.com/theme/woodrox/> |
| Surface (measured)          | `#f8b600` | paints it ×19 — `background` on `.genric-btn.primary`; style.css (66,690 B, sha256 6066da362eac) · <https://preview.colorlib.com/theme/woodrox/>                                                                 |

Recorded so the palette is machine-readable: the prep already states
this colour in its design notes, and this row carries the same value
with the live-sheet evidence. The port's own `@theme static` scale uses
the React port's values (`brand #faba00`, `brand-dark #d89f00`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Rafter",
anchor links to the page's sections, a dark-mode toggle button, and a
mobile menu. The navbar ships as a React island (`client:load`) because
it owns state (dark-mode class + menu open/close).

#### Scenario: Navbar content

- **GIVEN** the Rafter page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Rafter" and links to Home, About, Projects, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the menu button
- **THEN** a mobile menu SHALL open with the same section links
- **AND** the user SHALL be able to close it (close control or link click)

### Requirement: Hero section

The system SHALL render a full-width hero with a headline and a "Get
Started" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Precise concept design for stylish living"
- **AND** it SHALL show a "Get Started" link to `#projects`

### Requirement: Furniture section

The system SHALL render a furniture section with a heading and product
cards.

#### Scenario: Furniture content

- **GIVEN** the page is rendered
- **WHEN** the furniture section is displayed
- **THEN** it SHALL contain a heading "Most Popular Furnitures"
- **AND** it SHALL show at least three product cards with images and titles

### Requirement: Projects section

The system SHALL render a projects section with a project gallery.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL show at least three project images with captions
- **AND** each project card SHALL link to `#contact`

### Requirement: Features section

The system SHALL render a features section with a heading and six feature
cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Some Features that Made us Unique"
- **AND** it SHALL show six feature cards with titles and descriptions

### Requirement: Blog section

The system SHALL render a blog section with post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Recent Posts from our blog"
- **AND** it SHALL show at least three post cards with category, date, and a "Read Details" link

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a "Newsletter" heading with a `mailto:` link, a "Quick Links" nav, and a copyright line
- **AND** it SHALL show social links (X, Facebook, LinkedIn, Instagram)

### Requirement: Static-first page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title, shipping exactly one React island —
the Navbar (`client:load`). Every other section SHALL be static
`.astro` markup that ships no client JavaScript.

#### Scenario: Full page render

- **GIVEN** the Rafter app is built
- **WHEN** the exported `dist/index.html` is inspected
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Rafter — Architecture Template"
- **AND** the page SHALL contain exactly one `astro-island` with `client="load"`

#### Scenario: Static sections ship as HTML

- **GIVEN** the built page
- **WHEN** the hero, furniture, projects, features and blog sections are inspected
- **THEN** they SHALL be plain HTML elements (no island wrapper) with their seeded photos inlined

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
under `apps/rafter/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/rafter/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Rafter" and links to Home, About, Projects, Blog, and Contact, plus the dark-mode toggle and mobile menu (island test)
- [x] Hero section — it SHALL contain a level-1 heading and a "Get Started" link
- [x] Furniture section — it SHALL contain a heading "Most Popular Furnitures" and three product cards
- [x] Projects section — it SHALL show four project images with captions linking to `#contact`
- [x] Features section — it SHALL contain a heading "Some Features that Made us Unique" and six feature cards
- [x] Blog section — it SHALL contain a heading "Recent Posts from our blog" and three post cards with a "Read Details" link
- [x] Footer — it SHALL show the Newsletter/Quick Links columns and a copyright line with four socials
- [x] Static-first page composition — one island (`Navbar`, `client:load`), all other sections static HTML, title "Rafter — Architecture Template" (build-output test)
- [x] Design tokens — yellow `#faba00` brand scale and the Roboto/Heebo font axes ship in the built stylesheet (build-output test)
