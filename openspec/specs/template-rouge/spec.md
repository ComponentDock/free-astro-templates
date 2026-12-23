# Template: Rouge (Beauty Salon Landing)

## Purpose

Rouge is a single-page beauty-salon landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Diva" design (source: https://colorlib.com/wp/template/diva/), built under a
DIFFERENT name (Rouge — the beauty-salon theme; the React reference already
renamed it) per the monorepo naming mandate (never reuse the ColorLib source
name), with the monorepo stack: Astro (static output, no server adapter) +
Tailwind CSS 4 + TypeScript (strict), with React islands only where the design
needs behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/rouge` recreates https://colorlib.com/wp/template/diva/
(ColorLib "Diva" — free beauty salon website template). The primary
implementation reference is the finished React port
`free-react-templates/apps/rouge`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Diva" — beauty salon website template; the demo's
  brand is "Rouge" (the React reference renamed it), keeping the same section
  structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/rouge`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (hot-pink `#e22b63` accents on
  dark photo bands, ink `#1e1e1e`, measured from the reference stylesheet) and
  the type choice (**"Jost" for headings + "Montserrat" body fallback** via
  one Google Fonts link; the original's "Futura LT" is commercial). The
  TEMPLATES.md screenshot (`diva-free-template.jpg`) is the visual reference.
- **Photography:** the reference authors ALL photography as plain `<img>`
  elements — hero 1920×1080 (`seed/rouge-hero`, `loading="eager"`), the
  testimonial avatar 96×96 (`seed/rouge-reviewer`, `loading="lazy"`) —
  **2 `picsum.photos` seeded URLs total, 2 `<img>` elements, zero CSS
  `background-image` bands, no local assets, no `astro:assets` pipeline.**
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): `absolute inset-x-0 top-0 z-50` transparent bar over
     the hero — the "Rouge" wordmark (`text-2xl font-bold uppercase
tracking-widest text-white`) → `#home`, the desktop nav
     (`hidden lg:flex`, `aria-label="Primary"`) with four links: Home →
     `#home`, About → `#about`, Services → `#services`, Contact →
     `#contact`; a TEXT dark-mode toggle button showing `☾` / `☀` with
     `aria-label="Toggle dark mode"` (the reference persists NOTHING, it
     only toggles the `.dark` class on `<html>`); and the `lg:hidden`
     hamburger (`aria-label` "Open menu" / "Close menu", `aria-expanded`
     reflecting state, Menu ↔ X glyph) opening a drawer nav
     (`aria-label="Mobile"`) whose links close it — no Escape handler in
     the reference.
  2. Hero (`#home`, static band): `relative flex min-h-screen` photo hero —
     seeded 1920×1080 under `bg-black/55`, the level-1 headline "Be bold.
     / Be beautiful." (authored with a line break), the blurb "Premium hair
     dressing, spa treatments and beauty rituals — …", and TWO inert
     buttons (the reference wires no handlers): "Make an appointment"
     (shared ui Button primary, `min-w-[180px] rounded-full bg-rouge-600
px-8 py-3 …`, computed with the repo's own `cn()`) and "Our Services"
     (shared ui Button outline, `border-2 border-white/80 …`, likewise
     computed).
  3. Intro (`#about`, static): `bg-ink` split — left the display h2 "Why
     Choose Us?" + the lead paragraph, right a `grid-cols-2` `dl` of FOUR
     stat cards (+3500 Happy Clients · 12 New Locations · +175 Great
     Employees · 56K Instagram Followers), values in `text-rouge-400`.
  4. Services (`#services`, static): `bg-gray-950` band — centered h2 "Our
     Services" + blurb, then a SIX-card grid (Hair Dressing/Scissors ·
     Zen Massage/Flower2 · Manicure & Pedicure/Sparkles · Make Up/Brush ·
     Tanning Bed/Gem · Spa Treatments/Waves), each with the glyph in a
     `bg-rouge-600` roundel, the h3 name and the blurb; card hover is CSS
     (`hover:border-rouge-400/60`).
  5. Testimonials (static, NO id): `bg-ink` band — centered h2 "Client
     Testimonials", the blockquote ("Amazing experience from start to
     finish …") and the figcaption with the seeded 96×96 avatar
     (`border-2 border-rouge-400`, `loading="lazy"`) + "Maria Parker".
  6. Brands (static, NO id): `aria-label="Brands"` strip (`border-y
border-white/10 bg-gray-950`) with FIVE text marks — BELLA · VELOUR ·
     LUMIÈRE · CHIC · AURA — in `tracking-[0.3em]`; no logo assets.
  7. Footer (`#contact`, static + ONE island): `bg-ink` four-column grid —
     brand ("Rouge" wordmark with the `text-rouge-400` dot → `#home`,
     blurb, MapPin "34 Street Name, City Name Here, United States", Phone
     "+564 7885 3222", Mail "webmaster@free-templates.cc"), **Our
     Services** (three `#services` links — Hair Dressing, Spa Treatments,
     Manicure & Pedicure), **Contact** (opening hours + the CalendarDays
     "Bookings by appointment" row) and **Make an appointment** (the
     island: four fields — Your Name / Your E-mail / Service you need /
     Your Message — with `sr-only` labels, `noValidate`, the reference's
     email-pattern validation → `role="alert"` error, valid submit →
     `role="status"` "Thanks! Your appointment request has been received."
     replacing the form). Then the bottom bar "Copyright © [year] All
     rights reserved | Rouge" (year resolved at build time, exactly as the
     reference resolves it at render time) with the three social roundels
     (GitHub · X · LinkedIn with the reference's INLINE brand paths →
     `#contact`, aria-labelled), and the credit "More templates at
     Component Dock" linking `https://www.componentdock.com/`.
- **Design tokens:** `@theme static` — the `--color-rouge-50…900` hot-pink
  ramp (600 `#e22b63`, 700 `#c11c4f`, 400 `#f36d99`), the identical
  `--color-primary-50…900` scale so the shared ui Button/ButtonLink
  `primary` variant resolves to the brand, ink `#1e1e1e`, and
  **Jost fills `--font-sans` with Montserrat as fallback** in one Google
  Fonts link (`Jost:wght@400;500;600;700&family=Montserrat:wght@400;500;600`),
  plus `html { scroll-behavior: smooth }` in the base layer. Class-based
  dark variant (`@custom-variant dark (&:where(.dark, .dark *))`) because
  the Navbar island toggles the class.
- **Icons:** 12 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: Menu / X (navbar island),
  Scissors / Flower2 / Sparkles / Brush / Gem / Waves (services cards),
  MapPin / Phone / Mail / CalendarDays (footer rows). The Scissors
  handles, Flower2 and Sparkles dots and the MapPin dot ship through the
  `circles` branch of `Icon.astro` / `Glyph.tsx`; the Mail envelope and
  the CalendarDays body ship through the `rects` branch — both branches
  are live in real markup. No icon package ships; the three social marks
  are the reference's inline brand paths.
- **Interactivity split:** exactly TWO React islands — `Navbar` (dark flip
  - drawer) and `AppointmentForm` (footer booking form with validation +
    thank-you swap). Hero, Intro, Services, Testimonials, Brands and the
    Footer shell are static `.astro`: the reference wires no behaviour to
    any of them (the card hovers and stat cards are CSS), so islanding them
    would ship JS the design does not need.

## Requirements

### Requirement: Navigation bar

The system SHALL render an absolute navigation bar over the hero with the
site name "Rouge", four section links, a dark-mode toggle button, and a
mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Rouge page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Rouge" with a "Home" link pointing to `#home`
- **AND** the navbar SHALL show links to About (`#about`), Services (`#services`) and Contact (`#contact`)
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

### Requirement: Photo hero

The system SHALL render a full-screen photo hero with the level-1 headline
"Be bold. Be beautiful.", a blurb and two call-to-action buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show exactly one level-1 headline "Be bold. Be beautiful."
- **AND** it SHALL show a "Make an appointment" button and an "Our Services" button (inert — the reference wires no handlers)
- **AND** it SHALL show the seeded hero photo under a `bg-black/55` scrim

### Requirement: Intro section with stats

The system SHALL render an intro section with a heading, a lead paragraph,
and four stat counters.

#### Scenario: Intro content

- **GIVEN** the page is rendered
- **WHEN** the intro section is displayed
- **THEN** it SHALL show the heading "Why Choose Us?" and a lead paragraph
- **AND** it SHALL show four stat cards: +3500 Happy Clients, 12 New Locations, +175 Great Employees, 56K Instagram Followers

### Requirement: Services grid

The system SHALL render an "Our Services" section with exactly six service
cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL render six cards: Hair Dressing, Zen Massage, Manicure & Pedicure, Make Up, Tanning Bed, Spa Treatments
- **AND** each card SHALL carry its glyph (Scissors, Flower2, Sparkles, Brush, Gem, Waves) in a brand roundel

### Requirement: Testimonials

The system SHALL render a testimonials section with a heading, a quote, an
avatar and an author.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Client Testimonials"
- **AND** it SHALL show the blockquote and the author "Maria Parker" with the seeded avatar photo

### Requirement: Brands row

The system SHALL render a brand-marks strip as styled text (no logo assets).

#### Scenario: Brands content

- **GIVEN** the page is rendered
- **WHEN** the brands strip is displayed
- **THEN** it SHALL show exactly five marks: BELLA, VELOUR, LUMIÈRE, CHIC, AURA
- **AND** it SHALL be labelled `aria-label="Brands"`

### Requirement: Footer

The system SHALL render a footer with the site name, quick links, contact
rows, an appointment form, social links and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL carry `id="contact"` and the "Rouge." brand link to `#home`
- **AND** it SHALL show the Our Services and Contact columns, the address, the phone number and the email address
- **AND** it SHALL show three aria-labelled social roundels (GitHub, X, LinkedIn) linking to `#contact`
- **AND** it SHALL show "Copyright © {year} All rights reserved | Rouge" (year resolved at build time)

### Requirement: Appointment island

The system SHALL render the footer appointment form as an island: four
fields with `sr-only` labels, `noValidate` submission, email-pattern
validation, an `role="alert"` error and a `role="status"` confirmation that
replaces the form on success.

#### Scenario: Invalid email rejected

- **GIVEN** the appointment form is rendered
- **WHEN** the form is submitted with a malformed email
- **THEN** the submit SHALL be prevented (no navigation)
- **AND** an `role="alert"` error "Please enter a valid email address." SHALL appear
- **AND** the form SHALL remain on screen

#### Scenario: Valid submit confirms

- **GIVEN** the appointment form is rendered
- **WHEN** it is submitted with a valid email
- **THEN** the form SHALL be replaced by `role="status"` text "Thanks! Your appointment request has been received."
- **AND** every field SHALL be cleared

### Requirement: Page composition

The system SHALL export a single static document with the template title,
the reference section ids in order, and the reference landmark structure.

#### Scenario: Document

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** its title SHALL be "Rouge — Beauty Salon Template"
- **AND** it SHALL carry `lang="en"`, one header, one main and one footer
- **AND** the section ids SHALL appear in document order: home, about, services — with `#contact` on the footer (the testimonial and brands bands carry no id in the reference)

#### Scenario: Islands

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly two `client="load"` islands (Navbar, AppointmentForm)
- **AND** no other component SHALL ship client JavaScript

### Requirement: Photography

The system SHALL author all photography as seeded picsum.photos images with
authored alt text — no copied assets and no local asset pipeline.

#### Scenario: Seeded photos

- **GIVEN** the built page
- **WHEN** the image references are inspected
- **THEN** there SHALL be exactly two `picsum.photos/seed/rouge-*` references (hero, reviewer)
- **AND** the reviewer avatar SHALL carry `loading="lazy"` and the hero `loading="eager"`
- **AND** no local `src="/..."` assets and no CSS `background-image` bands SHALL ship

### Requirement: Design tokens

The system SHALL declare the reference palette and fonts as Tailwind 4
`@theme static` tokens.

#### Scenario: Tokens

- **GIVEN** the built stylesheet
- **WHEN** it is inspected
- **THEN** it SHALL carry the rouge hot-pink ramp (600 `#e22b63`, 700 `#c11c4f`, 400 `#f36d99`) and ink `#1e1e1e`
- **AND** `--font-sans` SHALL be Jost with Montserrat fallback
- **AND** the class-based `dark` variant SHALL be compiled in

### Requirement: Icons

The system SHALL render icons as inline SVG geometries extracted from the
reference's lucide-react modules — no icon package ships.

#### Scenario: Geometry

- **GIVEN** the app source
- **WHEN** the glyph set is inspected
- **THEN** `glyphs.ts` SHALL hold Menu, X, Scissors, Flower2, Sparkles, Brush, Gem, Waves, MapPin, Phone, Mail and CalendarDays geometries
- **AND** no icon package SHALL appear in the app's package.json
- **AND** the three social marks SHALL be the reference's inline brand paths

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/rouge/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/rouge/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar shows the site name "Rouge", a Home link to `#home`, the About/Services/Contact links and a dark-mode toggle
- [x] Dark mode toggle — toggles `.dark` on the document root and persists nothing
- [x] Mobile drawer — opens on hamburger press, labelled "Mobile", closes on link activation
- [x] Photo hero — level-1 headline "Be bold. Be beautiful.", blurb, two inert buttons, seeded photo under `bg-black/55`
- [x] Intro with stats — heading "Why Choose Us?", lead paragraph, four stat cards (+3500, 12, +175, 56K)
- [x] Services — heading "Our Services", six cards (Hair Dressing, Zen Massage, Manicure & Pedicure, Make Up, Tanning Bed, Spa Treatments) with glyph roundels
- [x] Testimonials — heading "Client Testimonials", blockquote, "Maria Parker" with the seeded avatar
- [x] Brands — five text marks (BELLA, VELOUR, LUMIÈRE, CHIC, AURA) in the aria-labelled strip
- [x] Footer — `id="contact"`, brand/Our Services/Contact/appointment columns, address + phone + mail rows, inline brand socials, © bar with the year
- [x] Appointment island — malformed email → `role="alert"` error, valid submit → `role="status"` confirmation and cleared fields
- [x] Page composition — navbar, all bands in main, footer in contentinfo, title "Rouge — Beauty Salon Template"
- [x] Two islands — exactly two `client="load"` islands (Navbar, AppointmentForm); every other band static `.astro`
- [x] Photography — two seeded `picsum.photos` `<img>` elements, authored alt text, lazy reviewer avatar / eager hero
- [x] Tokens — rouge ramp `#e22b63` / `#c11c4f` / `#f36d99`, ink `#1e1e1e`, Jost + Montserrat
- [x] Icons — 12 lucide geometries in `glyphs.ts` plus three inline brand paths, no icon package ships
- [x] Islands at 100% coverage; `.astro` files excluded per docs/verification.md and verified by `astro check` + the build-output test
- [x] All four gates green: `astro check`, `eslint .`, `vitest run` (coverage), `npm run build`
- [x] Lockfile registers the new workspace (`apps/rouge` in package-lock.json)
