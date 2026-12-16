# Template: Chisel (Architecture Template)

## Purpose

Chisel is a single-page architecture firm website template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Reshape" website template design (see TEMPLATES.md), built
under the name **Chisel** — reused 1:1 from the React pipeline — with
the monorepo stack: Astro (static output) + Tailwind CSS 4 +
TypeScript, with React islands only where the design genuinely needs
behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Reshape" — architecture firm template
  (source: https://colorlib.com/wp/template/reshape/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/chisel` (sections ported copy-for-copy —
  Navbar / Hero / Stats / About / Services / Portfolio / Testimonials
  / Blog / Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/reshape/ and the TEMPLATES.md
  screenshot (`reshape-free-template.jpg`) — a transparent navbar over
  a split hero, a dark stats band, an about block, a six-card services
  grid, a portfolio slider, a testimonial, blog cards and a dark
  four-column footer.
- **Section order (1:1, from the React port):**
  1. Navbar (`header`, `absolute inset-x-0 top-0 z-50` over the hero):
     the "Chisel." wordmark (blue dot) → `#home`, five desktop links
     Home / About us / Our services / Portfolio / Contact us
     (desktop, `hidden lg:flex`) — static `.astro` (`Navbar.astro`) —
     plus the interactive subtree as an island (`NavControls.tsx`,
     `client:load`): the bordered "Dark mode" ↔ "Light mode" toggle
     flipping `.dark` on `<html>`, the hamburger
     (`aria-label="Open menu"`), and the full-screen mobile menu
     (`id="mobile-menu"`, the wordmark + all five links, closing on
     the close control or on a link click).
  2. Hero (`section#home`, static `.astro`): full-viewport split —
     left column with the eyebrow paragraph ("Separated they live
     in…"), the h1 "We are Chisel, and we shape buildings.", the
     "About us" primary button (blue `bg-primary-600`, rendered as
     plain markup — static pages do not ship the shared React
     ButtonLink) and the black "Our services" button; right column
     with the `chisel-hero/800/1000` photo (alt "Modern architecture
     building").
  3. Stats band (`section[aria-label="Company stats"]`, `bg-charcoal`):
     four counters 1087 Number of Projects / 57 Year of Experience /
     670 Number of Employees / 900 Number of Clients — static
     `.astro`.
  4. About (`section#about`, white): the `chisel-about/800/600` photo
     (alt "About us — architectural design"), the "About us" eyebrow,
     h2 "Chisel shapes buildings from concept to completion.", the two
     Vokalia paragraphs and the "About us" underlined link — static
     `.astro`.
  5. Services (`section#services`, `bg-paper`): the "Our services"
     eyebrow + the "Far far away, behind the word mountains…" intro
     heading, then six cards — Construction Consultation (HardHat),
     House Renovation (Wrench), Planning (DraftingCompass), Interior
     Design (PencilRuler), Architecture (Building2), Installation
     Works (Ruler) — each a 64px `bg-brand` icon circle (lucide
     geometry via `Icon.astro`), title, blurb and a "Learn more"
     link — static `.astro`.
  6. Portfolio (`section#portfolio`, island `Portfolio.tsx`,
     `client:load`): the "Portfolio" eyebrow, the `chisel-project-1…4`
     photo for the active slide, the "Project Title One…Four" copy
     with the Duden river paragraph, the "See Case Study" button and
     prev/next round controls (`aria-label="Previous project"` /
     `"Next project"`) wrapping around four projects — the copy swap
     needs state, so the band ships as one island.
  7. Testimonials (`section[aria-label="Testimonials"]`, `bg-paper`):
     the `chisel-client/96/96` round avatar (alt "James Anderson"),
     the curly-quoted blockquote and the "James Anderson" caption —
     static `.astro` (no carousel in this design).
  8. Blog (`section#blog`, white): the "Blog Posts" heading + blurb,
     four cards `chisel-blog-1…4/600/400` (alt "Blog post"), each with
     the "Separated they live in" title and the "Aug 4, 2020 by Admin
     in Architect" meta line — static `.astro`.
  9. Footer (`footer#contact`, `bg-charcoal`): four columns — Home
     links, Practice Area links, Services links, Contact (address,
     phone, email) plus the "Connect" row of four 36px brand circles
     Facebook / X / Instagram / LinkedIn via `BrandIcon.astro` — then
     the `bg-black` bar `© 2026 Chisel. All rights reserved.` +
     "More templates at Component Dock" →
     `https://www.componentdock.com/` — static `.astro`.
- **Tokens (measured from the React port's `src/index.css`):** brand
  blue `#0779e4` + `brand-dark #0883f7` (hover) + the blue
  `--color-primary-50…900` ramp (`#eef6fe`→`#033d72`, primary-500 =
  `#0779e4`, primary-600 = `#066ecf`, primary-700 = `#055fb2`) redeclared after the shared
  `tokens.css` (indigo `#4f46e5`/`#6366f1`/`#4338ca`/`#eef2ff`
  asserted absent), ink `#000000`, mist `#6c757d`, paper `#f8f9fa`,
  charcoal `#222222`, `@theme static` + `@custom-variant dark`,
  **Mulish 300–900 on both axes in one Google Fonts link** (the
  original's own typeface, replacing the shared Inter stack).
- **Interactivity:** two React islands — `NavControls` (dark-mode
  flip + hamburger + mobile menu) and `Portfolio` (prev/next project
  slider), both `client:load`. Everything else (navbar chrome, hero,
  stats, about, services, testimonials, blog, footer columns,
  copyright bar) is static `.astro` markup with zero client JS.

Chisel lives in `apps/chisel` and renders the shared button styling
as plain `.astro` markup (static pages do not ship React components).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Chisel" (plus a blue dot), anchor links to the page's sections, a
dark-mode toggle button, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Chisel page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Chisel" and links to
  Home, About us, Our services, Portfolio, and Contact us
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle label SHALL read "Light mode" while dark and
  "Dark mode" while light

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** the menu SHALL list all five section links
- **AND** the user SHALL be able to close the menu with the close
  control or by following a link inside it

### Requirement: Hero section

The system SHALL render a full-viewport hero with an eyebrow
paragraph, a level-1 heading, and two call-to-action buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "We are Chisel, and we
  shape buildings."
- **AND** it SHALL show an "About us" button and an "Our services"
  button
- **AND** it SHALL show the `chisel-hero` photo with descriptive
  alternative text

### Requirement: Stats band

The system SHALL render a dark stats band with four counters and
labels.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the values 1087, 57, 670, and 900
- **AND** it SHALL label them Number of Projects, Year of Experience,
  Number of Employees, and Number of Clients

### Requirement: About section

The system SHALL render an about section with an image, a heading,
copy, and a read-more link.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show a heading and at least one paragraph of copy
- **AND** it SHALL show an "About us" link

### Requirement: Services section

The system SHALL render a services section with an eyebrow, an intro
heading, and six service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain an "Our services" eyebrow and an intro
  heading
- **AND** it SHALL show six cards: Construction Consultation, House
  Renovation, Planning, Interior Design, Architecture, and
  Installation Works
- **AND** each card SHALL have a "Learn more" link and an icon in a
  brand-blue circle

### Requirement: Portfolio section

The system SHALL render a portfolio section with a heading and a
project slider that advances with prev/next buttons.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL contain a "Portfolio" heading and the visible
  project title with a "See Case Study" button
- **AND** it SHALL show prev/next slider controls

#### Scenario: Slider advances

- **GIVEN** the portfolio slider is displayed
- **WHEN** the user presses the next button
- **THEN** the visible project SHALL change
- **AND** pressing previous SHALL return to the prior project

### Requirement: Testimonials section

The system SHALL render a testimonials section with a quote and an
author.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show a blockquote and the author name "James
  Anderson"

### Requirement: Blog section

The system SHALL render a blog section with four post cards, each
with an image, a title, and a meta line.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show four posts with headings
- **AND** each post SHALL show meta text with a date, an author, and
  a category

### Requirement: Footer

The system SHALL render a dark footer with link columns, contact
details, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Home, Practice Area,
  Services), a contact block (address, phone, email), and social
  links (Facebook, X, Instagram, LinkedIn)
- **AND** it SHALL show a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single static page with
landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the build has completed
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the navbar in the banner position,
  the sections in the main landmark, and the footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Chisel — Architecture
  Template"

### Requirement: Island budget

Interactive behaviour SHALL live in exactly two React islands —
`NavControls` and `Portfolio`, both with `client:load`. Every other
band SHALL be static `.astro` markup with zero client JS.

#### Scenario: Two islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** exactly two ship, each with `client="load"`
- **AND** the static bands (navbar chrome, hero, stats, about,
  services, testimonials, blog, footer columns, copyright bar)
  contain no island wrappers

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), name every icon-only control with `aria-label`,
mark decorative glyphs `aria-hidden`, and carry descriptive
alternative text on content images (the hero, about, project,
testimonial-avatar and blog photos).

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is rendered
- **WHEN** a screen reader walks the landmarks
- **THEN** one `header`, one `main`, one `footer` and the named
  sections are announced
- **AND** every icon-only control exposes an accessible name and every
  decorative glyph is `aria-hidden`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer (binding rule 5).
The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer credit

- **GIVEN** the footer is rendered
- **WHEN** the copyright bar is inspected
- **THEN** it SHALL contain a link to `https://www.componentdock.com/`
  branded "Component Dock"

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/chisel/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the commit text.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/chisel/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] `npx astro check` clean in `apps/chisel`
- [x] `npx eslint .` 0 errors
- [x] `npx vitest run` all pass with 100% coverage on island code
- [x] `npm run build` succeeds — `dist/index.html` produced
- [x] `npx openspec validate --specs` passes
- [x] TEMPLATES.md Reshape (first occurrence) marked `[x]`
- [x] Navigation bar — "Chisel." wordmark, five anchor links, dark-mode toggle, hamburger mobile menu with five links closing on link click (React island `NavControls`)
- [x] Hero section — h1 "We are Chisel, and we shape buildings." + "About us" / "Our services" buttons + the chisel-hero photo
- [x] Stats band — 1087 / 57 / 670 / 900 with their four labels on `bg-charcoal`
- [x] About section — "About us" eyebrow, "Chisel shapes buildings from concept to completion." heading, two paragraphs, "About us" link
- [x] Services section — "Our services" eyebrow + six cards (Construction Consultation, House Renovation, Planning, Interior Design, Architecture, Installation Works) with icon circles and "Learn more"
- [x] Portfolio section — "Portfolio" heading + "Project Title One…Four" slides with "See Case Study" and prev/next controls (React island `Portfolio`)
- [x] Testimonials section — the James Anderson blockquote with round avatar
- [x] Blog section — four "Separated they live in" cards with "Aug 4, 2020 by Admin in Architect" meta
- [x] Footer — Home / Practice Area / Services columns, contact block, four Connect socials, copyright + Component Dock credit
- [x] Page composition — header/main/footer landmarks, title "Chisel — Architecture Template", Mulish 300–900 Google Fonts link
- [x] Island budget — exactly two `astro-island` elements (`client="load"`): NavControls, Portfolio
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
