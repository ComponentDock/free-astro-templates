# Template: Trellis (Architecture Portfolio Template)

## Purpose

Trellis is a single-page architecture portfolio template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Monarch" website template design (see TEMPLATES.md), built
under the name **Trellis** — reused 1:1 from the React pipeline — with
the monorepo stack: Astro (static output) + Tailwind CSS 4 +
TypeScript, with a React island only where the design genuinely needs
behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Monarch" — architecture portfolio template
  (source: https://colorlib.com/wp/template/monarch/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/trellis` (sections ported copy-for-copy —
  Navbar / Portfolio / Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/monarch/ and the TEMPLATES.md
  screenshot (`monarch-colorlib-template.jpg`) — a centered brand
  header (compass icon + "Trellis" + "Architecture Agency" tagline),
  a dark sticky navbar with six anchor links and a dark-mode toggle,
  a 12-image portfolio grid with a hover search icon, and a footer
  with brand blurb, "Connect with us" socials and three link columns
  above a dark copyright bar.
- **Section order (1:1, from the React port):**
  1. Brand header (`header#home`, `bg-white`): centered compass-icon
     circle + the "Trellis" wordmark with the "Architecture Agency"
     tagline — static `.astro` (`BrandHeader.astro`).
  2. Navbar (`nav[aria-label="Primary"]`, sticky `bg-charcoal` bar):
     the six links Home / About / Services / Portfolio / Blog /
     Contact (desktop, `hidden lg:flex`) — static `.astro`
     (`Navbar.astro`) — plus the interactive subtree as the page's
     **only React island** (`NavControls.tsx`, `client:load`): the
     bordered "Dark mode" ↔ "Light mode" toggle flipping `.dark` on
     `<html>`, the hamburger (`aria-label="Open menu"`), and the
     full-screen mobile menu (`id="mobile-menu"`, all six links,
     closing on the close control or on a link click).
  3. Portfolio (`section#portfolio`, `bg-white`, sr-only h2
     "Portfolio"): twelve cards `trellis-1…12/640/480` (alt
     "Project 1…12", `h-[220px]`, `loading="lazy"`), each dimming on
     hover behind an `absolute inset-0` anchor (`aria-label="View
Project N"`) revealing a 50px `bg-paper` search circle — static
     `.astro` (`Portfolio.astro`).
  4. Footer (`footer#contact`, `bg-white`): brand blurb ("Far far
     away…") + "Connect with us" heading + three 50px social chips
     (X / Facebook / Instagram via `BrandIcon.astro`), then the
     "Navigation" column (Home, Services, Work, About, Blog) and two
     heading-less columns (Press, Blog, Contact, Support, Privacy ·
     Privacy, FAQ, Careers, Procedure, Team) — static `.astro`.
  5. Copyright bar (`bg-charcoal`): `© 2026 Trellis. All rights
reserved.` + "More templates at Component Dock" linking
     `https://www.componentdock.com/`.
- **Tokens (measured from the React port's `src/index.css`):** brand
  sage green `#8db1ab` + `brand-dark #7b9c96` + sage
  `--color-primary-50…900` ramp (`#f4f8f7`→`#3b4f4a`, primary-500 =
  `#8db1ab`, primary-600 = `#7b9c96`) redeclared after the shared
  `tokens.css` (indigo `#4f46e5`/`#6366f1`/`#4338ca`/`#eef2ff`
  asserted absent), ink `#212529`, mist `#6c757d`, paper `#f8f9fa`,
  charcoal `#141b25`, `@theme static` + `@custom-variant dark`,
  **Bootstrap system sans stack on both axes — no Google Fonts link**
  (the original's own stack).
- **Interactivity:** exactly one React island — `NavControls`
  (dark-mode flip + hamburger + mobile menu) with `client:load`.
  Everything else (brand header, desktop nav links, portfolio grid,
  footer columns, copyright bar) is static `.astro` markup with zero
  client JS.

Trellis lives in `apps/trellis` and uses `cn()` from
`packages/ui` in the island.

## Requirements

### Requirement: Brand header

The system SHALL render a centered brand header above the navbar with
the site name "Trellis", an "Architecture Agency" tagline, and a
compass icon.

#### Scenario: Brand header content

- **GIVEN** the Trellis page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the site name "Trellis"
- **AND** it SHALL show the tagline "Architecture Agency"

### Requirement: Navigation bar

The system SHALL render a dark navigation bar with anchor links to the
page's sections and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Trellis page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show links to Home, About, Services,
  Portfolio, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the visitor presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL read "Light mode" while dark and "Dark
  mode" while light

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at any viewport
- **WHEN** the visitor opens the mobile menu
- **THEN** the menu SHALL list every nav link
- **AND** the visitor SHALL be able to close it with the close
  control or by following a link inside it

### Requirement: Portfolio section

The system SHALL render a portfolio section with a grid of twelve
project image cards.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL show twelve project cards, each with a seeded
  project image (alt "Project 1…12") and a search icon link
  (`aria-label="View Project N"`)

### Requirement: Footer

The system SHALL render a footer with a brand blurb, a "Connect with
us" social block, link columns, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand name and blurb
- **AND** it SHALL show a "Connect with us" heading with social links
  (X, Facebook, Instagram)
- **AND** it SHALL show a "Navigation" link column plus two
  additional link columns
- **AND** it SHALL show a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the build has completed
- **WHEN** `dist/index.html` is inspected
- **THEN** the landmarks `header`, `main` and `footer` SHALL each
  appear once, with the brand header + navbar in the banner position,
  the portfolio section in the main landmark, and the footer in the
  contentinfo landmark
- **AND** the document title SHALL be "Trellis — Architecture
  Template"

### Requirement: Island budget

Interactive behaviour SHALL live in exactly one React island —
`NavControls` (dark-mode flip + hamburger + mobile menu) with
`client:load`. Every other band SHALL be static `.astro` markup with
zero client JS.

#### Scenario: One island

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** exactly one ships, with `client="load"`
- **AND** the static bands (brand header, desktop nav links,
  portfolio grid, footer columns, copyright bar) contain no island
  wrappers

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), name every icon-only control with `aria-label`,
mark decorative glyphs `aria-hidden`, and carry descriptive
alternative text on content images (the twelve project covers).

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is rendered
- **WHEN** a screen reader walks the landmarks
- **THEN** one `header`, one `main`, one `footer` and the named
  sections are announced
- **AND** every icon-only control exposes an accessible name and every
  decorative glyph is `aria-hidden`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (binding rule 5). The credit is chrome, not source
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
under `apps/trellis/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name used as an identifier — code,
comments, CSS, markup, metadata and filenames included. Provenance
lives only in this spec, `TEMPLATES.md` and the PR text; where the
source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead. The words
"Trellis", "Architecture" and "Architecture Agency" occur in the
design's own copy (document title, wordmark, tagline) as ordinary
content — never as provenance and never as the source name (the app is
Trellis).

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/trellis/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Deliberate deviations from the reference

- **Placeholder imagery.** Every photograph is a deterministic
  `picsum.photos` seed (`trellis-1…12/640/480`); no asset is
  downloaded.
- **Icons.** lucide geometries (Compass / Search / Menu / X) replace
  the reference's icon subset — inline SVG in the static bands
  (`BrandHeader.astro`, `Portfolio.astro`) and in the React island
  (`NavControls.tsx`); `BrandIcon.astro` carries the three social
  marks.
- **Island split.** The React port ships one `Navbar` component
  holding brand header, links, toggle and menu. Here the brand header
  and the desktop link list are static `.astro` markup (they need no
  behaviour); only the toggle, hamburger and mobile menu — the
  interactive subtree — ship as the `NavControls` island.
- **Document title.** The React port sets `document.title` in a
  `useEffect`; the static page sets the same string in `<head>` — no
  JS needed.
- **Copy.** The React port's copy is ported 1:1 — the design's own
  wording kept as content.
- **Naming and provenance.** The source template's name is never used
  as an identifier in `apps/trellis` — no title, wordmark, heading,
  comment, filename or component name carries it (the app is
  Trellis). The ColorLib provenance lives only here, in
  `TEMPLATES.md` and in the PR text.

## Verification checklist

- [x] Brand header — centered compass icon circle + "Trellis" wordmark with the "Architecture Agency" tagline (static `.astro`)
- [x] Navigation bar — six anchor links on the sticky charcoal bar, dark-mode toggle, hamburger mobile menu with six links closing on link click (React island `NavControls`)
- [x] Portfolio — twelve seeded `trellis-1…12` cards with alt "Project N" and "View Project N" search anchors on `#portfolio`
- [x] Footer — brand blurb, "Connect with us" with X / Facebook / Instagram chips, Navigation + two more link columns, copyright + Component Dock credit
- [x] Page composition — header/main/footer landmarks, title "Trellis — Architecture Template", Bootstrap system stack with no Google Fonts link
- [x] Island budget — exactly one `astro-island` element (`client="load"`): NavControls
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
