# Template: Gable (Architecture Template)

## Purpose

Gable is a single-page architecture landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Kd" website template design (see TEMPLATES.md), built under the name
**Gable** — reused 1:1 from the React pipeline — with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript, with React islands
only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Kd" — free architecture website template
  (source: https://colorlib.com/wp/template/kd/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/gable` (sections ported copy-for-copy —
  Navbar / Hero / About / Projects / Footer / SubscribeForm /
  BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/kd/ and the TEMPLATES.md screenshot
  (`kd-free-template.jpg`) — white sticky header with a gold-accented
  wordmark, a right-aligned text hero on a light band, a photo-backed
  about band with stat counters and feature cards, a white project
  gallery, and a black footer with a newsletter form.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky, `bg-white/95 backdrop-blur`): the "Gable." wordmark
     linking to `#home`; the primary nav Home / About / Services /
     Projects / Blog / Contact (hidden below `lg`); the bordered gold
     "Dark mode" ↔ "Light mode" toggle; a hamburger that opens a
     full-screen mobile menu (closes on link click) — React island.
  2. Hero (`#home`, `bg-paper`): the "Gable Architecture Studio" eyebrow,
     the single level-1 heading "Architects with need a different design",
     and the "Far far away, behind the word mountains…" supporting
     paragraph in a right-aligned column (`ml-auto max-w-3xl`) — no photo,
     no CTA (matching the React port).
  3. About (`#about`, white): a full-bleed seeded photo
     (`gable-1/1600/700`) behind a `bg-black/70` panel carrying the "Who
     we are" eyebrow, the "About Gable Architecture" heading and one
     supporting sentence; then the `bg-paper` counter strip — 18 Years of
     Experienced / 351 Happy Clients / 564 Finished Projects / 300
     Working Days; then three feature cards — Perfectly Design /
     Carefully Planned / Smartly Execute — each with a brand lucide
     glyph (Lightbulb / Compass / Layers) rendered by `Icon.astro` and
     the shared blurb.
  4. Projects (`#projects`, white): the "Selected work" eyebrow, the
     "Our Projects" heading, a gold "View All Projects" pill link
     targeting `#contact` with the ArrowRight glyph, and six cards —
     Home Interior Design / Office Interior Design / Apartment Design /
     Dining Table / Workspace Design / Lounge Design — each a seeded
     photo (`gable-2…7/600/450`) over an "Interior Architecture" caption
     line.
  5. Footer (`#contact`, `bg-coal`): the About column with blurb and
     four social circles via `BrandIcon.astro`, the Navigation column
     (six section links), the Archives column (January 2026 / December
     2025 / November 2025), the "Have a Questions?" column with the
     controlled subscribe form (React island), then
     `© 2026 Gable. All rights reserved.` and the Component Dock credit.
- **Tokens (measured from the React port's `src/index.css`):** brand
  gold `#ccb78f` + `brand-dark #b59a68` + gold
  `--color-primary-50…900` ramp redeclared after the shared
  `tokens.css` (indigo `#4f46e5`/`#6366f1`/`#4338ca`/`#eef2ff` asserted
  absent), ink `#212529`, mist `#6c757d`, paper `#f8f9fa`, coal
  `#000000`, `@theme static` + `@custom-variant dark`, Poppins (300–700,
  body) + Work Sans (400–800, display) via one Google Fonts link
  (shared Inter pruned).
- **Interactivity:** exactly two React islands — `Navbar` (dark-mode
  flip + mobile menu) and `SubscribeForm` (the footer's controlled
  newsletter input) — both `client:load`. Every other band is static
  `.astro` markup with zero client JS.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Gable",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Gable page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Gable" and links to Home,
  About, Services, Projects, Blog and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the visitor presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL read "Light mode" while dark and "Dark mode"
  while light

#### Scenario: Visitor opens and closes the mobile menu

- **GIVEN** the navbar is rendered at any viewport
- **WHEN** the visitor activates the menu control
- **THEN** a mobile navigation panel named "Mobile menu" lists the same
  six links
- **AND** activating the close control or following a link inside it
  removes the panel again

### Requirement: Hero section

The system SHALL render a full-width hero with a headline and supporting
copy.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero (`#home`) is displayed
- **THEN** it SHALL contain the only level-1 heading on the page
  "Architects with need a different design" under the "Gable
  Architecture Studio" eyebrow
- **AND** it SHALL show the "Far far away, behind the word mountains…"
  supporting paragraph in a right-aligned column

### Requirement: About section

The system SHALL render an about section with a photo-backed heading
band, a stat counter strip and three feature cards.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section (`#about`) is displayed
- **THEN** it SHALL contain the eyebrow "Who we are" and the heading
  "About Gable Architecture" over a seeded full-bleed photo under a
  `bg-black/70` panel
- **AND** it SHALL show four counters (18 Years of Experienced, 351
  Happy Clients, 564 Finished Projects, 300 Working Days) and three
  feature cards — Perfectly Design, Carefully Planned, Smartly Execute —
  each with a brand lucide glyph (Lightbulb / Compass / Layers) and a
  blurb

### Requirement: Projects section

The system SHALL render a projects section with a heading, a "View All
Projects" call to action and a six-card gallery.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section (`#projects`) is displayed
- **THEN** it SHALL contain the eyebrow "Selected work" and the heading
  "Our Projects"
- **AND** it SHALL show six cards titled Home Interior Design, Office
  Interior Design, Apartment Design, Dining Table, Workspace Design and
  Lounge Design, each a seeded photo over an "Interior Architecture"
  caption line
- **AND** it SHALL show a "View All Projects" link targeting `#contact`
  with the ArrowRight glyph

### Requirement: Footer

The system SHALL render a footer (`#contact`) with link columns, a
newsletter form, social links and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the columns About, Navigation, Archives and
  "Have a Questions?" with their copy
- **AND** the newsletter form SHALL expose a labelled e-mail input and a
  Subscribe control
- **AND** four social links (Facebook, X, LinkedIn, Instagram) SHALL be
  present alongside the navigation list
- **AND** the copyright line SHALL read "© 2026 Gable. All rights
  reserved."

#### Scenario: Newsletter subscribe behaviour

- **GIVEN** the footer's subscribe form is rendered
- **WHEN** the visitor types an address and submits
- **THEN** the controlled input SHALL clear
- **AND** the page SHALL NOT navigate away

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the build has completed
- **WHEN** `dist/index.html` is inspected
- **THEN** the landmarks `header`, `main` and `footer` SHALL each appear
  once and the sections SHALL sit in the reference order Hero → About →
  Projects
- **AND** the document title SHALL be "Gable — Architecture Template"
  and exactly one `h1`, two `h2` and thirteen `h3` elements SHALL ship
  across three `section` elements

### Requirement: Island budget

Interactive behaviour SHALL live in exactly two React islands — `Navbar`
(dark-mode flip + mobile menu) and `SubscribeForm` (controlled
newsletter input) — both with `client:load`. Every other band SHALL be
static `.astro` markup with zero client JS.

#### Scenario: Two islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** exactly two ship, each with `client="load"`
- **AND** the static bands (hero, about, projects, footer columns)
  contain no island wrappers beyond the subscribe form

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), name every icon-only control with `aria-label`, and
mark decorative imagery `aria-hidden` with descriptive alternative text
on content images (the gallery covers are decorative: each card's title
and caption sit beside them, so they ship empty alt text as in the
React port).

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is rendered
- **WHEN** a screen reader walks the landmarks
- **THEN** one `header`, one `main`, one `footer` and the named sections
  are announced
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
under `apps/gable/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name used as an identifier — code,
comments, CSS, markup, metadata and filenames included. Provenance
lives only in this spec, `TEMPLATES.md` and the PR text; where the
source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead. The words
"Interior" and "Architecture" occur in the design's own copy (project
titles, headings) as ordinary content — never as provenance and never
as the app's name (the app is Gable).

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/gable/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Deliberate deviations from the reference

- **Placeholder imagery.** Every photograph is a deterministic
  `picsum.photos` seed (`gable-1` for the about backdrop,
  `gable-2…7` for the gallery); no asset is downloaded.
- **Icons.** lucide geometries (Menu / X / Lightbulb / Compass / Layers /
  ArrowRight) replace the reference's icon subset — inline SVG in the
  Navbar island, `Icon.astro` in static bands, `BrandIcon.astro` for the
  four social marks.
- **Newsletter form.** The React port's footer-local controlled input
  becomes the `SubscribeForm` island: clearing the field on submit is
  behaviour static markup cannot provide, so the footer pays for exactly
  one more `client:load` island; everything else in the footer is
  static.
- **Document title.** The React port sets `document.title` in a
  `useEffect`; the static page sets the same string in `<head>` — no JS
  needed.
- **Copy.** The React port's copy is ported 1:1 — lorem ipsum kept as
  content-type filler.
- **Naming and provenance.** The source template's name is never used
  as an identifier in `apps/gable` — no title, wordmark, heading,
  comment, filename or component name carries it (the app is Gable).
  The ColorLib provenance lives only here, in `TEMPLATES.md` and in the
  PR text.

## Verification checklist

- [x] Navbar — "Gable." wordmark, Home/About/Services/Projects/Blog/Contact links, dark-mode toggle, hamburger mobile menu (React island)
- [x] Hero — "Gable Architecture Studio" eyebrow, level-1 "Architects with need a different design", supporting paragraph, right-aligned column on `bg-paper`
- [x] About — `#about` photo band ("Who we are" / "About Gable Architecture"), four counters, three feature cards with Lightbulb/Compass/Layers glyphs
- [x] Projects — "Selected work" / "Our Projects" on `#projects`, six seeded cards with "Interior Architecture" captions, "View All Projects" → `#contact` with ArrowRight
- [x] Footer — `id="contact"`, About / Navigation / Archives / "Have a Questions?" columns, subscribe form island, four social circles, copyright + Component Dock credit
- [x] Page composition — header/main/footer landmarks, title "Gable — Architecture Template", Poppins + Work Sans via Google Fonts, 1 h1 / 2 h2 / 13 h3 / 3 sections
- [x] Island budget — exactly two `astro-island` elements (`client="load"`): Navbar and SubscribeForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
