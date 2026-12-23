# Template: Tressly (Hair Salon Landing)

## Purpose

Tressly is a single-page hair-salon landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"HairSal" design (see TEMPLATES.md), built under a DIFFERENT name (Tressly —
the React reference already renamed it) per the monorepo naming mandate
(never reuse the ColorLib source name), with the monorepo stack: Astro
(static output, no server adapter) + Tailwind CSS 4 + TypeScript (strict),
with React islands only where the design needs behaviour, 100% coverage on
shared packages and island code.

Source mapping: `apps/tressly` recreates https://colorlib.com/wp/template/hairsal/
(ColorLib "HairSal" — free hair salon website template). The primary
implementation reference is the finished React port
`free-react-templates/apps/tressly`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "HairSal" — hair salon website template; the demo's
  brand is "Tressly" (the React reference renamed it), keeping the same
  section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/tressly`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (light green `#8bc34a` accents,
  light section bgs `#edf0f5`/`#f4f5f9`, footer/hero dark `#25262a`,
  measured from the reference stylesheet) and the type choice
  (**"Display Playfair" recreated as Google Font "Playfair Display" for
  display headings + "Poppins" body** via one Google Fonts link). The
  TEMPLATES.md screenshot (`hairsal-free-template.jpg`) is the visual
  reference.
- **Photography:** the reference authors ALL photography as plain `<img>`
  elements — hero slider three 1920×1080 slides (`seed/tressly-hero-1..3`,
  `loading="eager"`), the about photo 640×480 (`seed/tressly-about`,
  `loading="lazy"`, authored alt), the experience background 1920×600
  (`seed/tressly-experience`, decorative `alt=""`) — **five `picsum.photos`
  seeded URLs total, five `<img>` elements (the three hero slides also ship
  as island image preloads), zero CSS `background-image` bands, no local
  assets, no `astro:assets` pipeline.**
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): `fixed top-0 z-50` bar — the Scissors roundel +
     "Tressly" wordmark → `#home`, the desktop nav (`hidden md:flex`,
     `aria-label="Main"`) with four links: Home → `#home`, About → `#about`,
     Services → `#services`, Contact → `#contact`; the Moon/Sun dark-mode
     toggle button (`aria-label "Toggle dark mode"` — the reference
     persists the choice in localStorage under `tressly-dark`: an inline
     head prevent-flash script adds the `dark` class pre-hydration for a
     stored '1', and the island restores its state from a mount effect so
     hydration always matches the exported light-default HTML); and the
     `md:hidden` menu button
     (`aria-label "Toggle mobile menu"`, `aria-controls="mobile-menu"`,
     `aria-expanded` reflecting state, Menu ↔ X glyph) opening the always-
     rendered `#mobile-menu` div toggled `block`/`hidden` below md — no
     Escape handler in the reference.
  2. Hero (`#home`, ISLAND): the three-slide photo slider — seeded
     1920×1080 slides under a `bg-black/50` scrim (only the active slide
     un-hidden), the active slide's h1 headline / copy / shared ui
     ButtonLink pill CTA (Book Online → `#contact`, Explore Services →
     `#services`, Get Started → `#about`), the prev/next chevron buttons
     (wrapping around the ends) and the dot row (`aria-current` on the
     active dot).
  3. About (`#about`, static): `bg-mist-100` split — h2 "Welcome to Hair
     Salon" + two copy paragraphs, the white Opening Hours card (Clock
     glyph heading + a definition list: Monday – Friday 9:00 am – 6:00 pm ·
     Saturday 9:00 am – 2:00 pm · Sunday Closed).
  4. Featured services (`#services`, static): white band — centered h2
     "Featured Services" + blurb, a THREE-card grid (Barber Razor ·
     Location Pin · Barber Shave), each card a leaf roundel with a lucide
     glyph (Scissors / MapPin / Sparkles), the h3 name and the blurb; card
     hover is CSS (`hover:shadow-md`).
  5. About Tressly (`#story`, static): `bg-mist-100` split — the seeded
     640×480 stylist photo, the h2 "About Tressly" + two copy paragraphs
     and the THREE stat cards (15+ Years Experience · 4,800+ Happy Clients
     · 25+ Expert Stylists).
  6. Experience (`#experience`, static): full-bleed `bg-ink-900` band with
     the seeded 1920×600 photo at 40% opacity (decorative), the uppercase
     display h2 "Experience Our Outstanding Services" and the Play pill
     link (Play glyph, aria-label "Play salon video" → `#home`).
  7. Footer (`#contact`, static + ONE island): `bg-ink-900` three-column
     grid — brand (Scissors roundel + "Tressly" wordmark → `#home`, blurb,
     the three aria-labelled social roundels GitHub · X · LinkedIn with the
     reference's INLINE brand paths → external, `target="_blank"`), **Quick
     Menu** (Home → `#home`, About → `#about`, Services → `#services`,
     Contact → `#contact`) and **Subscribe Newsletter** wrapping the island
     (email input, `noValidate`, `role="alert"` error on a malformed
     address, valid submit swaps the form for the `role="status"`
     confirmation and clears the input). Then the `border-t` bar
     "© [year] Tressly. All rights reserved." (year resolved at build
     time, exactly as the reference resolves it at render time) and the
     credit "More templates at Component Dock" linking
     `https://www.componentdock.com/`.
- **Design tokens:** `@theme static` — leaf `#8bc34a` (hover `#6aa52f`)
  with the identical `--color-primary-50…900` green scale so the shared ui
  Button/ButtonLink `primary` variant resolves to the brand, mist-100
  `#f4f5f9`, mist-200 `#edf0f5`, ink-900 `#25262a`, **Poppins fills
  `--font-sans` with `--font-display: 'Playfair Display'`** in one Google
  Fonts link
  (`Playfair+Display:wght@500;600;700&family=Poppins:wght@300;400;500;600;700`).
  Class-based dark variant (`@custom-variant dark (&:where(.dark, .dark *))`)
  because the Navbar island toggles the class.
- **Icons:** 12 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: Menu / X / Moon / Sun
  (navbar island), ChevronLeft / ChevronRight (hero slider island), Send
  (newsletter island), Clock (opening hours card), Scissors / MapPin /
  Sparkles (service cards + the two Scissors roundels), Play (experience
  pill). The Sun core, the Clock face, the MapPin dot, the Sparkles star
  and the Scissors handles ship through the `circles` branch — both
  `Glyph.tsx` branches are live in real island markup. **No icon in this
  app's set has a rect body, so neither `Glyph.tsx` nor `Icon.astro` ships
  a rects branch** (and `dist/` carries zero `<rect>` elements). No icon
  package ships; the three social marks are the reference's inline brand
  paths.
- **Interactivity split:** exactly THREE React islands — `Navbar` (dark
  flip + mobile menu, with `tressly-dark` persistence), `Hero` (the
  three-slide slider with prev/next/dot controls) and `NewsletterForm`
  (validation + confirmation swap). About, Services, AboutTressly,
  Experience and the Footer shell are static `.astro`: the reference wires
  no behaviour to any of them (card hovers and the Play pill are CSS), so
  islanding them would ship JS the design does not need.
- **Port decision (dark-mode hydration):** the React reference is
  client-only and reads localStorage in the state initializer before first
  paint; an Astro island is server-rendered, so a synchronous read would
  mismatch the exported light HTML. The port follows the repo's
  light-first precedent (`apps/cura`): an inline `<script is:inline>`
  head script adds the `dark` class pre-hydration only for a stored `'1'`
  (preventing a flash without touching the island's SSR output), and the
  island restores the persisted choice from a mount-only effect — the
  first client render stays identical to the emitted HTML (Moon glyph, no
  `dark` class), and the build output is deterministic.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed navigation bar with the site name "Tressly",
a "Home" link, four section links, a dark-mode toggle button, and a mobile
menu.

#### Scenario: Navbar content

- **GIVEN** the Tressly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Tressly" with a "Home" link pointing to `#home`
- **AND** the navbar SHALL show links to About (`#about`), Services (`#services`) and Contact (`#contact`)
- **AND** the navbar SHALL show a dark-mode toggle button and a menu button controlling `#mobile-menu`

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the choice SHALL be persisted in localStorage under `tressly-dark` and restored on mount
- **AND** the exported HTML SHALL ship no `dark` class (light is the default) — an inline head script SHALL add the class pre-hydration only when `tressly-dark` is `'1'` (prevent-flash), and the island SHALL restore its state from a mount effect so hydration matches the emitted HTML

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered at any width
- **WHEN** the menu button is pressed
- **THEN** the `#mobile-menu` div SHALL switch from `hidden` to `block` and `aria-expanded` SHALL become `true`
- **AND** activating any menu link SHALL close it

### Requirement: Hero slider

The system SHALL render a full-width hero slider with three photo slides,
a level-1 headline, supporting copy, a call-to-action, prev/next controls
and dot indicators.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a level-1 headline for the active slide ("Welcome to Tressly" by default)
- **AND** it SHALL show the active slide's copy and a call-to-action button
- **AND** the three seeded slides SHALL render with only the active one un-hidden

#### Scenario: Slider controls

- **GIVEN** the hero slider is rendered
- **WHEN** the next / previous buttons or a dot are pressed
- **THEN** the active slide SHALL advance / go back (wrapping around the ends)
- **AND** the active dot SHALL carry `aria-current="true"`

### Requirement: About section with opening hours

The system SHALL render an about section with a heading, supporting copy, and
opening hours.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show a heading (e.g. "Welcome to Hair Salon")
- **AND** it SHALL show opening hours (Monday – Friday, Saturday, Sunday rows)

### Requirement: Featured services

The system SHALL render a featured-services section with at least three icon
cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the featured services section is displayed
- **THEN** it SHALL show the heading "Featured Services"
- **AND** it SHALL render three service cards (Barber Razor, Location Pin, Barber Shave)

### Requirement: Experience band

The system SHALL render a full-width "Experience Our Outstanding Services"
band with a background image and a play link.

#### Scenario: Experience band content

- **GIVEN** the page is rendered
- **WHEN** the experience band is displayed
- **THEN** it SHALL show the heading "Experience Our Outstanding Services"
- **AND** it SHALL show a play link (aria-label "Play salon video")

### Requirement: About Tressly

The system SHALL render an "About Tressly" section with a heading,
supporting copy, a photo and stat cards.

#### Scenario: About Tressly content

- **GIVEN** the page is rendered
- **WHEN** the About Tressly section is displayed
- **THEN** it SHALL show the heading "About Tressly" and at least one lead paragraph
- **AND** it SHALL show three stat cards (15+ Years Experience, 4,800+ Happy Clients, 25+ Expert Stylists)

### Requirement: Footer

The system SHALL render a footer with the site name, quick links, social
links, a copyright bar and the marketplace credit.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page is rendered
- **THEN** it SHALL carry `id="contact"` and the "Tressly" brand link to `#home`
- **AND** it SHALL show the Quick Menu links and the Subscribe Newsletter column
- **AND** it SHALL show three aria-labelled social roundels (GitHub, X, LinkedIn) opening external links
- **AND** it SHALL show "© {year} Tressly. All rights reserved." (year resolved at build time)

### Requirement: Newsletter form

The system SHALL render a newsletter form as an island with validation and a
success swap.

#### Scenario: Invalid submission rejected

- **GIVEN** the newsletter form is rendered
- **WHEN** it is submitted with a malformed email address
- **THEN** the submit SHALL be prevented (no navigation)
- **AND** a `role="alert"` error ("Please enter a valid email address.") SHALL appear
- **AND** the form SHALL stay rendered

#### Scenario: Valid submit confirms

- **GIVEN** the newsletter form is rendered
- **WHEN** it is submitted with a valid email address
- **THEN** the form SHALL be replaced by the `role="status"` confirmation "Thanks for subscribing — see you in your inbox!" and the input SHALL be cleared

### Requirement: Page composition

The system SHALL export a single static document with the template title, the
reference section ids in order, and the reference landmark structure.

#### Scenario: Document

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** its title SHALL be "Tressly — Hair Salon Template"
- **AND** it SHALL carry `lang="en"`, one header, one main and one footer
- **AND** the section ids SHALL appear in document order: home, about, services, story, experience — with `#contact` on the footer

#### Scenario: Islands

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly three `client="load"` islands (Navbar, Hero, NewsletterForm)
- **AND** no other component SHALL ship client JavaScript

### Requirement: Photography

The system SHALL author all photography as seeded picsum.photos images with
authored alt text — no copied assets and no local asset pipeline.

#### Scenario: Seeded photos

- **GIVEN** the built page
- **WHEN** the image references are inspected
- **THEN** there SHALL be exactly five `picsum.photos/seed/tressly-*` image elements (three hero slides, the about photo, the experience background) plus three island image preloads
- **AND** the about image SHALL carry `loading="lazy"` and an authored alt, the hero slides SHALL ship `loading="eager"`, and the experience background SHALL be decorative (`alt=""`)
- **AND** no local `src="/..."` assets and no CSS `background-image` bands SHALL ship

### Requirement: Design tokens

The system SHALL declare the reference palette and fonts as Tailwind 4
`@theme static` tokens.

#### Scenario: Tokens

- **GIVEN** the built stylesheet
- **WHEN** it is inspected
- **THEN** it SHALL carry leaf `#8bc34a` (hover `#6aa52f`), mist `#f4f5f9` / `#edf0f5` and ink `#25262a`
- **AND** `--font-sans` SHALL be Poppins and `--font-display` SHALL be Playfair Display
- **AND** the class-based `dark` variant SHALL be compiled in
- **AND** the shared indigo `#6366f1` SHALL be absent (the green `--color-primary-*` scale wins)

### Requirement: Icons

The system SHALL render icons as inline SVG geometries extracted from the
reference's lucide-react modules — no icon package ships.

#### Scenario: Geometry

- **GIVEN** the app source
- **WHEN** the glyph set is inspected
- **THEN** `glyphs.ts` SHALL hold Menu, X, Moon, Sun, ChevronLeft, ChevronRight, Scissors, MapPin, Clock, Sparkles, Play and Send geometries
- **AND** no icon package SHALL appear in the app's package.json
- **AND** the three social marks SHALL be the reference's inline brand paths
- **AND** no rect geometry SHALL ship (no icon in this set has a rect body)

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
`apps/tressly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/tressly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar shows the site name "Tressly", a Home link to `#home`, the About/Services/Contact links, the dark-mode toggle (persisted under `tressly-dark`) and the `#mobile-menu` control
- [x] Dark mode toggle — toggles `.dark` on the document root, persists the choice, exported HTML ships the light default
- [x] Mobile menu — opens on menu press (`aria-expanded` true), closes on link activation
- [x] Hero slider — level-1 headline "Welcome to Tressly", copy, CTA, three seeded slides, prev/next wrap-around, dots with `aria-current`
- [x] About — heading "Welcome to Hair Salon" plus the Opening Hours rows (Monday – Friday / Saturday / Sunday)
- [x] Featured services — heading "Featured Services", three cards (Barber Razor, Location Pin, Barber Shave)
- [x] Experience band — heading "Experience Our Outstanding Services", Play pill (aria-label "Play salon video")
- [x] About Tressly — heading "About Tressly", copy, photo, three stat cards (15+ / 4,800+ / 25+)
- [x] Footer — `id="contact"`, brand/Quick Menu/Subscribe Newsletter columns, three inline-brand social roundels, "© [year] Tressly. All rights reserved."
- [x] Newsletter form — malformed email → `role="alert"` error; valid email → `role="status"` confirmation replacing the form
- [x] Page composition — navbar in banner, all bands in main, footer in contentinfo, title "Tressly — Hair Salon Template", section ids home → experience in order
- [x] Three islands — exactly three `client="load"` islands (Navbar, Hero, NewsletterForm); every other band static `.astro`
- [x] Photography — five seeded `picsum.photos` `<img>` elements (three eager hero slides with preloads, lazy about photo with authored alt, decorative experience background)
- [x] Tokens — leaf `#8bc34a` / mist `#f4f5f9`·`#edf0f5` / ink `#25262a`, Poppins + Playfair Display, shared indigo absent
- [x] Icons — 12 lucide geometries in `glyphs.ts` plus three inline brand paths, no icon package ships, no rect geometry
- [x] Islands at 100% coverage; `.astro` files excluded per docs/verification.md and verified by `astro check` + the build-output test
- [x] All four gates green: `astro check`, `eslint .`, `vitest run` (coverage), `npm run build`
- [x] Lockfile registers the new workspace (`apps/tressly` in package-lock.json)
