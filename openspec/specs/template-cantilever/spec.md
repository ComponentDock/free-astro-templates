# Template: Cantilever (Architecture Template)

## Purpose

Cantilever is a single-page architecture landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Maxitechture" website template design (see TEMPLATES.md), built under the
name **Cantilever** — reused 1:1 from the React pipeline — with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with React
islands only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Maxitechture" — architecture template
  (source: https://colorlib.com/wp/template/maxitechture/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/cantilever` (sections ported copy-for-copy —
  Navbar / Hero / About / Services / Projects / Testimonials / Clients /
  Blog / Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/maxitechture/ and the TEMPLATES.md
  screenshot (`maxitechture-free-template.jpg`) — a white sticky header
  with split left/right nav around the wordmark, a photo hero with the
  uppercase h1 and a lime CTA, a light-gray about band with photo + copy,
  a three-card services grid, a six-card projects gallery, a centred
  quote carousel with stars, a client-wordmark strip, a three-post blog
  grid, and a charcoal three-column footer with a newsletter form and
  four social marks.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky, `bg-white/95 backdrop-blur`): links split left
     (Home, About, Work) and right (Services, Blog, Contact) around the
     "Cantilever." wordmark → `#home` (React island); the bordered lime
     "Dark mode" ↔ "Light mode" toggle flips `.dark` on `<html>`; a
     hamburger opens the full-screen mobile menu (`id="mobile-menu"`,
     six links closing on link click).
  2. Hero (`#home`, `bg-charcoal`, `min-h-[560px]`): the seeded
     `cantilever-hero-1/1600/900` photo (alt "Modern architecture
     concept design") under a 60% opacity, the uppercase h1 "Precise
     Concept Design for Stylish Living", the blurb and the lime "Get
     Started" ButtonLink → `#contact` — static `.astro` (the reference
     hero has no carousel).
  3. About (`#about`, `bg-paper`): the seeded
     `cantilever-about-1/800/600` studio photo beside the eyebrow
     "Welcome to Cantilever", the h2 "Precise Concept Design for Unique
     Stylish Living Alone", two paragraphs and the lime "More About Us"
     ButtonLink → `#services` — static `.astro`.
  4. Services (`#services`, `bg-white`): h2 "What We Offer to Our
     Clients" + three cards — Architecture / Interior Design / Concept
     Design — each a `bg-brand/10` circle with the Building2 / Sofa /
     Compass glyph, its blurb and a "View Details" anchor → `#services`.
  5. Projects (`#projects`, `bg-white`): h2 "Our Recent Completed
     Projects" + subtext, then six cards
     `cantilever-proj-1…6/640/480` (alt = project name, all
     `aspect-[4/3]`) each with the h3 name and a "View Details" anchor
     → `#projects`.
  6. Testimonials (`#testimonials`, `bg-paper`): h2 "What Customer Say
     About Us", a white card with a five-star rating and a 3-quote
     carousel — all attributed to "Mark Alviro Wiens" with distinct
     roles — with prev/next chevrons and three dots — React island.
  7. Clients (`aria-label="Trusted by"`): five uppercase wordmarks —
     Vantage / Northline / Arclight / Forma / Kestrel — between top and
     bottom borders.
  8. Blog (`#blog`, `bg-white`): h2 "Recent From Our Blog" + subtext,
     then three cards `cantilever-blog-1…3/640/400` (alt = post title,
     `aspect-[8/5]`) each with a lime tag chip (Architecture / Interior /
     Design), h3 title anchor → `#blog`, excerpt and "January 31, 2018".
  9. Footer (`#contact`, `bg-charcoal`): three columns — About Me (the
     studio blurb), Newsletter ("Stay updated with our latest trends." +
     the labelled email form — React island), Follow Me ("Let us be
     social." + four social circles Facebook / X / Instagram / LinkedIn
     via `BrandIcon.astro`) — then `© 2026 Cantilever. All rights
reserved.` and the Component Dock credit.
- **Tokens (measured from the React port's `src/index.css`):** brand
  lime `#a7cb00` + `brand-dark #8fae00` + lime
  `--color-primary-50…900` ramp (`#f8fceb`→`#495800`, primary-500 =
  `#a7cb00`, primary-600 = `#8fae00`) redeclared after the shared
  `tokens.css` (indigo `#4f46e5`/`#6366f1`/`#4338ca`/`#eef2ff`
  asserted absent), ink `#222222`, mist `#777777`, paper `#f9f9ff`,
  charcoal `#1f1f1f`, `@theme static` + `@custom-variant dark`,
  **Roboto (body) + Heebo (display) in one Google Fonts link** — this
  design's own typefaces replace the shared Inter stack on both axes.
- **Interactivity:** exactly three React islands — `Navbar`
  (dark-mode flip + mobile menu), `Testimonials` (3-quote carousel with
  prev/next + dots) and `NewsletterForm` (controlled footer input,
  submit prevented + cleared) — all `client:load`. Every other band is
  static `.astro` markup with zero client JS; the hero/about CTAs and
  the services/projects/blog links are static anchors because the
  reference gives them no handler.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Cantilever", anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Cantilever page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Cantilever" and links to
  Home, About, Work, Services, Blog and Contact (split left/right around
  the wordmark at `lg`)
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

The system SHALL render a full-width hero with a headline and a "Get
Started" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero (`#home`) is displayed
- **THEN** it SHALL contain the only level-1 heading on the page —
  "Precise Concept Design for Stylish Living" — over the seeded
  `cantilever-hero-1/1600/900` photo (alt "Modern architecture concept
  design")
- **AND** it SHALL show the "Get Started" ButtonLink → `#contact`

### Requirement: Welcome (About) section

The system SHALL render a welcome section with an eyebrow heading, a
headline, two paragraphs, and a "More About Us" button.

#### Scenario: Welcome content

- **GIVEN** the page is rendered
- **WHEN** the about section (`#about`) is displayed
- **THEN** it SHALL show the eyebrow "Welcome to Cantilever"
- **AND** it SHALL show the headline "Precise Concept Design for Unique
  Stylish Living Alone"
- **AND** it SHALL show the seeded `cantilever-about-1/800/600` photo
  (alt "Inside the Cantilever studio")
- **AND** it SHALL show a "More About Us" button → `#services`

### Requirement: Services section

The system SHALL render a services section with a heading and at least
three service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain the heading "What we offer to our clients"
- **AND** it SHALL show three service cards titled Architecture,
  Interior Design, and Concept Design, each with a blurb, the Building2
  / Sofa / Compass glyph and a "View Details" link targeting
  `#services`

### Requirement: Projects section

The system SHALL render a projects section with a heading and a project
gallery.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section (`#projects`) is displayed
- **THEN** it SHALL contain the heading "Our Recent Completed Projects"
- **AND** it SHALL show six project cards with the seeded
  `cantilever-proj-1…6/640/480` images (alt = the project name), a
  caption and a "View Details" link targeting `#projects`

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and a
rotating quote carousel.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section (`#testimonials`) is displayed
- **THEN** it SHALL contain the heading "What Customer Say About Us"
- **AND** it SHALL show a quote with an author name (Mark Alviro Wiens)
  and a five-star rating
- **AND** the user SHALL be able to navigate between quotes with
  previous/next controls and dots, wrapping both directions

### Requirement: Client logos section

The system SHALL render a client logos strip.

#### Scenario: Client logos content

- **GIVEN** the page is rendered
- **WHEN** the client strip (`aria-label="Trusted by"`) is displayed
- **THEN** it SHALL show at least four client logo names (Vantage,
  Northline, Arclight, Forma, Kestrel)

### Requirement: Blog section

The system SHALL render a blog section with a heading and at least three
post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section (`#blog`) is displayed
- **THEN** it SHALL contain a heading "Recent From Our Blog"
- **AND** it SHALL show at least three post cards, each with a tag, a
  title, an excerpt, and a date (January 31, 2018)

### Requirement: Footer and newsletter form

The system SHALL render a footer with an About Me column, a Newsletter
form, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer (`#contact`) is displayed
- **THEN** it SHALL show the "About Me", "Newsletter", and "Follow Me"
  columns
- **AND** it SHALL show social links (Facebook, X, Instagram, LinkedIn)
- **AND** submitting the newsletter form SHALL clear the input without a
  page reload
- **AND** it SHALL show a copyright line "© 2026 Cantilever. All rights
  reserved."

#### Scenario: Newsletter form renders

- **GIVEN** the page is rendered
- **WHEN** the newsletter column is displayed
- **THEN** it SHALL show a labelled email input (label "Email address",
  placeholder "Enter email address", `required`) and a submit button
  named "Subscribe to newsletter"

#### Scenario: Visitor subscribes and the field clears

- **GIVEN** the newsletter form is idle
- **WHEN** the visitor types "ada@example.com" and presses Subscribe
- **THEN** the form SHALL NOT navigate (the submit is prevented)
- **AND** the input SHALL be cleared

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the build has completed
- **WHEN** `dist/index.html` is inspected
- **THEN** the landmarks `header`, `main` and `footer` SHALL each appear
  once and the bands SHALL sit in the reference order Hero → About →
  Services → Projects → Testimonials → Clients → Blog → Footer
- **AND** the document title SHALL be "Cantilever — Architecture
  Template" and exactly one `h1`, five `h2`, fifteen `h3` and one `h6`
  elements SHALL ship across seven `section` elements
- **AND** the page description SHALL be the reference's architecture
  description with this stack named

### Requirement: Island budget

Interactive behaviour SHALL live in exactly three React islands —
`Navbar` (dark-mode flip + mobile menu), `Testimonials` (3-quote
carousel) and `NewsletterForm` (controlled input, submit prevented +
cleared) — all with `client:load`. Every other band SHALL be static
`.astro` markup with zero client JS.

#### Scenario: Three islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** exactly three ship, each with `client="load"`
- **AND** the static bands (hero, about text, services, projects,
  clients, blog, footer columns) contain no island wrappers

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), name every icon-only control with `aria-label`,
mark decorative glyphs `aria-hidden`, and carry descriptive alternative
text on content images (the hero photo, the about photo, the six project
covers, the three blog covers).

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
under `apps/cantilever/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name used as an identifier —
code, comments, CSS, markup, metadata and filenames included. Provenance
lives only in this spec, `TEMPLATES.md` and the PR text; where the
source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead. The words "Cantilever",
"Architecture" and project names like "Hillside Retreat" occur in the
design's own copy (document title, wordmark, card titles) as ordinary
content — never as provenance and never as the source name (the app is
Cantilever).

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/cantilever/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Deliberate deviations from the reference

- **Placeholder imagery.** Every photograph is a deterministic
  `picsum.photos` seed (`cantilever-hero-1`, `cantilever-about-1`,
  `cantilever-proj-1…6`, `cantilever-blog-1…3`); no asset is downloaded.
- **Icons.** lucide geometries (Menu / X / ChevronLeft / ChevronRight /
  Star / Send / Building2 / Sofa / Compass) replace the reference's icon
  subset — inline SVG in the React islands, `Icon.astro` in static
  bands, `BrandIcon.astro` for the four social marks.
- **Islands where behaviour lives.** The navbar's dark flip/mobile
  menu, the testimonial carousel and the newsletter form cannot exist as
  static markup, so those three components ship as `client:load`
  islands; the hero, about, services, projects, clients and blog bands
  stay static — the reference hero has no slider, so no hero island is
  needed (unlike the React pipeline's carousel-based ports).
- **Document title.** The React port sets `document.title` in a
  `useEffect`; the static page sets the same string in `<head>` — no JS
  needed.
- **Copy.** The React port's copy is ported 1:1 — the design's own
  wording kept as content.
- **Naming and provenance.** The source template's name is never used
  as an identifier in `apps/cantilever` — no title, wordmark, heading,
  comment, filename or component name carries it (the app is
  Cantilever). The ColorLib provenance lives only here, in
  `TEMPLATES.md` and in the PR text.

## Verification checklist

- [x] Navbar — split left/right links around the "Cantilever." wordmark, dark-mode toggle, hamburger mobile menu with six links (React island)
- [x] Hero — "Precise Concept Design for Stylish Living" h1 on `#home` over the seeded `cantilever-hero-1` photo with the "Get Started" ButtonLink → `#contact` (static `.astro`)
- [x] About — "Welcome to Cantilever" eyebrow, "Precise Concept Design for Unique Stylish Living Alone" h2, two paragraphs, "More About Us" ButtonLink → `#services` and the seeded `cantilever-about-1` photo (static `.astro`)
- [x] Services — "What We Offer to Our Clients" on `#services`, three cards (Architecture / Interior Design / Concept Design) with Building2 / Sofa / Compass glyphs and `#services` "View Details" links
- [x] Projects — "Our Recent Completed Projects" on `#projects`, six seeded `cantilever-proj-1…6` cards with names and `#projects` "View Details" links
- [x] Testimonials — "What Customer Say About Us" + five-star 3-quote carousel on `#testimonials` with prev/next + dots (React island)
- [x] Client logos — five wordmarks (Vantage / Northline / Arclight / Forma / Kestrel) in the `aria-label="Trusted by"` strip
- [x] Blog — "Recent From Our Blog" on `#blog`, three seeded `cantilever-blog-1…3` cards with tag chips, titles, excerpts and dates
- [x] Footer — About Me / Newsletter / Follow Me columns on `#contact`, four labelled social circles, newsletter form island, copyright + Component Dock credit
- [x] Page composition — header/main/footer landmarks, title "Cantilever — Architecture Template", Roboto + Heebo via Google Fonts, 1 h1 / 5 h2 / 15 h3 / 1 h6 / 7 sections
- [x] Island budget — exactly three `astro-island` elements (`client="load"`): Navbar, Testimonials, NewsletterForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
