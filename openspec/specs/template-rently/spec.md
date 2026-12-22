# Template: Rently (Car Rental Template)

## Purpose

Rently is a single-page car rental landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Carbook" website template design
(source: https://colorlib.com/wp/template/carbook/), built under a DIFFERENT
name (Rently — the React reference already renamed it and kept the rental
branding) per the monorepo naming mandate (never reuse the ColorLib source
name), with the monorepo stack: Astro (static output, no server adapter) +
Tailwind CSS 4 + TypeScript (strict), with React islands only where the design
needs behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/rently` recreates
https://colorlib.com/wp/template/carbook/ (ColorLib "Carbook" — free car
rental website template). The primary implementation reference is the finished
React port `free-react-templates/apps/rently`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Carbook" — free car rental website template; the
  demo's brand is "Rently" (the React reference renamed it), keeping the same
  section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/rently`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (blue brand `#1089ff` /
  `#0b6fd6` measured from the reference stylesheet, green accent `#01d28e`,
  ink `#212529`, mist `#6c757d`, paper `#f8f9fa`, coal `#343a40`). The
  TEMPLATES.md screenshot (`carbook-free-template.jpg`) is the visual
  reference.
- **Photography:** the reference authors seeded photos exclusively as CSS
  `background-image` — the hero band (1920×1080), four car cards (600×400
  each), three testimonial avatars (200×200 each) and three blog cards
  (600×400 each) — **11 `picsum.photos` seeded URLs, zero `<img>`
  elements** (no local assets, no `astro:assets` pipeline).
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): sticky `bg-coal` bar — "Rently" wordmark with a blue
     dot → `#home`, seven desktop links (`hidden lg:flex`): Home → `#home`,
     About → `#about`, Services → `#services`, Pricing → `#vehicles`,
     Cars → `#vehicles`, Blog → `#blog`, Contact → `#contact`, a
     blue-outlined text dark-mode toggle button ("Dark mode" / "Light
     mode", LIGHT by default — the reference persists NOTHING, it only
     toggles the `.dark` class on `<html>`), and the `lg:hidden`
     hamburger opening a fixed full-screen drawer (brand row + X close +
     `#mobile-menu` nav with the same seven links, closing on link click
     or the X button — no Escape handler in the reference).
  2. Hero (`#home`, static band): seeded 1920×1080 background under a
     `bg-coal/70` overlay — kicker "Premium car rental", H1 "Fast & Easy
     Way To Rent A Car" ("Rent A Car" brand-coloured), the two-sentence
     Duden paragraph, and a plain `Play intro video` button (the reference
     wires no behaviour) with the Play glyph + "Easy steps for renting a
     car" label.
  3. Steps (`#steps`, static): paper band — kicker "Rent a car" + H2
     "Make your trip", four cards (Better Way to Rent Your Perfect Cars /
     Choose Your Pickup Location / Select the Best Deal / Reserve Your
     Rental Car) with KeyRound / MapPin / BadgeDollarSign / CalendarCheck
     glyphs in blue discs, "Step 1…4" eyebrows, and a plain primary
     Button "Reserve Your Perfect Car" (the reference wires no handler).
  4. Vehicles (`#vehicles`, static): kicker "What we offer" + H2
     "Feeatured Vehicles" (the reference's own spelling), four cards
     (Mercedes Grand Sedan × Sedan / Convertible / SUV / Coupe) — each
     with a seeded 600×400 photo carrying a `bg-coal/70` price strip
     (`$500` + "From /Day"), H3 "Mercedes Grand Sedan" → `#vehicles`, the
     type label, and outline "Book now" + "Details" links → `#vehicles`
     (shared ButtonLink `outline sm` classes hand-merged with
     `border-coal/20 text-coal hover:bg-coal hover:text-white`).
  5. About (`#about`, static): paper band — kicker "About us" + H2
     "Welcome to Rently", the Vokalia/Consonantia paragraph and the copy
     paragraph, plus a plain primary Button "Search Vehicle" (no handler
     in the reference).
  6. Services (`#services`, static): kicker "Our Services" + H2 "Our
     Latest Services", four cards (Wedding Ceremony / City Transfer /
     Airport Transfer / Whole City Tour) with Gift / Building2 / Plane /
     Map glyphs in `bg-brand/10` discs.
  7. Driver CTA (`#earn`, static): `from-brand to-brand-dark` gradient
     band — kicker "Earn with Rently", H2 "Do You Want To Earn With Us?
     So Don't Be Late.", and a white override Button "Become A Driver"
     (merged classes: `shrink-0 border border-white/40 bg-white
     text-brand hover:bg-white/90`).
  8. Testimonials (`#testimonials`, static): paper band — kicker
     "Testimonial" + H2 "Happy Clients", three cards, each with the Quote
     glyph, a 5-star row (`aria-label="5 out of 5 stars"`, stars
     `fill-accent`), the shared Vokalia paragraph, a seeded 200×200
     avatar, "Roger Scott" and one distinct role (Marketing Manager /
     Interface Designer / UI Designer).
  9. Blog (`#blog`, static): kicker "Blog" + H2 "Recent Blog", three
     cards with seeded 600×400 photos, meta row ("July. 24, 2019" →
     `#blog`, Admin, MessageCircle + 3), H3 "Why Lead Generation is Key
     for Business Growth" → `#blog`, the Duden blurb, and "Read more" +
     ChevronRight → `#blog`.
  10. Footer (`#contact`, static): `bg-coal` — "About Rently" blurb + 3
      social roundels (inline brand paths, → `#contact`), Information
      (5 links → `#home`), Customer Support (5 links → `#home`), "Have a
      Questions?" with MapPin / Phone / Mail rows, "© 2026 Rently. All
      rights reserved." and the Component Dock credit.
- **Design tokens:** `@theme static` — brand blue `#1089ff` /
  `--color-brand-dark` `#0b6fd6`, accent green `#01d28e`, ink `#212529`,
  mist `#6c757d`, paper `#f8f9fa`, coal `#343a40`, plus the
  `--color-primary-50…900` blue scale so the shared ui Button/ButtonLink
  `primary` variant resolves to the brand; **Poppins fills both
  `--font-sans` and `--font-display`** in one Google Fonts link (weights
  400–800), and `html { scroll-behavior: smooth }` in the base layer.
- **Icons:** 17 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: Menu / X (navbar
  island), Play (hero), KeyRound / MapPin / BadgeDollarSign /
  CalendarCheck (steps), Gift / Building2 / Plane / Map (services),
  Quote / Star (testimonials), MessageCircle / ChevronRight (blog) and
  MapPin / Phone / Mail (footer). Lucide's `line` nodes fold into
  `M … L …`; nodes that only carry a circle or a rect ship through the
  `circles` / `rects` branches (KeyRound's dot carries a fill;
  CalendarCheck / Gift / Mail carry rects). No icon package ships; the
  three footer social marks are the reference's inline brand paths.
- **Interactivity split:** exactly ONE React island — `Navbar` (drawer +
  dark flip). Every other band has no behaviour in the reference (the
  Play button, the three primary Buttons and the vehicle links are plain
  decoration), so all of it ships as static `.astro`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Rently", anchor links to the page's sections, a dark-mode toggle button,
and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Rently page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Rently" and seven links
  (Home, About, Services, Pricing, Cars, Blog, Contact) pointing at the
  page's sections
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the preference SHALL NOT be persisted (the reference stores
  nothing — no localStorage, no head theme script)

#### Scenario: Mobile drawer

- **GIVEN** the navbar is rendered at any width
- **WHEN** the hamburger button is pressed
- **THEN** a full-screen drawer with a `#mobile-menu` navigation SHALL open
- **AND** pressing the X button or any drawer link SHALL close it

### Requirement: Hero section

The system SHALL render a full-width image hero with a headline.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Fast & Easy Way To Rent A
  Car" with the final phrase brand-coloured
- **AND** it SHALL show the "Premium car rental" kicker, the Duden
  paragraph and the plain "Play intro video" button

### Requirement: Booking steps section

The system SHALL render a booking steps section with four steps.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the booking steps section is displayed
- **THEN** it SHALL contain a "Rent a car" kicker and a heading "Make your
  trip"
- **AND** it SHALL show the four steps ending in "Reserve Your Rental Car"
  with a "Reserve Your Perfect Car" button

### Requirement: Featured vehicles

The system SHALL render a featured vehicles section with car cards.

#### Scenario: Vehicles content

- **GIVEN** the page is rendered
- **WHEN** the vehicles section is displayed
- **THEN** it SHALL contain a heading "Feeatured Vehicles"
- **AND** it SHALL show four car cards, each with a $500 daily price and
  "Book now" / "Details" links

### Requirement: About section

The system SHALL render an about section with a search button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain an "About us" kicker and a heading "Welcome to
  Rently"
- **AND** it SHALL show a "Search Vehicle" button

### Requirement: Services section

The system SHALL render a services section with four service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Our Latest Services"
- **AND** it SHALL show cards for Wedding Ceremony, City Transfer,
  Airport Transfer, and Whole City Tour

### Requirement: Driver CTA

The system SHALL render a driver recruitment band.

#### Scenario: Driver CTA content

- **GIVEN** the page is rendered
- **WHEN** the driver CTA is displayed
- **THEN** it SHALL show the "Earn with Rently" kicker and the headline
  "Do You Want To Earn With Us? So Don't Be Late."
- **AND** it SHALL show a "Become A Driver" button

### Requirement: Testimonials section

The system SHALL render a testimonials section with quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a "Testimonial" kicker and a heading "Happy
  Clients"
- **AND** it SHALL show three "Roger Scott" quotes with distinct roles

### Requirement: Blog section

The system SHALL render a recent blog section with post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a "Blog" kicker and a heading "Recent Blog"
- **AND** it SHALL show at least three post cards dated "July. 24, 2019"

### Requirement: Footer

The system SHALL render a footer with link columns, contact details, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "About Rently" and link columns (Information,
  Customer Support, Have a Questions?) with contact details
- **AND** it SHALL show a copyright line "© 2026 Rently. All rights
  reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Rently page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Rently — Car Rental Template"

### Requirement: Island budget

The page SHALL ship client JavaScript ONLY where the reference has
behaviour: exactly one `client:load` React island (`Navbar`). Every other
band SHALL be static `.astro` markup, and the `.astro` files SHALL be
verified by `npx astro check` plus the build-output test (they are excluded
from coverage instrumentation — see docs/verification.md).

#### Scenario: Exactly one island

- **GIVEN** the built `dist/index.html`
- **WHEN** the astro-island elements are counted
- **THEN** exactly one island SHALL be present, `client="load"`, rendering
  the Navbar

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/rently/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/rently/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Spec committed before the first test execution and the first build
      (strict spec-first: this file lands in its own commit with no app
      source at that commit)
- [ ] TDD: island tests written per component, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [ ] `npx astro check` clean for `apps/rently`
- [ ] `npx eslint .` exits 0
- [ ] `npx vitest run` all green with 100% coverage thresholds met
      (`.astro` files excluded per docs/verification.md, verified via
      `astro check` + the build-output test)
- [ ] `npm run build` succeeds (`apps/rently/dist/` produced)
- [ ] Build-output test asserts the exported HTML: landmarks, headings,
      island budget, SSR states, copy, anchors, entities, geometry, and
      the Component Dock footer link (every assertion pre-measured against
      the real `dist/` with a scratch census script)
- [ ] Provenance sweeps: no source-site name/URL anywhere under
      `apps/rently/` (source and dist), and no source slug in filenames
- [ ] TEMPLATES.md line flipped `[~]` → `[x]`, README counts regenerated,
      PIPELINE.md updated
- [ ] Navbar — site name "Rently", seven section links, dark toggle,
      mobile drawer
- [ ] Hero — level-1 heading "Fast & Easy Way To Rent A Car" and the
      "Play intro video" button
- [ ] Steps section — "Rent a car" + "Make your trip" with four steps and
      the "Reserve Your Perfect Car" button
- [ ] Vehicles section — "What we offer" + "Feeatured Vehicles" with four
      cards ($500 / Book now / Details)
- [ ] About section — "About us" + "Welcome to Rently" + "Search Vehicle"
- [ ] Services section — "Our Services" + "Our Latest Services" with four
      cards
- [ ] Driver CTA — "Earn with Rently" + the earn headline + "Become A
      Driver"
- [ ] Testimonials section — "Testimonial" + "Happy Clients" with three
      Roger Scott quotes
- [ ] Blog section — "Blog" + "Recent Blog" with three dated cards
- [ ] Footer — About Rently, three link columns, contact details,
      copyright line
- [ ] Page composition — banner/main/contentinfo landmarks and the
      document title
- [ ] Exactly one client:load island (Navbar)
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
