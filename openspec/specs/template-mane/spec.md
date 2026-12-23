# Template: Mane (Hair Salon Landing)

## Purpose

Mane is a single-page hair-salon landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Haircare" design (source: https://colorlib.com/wp/template/haircare/), built
under a DIFFERENT name (Mane — the hair-salon theme; the React reference
already renamed it) per the monorepo naming mandate (never reuse the ColorLib
source name), with the monorepo stack: Astro (static output, no server
adapter) + Tailwind CSS 4 + TypeScript (strict), with React islands only where
the design needs behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/mane` recreates https://colorlib.com/wp/template/haircare/
(ColorLib "Haircare" — free hair salon website template). The primary
implementation reference is the finished React port
`free-react-templates/apps/mane`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Haircare" — hair salon website template; the demo's
  brand is "Mane" (the React reference renamed it), keeping the same section
  structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/mane`), section-for-section — that port already
  measured the design and ships the working markup; the React reference's
  `@theme` recorded the palette (tan/gold `#bf925b` accents, dark plum
  `#563b4c` footer, light `#f8f9fa` section bands, measured from the
  reference stylesheet) and the type choice (**"Barlow Condensed" display +
  "Poppins" body** via one Google Fonts link; the original's fonts are Google
  Fonts). The TEMPLATES.md screenshot (`haircare-free-template.jpg`) is the
  visual reference.
- **Photography:** the reference authors ALL photography as plain `<img>`
  elements — hero 1920×1080 (`seed/mane-hero`), four service cards 600×450
  (`seed/mane-service-1..4`, `loading="lazy"`), eight gallery tiles 600×700
  (`seed/mane-gallery-1..8`, `loading="lazy"`), the testimonial background
  1920×900 (`seed/mane-testimonial`, `alt=""`) — **14 `picsum.photos` seeded
  URLs total, 14 `<img>` elements, zero CSS `background-image` bands, no
  local assets, no `astro:assets` pipeline.**
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): `sticky top-0 z-50` bar — the "Mane." wordmark
     (`font-display … uppercase tracking-[0.2em]`, brand dot) → `#home`, the
     desktop nav (`hidden lg:flex`, `aria-label="Primary"`) with six links:
     Home → `#home`, Services → `#services`, Team → `#team`, Gallery →
     `#gallery`, Pricing → `#pricing`, Contact → `#contact`; the "Book now"
     shared ui ButtonLink (`size="sm"`, `hidden lg:inline-flex`, pill in
     brand tan) → `#booking`; a TEXT dark-mode toggle button showing `☾` /
     `☀` with `aria-label="Toggle dark mode"` (the reference persists
     NOTHING, it only toggles the `.dark` class on `<html>`); and the
     `lg:hidden` hamburger (`aria-label` "Open menu" / "Close menu",
     `aria-expanded` reflecting state, Menu ↔ X glyph) opening a drawer nav
     (`aria-label="Mobile"`) whose links close it — no Escape handler in the
     reference.
  2. Hero (`#home`, static band): `relative flex min-h-screen` photo hero —
     seeded 1920×1080 under `bg-black/60`, the eyebrow "Welcome to our
     Salon", the level-1 headline "We are professional care for your hair",
     the blurb, and TWO anchors to `#booking`: "For Men" (shared ui
     ButtonLink primary, pill `rounded-full border border-brand bg-brand
px-10 …`, computed with the repo's own `cn()`) and "For Women"
     (outline, `border border-white bg-transparent px-10 …`, likewise
     computed).
  3. Services (`#services`, static): `bg-paper` band — centered h2 "Services
     Menu" + eyebrow "Our best services that we offering to you", then a
     FOUR-card grid (Haircut & Styling · Beard · Makeup · Body Treatment),
     each card a seeded 600×450 photo (`loading="lazy"`), the h3 name, the
     blurb and a "Read more" link with an ArrowRight glyph → `#booking`;
     card hover is CSS (`hover:shadow-lg`).
  4. Booking (`#booking`, static shell + ONE island): `bg-paper` band — left
     column h2 "Make an Appointment" + blurb + the Phone row "Call Us:
     012-3456-7890"; right column the white card (`rounded-2xl border
border-gray-200 bg-white p-8 shadow-sm`) wrapping the island:
     three-field form (Name / Email / Phone, `noValidate`, `aria-invalid`
     per field) with the reference's validation → `role="alert"` per-field
     errors ("Name is required." / "A valid email address is required." /
     "A phone number is required."), valid submit → the `role="status"`
     confirmation ("Appointment requested!" + "Thanks, {name}! …") replacing
     the form, and the "Book Appointment" shared ui Button (size lg, pill
     `rounded-full bg-primary-600 hover:bg-primary-700`) with a
     CalendarCheck glyph.
  5. Team (`#team`, static): `bg-white` band — centered h2 "Makeup Artist" +
     eyebrow, FIVE member cards (Danica Lewis / Nicole Simon / Cloe Meyer /
     Rachel Clinton / Dave Buff) with initials roundels
     (`bg-gradient-to-br from-brand to-brand-light`), the h3 name and the
     role line.
  6. Gallery (`#gallery`, static): `bg-white` band — centered h2 "Our
     gallery" + eyebrow, EIGHT seeded 600×700 tiles (`aspect-[6/7]`,
     `loading="lazy"`, CSS `hover:scale-105`), each with authored alt text.
  7. Pricing (`#pricing`, static): `bg-paper` band — centered h2 "Our Prices"
     - eyebrow, FOUR tiers (Hair Style $50.00 · Manicure Pedicure $34.50 ·
       Makeup $54.50 ACTIVE in `bg-plum` · Body Treatment $89.50), each with
       `/ session`, feature list with Check glyphs, and a "Get Offer" anchor →
       `#booking` (shared ui ButtonLink classes, computed with `cn()`).
  8. Testimonials (static, `id="testimonial"`): full-bleed seeded 1920×900
     photo (`alt=""`) under a `bg-plum/90` scrim — centered h2 "Happy
     Customer", a 5-star row (`aria-label="5 out of 5 stars"`, Star glyphs
     with `fill-current`), the blockquote and the author "JONT NICOLIN
     KOOK".
  9. Footer (`#contact`, static): `bg-plum` four-column grid — brand
     (Scissors roundel + "Mane." wordmark → `#home`, blurb), **Information**
     (FAQs / Privacy / Terms Condition → `#home`), **Links** (Home →
     `#home`, Services → `#services`, Gallery → `#gallery`, Pricing →
     `#pricing`, Contact → `#contact`), **Have a Questions?** (MapPin
     "203 Fake St. Mountain View, San Francisco, California, USA", Phone
     "+2 392 3929 210", Mail "info@mane.example", then the three social
     roundels GitHub · X · LinkedIn with the reference's INLINE brand paths →
     `#contact`, aria-labelled). Then the `border-t` bar "Copyright © [year]
     All rights reserved | Mane" (year resolved at build time, exactly as
     the reference resolves it at render time) and the credit "More
     templates at Component Dock" linking `https://www.componentdock.com/`.
- **Design tokens:** `@theme static` — brand `#bf925b` + brand-dark
  `#a3773f` + brand-light `#d4b183`, plum `#563b4c` + plum-dark `#3d2b37`,
  paper `#f8f9fa`, ink `#1a1a1a`, mist `#999999`, the identical
  `--color-primary-50…900` tan scale so the shared ui Button/ButtonLink
  `primary` variant resolves to the brand, **Poppins fills `--font-sans`
  with `--font-display: 'Barlow Condensed'`** in one Google Fonts link
  (`Barlow+Condensed:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600`),
  plus `html { scroll-behavior: smooth }` in the base layer. Class-based
  dark variant (`@custom-variant dark (&:where(.dark, .dark *))`) because
  the Navbar island toggles the class.
- **Icons:** 11 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: Menu / X (navbar island),
  CalendarCheck / CircleCheckBig ("CheckCircle2") / Phone (booking island),
  ArrowRight (services cards), Check (pricing tiers), Star (testimonial
  rating), Scissors / MapPin / Mail (footer). The Scissors handles and the
  MapPin dot ship through the `circles` branch; the Mail envelope and the
  CalendarCheck body ship through the `rects` branch — the CalendarCheck
  rect is live in real ISLAND markup, all branches are exercised. No icon
  package ships; the three social marks are the reference's inline brand
  paths.
- **Interactivity split:** exactly TWO React islands — `Navbar` (dark flip
  - mobile drawer) and `BookingForm` (the appointment form with validation +
    confirmation swap). Hero, Services, Booking shell, Team, Gallery, Pricing,
    Testimonials and the Footer are static `.astro`: the reference wires no
    behaviour to any of them (the card hovers, star row and tier highlights
    are CSS), so islanding them would ship JS the design does not need.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name "Mane", a
"Home" link, six section links, a "Book now" link, a dark-mode toggle button,
and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Mane page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Mane" with a "Home" link pointing to `#home`
- **AND** the navbar SHALL show links to Services (`#services`), Team (`#team`), Gallery (`#gallery`), Pricing (`#pricing`) and Contact (`#contact`)
- **AND** the navbar SHALL show a "Book now" link pointing to `#booking` and a dark-mode toggle button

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

### Requirement: Hero

The system SHALL render a full-width photo hero with a level-1 headline, an
eyebrow, and a For Men / For Women category split.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a level-1 headline "We are professional care for your hair"
- **AND** it SHALL show the eyebrow "Welcome to our Salon"
- **AND** it SHALL show For Men / For Women links pointing to `#booking`
- **AND** it SHALL show the seeded hero photo under a `bg-black/60` scrim

### Requirement: Services

The system SHALL render a services section with at least four service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Services Menu"
- **AND** it SHALL render four service cards (Haircut & Styling, Beard, Makeup, Body Treatment)
- **AND** each card SHALL carry a seeded photo and a "Read more" link to `#booking`

### Requirement: Booking form

The system SHALL render a "Make an Appointment" section with a booking form
and contact phone; the form SHALL be an island with validation and a success
swap.

#### Scenario: Booking content

- **GIVEN** the page is rendered
- **WHEN** the booking section is displayed
- **THEN** it SHALL show the heading "Make an Appointment"
- **AND** it SHALL render a form with name, email, and phone inputs
- **AND** it SHALL show a contact phone "Call Us: 012-3456-7890"

#### Scenario: Invalid submission rejected

- **GIVEN** the booking form is rendered
- **WHEN** it is submitted empty
- **THEN** the submit SHALL be prevented (no navigation)
- **AND** per-field `role="alert"` errors SHALL appear ("Name is required.", "A valid email address is required.", "A phone number is required.")
- **AND** the confirmation SHALL NOT appear

#### Scenario: Valid submit confirms

- **GIVEN** the booking form is rendered
- **WHEN** it is submitted with name, valid email and phone
- **THEN** the form SHALL be replaced by the `role="status"` confirmation "Appointment requested!" thanking the visitor by name

### Requirement: Team

The system SHALL render a team section with at least four member cards with
names and roles.

#### Scenario: Team cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Makeup Artist"
- **AND** it SHALL render at least four member cards (Danica Lewis, Nicole Simon, Cloe Meyer, Rachel Clinton, Dave Buff)

### Requirement: Gallery

The system SHALL render a gallery section with a heading and at least four
photo tiles.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the heading "Our gallery"
- **AND** it SHALL render eight photo tiles with authored alt text

### Requirement: Pricing

The system SHALL render a pricing section with priced tiers.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Our Prices"
- **AND** it SHALL render priced items (Hair Style $50.00, Manicure Pedicure $34.50, Makeup $54.50, Body Treatment $89.50) with a "Get Offer" link each

### Requirement: Testimonials

The system SHALL render a testimonials section with a heading, a star rating,
a quote, and an author.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Happy Customer"
- **AND** it SHALL show a five-star row labelled "5 out of 5 stars", a blockquote and the author "JONT NICOLIN KOOK"

### Requirement: Footer

The system SHALL render a footer with the site name, quick links, a contact
column, social links, a copyright bar and the marketplace credit.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page is rendered
- **THEN** it SHALL carry `id="contact"` and the "Mane." brand link to `#home`
- **AND** it SHALL show the Information and Links columns, the address, the phone number and the email address
- **AND** it SHALL show three aria-labelled social roundels (GitHub, X, LinkedIn) linking to `#contact`
- **AND** it SHALL show "Copyright © {year} All rights reserved | Mane" (year resolved at build time)

### Requirement: Page composition

The system SHALL export a single static document with the template title, the
reference section ids in order, and the reference landmark structure.

#### Scenario: Document

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** its title SHALL be "Mane — Hair Salon Template"
- **AND** it SHALL carry `lang="en"`, one header, one main and one footer
- **AND** the section ids SHALL appear in document order: home, services, booking, team, gallery, pricing, testimonial — with `#contact` on the footer

#### Scenario: Islands

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly two `client="load"` islands (Navbar, BookingForm)
- **AND** no other component SHALL ship client JavaScript

### Requirement: Photography

The system SHALL author all photography as seeded picsum.photos images with
authored alt text — no copied assets and no local asset pipeline.

#### Scenario: Seeded photos

- **GIVEN** the built page
- **WHEN** the image references are inspected
- **THEN** there SHALL be exactly fourteen `picsum.photos/seed/mane-*` references (hero, 4 services, 8 gallery tiles, testimonial background)
- **AND** the service and gallery images SHALL carry `loading="lazy"` while the hero and the testimonial background ship no lazy attribute (as the reference authors them)
- **AND** no local `src="/..."` assets and no CSS `background-image` bands SHALL ship

### Requirement: Design tokens

The system SHALL declare the reference palette and fonts as Tailwind 4
`@theme static` tokens.

#### Scenario: Tokens

- **GIVEN** the built stylesheet
- **WHEN** it is inspected
- **THEN** it SHALL carry brand `#bf925b` (hover `#a3773f`, light `#d4b183`), plum `#563b4c` (dark `#3d2b37`), paper `#f8f9fa`, ink `#1a1a1a` and mist `#999999`
- **AND** `--font-sans` SHALL be Poppins and `--font-display` SHALL be Barlow Condensed
- **AND** the class-based `dark` variant SHALL be compiled in
- **AND** the shared indigo `#6366f1` SHALL be absent (the tan `--color-primary-*` scale wins)

### Requirement: Icons

The system SHALL render icons as inline SVG geometries extracted from the
reference's lucide-react modules — no icon package ships.

#### Scenario: Geometry

- **GIVEN** the app source
- **WHEN** the glyph set is inspected
- **THEN** `glyphs.ts` SHALL hold Menu, X, ArrowRight, Check, Star, Scissors, MapPin, Phone, Mail, CalendarCheck and CircleCheckBig geometries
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
`apps/mane/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/mane/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar shows the site name "Mane", a Home link to `#home`, the five section links, "Book now" → `#booking` and a dark-mode toggle
- [x] Dark mode toggle — toggles `.dark` on the document root and persists nothing
- [x] Mobile drawer — opens on hamburger press, labelled "Mobile", closes on link activation
- [x] Hero — level-1 headline "We are professional care for your hair", eyebrow, For Men / For Women links → `#booking`, seeded photo under `bg-black/60`
- [x] Services — heading "Services Menu", four cards (Haircut & Styling, Beard, Makeup, Body Treatment) with seeded photos and "Read more" links
- [x] Booking form — heading "Make an Appointment", name/email/phone form, "Call Us: 012-3456-7890"; empty submit → per-field `role="alert"` errors; valid submit → `role="status"` confirmation
- [x] Team — heading "Makeup Artist", five member cards (Danica Lewis … Dave Buff)
- [x] Gallery — heading "Our gallery", eight seeded tiles with authored alt text
- [x] Pricing — heading "Our Prices", four priced tiers ($50.00 / $34.50 / $54.50 / $89.50), "Get Offer" link each
- [x] Testimonials — heading "Happy Customer", 5-star row, blockquote, "JONT NICOLIN KOOK"
- [x] Footer — `id="contact"`, brand/Information/Links/questions columns, address + phone + mail rows, inline brand socials, © bar with the year
- [x] Page composition — navbar in banner, all bands in main, footer in contentinfo, title "Mane — Hair Salon Template", section ids home → testimonial in order
- [x] Two islands — exactly two `client="load"` islands (Navbar, BookingForm); every other band static `.astro`
- [x] Photography — fourteen seeded `picsum.photos` `<img>` elements, authored alt text (testimonial background `alt=""`), lazy services/gallery tiles
- [x] Tokens — brand `#bf925b` / plum `#563b4c` / paper `#f8f9fa` / ink `#1a1a1a` / mist `#999999`, Poppins + Barlow Condensed, shared indigo absent
- [x] Icons — 11 lucide geometries in `glyphs.ts` plus three inline brand paths, no icon package ships
- [x] Islands at 100% coverage; `.astro` files excluded per docs/verification.md and verified by `astro check` + the build-output test
- [x] All four gates green: `astro check`, `eslint .`, `vitest run` (coverage), `npm run build`
- [x] Lockfile registers the new workspace (`apps/mane` in package-lock.json)
