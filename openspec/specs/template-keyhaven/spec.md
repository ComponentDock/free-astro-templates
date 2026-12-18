# Template: Keyhaven (Real Estate Template)

## Purpose

Keyhaven is a single-page real estate landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/keyhaven` in
free-react-templates (the "Estatehub" ColorLib free template — see
TEMPLATES.md), built under a different name with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript + React islands
only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Estatehub" — luxury real estate template
  (source: https://colorlib.com/wp/template/estatehub/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/keyhaven`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` pages + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/estatehub/ and the TEMPLATES.md
  screenshot (`estatehub-template-1770211352442.jpg`, 2400×1892).

✅ **Pointer status — live reference re-probed at Astro prep time
(2026-12-18):** `https://preview.colorlib.com/theme/estatehub/` answers
**HTTP 200**, 74,129 B `text/html; charset=utf-8`; its stylesheet
`https://preview.colorlib.com/theme/estatehub/_astro/Base.BJEv5z7q.css`
is **38,265 B**, sha256
`fc2832838c0879112a5e65c0ed79ea63917f53a418a31e4898e7dee55fc19762`
— byte-identical to the hash the React prep recorded — and carries the
brand green the React port implemented: `#16a34a` ×10, `#22c55e` ×7,
`#15803d` ×5, `#f0fdf4` ×1. The live sheet's serif stack is Georgia
(and its sans stack Inter); this port follows the **React reference**
(Playfair Display + Inter, the fonts the reference's `index.html`
loads), exactly as the React prep noted it followed the mirror's
tokens rather than today's preview host. This port follows the React
app 1:1.

- **Section order (1:1, from the React reference):** skip link
  ("Skip to main content" → `#main`) → Navbar island (fixed white/95
  blurred header: Building2 tile + "Keyhaven" wordmark → `#home`,
  four desktop links Properties (`#properties`) / Agents (`#agents`) /
  About (`#why-choose`) / Contact (`#contact`) in `hidden lg:flex`,
  "List Your Property" ButtonLink → `#properties` (`hidden
lg:inline-flex`), Moon/Sun dark toggle, hamburger + `#mobile-menu`
  dropdown with the same four links + CTA, closes on click) → Hero
  island (`section#home.min-h-[85vh]`: full-bleed seeded photo
  `opacity-40` under `bg-gradient-to-t from-gray-900 via-gray-900/50
to-transparent`, h1 "Find Your <span>Dream Home</span>" (Playfair,
  accent phrase `text-primary-500`), sub "Discover luxury properties
  in the most prestigious neighborhoods with our expert guidance.",
  search card — Buy/Rent/Sell tabs (`aria-pressed`, Buy active,
  active tab `bg-primary-600`), form (`rounded-2xl rounded-tl-none
bg-white p-6 shadow-2xl lg:p-8`) with hidden `status` input, three
  labelled selects Location / Property Type / Price Range with
  lucide label icons, Search submit Button, `preventDefault` — and the
  quick-stats row 500+ Properties Listed / $2B+ Sales Volume / 15+
  Years Experience) → Stats strip (`section.border-b…bg-white.py-12`:
  $2B+ Total Sales Volume, 500+ Properties Sold, 15+ Years
  Experience, 98% Client Satisfaction, values
  `text-primary-600`) → Featured Properties (`#properties`: left
  header — h2 "Featured Properties" + sub + "View All Properties"
  link with ArrowRight — and a `lg:grid-cols-2` grid of four cards:
  Luxury Manhattan Penthouse $8.5M (isNew → "New" badge + `lg:flex`
  horizontal on lg), Modern Brooklyn Townhouse $3.2M, Waterfront
  Hamptons Estate $24.5M, Tribeca Industrial Loft $4.8M; each card
  seeded photo with hover zoom, "For Sale" badge, price chip
  bottom-left, location + Beds/Baths/sqft row) → Why Choose
  (`#why-choose`, `bg-gray-50`: centered h2 "Why Choose Keyhaven" +
  sub, four icon-chip cards — Trusted Expertise / Exclusive Listings
  / Personal Service / Best Value) → Meet Our Agents (`#agents`,
  `bg-gray-50`: h2 + sub, three cards — Sarah Mitchell (Senior
  Partner, $500M+ in sales, Luxury Properties / Penthouses), Michael
  Chen (Senior Agent, $250M+ in sales, Brooklyn / Investment
  Properties), Jennifer Ross (Agent, $150M+ in sales, Downtown
  Manhattan / Lofts) — round photo, Call (`tel:`) / Email
  (`mailto:`) links, "View All Agents" link) → Testimonials
  (`bg-white`: h2 "What Our Clients Say" + sub, three `figure`
  cards — first `bg-white shadow-md`, others `bg-gray-50` — each
  with Quote glyph, blockquote (David & Emma Thompson / Robert Chen
  / Sofia Martinez), property line, round avatar, name, role) → CTA
  banner (`bg-primary-700` with the 20px grid-pattern overlay:
  h2 "Ready to Find Your Dream Home?", sub, "Browse Properties"
  (white ButtonLink + ArrowRight) + "Contact Us" (outline
  ButtonLink)) → Footer (`#contact`: four columns — brand blurb +
  four social icon buttons Facebook / Instagram / LinkedIn / YouTube
  (`href="#"`, inline SVGs via `BrandIcon.astro`), "Quick Links"
  (Properties, Agents, About, Contact, Properties for Sale,
  Properties for Rent), "Neighborhoods" (Manhattan, Brooklyn,
  Queens, The Hamptons, Westchester, Greenwich), "Contact Us"
  (`<address>`: 100 Park Avenue, Suite 500 / New York, NY 10017 /
  (555) 234-5678 → `tel:+155****5678` / info@keyhaven.example) —
  bottom bar "© 2026 Keyhaven. All rights reserved." + Privacy
  Policy / Terms of Service / Fair Housing → `#`, then the
  `More templates at{' '}` Component Dock credit →
  `https://www.componentdock.com/`).

### Faithfulness notes (measured against the React reference)

- **Exactly two React island components ship as two `client:load`
  islands:** `Navbar` (dark flip with `keyhaven-dark` localStorage
  persistence + mobile menu) and `Hero` (Buy/Rent/Sell tab state +
  `preventDefault` search form) — both have genuine behaviour.
  Stats strip / Featured Properties / Why Choose / Agents /
  Testimonials / CTA banner / Footer are static `.astro` markup; the
  shared `Badge` and `ButtonLink` render as plain markup with their
  `tailwind-merge`-resolved class sets in `FeaturedProperties.astro`
  and `CtaBanner.astro`.
- The reference's Navbar reads `window.localStorage` in its `useState`
  initializer; the island guards it with `typeof window !== 'undefined'
` so server rendering ships the light state (the browser-side
  initializer then restores a persisted choice exactly as the
  reference does).
- The reference sets `document.title` from `useEffect`; the Astro page
  sets `<title>` in the head instead (same string).
- Dangling anchors are preserved: nothing defines `id="home"` although
  the navbar and footer wordmarks link `#home` — reproduced 1:1, no
  invented targets. Footer social and legal links stay decorative
  `#` anchors.
- Photos → seeded picsum placeholders (`picsum.photos/seed/keyhaven-…`):
  hero 1920×1080, property cards 800×600, agent portraits 400×400,
  testimonial avatars 100×100; no assets copied; property/agent/testimonial
  images carry `loading="lazy"` exactly as the reference sets it.
  Icons → lucide geometries extracted from the reference repo's
  `lucide-react` modules and inlined (no icon package): islands via
  `Glyph.tsx`, static bands via `Icon.astro`; brand socials are not in
  lucide, so they ship as the reference's filled `social-icons` paths
  via `BrandIcon.astro`.
- `FormEvent` is deprecated in this repo's `@types/react` — no form
  event types are needed here: the Hero island types its submit
  handler as `SubmitEvent<HTMLFormElement>` (keeps `astro check` at
  0 hints).

## Design tokens (from the React port's `index.css`, re-probed live at prep time)

| Token                 | Value                                                                                                                                                                               | Where                                                                               |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Brand green (primary) | 50 `#f0fdf4`, 100 `#dcfce7`, 200 `#bbf7d0`, 300 `#86efac`, 400 `#4ade80`, 500 `#22c55e`, 600 `#16a34a`, 700 `#15803d`, 800 `#166534`, 900 `#14532d`                                 | nav CTA + active tab + Search button, stat numbers, badges, CTA banner, link hovers |
| Section grey          | `#f9fafb` (`gray-50`) alt sections / `#030712` (`gray-950`) dark                                                                                                                    | why-choose, agents, footer bands; dark flips                                        |
| Font family           | `'Playfair Display', ui-serif, Georgia, serif` (`--font-serif`) + `'Inter', ui-sans-serif, system-ui, sans-serif` (`--font-sans`) — one Google Fonts link, weights 400–700 for both | headings, wordmark / body, nav, buttons, labels, stats                              |
| Dark mode             | `@custom-variant dark` (class toggled on `<html>` by the Navbar island, persisted to `keyhaven-dark`), ships light                                                                  | every `dark:` flip in the reference                                                 |

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site
wordmark, four anchor links, a primary CTA, a dark-mode toggle and a
mobile menu. The bar SHALL ship as a React island.

#### Scenario: Navbar content

- **GIVEN** the Keyhaven page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the Building2 tile + wordmark
  "Keyhaven" linking to `#home` with `aria-label="Keyhaven home"`
- **AND** SHALL show links for Properties, Agents, About and Contact
- **AND** SHALL show a "List Your Property" button → `#properties`
  (desktop-only, `hidden lg:inline-flex`)
- **AND** SHALL show a dark-mode toggle button

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a collapsible `#mobile-menu` panel SHALL show the same nav
  links and the "List Your Property" CTA
- **AND** pressing a link or the CTA SHALL close the menu
- **AND** the toggle SHALL expose the state via `aria-expanded`

### Requirement: Hero section

The system SHALL render a full-height hero with a background photo, a
dark gradient overlay, a serif headline with a green accent phrase, a
sub-paragraph and quick stats. The hero SHALL ship as a React island
(it hosts the search card's tab state).

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the headline "Find Your Dream Home" with
  "Dream Home" in the brand green
- **AND** SHALL show the sub-paragraph about discovering luxury
  properties in prestigious neighborhoods
- **AND** the background photo SHALL have a dark gradient overlay for
  legibility

#### Scenario: Hero quick stats

- **GIVEN** the hero is displayed
- **WHEN** the quick stats row is visible
- **THEN** it SHALL show three statistics: 500+ Properties Listed,
  $2B+ Sales Volume and 15+ Years Experience

### Requirement: Search card

The system SHALL render a search card with Buy/Rent/Sell tabs, three
selects and a Search button.

#### Scenario: Search card content

- **GIVEN** the hero is displayed
- **WHEN** the search card is visible
- **THEN** it SHALL show tabs for Buy, Rent and Sell
- **AND** SHALL show selects for Location, Property Type and Price
  Range with their full option lists
- **AND** SHALL show a Search submit button

#### Scenario: Switching tabs

- **GIVEN** the search card is displayed
- **WHEN** the user activates the Rent or Sell tab
- **THEN** the active tab SHALL be highlighted with the brand
  background and `aria-pressed="true"`
- **AND** the hidden status value SHALL switch to `for-rent` or
  `sell` (Buy ships active with `for-sale`)

#### Scenario: Client-side search submit

- **GIVEN** the search card is displayed
- **WHEN** the user presses Search
- **THEN** the form SHALL submit client-side without navigating

### Requirement: Stats strip

The system SHALL render a white stats strip with four brand-green
statistics. The strip SHALL be static `.astro` markup.

#### Scenario: Stats strip content

- **GIVEN** the page is rendered
- **WHEN** the stats strip is displayed
- **THEN** it SHALL show four statistics: $2B+ Total Sales Volume,
  500+ Properties Sold, 15+ Years Experience and 98% Client
  Satisfaction
- **AND** each value SHALL be styled in the brand green

### Requirement: Featured properties section

The system SHALL render a "Featured Properties" section with four
property cards, each showing a photo, price, badges, location and
features. The section SHALL be static `.astro` markup.

#### Scenario: Featured properties content

- **GIVEN** the page is rendered
- **WHEN** the featured section is displayed
- **THEN** it SHALL show the heading "Featured Properties"
- **AND** SHALL show a "View All Properties" link → `#properties`
- **AND** SHALL show four cards: Luxury Manhattan Penthouse ($8.5M),
  Modern Brooklyn Townhouse ($3.2M), Waterfront Hamptons Estate
  ($24.5M) and Tribeca Industrial Loft ($4.8M)

#### Scenario: Property card details

- **GIVEN** a property card is displayed
- **WHEN** the card is inspected
- **THEN** it SHALL show the price, the property name, the location
  and the bed/bath/sqft features
- **AND** SHALL show a "For Sale" badge on every card
- **AND** the first card SHALL show an additional "New" badge and a
  horizontal layout on large screens

### Requirement: Why Choose section

The system SHALL render a "Why Choose Keyhaven" section with four
feature cards, each with an icon, title and description. The section
SHALL be static `.astro` markup.

#### Scenario: Feature cards content

- **GIVEN** the page is rendered
- **WHEN** the why-choose section is displayed
- **THEN** it SHALL show the heading "Why Choose Keyhaven"
- **AND** SHALL show four cards titled Trusted Expertise, Exclusive
  Listings, Personal Service and Best Value
- **AND** each card SHALL show an icon chip, a title and a
  description

### Requirement: Agents section

The system SHALL render a "Meet Our Agents" section with three agent
cards, each with a photo, role, tagline, specialty tags and contact
links. The section SHALL be static `.astro` markup.

#### Scenario: Agents content

- **GIVEN** the page is rendered
- **WHEN** the agents section is displayed
- **THEN** it SHALL show the heading "Meet Our Agents"
- **AND** SHALL show three agents: Sarah Mitchell (Senior Partner),
  Michael Chen (Senior Agent) and Jennifer Ross (Agent)
- **AND** SHALL show a "View All Agents" link → `#agents`

#### Scenario: Agent contact links

- **GIVEN** an agent card is displayed
- **WHEN** the card is inspected
- **THEN** it SHALL show Call (`tel:`) and Email (`mailto:`) links
  for that agent

### Requirement: Testimonials section

The system SHALL render a "What Our Clients Say" section with three
testimonial cards, each with a quote, a referenced property, an
avatar and an author name/role. The section SHALL be static `.astro`
markup.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "What Our Clients Say"
- **AND** SHALL show three quotes: David & Emma Thompson
  (Homeowners), Robert Chen (Investor) and Sofia Martinez (First-time
  Buyer)
- **AND** each card SHALL show the quote, a property line, an
  avatar, the author name and the role

### Requirement: CTA banner

The system SHALL render a brand-green CTA banner with a grid-pattern
overlay, a serif headline, a sub-paragraph and two call-to-action
buttons. The banner SHALL be static `.astro` markup.

#### Scenario: CTA banner content

- **GIVEN** the page is rendered
- **WHEN** the CTA banner is displayed
- **THEN** it SHALL show the heading "Ready to Find Your Dream Home?"
- **AND** SHALL show a "Browse Properties" button → `#properties`
  and a "Contact Us" button → `#contact`

### Requirement: Footer

The system SHALL render a footer with brand info, social links, quick
links, neighborhood links and contact details. The footer SHALL be
static `.astro` markup.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand blurb and four social icon links
  (Facebook, Instagram, LinkedIn, YouTube → `#`)
- **AND** SHALL show Quick Links (Properties, Agents, About,
  Contact, Properties for Sale, Properties for Rent)
- **AND** SHALL show the six Neighborhoods links → `#`
- **AND** SHALL show the office address, phone and email in an
  `address` element
- **AND** SHALL show "© 2026 Keyhaven. All rights reserved." with
  Privacy Policy, Terms of Service and Fair Housing links → `#`

### Requirement: Dark mode

The system SHALL support a class-based dark mode that toggles `.dark`
on the document root, persists the choice to `localStorage` under the
`keyhaven-dark` key and restores it on load.

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element and the preference SHALL be persisted
- **AND** section backgrounds and cards SHALL switch to the dark
  variants

#### Scenario: Persisted preference

- **GIVEN** a visitor previously enabled dark mode
- **WHEN** the page loads
- **THEN** the `.dark` class SHALL be restored on the document root

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
banner, a main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Keyhaven page is built
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL start with a "Skip to main content" link →
  `#main`
- **AND** the header SHALL be in the banner landmark, the seven
  sections in `<main id="main">`, and the footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Keyhaven — Real Estate
  Template"
- **AND** exactly TWO React islands SHALL ship (`Navbar`, `Hero`),
  both `client:load`

### Requirement: Design tokens

The system SHALL ship the design's green primary ramp, Playfair
Display/Inter typefaces and class-based dark variant in the built
stylesheet.

#### Scenario: Tokens ship

- **GIVEN** the app is built
- **WHEN** the emitted stylesheet is inspected
- **THEN** the full green ramp (`#f0fdf4` … `#14532d`) SHALL be
  present
- **AND** `--font-sans` SHALL resolve to Inter and `--font-serif` to
  Playfair Display
- **AND** the shared indigo primary (`#6366f1` / `#4f46e5` /
  `#eef2ff`) SHALL be absent (the app `@theme` overrides every shared
  primary key)
- **AND** class-based `dark:` variants SHALL be generated

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer (AGENTS.md rule
5). The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/keyhaven/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the commit text; where the source
paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/keyhaven/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text (provenance sweep: 0 hits / 0 files)
- [x] Page header — Building2 tile + "Keyhaven" wordmark, four links, "List Your Property" CTA, working mobile menu and dark toggle with persistence (island)
- [x] Hero — seeded photo + dark overlay, h1 "Find Your Dream Home" with green accent, sub-paragraph, quick stats 500+ / $2B+ / 15+ (island)
- [x] Search card — Buy/Rent/Sell tabs with aria-pressed + hidden status input, three labelled selects, Search button, client-side submit (island, inside Hero)
- [x] Stats strip — four green stats ($2B+, 500+, 15+, 98%) (static)
- [x] Featured Properties — four cards with price chip, For Sale badge (+ New on first), location, bed/bath/sqft; first card horizontal on lg (static)
- [x] Why Choose — four icon feature cards (Trusted Expertise, Exclusive Listings, Personal Service, Best Value) (static)
- [x] Agents — three cards with photo, role, sales tagline, tags, Call/Email links, "View All Agents" (static)
- [x] Testimonials — three cards with quote, property line, avatar, name, role (static)
- [x] CTA banner — bg-primary-700, grid-pattern overlay, two buttons (Browse Properties / Contact Us) (static)
- [x] Footer — four columns (brand+socials, quick links, neighborhoods, contact), copyright + legal links + Component Dock credit (static)
- [x] Dark mode toggles `.dark`, persists to `keyhaven-dark` and restores on load
- [x] Placeholder images via seeded picsum (`seed/keyhaven-…`), `loading="lazy"` where the reference sets it
- [x] Page composition — skip link, header/main/footer landmarks, title "Keyhaven — Real Estate Template", exactly 2 islands
- [x] Tokens — green ramp, Inter + Playfair Display, indigo absent, class-based dark variant ship in the built CSS
- [x] No copied ColorLib assets; brand green `#16a34a` in `@theme`
