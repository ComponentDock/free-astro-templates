# Template: Razor (Barber Shop Landing)

## Purpose

Razor is a single-page barber-shop landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Barbero" design (source: https://colorlib.com/wp/template/barbero/), built
under a DIFFERENT name (Razor — a straight razor, the barber theme; the React
reference already renamed it) per the monorepo naming mandate (never reuse the
ColorLib source name), with the monorepo stack: Astro (static output, no
server adapter) + Tailwind CSS 4 + TypeScript (strict), with React islands
only where the design needs behaviour, 100% coverage on shared packages and
island code.

Source mapping: `apps/razor` recreates
https://colorlib.com/wp/template/barbero/ (ColorLib "Barbero" — free barber
shop website template). The primary implementation reference is the finished
React port `free-react-templates/apps/razor`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Barbero" — barber shop website template; the demo's
  brand is "Razor" (the React reference renamed it), keeping the same section
  structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/razor`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (gold `#bf925b` accents on
  near-black `#090601` ink, mist `#777777` body text, paper `#ebe8de` light
  bands, measured from the reference stylesheet) and the type choice
  (**"Barlow Condensed" display + "Poppins" body** via one Google Fonts
  link). The TEMPLATES.md screenshot (`barbero-colorlib-template.jpg`) is the
  visual reference.
- **Photography:** the reference authors ALL photography as plain `<img>`
  elements — hero 1600×900 (`seed/razor-hero`), four service circles 300×300
  (`seed/razor-service-1` … `razor-service-4`), about 600×600
  (`seed/razor-about`), counter band 1600×500 (`seed/razor-counter`), team
  400×400 (`seed/razor-team-1` … `razor-team-4`), video band 1600×600
  (`seed/razor-video`), gallery 800×500 (`seed/razor-gallery-1` …
  `razor-gallery-6`), appointment band 1600×700
  (`seed/razor-appointment`), blog 800×500 (`seed/razor-blog-1` …
  `razor-blog-3`) — **22 `picsum.photos` seeded URLs total, 22 `<img>`
  elements, zero CSS `background-image` bands, no local assets, no
  `astro:assets` pipeline.** Every `<img>` carries authored `alt` text (the
  decorative full-bleed bands use `alt=""` + `aria-hidden="true"`) and no
  `loading` attribute (the reference authors none).
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): `absolute inset-x-0 top-0 z-50` bar over the hero —
     "Razor" wordmark with the brand-gold dot (`font-display uppercase
tracking-widest text-white`) → `#home`, eight desktop links
     (`hidden lg:flex`): Home → `#home`, About → `#about`, Services →
     `#services`, Gallery → `#gallery`, Team → `#team`, Pricing →
     `#pricing`, Blog → `#blog`, Contact → `#contact`, a TEXT dark-mode
     toggle button showing `☾` / `☀` with `aria-label="Toggle dark mode"`
     (LIGHT by default — the reference persists NOTHING, it only toggles the
     `.dark` class on `<html>`), and the `lg:hidden` hamburger
     (`aria-label` "Open menu" / "Close menu", `aria-expanded` reflecting
     state, Menu ↔ X glyph) opening a drawer nav (`aria-label="Mobile"`,
     `border-t border-white/15 bg-black/70 backdrop-blur`) whose links close
     it — no X button inside the drawer and no Escape handler in the
     reference.
  2. Hero (`#home`, static band): `bg-ink` (#090601) photo hero — seeded
     1600×900 photo at `opacity-50` under a black→ink gradient scrim, the
     brand-gold eyebrow "Welcome to Razor", the level-1 headline "We Will
     Make Your Style <span>of Your Dreams</span>" (gold span), the lorem
     blurb, and the ghost pill "Learn More About Us"
     (`border-2 border-brand` → `#services`).
  3. Services (`#services`, static): `bg-paper` (#ebe8de) band — centered
     heading "Our Services" + blurb, then FOUR cards (Hair Styles / Beard
     Trim / Hot Shave / Hair Shampoo), each a circular 400px seeded photo
     with `ring-4 ring-brand/60`, a display-font title and a blurb.
  4. About (`#about`, static): white two-column split — left the brand-gold
     eyebrow "About Barber", the heading "A Smooth Barber Experience In Your
     Town", two paragraphs and the gold "Make an Appointment" pill →
     `#contact`; right the seeded 600×600 photo.
  5. Counters (static, NO id): `bg-ink` photo band (`opacity-40` + `bg-black/60`
     scrim) — FOUR gold display numbers — Places 40 · Events 120 · Photos
     500 · Speakers 12.
  6. Team (`#team`, static): `bg-ink` band — centered heading "Our Expert
     Team" + blurb, then FOUR member cards (James Edison — Master Barber ·
     Roger Scott — Senior Stylist · David Moore — Beard Specialist · Leo
     Carter — Shave Expert) with seeded square portraits and the CSS
     `group-hover:scale-105` zoom.
  7. VideoBand (static, NO id): `bg-ink` photo band (`opacity-40` + `bg-black/50`)
     — the gold Play roundel (`aria-label="Play video"`, Play glyph filled
     `currentColor`, NO behaviour wired in the reference) and the heading
     "Watch Our Video Popular Hair Style".
  8. Gallery (`#gallery`, static): white band — centered heading "Photos of
     Our Events" + blurb, then the SIX-photo grid (`sm:grid-cols-2
lg:grid-cols-3`) with the CSS hover zoom.
  9. Pricing (`#pricing`, static): `bg-paper` band — centered heading
     "Price & Plans" + blurb, then THREE white plan cards (Basic $78 ·
     Standard $88 · Premium $98) with cumulative service lists and the gold
     ghost "Get Started" pill → `#contact`.
  10. Testimonials (static, NO id): white band — centered heading "People
      Say About Our Barber" + blurb, then THREE `bg-paper` quote cards, each
      opening with the Quote glyph (gold), blockquote, and the figcaption
      name + "Customer" role.
  11. Appointment (`#contact`, ISLAND): `bg-ink` photo band (`opacity-30` +
      `bg-black/70` scrim) — centered heading "Make An Appointment" + blurb,
      then the white card form: select "Select Your Services" (8 options) ·
      First Name · Last Name · Phone, a info row (CalendarDays "Mon – Sat:
      9:00 – 20:00" · Clock "Sunday: Closed" · Phone "+1 234 567 890") and
      the shared ui `Button` ("Make Appointment", `size="lg"`, pill),
      validated client-side with a zod schema — empty submit surfaces the
      per-field messages ("Please select a service", "Please enter your
      first name", "Please enter your last name", "Please enter your phone
      number"), a valid submit shows "Thanks, [firstName]! Your appointment
      has been requested." and resets, no reload.
  12. Blog (`#blog`, static): white band — centered heading "Recent Post" +
      blurb, then THREE `bg-paper` post cards (seeded 800×500 photo, brand
      meta line, display title, excerpt).
  13. Footer (static): `bg-ink` (#090601) four columns — brand ("Razor."
      wordmark + blurb + three social roundels X / Facebook / Instagram with
      the reference's INLINE brand paths — lucide ships no brand glyphs),
      **Explore** (About · Services · Gallery · Blog), **Info** (Join us ·
      Make Appointment · Privacy & Policy · Terms & Conditions), **Have a
      Question?** (MapPin address · Phone · Mail), then the bottom bar
      "Copyright © [year] All rights reserved | This template is made with
      ♥ by Component Dock" linking `https://www.componentdock.com/` (year
      resolved at build time, exactly as the reference resolves it at render
      time).
- **Design tokens:** `@theme static` — brand gold `#bf925b` /
  `--color-brand-dark` `#9a7340`, ink `#090601`, mist `#777777`, paper
  `#ebe8de`, plus the `--color-primary-50…900` gold scale so the shared ui
  Button/ButtonLink `primary` variant resolves to the brand; **Barlow
  Condensed fills `--font-display` and Poppins fills `--font-sans`** in one
  Google Fonts link (`Barlow+Condensed:wght@500;600;700;800` +
  `Poppins:wght@400;500;600;700`), and `html { scroll-behavior: smooth }`
  in the base layer. Class-based dark variant
  (`@custom-variant dark (&:where(.dark, .dark *))`) because the design is
  LIGHT-first and the Navbar island toggles the class.
- **Icons:** 9 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: Menu / X (navbar island),
  Play (video band), Quote (testimonials), CalendarDays / Clock / Phone
  (appointment island info row), MapPin / Mail (footer) plus Phone (footer).
  Nodes that carry a circle or a rect (Clock's face, MapPin's dot, Mail's
  envelope, CalendarDays' body) ship through the `circles` / `rects`
  branches of `Icon.astro` and `Glyph.tsx`. No icon package ships; the three
  social marks are the reference's inline brand paths.
- **Interactivity split:** exactly TWO React islands — `Navbar` (dark flip
  - drawer) and `AppointmentForm` (form validation). Hero, Services, About,
    Counters, Team, VideoBand, Gallery, Pricing, Testimonials, Blog and Footer
    are static `.astro`: the VideoBand play roundel is a plain button with no
    handler in the reference, the gallery/team/blog hovers are pure CSS, and
    every band is inert — islanding them would ship JS the design does not
    need.

## Requirements

### Requirement: Navigation bar

The system SHALL render an absolute transparent navigation bar over the
photo hero with the site name "Razor", eight section links, a dark-mode
toggle button, and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Razor page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Razor" with a "Home" link pointing to `#home`
- **AND** the navbar SHALL show links to About (`#about`), Services (`#services`), Gallery (`#gallery`), Team (`#team`), Pricing (`#pricing`), Blog (`#blog`) and Contact (`#contact`)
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

The system SHALL render a full-width photo hero on the `#090601` ink
background with the "Welcome to Razor" eyebrow, the level-1 headline "We Will
Make Your Style of Your Dreams" with a gold emphasis span, a blurb, and a
ghost "Learn More About Us" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the eyebrow "Welcome to Razor" and exactly one level-1 headline
- **AND** it SHALL show a "Learn More About Us" button linking to `#services`
- **AND** it SHALL show the seeded hero photo under a dark gradient scrim

### Requirement: Services grid

The system SHALL render an "Our Services" section with four photo cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL render four service cards: Hair Styles, Beard Trim, Hot Shave, Hair Shampoo
- **AND** each card SHALL show a circular seeded photo with a gold ring, a
  title and a blurb

### Requirement: About split

The system SHALL render an about section with the "About Barber" eyebrow,
the heading "A Smooth Barber Experience In Your Town", two paragraphs, a
"Make an Appointment" button, and a photo.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "A Smooth Barber Experience In Your Town" and two paragraphs
- **AND** it SHALL show a "Make an Appointment" button linking to `#contact`
- **AND** a seeded photo SHALL be shown alongside the copy

### Requirement: Counter band

The system SHALL render a photo counter band with exactly four counters.

#### Scenario: Counter items

- **GIVEN** the page is rendered
- **WHEN** the counter band is displayed
- **THEN** it SHALL render four counters — Places 40, Events 120, Photos
  500, Speakers 12 — in gold display type over the seeded photo

### Requirement: Team row

The system SHALL render an "Our Expert Team" section with four member cards.

#### Scenario: Team cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Our Expert Team"
- **AND** it SHALL render four team cards: James Edison — Master Barber ·
  Roger Scott — Senior Stylist · David Moore — Beard Specialist · Leo
  Carter — Shave Expert

### Requirement: Video band

The system SHALL render a photo band with a play button and the heading
"Watch Our Video Popular Hair Style".

#### Scenario: Video band content

- **GIVEN** the page is rendered
- **WHEN** the video band is displayed
- **THEN** it SHALL show a button labelled "Play video" with a filled Play glyph
- **AND** it SHALL show the heading "Watch Our Video Popular Hair Style"
- **AND** the button SHALL wire no behaviour (plain button, as in the reference)

### Requirement: Photo gallery

The system SHALL render a "Photos of Our Events" gallery with a six-photo
grid.

#### Scenario: Gallery grid

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the heading "Photos of Our Events"
- **AND** it SHALL render six gallery images with authored alt text

### Requirement: Pricing plans

The system SHALL render a "Price & Plans" section with three plan cards.

#### Scenario: Plan cards

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Price & Plans"
- **AND** it SHALL render three plans — Basic $78, Standard $88, Premium $98 —
  each with its service list and a "Get Started" button linking to `#contact`

### Requirement: Testimonials

The system SHALL render a "People Say About Our Barber" section with three
quote cards.

#### Scenario: Quote cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "People Say About Our Barber"
- **AND** it SHALL render three cards, each with a Quote glyph, a blockquote
  and a figcaption naming a customer

### Requirement: Appointment form

The system SHALL render an appointment form (a React island) with a service
select, first name, last name and phone fields plus a submit button,
validated client-side with zod.

#### Scenario: Form fields

- **GIVEN** the page is rendered
- **WHEN** the appointment form is displayed
- **THEN** the form SHALL contain a service select, a first name input, a
  last name input, a phone input and a submit button
- **AND** submitting the form SHALL NOT reload the page (client-side only)

#### Scenario: Validation errors

- **GIVEN** the appointment form is displayed
- **WHEN** the form is submitted with every field empty
- **THEN** the messages "Please select a service", "Please enter your first
  name", "Please enter your last name" and "Please enter your phone number"
  SHALL be shown
- **AND** no confirmation SHALL be shown

#### Scenario: Valid submit

- **GIVEN** the appointment form is displayed
- **WHEN** the form is submitted with a service, first name, last name and phone
- **THEN** the confirmation "Thanks, [firstName]! Your appointment has been
  requested." SHALL be shown and the fields SHALL reset
- **AND** starting to type in a field SHALL clear that field's error

### Requirement: Blog row

The system SHALL render a "Recent Post" section with three post cards.

#### Scenario: Post cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Recent Post"
- **AND** it SHALL render three post cards, each with a seeded photo, a meta
  line, a title and an excerpt

### Requirement: Dark footer

The system SHALL render an `#090601` footer with four columns — brand
(blurb + social roundels), Explore, Info, Have a Question? — plus a centered
bottom bar with the © line and a reworded credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Razor" and the Explore links (About,
  Services, Gallery, Blog)
- **AND** it SHALL show the Info links and the contact column (address,
  phone, email) with MapPin / Phone / Mail glyphs
- **AND** it SHALL show social links (X, Facebook, Instagram) as inline SVG
  brand icons (NOT lucide brand icons)
- **AND** a centered bottom bar SHALL show "Copyright © [current year] All
  rights reserved | This template is made with ♥ by Component Dock" (reworded
  credit, keeping the © line and heart)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark,
a document title, and the footer in the contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Razor app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar, hero, services, about,
  counters, team, video band, gallery, pricing, testimonials, appointment,
  blog, and footer sections
- **AND** the document title SHALL be "Razor — Barber Shop Template"

### Requirement: Interactivity is limited to two islands

The system SHALL ship exactly two React islands (Navbar and
AppointmentForm, both `client:load`) and SHALL render every other band as
static `.astro` markup, because the reference wires no behaviour anywhere
else (the VideoBand play roundel is a plain button with no handler; the
gallery/team/blog hovers are CSS).

#### Scenario: Two islands

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly two `client="load"` islands (Navbar, AppointmentForm)
- **AND** no other component SHALL ship client JavaScript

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
`apps/razor/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/razor/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [ ] Navigation bar — the navbar shows the site name "Razor", a Home link to `#home`, the seven other section links, and a dark-mode toggle
- [ ] Dark mode toggle — toggles `.dark` on the document root and persists nothing
- [ ] Mobile drawer — opens on hamburger press, labelled "Mobile", closes on link activation
- [ ] Photo hero — "Welcome to Razor" eyebrow, level-1 headline with gold span, blurb, "Learn More About Us" → `#services`, seeded photo under a scrim
- [ ] Services — heading "Our Services", four circular-photo cards (Hair Styles, Beard Trim, Hot Shave, Hair Shampoo)
- [ ] About — eyebrow, heading "A Smooth Barber Experience In Your Town", two paragraphs, "Make an Appointment" → `#contact`, photo
- [ ] Counters — Places 40, Events 120, Photos 500, Speakers 12 over the seeded band
- [ ] Team — heading "Our Expert Team", four member cards (James Edison, Roger Scott, David Moore, Leo Carter)
- [ ] Video band — "Play video" roundel (no behaviour), heading "Watch Our Video Popular Hair Style"
- [ ] Gallery — heading "Photos of Our Events", six seeded photos
- [ ] Pricing — heading "Price & Plans", Basic $78 / Standard $88 / Premium $98 with "Get Started"
- [ ] Testimonials — heading "People Say About Our Barber", three quote cards with the Quote glyph
- [ ] Appointment — heading "Make An Appointment", select + first/last name + phone, zod validation (empty + valid-submit + error-clearing scenarios), info row (Mon – Sat / Sunday / phone)
- [ ] Blog — heading "Recent Post", three post cards with meta lines
- [ ] Footer — `#090601` background, brand/Explore/Info/Have a Question? columns, inline brand socials, © bar with reworded credit
- [ ] Page composition — navbar, all bands in main, footer in contentinfo, title "Razor — Barber Shop Template"
- [ ] Two islands — exactly two `client="load"` islands (Navbar, AppointmentForm); every other band static `.astro`
- [ ] Photography — twenty-two seeded `picsum.photos` `<img>` elements, authored alt text, no CSS background-image bands
- [ ] Tokens — gold brand `#bf925b` / `#9a7340`, ink `#090601`, mist `#777777`, paper `#ebe8de`, Barlow Condensed display + Poppins body
- [ ] Icons — 9 lucide geometries in `glyphs.ts` plus three inline brand paths, no icon package ships
- [ ] Islands at 100% coverage; `.astro` files excluded per docs/verification.md and verified by `astro check` + the build-output test
- [ ] All four gates green: `astro check`, `eslint .`, `vitest run` (coverage), `npm run build`
- [ ] Lockfile registers the new workspace (`apps/razor` in package-lock.json)
