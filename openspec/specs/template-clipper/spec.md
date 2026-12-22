# Template: Clipper (Barber Shop Landing)

## Purpose

Clipper is a single-page barber-shop landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Alotan" website template design
(source: https://colorlib.com/wp/template/alotan/), built under a DIFFERENT
name (Clipper — the React reference already renamed it and kept the barber
shop branding) per the monorepo naming mandate (never reuse the ColorLib
source name), with the monorepo stack: Astro (static output, no server
adapter) + Tailwind CSS 4 + TypeScript (strict), with React islands only
where the design needs behaviour, 100% coverage on shared packages and
island code.

Source mapping: `apps/clipper` recreates
https://colorlib.com/wp/template/alotan/ (ColorLib "Alotan" — free barber
shop website template). The primary implementation reference is the finished
React port `free-react-templates/apps/clipper`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Alotan" — barber shop website template; the demo's
  brand is "Clipper" (the React reference renamed it), keeping the same
  section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/clipper`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (orange brand `#ff6d24` /
  `--color-brand-dark` `#e65a14` measured from the reference stylesheet,
  ink `#343a40`, mist `#6c757d`, paper `#f9f9f9`) and the type pair
  (Roboto for both `--font-sans` and `--font-display`, plus a
  `--font-script` Dancing Script token for the wordmark). The TEMPLATES.md
  screenshot (`alotan-free-template.jpg`) is the visual reference.
- **Photography:** the reference authors ALL photography as plain `<img>`
  elements — hero 1920×1080 (`seed/clipper-hero`), three service cards
  600×400 (`seed/clipper-svc-1` … `seed/clipper-svc-3`), the CTA band
  1920×800 (`seed/clipper-cta`) and the style-section portrait 800×1000
  (`seed/clipper-video`) — **6 `picsum.photos` seeded URLs total, 6 `<img>`
  elements, zero CSS `background-image` bands, no local assets, no
  `astro:assets` pipeline.** Every `<img>` carries authored `alt` text and
  no `loading` attribute (the reference authors none).
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): `absolute inset-x-0 top-0 z-50` bar over the hero —
     "Clipper" wordmark with the brand dot (`font-display uppercase
     tracking-widest text-white`) → `#home`, four desktop links
     (`hidden lg:flex`): Home → `#home`, Haircut → `#services`, About →
     `#about`, Contact → `#contact`, a TEXT dark-mode toggle button showing
     `☾` / `☀` with `aria-label="Toggle dark mode"` (LIGHT by default — the
     reference persists NOTHING, it only toggles the `.dark` class on
     `<html>`), and the `lg:hidden` hamburger (`aria-label` "Open menu" /
     "Close menu", `aria-expanded` reflecting state, Menu ↔ X glyph)
     opening a drawer nav (`aria-label="Mobile"`, `border-t
     border-white/10 bg-black/80 backdrop-blur`) whose links close it — no
     X button inside the drawer and no Escape handler in the reference.
  2. Hero (`#home`, static band): `<img>` 1920×1080 full-bleed under a
     `bg-black/50` overlay, centred script wordmark — level-1 "Clipper" in
     `font-script text-7xl md:text-9xl` and the "Barber Shop" caption in
     `font-script text-3xl md:text-4xl`. No buttons, no copy beyond that.
  3. Quick info strip (static, NO id — `aria-label="Quick info"`): the
     `bg-brand` band with THREE items — Phone "+1 234 5633 342" ("Call us
     24/7 we will get back to you ASAP"), MapPin "249 Division Rad" ("Fake
     st. New York, New York City, PO 2923 USA"), Clock "Daily: 8 am - 10
     pm" ("Mon-Fri, Sunday · Saturday: Closed"), each glyph in a
     `bg-white/20` roundel.
  4. Services (`#services`, static): white band — left column with the
     level-2 heading "Services", the lorem blurb and the two plain
     Previous/Next square buttons (`aria-label` "Previous services" /
     "Next services", `bg-brand`, NO behaviour wired in the reference);
     right column with THREE photo cards — Haircuting / Beard Shaving /
     Cream & Shampoo — each a seeded 600×400 `<img>` with a white
     roundel icon (Scissors / SprayCan / Droplets) pinned top-left, the
     level-3 title and a brand "Read More" link → `#contact`.
  5. Barber features (`#features`, static): `bg-paper` band — centred
     level-2 heading "Barber Features" + blurb, then a SIX-card grid
     (Shave & Haircut / Cream & Shampoo / Mustache Expert / Haircut Styler
     / Razor For Beards / Haircomb), each a white card with the glyph
     (Scissors / Droplets / Sparkles / Brush / SprayCan / Waves) in a
     `bg-brand/10 text-brand` disc, level-3 title and one blurb line.
  6. CTA band (static, NO id): `<img>` 1920×800 under `bg-black/40`, the
     level-2 heading "Appoint a Haircut Today and Get 25% discount" and the
     black "Make an Appointment" ButtonLink → `#contact` (the shared ui
     ButtonLink class set resolved with the repo's own `cn()`).
  7. Good Looking Style (`#about`, static): two-column split — left the
     seeded 800×1000 portrait with the plain white "Play video" roundel
     button (`aria-label="Play video"`, Play glyph filled `currentColor`,
     NO behaviour wired in the reference); right the level-2 heading "Good
     Looking Style", the "Start with us today" lead and two paragraphs.
  8. Footer (static, `id="contact"`): `bg-paper` — brand column (Scissors
     tile + "Clipper." → `#home`, tagline, MapPin / Phone / Mail contact
     rows (34 Street Name, City Name Here, United States · +1 242 4942 290
     · webmaster@free-templates.cc)), then THREE columns: **Links**
     (About → `#about`, Hairstyle → `#services`, Contact → `#contact`),
     **Latest Blog** (three posts dated "March 20, 2018" — "7 Best
     Haircuts for Summer" / "4 Grooming Habits Every Man Should Own" / "Why
     You Should Visit the Barbershop Today", each → `#about`) and
     **Connect** (THREE social roundels GitHub / X / LinkedIn → `#contact`),
     the copyright bar "Copyright © 2026 All rights reserved | Clipper"
     (year resolved at build time, exactly as the reference resolves it at
     render time) and the Component Dock credit.
- **Design tokens:** `@theme static` — brand orange `#ff6d24` /
  `--color-brand-dark` `#e65a14`, ink `#343a40`, mist `#6c757d`, paper
  `#f9f9f9`, plus the `--color-primary-50…900` orange scale so the shared
  ui Button/ButtonLink `primary` variant resolves to the brand;
  **Roboto fills both `--font-sans` and `--font-display`** and
  **`--font-script` is Dancing Script** in one Google Fonts link (Roboto
  400;500;700;900 + Dancing Script 700), and
  `html { scroll-behavior: smooth }` in the base layer.
- **Icons:** 15 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: Menu / X (navbar island),
  Phone / MapPin / Clock (quick-info strip), ArrowLeft / ArrowRight /
  Scissors / SprayCan / Droplets (services), Scissors / Droplets /
  Sparkles / Brush / SprayCan / Waves (features), Play (style section) and
  Scissors / Mail / MapPin / Phone (footer). Nodes that carry a circle or
  a rect (MapPin's dot, Clock's face, Scissors' handles, SprayCan's body,
  Sparkles' star, Mail's envelope) ship through the `circles` / `rects`
  branches of `Icon.astro`; the island renders Menu / X through
  `Glyph.tsx` (paths-only in this design — the circles/rects branches are
  exercised by the Glyph suite with literal geometries). No icon package
  ships; the three social marks are the reference's inline brand paths.
- **Interactivity split:** exactly ONE React island — `Navbar` (dark flip +
  drawer). Every other band has no behaviour in the reference (the
  services Previous/Next buttons and the video Play roundel are plain
  buttons with no handler, all links are anchors), so all of it ships as
  static `.astro`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Clipper",
section links, a dark-mode toggle button, and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Clipper page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Clipper" with a "Home" link pointing to `#home`
- **AND** the navbar SHALL show links to Haircut (`#services`), About (`#about`) and Contact (`#contact`)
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

The system SHALL render a full-width photo hero with the barbershop
wordmark.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a full-bleed background photo under a dark overlay
- **AND** it SHALL show the level-1 wordmark "Clipper" and the "Barber Shop" caption

### Requirement: Quick info strip

The system SHALL render a quick-info strip with phone, location, and
opening hours items.

#### Scenario: Info items

- **GIVEN** the page is rendered
- **WHEN** the quick-info strip is displayed
- **THEN** it SHALL show a phone number item, a location item, and an hours item
- **AND** each item SHALL carry its glyph in a roundel

### Requirement: Services

The system SHALL render a "Services" section with Previous/Next controls
and at least three service cards, each with a title.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Services"
- **AND** it SHALL render Previous and Next buttons
- **AND** it SHALL render at least three service cards (Haircuting, Beard Shaving, Cream & Shampoo)
- **AND** each card SHALL link "Read More" to `#contact`

### Requirement: Barber features

The system SHALL render a "Barber Features" section with six feature cards.

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show the heading "Barber Features"
- **AND** it SHALL render six feature cards (Shave & Haircut, Cream & Shampoo, Mustache Expert, Haircut Styler, Razor For Beards, Haircomb)

### Requirement: CTA band

The system SHALL render a call-to-action band with a discount message and
an appointment button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL show the discount message "Get 25% discount"
- **AND** it SHALL show a "Make an Appointment" button linking to `#contact`

### Requirement: Good Looking Style

The system SHALL render a split section with a video block and a "Good
Looking Style" heading.

#### Scenario: Split content

- **GIVEN** the page is rendered
- **WHEN** the style section is displayed
- **THEN** it SHALL show the heading "Good Looking Style" and the "Start with us today" lead
- **AND** it SHALL show a play button over a video image

### Requirement: Footer

The system SHALL render a footer with the site name, a tagline, contact
rows, quick links, blog posts, and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Clipper" and the Links column (About, Hairstyle, Contact)
- **AND** it SHALL show three Latest Blog posts and social links (GitHub, X, LinkedIn)
- **AND** it SHALL show the copyright line naming Clipper

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Clipper app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Clipper — Barber Shop Template"

### Requirement: Interactivity is limited to the navbar island

The system SHALL ship exactly one React island (the Navbar, `client:load`)
and SHALL render every other band as static `.astro` markup, because the
reference wires no behaviour anywhere else (the services Previous/Next
buttons and the video Play roundel are plain buttons with no handler).

#### Scenario: Single island

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly one `client="load"` island (Navbar)
- **AND** no other component SHALL ship client JavaScript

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
`apps/clipper/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/clipper/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [ ] Navigation bar — the navbar shows the site name "Clipper", a Home link to `#home`, Haircut/About/Contact links, and a dark-mode toggle
- [ ] Dark mode toggle — toggles `.dark` on the document root and persists nothing
- [ ] Mobile drawer — opens on hamburger press, labelled "Mobile", closes on link activation
- [ ] Hero — full-bleed photo, level-1 "Clipper" wordmark, "Barber Shop" caption
- [ ] Quick info strip — phone item, location item, hours item with roundel glyphs
- [ ] Services — heading "Services", Previous/Next buttons, three cards (Haircuting, Beard Shaving, Cream & Shampoo), Read More → `#contact`
- [ ] Barber features — heading "Barber Features", six feature cards
- [ ] CTA band — "Get 25% discount" message, "Make an Appointment" button → `#contact`
- [ ] Good Looking Style — heading, "Start with us today" lead, play button over the video image
- [ ] Footer — site name, Links column, three Latest Blog posts, three social links, copyright line
- [ ] Page composition — navbar in banner, sections in main, footer in contentinfo, title "Clipper — Barber Shop Template"
- [ ] Single island — exactly one `client="load"` island (Navbar); every other band static `.astro`
- [ ] Photography — six seeded `picsum.photos` `<img>` elements, authored alt text, no CSS background-image bands
- [ ] Tokens — orange brand `#ff6d24`, ink `#343a40`, mist `#6c757d`, paper `#f9f9f9`, Roboto sans/display, Dancing Script `--font-script`
- [ ] Icons — 15 lucide geometries in `glyphs.ts`, no icon package ships
- [ ] Islands at 100% coverage; `.astro` files excluded per docs/verification.md and verified by `astro check` + the build-output test
- [ ] All four gates green: `astro check`, `eslint .`, `vitest run` (coverage), `npm run build`
- [ ] Lockfile registers the new workspace (`apps/clipper` in package-lock.json)
