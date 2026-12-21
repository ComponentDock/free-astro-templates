# Template: Movere (Moving Company Template)

## Purpose

Movere is a single-page moving-company landing template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib free "Swiftmove" website template design
(source: https://colorlib.com/wp/template/swiftmove/), built under a
DIFFERENT name (Movere — to move; the moving crew brand) per the
monorepo naming mandate, with the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript (strict), with React islands only
where the design needs behaviour, 100% coverage on shared packages and
island code.

Source mapping: `apps/movere` recreates
https://colorlib.com/wp/template/swiftmove/ (ColorLib "Swiftmove" —
moving company landing template).

## Design reference (replication findings)

- **Original:** ColorLib "Swiftmove" — moving company landing template.
  The demo's internal brand is "SwiftMove"; the recreation brands
  itself **Movere** instead, but keeps the same section structure and
  copy kinds.
- **Pointer status:** the TEMPLATES.md screenshot
  (`swiftmove-template.jpg`) is the visual reference. This Astro port
  follows the React reference (`free-react-templates/apps/movere`),
  section-for-section — that port already measured the design and
  recorded every token below.
- **Section order (1:1, from the React reference):**
  1. Navbar (island): sticky `header` (white/95 blur, border-b) —
     Truck tile + "Movere" wordmark → `#home`; eight desktop links
     (`lg:flex`) — About → `#about`, Services → `#services`, How It
     Works → `#how-it-works`, Areas → `#areas`, Pricing → `#pricing`,
     Testimonials → `#testimonials`, Quote → `#quote`, Contact →
     `#contact`; right cluster: Moon/Sun dark toggle persisting
     `movere-dark` (`'1'`/`'0'` strings), orange "Free Quote" pill →
     `#quote` (`hidden sm:inline-block`), and the hamburger
     (`lg:hidden`) with the `#mobile-menu` drawer (the same eight links
     + CTA, closing on link click or Escape, `aria-expanded` on the
     button).
  2. Hero (`id="home"`, static): `from-primary-50` gradient band —
     BadgeCheck pill "Licensed & Insured in All 50 States", H1
     "Moving Made" + the rotating-word island (Fast & Reliable / Safe
     & Secure / Smooth & Easy, 2600 ms interval, `text-gradient`),
     blurb, "Get Free Quote" pill → `#quote` (ArrowRight) + outlined
     "Call (555) 890-1234" (Phone, `tel:`), the 4-stat row (25,000+
     Moves Completed, 98% Satisfaction Rate, 15+ Years Experience,
     Same-Day Available); right column = seeded photo
     (`movere-1/640/560`, lazy) with the floating "Fully Insured"
     card (ShieldCheck) and two blurred brand blobs.
  3. Stats band (`id="about"`, island): 4 count-up counters
     (Successful Moves 25000+, On-Time Rate 98%, Trucks & Vehicles
     120+, Years Experience 15+) animating from 0 when scrolled into
     view (IntersectionObserver + requestAnimationFrame; the ref
     callback never runs during prerender, so the SSR HTML ships `0`
     figures until hydration).
  4. Services (`id="services"`, static): H2 "Moving Solutions for
     Every Need" + blurb; 6 icon cards — Local Moving (Truck), Long
     Distance (Route), Commercial Moving (Building2), Packing Services
     (Boxes), Storage Solutions (Warehouse), Specialty Items (Piano).
  5. How It Works (`id="how-it-works"`, static): H2 "Your Move in 4
     Easy Steps" + blurb; 4 numbered steps 01–04 (Request a Quote,
     Schedule Your Move, We Handle Everything, Welcome Home).
  6. Service Areas (`id="areas"`, static): H2 "We Move You Anywhere"
     + blurb; two cards — Local Moves (6 Midwest cities with drive
     times, MapPin + Clock) and Long Distance (6 Chicago routes with
     mileages, accent MapPin).
  7. Pricing (`id="pricing"`, static): H2 "Transparent, Honest
     Pricing" + blurb; 3 tiers — Studio / 1BR $299, 2-3 Bedrooms $599
     ("Most Popular" badge, ring + orange CTA), 4+ Bedrooms $999 —
     each with blurb, feature list (Check) and "Get Exact Quote" CTA →
     `#quote`; estimate disclaimer below.
  8. Testimonials (`id="testimonials"`, island): H2 "Trusted by
     Thousands of Families"; one quote card (Quote icon,
     `aria-live="polite"` blockquote with curly quotes, initials
     avatar, name + move type) cycling 6 testimonials with prev/next
     wrap-around buttons and 6 dot indicators (`aria-current`).
  9. Quote form (`id="quote"`, island): H2 "Get Your Free Moving
     Quote" + blurb; zod-validated form (Full Name*, Email*, Phone,
     Move Date, Moving From*, Moving To*, Home Size select, 3
     Additional Services checkboxes, Additional Details textarea,
     "Get Free Quote" submit → confirmation card "Quote Request
     Received") + sidebar cards (Why Choose Movere? reasons, Prefer to
     Call? phone link, Business Hours).
  10. FAQ (`id="faq"`, island): H2 "Frequently Asked Questions" +
      blurb; 5-item single-open accordion (ChevronDown rotates,
      `aria-expanded` + `aria-controls`, first item open).
  11. CTA band (static, no id): blue gradient (`from-primary-600
      to-primary-800`) — H2 "Ready to Make Your Move?" + copy; white
      "Get Free Quote" → `#quote` + outlined "Call Now" (Phone,
      `tel:`).
  12. Footer (static, `id="contact"`, `bg-gray-900`): Truck tile +
      "Movere" + blurb + address/phone/email list (MapPin / Phone /
      Mail), 4 social buttons (Facebook / X / Instagram / LinkedIn
      inline brand SVG → `#home`), Services / Company / Support column
      navs, copyright "© 2026 Movere. All rights reserved." + Privacy
      Policy / Terms of Service / Style Guide, and the Component Dock
      credit line.
  - Extras: skip-to-content link (`#main`), mobile hamburger menu
    (`aria-expanded`), dark-mode toggle with a prevent-flash inline
    head script (class-based `.dark` on `<html>`, persisted to
    `movere-dark`), scroll-reveal animations (static bands via
    `Reveal.astro` + one bundled page script; the Testimonials and FAQ
    islands keep the React `Reveal`).
- **Design tokens extracted from the React reference's `@theme`:**
  - Brand color: **blue** — primary-600 `#2563eb` (buttons, links),
    500 `#3b82f6`, 700 `#1d4ed8` (hovers), 50 `#eff6ff` (hero
    gradient + icon chips), through 950 `#172554`.
  - Accent color: **orange** — accent-500 `#f97316` (navbar CTA +
    headline gradient end), 600 `#ea580c` (hover), 50 `#fff7ed`
    (chips).
  - Neutrals: Tailwind gray scale (gray-900 footer, gray-950 dark
    background, gray-50 light alternates).
  - Fonts: **Outfit** only (weights 300–800) via one Google Fonts
    link.
  - Headline gradient utility: `text-gradient` =
    `linear-gradient(to right in oklab, #2563eb, #f97316)` with
    background-clip: text.
  - Shapes: primary CTAs pill (`rounded-full`), cards
    `rounded-xl`/`rounded-2xl`, inputs `rounded-lg` with gray-300
    border + blue focus ring, section padding `py-16`/`py-28` rhythm.
  - Dark mode: class-based `.dark` on `<html>` — `@custom-variant
    dark`, toggle in the navbar persisted to `movere-dark`, inline
    head script prevents the flash.
  - Section backgrounds: white (how-it-works, pricing, quote, faq),
    gray-50 (stats, services, areas, testimonials), primary gradient
    (hero), primary gradient CTA band, gray-900 (footer).
- **Recreation decisions:** photo → seeded picsum placeholder
  (`picsum.photos/seed/movere-1/640/560`); icons → inline lucide
  geometries (`Icon.astro` for static bands, `Glyph.tsx` for islands —
  no icon package ships); fonts via Google Fonts; the quote form keeps
  the same zod validation and confirmation behavior (client-side demo,
  no backend); brand renamed "SwiftMove" → "Movere" everywhere.

Movere lives in `apps/movere` and uses shared utilities from
`packages/ui` (`cn` — static `.astro` bands and islands author their
own markup).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Movere", eight anchor links, a "Free Quote" CTA, a dark-mode toggle,
and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Movere page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Movere" and links to
  About, Services, How It Works, Areas, Pricing, Testimonials, Quote,
  and Contact
- **AND** the navbar SHALL show a "Free Quote" button

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the mobile navigation menu SHALL expand and the button SHALL
  reflect the expanded state via `aria-expanded`

### Requirement: Hero section

The system SHALL render a split hero with a rotating-word headline,
blurb, two CTAs, a stats row, and a photo with a floating trust card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading beginning "Moving Made"
  followed by a rotating word
- **AND** it SHALL show a blurb about local and cross-country moves
- **AND** it SHALL show buttons "Get Free Quote" and a call button
  with a phone number
- **AND** it SHALL show stats: "25,000+ Moves Completed", "98%
  Satisfaction Rate", "15+ Years Experience", and "Same-Day Available"

#### Scenario: Rotating headline word

- **GIVEN** the hero is displayed
- **WHEN** the page has been open for 2600 ms
- **THEN** the headline word SHALL rotate to the next word
- **AND** the rotation SHALL cycle through "Fast & Reliable", "Safe &
  Secure", and "Smooth & Easy" and wrap around

### Requirement: Stats band

The system SHALL render a stats band with four animated counters.

#### Scenario: Stats counters

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show counters for Successful Moves, On-Time Rate,
  Trucks & Vehicles, and Years Experience
- **AND** the counters SHALL count up when scrolled into view

### Requirement: Services section

The system SHALL render a services grid with six service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the Services section is displayed
- **THEN** it SHALL contain a heading "Moving Solutions for Every Need"
- **AND** it SHALL show cards for Local Moving, Long Distance,
  Commercial Moving, Packing Services, Storage Solutions, and
  Specialty Items
- **AND** each card SHALL show an icon, a title, and a short blurb

### Requirement: How it works section

The system SHALL render a four-step process section.

#### Scenario: Process steps

- **GIVEN** the page is rendered
- **WHEN** the How It Works section is displayed
- **THEN** it SHALL contain a heading "Your Move in 4 Easy Steps"
- **AND** it SHALL show numbered steps 01 through 04 with titles and
  blurbs

### Requirement: Service areas section

The system SHALL render a service-areas section listing local drive
times and long-distance routes.

#### Scenario: Area lists

- **GIVEN** the page is rendered
- **WHEN** the Service Areas section is displayed
- **THEN** it SHALL contain a heading "We Move You Anywhere"
- **AND** it SHALL show a "Local Moves" card with at least six cities
  and drive times
- **AND** it SHALL show a "Long Distance" card with at least six
  routes and mileages

### Requirement: Pricing section

The system SHALL render a pricing section with three tiers.

#### Scenario: Pricing tiers

- **GIVEN** the page is rendered
- **WHEN** the Pricing section is displayed
- **THEN** it SHALL contain a heading "Transparent, Honest Pricing"
- **AND** it SHALL show tiers "Studio / 1BR" ($299), "2-3 Bedrooms"
  ($599), and "4+ Bedrooms" ($999)
- **AND** each tier SHALL show a price, a feature list, and a "Get
  Exact Quote" button
- **AND** the "2-3 Bedrooms" tier SHALL carry a "Most Popular" badge

### Requirement: Testimonials carousel

The system SHALL render a testimonial carousel that cycles six quotes.

#### Scenario: Carousel controls

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the first testimonial (Jennifer Martinez)
  and a heading "Trusted by Thousands of Families"
- **AND** the next/previous buttons SHALL cycle the quote and wrap
  around at both ends
- **AND** six dot indicators SHALL reflect the active quote via
  `aria-current`

### Requirement: Quote form

The system SHALL render a quote request form with client-side
validation and a confirmation state.

#### Scenario: Form fields

- **GIVEN** the quote section is displayed
- **WHEN** the page loads
- **THEN** it SHALL show Full Name, Email, Phone, Move Date, Moving
  From, Moving To, Home Size, Additional Services checkboxes, and
  Additional Details fields with a "Get Free Quote" submit button

#### Scenario: Validation and confirmation

- **GIVEN** the quote form is displayed
- **WHEN** the user submits with missing or invalid required fields
- **THEN** per-field error messages SHALL be shown and no confirmation
  SHALL appear
- **AND** when the required fields are valid the confirmation card
  "Quote Request Received" SHALL replace the form and name the visitor

### Requirement: FAQ section

The system SHALL render an FAQ accordion with five questions.

#### Scenario: FAQ accordion

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
  and five question buttons
- **AND** the first question SHALL be expanded and the rest collapsed
- **AND** pressing a question SHALL expand it and collapse the
  previously open one

### Requirement: CTA band

The system SHALL render a closing call-to-action band.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Ready to Make Your Move?"
- **AND** it SHALL show "Get Free Quote" and "Call Now" buttons

### Requirement: Footer

The system SHALL render a dark footer with brand blurb, contact
details, social links, link columns, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Movere" brand, a blurb, the address,
  phone, and email
- **AND** it SHALL show Services, Company, and Support columns
- **AND** it SHALL show a copyright line with Privacy Policy, Terms
  of Service, and Style Guide links

### Requirement: Page chrome and accessibility

The system SHALL render standard page chrome: document title,
landmarks, skip link, dark-mode toggle, and scroll reveal.

#### Scenario: Document and landmarks

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** the Header SHALL be in the `banner` landmark, the main
  content in the `main` landmark, and the Footer in the `contentinfo`
  landmark
- **AND** the document title SHALL be "Movere — Moving Company
  Template"

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the preference SHALL persist across reloads via
  `movere-dark`

#### Scenario: Scroll reveal

- **GIVEN** the page is rendered
- **WHEN** a static band's block first enters the viewport
- **THEN** it SHALL fade up from `translate-y-6 opacity-0` to
  `translate-y-0 opacity-100`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/movere/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/movere/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Spec written before implementation (this file)
- [ ] Island tests at 100% coverage (Glyph, Navbar, Reveal,
      RotatingWord, StatsBand, Testimonials, QuoteForm, Faq)
- [ ] Build-output test asserts the exported `dist/index.html` contains
      the required sections and the Component Dock footer link
- [ ] Section order matches the reference 1:1 (navbar → hero → stats →
      services → how it works → areas → pricing → testimonials → quote
      → FAQ → CTA → footer)
- [ ] Brand tokens in `@theme static`: blue primary `#eff6ff` →
      `#172554` (600 `#2563eb`) + orange accent (500 `#f97316`),
      Outfit 300–800, pill CTAs, `text-gradient` utility
- [ ] Seeded picsum photography (1 image: hero)
- [ ] SIX `client:load` islands (Navbar, RotatingWord, StatsBand,
      Testimonials, QuoteForm, Faq); Hero, Services, HowItWorks,
      ServiceAreas, Pricing, CtaBand and Footer are static `.astro`
- [ ] Static bands' scroll reveal via `Reveal.astro` + one bundled page
      script; the island content keeps the React `Reveal`
- [ ] Dark-mode toggle + `dark:` variants + prevent-flash inline script;
      light ships by default
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
- [ ] `npx openspec validate --specs` passes for `template-movere`
