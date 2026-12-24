# Template: Stylely (Barber Shop Landing)

## Purpose

Stylely is a single-page barber-shop landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Hipstyle" design (see TEMPLATES.md), built under a DIFFERENT name (Stylely —
the React reference already renamed it) per the monorepo naming mandate
(never reuse the ColorLib source name), with the monorepo stack: Astro
(static output, no server adapter) + Tailwind CSS 4 + TypeScript (strict),
with React islands only where the design needs behaviour, 100% coverage on
shared packages and island code.

Source mapping: `apps/stylely` recreates https://colorlib.com/wp/template/hipstyle/
(ColorLib "Hipstyle" — free barber shop website template). The primary
implementation reference is the finished React port
`free-react-templates/apps/stylely`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Hipstyle" — barber shop website template; the
  demo's brand is "Stylely" (the React reference renamed it), keeping the
  same section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/stylely`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (brand red `#f81c1c` with coral
  hover `#f44a40`, light section bgs `#f9f9ff` / lavender `#f0e9ff`, dark
  charcoal ink `#30383b` / `#242b2e`, muted text `#999999`, measured from
  the reference stylesheet) and the type choice (**"Rufina" serif display +
  "Roboto" sans body** via one Google Fonts link). The TEMPLATES.md
  screenshot (`hipstyle-free-template.jpg`) is the visual reference.
- **Photography:** the reference authors ALL photography as plain `<img>`
  elements — hero photo 800×900 (`seed/stylely-hero`), about photo 800×900
  (`seed/stylely-about`), four offer cards 600×400
  (`seed/stylely-offer-1..4`, `loading="lazy"`), three team portraits
  400×400 (`seed/stylely-team-1..3`, `loading="lazy"`), three blog cards
  600×400 (`seed/stylely-blog-1..3`, `loading="lazy"`) — **twelve
  `picsum.photos` seeded URLs total, twelve `<img>` elements, zero CSS
  `background-image` bands, no local assets, no `astro:assets` pipeline.**
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): `sticky top-0 z-50` bar on white/90 with backdrop
     blur — the "Stylely." wordmark (`font-display uppercase
     tracking-[0.2em]`, red dot) → `#home`, the desktop nav
     (`hidden lg:flex`, `aria-label="Primary"`) with six links: Home →
     `#home`, About → `#about`, Services → `#services`, Pricing →
     `#pricing`, Team → `#team`, Contact → `#contact`; the shared ui
     ButtonLink "Book Now" pill (`size="sm"`, brand red, hidden below lg)
     → `#appointment`; the TEXT dark-mode toggle (`☾`/`☀`, `aria-label
     "Toggle dark mode"` — the reference persists NOTHING: no localStorage,
     no head script, so the exported HTML ships the light default and
     toggling flips `.dark` on `<html>` for the session only); and the
     `lg:hidden` menu button (`aria-label` open / close, `aria-expanded`
     reflecting state, Menu ↔ X glyph) whose `aria-label="Mobile"` nav
     renders ONLY while open (React conditional — it is client-only, never
     in the exported HTML). No Escape handler in the reference.
  2. Hero (`#home`, static band): `bg-brand` red section — the
     `font-display uppercase tracking-[0.25em]` kicker "Feel Like Home",
     the h1 "Good Look Guaranteed", the blurb, and the two shared ui
     ButtonLink pills ("Book Now" → `#appointment` white filled with
     `text-ink`, "Contact Us" → `#contact` white outline) whose class sets
     are the repo's own `cn()` merge results, plus the seeded 800×900
     photo with `rounded-tl-[10rem]` and `shadow-2xl`. The reference wires
     no behaviour to this band — inert, CSS only.
  3. About (`#about`): `bg-paper` split — seeded 800×900 photo
     (`stylely-about`, authored alt, rounded-2xl), the brand eyebrow "About
     Us", h2 "Connect with your dream style", two paragraphs, "Read More"
     → `#services`.
  4. Services (`#services`): `bg-lavender` — centered h2 "Service
     Expectation" + blurb, then a THREE-card grid (Stylish Hair Cut ·
     Wedding Hair · Color & Hair Wash), each card a `bg-brand/10` roundel
     with a lucide glyph (Scissors / Gem / Palette), the h3 name, blurb
     and a "Read More" → `#appointment`. Card hover is CSS only.
  5. Offers (`#offers`): white band — centered h2 "What We Offer" + blurb,
     then a FOUR-card grid (Best Equipment · Best Price · Fitness
     Equipment · Fitness Training), each a lazy seeded 600×400 photo with
     CSS `group-hover:scale-105` zoom and the h3 name + blurb.
  6. Pricing (`#pricing`): `bg-paper` — centered h2 "Pricing Plan" + the
     brand eyebrow "Transparent prices, no surprises", then the divided
     white list of eight priced rows (Hair Cut · Hair Color · Hair
     Straight · Shampoo · Hair Wash · Hair Shave · Men's Facial · Wedding
     Style — `$10.00` each).
  7. Testimonials (`#testimonials`, ISLAND): `bg-lavender` — the h2 "What
     Clients Say", a white figure card (brand roundel with the Quote
     glyph, the blockquote, the name + role figcaption), and the prev /
     next roundel buttons (`aria-label` "Previous testimonial" / "Next
     testimonial") that move between the two testimonials with wrap
     around. The reference wires real `useState` to the slider, so this
     band ships as an island.
  8. Team (`#team`): centered h2 "Meet Our Artist" + brand eyebrow "The
     hands behind the chair", then THREE member cards (Adam Billiard ·
     Fred Macyard · Justin Stuard) each with a lazy seeded 400×400
     portrait, h3 name, brand role line and three aria-labelled social
     roundels (GitHub / X / LinkedIn) → `#team` carrying the reference's
     inline brand paths.
  9. Appointment (`#appointment`, ISLAND): `bg-paper` — the h2 "Make an
     Appointment" + blurb, then the white card wrapping the seven-field
     `noValidate` form (Name, Email address, Select service, Phone number,
     Date, Select time, Your Note) with reference EMAIL_PATTERN validation
     → per-field `role="alert"` errors with `aria-invalid`, a valid submit
     → the success state ("Appointment requested!" + the personalised
     thanks) replacing the form; the submit is the shared ui Button with
     the CalendarCheck glyph.
  10. Blog (`#blog`): `bg-paper` — centered h2 "Latest Style News" + blurb,
      then THREE post cards (lazy seeded 600×400 photo, the "ART,
      ILLUSTRATION" category line, the h3 title, "Read More" → `#blog`).
  11. Footer (`#contact`, static band + newsletter ISLAND): `bg-ink`
      (`dark:bg-ink-dark`) three-column grid — brand block (Scissors
      roundel + "Stylely." wordmark → `#home`, "About Us" heading + blurb,
      three social roundels → `#contact`), "Contact us" (MapPin / Phone /
      Mail rows with the reference's address, phone and hours), and the
      "Newsletter" column whose email form is the island (validation →
      `role="alert"`, valid submit → "Thanks for subscribing!" replacing
      the form); then the © bar (year resolved at build time, exactly as
      the reference resolves it at render time) and the Component Dock
      credit, authored with its space.
- **Recreation decisions:** repo-standard seeded picsum photography, Google
  Fonts via `<link>`, inline SVG glyph geometries extracted from the
  reference's lucide-react modules (no icon package ships), the reference's
  inline brand paths for the three social marks.

Stylely lives in `apps/stylely` and uses shared components from
`packages/ui` (Button, ButtonLink, cn) inside the islands; the two static
hero pills are the shared ButtonLink class sets resolved with the repo's
own `cn()` (tailwind-merge) and hardcoded in the `.astro` markup, so they
are byte-identical to the React reference's `cn(...)` results by
construction.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name "Stylely",
six section links, a "Book Now" call-to-action, a dark-mode toggle button
and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Stylely page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Stylely." with a "Home" link pointing to `#home`
- **AND** the desktop nav (`aria-label="Primary"`) SHALL link About (`#about`), Services (`#services`), Pricing (`#pricing`), Team (`#team`) and Contact (`#contact`)
- **AND** it SHALL show a "Book Now" link to `#appointment`, a dark-mode toggle button and a menu button whose `aria-label` reads "Open menu" while closed

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the choice SHALL NOT be persisted (no localStorage, no head script — the exported HTML ships the light default, matching the reference)

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered at any width
- **WHEN** the menu button is pressed
- **THEN** an `aria-label="Mobile"` nav SHALL appear and `aria-expanded` SHALL become `true`
- **AND** activating any menu link SHALL close it again

### Requirement: Hero

The system SHALL render a red hero with a kicker, a level-1 headline, two
call-to-action buttons, and a photograph.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the kicker "Feel Like Home"
- **AND** it SHALL show a level-1 headline "Good Look Guaranteed"
- **AND** it SHALL show a "Book Now" button linking to `#appointment`
- **AND** it SHALL show a "Contact Us" button linking to `#contact`

### Requirement: About section

The system SHALL render an about section with a heading and supporting copy.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "Connect with your dream style"
- **AND** it SHALL show at least one lead paragraph
- **AND** it SHALL show a seeded photo with an authored alt and a "Read More" link to `#services`

### Requirement: Service expectations

The system SHALL render a "Service Expectation" section with at least three
service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the service section is displayed
- **THEN** it SHALL show the heading "Service Expectation"
- **AND** it SHALL render three service cards (Stylish Hair Cut, Wedding Hair, Color & Hair Wash), each with an inline glyph

### Requirement: Offers

The system SHALL render a "What We Offer" section with four photo cards.

#### Scenario: Offer cards

- **GIVEN** the page is rendered
- **WHEN** the offers section is displayed
- **THEN** it SHALL show the heading "What We Offer"
- **AND** it SHALL render four offer cards (Best Equipment, Best Price, Fitness Equipment, Fitness Training)

### Requirement: Pricing plan

The system SHALL render a "Pricing Plan" section with priced rows.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Pricing Plan"
- **AND** it SHALL render eight priced rows (Hair Cut, Hair Color, Hair Straight, Shampoo, Hair Wash, Hair Shave, Men's Facial, Wedding Style — $10.00 each)

### Requirement: Testimonials

The system SHALL render a "What Clients Say" section with a testimonial
slider.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "What Clients Say"
- **AND** it SHALL show a testimonial with an author name and role (Mosan Cameron, Executive of FedEx by default)

#### Scenario: Slider navigation

- **GIVEN** the testimonials section is displayed
- **WHEN** the user presses the next/previous buttons
- **THEN** the visible testimonial SHALL change and wrap around

### Requirement: Artists team

The system SHALL render a "Meet Our Artist" section with at least three
member cards.

#### Scenario: Team cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Meet Our Artist"
- **AND** it SHALL render at least three member cards (Adam Billiard, Fred Macyard, Justin Stuard)
- **AND** each card SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Appointment form

The system SHALL render a "Make an Appointment" section with a validated
booking form.

#### Scenario: Form fields

- **GIVEN** the page is rendered
- **WHEN** the appointment section is displayed
- **THEN** it SHALL show the heading "Make an Appointment"
- **AND** it SHALL show fields for name, email address, service, phone number, date, time slot, and note
- **AND** it SHALL show a "Make an Appointment" submit button

#### Scenario: Invalid submission

- **GIVEN** the appointment form is displayed
- **WHEN** the user submits without valid name, email, service, phone, and time
- **THEN** per-field error messages SHALL be shown
- **AND** no success message SHALL be shown

#### Scenario: Valid submission

- **GIVEN** the appointment form is displayed
- **WHEN** the user fills every required field and submits
- **THEN** the form SHALL show a success message

### Requirement: Blog

The system SHALL render a "Latest Style News" section with three news cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Latest Style News"
- **AND** it SHALL render three cards with a category label and a Read More link

### Requirement: Footer

The system SHALL render a footer with the site name, contact details, a
newsletter form, and social links.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page is rendered
- **THEN** it SHALL carry `id="contact"` and show the site name "Stylely" and contact details (the address, `+44 6532 986 652`, the hours line)
- **AND** the Newsletter column SHALL show a form that validates the email and confirms a valid subscription
- **AND** it SHALL show three aria-labelled social roundels (GitHub, X, LinkedIn) → `#contact`
- **AND** it SHALL show "Copyright © {year} All rights reserved | Stylely" (year resolved at build time)

### Requirement: Page composition

The system SHALL export a single static document with the template title, the
reference section ids in order, and the reference landmark structure.

#### Scenario: Document

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** its title SHALL be "Stylely — Barber Shop Template"
- **AND** it SHALL carry `lang="en"`, one header, one main and one footer
- **AND** the section ids SHALL appear in document order: home, about, services, offers, pricing, testimonials, team, appointment, blog — with `#contact` on the footer

#### Scenario: Islands

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly four `client="load"` islands (Navbar, Testimonials, Appointment, NewsletterForm)
- **AND** no other component SHALL ship client JavaScript

### Requirement: Photography

The system SHALL author all photography as seeded picsum.photos images with
authored alt text — no copied assets and no local asset pipeline.

#### Scenario: Seeded photos

- **GIVEN** the built page
- **WHEN** the image references are inspected
- **THEN** there SHALL be exactly twelve `picsum.photos/seed/stylely-*` image elements (hero, about, four offers, three team portraits, three blog cards)
- **AND** the offer, team and blog images SHALL carry `loading="lazy"`
- **AND** no local `src="/..."` assets and no CSS `background-image` bands SHALL ship

### Requirement: Design tokens

The system SHALL declare the reference palette and fonts as Tailwind 4
`@theme static` tokens.

#### Scenario: Tokens

- **GIVEN** the built stylesheet
- **WHEN** it is inspected
- **THEN** it SHALL carry brand red `#f81c1c` (hover `#d91414`, light `#f44a40`), ink `#30383b` / `#242b2e`, paper `#f9f9ff`, lavender `#f0e9ff` and mist `#999999`
- **AND** `--font-sans` SHALL be Roboto and `--font-display` SHALL be Rufina
- **AND** the class-based `dark` variant SHALL be compiled in
- **AND** the shared indigo `#6366f1` SHALL be absent (the red `--color-primary-*` scale wins)

### Requirement: Icons

The system SHALL render icons as inline SVG geometries extracted from the
reference's lucide-react modules — no icon package ships.

#### Scenario: Geometry

- **GIVEN** the app source
- **WHEN** the glyph set is inspected
- **THEN** `glyphs.ts` SHALL hold Menu, X, ChevronLeft, ChevronRight, Quote, CalendarCheck, CheckCircle2, Scissors, Gem, Palette, MapPin, Phone and Mail geometries
- **AND** no icon package SHALL appear in the app's package.json
- **AND** the three social marks SHALL be the reference's inline brand paths
- **AND** rect geometry (the CalendarCheck body in island markup, the Mail envelope in static markup) and circle geometry (the Scissors handles, the Palette dots, the MapPin dot) SHALL ship through the real `Glyph.tsx` / `Icon.astro` branches in real markup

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
`apps/stylely/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/stylely/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [ ] Navigation bar — the navbar shows the site name "Stylely.", the six section links, the "Book Now" pill → `#appointment`, the dark-mode toggle (unpersisted) and the `aria-label="Mobile"` menu control
- [ ] Dark mode toggle — toggles `.dark` on the document root with no persistence; exported HTML ships the light default with no head script
- [ ] Mobile menu — opens on menu press (`aria-expanded` true), closes on link activation
- [ ] Hero — kicker "Feel Like Home", level-1 headline "Good Look Guaranteed", both CTAs, seeded photo with the curved corner
- [ ] About — heading "Connect with your dream style", seeded photo with authored alt, two paragraphs, Read More → `#services`
- [ ] Service expectations — heading "Service Expectation", three cards (Stylish Hair Cut, Wedding Hair, Color & Hair Wash) with inline glyphs
- [ ] Offers — heading "What We Offer", four photo cards
- [ ] Pricing plan — heading "Pricing Plan", eight priced rows ($10.00 each)
- [ ] Testimonials — heading "What Clients Say", Mosan Cameron default, prev/next wrap-around
- [ ] Artists team — heading "Meet Our Artist", three member cards with lazy portraits and three social roundels each
- [ ] Appointment form — heading "Make an Appointment", seven fields, per-field errors on invalid submit, success state on valid submit
- [ ] Blog — heading "Latest Style News", three cards with category label and Read More link
- [ ] Footer — `id="contact"`, brand/Contact us/Newsletter columns, newsletter validation + confirmation, three inline-brand social roundels, "Copyright © [year] All rights reserved | Stylely"
- [ ] Page composition — navbar in banner, all bands in main, footer in contentinfo, title "Stylely — Barber Shop Template", section ids home → blog in order
- [ ] Four islands — exactly four `client="load"` islands (Navbar, Testimonials, Appointment, NewsletterForm); every other band static `.astro`
- [ ] Photography — twelve seeded `picsum.photos` `<img>` elements (hero, about, four offers, three team portraits, three blog cards)
- [ ] Tokens — brand `#f81c1c` / ink `#30383b`·`#242b2e` / paper `#f9f9ff` / lavender `#f0e9ff` / mist `#999999`, Roboto + Rufina, shared indigo absent
- [ ] Icons — 13 lucide geometries in `glyphs.ts` plus three inline brand paths, no icon package ships, circle and rect branches live in real markup
- [ ] Islands at 100% coverage; `.astro` files excluded per docs/verification.md and verified by `astro check` + the build-output test
- [ ] All four gates green: `astro check`, `eslint .`, `vitest run` (coverage), `npm run build`
- [ ] Lockfile registers the new workspace (`apps/stylely` in package-lock.json)
