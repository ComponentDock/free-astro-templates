# Template: Drively (Car Rental Landing)

## Purpose

Drively is a single-page car-rental landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Carrent" website template design
(source: https://colorlib.com/wp/template/carrent/), built under a DIFFERENT
name (Drively — the React reference already renamed it and kept the car
rental branding) per the monorepo naming mandate (never reuse the ColorLib
source name), with the monorepo stack: Astro (static output, no server
adapter) + Tailwind CSS 4 + TypeScript (strict), with React islands only
where the design needs behaviour, 100% coverage on shared packages and
island code.

Source mapping: `apps/drively` recreates
https://colorlib.com/wp/template/carrent/ (ColorLib "Carrent" — free car
rental website template). The primary implementation reference is the
finished React port `free-react-templates/apps/drively`, ported
section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Carrent" — car rental website template; the demo's
  brand is "Drively" (the React reference renamed it), keeping the same
  section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/drively`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (bootstrap blue brand `#007bff`
  / `--color-brand-dark` `#0062cc` measured from the reference stylesheet,
  ink `#212529`, mist `#6c757d`, paper `#f8f9fa`, coal `#1b1b1b`). The
  TEMPLATES.md screenshot (`carrent-free-template.jpg`) is the visual
  reference.
- **Photography:** the reference authors seeded photos in two forms — CSS
  `background-image` bands (hero 1920×900 `seed/drively-hero`, services
  strip 1920×700 `seed/drively-services`) and plain `<img>` cards (three
  offer cars 600×400 seeded from the car name, three blog posts 600×360
  `seed/drively-blog-1..3`) — **8 `picsum.photos` seeded URLs, 6 `<img>`
  elements** (no local assets, no `astro:assets` pipeline).
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): sticky `bg-coal` bar with `border-b border-white/10`
     — Car glyph in a `bg-brand` rounded square + "Drively" wordmark with
     the brand dot and the "Car Rental" sub-line → `/`, six desktop links
     (`hidden lg:flex`): Home → `/`, Services → `#services`, Cars →
     `#cars`, About → `#about`, Blog → `#blog`, Contact → `#contact`,
     a TEXT dark-mode toggle button showing `☾` / `☀` with
     `aria-label="Toggle dark mode"` (LIGHT by default — the reference
     persists NOTHING, it only toggles the `.dark` class on `<html>`), and
     the `lg:hidden` hamburger (`aria-label` "Open menu" / "Close menu",
     `aria-expanded` reflecting state, Menu ↔ X glyph) opening a
     `border-t` drawer nav (`aria-label="Mobile"`) whose links close it —
     no X button inside the drawer and no Escape handler in the reference.
  2. Hero (`#home`, static): seeded 1920×900 background under a
     `bg-black/60` overlay — a white rounded card with the 8px `bg-brand`
     top strip, the level-2 heading "Range Rover S7", a five-row spec list
     (Doors 4 · Seats 6 · Luggage 2 Suitcase/2 Bags · Transmission
     Automatic · Minimum age 21), and a `bg-paper` price strip with
     `$150` + "/day" and the "Rent Now" ButtonLink → `#cars`.
  3. Trip form (`ISLAND`, the whole band): `bg-paper` — the level-3
     heading "Begin your trip here" + "32 cars available for rent" and the
     `bg-brand/10` pill (CalendarCheck2 glyph + "32 cars available");
     white form card with `noValidate`, a 5-column grid (sm:2 / lg:5) of
     Pickup address (text), Drop-off address (text), Journey date (date),
     Return date (date) and a `size="lg"` full-width "Submit" button.
     zod-validated: invalid submit surfaces per-field messages
     (`aria-invalid` inputs), a valid submit shows "Thanks! Your trip from
     {pickup} to {dropOff} has been requested." and resets the fields.
  4. Offer (`#cars`, ISLAND — the whole band): `bg-paper` — level-2
     heading "Our Offer" + the Vokalia/Consonantia blurb and the outline
     Previous / Next buttons (`aria-label` "Previous cars" / "Next cars",
     ChevronLeft / ChevronRight glyphs) rotating a 3-card grid: seeded
     600×400 photo, the amber 5-star row with the "5.0" badge, the level-3
     car name (Range Rover S64 Coupe $250 / Mercedes-Benz C-Class $190 /
     BMW 3 Series $210), a 2-column spec list with brand glyphs (Doors →
     DoorOpen, Seats → Users, Transmission / Minimum age → Gauge), the
     `$N` + "/day" price and the "Rent Now" ButtonLink → `#contact`.
     Previous/next wrap around the three cards.
  5. Services (`#services`, static): seeded 1920×700 background under a
     `bg-black/70` overlay — centred level-2 heading "Our services" and
     three columns (Repair / Wrench, Car Accessories / ShoppingBag, Own a
     Car / KeyRound) each with a white glyph in a `bg-brand` disc.
  6. How it works (`#about`, static): white band — level-2 heading "How
     it works" + "Renting a car with Drively takes just five easy steps."
     and five numbered `border-2 border-brand` circles: 01 Time & Place,
     02 Car, 03 Details, 04 Checkout, 05 Done.
  7. Testimonials (static): `bg-paper` — level-2 heading "Customer
     Testimony" and three cards, each with the Quote glyph in
     `text-brand/40`, a curly-quoted blockquote, an initials disc in
     `bg-brand` (Mike Fisher / Jean Stanley / Katie Rose) and the name.
  8. Blog (`#blog`, static): white band — level-2 heading "Our Blog" and
     three cards with seeded 600×360 photos, the level-3 title ("The best
     car rent in the entire planet" / "5 tips for a smooth road trip" /
     "How to choose the right rental car"), the brand meta line ("July
     17, 2019 by Admin" / "July 12, 2019 by Admin" / "July 5, 2019 by
     Admin") and the excerpt.
  9. Footer (`#contact`, static): `bg-coal` — Car tile + "Drively."
     wordmark, the Vokalia blurb, three social roundels (the reference's
     inline GitHub / X / LinkedIn brand paths, → `#contact`, aria-labels
     GitHub / X / LinkedIn), TWO identical "Quick Links" columns (About Us
     · Testimonials · Terms of Service · Privacy · Contact Us, each →
     `#about`), the copyright bar "Copyright © 2026 All rights reserved |
     Drively" and the Component Dock credit.
- **Design tokens:** `@theme static` — brand blue `#007bff` /
  `--color-brand-dark` `#0062cc`, ink `#212529`, mist `#6c757d`, paper
  `#f8f9fa`, coal `#1b1b1b`, plus the `--color-primary-50…900` blue scale
  so the shared ui Button/ButtonLink `primary` variant resolves to the
  brand; **DM Sans fills both `--font-sans` and `--font-display`** in one
  Google Fonts link (weights 400;500;700), and
  `html { scroll-behavior: smooth }` in the base layer.
- **Icons:** 14 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: Car / Menu / X (navbar
  island), CalendarCheck2 (trip-form island), ChevronLeft / ChevronRight /
  DoorOpen / Users / Gauge / Star (offer island), Wrench / ShoppingBag /
  KeyRound (services), Quote (testimonials), Car (footer). Lucide's `line`
  nodes fold into `M … L …`; nodes that only carry a circle or a rect ship
  through the `circles` / `rects` branches. No icon package ships; the
  three footer social marks are the reference's inline brand paths.
- **Interactivity split:** exactly THREE React islands — `Navbar` (dark
  flip + drawer), `TripForm` (zod validation + confirmation) and `Offer`
  (prev/next car rotation). Every other band has no behaviour in the
  reference (all other buttons are plain links), so all of it ships as
  static `.astro`. The reference ships NO level-1 heading anywhere (the
  hero card heading is a level-2 heading) — reproduced as-is.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Drively", anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Drively page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Drively" and links to
  Services, Cars, About, Blog and Contact (plus Home)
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
- **THEN** a drawer navigation labelled "Mobile" SHALL open below the bar
- **AND** activating any drawer link SHALL close it

### Requirement: Hero with featured car

The system SHALL render a full-width hero section with a background image,
a featured car card showing the car name, a spec list, a daily price, and a
"Rent Now" button.

#### Scenario: Featured car card

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** the hero SHALL show a featured car card with a level-2 heading
  ("Range Rover S7")
- **AND** the card SHALL list car specs (doors, seats, luggage,
  transmission, minimum age)
- **AND** the card SHALL show a daily price and a "Rent Now" button

### Requirement: Trip booking form

The system SHALL render a trip booking form with pickup address, drop-off
address, journey date, and return date fields and a submit button.

#### Scenario: Form fields

- **GIVEN** the page is rendered
- **WHEN** the trip form is displayed
- **THEN** the form SHALL contain labeled inputs for pickup address,
  drop-off address, journey date, and return date
- **AND** the form SHALL show a "Submit" button
- **AND** submitting the form SHALL NOT reload the page (client-side only)

#### Scenario: Validation and confirmation

- **GIVEN** the trip form is displayed
- **WHEN** the form is submitted with empty fields
- **THEN** per-field error messages SHALL be shown and no confirmation
- **WHEN** the form is submitted with all four fields filled
- **THEN** a confirmation message naming the pickup and drop-off
  addresses SHALL be shown and the fields SHALL reset

### Requirement: Offer carousel

The system SHALL render an "Our Offer" section with Previous/Next controls
and a list of car cards, each with a name, rating, price, specs, and a
"Rent Now" button.

#### Scenario: Offer cards

- **GIVEN** the page is rendered
- **WHEN** the offer section is displayed
- **THEN** it SHALL show a level-2 heading "Our Offer" with Previous/Next
  buttons
- **AND** it SHALL render three car cards, each with a name, a star
  rating, a daily price, spec items, and a "Rent Now" button

#### Scenario: Rotation

- **GIVEN** the offer carousel shows its first ordering
- **WHEN** the Next button is pressed
- **THEN** the cards SHALL rotate so the second car leads
- **AND** Previous from the first position SHALL wrap to the last

### Requirement: Services strip

The system SHALL render a services section with a heading and three service
cards, each with an icon, title, and description.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show a level-2 heading "Our services"
- **AND** it SHALL render three service cards (Repair, Car Accessories,
  Own a Car)

### Requirement: How it works

The system SHALL render a "How it works" section with five numbered steps.

#### Scenario: Steps

- **GIVEN** the page is rendered
- **WHEN** the "How it works" section is displayed
- **THEN** it SHALL show five steps numbered 01 through 05 with captions

### Requirement: Testimonials

The system SHALL render a "Customer Testimony" section with three
testimonial cards, each containing a quote and an author name.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show a level-2 heading "Customer Testimony"
- **AND** it SHALL render three quotes with author names

### Requirement: Blog row

The system SHALL render an "Our Blog" section with three post cards, each
with a title, a date/author meta line, and an excerpt.

#### Scenario: Post cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show a level-2 heading "Our Blog"
- **AND** it SHALL render three post cards with titles and excerpts

### Requirement: Footer

The system SHALL render a footer with the site name, quick link columns,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Drively" and two "Quick Links"
  columns
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a
  copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Drively app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Drively — Car Rental Template"

### Requirement: Island budget

The page SHALL ship client JavaScript ONLY where the reference has
behaviour: exactly three `client:load` React islands (`Navbar` — dark
flip + drawer, `TripForm` — zod validation, `Offer` — prev/next
rotation). Every other band SHALL be static `.astro` markup, and the
`.astro` files SHALL be verified by `npx astro check` plus the
build-output test (they are excluded from coverage instrumentation — see
docs/verification.md).

#### Scenario: Exactly three islands

- **GIVEN** the built `dist/index.html`
- **WHEN** the astro-island elements are counted
- **THEN** exactly three islands SHALL be present, all `client="load"`,
  rendering the Navbar, the TripForm and the Offer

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
under `apps/drively/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/drively/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec committed before the first test execution and the first build
      (strict spec-first: this file lands in its own commit with no app
      source at that commit)
- [x] TDD: island tests written per component, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [x] `npx astro check` clean for `apps/drively`
- [x] `npx eslint .` exits 0
- [x] `npx vitest run` all green with 100% coverage thresholds met
      (`.astro` files excluded per docs/verification.md, verified via
      `astro check` + the build-output test)
- [x] `npm run build` succeeds (`apps/drively/dist/` produced)
- [x] Build-output test asserts the exported HTML: landmarks, headings,
      island budget, SSR states, copy, anchors, entities, geometry, and
      the Component Dock footer link (every assertion pre-measured against
      the real `dist/` with a scratch census script)
- [x] Provenance sweeps: no source-site name/URL anywhere under
      `apps/drively/` (source and dist), and no source slug in filenames
- [x] TEMPLATES.md line flipped `[~]` → `[x]`, README counts regenerated,
      PIPELINE.md updated
- [x] Navbar — site name "Drively", section links, dark toggle, mobile
      drawer
- [x] Hero — level-2 heading "Range Rover S7" featured car card with the
      five specs, price and "Rent Now"
- [x] Trip booking form — labeled pickup / drop-off / journey date /
      return date inputs, Submit, validation and confirmation
- [x] Offer carousel — "Our Offer" with Previous/Next and three car cards
- [x] Services strip — "Our services" with three service cards
- [x] How it works — five steps 01–05
- [x] Testimonials — "Customer Testimony" with three quotes
- [x] Blog row — "Our Blog" with three post cards
- [x] Footer — "Drively", two Quick Links columns, socials, copyright
- [x] Page composition — banner/main/contentinfo landmarks and the
      document title
- [x] Exactly three client:load islands (Navbar, TripForm, Offer)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
