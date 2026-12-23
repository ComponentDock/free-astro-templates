# Template: Snip (Barber Shop Landing)

## Purpose

Snip is a single-page barber-shop landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Hairsalone" design (see TEMPLATES.md), built under a DIFFERENT name (Snip —
the React reference already renamed it) per the monorepo naming mandate
(never reuse the ColorLib source name), with the monorepo stack: Astro
(static output, no server adapter) + Tailwind CSS 4 + TypeScript (strict),
with React islands only where the design needs behaviour, 100% coverage on
shared packages and island code.

Source mapping: `apps/snip` recreates https://colorlib.com/wp/template/hairsalone/
(ColorLib "Hairsalone" — free barber shop website template). The primary
implementation reference is the finished React port
`free-react-templates/apps/snip`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Hairsalone" — barber shop website template; the
  demo's brand is "Snip" (the React reference renamed it), keeping the same
  section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/snip`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (hot pink `#ff4495` accents,
  navy headings/footer `#140c40` / `#0a0630`, light section bgs `#f9f9ff`
  - lavender `#f0e9ff`, muted text `#999999`, measured from the reference
    stylesheet) and the type choice (**"Rufina" serif display + "Karla" sans
    body** via one Google Fonts link). The TEMPLATES.md screenshot
    (`hairsalone-free-template.jpg`) is the visual reference.
- **Photography:** the reference authors ALL photography as plain `<img>`
  elements — hero slider two 1920×1080 slides (`seed/snip-hero-1..2`, the
  active slide only ships at a time), the about photo 800×900
  (`seed/snip-about`), two team portraits 400×400
  (`seed/snip-team-1..2`, `loading="lazy"`) — **four `picsum.photos`
  seeded URLs total, four `<img>` elements, zero CSS `background-image`
  bands, no local assets, no `astro:assets` pipeline.**
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): `sticky top-0 z-50` bar on white/90 with backdrop
     blur — the "Snip." wordmark (`font-display uppercase tracking-[0.2em]`,
     pink dot) → `#home`, the desktop nav (`hidden lg:flex`,
     `aria-label="Primary"`) with six links: Home → `#home`, About →
     `#about`, Services → `#services`, Pricing → `#pricing`, Team →
     `#team`, Contact → `#contact`; the shared ui ButtonLink "Book now"
     pill (`size="sm"`, pink, hidden below lg); the TEXT dark-mode toggle
     (`☾`/`☀`, `aria-label "Toggle dark mode"` — the reference persists
     NOTHING: no localStorage, no head script, so the exported HTML ships
     the light default and toggling flips `.dark` on `<html>` for the
     session only); and the `lg:hidden` menu button (`aria-label` open /
     close, `aria-expanded` reflecting state, Menu ↔ X glyph) whose
     `aria-label="Mobile"` nav renders ONLY while open (React conditional —
     it is client-only, never in the exported HTML). No Escape handler in
     the reference.
  2. Hero (`#home`, ISLAND): the two-slide photo slider — the active
     slide's seeded 1920×1080 photo under a `bg-navy/70` scrim, the pink
     kicker ("Good Look Guaranteed" / "Book An Appointment"), the h1
     headline ("Experienced and traditional stylish barber shop" /
     "Connect with your dream style"), the fixed blurb, and the two shared
     ui ButtonLink pills ("Book An Appointment" → `#contact` pink filled,
     "About Us" → `#about` white outline); prev/next roundel buttons
     (`aria-label` "Previous slide" / "Next slide") at `bottom-8` wrap
     around the ends. The reference wires real `useState` to the slider, so
     this band ships as an island.
  3. About (`#about`): `bg-paper` split — seeded 800×900 photo
     (`snip-about`, authored alt, rounded-2xl) + h2 "About Us" + two
     paragraphs.
  4. Services (`#services`): `bg-lavender` — centered h2 "Our Services" +
     blurb, then a THREE-card grid (Stylish hair cut · Cut & hair style ·
     Color & hair wash), each card a `bg-brand/10` roundel with a lucide
     glyph (Scissors / SprayCan / Palette), the h3 name and the blurb.
     Card hover is CSS only.
  5. Pricing (`#pricing`): `bg-paper` — centered h2 "Pricing List" + pink
     uppercase eyebrow, then the divided white list of four priced rows
     (Stylish hair cut $40 · Hair color $55 · Wedding style $70 · Hair
     straight $45).
  6. Team (`#team`): centered h2 "Expert Team" + pink uppercase eyebrow,
     then TWO member cards (Marvin Gardens / Tara Zona — "Cutting Master")
     each with a lazy seeded 400×400 portrait, h3 name, pink role line and
     three aria-labelled social roundels (GitHub / X / LinkedIn) → `#team`
     carrying the reference's inline brand paths.
  7. Footer (`#contact`): `bg-navy` (`dark:bg-navy-dark`) three-column
     grid — brand block (Scissors roundel + "Snip." wordmark → `#home`,
     blurb, three social roundels → `#contact`), "Useful Links" (Design &
     creatives · Telecommunication · Restaurant · Programing ·
     Architecture), "Contact us" (MapPin / Mail / Phone rows with the
     reference's address, email, phone); then the © bar (year resolved at
     build time, exactly as the reference resolves it at render time) and
     the Component Dock credit, authored with its space.
- **Recreation decisions:** repo-standard seeded picsum photography, Google
  Fonts via `<link>`, inline SVG glyph geometries extracted from the
  reference's lucide-react modules (no icon package ships), the reference's
  inline brand paths for the three social marks.

Snip lives in `apps/snip` and uses shared components from `packages/ui`
(ButtonLink, cn) inside the islands.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name "Snip",
six section links, a dark-mode toggle button, a "Book now" call-to-action
and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Snip page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Snip." with a "Home" link pointing to `#home`
- **AND** the desktop nav (`aria-label="Primary"`) SHALL link About (`#about`), Services (`#services`), Pricing (`#pricing`), Team (`#team`) and Contact (`#contact`)
- **AND** it SHALL show a dark-mode toggle button and a menu button whose `aria-label` reads "Open menu" while closed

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

### Requirement: Hero slider

The system SHALL render a full-width hero slider with two photo slides, a
level-1 headline per slide, supporting copy, two call-to-action buttons and
prev/next controls.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a level-1 headline for the active slide ("Experienced and traditional stylish barber shop" by default)
- **AND** it SHALL show the kicker ("Good Look Guaranteed"), the blurb and both call-to-action buttons ("Book An Appointment" → `#contact`, "About Us" → `#about`)
- **AND** the active slide's seeded photo SHALL render under the `bg-navy/70` scrim

#### Scenario: Slide navigation

- **GIVEN** the hero slider is rendered
- **WHEN** the next / previous buttons are pressed
- **THEN** the headline, kicker and photo SHALL advance / go back (wrapping around the two slides)

### Requirement: About section

The system SHALL render an about section with a heading and supporting copy.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "About Us" and a seeded photo with an authored alt
- **AND** it SHALL show two paragraphs of copy

### Requirement: Services

The system SHALL render a services section with at least three icon cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL render three service cards (Stylish hair cut, Cut & hair style, Color & hair wash), each with an inline glyph

### Requirement: Pricing

The system SHALL render a pricing list with at least three priced rows.

#### Scenario: Pricing rows

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Pricing List"
- **AND** it SHALL render priced rows (Stylish hair cut $40, Hair color $55, Wedding style $70, Hair straight $45)

### Requirement: Expert team

The system SHALL render an expert team section with member cards.

#### Scenario: Team cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Expert Team"
- **AND** it SHALL render two member cards (Marvin Gardens, Tara Zona) each with a lazy seeded portrait and three aria-labelled social links

### Requirement: Footer

The system SHALL render a footer with the site name, useful links, contact
details, a copyright bar and social links.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page is rendered
- **THEN** it SHALL carry `id="contact"` and the "Snip." brand link to `#home`
- **AND** it SHALL show the Useful Links list and the Contact us rows (address, email, phone)
- **AND** it SHALL show three aria-labelled social roundels (GitHub, X, LinkedIn) → `#contact`
- **AND** it SHALL show "Copyright © {year} All rights reserved | Snip" (year resolved at build time)

### Requirement: Page composition

The system SHALL export a single static document with the template title, the
reference section ids in order, and the reference landmark structure.

#### Scenario: Document

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** its title SHALL be "Snip — Barber Shop Template"
- **AND** it SHALL carry `lang="en"`, one header, one main and one footer
- **AND** the section ids SHALL appear in document order: home, about, services, pricing, team — with `#contact` on the footer

#### Scenario: Islands

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly two `client="load"` islands (Navbar, Hero)
- **AND** no other component SHALL ship client JavaScript

### Requirement: Photography

The system SHALL author all photography as seeded picsum.photos images with
authored alt text — no copied assets and no local asset pipeline.

#### Scenario: Seeded photos

- **GIVEN** the built page
- **WHEN** the image references are inspected
- **THEN** there SHALL be exactly four `picsum.photos/seed/snip-*` image elements (the active hero slide, the about photo, the two team portraits)
- **AND** the team portraits SHALL carry `loading="lazy"` and authored alts
- **AND** no local `src="/..."` assets and no CSS `background-image` bands SHALL ship

### Requirement: Design tokens

The system SHALL declare the reference palette and fonts as Tailwind 4
`@theme static` tokens.

#### Scenario: Tokens

- **GIVEN** the built stylesheet
- **WHEN** it is inspected
- **THEN** it SHALL carry brand pink `#ff4495` (hover `#d92d7d`, light `#ff7cb3`), navy `#140c40` / `#0a0630`, paper `#f9f9ff`, lavender `#f0e9ff` and mist `#999999`
- **AND** `--font-sans` SHALL be Karla and `--font-display` SHALL be Rufina
- **AND** the class-based `dark` variant SHALL be compiled in
- **AND** the shared indigo `#6366f1` SHALL be absent (the pink `--color-primary-*` scale wins)

### Requirement: Icons

The system SHALL render icons as inline SVG geometries extracted from the
reference's lucide-react modules — no icon package ships.

#### Scenario: Geometry

- **GIVEN** the app source
- **WHEN** the glyph set is inspected
- **THEN** `glyphs.ts` SHALL hold Menu, X, ChevronLeft, ChevronRight, Scissors, SprayCan, Palette, MapPin, Mail and Phone geometries
- **AND** no icon package SHALL appear in the app's package.json
- **AND** the three social marks SHALL be the reference's inline brand paths
- **AND** both circle geometry (Scissors handles, MapPin dot, Palette dots) and rect geometry (SprayCan can, Mail envelope) SHALL ship through the static `Icon.astro` branches in real markup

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
`apps/snip/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/snip/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [ ] Navigation bar — the navbar shows the site name "Snip.", the six section links, the dark-mode toggle (unpersisted), the "Book now" pill and the `aria-label="Mobile"` menu control
- [ ] Dark mode toggle — toggles `.dark` on the document root with no persistence; exported HTML ships the light default with no head script
- [ ] Mobile menu — opens on menu press (`aria-expanded` true), closes on link activation
- [ ] Hero slider — level-1 headline "Experienced and traditional stylish barber shop", kicker, blurb, both CTAs, seeded photo, prev/next wrap-around
- [ ] About — heading "About Us", seeded photo with authored alt, two paragraphs
- [ ] Services — heading "Our Services", three cards (Stylish hair cut, Cut & hair style, Color & hair wash) with inline glyphs
- [ ] Pricing — heading "Pricing List", four priced rows ($40 / $55 / $70 / $45)
- [ ] Expert team — heading "Expert Team", two member cards with lazy portraits and three social roundels each
- [ ] Footer — `id="contact"`, brand/Useful Links/Contact us columns, three inline-brand social roundels, "Copyright © [year] All rights reserved | Snip"
- [ ] Page composition — navbar in banner, all bands in main, footer in contentinfo, title "Snip — Barber Shop Template", section ids home → team in order
- [ ] Two islands — exactly two `client="load"` islands (Navbar, Hero); every other band static `.astro`
- [ ] Photography — four seeded `picsum.photos` `<img>` elements (hero slide, about photo, two lazy team portraits)
- [ ] Tokens — brand `#ff4495` / navy `#140c40`·`#0a0630` / paper `#f9f9ff` / lavender `#f0e9ff` / mist `#999999`, Karla + Rufina, shared indigo absent
- [ ] Icons — 10 lucide geometries in `glyphs.ts` plus three inline brand paths, no icon package ships, circle and rect branches live in real markup
- [ ] Islands at 100% coverage; `.astro` files excluded per docs/verification.md and verified by `astro check` + the build-output test
- [ ] All four gates green: `astro check`, `eslint .`, `vitest run` (coverage), `npm run build`
- [ ] Lockfile registers the new workspace (`apps/snip` in package-lock.json)
