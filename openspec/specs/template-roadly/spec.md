# Template: Roadly (Car Rental Template)

## Purpose

Roadly is a single-page car rental landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Autoroad" website template design
(source: https://colorlib.com/wp/template/autoroad/), built under a DIFFERENT
name (Roadly — the React reference already renamed it and kept the rental
branding) per the monorepo naming mandate (never reuse the ColorLib source
name), with the monorepo stack: Astro (static output, no server adapter) +
Tailwind CSS 4 + TypeScript (strict), with React islands only where the design
needs behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/roadly` recreates
https://colorlib.com/wp/template/autoroad/ (ColorLib "Autoroad" — free car
rental website template). The primary implementation reference is the finished
React port `free-react-templates/apps/roadly`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Autoroad" — free car rental website template; the
  demo's brand is "Roadly" (the React reference kept it), keeping the same
  section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/roadly`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (orange brand `#fc983c` /
  `#e07f1f` measured from the reference stylesheet, yellow accent `#f7b71d`,
  ink `#212529`, mist `#6c757d`, paper `#f8f9fa`, coal `#212529`). The
  TEMPLATES.md screenshot (`autoraod-free-template.jpg`) is the visual
  reference.
- **Photography:** the reference authors seeded photos exclusively as CSS
  `background-image` — the hero band (1920×1080), the how-it-works band
  (1920×800), eight car cards (600×400 each), four testimonial avatars
  (200×200 each) and three blog cards (600×400 each) — **17
  `picsum.photos` seeded URLs, zero `<img>` elements** (no local assets, no
  `astro:assets` pipeline).
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): sticky `bg-coal` bar — "Roadly" wordmark with an
     orange dot → `#home`, six desktop links (`hidden lg:flex`): Home →
     `#home`, About → `#about`, Pricing → `#cars`, Our Car → `#cars`,
     Blog → `#blog`, Contact → `#contact`, an orange-outlined text
     dark-mode toggle button ("Dark mode" / "Light mode", LIGHT by default —
     the reference persists NOTHING, it only toggles the `.dark` class on
     `<html>`), and the `lg:hidden` hamburger opening a fixed full-screen
     drawer (brand row + X close + `#mobile-menu` nav with the same six
     links, closing on link click or the X button — no Escape handler in
     the reference).
  2. Hero (`#home`, static band + ISLAND card): seeded 1920×1080
     background under a `bg-coal/70` overlay — H1 "Now It's easy for you
     rent a car" (the middle phrase brand-coloured), a plain
     `Play intro video` button (the reference wires no behaviour) with the
     Play glyph + "Easy steps for renting a car" label, and the white
     booking card (ISLAND `Booking`): H2 "Make your trip", Pick-up
     location / Drop-off location (text, MapPin glyph), Pick-up date /
     Drop-off date (date, CalendarDays glyph), Pick-up time (time, Clock
     glyph), all `noValidate`, and a full-width "Search Vehicle" submit
     that must NOT navigate away.
  3. Search strip (static, `aria-label="Vehicle search filters"`, no id):
     white card with H2 "Choose A Perfect Car" and a 4-select form (Select
     Model / Select Brand / Year Model / Price Limit — first option repeats
     the label) + a full-width primary "Search" button with the Search
     glyph; the reference wires NO submit handler, so the static form
     behaves exactly like the reference (native GET submit).
  4. Services (`#services`, static): kicker "Our Services" + H2 "Our
     Services", four cards (24/7 Car Support / Lots of location /
     Reservation / Rental Cars) with Headphones / MapPin / CalendarCheck /
     Car glyphs in `bg-brand/10` discs.
  5. Cars (`#cars`, static): kicker "What we offer" + H2 "Choose Your Car",
     eight cards (Audi / Ford / Mercedes / BMW / Toyota / Honda /
     Chevrolet / Nissan) — each with a seeded 600×400 photo carrying a
     `bg-coal/70` price strip (`$25` + "From /Day"), H3 "Mercedes Grand
     Sedan" → `#cars`, the brand label, and outline "Book now" + "Details"
     links → `#cars` (shared ButtonLink `outline sm` classes hand-merged
     with `border-coal/20 text-coal hover:bg-coal hover:text-white`).
  6. How it works (`#how-it-works`, static): seeded 1920×800 background
     under `bg-coal/80`, kicker "Work flow" + H2 "How it works", four steps
     (Pick Destination / Select Term / Choose A Car / Enjoy The Ride) with
     Map / ClipboardList / Car / KeyRound glyphs in brand discs.
  7. Testimonials (`#testimonials`, static): kicker "Testimonial" + H2
     "Happy Clients", four cards each with the Quote glyph, five
     `fill-accent text-accent` Stars under `aria-label="5 out of 5 stars"`,
     the blind-text quote, a seeded 200×200 avatar, "Roger Scott" and a
     distinct role (Marketing Manager / Interface Designer / UI Designer /
     Web Developer).
  8. Search CTA / About (`#about`, static): kicker "About us" + H2
     "Choose A Perfect Car", two paragraphs, and a primary "Search Vehicle"
     button (shared Button `lg` + `mt-8`, hand-merged).
  9. Blog (`#blog`, static): kicker "Blog" + H2 "Recent Blog", three cards
     — seeded 600×400 photo, meta row (`July. 24, 2019` link, "Admin",
     MessageCircle + "3"), H3 "Why Lead Generation is Key for Business
     Growth" → `#blog`, blurb.
  10. Footer (`#contact`, static): `bg-coal` four-column grid — "About
      Roadly" blurb + three social roundels (Facebook / X / Instagram →
      `#contact`, inline brand paths), "Information" ×5 and "Customer
      Support" ×5 link lists → `#home`, "Have a Questions?" with MapPin /
      Phone / Mail glyphs (203 Fake St. Mountain View / +2 392 3929 210 /
      info@yourdomain.com), and the bottom row `© 2026 Roadly. All rights
      reserved.` + `More templates at{' '}` Component Dock credit.
- **Design tokens (`@theme static` in the app's `global.css`, after the
  shared `tokens.css` import so the later `@theme` wins):** brand orange
  `--color-brand #fc983c` / `--color-brand-dark #e07f1f`, accent yellow
  `--color-accent #f7b71d`, ink `#212529`, mist `#6c757d`, paper
  `#f8f9fa`, coal `#212529`, the full orange `--color-primary-50…900`
  scale (so the shared ui Button/ButtonLink `primary` resolves to the
  design orange and the shared indigo is absent from the built CSS), and
  **Poppins fills both `--font-sans` and `--font-display`** in one Google
  Fonts link (the shared Inter default is re-declared away).
- **Island budget: EXACTLY TWO `client:load` islands** — `Navbar` (dark
  flip + mobile drawer) and `Booking` (the hero card's submit-must-not-
  navigate form). Everything else is static `.astro`: the reference wires
  behaviour nowhere else, and islanding static content would ship JS the
  design does not need. The React `document.title` effect → static
  `<title>`.
- **Geometry:** lucide v1.48.0 geometries extracted from the reference
  repo's `lucide-react` modules, shared as `glyphs.ts` — the islands render
  them through `Glyph.tsx` (Menu, X, MapPin, CalendarDays, Clock) and the
  static bands through `Icon.astro` (Play, Search, Headphones, MapPin,
  CalendarCheck, Car, Map, ClipboardList, KeyRound, Quote, Star,
  MessageCircle, Mail, Phone) — 18 distinct geometries; the three footer
  social marks are the reference's inline brand paths in
  `BrandIcon.astro` (static footer only — no island needs brand marks).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Roadly",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Roadly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Roadly" and links to
  Home, About, Pricing, Our Car, Blog and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** no preference SHALL be persisted (the reference stores nothing,
  so no localStorage and no inline head theme script ship)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user opens the mobile menu
- **THEN** a "Mobile menu" navigation SHALL appear with the section links
- **AND** it SHALL close when the user presses close or activates a link

### Requirement: Hero section

The system SHALL render a full-width image hero with a headline and a play
button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Now It's easy for you rent a
  car" and a "Play intro video" button
- **AND** the band SHALL use a seeded `picsum.photos` background under a
  coal overlay (no `<img>` element)

### Requirement: Booking form

The system SHALL render the hero's "Make your trip" booking card with
location, date and time fields.

#### Scenario: Booking form fields

- **GIVEN** the page is rendered
- **WHEN** the booking card is displayed
- **THEN** it SHALL show a "Make your trip" heading with Pick-up
  location, Drop-off location, Pick-up date, Drop-off date and Pick-up
  time fields and a "Search Vehicle" button

#### Scenario: Booking form submit

- **GIVEN** the user filled the booking form
- **WHEN** the user presses "Search Vehicle"
- **THEN** the form SHALL submit without navigating away

### Requirement: Search strip

The system SHALL render a car filter strip with model, brand, year and
price dropdowns and a search button.

#### Scenario: Search strip content

- **GIVEN** the page is rendered
- **WHEN** the search strip is displayed
- **THEN** it SHALL contain a heading "Choose A Perfect Car" and selects
  for Select Model, Select Brand, Year Model and Price Limit
- **AND** it SHALL show a "Search" button with model and brand options

### Requirement: Services section

The system SHALL render a services section with four service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Our Services"
- **AND** it SHALL show cards for 24/7 Car Support, Lots of location,
  Reservation and Rental Cars

### Requirement: Cars section

The system SHALL render a car selection section with car cards.

#### Scenario: Cars content

- **GIVEN** the page is rendered
- **WHEN** the cars section is displayed
- **THEN** it SHALL contain a heading "Choose Your Car" and a "What we
  offer" kicker
- **AND** it SHALL show eight car cards, each with a "Mercedes Grand
  Sedan" heading, a "$25" price with "From /Day", and "Book now" /
  "Details" links

### Requirement: How it works section

The system SHALL render a how-it-works section with four steps.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL contain a "Work flow" kicker and a heading "How it
  works"
- **AND** it SHALL show the steps Pick Destination, Select Term, Choose A
  Car and Enjoy The Ride

### Requirement: Testimonials section

The system SHALL render a testimonials section with quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a "Testimonial" kicker and a heading "Happy
  Clients"
- **AND** it SHALL show four "Roger Scott" quotes with distinct roles

### Requirement: Search CTA section

The system SHALL render an about/search CTA section.

#### Scenario: Search CTA content

- **GIVEN** the page is rendered
- **WHEN** the search CTA section is displayed
- **THEN** it SHALL contain an "About us" kicker and a heading "Choose A
  Perfect Car"
- **AND** it SHALL show a "Search Vehicle" button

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
- **THEN** it SHALL show "About Roadly" and link columns (Information,
  Customer Support, Have a Questions?) with contact details
- **AND** it SHALL show a copyright line "© 2026 Roadly. All rights
  reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Roadly page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Roadly — Car Rental Template"

### Requirement: Island budget

The page SHALL ship client JavaScript ONLY where the reference has
behaviour: exactly two `client:load` React islands (`Navbar` and
`Booking`). Every other band SHALL be static `.astro` markup, and the
`.astro` files SHALL be verified by `npx astro check` plus the
build-output test (they are excluded from coverage instrumentation — see
docs/verification.md).

#### Scenario: Exactly two islands

- **GIVEN** the built `dist/index.html`
- **WHEN** the astro-island elements are counted
- **THEN** exactly two islands SHALL be present, both `client="load"`, and
  both rendering the Navbar and the Booking card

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
under `apps/roadly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/roadly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Spec committed before the first test execution and the first build
      (strict spec-first: this file lands in its own commit with no app
      source at that commit)
- [ ] TDD: island tests written per component, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [ ] `npx astro check` clean for `apps/roadly`
- [ ] `npx eslint .` exits 0
- [ ] `npx vitest run` all green with 100% coverage thresholds met
      (`.astro` files excluded per docs/verification.md, verified via
      `astro check` + the build-output test)
- [ ] `npm run build` succeeds (`apps/roadly/dist/` produced)
- [ ] Build-output test asserts the exported HTML: landmarks, headings,
      island budget, SSR states, copy, anchors, entities, geometry, and
      the Component Dock footer link (every assertion pre-measured against
      the real `dist/` with a scratch census script)
- [ ] Provenance sweeps: no source-site name/URL anywhere under
      `apps/roadly/` (source and dist), and no source slug in filenames
- [ ] TEMPLATES.md line flipped `[~]` → `[x]`, README counts regenerated,
      PIPELINE.md updated
- [ ] Navbar credits the site name and six section links
- [ ] Hero — level-1 heading "Now It's easy for you rent a car" and the
      "Play intro video" button
- [ ] Booking form — "Make your trip" with all five fields and the
      "Search Vehicle" button; submit does not navigate
- [ ] Search strip — "Choose A Perfect Car" with four labelled selects
- [ ] Services section — "Our Services" with four cards
- [ ] Cars section — "Choose Your Car" with eight cards
- [ ] How it works section — "Work flow" + "How it works" with four steps
- [ ] Testimonials section — "Testimonial" + "Happy Clients" with four
      Roger Scott quotes
- [ ] Search CTA section — "About us" + "Choose A Perfect Car" + button
- [ ] Blog section — "Blog" + "Recent Blog" with three dated cards
- [ ] Footer — About Roadly, three link columns, contact details,
      copyright line
- [ ] Page composition — banner/main/contentinfo landmarks and the
      document title
- [ ] Exactly two client:load islands (Navbar + Booking)
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
