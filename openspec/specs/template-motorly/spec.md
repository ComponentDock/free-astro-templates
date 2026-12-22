# Template: Motorly (Garage Template)

## Purpose

Motorly is a single-page auto garage / car service landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Automotive" website template design
(source: https://colorlib.com/wp/template/automotive/), built under a DIFFERENT
name (Motorly — the React reference already renamed it and kept the garage
branding) per the monorepo naming mandate (never reuse the ColorLib source
name), with the monorepo stack: Astro (static output, no server adapter) +
Tailwind CSS 4 + TypeScript (strict), with React islands only where the design
needs behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/motorly` recreates
https://colorlib.com/wp/template/automotive/ (ColorLib "Automotive" — free
auto garage / car repair website template). The primary implementation
reference is the finished React port `free-react-templates/apps/motorly`,
ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Automotive" — free auto garage / car service
  template; the demo's brand is "Motorly" (the React reference kept it),
  keeping the same section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/motorly`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (indigo brand `#5F67FF` /
  `#454DD6` measured from the live demo's stylesheet, ink `#353535`, mist
  `#727171`, paper `#f7f7f7`, coal `#000000`). The TEMPLATES.md screenshot
  (`automotive-free-template.jpg`) is the visual reference.
- **Photography:** the reference DOES author seeded photos — the hero
  background (1600×900), the about workshop photo (720×540), four product
  cards (480×360), the statistics band background (1600×500) and three news
  cards (640×400) — 10 `picsum.photos` seeded URLs (two as CSS
  `background-image`, eight as plain `<img>`; no local assets, no
  `astro:assets` pipeline).
- **Section order (1:1, from the React reference):**
  1. Header (island): sticky header with a black top bar (phone number,
     opening hours, "Find us on map" → `#contact` in brand indigo) over the
     white main bar — "Motorly." wordmark with an indigo dot → `#home`, six
     desktop links (`hidden lg:flex`): Home / Services / Shop / About / News
     / Contact, a text dark-mode toggle button ("Dark mode" / "Light mode",
     LIGHT by default — the reference persists NOTHING, it only toggles the
     `.dark` class on `<html>`), and the `lg:hidden` hamburger opening a
     fixed full-screen `#mobile-menu` drawer (the same six links, closing on
     link click or the X button — no Escape handler in the reference).
  2. Hero (`#home`, static): seeded 1600×900 background photo band, H1
     "Welcome To Motorly Garage", the long-established-fact blurb, one
     "Our Services" button (indigo, uppercase — a plain `<button>`, the
     reference wires no behaviour to it).
  3. Services (`#services`, static): H2 "What We Do?", four cards (Engine
     Overhaul / Power Steering / Oil change / Upgrades Car) each with a
     lucide icon in an indigo-tinted disc.
  4. About (`#about`, static): two-column grid — the seeded workshop photo
     (4:3, rounded, shadow) beside H2 "We Have 20 Years Of Experience In
     Auto Car", the blurb, and an "About Us" button.
  5. Products (`#shop`, static): H2 "Our Products", four photo cards
     (High Flow Fuel / Revolution Wheels / Tone Interior Kit / Matte
     Gunmetal), each `$800.00` and a full-width "Add To Cart" button with a
     ShoppingCart icon.
  6. Statistics (`#stats`, static): seeded 1600×500 background band, H2
     "About Our Statistics", four counters all reading `560+` (All Project /
     Project Completed / Customers Action / Awards Winner).
  7. News (`#news`, static): H2 "Latest News", three photo cards ("Benjamin
     Franlin Method", "By Brian Gardner on April 1, 2017") each with a
     "Continue Reading" link (ChevronRight) → `#news`.
  8. Footer (`#contact`, ISLAND): black band with three columns — the
     "Booking Repair" appointment form (Your name / Phone number / Preferred
     date, `noValidate`, all three required or the submit does nothing;
     valid submit → "Booking confirmed — see you on {date}, {name}!"), the
     "Contact Us Now!" column (phone number, Location with MapPin + hours,
     a "Contact Us" blurb, four social roundels with the reference's inline
     brand SVGs), and the link columns (Quick Link / News / My Office) —
     then the bottom bar with `© 2026 Motorly. All rights reserved.` and the
     Component Dock credit.
- **Design tokens (from the React reference's `@theme`:** brand indigo
  (`--color-brand` `#5f67ff` buttons/links, `--color-brand-dark` `#454dd6`
  hover), ink `#353535` (headings), mist `#727171` (body text), paper
  `#f7f7f7` (light section/card backgrounds), coal `#000000` (top bar +
  footer), plus a `--color-primary-50…900` indigo scale so the shared ui
  Button primary variant resolves to the brand.
- **Type:** **Public Sans** 400–800 (Google Fonts, one link); both
  `--font-sans` and `--font-display` = Public Sans.
- **Photography / assets:** 10 seeded picsum photos (two CSS backgrounds,
  eight `<img>`); lucide geometry (12 icons: Menu / X / Phone / MapPin /
  Clock / CalendarCheck in the islands, Wrench / Settings / Droplet / Gauge
  / ShoppingCart / ChevronRight in the static bands) extracted from the
  reference repo's `lucide-react` v1.48.0 modules into `glyphs.ts`; the four
  social marks are the reference's own inline brand SVG paths. No asset,
  icon or font package ships.
- **Dark mode:** class-based `.dark` variant on `<html>`; the exported
  document is LIGHT-first (no `dark` class) and the Navbar island toggles
  the class on click — the reference persists NOTHING, so NO inline head
  script ships (there is no stored choice to restore).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky header with a black top bar, a white main
navigation bar with the site name, anchor links to the page's sections, a
dark-mode toggle, and a mobile drawer, shipped as a React island because the
toggle and the drawer are behaviour.

#### Scenario: Navbar content

- **GIVEN** the Motorly page is rendered
- **WHEN** the page loads
- **THEN** the top bar SHALL show the phone `(+123) 4567-7890-123`, the
  hours `Mon-Sat: 10:00 - 16:00 / Sunday Close`, and a "Find us on map"
  link → `#contact`
- **AND** the main bar SHALL show the site name "Motorly." (indigo dot) →
  `#home`
- **AND** the main bar SHALL show links labeled Home, Services, Shop,
  About, News, and Contact

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the "Dark mode" button
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the button label SHALL flip to "Light mode" (and back)
- **AND** nothing SHALL be persisted (the reference stores no preference)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user presses the hamburger button
- **THEN** the fixed full-screen drawer with the six links SHALL become
  visible
- **AND** pressing a link or the X button SHALL close it

### Requirement: Hero section

The system SHALL render a hero band with a seeded background photo, a
level-1 headline, a blurb, and one button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero (`#home`) is displayed
- **THEN** it SHALL contain the level-1 heading "Welcome To Motorly Garage"
- **AND** it SHALL show the "long established fact" blurb
- **AND** it SHALL show an "Our Services" button

### Requirement: Services section

The system SHALL render a services section with four icon cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain the heading "What We Do?"
- **AND** it SHALL show cards for Engine Overhaul, Power Steering, Oil
  change, and Upgrades Car, each with a lucide icon and the same description

### Requirement: About section

The system SHALL render an about section pairing a workshop photo with an
experience headline, blurb, and button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section (`#about`) is displayed
- **THEN** it SHALL contain the heading "We Have 20 Years Of Experience In
  Auto Car"
- **AND** it SHALL show the seeded workshop photo (alt "Motorly garage
  workshop")
- **AND** it SHALL show an "About Us" button

### Requirement: Products section

The system SHALL render a products section with four priced photo cards.

#### Scenario: Products content

- **GIVEN** the page is rendered
- **WHEN** the products section (`#shop`) is displayed
- **THEN** it SHALL contain the heading "Our Products"
- **AND** it SHALL show cards for High Flow Fuel, Revolution Wheels, Tone
  Interior Kit, and Matte Gunmetal
- **AND** each card SHALL show `$800.00` and an "Add To Cart" button

### Requirement: Statistics section

The system SHALL render a statistics band over a seeded background photo
with four counters.

#### Scenario: Statistics content

- **GIVEN** the page is rendered
- **WHEN** the statistics section (`#stats`) is displayed
- **THEN** it SHALL contain the heading "About Our Statistics"
- **AND** it SHALL show the four labels All Project, Project Completed,
  Customers Action, and Awards Winner
- **AND** each counter SHALL read `560+`

### Requirement: News section

The system SHALL render a latest news section with three post cards.

#### Scenario: News content

- **GIVEN** the page is rendered
- **WHEN** the news section (`#news`) is displayed
- **THEN** it SHALL contain the heading "Latest News"
- **AND** it SHALL show three cards titled "Benjamin Franlin Method" with
  the meta line "By Brian Gardner on April 1, 2017"
- **AND** each card SHALL show a "Continue Reading" link → `#news`

### Requirement: Footer

The system SHALL render a footer with a booking form, contact details, link
columns, social roundels, and the copyright bar, shipped as a React island
because the booking form holds state.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer (`#contact`) is displayed
- **THEN** it SHALL show the "Booking Repair" form with Your name, Phone
  number, and Preferred date fields
- **AND** it SHALL show the "Contact Us Now!" column with the phone
  `123-4567-7890`, the Location block, and four social links (Facebook, X,
  LinkedIn, Instagram)
- **AND** it SHALL show the Quick Link, News, and My Office columns
- **AND** it SHALL show `© 2026 Motorly. All rights reserved.`

#### Scenario: Booking validation

- **GIVEN** the footer is displayed
- **WHEN** the user submits the form with any of the three fields empty
- **THEN** no confirmation SHALL appear
- **AND** when all three fields are filled and submitted, the confirmation
  "Booking confirmed — see you on {date}, {name}!" SHALL replace the form

### Requirement: Interactivity split

The system SHALL ship EXACTLY TWO `client:load` React islands — Navbar
(drawer + dark flip) and Footer (booking form) — because those are the only
parts of the reference with behaviour. Hero, Services, About, Products,
Statistics and News SHALL be static `.astro` components shipping no
framework JS.

#### Scenario: Island budget

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** exactly two `astro-island` elements SHALL ship, both
  `client="load"` with no props
- **AND** every other section SHALL render as plain static markup

### Requirement: Design tokens and type

The system SHALL re-declare the reference's brand tokens `@theme static`:
the brand indigo (`#5f67ff` / `#454dd6`), ink `#353535`, mist `#727171`,
paper `#f7f7f7`, coal `#000000`, the primary indigo scale 50–900, plus
`--font-sans` and `--font-display` = Public Sans, loaded through a single
Google Fonts link.

#### Scenario: Tokens in the built stylesheet

- **GIVEN** the built page
- **WHEN** the emitted stylesheet is inspected
- **THEN** it SHALL contain `#5f67ff`, `#454dd6`, `#353535`, `#727171`,
  `#f7f7f7`, `#000000`
- **AND** the class-based `dark` variant SHALL be compiled
- **AND** Public Sans SHALL be referenced

### Requirement: Light-first dark mode

The exported document SHALL ship LIGHT by default (no `dark` class on
`<html>`); the Navbar island SHALL toggle the class on click. Because the
reference persists no preference, the page SHALL ship NO inline head
theme script.

#### Scenario: Document default

- **GIVEN** no toggle has been pressed
- **WHEN** the exported HTML is inspected
- **THEN** `<html>` SHALL carry no `dark` class
- **AND** no inline script SHALL reference `localStorage`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/motorly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/motorly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-motorly`
      (149 passed, 0 failed)
- [x] Spec committed before the first test execution and the first build
      (strict spec-first HELD: `d75e55f` has no app source)
- [x] TDD: island tests written per component, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [x] `npx astro check` clean for `apps/motorly` (20 files, 0/0/0)
- [x] `npx eslint .` exits 0
- [x] `npx vitest run` all green with 100% coverage thresholds met
      (`.astro` files excluded per AGENTS.md, verified via `astro check` +
      the build-output test)
- [x] `npm run build` succeeds (`apps/motorly/dist/` produced)
- [x] Build-output test asserts the exported HTML: landmarks, headings,
      island budget, SSR states, copy, anchors, entities, geometry, and
      the Component Dock footer link (6/6 on first execution, every
      assertion pre-measured with the `motorly-census.mjs` scratch census)
- [x] Provenance sweeps: no source-site name/URL anywhere under
      `apps/motorly/` (source and dist), and no source slug in filenames
- [x] TEMPLATES.md line flipped `[~]` → `[x]`, README counts regenerated,
      PIPELINE.md updated
