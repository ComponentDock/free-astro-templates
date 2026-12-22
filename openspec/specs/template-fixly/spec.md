# Template: Fixly (Auto Repair Template)

## Purpose

Fixly is a single-page auto repair shop landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Carepair" website template design
(source: https://colorlib.com/wp/template/carepair/), built under a DIFFERENT
name (Fixly — the React reference already renamed it and kept the auto-repair
branding) per the monorepo naming mandate (never reuse the ColorLib source
name), with the monorepo stack: Astro (static output, no server adapter) +
Tailwind CSS 4 + TypeScript (strict), with React islands only where the design
needs behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/fixly` recreates
https://colorlib.com/wp/template/carepair/ (ColorLib "Carepair" — free auto
repair shop website template). The primary implementation reference is the
finished React port `free-react-templates/apps/fixly`, ported
section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Carepair" — auto repair shop website template; the
  demo's brand is "Fixly" (the React reference renamed it), keeping the same
  section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/fixly`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (red brand `#e02f33` /
  `--color-brand-dark` `#b81f23` measured from the reference stylesheet,
  navy accent `#1a508b`, ink `#212529`, mist `#6c757d`, paper `#f8f9fa`,
  coal `#111111`). The TEMPLATES.md screenshot (`carepair-free-template-1.jpg`)
  is the visual reference.
- **Photography:** the reference authors seeded photos exclusively as CSS
  `background-image` — the hero band (2 slides, 1920×1080 each), the
  appointment band (1920×600), the stats band (1920×600), two mechanic
  cards (400×400 each), three testimonial avatars (200×200 each), three
  blog cards (600×400 each) and the footer band (1920×800) — **13
  `picsum.photos` seeded URLs, zero `<img>` elements** (no local assets, no
  `astro:assets` pipeline).
- **Section order (1:1, from the React reference):**
  1. Top bar (static): `bg-accent` navy strip — Clock glyph + "Monday -
     Friday 8:00AM-8:00PM", Phone glyph + "Call Us: +2 392 3929 210"
     (`tel:+239****9210`), MapPin glyph + "Location".
  2. Navbar (ISLAND): sticky `bg-coal` bar with `border-b border-white/10`
     — Wrench glyph in a `bg-brand` rounded square + "Fixly" wordmark with
     the brand dot and the "Auto Repair Shop" sub-line → `#home`, six
     desktop links (`hidden lg:flex`): Home → `#home`, About → `#about`,
     Services → `#services`, Gallery → `#gallery`, Blog → `#blog`,
     Contact → `#contact`, the brand-filled "Make An Appointment" pill with
     the CalendarCheck glyph → `#appointment` (`hidden sm:inline-flex`),
     a TEXT dark-mode toggle button ("Dark mode" / "Light mode", LIGHT by
     default — the reference persists NOTHING, it only toggles the `.dark`
     class on `<html>`), and the `lg:hidden` hamburger opening a fixed
     full-screen drawer (brand row + X close + `#mobile-menu` nav with the
     same six links plus the appointment pill, closing on link click or the
     X button — no Escape handler in the reference).
  3. Hero (`#home`, ISLAND — 2-slide carousel): seeded 1920×1080
     background under a `bg-coal/70` overlay — slide 1 kicker "Welcome to
     Fixly Auto Repair Shop" / H1 "Looking for the Right Vehicle Repair
     Service?" / copy / brand "Make An Appointment" Button (size `lg`) +
     outline "See Services" ButtonLink → `#services`; slide 2 kicker
     "Fixly Auto Repair Shop" / H1 "Best Auto Repair Shop and Maintenance
     Services" / its own copy; round ChevronLeft / ChevronRight prev-next
     buttons at bottom centre wrap around the two slides.
  4. Intro (`#about`, static): white band, 2-col grid — left "Contact
     Details" card on `bg-paper` (Phone / MapPin / Clock rows: "Call us
     now" +2 392 3929 210, "Location" 203 Fake St. Mountain View, San
     Francisco, "Open hours" Mon – Fri: 8:00AM – 8:00PM); right kicker
     "About our shop" + H2 "Your Trusted Auto Repair & Maintenance
     Experts" + the Vokalia/Consonantia paragraph + three ButtonLinks
     (brand-filled "Make An Appointment" → `#appointment`, outline
     "Maintenance Services" and "More Services" → `#services`).
  5. Why Choose Us (`#gallery`, static): `bg-paper` band — kicker "Our
     advantages" + H2 "Why Choose Us?" + four cards (Expert Mechanics /
     Users, Convenient Place / MapPin, Modern Equipments / Cog, Fast
     Service Delivery / Zap) with white-on-brand round icon discs.
  6. Appointment band (`#appointment`, static): seeded 1920×600 background
     under a `bg-brand/80` overlay — kicker "Book your visit" + H2
     "Schedule Your Appointment Today!" + white override ButtonLink "Make
     An Appointment" → `#contact`.
  7. Services (`#services`, static): white band — kicker "What we offer" +
     H2 "This is our some of the many auto repair services we offer" (the
     reference's own copy) + twelve cards (General Auto Repair &
     Maintenance / Wrench, Brake Repair and Replacement / Car, Air
     Conditioning A/C Repair / Thermometer, Tire Repair and Replacement /
     Gauge, Fuel System Repair / Droplet, Exhaust System Repair / Car,
     Engine Cooling System Maintenance / Thermometer, Electrical
     Diagnostics / Cpu, Oil Change / Droplet, Tune Up / Gauge, Wheel
     Alignment / Wrench, Computer Diagnostic Testing / Battery) in
     `bg-brand` rounded-square icon tiles.
  8. Steps (static): `bg-paper` band — kicker "How it works" + H2 "Get Car
     Repair In Easy Steps" + three numbered cards (1 Get A Free Quote, 2
     Book Car Inspection, 3 Get Your Car Fixed) with the brand number
     circle overlapping the card top + two ButtonLinks (outline "Learn
     More" → `#about`, brand-filled "Book An Appointment" →
     `#appointment`).
  9. Stats (static): seeded 1920×600 background under a `bg-coal/80`
     overlay — kicker "Our track record" + H2 "Technical Statistics" + four
     counter cards (20 Expert Mechanics / Users, 3,200+ Happy Customers /
     Smile, 98% Repair Success / Car, 100% Satisfaction Rate / Percent)
     with brand glyphs; values ship already formatted
     (`toLocaleString('en-US')` at build time: `3,200+`), no count-up
     behaviour in the reference.
  10. Mechanics (static): white band — kicker "Our team" + H2 "Expert
      Mechanics" + two cards (Jason Smith / Auto Repair Expert, Jeffrey
      Rockenson / Senior Mechanic) each with a seeded 400×400 photo.
  11. Testimonials (`#testimonials`, static): `bg-paper` band — kicker
      "Testimonial" + H2 "Happy Customers" + three cards, each with the
      Quote glyph, a 5-star row (`aria-label="5 out of 5 stars"`, stars
      `fill-accent`), the shared Vokalia paragraph, a seeded 200×200
      avatar, "Roger Scott" and one distinct role (Marketing Manager /
      Interface Designer / UI Designer).
  12. Blog (`#blog`, static): white band — kicker "Blog" + H2 "Recent
      From Blog" + three cards with seeded 600×400 photos, meta row
      ("Aug. 5, 2026" → `#blog`, Admin, MessageCircle + 3), H3 → `#blog`
      (Tips on How to Maintain Your Brand New Car / 5 Signs Your Brakes
      Need Attention Right Now / Why Regular Oil Changes Extend Engine
      Life), the Duden blurb, and "Read more" + ChevronRight → `#blog`.
  13. Footer (`#contact`, static): seeded 1920×800 background under a
      `bg-coal/95` overlay — "Fixly Auto Repair Shop" blurb + 3 social
      roundels (inline brand paths Facebook / X / Instagram, → `#contact`),
      Services (5 links → `#services`), Recent Posts (3 links → `#blog`),
      "Have a Questions?" with MapPin / Phone / Mail rows (203 Fake St.
      Mountain View, +2 392 3929 210, info@yourdomain.com), "© 2026
      Fixly. All rights reserved." and the Component Dock credit.
- **Design tokens:** `@theme static` — brand red `#e02f33` /
  `--color-brand-dark` `#b81f23`, accent navy `#1a508b`, ink `#212529`,
  mist `#6c757d`, paper `#f8f9fa`, coal `#111111`, plus the
  `--color-primary-50…900` red scale so the shared ui Button/ButtonLink
  `primary` variant resolves to the brand; **Roboto fills both
  `--font-sans` and `--font-display`** in one Google Fonts link (weights
  400;500;700;900), and `html { scroll-behavior: smooth }` in the base
  layer.
- **Icons:** 24 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: Wrench / Menu / X /
  CalendarCheck (navbar island), ChevronLeft / ChevronRight (hero island),
  Clock / MapPin / Phone (top bar, intro, footer), Users / Cog / Zap
  (why-choose-us), Wrench / Car / Thermometer / Gauge / Droplet / Cpu /
  Battery (services), Users / Smile / Car / Percent (stats), Quote / Star
  (testimonials), MessageCircle / ChevronRight (blog). Lucide's `line`
  nodes fold into `M … L …`; nodes that only carry a circle or a rect ship
  through the `circles` / `rects` branches (MapPin's disc, Mail's rect,
  CalendarCheck's rect). No icon package ships; the three footer social
  marks are the reference's inline brand paths.
- **Interactivity split:** exactly TWO React islands — `Navbar` (drawer +
  dark flip) and `Hero` (the two-slide prev/next carousel). Every other
  band has no behaviour in the reference (all primary buttons are plain
  decoration, the counters ship their final values), so all of it ships as
  static `.astro`.

## Requirements

### Requirement: Top bar

The system SHALL render an accent top bar with opening hours, a phone link
and a location label.

#### Scenario: Top bar content

- **GIVEN** the Fixly page is rendered
- **WHEN** the page loads
- **THEN** the top bar SHALL show "Monday - Friday 8:00AM-8:00PM", the
  "Call Us: +2 392 3929 210" link and the "Location" label

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Fixly", anchor links to the page's sections, an appointment button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Fixly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Fixly" and links to
  Services and Blog (and the other section links)
- **AND** the navbar SHALL show a "Make An Appointment" button and a
  dark-mode toggle button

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

The system SHALL render a full-width image hero as a two-slide carousel
with a headline and two buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Looking for the Right
  Vehicle Repair Service?"
- **AND** it SHALL show "Make An Appointment" and "See Services" buttons

#### Scenario: Slide navigation

- **GIVEN** the hero carousel is displayed on its first slide
- **WHEN** the next-slide button is pressed
- **THEN** the hero SHALL show the second slide ("Best Auto Repair Shop
  and Maintenance Services")
- **AND** pressing previous from the first slide SHALL wrap to the last
  slide, and next from the last SHALL wrap to the first

### Requirement: Intro section

The system SHALL render an intro section pairing a contact-details card
with an about block.

#### Scenario: Intro content

- **GIVEN** the page is rendered
- **WHEN** the intro section is displayed
- **THEN** it SHALL contain a "Contact Details" card with phone, location
  and opening hours rows
- **AND** it SHALL show the "Your Trusted Auto Repair & Maintenance
  Experts" heading and three appointment/services links

### Requirement: Why choose us

The system SHALL render a why-choose-us section with four cards.

#### Scenario: Why us content

- **GIVEN** the page is rendered
- **WHEN** the why-choose-us section is displayed
- **THEN** it SHALL contain a heading "Why Choose Us?"
- **AND** it SHALL show cards for Expert Mechanics, Convenient Place, and
  Modern Equipments

### Requirement: Appointment band

The system SHALL render an appointment call-to-action band.

#### Scenario: Appointment band content

- **GIVEN** the page is rendered
- **WHEN** the appointment band is displayed
- **THEN** it SHALL contain the heading "Schedule Your Appointment Today!"
- **AND** it SHALL show a "Make An Appointment" button

### Requirement: Services section

The system SHALL render a services section with at least ten services.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show services including General Auto Repair, Brake
  Repair, and Oil Change

### Requirement: Steps section

The system SHALL render an easy-steps section with three steps.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the steps section is displayed
- **THEN** it SHALL contain a heading "Get Car Repair In Easy Steps"
- **AND** it SHALL show the steps Get A Free Quote, Book Car Inspection,
  and Get Your Car Fixed

### Requirement: Statistics section

The system SHALL render a technical statistics section with counters.

#### Scenario: Statistics content

- **GIVEN** the page is rendered
- **WHEN** the statistics section is displayed
- **THEN** it SHALL contain a heading "Technical Statistics"
- **AND** it SHALL show four counters with their final values (20,
  3,200+, 98%, 100%)

### Requirement: Mechanics section

The system SHALL render a mechanics section with team cards.

#### Scenario: Mechanics content

- **GIVEN** the page is rendered
- **WHEN** the mechanics section is displayed
- **THEN** it SHALL contain a heading "Expert Mechanics"
- **AND** it SHALL show at least two mechanic cards with names

### Requirement: Testimonials section

The system SHALL render a testimonials section with at least one quote.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Happy Customers"
- **AND** it SHALL show at least one testimonial quote

### Requirement: Blog section

The system SHALL render a recent blog section with post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Recent From Blog"
- **AND** it SHALL show at least three post cards

### Requirement: Footer

The system SHALL render a footer with link columns, contact details, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Services, Recent Posts) and a
  copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Fixly app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Fixly — Auto Repair Template"

### Requirement: Island budget

The page SHALL ship client JavaScript ONLY where the reference has
behaviour: exactly two `client:load` React islands (`Navbar` — dark flip +
drawer, `Hero` — two-slide carousel). Every other band SHALL be static
`.astro` markup, and the `.astro` files SHALL be verified by `npx astro
check` plus the build-output test (they are excluded from coverage
instrumentation — see docs/verification.md).

#### Scenario: Exactly two islands

- **GIVEN** the built `dist/index.html`
- **WHEN** the astro-island elements are counted
- **THEN** exactly two islands SHALL be present, both `client="load"`,
  rendering the Navbar and the Hero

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
under `apps/fixly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/fixly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec committed before the first test execution and the first build
      (strict spec-first: this file lands in its own commit with no app
      source at that commit)
- [x] TDD: island tests written per component, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [x] `npx astro check` clean for `apps/fixly`
- [x] `npx eslint .` exits 0
- [x] `npx vitest run` all green with 100% coverage thresholds met
      (`.astro` files excluded per docs/verification.md, verified via
      `astro check` + the build-output test)
- [x] `npm run build` succeeds (`apps/fixly/dist/` produced)
- [x] Build-output test asserts the exported HTML: landmarks, headings,
      island budget, SSR states, copy, anchors, entities, geometry, and
      the Component Dock footer link (every assertion pre-measured against
      the real `dist/` with a scratch census script)
- [x] Provenance sweeps: no source-site name/URL anywhere under
      `apps/fixly/` (source and dist), and no source slug in filenames
- [x] TEMPLATES.md line flipped `[~]` → `[x]`, README counts regenerated,
      PIPELINE.md updated
- [x] Top bar — hours, phone link, location label
- [x] Navbar — site name "Fixly", section links, appointment button, dark
      toggle, mobile drawer
- [x] Hero — level-1 heading "Looking for the Right Vehicle Repair
      Service?" with the two-slide carousel and both buttons
- [x] Intro section — "Contact Details" card + "Your Trusted Auto Repair
      & Maintenance Experts"
- [x] Why choose us — "Why Choose Us?" with four cards
- [x] Appointment band — "Schedule Your Appointment Today!"
- [x] Services section — twelve services including General Auto Repair,
      Brake Repair, Oil Change
- [x] Steps section — "Get Car Repair In Easy Steps" with three steps
- [x] Statistics section — "Technical Statistics" with four final values
- [x] Mechanics section — "Expert Mechanics" with two named cards
- [x] Testimonials section — "Happy Customers" with three Roger Scott
      quotes
- [x] Blog section — "Recent From Blog" with three post cards
- [x] Footer — Services / Recent Posts columns, contact details,
      copyright line
- [x] Page composition — banner/main/contentinfo landmarks and the
      document title
- [x] Exactly two client:load islands (Navbar, Hero)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
