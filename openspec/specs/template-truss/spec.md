# Template: Truss (Architecture Template)

## Purpose

Truss is a single-page architecture landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Kraft" website template design (see TEMPLATES.md), built under the name
**Truss** — reused 1:1 from the React pipeline — with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript, with React islands
only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Kraft" — free architecture website template
  (source: https://colorlib.com/wp/template/kraft/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/truss` (sections ported copy-for-copy —
  Navbar / Hero / Services / Testimonials / Projects / Footer /
  BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/kraft/ and the TEMPLATES.md
  screenshot (`kraft-free-template.jpg`) — white sticky header with an
  orange-accented wordmark, a two-column typographic hero with stat
  counters, a photo-backed about row, alternating service cards, a
  testimonial slider on a warm band, a hover-overlay project grid, and
  a light footer with six social marks.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky, `bg-white/95 backdrop-blur`): the "Truss." wordmark
     linking to `#home`; the primary nav Home / Services / Projects /
     About / Contact Us (hidden below `lg`, first link brand-coloured);
     the bordered orange "Dark mode" ↔ "Light mode" toggle; a hamburger
     that opens a full-screen mobile menu (closes on link click) —
     React island.
  2. Hero (`#home`, `bg-white`): the level-1 heading "Creates Smart
     Architecture." in the left grid column, and the right column with
     the "Intro" eyebrow, the "Far far away, behind the word mountains…"
     paragraph and a square 60×60 orange ArrowRight link to `#about`;
     then the three stat counters — 25 Years experience / 159 Projects
     build / 298 Number people.
  3. About (`#about`, inside the hero band): two overlapping seeded
     photos (`truss-1/900/650` with descriptive alt text and
     `truss-2/500/700` as the offset `sm:block` overlay with its own
     alt), the "Mission" eyebrow, the heading "Architectures for
     Complex Projects", the second "Far far away…" paragraph, and a
     "Read more" link with the ArrowRight glyph to `#services`.
  4. Services (`#services`, `bg-white`): the "Services" eyebrow, the
     heading "Our Services", and four alternating cards — Architect /
     Interior Design / Landscape Design / Consultancy — each a seeded
     photo (`truss-3…6/600/450`, decorative empty alt), the title, the
     shared blurb and a "Read more" link to `#contact`; cards at odd
     indices carry `lg:mt-28`.
  5. Testimonials (no id — the reference section has none,
     `bg-[#fff9f6]` / `dark:bg-gray-900`): one testimonial at a time —
     circular seeded avatar (`truss-7…10/200/200`, decorative empty
     alt), the curly-quoted "Far far away…" quote, name and role
     (Carl Anderson · CEO, Co-Founder / Maria Gomez · Design Director /
     David Lee · Project Manager / Emma Wilson · Lead Architect), a
     `role="tablist"` of four dots (`aria-selected` on the active one)
     and prev/next circle buttons that wrap — React island.
  6. Projects (`#projects`, `bg-white`): the "Projects" eyebrow, the
     heading "Our Projects" and five cards — La Lega Stadium · Madrid,
     Spain / France Building · Paris, France / 22 New Homes · Berlin,
     Germany / Manage Center · London, UK / Sports Hall · Milan, Italy —
     each a seeded photo (`truss-11…15/600/450`, decorative empty alt)
     inside a `#contact` link whose white overlay (place + title) fades
     in on hover.
  7. Footer (`#contact`, `bg-paper`): the About column ("About Truss."
     - blurb) with the "Connect" heading and six social circles via
       `BrandIcon.astro` (Instagram / X / Facebook / LinkedIn / Pinterest /
       Dribbble), the Projects column (the five project titles →
       `#projects`), the Services column (the four service titles →
       `#services`), the Contact column (address, two masked-`tel:` phone
       links, mailto), then `© 2026 Truss. All rights reserved.` and the
       Component Dock credit.
- **Tokens (measured from the React port's `src/index.css`):** brand
  orange `#ff5200` + `brand-hover #ff6014` + orange
  `--color-primary-50…900` ramp (`#fff6f2`→`#8f2d00`) redeclared after
  the shared `tokens.css` (indigo `#4f46e5`/`#6366f1`/`#4338ca`/
  `#eef2ff` asserted absent), ink `#000000`, mist `#888888`, faint
  `#bfbfbf`, paper `#efefef`, coal `#000000`, `@theme static` +
  `@custom-variant dark`, Inter (400–800) via one Google Fonts link —
  this design IS the shared Inter stack, so `--font-sans` and
  `--font-display` both stay `'Inter'`.
- **Interactivity:** exactly two React islands — `Navbar` (dark-mode
  flip + mobile menu) and `Testimonials` (the wrapping quote slider) —
  both `client:load`. Every other band is static `.astro` markup with
  zero client JS.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Truss",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Truss page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Truss" and links to
  Home, Services, Projects, About and Contact Us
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
  five links
- **AND** activating the close control or following a link inside it
  removes the panel again

### Requirement: Hero section

The system SHALL render a hero with a headline, an intro column with a
square call to action and three stat counters.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero (`#home`) is displayed
- **THEN** it SHALL contain the only level-1 heading on the page
  "Creates Smart Architecture." and the "Intro" eyebrow with the
  "Far far away, behind the word mountains…" paragraph
- **AND** the square ArrowRight link SHALL target `#about` and expose
  the accessible name "Read more"
- **AND** three counters SHALL show 25 Years experience, 159 Projects
  build and 298 Number people

### Requirement: About section

The system SHALL render an about band with two overlapping photos and
a mission block.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section (`#about`) is displayed
- **THEN** it SHALL show the seeded photos `truss-1/900/650` and
  `truss-2/500/700` with descriptive alternative text
- **AND** it SHALL show the "Mission" eyebrow, the heading
  "Architectures for Complex Projects", a supporting paragraph and a
  "Read more" link targeting `#services` with the ArrowRight glyph

### Requirement: Services section

The system SHALL render a services section with four alternating
photo cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain the eyebrow "Services" and the heading
  "Our Services"
- **AND** it SHALL show four cards titled Architect, Interior Design,
  Landscape Design and Consultancy, each a seeded photo with empty alt
  text, the shared blurb and a "Read more" link to `#contact`
- **AND** the second and fourth cards SHALL carry the `lg:mt-28` offset

### Requirement: Testimonials section

The system SHALL render a testimonial slider showing one testimonial
at a time with wrap-around controls.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials band is displayed
- **THEN** the first slide SHALL show Carl Anderson / CEO, Co-Founder
  with the curly-quoted "Far far away…" quote and a seeded avatar
- **AND** four dot controls SHALL be exposed as tabs with
  `aria-selected` on the active slide

#### Scenario: Visitor moves between slides

- **GIVEN** the slider is on the first slide
- **WHEN** the visitor presses the next control
- **THEN** Maria Gomez SHALL be shown and Carl Anderson SHALL not
- **AND** pressing next from the fourth slide SHALL wrap to the first,
  and previous from the first SHALL wrap to the fourth
- **AND** activating a dot SHALL select that slide directly

### Requirement: Projects section

The system SHALL render a projects section with a heading and a
five-card hover-overlay gallery.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section (`#projects`) is displayed
- **THEN** it SHALL contain the eyebrow "Projects" and the heading
  "Our Projects"
- **AND** five cards SHALL show the titles La Lega Stadium, France
  Building, 22 New Homes, Manage Center and Sports Hall with their
  places, each a seeded photo with empty alt text inside a link
  targeting `#contact`

### Requirement: Footer

The system SHALL render a footer (`#contact`) with link columns,
social links and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the headings "About Truss.", "Connect",
  "Projects", "Services" and "Contact" with their copy
- **AND** six social links (Instagram, X, Facebook, LinkedIn, Pinterest,
  Dribbble) SHALL be present
- **AND** the contact column SHALL list the address
  "43 Raymouth Rd. Baltemoer, London 3910", two phone links and
  `info@mydomain.com`
- **AND** the copyright line SHALL read "© 2026 Truss. All rights
  reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the build has completed
- **WHEN** `dist/index.html` is inspected
- **THEN** the landmarks `header`, `main` and `footer` SHALL each
  appear once and the bands SHALL sit in the reference order Hero
  (whose `#about` div nests inside the hero `section`, as in the React
  port) → Services → Testimonials → Projects
- **AND** the document title SHALL be "Truss — Architecture Template"
  and exactly one `h1`, three `h2` and fourteen `h3` elements SHALL
  ship across four `section` elements

### Requirement: Island budget

Interactive behaviour SHALL live in exactly two React islands — `Navbar`
(dark-mode flip + mobile menu) and `Testimonials` (the wrapping quote
slider) — both with `client:load`. Every other band SHALL be static
`.astro` markup with zero client JS.

#### Scenario: Two islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** exactly two ship, each with `client="load"`
- **AND** the static bands (hero, about, services, projects, footer
  columns) contain no island wrappers

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), name every icon-only control with `aria-label`,
and mark decorative imagery `aria-hidden` with descriptive alternative
text on content images (the service and project covers and the
testimonial avatar are decorative: their titles/names sit beside them,
so they ship empty alt text as in the React port).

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
under `apps/truss/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name used as an identifier — code,
comments, CSS, markup, metadata and filenames included. Provenance
lives only in this spec, `TEMPLATES.md` and the PR text; where the
source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead. The words
"Interior Design", "Landscape Design" and "Architecture" occur in the
design's own copy (service titles, headings, document title) as
ordinary content — never as provenance and never as the app's name (the
app is Truss).

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/truss/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Deliberate deviations from the reference

- **Placeholder imagery.** Every photograph is a deterministic
  `picsum.photos` seed (`truss-1…15`); no asset is downloaded.
- **Icons.** lucide geometries (Menu / X / ArrowRight / ChevronLeft /
  ChevronRight) replace the reference's icon subset — inline SVG in the
  Navbar and Testimonials islands, `Icon.astro` in static bands,
  `BrandIcon.astro` for the six social marks.
- **Testimonials slider.** The React port's stateful single-quote
  slider becomes the `Testimonials` island: slide state and wrap-around
  controls are behaviour static markup cannot provide, so the band pays
  for exactly one `client:load` island; everything else on the page is
  static.
- **Document title.** The React port sets `document.title` in a
  `useEffect`; the static page sets the same string in `<head>` — no JS
  needed.
- **Copy.** The React port's copy is ported 1:1 — lorem ipsum kept as
  content-type filler.
- **Naming and provenance.** The source template's name is never used
  as an identifier in `apps/truss` — no title, wordmark, heading,
  comment, filename or component name carries it (the app is Truss).
  The ColorLib provenance lives only here, in `TEMPLATES.md` and in the
  PR text.

## Verification checklist

- [x] Navbar — "Truss." wordmark, Home/Services/Projects/About/Contact Us links, dark-mode toggle, hamburger mobile menu (React island)
- [x] Hero — level-1 "Creates Smart Architecture.", Intro eyebrow + square ArrowRight CTA → `#about`, three stat counters (25 / 159 / 298)
- [x] About — `#about` two overlapping seeded photos with descriptive alts, "Mission" eyebrow, "Architectures for Complex Projects", "Read more" → `#services`
- [x] Services — "Services" / "Our Services" on `#services`, four cards (Architect / Interior Design / Landscape Design / Consultancy) with empty-alts, shared blurb, "Read more" → `#contact`, `lg:mt-28` on cards 2 and 4
- [x] Testimonials — first slide Carl Anderson, curly-quoted quote, four dots as `role="tab"` with `aria-selected`, prev/next wrap both directions (React island)
- [x] Projects — "Projects" / "Our Projects" on `#projects`, five seeded cards with place + title hover overlay, each link → `#contact`
- [x] Footer — `id="contact"`, About Truss. / Connect / Projects / Services / Contact headings, six social circles, address + two phones + email, copyright + Component Dock credit
- [x] Page composition — header/main/footer landmarks, title "Truss — Architecture Template", Inter via Google Fonts, 1 h1 / 3 h2 / 14 h3 / 4 sections (`#about` nests inside the hero section)
- [x] Island budget — exactly two `astro-island` elements (`client="load"`): Navbar and Testimonials
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
