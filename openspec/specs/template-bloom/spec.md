# Template: Bloom (Beauty Salon Landing)

## Purpose

Bloom is a single-page beauty-salon landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Pretty" design (see TEMPLATES.md), built under a DIFFERENT name (Bloom —
the React reference already renamed it) per the monorepo naming mandate
(never reuse the ColorLib source name), with the monorepo stack: Astro
(static output, no server adapter) + Tailwind CSS 4 + TypeScript (strict),
with React islands only where the design needs behaviour, 100% coverage on
shared packages and island code.

Source mapping: `apps/bloom` recreates https://colorlib.com/wp/template/pretty/
(ColorLib "Pretty" — free beauty salon website template). The primary
implementation reference is the finished React port
`free-react-templates/apps/bloom`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Pretty" — beauty salon website template; the
  demo's brand is "Bloom" (the React reference renamed it), keeping the
  same section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/bloom`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (brand hot pink `#fa5bdd` with
  `#e03cc4` hover, sky blue `#78d5ef` / `#4db8d8`, light band `#f8f9fa`,
  ink text `#212529` / `#16191c`, muted `#6c757d`, measured from the
  reference stylesheet) and the type choice (**"Montserrat" display +
  "Work Sans" body** via one Google Fonts link). The TEMPLATES.md
  screenshot (`pretty-free-template.jpg`) is the visual reference.
- **Photography:** the reference authors ALL photography as plain `<img>`
  elements — hero photo 800×900 (`seed/bloom-hero`), about photo 700×700
  (`seed/bloom-about`), four team portraits 400×400
  (`seed/bloom-team-1..4`, `loading="lazy"`), three work tiles 600×500
  (`seed/bloom-work-1..3`, `loading="lazy"`), three blog cards 600×400
  (`seed/bloom-blog-1..3`, `loading="lazy"`) — **twelve `picsum.photos`
  seeded URLs total, twelve `<img>` elements, zero CSS `background-image`
  bands, no local assets, no `astro:assets` pipeline.**
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): `sticky top-0 z-50` bar on white/90 with backdrop
     blur — the "Bloom." wordmark (`font-display uppercase
tracking-[0.2em]`, hot-pink dot) → `#home`, the desktop nav
     (`hidden lg:flex`, `aria-label="Primary"`) with five links: Home →
     `#home`, About → `#about`, Experts → `#experts`, Work → `#work`,
     Contact → `#contact`; the shared ui ButtonLink "Book Now" pill
     (`size="sm"`, brand pink, hidden below lg) → `#appointment`; the TEXT
     dark-mode toggle (`☾`/`☀`, `aria-label="Toggle dark mode"` — the
     reference persists NOTHING: no localStorage, no head script, so the
     exported HTML ships the light default and toggling flips `.dark` on
     `<html>` for the session only); and the `lg:hidden` menu button
     (`aria-label` open / close, `aria-expanded` reflecting state, Menu ↔
     X glyph) whose `aria-label="Mobile"` nav renders ONLY while open
     (React conditional — it is client-only, never in the exported HTML).
     No Escape handler in the reference.
  2. Hero (`#home`, static band): `bg-gradient-to-br from-brand/10 via-white
to-sky/10` section — the `font-display uppercase tracking-[0.25em]`
     kicker "Skin & Beauty Care", the h1 "Beauty Salon", the blurb, and the
     two shared ui ButtonLink pills ("View Our Services" → `#services`,
     "Book Now" → `#appointment`) whose class sets are the repo's own
     `cn()` merge results, plus the seeded 800×900 photo with
     `rounded-3xl shadow-2xl`. NOTE: the reference's `#services` anchor
     matches NO section id (its own quirk — `Team` carries `#experts`), so
     the port keeps the href byte-identical rather than "fixing" it. The
     reference wires no behaviour to this band — inert, CSS only.
  3. About (`#about`): white split — seeded 700×700 photo
     (`bloom-about`, authored alt, rounded-3xl), the brand eyebrow
     "Welcome to Bloom", h2 "Skin & Beauty Care", two paragraphs, "Make an
     Appointment" → `#appointment`.
  4. Team (`#experts`): `bg-paper` — centered brand eyebrow "The People
     Behind The Glow", h2 "Our Beauty Experts", blurb, then a FOUR-card
     grid (Mellisa Smith · Stylist, Marie Mush · Fashionist, Ana Jacobson ·
     Makeup Stylist, Ivan Dorchsner · Nail Specialist), each a white card
     with a lazy seeded 400×400 portrait, h3 name and brand role line.
     Card hover is CSS only.
  5. Discount (`aria-label="Discount"`, static band): `bg-gradient-to-r
from-brand to-sky` — the shared ui Badge "Limited Time" (white/20
     pill, class set resolved with the repo's own `cn()`), h2 "Save up to
     25% Off", blurb, and the shared ui ButtonLink "Book Now" pill →
     `#appointment`.
  6. Work (`#work`): white — centered brand eyebrow "A Glimpse Of Our
     Craft", h2 "Our Work", blurb, then a THREE-tile grid (Lips Makeover ·
     Hair Style · Makeup), each a lazy seeded 600×500 photo with CSS
     `group-hover:scale-105` zoom and a gradient figcaption carrying the
     title.
  7. Pricing (`#pricing`): `bg-paper` — centered brand eyebrow "Simple,
     Honest Pricing", h2 "Beauty Pricing", then a FOUR-card grid (Basic
     `$24.50` · Standard `$39.50` · Premium `$54.50` · Platinum `$89.50`),
     each with the h3 tier name, the brand price, the feature list and the
     shared ui ButtonLink "Order Now" pill → `#appointment`.
  8. Counters (`aria-label="Statistics"`, static band):
     `bg-gradient-to-r from-sky to-brand` — four static stat blocks
     (Makeup Over Done 1200 · Happy Client 850 · Procedures 3400 · Skin
     Treatments 2100). The reference animates NOTHING — plain numbers.
  9. Blog (`#blog`): white — centered brand eyebrow "From Our Journal",
     h2 "Recent From Blog", blurb, then THREE post cards (lazy seeded
     600×400 photo, the "BEAUTY, TIPS" category line, h3 title, date line,
     "Read More" → `#blog`).
  10. Appointment (`#appointment`, ISLAND): `bg-paper` — the h2 "Make an
      Appointment" + blurb, then the white card wrapping the seven-field
      `noValidate` form (Name, Email address, Select service, Phone
      number, Date, Select time, Your Note) with reference EMAIL_PATTERN
      validation → per-field `role="alert"` errors with `aria-invalid`, a
      valid submit → the success state ("Appointment requested!" + the
      personalised thanks, CheckCircle2 glyph) replacing the form; the
      submit is the shared ui Button with the CalendarCheck glyph (rect
      body, live in island markup).
  11. Footer (`#contact`, static band): `bg-ink` (`dark:bg-ink-dark`)
      three-column grid — brand block (Flower2 roundel + "Bloom."
      wordmark → `#home`, blurb, three social roundels → `#contact`),
      "Have A Questions?" (MapPin / Phone / Mail / Clock rows with the
      reference's address, phone, email and hours), and "Spa Center"
      (six bulleted spa services in a two-column list); then the © bar
      (year resolved at build time, exactly as the reference resolves it
      at render time) and the Component Dock credit, authored with its
      space.
- **Recreation decisions:** repo-standard seeded picsum photography,
  Google Fonts via `<link>`, inline SVG glyph geometries extracted from the
  reference's lucide-react modules (no icon package ships), the reference's
  inline brand paths for the three social marks.

Bloom lives in `apps/bloom` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, cn) inside the islands; the
static hero/about/discount/pricing pills and the Discount badge are the
shared class sets resolved with the repo's own `cn()` (tailwind-merge) and
hardcoded in the `.astro` markup, so they are byte-identical to the React
reference's `cn(...)` results by construction.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name "Bloom",
five section links, a "Book Now" call-to-action, a dark-mode toggle button
and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Bloom page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Bloom." with a "Home" link pointing to `#home`
- **AND** the desktop nav (`aria-label="Primary"`) SHALL link About (`#about`), Experts (`#experts`), Work (`#work`) and Contact (`#contact`)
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

The system SHALL render a gradient hero with a kicker, a level-1 headline,
two call-to-action buttons, and a photograph.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the kicker "Skin & Beauty Care"
- **AND** it SHALL show a level-1 headline "Beauty Salon"
- **AND** it SHALL show a "View Our Services" button linking to `#services`
- **AND** it SHALL show a "Book Now" button linking to `#appointment`

### Requirement: About section

The system SHALL render an about section with a heading and supporting copy.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "Skin & Beauty Care" under the eyebrow "Welcome to Bloom"
- **AND** it SHALL show two lead paragraphs
- **AND** it SHALL show a seeded photo with an authored alt and a "Make an Appointment" link to `#appointment`

### Requirement: Beauty experts

The system SHALL render a "Our Beauty Experts" section with at least four
member cards.

#### Scenario: Team cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Our Beauty Experts"
- **AND** it SHALL render four member cards (Mellisa Smith, Marie Mush, Ana Jacobson, Ivan Dorchsner), each with a lazy portrait and a role line

### Requirement: Discount band

The system SHALL render a gradient discount band with a badge, a heading
and a call-to-action.

#### Scenario: Discount content

- **GIVEN** the page is rendered
- **WHEN** the discount band is displayed
- **THEN** it SHALL show the badge "Limited Time"
- **AND** it SHALL show the heading "Save up to 25% Off"
- **AND** it SHALL show a "Book Now" link to `#appointment`

### Requirement: Work gallery

The system SHALL render an "Our Work" section with three photo tiles.

#### Scenario: Work tiles

- **GIVEN** the page is rendered
- **WHEN** the work section is displayed
- **THEN** it SHALL show the heading "Our Work"
- **AND** it SHALL render three tiles (Lips Makeover, Hair Style, Makeup) with lazy photos and captions

### Requirement: Beauty pricing

The system SHALL render a "Beauty Pricing" section with four priced tiers.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Beauty Pricing"
- **AND** it SHALL render four tiers (Basic $24.50, Standard $39.50, Premium $54.50, Platinum $89.50), each with features and an "Order Now" link to `#appointment`

### Requirement: Statistics band

The system SHALL render a gradient statistics band with four static counters.

#### Scenario: Counter content

- **GIVEN** the page is rendered
- **WHEN** the statistics band is displayed
- **THEN** it SHALL show the four stats (Makeup Over Done 1200, Happy Client 850, Procedures 3400, Skin Treatments 2100)
- **AND** the numbers SHALL be static markup — the reference animates nothing

### Requirement: Blog

The system SHALL render a "Recent From Blog" section with three post cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Recent From Blog"
- **AND** it SHALL render three cards with the "BEAUTY, TIPS" category label and a Read More link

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
- **THEN** the form SHALL show a success message with the submitted name

### Requirement: Footer

The system SHALL render a footer with the site name, contact details,
spa services and social links.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page is rendered
- **THEN** it SHALL carry `id="contact"` and show the site name "Bloom" and contact details (the address, `+2 392 3929 210`, `info@bloombeauty.com`, the hours line)
- **AND** it SHALL show the "Spa Center" list of six services
- **AND** it SHALL show three aria-labelled social roundels (GitHub, X, LinkedIn) → `#contact`
- **AND** it SHALL show "Copyright © {year} All rights reserved | Bloom" (year resolved at build time)

### Requirement: Page composition

The system SHALL export a single static document with the template title,
the reference section ids in order, and the reference landmark structure.

#### Scenario: Document

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** its title SHALL be "Bloom — Beauty Salon Template"
- **AND** it SHALL carry `lang="en"`, one header, one main and one footer
- **AND** the section ids SHALL appear in document order: home, about, experts, work, pricing, blog, appointment — with `#contact` on the footer

#### Scenario: Islands

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly two `client="load"` islands (Navbar, Appointment)
- **AND** no other component SHALL ship client JavaScript

### Requirement: Photography

The system SHALL author all photography as seeded picsum.photos images with
authored alt text — no copied assets and no local asset pipeline.

#### Scenario: Seeded photos

- **GIVEN** the built page
- **WHEN** the image references are inspected
- **THEN** there SHALL be exactly twelve `picsum.photos/seed/bloom-*` image elements (hero, about, four team portraits, three work tiles, three blog cards)
- **AND** the team, work and blog images SHALL carry `loading="lazy"`
- **AND** no local `src="/..."` assets and no CSS `background-image` bands SHALL ship

### Requirement: Design tokens

The system SHALL declare the reference palette and fonts as Tailwind 4
`@theme static` tokens.

#### Scenario: Tokens

- **GIVEN** the built stylesheet
- **WHEN** it is inspected
- **THEN** it SHALL carry brand pink `#fa5bdd` (hover `#e03cc4`), sky `#78d5ef` / `#4db8d8`, ink `#212529` / `#16191c`, paper `#f8f9fa` and mist `#6c757d`
- **AND** `--font-sans` SHALL be Work Sans and `--font-display` SHALL be Montserrat
- **AND** the class-based `dark` variant SHALL be compiled in
- **AND** the shared indigo `#6366f1` SHALL be absent (the pink `--color-primary-*` scale wins)

### Requirement: Icons

The system SHALL render icons as inline SVG geometries extracted from the
reference's lucide-react modules — no icon package ships.

#### Scenario: Geometry

- **GIVEN** the app source
- **WHEN** the glyph set is inspected
- **THEN** `glyphs.ts` SHALL hold Menu, X, CalendarCheck, CheckCircle2, Flower2, MapPin, Phone, Mail and Clock geometries
- **AND** no icon package SHALL appear in the app's package.json
- **AND** the three social marks SHALL be the reference's inline brand paths
- **AND** rect geometry (the CalendarCheck body in island markup, the Mail envelope in static markup) and circle geometry (the CheckCircle2 ring in island markup, the Flower2/MapPin/Clock bodies in static markup) SHALL ship through the real `Glyph.tsx` / `Icon.astro` branches in real markup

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
`apps/bloom/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/bloom/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar shows the site name "Bloom.", the five section links, the "Book Now" pill → `#appointment`, the dark-mode toggle (unpersisted) and the `aria-label="Mobile"` menu control
- [x] Dark mode toggle — toggles `.dark` on the document root with no persistence; exported HTML ships the light default with no head script
- [x] Mobile menu — opens on menu press (`aria-expanded` true), closes on link activation
- [x] Hero — kicker "Skin & Beauty Care", level-1 headline "Beauty Salon", both CTAs, seeded photo with rounded corners
- [x] About — eyebrow "Welcome to Bloom", heading "Skin & Beauty Care", seeded photo with authored alt, two paragraphs, Make an Appointment → `#appointment`
- [x] Beauty experts — heading "Our Beauty Experts", four member cards with lazy portraits and role lines
- [x] Discount band — badge "Limited Time", heading "Save up to 25% Off", Book Now → `#appointment`
- [x] Work gallery — heading "Our Work", three lazy tiles with captions
- [x] Beauty pricing — heading "Beauty Pricing", four tiers ($24.50 / $39.50 / $54.50 / $89.50) with Order Now → `#appointment`
- [x] Statistics band — four static stat blocks (1200 / 850 / 3400 / 2100)
- [x] Blog — heading "Recent From Blog", three cards with category label and Read More link
- [x] Appointment form — heading "Make an Appointment", seven fields, per-field errors on invalid submit, success state on valid submit
- [x] Footer — `id="contact"`, brand / Have A Questions? / Spa Center columns, four contact rows, six spa services, three inline-brand social roundels, "Copyright © [year] All rights reserved | Bloom"
- [x] Page composition — navbar in banner, all bands in main, footer in contentinfo, title "Bloom — Beauty Salon Template", section ids home → appointment in order
- [x] Two islands — exactly two `client="load"` islands (Navbar, Appointment); every other band static `.astro`
- [x] Photography — twelve seeded `picsum.photos` `<img>` elements (hero, about, four team portraits, three work tiles, three blog cards)
- [x] Tokens — brand `#fa5bdd` / `#e03cc4` / sky `#78d5ef`·`#4db8d8` / ink `#212529`·`#16191c` / paper `#f8f9fa` / mist `#6c757d`, Work Sans + Montserrat, shared indigo absent
- [x] Icons — 9 lucide geometries in `glyphs.ts` plus three inline brand paths, no icon package ships, circle and rect branches live in real markup
- [x] Islands at 100% coverage; `.astro` files excluded per docs/verification.md and verified by `astro check` + the build-output test
- [x] All four gates green: `astro check`, `eslint .`, `vitest run` (coverage), `npm run build`
- [x] Lockfile registers the new workspace (`apps/bloom` in package-lock.json)
