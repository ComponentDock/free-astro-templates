# Template: Torquely (Car Repair Template)

## Purpose

Torquely is a single-page car repair / auto service landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Autorepair" website template design
(source: https://colorlib.com/wp/template/autorepair/), built under a DIFFERENT
name (Torquely — the React reference already renamed it and kept the repair
branding) per the monorepo naming mandate (never reuse the ColorLib source
name), with the monorepo stack: Astro (static output, no server adapter) +
Tailwind CSS 4 + TypeScript (strict), with React islands only where the design
needs behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/torquely` recreates
https://colorlib.com/wp/template/autorepair/ (ColorLib "Autorepair" — free car
repair / auto service website template). The primary implementation reference
is the finished React port `free-react-templates/apps/torquely`, ported
section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Autorepair" — free car repair / auto service
  template; the demo's brand is "Torquely" (the React reference kept it),
  keeping the same section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/torquely`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (orange brand `#f79f24` /
  `#d97f0d` measured from the reference stylesheet, blue accent `#064acb`,
  ink `#212529`, mist `#6c757d`, paper `#f8f9fa`, coal `#212529`). The
  TEMPLATES.md screenshot (`autorepair-free-template.jpg`) is the visual
  reference.
- **Photography:** the reference DOES author seeded photos — the hero
  carousel backgrounds (two 1600×900), the about photo (720×540), the stats
  band background (1600×500), the appointment band background (1600×600),
  three blog cards (640×400), four project cards (480×480) and one
  testimonial portrait (96×96) — 13 `picsum.photos` seeded URLs (four as
  CSS `background-image`, nine as plain `<img>`; no local assets, no
  `astro:assets` pipeline).
- **Section order (1:1, from the React reference):**
  1. Header (island): sticky header with a coal top bar (address `721 New
York NY 10016`, phone `(+01) 123 456 7890` — both `hidden sm:flex` —
     and four social roundels: Facebook / Twitter / Instagram / Dribbble,
     each → `#contact`) over the white main bar — "Torquely." wordmark with
     an orange dot → `#home`, six desktop links (`hidden lg:flex`): Home /
     About / Services / Projects / Blog / Contact, an orange-outlined text
     dark-mode toggle button ("Dark mode" / "Light mode", LIGHT by default —
     the reference persists NOTHING, it only toggles the `.dark` class on
     `<html>`), and the `lg:hidden` hamburger opening a fixed full-screen
     `#mobile-menu` drawer (the same six links, closing on link click or the
     X button — no Escape handler in the reference).
  2. Hero (`#home`, ISLAND): a two-slide carousel over seeded 1600×900
     background photos — slide 1 kicker "We are best car repair services" /
     H1 "Make your car last longer", slide 2 kicker "We care about your
     car" / H1 "It's time to come to repair your car" — auto-advances every
     6000 ms (wrapping), dot buttons `Go to slide N` with `aria-current`,
     and one orange "Book an appointment" button (a plain `<button>`, the
     reference wires no behaviour to it).
  3. Intro strip (static, `aria-label="Ready to repair"`, no id): blue
     accent band with a Wrench disc, H2 "Are you ready? Let's repair it
     now!" (second half muted white) and a white "Book an Appointment"
     link → `#appointment`.
  4. Services (`#services`, static): eyebrow "We offer Services", H2 "Our
     car services", six icon cards (Oil change / Tire Change / Batteries /
     Engine Repair / Tow Truck / Car Maintenance) each with a lucide icon
     in a blue-tinted disc and a "Read more" link (ChevronRight) →
     `#services`.
  5. About (`#about`, static): two-column grid — the seeded 4:3 photo
     beside the eyebrow "Welcome to Torquely", H2 "We help more than 45
     years serving customer car", the blurb, and three value blocks (Our
     Mission / Our Vision / Our Value).
  6. Stats (`#stats`, static): seeded 1600×500 background band with four
     counters — 45 Years of Experienced / 8500 Project completed / 2342
     Happy Customers / 30 Award Winning.
  7. Appointment (`#appointment`, ISLAND): seeded 1600×600 background band,
     eyebrow "Booking an Appointment", H2 "Free Consultation", the blurb,
     and the booking form card (`noValidate`): Select services (Change Oil /
     Battery Replace / Change Tire), Your Name, Vehicle number, Date, Time,
     Message; the submit only confirms when name, vehicle and date are all
     non-empty — a valid submit replaces the form with "Booking confirmed —
     see you on {date}, {name}!".
  8. Testimonials (`#testimonials`, ISLAND): eyebrow "Testimonies", H2
     "Happy Clients & Feedbacks", one Quote disc, a single visible
     testimonial (three total, all "Roger Scott" / "Marketing Manager") with
     a seeded 96×96 portrait, auto-advancing every 7000 ms (wrapping), dot
     buttons `Go to testimonial N` with `aria-current`.
  9. Blog (`#blog`, static): eyebrow "News & Blog", H2 "Latest news from
     our blog", three photo cards (meta "Posted by John doe · 24 February
     2020", h3 title "Best wheel alignment & air conditioning" → `#blog`,
     blurb ending with the 1-based index).
  10. Pricing (`#pricing`, static): eyebrow "Price & Plans", H2 "Pricing",
      four plan cards (First PMS 78.98 / Engine Diagnostics 83.75 / Tow
      Truck 85.00 / Car Wash 30.50) each with an orange "Get Started"
      button (a plain `<button>` — no behaviour in the reference).
  11. Projects (`#projects`, static): eyebrow "Projects", H2 "Done
      Projects", four square photo cards (Engine Testing Complated / Change
      Oil Completed / Engine Diagnostics / Tire Change) each a link →
      `#projects` with a gradient overlay carrying category + title.
  12. Footer (`#contact`, static): coal band, four columns — brand
      "Torquely." + blurb + the same four social roundels → `#contact`, a
      Services list (six links → `#services`), Contact information
      (MapPin address, Phone, Mail), Business Hours (Opening Days /
      Vacations with Clock icons) — then the bottom bar with
      `© 2026 Torquely. All rights reserved.` and the Component Dock credit.
- **Design tokens (from the React reference's `@theme`):** brand orange
  (`--color-brand` `#f79f24` buttons/links/wordmark dot, `--color-brand-dark`
  `#d97f0d` hover), accent blue `#064acb` (intro strip, service icons,
  eyebrows), ink `#212529` (headings), mist `#6c757d` (body text), paper
  `#f8f9fa` (light section/card backgrounds), coal `#212529` (top bar +
  footer), plus a `--color-primary-50…900` orange scale so the shared ui
  Button primary variant resolves to the brand.
- **Type:** **Poppins** 400–800 (Google Fonts, one link); both
  `--font-sans` and `--font-display` = Poppins.
- **Photography / assets:** 13 seeded picsum photos (four CSS backgrounds,
  nine `<img>`); lucide geometry (15 distinct icons: Menu / X / MapPin /
  Phone in the navbar island, Wrench in the intro strip, Droplet / Disc /
  BatteryCharging / Cog / Truck / Wrench / ChevronRight in the services
  band, Quote in the testimonial island, Send in the appointment island,
  MapPin / Phone / Mail / Clock in the footer) extracted from the reference
  repo's `lucide-react` v1.48.0 modules into `glyphs.ts`; the four social
  marks are the reference's own inline brand SVG paths. No asset, icon or
  font package ships.
- **Dark mode:** class-based `.dark` variant on `<html>`; the exported
  document is LIGHT-first (no `dark` class) and the Navbar island toggles
  the class on click — the reference persists NOTHING, so NO inline head
  script ships (there is no stored choice to restore).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky header with a coal top bar (address, phone,
four social roundels) over a white main navigation bar with the site name,
anchor links to the page's sections, a dark-mode toggle, and a mobile drawer,
shipped as a React island because the toggle and the drawer are behaviour.

#### Scenario: Navbar content

- **GIVEN** the Torquely page is rendered
- **WHEN** the page loads
- **THEN** the top bar SHALL show `Address: 721 New York NY 10016` and
  `Call us: (+01) 123 456 7890` (both hidden below `sm`)
- **AND** the top bar SHALL show four social links labeled Facebook,
  Twitter, Instagram and Dribbble, each → `#contact`
- **AND** the main bar SHALL show the site name "Torquely." (orange dot) →
  `#home`
- **AND** the main bar SHALL show links labeled Home, About, Services,
  Projects, Blog and Contact

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered LIGHT-first (no `dark` class)
- **WHEN** the toggle labeled "Dark mode" is activated
- **THEN** the `dark` class SHALL be added to `<html>` and the toggle SHALL
  read "Light mode"
- **AND** activating it again SHALL remove the class and restore "Dark mode"
- **AND** no preference SHALL be persisted (no `localStorage`, no head
  script), exactly as the reference

#### Scenario: Mobile drawer

- **GIVEN** the navbar is rendered with the drawer closed
- **WHEN** the hamburger (`aria-label="Open menu"`) is activated
- **THEN** the fixed full-screen `#mobile-menu` drawer SHALL open with the
  six links
- **AND** activating a link or the "Close menu" button SHALL close it

### Requirement: Hero carousel

The system SHALL render the hero as a React island because the two-slide
carousel with timed auto-advance and dot navigation is behaviour.

#### Scenario: First slide

- **GIVEN** the page loads
- **WHEN** the hero renders
- **THEN** slide 1 SHALL show the kicker "We are best car repair services"
  and the H1 "Make your car last longer"
- **AND** the "Book an appointment" button SHALL be present (a plain
  button — the reference wires no behaviour)
- **AND** two dot buttons `Go to slide 1` / `Go to slide 2` SHALL render,
  the first carrying `aria-current`

#### Scenario: Manual and timed navigation

- **GIVEN** the hero shows slide 1
- **WHEN** `Go to slide 2` is activated
- **THEN** the H1 SHALL become "It's time to come to repair your car" and
  the dot SHALL carry `aria-current="true"`
- **AND** after 6000 ms the carousel SHALL auto-advance and wrap around

### Requirement: Intro strip

The system SHALL render the blue "Are you ready?" strip as static markup
(the reference wires no behaviour): a Wrench disc, the H2 "Are you ready?
Let's repair it now!" and a "Book an Appointment" link → `#appointment`.

#### Scenario: Strip content

- **GIVEN** the page renders
- **WHEN** the strip below the hero is inspected
- **THEN** it SHALL carry `aria-label="Ready to repair"` and no section id
- **AND** the CTA SHALL link to `#appointment`

### Requirement: Services

The system SHALL render six service cards as static markup: eyebrow "We
offer Services", H2 "Our car services", cards Oil change / Tire Change /
Batteries / Engine Repair / Tow Truck / Car Maintenance, each with its lucide
icon, the shared blurb and a "Read more" link → `#services`.

#### Scenario: Service cards

- **GIVEN** the page renders
- **WHEN** `#services` is inspected
- **THEN** six h3 cards SHALL render in the reference's order
- **AND** each card SHALL link "Read more" → `#services`

### Requirement: About

The system SHALL render the about band as static markup: the seeded 4:3
photo, eyebrow "Welcome to Torquely", H2 "We help more than 45 years serving
customer car", the blurb and three value blocks (Our Mission / Our Vision /
Our Value).

#### Scenario: About content

- **GIVEN** the page renders
- **WHEN** `#about` is inspected
- **THEN** one lazy-loaded seeded `<img>` SHALL render beside the three h3
  value blocks

### Requirement: Statistics

The system SHALL render the statistics band as static markup over the seeded
1600×500 background with four counters: 45 / 8500 / 2342 / 30 and their
labels.

#### Scenario: Counters

- **GIVEN** the page renders
- **WHEN** `#stats` is inspected
- **THEN** four counter values SHALL render with labels Years of Experienced
  / Project completed / Happy Customers / Award Winning

### Requirement: Appointment form

The system SHALL render the appointment band as a React island because the
form's validation and confirmation state is behaviour.

#### Scenario: Form fields

- **GIVEN** the page renders
- **WHEN** `#appointment` is inspected
- **THEN** the form SHALL contain Select services (options Change Oil /
  Battery Replace / Change Tire), Your Name, Vehicle number, Date, Time and
  Message fields plus a "Send message" submit
- **AND** the form SHALL ship `noValidate` with no confirmation rendered

#### Scenario: Validation and confirmation

- **GIVEN** the empty form
- **WHEN** "Send message" is activated
- **THEN** nothing SHALL happen (name, vehicle and date are required)
- **AND** when all three are filled, submitting SHALL replace the form with
  "Booking confirmed — see you on {date}, {name}!"

### Requirement: Testimonials

The system SHALL render the testimonials band as a React island because the
single-visible-quote carousel with dots and timed auto-advance is behaviour.

#### Scenario: First testimonial

- **GIVEN** the page renders
- **WHEN** `#testimonials` is inspected
- **THEN** the H2 "Happy Clients & Feedbacks", the Quote disc, the first
  quote, "Roger Scott" / "Marketing Manager" and the seeded portrait SHALL
  render
- **AND** three dot buttons `Go to testimonial N` SHALL render

#### Scenario: Navigation

- **GIVEN** testimonial 1 is visible
- **WHEN** `Go to testimonial 3` is activated
- **THEN** the third quote SHALL render and the dot SHALL carry
  `aria-current="true"`
- **AND** after 7000 ms the carousel SHALL auto-advance and wrap around

### Requirement: Blog

The system SHALL render three blog cards as static markup: eyebrow "News &
Blog", H2 "Latest news from our blog", each card with a seeded 640×400
image, the meta line, the h3 title → `#blog` and the indexed blurb.

#### Scenario: Blog cards

- **GIVEN** the page renders
- **WHEN** `#blog` is inspected
- **THEN** three cards SHALL render with `Posted by John doe · 24 February
2020` and the blurb suffixes 1 / 2 / 3

### Requirement: Pricing

The system SHALL render four plan cards as static markup: eyebrow "Price &
Plans", H2 "Pricing", plans First PMS 78.98 / Engine Diagnostics 83.75 /
Tow Truck 85.00 / Car Wash 30.50, each with an orange "Get Started" button
(a plain button — no behaviour in the reference).

#### Scenario: Plans

- **GIVEN** the page renders
- **WHEN** `#pricing` is inspected
- **THEN** four h3 plans SHALL render with their `$`-prefixed prices

### Requirement: Projects

The system SHALL render four project cards as static markup: eyebrow
"Projects", H2 "Done Projects", square seeded photos with a gradient overlay
(category + title), each a link → `#projects`.

#### Scenario: Project cards

- **GIVEN** the page renders
- **WHEN** `#projects` is inspected
- **THEN** four linked cards SHALL render with categories Engine / Oil
  Change / Engine / Tire in the reference's order

### Requirement: Footer

The system SHALL render the footer as static markup (the reference's footer
holds no state): `id="contact"`, the brand block with four social roundels,
a Services list → `#services`, contact information with MapPin / Phone /
Mail icons, business hours with Clock icons, the copyright line and the
Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page renders
- **WHEN** the footer is inspected
- **THEN** three h2 column headings (Services / Contact information /
  Business Hours) SHALL render above the bottom bar
- **AND** the bottom bar SHALL show `© 2026 Torquely. All rights reserved.`
  and the credit `More templates at Component Dock` linking to
  `https://www.componentdock.com/`

### Requirement: Resolving links and clean provenance of markup

Every anchor in the exported page SHALL resolve to an in-page section or the
Component Dock credit; the page SHALL ship no inert `href="#"`, no `tel:`,
no `mailto:` and no `target="_blank"`.

#### Scenario: Anchors

- **GIVEN** the exported HTML
- **WHEN** every `href` is inspected
- **THEN** `href="#"`, `tel:`, `mailto:` and `target="_blank"` counts SHALL
  be 0
- **AND** the only external hosts SHALL be the fonts hosts, picsum.photos,
  www.componentdock.com and the SVG namespace

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/torquely/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/torquely/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-torquely`
      (150 passed, 0 failed)
- [x] Spec committed before the first test execution and the first build
      (strict spec-first HELD: `06b89df` contains only the spec, no app
      source; the photo/icon counts were corrected once post-commit by the
      measured census — 13 picsum URLs / 15 distinct glyphs — before any
      implementation landed)
- [x] TDD: island tests written per component, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios (19
      island/unit tests green on first execution + the build-output test)
- [x] `npx astro check` clean for `apps/torquely` (28 files, 0/0/0)
- [x] `npx eslint .` exits 0
- [x] `npx vitest run` all green with 100% coverage thresholds met
      (`.astro` files excluded per AGENTS.md, verified via `astro check` +
      the build-output test) — gate: 630 files, 3260/3260 passed,
      coverage 100% ×4 (6901/6901 statements, 3023/3023 branches,
      3105/3105 functions, 6339/6339 lines); torquely-scoped 100% ×4
      (88/88, 24/24, 40/40, 81/81) across 7 files
- [x] `npm run build` succeeds (`apps/torquely/dist/` produced — gate
      built 150 apps, torquely at 05:35:43, 1 page)
- [x] Build-output test asserts the exported HTML: landmarks, headings,
      island budget, SSR states, copy, anchors, entities, geometry, and the
      Component Dock footer link (every assertion pre-measured with the
      scratch censuses `torquely-census.mjs` + `torquely-probe2.mjs` +
      `torquely-probe3.mjs`; 5/6 on first execution — the one failure was
      my own needle, asserting the quote glyph ×2 when the census said ×1 —
      corrected to 6/6 before the gate)
- [x] Provenance sweeps: no source-site name/URL anywhere under
      `apps/torquely/` (source and dist), and no source slug in filenames
      (all measured = 0 hits)
- [x] TEMPLATES.md line flipped `[~]` → `[x]`, README counts regenerated
      (2928 total · done 186 · wip 0 · todo 2742), PIPELINE.md updated
