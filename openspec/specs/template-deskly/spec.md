# Template: Deskly (Coworking Space Landing)

## Purpose

Deskly is a single-page coworking space landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Workhub" website template design
(source: https://colorlib.com/wp/template/workhub/), built under a
DIFFERENT name (Deskly — evokes "desk", fitting a coworking brand) per the
monorepo naming mandate (never reuse the ColorLib source name), with the
monorepo stack: Astro (static output, no server adapter) + Tailwind CSS 4 +
TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/deskly` recreates
https://colorlib.com/wp/template/workhub/ (ColorLib "Workhub" — free
coworking / shared-office website template). The primary implementation
reference is the finished React port `free-react-templates/apps/deskly`,
ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Workhub" — free coworking space website template;
  the source demo's internal brand is "WorkHub"; the recreation brands
  itself **Deskly** instead (the React reference already made this rename
  and kept the demo's coworking content — Austin locations, hot desks,
  private offices, membership pricing), keeping the same section structure,
  content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/deskly`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (amber brand ramp extracted
  from the live demo's stylesheet). The TEMPLATES.md screenshot
  (`workhub-template-…jpg`) is the visual reference.
- **Photography:** the reference DOES author seeded photos — one wide
  interior photo in the hero and one photo per space card (4), all
  `picsum.photos` seeded URLs shipped as plain `<img>` (no local assets,
  no `astro:assets` pipeline).
- **Section order (1:1, from the React reference):**
  1. Header (island): fixed translucent `header` (`fixed left-0 right-0
top-0 z-50 border-b bg-white/80 backdrop-blur-lg`) — amber Building2
     tile + "Deskly" wordmark → `#home` (accessible name "Deskly home");
     six desktop links (`hidden lg:flex`): About / Spaces / Amenities /
     Community / Pricing / Contact; right cluster: dark-mode toggle
     (`aria-label="Toggle dark mode"`, LIGHT by default — the stored value
     `'dark'` opts in, persisted under the `theme` key) and the amber
     "Book a Tour" pill → `#contact`; mobile: the `lg:hidden` hamburger
     with the `#mobile-menu` drawer (the same six links + a full-width
     "Book a Tour" CTA, closing on link/CTA click or Escape,
     `aria-expanded`/`aria-controls` on the button).
  2. Hero (`#home`, static): amber-tinted `from-primary-50 to-white`
     gradient band — Star badge "Austin's Premier Coworking Space", H1
     "Where Great Work **Happens Together**" (the second sentence is an
     amber span), the flexibility blurb, three CTAs (amber "Book a Free
     Tour" → `#contact`, sage-green outline "View Plans" → `#pricing`,
     ghost "Watch Demo" with a Play icon → `#about`), the 4-stat row
     (500+ Members / 3 Locations / 95% Occupancy / 4.9 Google Rating), and
     a wide 1600×800 seeded interior photo (`shadow-2xl ring-1`).
  3. Spaces (`#spaces`, static): eyebrow "Spaces", H2 "Find Your Perfect
     Workspace", sub; 4 cards (600×400 seeded photo with hover zoom, icon
     chip, title, description, "Reserve" link → `#contact` with an
     ArrowRight): Hot Desk (Armchair), Dedicated Desk (Users), Private
     Office (Building2), Meeting Rooms (DoorOpen).
  4. Amenities (`#amenities`, static): `bg-gray-50` band, eyebrow
     "Amenities", H2 "Everything You Need", sub; 8 cards (amber icon chip,
     title, description): High-Speed WiFi (Wifi), Free Coffee & Snacks
     (Coffee), 24/7 Access (Clock), Phone Booths (Phone), Event Space
     (CalendarDays), Bike Storage (Bike), Showers (ShowerHead), Printing
     (Printer).
  5. Community (`#community`, static): eyebrow "Community", H2 "Join a
     Thriving Community", sub; 3 event cards (amber icon chip + a
     CalendarClock mark, title, "date · time" line, description, outline
     "RSVP" `ButtonLink` → `#contact`): Startup Pitch Night (Zap), Web Dev
     Meetup (Users), Networking Lunch (PartyPopper).
  6. Pricing (`#pricing`, ISLAND): eyebrow "Pricing", H2 "Flexible Plans
     for Every Team", sub; a Monthly/Annual segmented toggle (two
     `aria-pressed` buttons — the ONLY state in this band, so it ships as
     an island); 3 plan cards — Hot Desk $199, Dedicated Desk $349 (MOST
     POPULAR: amber border + ring + badge), Private Office $799 — each with
     a Check-marked feature list (4 / 5 / 5), the description, and an
     amber/outline "Get Started" CTA → `#contact`; the cadence reads
     `/month` and, when annual is active, `/month, billed annually` with
     the discounted prices ($159 / $279 / $639).
  7. Testimonials (`#testimonials`, static): eyebrow "Testimonials", H2
     "What Our Members Say", sub; 3 figure cards (Quote mark, 5 amber
     stars labelled "5 out of 5 stars", quote with curly quotes, name +
     role): Maya Chen (Co-founder, Loopcraft), Diego Alvarez (Freelance
     Developer), Sarah Kim (Product Designer).
  8. FAQ (`#faq`, ISLAND): eyebrow "FAQ", H2 "Frequently Asked
     Questions", sub; 5 accordion items (`aria-expanded` +
     `aria-controls="faq-answer-N"`, all CLOSED on load — `openIndex`
     starts `null`, one open at a time, re-click collapses; the answer
     only renders while open and the panel animates through
     `grid-rows-[1fr]`/`grid-rows-[0fr]`); the rotating ChevronDown;
     footer line "Still have questions? Contact our team" → `#contact`.
  9. CTA band (`#contact`, static): amber `from-primary-600
to-primary-800` gradient, H2 "See It for Yourself", the free-tour
     blurb, two CTAs (white "Schedule a Tour" → `#`, outline
     "Call Us" with a Phone icon → `tel:` number), no commitment line.
  10. Footer (static): `bg-gray-900` — brand block (amber Building2 tile
      - "Deskly" → `#home`, the Austin blurb, an `address` with MapPin /
        Phone / Mail rows), three link columns (Spaces / Company / Support,
        five `#home` links each), `© {year} Deskly. All rights reserved.`,
        and the Component Dock credit line.
- **Palette (`@theme static`, from the React reference's `@theme`):**
  primary amber 50–950 (500 `#f59e0b`, 600 `#d97706` buttons/badge/
  headline highlight, 700 `#b45309` hover, 800 `#92400e`, 900 `#78350f`,
  950 `#451a03`) + secondary sage green (100 `#dcfce7`, 300 `#86efac`,
  500 `#22c55e`, 600 `#16a34a`, 700 `#15803d`, 800 `#166534`, 900
  `#14532d`) — the shared indigo primary is fully re-declared away.
- **Type:** Plus Jakarta Sans 400–800 as BOTH `--font-sans` and
  `--font-display` (the demo's single family) in one Google Fonts link.
- **Interactivity split:** exactly THREE `client:load` islands — `Navbar`
  (dark flip + mobile drawer), `Pricing` (monthly/annual billing toggle),
  `Faq` (single-open accordion). Hero, Spaces, Amenities, Community,
  Testimonials, CtaSection and Footer are static `.astro`: the reference's
  stats, space/event cards and testimonial quotes carry no behaviour, so
  islanding them would ship JS the design does not need.

## Requirements

### Requirement: Header with logo, nav, and actions

The system SHALL render a fixed translucent header as a React island with a
logo mark + wordmark, six navigation links, a dark-mode toggle, a "Book a
Tour" button, and a mobile menu.

#### Scenario: Header content

- **GIVEN** the Deskly page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the logo: an amber Building2 mark in a
  rounded tile plus the wordmark "Deskly" in the display font, linking to
  `#home` with the accessible name "Deskly home"
- **AND** the header SHALL show the desktop nav links About, Spaces,
  Amenities, Community, Pricing, and Contact
- **AND** the header SHALL show an amber "Book a Tour" button targeting
  `#contact`
- **AND** the header SHALL stay fixed at the top when the page scrolls
  (translucent with backdrop blur)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** a drawer SHALL expand listing the six nav links plus a
  full-width "Book a Tour" CTA
- **AND** the button SHALL reflect the expanded state via `aria-expanded`
  and point at `aria-controls="mobile-menu"`
- **AND** the drawer SHALL close when the user presses Escape, activates a
  nav link, or activates the CTA

#### Scenario: Dark mode toggle

- **GIVEN** the header is rendered (light is the default — the exported
  document ships no `dark` class)
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode (Sun when dark, Moon
  when light)
- **AND** the choice SHALL persist across reloads under the `theme` key
  (`'dark'`/`'light'`), and a stored dark choice SHALL be restored after
  hydration without a hydration mismatch

### Requirement: Hero with stats and interior photo

The system SHALL render a hero section with a badge, a headline with an
amber accent span, a subtext, three CTAs, a stats row, and a wide photo.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** the badge SHALL read "Austin's Premier Coworking Space" with a
  Star icon
- **AND** the headline SHALL read "Where Great Work" followed by "Happens
  Together" rendered in the amber primary color
- **AND** the subtext SHALL describe premium coworking spaces, flexible
  desks, private offices, and meeting rooms

#### Scenario: Hero CTAs, stats and photo

- **GIVEN** the hero is displayed
- **WHEN** the user views the call-to-action row
- **THEN** the amber "Book a Free Tour" link SHALL target `#contact`
- **AND** the sage-green outline "View Plans" link SHALL target `#pricing`
- **AND** the ghost "Watch Demo" link with a Play icon SHALL target
  `#about`
- **AND** four stats SHALL show: 500+ Members, 3 Locations, 95% Occupancy,
  4.9 Google Rating
- **AND** a 1600×800 seeded interior photo SHALL render below the stats
  with a shadow and ring

### Requirement: Spaces grid

The system SHALL render the spaces band with four workspace cards.

#### Scenario: Space cards

- **GIVEN** the page is rendered
- **WHEN** the `#spaces` section is displayed
- **THEN** it SHALL show the eyebrow "Spaces", the H2 "Find Your Perfect
  Workspace", and the hot-desk-to-office sub
- **AND** four cards SHALL show: Hot Desk, Dedicated Desk, Private
  Office, Meeting Rooms — each with its own seeded photo, icon chip,
  description, and a "Reserve" link targeting `#contact` with an
  ArrowRight icon

### Requirement: Amenities grid

The system SHALL render the amenities band with eight amenity cards.

#### Scenario: Amenity cards

- **GIVEN** the page is rendered
- **WHEN** the `#amenities` section is displayed
- **THEN** it SHALL show the eyebrow "Amenities", the H2 "Everything You
  Need", and the fully-equipped sub
- **AND** eight cards SHALL show: High-Speed WiFi, Free Coffee & Snacks,
  24/7 Access, Phone Booths, Event Space, Bike Storage, Showers, Printing
  — each with an amber icon chip and a description

### Requirement: Community events

The system SHALL render the community band with three event cards.

#### Scenario: Event cards

- **GIVEN** the page is rendered
- **WHEN** the `#community` section is displayed
- **THEN** it SHALL show the eyebrow "Community", the H2 "Join a Thriving
  Community", and the weekly-events sub
- **AND** three cards SHALL show: Startup Pitch Night (Thu, Aug 21 · 6:00
  PM), Web Dev Meetup (Sat, Aug 30 · 10:00 AM), Networking Lunch (Fri, Sep
  5 · 12:30 PM) — each with an icon chip, a CalendarClock mark, the date
  line, the description, and an outline "RSVP" link targeting `#contact`

### Requirement: Pricing with billing toggle

The system SHALL render the pricing band as a React island with a
monthly/annual toggle and three plan cards.

#### Scenario: Plan cards

- **GIVEN** the page is rendered
- **WHEN** the `#pricing` section is displayed
- **THEN** it SHALL show the eyebrow "Pricing", the H2 "Flexible Plans for
  Every Team", and the month-to-month sub
- **AND** three plans SHALL show: Hot Desk $199, Dedicated Desk $349,
  Private Office $799 — each with its description, a Check-marked feature
  list (4 / 5 / 5), and a "Get Started" link targeting `#contact`
- **AND** the Dedicated Desk plan SHALL carry the "Most Popular" badge,
  the amber border and the ring

#### Scenario: Billing toggle

- **GIVEN** the pricing island is hydrated
- **WHEN** the page loads
- **THEN** the Monthly button SHALL be pressed (`aria-pressed="true"`)
  and the prices SHALL read $199 / $349 / $799 with the `/month` cadence
- **AND** when the user presses Annual, the Annual button SHALL become
  pressed, the prices SHALL switch to $159 / $279 / $639, and the cadence
  SHALL read `/month, billed annually`
- **AND** pressing Monthly SHALL restore the monthly prices

### Requirement: Testimonials

The system SHALL render the testimonials band with three quote cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the `#testimonials` section is displayed
- **THEN** it SHALL show the eyebrow "Testimonials", the H2 "What Our
  Members Say", and the members sub
- **AND** three cards SHALL show: Maya Chen (Co-founder, Loopcraft),
  Diego Alvarez (Freelance Developer), Sarah Kim (Product Designer)
- **AND** each card SHALL show a Quote mark, five amber stars labelled
  "5 out of 5 stars", and the quote wrapped in curly quotes

### Requirement: FAQ accordion

The system SHALL render the FAQ band as a React island with a single-open
accordion.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the `#faq` section is displayed
- **THEN** it SHALL show the eyebrow "FAQ", the H2 "Frequently Asked
  Questions", and five questions with their answers
- **AND** every item SHALL start collapsed (`aria-expanded="false"`) with
  its answer absent from the DOM
- **AND** the footer line SHALL read "Still have questions? Contact our
  team" linking to `#contact`

#### Scenario: Accordion behaviour

- **GIVEN** the FAQ island is hydrated
- **WHEN** the user activates a question
- **THEN** its answer SHALL render and `aria-expanded` SHALL become
  "true"
- **AND** activating the same question again SHALL collapse it
- **AND** activating another question SHALL collapse the previously open
  one (single-open), and the ChevronDown SHALL rotate on the open item

### Requirement: CTA band

The system SHALL render the closing CTA band.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the `#contact` section is displayed
- **THEN** it SHALL show the amber gradient background, the H2 "See It for
  Yourself", and the free-tour blurb with "no commitment required"
- **AND** a white "Schedule a Tour" link SHALL target `#` and the
  outline "Call Us" link with a Phone icon SHALL target a `tel:` number

### Requirement: Footer

The system SHALL render the footer with the brand block, contact details,
three link columns, the copyright line, and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the amber Building2 mark + "Deskly" → `#home`,
  the Austin blurb, and the address block (MapPin street address, Phone
  number, Mail e-mail link)
- **AND** it SHALL show three columns — Spaces, Company, Support — with
  five `#home` links each
- **AND** it SHALL show `© <year> Deskly. All rights reserved.`

#### Scenario: Footer attribution

- **GIVEN** the footer is rendered
- **WHEN** the credit line is displayed
- **THEN** it SHALL read "More templates at" followed by a link labelled
  "Component Dock" pointing at https://www.componentdock.com/

### Requirement: Accessibility and page composition

The system SHALL compose the page with the reference's landmarks, heading
order, and skip link.

#### Scenario: Skip link and landmarks

- **GIVEN** the page is rendered
- **WHEN** the document structure is inspected
- **THEN** a "Skip to content" link SHALL target `#main`
- **AND** `<header>`, `<main id="main">` and `<footer>` SHALL each appear
  once, in that order, with `<nav aria-label="Main">` inside the header
- **AND** the document SHALL carry exactly one `<h1>` (the hero headline)
  and the H2s SHALL appear in the reference's section order

#### Scenario: Full page render

- **GIVEN** the page is rendered
- **WHEN** the exported HTML is inspected
- **THEN** the title SHALL be "Deskly — Coworking Template"
- **AND** the eight sections SHALL carry the ids home, spaces, amenities,
  community, pricing, testimonials, faq, contact in document order

### Requirement: Static bands verified through the build output

Because `.astro` files cannot be instrumented by the coverage provider,
the static page SHALL be verified through a build-output test asserting
the exported `dist/index.html` content.

#### Scenario: Build output

- **GIVEN** `npm run build` has produced `apps/deskly/dist/`
- **WHEN** the build-output test runs
- **THEN** it SHALL assert the landmarks, the section ids in order, the
  H1/H2/H3 texts, the island count and their SSR states, the pricing
  figures, the seeded-photo census, the Component Dock credit, the
  external-host allow-list (fonts, picsum, the marketplace), and the
  brand ramps in the built stylesheet

### Requirement: Component Dock attribution

The footer SHALL credit the marketplace on every page.

#### Scenario: Footer attribution

- **GIVEN** any Deskly page
- **WHEN** the footer renders
- **THEN** it SHALL contain a link to https://www.componentdock.com/
  labelled "Component Dock"

### Requirement: No source-site references in the app

The app SHALL not contain any reference to the original template source.

#### Scenario: Clean provenance

- **GIVEN** any file under `apps/deskly/` (excluding `node_modules`,
  `dist`, `.astro`)
- **WHEN** the file contents and filenames are searched
- **THEN** there SHALL be no occurrence of the source site's name or
  domain, and no occurrence of the source template's slug
- **AND** provenance SHALL live only in this spec, TEMPLATES.md, and the
  commit text

## Verification checklist

- [ ] `npx openspec validate --specs` passes for `template-deskly`
- [ ] Spec committed before the first test execution and the first build
      (section/island source may be drafted in the same authoring pass —
      disclose in the run report)
- [ ] TDD: island tests written per component, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [ ] `npx astro check` clean, `npx eslint .` 0 errors, `npx vitest run`
      green with 100% coverage thresholds, `npm run build` produces
      `apps/deskly/dist/`
- [ ] Fidelity: section order 1:1 with the React reference; brand tokens
      (primary amber 50–950, secondary sage 100–900, Plus Jakarta Sans as
      sans + display) in `@theme static`
- [ ] Photography: the 5 seeded picsum photos the reference authors ship
      as plain `<img>`; icons are lucide geometry in `glyphs.ts` (no icon
      package ships)
- [ ] THREE `client:load` islands (Navbar, Pricing, Faq); Hero, Spaces,
      Amenities, Community, Testimonials, CtaSection and Footer are static
      `.astro`
- [ ] Light-first document (no `dark` class in the exported HTML) +
      class-based `dark:` variants + the prevent-flash inline script; the
      toggle persists the `theme` key as `'dark'`/`'light'`
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
