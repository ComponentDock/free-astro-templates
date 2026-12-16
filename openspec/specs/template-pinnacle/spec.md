# Template: Pinnacle (Architecture Template)

## Purpose

Pinnacle is a single-page architecture studio landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Sparsh" website template design (see TEMPLATES.md), built under the name
**Pinnacle** — reused 1:1 from the React pipeline — with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript, with React islands only
where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Sparsh" — architecture template
  (source: https://colorlib.com/wp/template/sparsh/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/pinnacle` (sections ported copy-for-copy —
  Navbar / Hero / About / Overview / Portfolio / Estimate / Testimonials /
  Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/sparsh/ and the TEMPLATES.md screenshot
  (`sparsh-free-template.jpg`) — a dark-navy hero carousel with a caption
  card, a white about block with a yellow "26 Years of Creativity" badge, a
  translucent stats band, an alternating project grid with a Load More
  button, a yellow CTA band, testimonial cards and a dark footer with link
  columns, newsletter and social circles.
- **Section order (1:1, from the React port):**
  1. Navbar (`header`, `absolute inset-x-0 top-0 z-50` over the hero): the
     "Pinnacle." wordmark (yellow dot) → `#home`, five desktop links Home /
     About / Projects / Service / Contact (desktop, `hidden lg:flex`) —
     static `.astro` (`Navbar.astro`) — plus the interactive subtree as an
     island (`NavControls.tsx`, `client:load`): the bordered "Light mode" ↔
     "Dark mode" toggle flipping `.dark` on `<html>` (this design **starts
     in dark mode** — `<html lang="en" class="dark">`, matching the React
     port's `useState(true)`), the hamburger (`aria-label="Open menu"`),
     and the full-screen mobile menu (`id="mobile-menu"`, the wordmark +
     all five links, closing on the close control or on a link click).
  2. Hero (`section#home`, island `Hero.tsx`, `client:load`): a
     90vh carousel over three seeded photos
     (`pinnacle-hero-1…3/1600/900`) under `bg-night/60`, the caption card
     (border-b-4 `border-brand`) with the h1 "Dream Heaven City", the
     intro paragraph and the border-y "Details" link → `#about`, prev/next
     chevron circles (`aria-label="Previous slide"` / `"Next slide"`) and
     three dots (`aria-label="Go to slide N"`, `aria-current` on the
     active) — the slide swap needs state, so the band ships as one island.
  3. About (`section#about`, static `.astro`): the
     `pinnacle-about/800/600` photo with the yellow "26 / Years of
     Creativity" badge overlaid, the "About our Company" eyebrow, h2 "We've
     been creating Awesome Since 1992", two paragraphs and the border-y
     "Read More" link → `#about`.
  4. Overview (`section[aria-label="Company stats"]`, `bg-night`, static
     `.astro`): four translucent cards — 286+ Projects done (Building2),
     942+ Happy Clients (Smile), 263+ Real professionals (Users), 2000+
     Cups of Coffee (Coffee) — lucide geometry via `Icon.astro`, filling
     yellow on hover (`hover:bg-brand hover:text-ink` on the card).
  5. Portfolio (`section#projects`, island `Portfolio.tsx`, `client:load`):
     the "OUR PORTFOLIO" eyebrow, h2 "Latest Completed Projects", four
     alternating cards (`pinnacle-portfolio-1…4/700/500`, "December,
     2018", "Pure Bedroom Architecture", the lorem paragraph, border-y
     "Read More") plus two extra cards revealed by the "Load More
     Projects" button (`pinnacle-portfolio-5…6` — Lakeside Villa,
     Skyline Loft) — the reveal needs state, so the band ships as one
     island.
  6. Estimate (`section[aria-label="Project estimate"]`, `bg-brand`,
     static `.astro`): h2 "Get to Know Project Estimate?", the planning
     paragraph and the dark "Get Estimate" button → `#contact`.
  7. Testimonials (`section[aria-label="Testimonials"]`, `bg-night`,
     static `.astro`): the "OUR TESTIMONIAL" eyebrow, h2 "What People Say
     About Us" and two bordered quote cards (Falcon Astle / Google
     Android) — static (no carousel in this design).
  8. Footer (`footer#contact`, `bg-night`, static `.astro`): four link
     columns (Top Products / Quick Links / Features / Resources), the
     "Newsletter" column mounting the **`NewsletterForm` island**
     (`client:load`: email field + ArrowRight submit → `role="status"`
     "Thanks for subscribing!"), then the bar with `© 2026 Pinnacle. All
rights reserved.`, four 36px brand circles Facebook / X / Instagram /
     LinkedIn via `BrandIcon.astro`, and "More templates at Component Dock"
     → `https://www.componentdock.com/`.
- **Tokens (measured from the React port's `src/index.css`):** brand
  yellow `#f9cc41` + `brand-dark #e2b62a` (hover) + the yellow
  `--color-primary-50…900` ramp (`#fef9e7`→`#6b4d09`, primary-400 =
  `#f9cc41`, primary-500 = `#f0b91f`, primary-600 = `#d9a312`) redeclared
  after the shared `tokens.css` (indigo `#4f46e5`/`#6366f1`/`#4338ca`/
  `#eef2ff` asserted absent), ink `#262533` (dark navy, same value as
  night), mist `#8f8f8f`, paper `#f9f9ff`, night `#262533`, `@theme
static` + `@custom-variant dark`, **Oswald 400–700 (display) + Roboto
  300–700 (body) in one Google Fonts link** (the original's own
  typefaces, replacing the shared Inter stack).
- **Interactivity:** four React islands — `NavControls` (dark flip +
  hamburger + mobile menu), `Hero` (3-slide carousel with dots),
  `Portfolio` (Load More reveal), `NewsletterForm` (subscribe →
  confirmation), all `client:load`. Everything else (navbar chrome, about,
  overview, estimate, testimonials, footer columns, copyright bar) is
  static `.astro` markup with zero client JS.

Pinnacle lives in `apps/pinnacle` and renders shared button styling as
plain `.astro` markup (static pages do not ship React components).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Pinnacle"
(plus a yellow dot), anchor links to the page's sections, a dark-mode
toggle button, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Pinnacle page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Pinnacle" and links to
  Home, About, Projects, Service, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle label SHALL read "Light mode" while dark and "Dark
  mode" while light

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** the menu SHALL list all five section links
- **AND** the user SHALL be able to close the menu with the close control
  or by following a link inside it

### Requirement: Hero section

The system SHALL render a full-width hero carousel with a headline and a
"Details" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Dream Heaven City"
- **AND** it SHALL show a "Details" button

#### Scenario: Hero carousel navigation

- **GIVEN** the hero carousel is rendered
- **WHEN** the user presses the next/previous buttons or a dot indicator
- **THEN** the active slide SHALL change accordingly, and the previous
  button SHALL wrap from the first slide to the last

### Requirement: About section

The system SHALL render an about section with a heading, copy, and a "26
Years of Creativity" badge.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "We've been creating Awesome Since
  1992"
- **AND** it SHALL show a "26 Years of Creativity" badge
- **AND** it SHALL show a "Read More" link

### Requirement: Overview section

The system SHALL render an overview section with four stat counters.

#### Scenario: Overview content

- **GIVEN** the page is rendered
- **WHEN** the overview section is displayed
- **THEN** it SHALL show four stat counters (286+, 942+, 263+, 2000+)
  with labels

### Requirement: Portfolio section

The system SHALL render a portfolio section with project cards and a "Load
More Projects" button.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL show four project cards with dates, titles, and "Read
  More" links

#### Scenario: Load more projects

- **GIVEN** the portfolio section is displayed
- **WHEN** the user presses "Load More Projects"
- **THEN** additional project cards SHALL appear

### Requirement: Estimate call to action

The system SHALL render a yellow call-to-action band with a "Get Estimate"
button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the call-to-action section is displayed
- **THEN** it SHALL show a "Get to Know Project Estimate?" heading
- **AND** it SHALL show a "Get Estimate" button

### Requirement: Testimonials

The system SHALL render a testimonials section with quote cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show a "What People Say About Us" heading
- **AND** it SHALL show quote cards attributing "Falcon Astle"

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show link columns (Top Products, Quick Links,
  Features, Resources)
- **AND** it SHALL show a newsletter form with an email field and
  subscribe button
- **AND** it SHALL show social links (Facebook, X, Instagram, LinkedIn)
- **AND** it SHALL show a copyright line

#### Scenario: Newsletter subscribe

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user enters an email and presses subscribe
- **THEN** a confirmation message SHALL appear and the email field SHALL
  no longer be shown

### Requirement: Page composition

The system SHALL compose all sections in a single static page with banner,
main and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Pinnacle page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Pinnacle — Architecture Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (README binding rule). The credit is chrome, not source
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
under `apps/pinnacle/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/pinnacle/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx astro check` clean in `apps/pinnacle`
- [x] `npx eslint .` 0 errors
- [x] `npx vitest run` all pass with 100% coverage on island code
- [x] `npm run build` succeeds — `dist/index.html` produced
- [x] `npx openspec validate --specs` passes
- [x] TEMPLATES.md Sparsh (first occurrence) marked `[x]`
- [x] Navigation bar — "Pinnacle." wordmark, five anchor links, dark-mode
      toggle (starts dark), hamburger mobile menu with five links closing on
      link click (React island `NavControls`)
- [x] Hero section — h1 "Dream Heaven City" + "Details" link + the
      pinnacle-hero-1…3 carousel with prev/next chevrons and three dots
      (React island `Hero`)
- [x] About section — "About our Company" eyebrow, "We've been creating
      Awesome Since 1992" heading, the 26 / Years of Creativity badge, two
      paragraphs, "Read More" link
- [x] Overview section — 286+ / 942+ / 263+ / 2000+ with their four
      labels on `bg-night`
- [x] Portfolio section — "OUR PORTFOLIO" eyebrow + "Latest Completed
      Projects" heading + four project cards with "Read More" and the "Load
      More Projects" reveal (React island `Portfolio`)
- [x] Estimate section — "Get to Know Project Estimate?" heading + "Get
      Estimate" button on the yellow band
- [x] Testimonials section — "What People Say About Us" heading + two
      Falcon Astle quote cards
- [x] Footer — Top Products / Quick Links / Features / Resources
      columns, newsletter island, four social circles, copyright + Component
      Dock credit
- [x] Page composition — header/main/footer landmarks, title "Pinnacle —
      Architecture Template", Oswald + Roboto Google Fonts link
- [x] Island budget — exactly four `astro-island` elements
      (`client="load"`): NavControls, Hero, Portfolio, NewsletterForm
- [x] Component Dock attribution — footer link to
      https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
