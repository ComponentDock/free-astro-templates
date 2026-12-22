# Template: Gearly (Driving School Landing)

## Purpose

Gearly is a single-page driving-school landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Dreams" website template design
(source: https://colorlib.com/wp/template/dreams/), built under a DIFFERENT
name (Gearly — the React reference already renamed it and kept the driving
school branding) per the monorepo naming mandate (never reuse the ColorLib
source name), with the monorepo stack: Astro (static output, no server
adapter) + Tailwind CSS 4 + TypeScript (strict), with React islands only
where the design needs behaviour, 100% coverage on shared packages and
island code.

Source mapping: `apps/gearly` recreates
https://colorlib.com/wp/template/dreams/ (ColorLib "Dreams" — free driving
school website template). The primary implementation reference is the
finished React port `free-react-templates/apps/gearly`, ported
section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Dreams" — driving school website template; the
  demo's brand is "Gearly" (the React reference renamed it), keeping the
  same section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/gearly`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (gold brand `#f3bd00` /
  `--color-brand-dark` `#d9a800` measured from the reference stylesheet,
  navy `#0c2b4b`, ink `#111111`, mist `#444444`, paper `#f5f5f5`). The
  TEMPLATES.md screenshot (`dreams-free-template.jpg`) is the visual
  reference.
- **Photography:** the reference authors seeded photos in CSS
  `background-image` form only — hero band 1920×900
  (`seed/gearly-hero`), about video plate 800×450 (`seed/gearly-about`),
  pricing band 1920×900 (`seed/gearly-pricing`) and four instructor card
  plates 400×300 (`seed/gearly-david-warner` … `seed/gearly-emma-wilson`)
  — **7 `picsum.photos` seeded URLs, 0 `<img>` elements** (all of it
  inline `style` backgrounds; no local assets, no `astro:assets`
  pipeline).
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): sticky `bg-navy` bar with `border-b border-white/10`
     — GraduationCap glyph in a `bg-brand` rounded square + "Gearly"
     wordmark with the brand dot and the "Driving School" sub-line → `/`,
     five desktop links (`hidden lg:flex`): Home → `/`, About → `#about`,
     Courses → `#courses`, Pricing → `#pricing`, Contact → `#contact`, a
     TEXT dark-mode toggle button showing `☾` / `☀` with
     `aria-label="Toggle dark mode"` (LIGHT by default — the reference
     persists NOTHING, it only toggles the `.dark` class on `<html>`), and
     the `lg:hidden` hamburger (`aria-label` "Open menu" / "Close menu",
     `aria-expanded` reflecting state, Menu ↔ X glyph) opening a
     `border-t` drawer nav (`aria-label="Mobile"`) whose links close it —
     no X button inside the drawer and no Escape handler in the reference.
  2. Hero (`#home`, static): seeded 1920×900 background under a
     `bg-navy/70` overlay, centred column — the brand overline "Best
     options for you", the level-1 headline "Drive safe & get license"
     (`font-display text-4xl…6xl font-black uppercase`), the blurb, and
     two CTAs: "Contact us" (primary gold, → `#contact`) + "See Courses"
     (outline white, → `#courses`).
  3. Features (`#about`, static): white band, two-column grid — left
     column: brand overline "Why choose us?", level-2 heading "Our
     feature", the lorem blurb and a gold "See Courses" ButtonLink →
     `#courses`; right: a `sm:grid-cols-2` grid of THREE feature cards
     (Unlimited Car Support / CarFront, Driving School Insures /
     ShieldCheck, Any Time Any Location / Clock3), each a rounded card
     with the glyph in a `bg-brand/15` disc, level-3 title and blurb.
  4. About strip (`#courses`, static): `bg-paper` band, two columns —
     left: a seeded 800×450 `aspect-video` plate under a `bg-navy/50`
     overlay with a gold `PlayCircle` play button
     (`aria-label="Play introduction video"` — a plain button, no
     behaviour in the reference); right: brand overline "Welcome to
     Gearly", level-2 heading "Looking for lessons?", blurb and a NAVY
     "Learn more" ButtonLink → `#courses`.
  5. Application form (`#contact`, ISLAND — the whole band): centred
     brand overline "Giving Best Options For You" + level-2 heading
     "Application Form"; a `bg-paper` form card with `noValidate`, a
     2-column grid (sm:2) of FOUR labeled inputs (Your name / text,
     Your Email / email, Your Phone / tel, Date & time /
     datetime-local) and TWO labeled selects (Courses type: Safe Driving
     Courses, Motorhome Drivers · Car type: Hatchback, Sedan), plus the
     gold `size="lg"` "Send inquiry" submit button with the
     ClipboardList glyph. zod-validated: invalid submit surfaces
     per-field messages (`aria-invalid` inputs), a valid submit shows
     "Thanks, {name}! Your {courseType} inquiry for a {carType} has been
     received." and resets the fields; typing in a field clears its
     error.
  6. Pricing (`#pricing`, static): seeded 1920×900 background under a
     `bg-navy/85` overlay — centred brand overline "Get Special Offer" +
     level-2 heading "Our Pricing", and a 3-column grid of white cards,
     each with a "20% off" gold Badge pinned to the top edge, the
     level-3 price (`$199` / `$379` / `$259`), the level-3 plan name
     (Personal Driving / Power Booster / Freight Driving), five feature
     bullets and a NAVY "Get started" ButtonLink → `#contact`.
  7. Team (`#instructors`, static): `bg-paper` band — brand overline
     "Our Great Team" + level-2 heading "Our Instructors" with an
     outline "View all" ButtonLink → `#instructors`, and a 4-column
     grid of instructor cards (David Warner / Sarah Mitchell / James
     Carter / Emma Wilson): seeded 400×300 plate with the initials disc
     in `bg-navy/70`, the level-3 uppercase name, the brand role line
     "Instructor", a blurb, and three social roundels (GitHub / X /
     LinkedIn brand marks, → `#instructors`, `aria-label` "{name} on
     GitHub" etc.).
  8. Footer (static): `bg-navy` — GraduationCap tile + "Gearly."
     wordmark → `/`, the Vokalia blurb, three social roundels (the
     reference's inline GitHub / X / LinkedIn brand paths, → `#contact`),
     THREE link columns (Company · About Us/Company/Press & Blog/Privacy
     Policy/Faq → `#about`; Courses · Winter driving/Program for
     seniors/Adult in car lessons/Defensive driving/Stick shift lessons
     → `#courses`; Useful Links · Home/Drupal Themes/WordPress
     Themes/Support/Services → `#about`) with the MapPin / Phone / Mail
     contact block (Address : 15 Division Street, New York, NY 12032,
     United States of America · Phone : +0 (123) 456789 ·
     Kaseo@gmail.com), the copyright bar "Copyright © 2026 All rights
     reserved | Gearly" and the Component Dock credit.
- **Design tokens:** `@theme static` — brand gold `#f3bd00` /
  `--color-brand-dark` `#d9a800`, navy `#0c2b4b`, ink `#111111`, mist
  `#444444`, paper `#f5f5f5`, plus the `--color-primary-50…900` gold
  scale so the shared ui Button/ButtonLink `primary` variant resolves to
  the brand; **Open Sans fills both `--font-sans` and `--font-display`**
  in one Google Fonts link (weights 400;600;700;800), and
  `html { scroll-behavior: smooth }` in the base layer.
- **Icons:** 11 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: GraduationCap / Menu /
  X (navbar island), ClipboardList (application-form island),
  CarFront / ShieldCheck / Clock3 (features), CirclePlay (about plate),
  GraduationCap / MapPin / Phone / Mail (footer). Nodes that carry a
  circle or a rect (Clock3's face, CarFront's body, Mail's envelope)
  ship through the `circles` / `rects` branches. No icon package ships;
  the six social marks (team + footer) are the reference's inline brand
  paths.
- **Interactivity split:** exactly TWO React islands — `Navbar` (dark
  flip + drawer) and `ApplicationForm` (zod validation + confirmation).
  Every other band has no behaviour in the reference (all other buttons
  are plain links, the play button does nothing), so all of it ships as
  static `.astro`. The play button and the "View all" / "get Started" /
  "Learn more" CTAs are plain anchors/buttons in static markup.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Gearly",
a "Home" link, section links, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Gearly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Gearly" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show links to About, Courses, Pricing and Contact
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

### Requirement: Hero

The system SHALL render a full-width hero with a background image, an overline,
a level-1 headline, and two call-to-action buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show an overline ("Best options for you") and a level-1 headline ("Drive safe & get license")
- **AND** it SHALL show a "Contact us" button and a "See Courses" button

### Requirement: Feature section

The system SHALL render a feature section with a heading column and three
feature items.

#### Scenario: Feature items

- **GIVEN** the page is rendered
- **WHEN** the feature section is displayed
- **THEN** it SHALL show the heading "Our feature"
- **AND** it SHALL render three feature items (Unlimited Car Support, Driving School Insures, Any Time Any Location)

### Requirement: About strip

The system SHALL render an about section with a video plate, a "Looking
for lessons?" heading and a "Learn more" button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show a play button over a background plate
- **AND** it SHALL show the heading "Looking for lessons?"
- **AND** it SHALL show a "Learn more" button

### Requirement: Application form

The system SHALL render an "Application Form" section with name, email,
phone, date, course type, and car type fields plus a submit button.

#### Scenario: Form fields

- **GIVEN** the page is rendered
- **WHEN** the application form is displayed
- **THEN** the form SHALL contain labeled inputs for name, email, phone, and date/time
- **AND** the form SHALL contain selects for course type and car type
- **AND** the form SHALL show a "Send inquiry" submit button
- **AND** submitting the form SHALL NOT reload the page (client-side only)

#### Scenario: Validation and confirmation

- **GIVEN** the application form is displayed
- **WHEN** the form is submitted with empty fields
- **THEN** per-field error messages SHALL be shown and no confirmation
- **WHEN** the form is submitted with all six fields valid
- **THEN** a confirmation message naming the name, course type and car
  type SHALL be shown and the fields SHALL reset

### Requirement: Pricing

The system SHALL render an "Our Pricing" section with three pricing cards,
each with a price, a plan name, a feature list, and a call-to-action button.

#### Scenario: Pricing cards

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Our Pricing"
- **AND** it SHALL render three pricing cards (Personal Driving, Power Booster, Freight Driving), each with a price, a "20% off" ribbon and at least three features
- **AND** each card SHALL show a "Get started" button

### Requirement: Team

The system SHALL render an "Our Instructors" section with instructor cards.

#### Scenario: Instructor cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Our Instructors"
- **AND** it SHALL render four instructor cards with names, roles and social links

### Requirement: Footer

The system SHALL render a footer with the site name, link columns,
contact details, and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Gearly" with three link columns
- **AND** it SHALL show social links (GitHub, X, LinkedIn), the address,
  phone and email block, and a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark and
a document title.

#### Scenario: Full page render

- **GIVEN** the Gearly app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Gearly — Driving School Template"

### Requirement: Island budget

The page SHALL ship client JavaScript ONLY where the reference has
behaviour: exactly two `client:load` React islands (`Navbar` — dark flip

- drawer, `ApplicationForm` — zod validation). Every other band SHALL be
  static `.astro` markup, and the `.astro` files SHALL be verified by
  `npx astro check` plus the build-output test (they are excluded from
  coverage instrumentation — see docs/verification.md).

#### Scenario: Exactly two islands

- **GIVEN** the built `dist/index.html`
- **WHEN** the astro-island elements are counted
- **THEN** exactly two islands SHALL be present, all `client="load"`,
  rendering the Navbar and the ApplicationForm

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
under `apps/gearly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/gearly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Spec committed before the first test execution and the first build
      (strict spec-first: this file lands in its own commit with no app
      source at that commit)
- [ ] TDD: island tests written per component, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [ ] `npx astro check` clean for `apps/gearly`
- [ ] `npx eslint .` exits 0
- [ ] `npx vitest run` all green with 100% coverage thresholds met
      (`.astro` files excluded per docs/verification.md, verified via
      `astro check` + the build-output test)
- [ ] `npm run build` succeeds (`apps/gearly/dist/` produced)
- [ ] Build-output test asserts the exported HTML: landmarks, headings,
      island budget, SSR states, copy, anchors, entities, geometry, and
      the Component Dock footer link (every assertion pre-measured against
      the real `dist/` with a scratch census script)
- [ ] Provenance sweeps: no source-site name/URL anywhere under
      `apps/gearly/` (source and dist), and no source slug in filenames
- [ ] TEMPLATES.md line flipped `[~]` → `[x]`, README counts regenerated,
      PIPELINE.md updated
- [ ] Navbar — site name "Gearly", Home link to `/`, section links, dark
      toggle, mobile drawer
- [ ] Hero — overline "Best options for you", level-1 headline "Drive
      safe & get license", "Contact us" + "See Courses"
- [ ] Feature section — "Our feature" with three feature items
- [ ] About strip — play plate, "Looking for lessons?", "Learn more"
- [ ] Application form — labeled name / email / phone / date-time inputs,
      two selects, "Send inquiry", validation and confirmation
- [ ] Pricing — "Our Pricing" with three cards, ribbons and "Get
      started"
- [ ] Team — "Our Instructors" with four instructor cards
- [ ] Footer — "Gearly", three link columns, contact block, socials,
      copyright
- [ ] Page composition — banner/main/contentinfo landmarks and the
      document title
- [ ] Exactly two client:load islands (Navbar, ApplicationForm)
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
