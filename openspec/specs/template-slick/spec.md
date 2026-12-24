# Template: Slick (Barber Shop Landing)

## Purpose

Slick is a single-page barber-shop landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Narosundar" design (see TEMPLATES.md), built under a DIFFERENT name (Slick —
the React reference already renamed it) per the monorepo naming mandate
(never reuse the ColorLib source name), with the monorepo stack: Astro
(static output, no server adapter) + Tailwind CSS 4 + TypeScript (strict),
with React islands only where the design needs behaviour, 100% coverage on
shared packages and island code.

Source mapping: `apps/slick` recreates https://colorlib.com/wp/template/narosundar/
(ColorLib "Narosundar" — free barber shop website template). The primary
implementation reference is the finished React port
`free-react-templates/apps/slick`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Narosundar" — barber shop website template; the
  demo's brand is "Slick" (the React reference renamed it), keeping the same
  section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/slick`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (brand red `#fb0000` accents,
  CTA blue `#2845BA`, coal dark bands `#150303` / `#0c0202`, light section
  bgs `#f9f9ff` + lavender `#f0e9ff`, muted text `#999999`, measured from
  the reference stylesheet) and the type choice (**"Chivo" display + "Open
  Sans" body** via one Google Fonts link). The TEMPLATES.md screenshot
  (`narosundar-colorlib-template.jpg`) is the visual reference.
- **Photography:** the reference authors ALL photography as plain `<img>`
  elements — hero photo 800×900 (`seed/slick-hero`), about photo 700×700
  (`seed/slick-about`), two category photos 800×400
  (`seed/slick-cat-hair`, `seed/slick-cat-beard`, `loading="lazy"`), six
  Instagram tiles 400×400 (`seed/slick-insta-1..6`, `loading="lazy"`) —
  **ten `picsum.photos` seeded URLs total, ten `<img>` elements, zero CSS
  `background-image` bands, no local assets, no `astro:assets` pipeline.**
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): `sticky top-0 z-50` bar on white/90 with backdrop
     blur — the "Slick." wordmark (`font-display uppercase tracking-[0.2em]`,
     red dot) → `#home`, the desktop nav (`hidden lg:flex`,
     `aria-label="Primary"`) with five links: Home → `#home`, About →
     `#about`, Services → `#services`, Prices → `#prices`, Contact →
     `#contact`; the shared ui ButtonLink "Free Quote" pill (`size="sm"`,
     blue `bg-cta`, hidden below lg) → `#contact`; the TEXT dark-mode
     toggle (`☾`/`☀`, `aria-label "Toggle dark mode"` — the reference
     persists NOTHING: no localStorage, no head script, so the exported
     HTML ships the light default and toggling flips `.dark` on `<html>`
     for the session only); and the `lg:hidden` menu button (`aria-label`
     open / close, `aria-expanded` reflecting state, Menu ↔ X glyph) whose
     `aria-label="Mobile"` nav renders ONLY while open (React conditional —
     it is client-only, never in the exported HTML). No Escape handler in
     the reference.
  2. Hero (`#home`): `bg-coal` two-column grid — the red brand-light
     eyebrow "Welcome to Slick", the h1 "WE'RE THE LAST OF BREED.", the
     blurb, and the two shared ui ButtonLink pills ("Book Now" → `#prices`
     blue `bg-cta` filled, "Free Quote" → `#about` white outline); class
     strings computed with the repo's own `cn()`; the seeded 800×900 photo
     (`rounded-2xl shadow-2xl`). Inert — no behaviour.
  3. About (`#about`): white split — seeded 700×700 photo
     (`slick-about`, authored alt) + eyebrow "About Our Story" + h2
     "ABOUT Our STORY" + two paragraphs + the shared ui ButtonLink "View
     Prices" → `#prices` (red `bg-brand` filled, `cn()`-computed).
  4. Prices (`#prices`): `bg-coal` — centered eyebrow "Visit Our Tailor" +
     h2 "OUR TOP PRICES" + blurb, then the divided list of three priced
     rows (Special Beard Treatment $15.00 · Color your Beard $18.00 · Wax
     your Beard $12.00) in a `border-white/10 bg-white/5` rounded card.
  5. Categories (no id): `bg-paper` — eyebrow "Everything Under One Roof" +
     h2 "All We Do for You", then TWO panels (For Hair / For Beard), each
     a lazy seeded 800×400 photo over an h3 label and four service rows
     with the "From $10.00" red price.
  6. Services (`#services`): `bg-lavender` — eyebrow "What We Do Best" +
     h2 "Our Services", then a THREE-card grid (Stylish hair cut /
     Scissors · Cut & hair style / Sparkles · Color & hair wash /
     Palette), each card a `bg-brand/10` roundel with an inline glyph, the
     h3 name and the blurb. Card hover is CSS only.
  7. Instagram (`aria-label="Instagram"`, no id): white band — eyebrow
     "Follow the Craft" + h2 "Instagram", then SIX lazy seeded 400×400
     tiles with CSS `hover:scale-105`.
  8. Testimonials (no id): `bg-paper` — eyebrow "Word of Mouth" + h2
     "Customers Say About Us", then TWO static quote figures (blockquote
     - `&ldquo;…&rdquo;` + initials roundel + author name: Wilma Mumduya,
       Jimmy Changa). The reference wires NO behaviour to this band, so it
       ships static `.astro`.
  9. Footer (`#contact`): `bg-coal` (`dark:bg-coal-dark`) three-column
     grid — brand block (Scissors roundel + "Slick." wordmark → `#home`,
     blurb, three aria-labelled social roundels → `#contact` carrying the
     reference's inline brand paths), "Contact Info" (MapPin / Phone /
     Mail rows with the reference's address, phone, email), "Opening
     Hours" (Monday — Friday 9am — 6pm · Saturday 9am — 4pm · Sunday
     Closed); then the © bar (year resolved at build time, exactly as the
     reference resolves it at render time) and the Component Dock credit,
     authored with its space.
- **Recreation decisions:** repo-standard seeded picsum photography, Google
  Fonts via `<link>`, inline SVG glyph geometries extracted from the
  reference's lucide-react modules (no icon package ships), the reference's
  inline brand paths for the three social marks.

Slick lives in `apps/slick` and uses shared components from `packages/ui`
(ButtonLink, cn) inside the island; the three static button class strings
are the repo's own `cn()` merge results computed before the markup was
written.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name "Slick",
five section links, a dark-mode toggle button, a "Free Quote" call-to-action
and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Slick page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Slick." with a "Home" link pointing to `#home`
- **AND** the desktop nav (`aria-label="Primary"`) SHALL link About (`#about`), Services (`#services`), Prices (`#prices`) and Contact (`#contact`)
- **AND** it SHALL show the "Free Quote" pill → `#contact`, a dark-mode toggle button and a menu button whose `aria-label` reads "Open menu" while closed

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

The system SHALL render a hero band with a level-1 headline, supporting
copy, two call-to-action buttons and a seeded photo.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the eyebrow "Welcome to Slick" and the level-1 headline "WE'RE THE LAST OF BREED."
- **AND** it SHALL show the blurb and both call-to-action buttons ("Book Now" → `#prices`, "Free Quote" → `#about`)
- **AND** the seeded 800×900 photo SHALL render with an authored alt

### Requirement: About section

The system SHALL render an about section with a heading and supporting copy.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the eyebrow "About Our Story" and the heading "ABOUT Our STORY"
- **AND** it SHALL show a seeded photo with an authored alt and two paragraphs
- **AND** it SHALL show the "View Prices" button → `#prices`

### Requirement: Top prices

The system SHALL render a "OUR TOP PRICES" section with priced rows.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the prices section is displayed
- **THEN** it SHALL show the heading "OUR TOP PRICES"
- **AND** it SHALL render three priced rows (Special Beard Treatment $15.00, Color your Beard $18.00, Wax your Beard $12.00)

### Requirement: Categories

The system SHALL render an "All We Do for You" section with For Hair / For
Beard panels.

#### Scenario: Category content

- **GIVEN** the page is rendered
- **WHEN** the categories section is displayed
- **THEN** it SHALL show the heading "All We Do for You"
- **AND** it SHALL show For Hair and For Beard panels, each with a lazy seeded photo and four service rows priced "From $10.00"

### Requirement: Services grid

The system SHALL render a services section with at least three service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL render three service cards (Stylish hair cut, Cut & hair style, Color & hair wash), each with an inline glyph

### Requirement: Instagram strip

The system SHALL render an Instagram band with six photo tiles.

#### Scenario: Instagram tiles

- **GIVEN** the page is rendered
- **WHEN** the Instagram band is displayed
- **THEN** it SHALL carry `aria-label="Instagram"` and the heading "Instagram"
- **AND** it SHALL render six lazy seeded 400×400 tiles with authored alts

### Requirement: Testimonials

The system SHALL render a testimonials section with a heading, quotes, and
authors.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Customers Say About Us"
- **AND** it SHALL show two blockquote figures with the authors Wilma Mumduya and Jimmy Changa

### Requirement: Footer

The system SHALL render a footer with the site name, contact info, opening
hours, and social links.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page is rendered
- **THEN** it SHALL carry `id="contact"` and the "Slick." brand link to `#home`
- **AND** it SHALL show the Contact Info rows (address, phone, email) and the Opening Hours list
- **AND** it SHALL show three aria-labelled social roundels (GitHub, X, LinkedIn) → `#contact`
- **AND** it SHALL show "Copyright © {year} All rights reserved | Slick" (year resolved at build time)

### Requirement: Page composition

The system SHALL export a single static document with the template title, the
reference section ids in order, and the reference landmark structure.

#### Scenario: Document

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** its title SHALL be "Slick — Barber Shop Template"
- **AND** it SHALL carry `lang="en"`, one header, one main and one footer
- **AND** the section ids SHALL appear in document order: home, about, prices, services — with `#contact` on the footer (Categories, Instagram and Testimonials carry no id, as in the reference)

#### Scenario: Islands

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly one `client="load"` island (Navbar)
- **AND** no other component SHALL ship client JavaScript (the reference wires behaviour only to the navbar)

### Requirement: Photography

The system SHALL author all photography as seeded picsum.photos images with
authored alt text — no copied assets and no local asset pipeline.

#### Scenario: Seeded photos

- **GIVEN** the built page
- **WHEN** the image references are inspected
- **THEN** there SHALL be exactly ten `picsum.photos/seed/slick-*` image elements (hero, about, two category photos, six Instagram tiles)
- **AND** the category photos and Instagram tiles SHALL carry `loading="lazy"`
- **AND** no local `src="/..."` assets and no CSS `background-image` bands SHALL ship

### Requirement: Design tokens

The system SHALL declare the reference palette and fonts as Tailwind 4
`@theme static` tokens.

#### Scenario: Tokens

- **GIVEN** the built stylesheet
- **WHEN** it is inspected
- **THEN** it SHALL carry brand red `#fb0000` (hover `#d40000`), CTA blue `#2845ba` (hover `#1f3694`), coal `#150303` / `#0c0202`, paper `#f9f9ff`, lavender `#f0e9ff` and mist `#999999`
- **AND** `--font-sans` SHALL be Open Sans and `--font-display` SHALL be Chivo
- **AND** the class-based `dark` variant SHALL be compiled in
- **AND** the shared indigo `#6366f1` SHALL be absent (the red `--color-primary-*` scale wins)

### Requirement: Icons

The system SHALL render icons as inline SVG geometries extracted from the
reference's lucide-react modules — no icon package ships.

#### Scenario: Geometry

- **GIVEN** the app source
- **WHEN** the glyph set is inspected
- **THEN** `glyphs.ts` SHALL hold Menu, X, Scissors, Sparkles, Palette, MapPin, Mail and Phone geometries
- **AND** no icon package SHALL appear in the app's package.json
- **AND** the three social marks SHALL be the reference's inline brand paths
- **AND** both circle geometry (Scissors handles, Sparkles star, Palette dots, MapPin dot) and rect geometry (Mail envelope) SHALL ship through the static `Icon.astro` branches in real markup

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
`apps/slick/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/slick/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [ ] Navigation bar — the navbar shows the site name "Slick.", the five section links, the "Free Quote" pill, the dark-mode toggle (unpersisted) and the `aria-label="Mobile"` menu control
- [ ] Dark mode toggle — toggles `.dark` on the document root with no persistence; exported HTML ships the light default with no head script
- [ ] Mobile menu — opens on menu press (`aria-expanded` true), closes on link activation
- [ ] Hero — eyebrow "Welcome to Slick", level-1 headline "WE'RE THE LAST OF BREED.", blurb, both CTAs, seeded 800×900 photo
- [ ] About — eyebrow "About Our Story", heading "ABOUT Our STORY", seeded photo, two paragraphs, "View Prices" → `#prices`
- [ ] Top prices — heading "OUR TOP PRICES", three priced rows ($15.00 / $18.00 / $12.00)
- [ ] Categories — heading "All We Do for You", For Hair / For Beard panels with lazy photos and "From $10.00" rows
- [ ] Services — heading "Our Services", three cards (Stylish hair cut, Cut & hair style, Color & hair wash) with inline glyphs
- [ ] Instagram — `aria-label="Instagram"`, heading "Instagram", six lazy seeded tiles with authored alts
- [ ] Testimonials — heading "Customers Say About Us", two blockquote figures (Wilma Mumduya, Jimmy Changa)
- [ ] Footer — `id="contact"`, brand/Contact Info/Opening Hours columns, three inline-brand social roundels, "Copyright © [year] All rights reserved | Slick"
- [ ] Page composition — title "Slick — Barber Shop Template", section ids home → about → prices → services in order, `#contact` on the footer
- [ ] One island — exactly one `client="load"` island (Navbar); every other band static `.astro`
- [ ] Photography — ten seeded `picsum.photos` `<img>` elements (hero, about, two category photos, six lazy Instagram tiles)
- [ ] Tokens — brand `#fb0000` / cta `#2845ba` / coal `#150303`·`#0c0202` / paper `#f9f9ff` / lavender `#f0e9ff` / mist `#999999`, Open Sans + Chivo, shared indigo absent
- [ ] Icons — 8 lucide geometries in `glyphs.ts` plus three inline brand paths, no icon package ships, circle and rect branches live in real markup
- [ ] Islands at 100% coverage; `.astro` files excluded per docs/verification.md and verified by `astro check` + the build-output test
- [ ] All four gates green: `astro check`, `eslint .`, `vitest run` (coverage), `npm run build`
- [ ] Lockfile registers the new workspace (`apps/slick` in package-lock.json)
