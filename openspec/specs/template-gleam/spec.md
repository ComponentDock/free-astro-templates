# Template: Gleam (Cleaning Services Template)

## Purpose

Gleam is a single-page professional cleaning services landing template in
the free-astro-templates monorepo. It is an Astro recreation of the
ColorLib free "Sparkleclean" website template design
(source: https://colorlib.com/wp/template/sparkleclean/), built under a
DIFFERENT name (Gleam — the shine left behind by a professional clean) per
the monorepo naming mandate, with the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript (strict), with React islands only
where the design needs behaviour, 100% coverage on shared packages and
island code.

Source mapping: `apps/gleam` recreates
https://colorlib.com/wp/template/sparkleclean/ (ColorLib "Sparkleclean" —
professional cleaning services landing template).

## Design reference (replication findings)

- **Original:** ColorLib "Sparkleclean" — professional cleaning services
  landing template. The demo's internal brand is "SparkleClean Pro" — the
  recreation brands itself **Gleam** instead, but keeps the same section
  structure and copy kinds.
- **Pointer status:** the TEMPLATES.md screenshot
  (`sparkleclean-template.jpg`) is the visual reference — a light theme,
  split hero with a teal "Instant Quote" calculator card, teal accents,
  trust icon row, big faint stat numbers. This Astro port follows the
  React reference (`free-react-templates/apps/gleam`), section-for-section
  — that port already measured the live demo and recorded every token
  below.
- **Section order (1:1, from the React reference):**
  1. Navbar (island): sticky `header` (white/95 blur, border-b) —
     Sparkles tile + "Gleam" wordmark → `#home`; five desktop links
     (`lg:flex`) — About → `#about`, Services → `#services`, Pricing →
     `#pricing`, Blog → `#testimonials`, Contact → `#contact`; right
     cluster: Moon/Sun dark toggle persisting `gleam-dark` (`'1'`/`'0'`
     strings), "Get Free Quote" pill → `#quote` (`hidden sm:inline-block`),
     and the hamburger (`lg:hidden`) with the `#mobile-menu` drawer (the
     same five links + CTA, closing on link click or Escape,
     `aria-expanded` on the button).
  2. Hero (`id="home"`, static): white band (teal-900 in dark) — "Instant
     Quote" pill badge (Star), H1 "Professional Cleaning, Guaranteed
     Spotless", blurb, "Get Free Quote" pill → `#quote` + outlined "Call
     (555) 867-5309" (Phone, `tel:` href), trust stats `dl` (5000+ Homes
     Cleaned, 4.9★ Star Rating, 100% Satisfaction, 200+ 5-Star Reviews);
     right column = the **QuoteCalculator island** (`id="quote"`): Property
     Type select (House/Apartment/Condo/Office), Home Size range slider
     (500–5000 sq ft, step 100, default 1500), Bedrooms stepper (0–9,
     default 3), Frequency toggle (One-Time/Weekly/Bi-Weekly/Monthly),
     "Estimated Price" display ($315 for the defaults), "Book Now" button.
  3. Trust row (static): `border-y` gray-50 strip — 4 icon items: Fully
     Insured (ShieldCheck), Background Checked (BadgeCheck), Eco-Friendly
     (Leaf), Satisfaction Guaranteed (Star).
  4. Stats band (island): 4 count-up counters (Homes Cleaned 5000+,
     Five-Star Reviews 200+, Years Experience 8+, Satisfaction Rate 100%)
     animating from 0 when scrolled into view (IntersectionObserver +
     requestAnimationFrame; final values immediately without an observer).
  5. Services (`id="services"`, static): H2 "Cleaning Services for Every
     Need" + blurb; 6 icon cards — Regular Cleaning (Home), Deep Cleaning
     (Brush), Move-In/Out Cleaning (Sofa), Commercial Cleaning
     (Building2), Post-Construction (Ruler), Green Cleaning (Recycle).
  6. Pricing (`id="pricing"`, island): H2 "Choose Your Clean" + blurb +
     frequency toggle (One-Time/Weekly/Bi-Weekly/Monthly, `aria-pressed`,
     caption "Showing {frequency} pricing"); 4 package cards — Basic Clean
     $99, Deep Clean $199 ("Most Popular" badge), Move-In/Out $299,
     Commercial "Custom"; each with tagline, 6-item feature list (Check
     icon) and CTA button (Book Basic / Book Deep Clean / Book Move Clean /
     Get Quote).
  7. Before/After (island): H2 "See the Difference" + blurb; 2 comparison
     cards (Kitchen Deep Clean, Bathroom Restoration) each with a
     full-bleed range input driving a `clip-path` divider at 50%, "Before"
     / "After" labels and "Drag to compare" hint.
  8. Testimonials (`id="testimonials"`, static): H2 "What Our Clients
     Say" + blurb; 6 quote cards (Quote icon, `&ldquo;` quote, initials
     avatar, name + role) — Sarah Mitchell, David Chen, Jessica Rodriguez,
     Amanda Foster, Michael Torres, Linda Park.
  9. CTA band (static): teal-900 `bg-primary-900` — H2 "Ready for a
     Spotless Space?" + 20%-off first-time copy; "Get Free Quote" (white)
     → `#quote` + "Call Now" (outline, Phone).
  10. FAQ (`id="faq"`, island): H2 "Frequently Asked Questions" + blurb;
      5-item single-open accordion (ChevronDown rotates, `aria-expanded` +
      `aria-controls`, first item open) — cleaning time, products, standard
      scope, insurance, rescheduling.
  11. Contact (`id="contact"`, island): H2 "Get in Touch" + blurb; form
      (Full Name, Email Address, Phone Number, Service Needed select,
      Preferred Date, Message, "Request Cleaning" submit → `role="status"`
      confirmation "Thanks! We'll be in touch within 24 hours.") + 4 info
      cards (Visit Us / Call Us / Email Us / Office Hours) + "Interactive
      map coming soon" note.
  12. Footer (static, `bg-gray-950`): Sparkles tile + "Gleam" + blurb +
      contact list (MapPin/Phone/Mail), columns Services / Resources /
      Company, copyright "© 2026 Gleam. All rights reserved." + Privacy
      Policy / Terms of Service / Style Guide, and the Component Dock
      credit line.
  - Extras: skip-to-content link (`#main`), mobile hamburger menu
    (`aria-expanded`), dark-mode toggle with a prevent-flash inline head
    script (class-based `.dark` on `<html>`, persisted to `gleam-dark`),
    scroll-reveal animations (static bands via `Reveal.astro` + one
    bundled page script; islands via the React `Reveal`), cookie consent
    dialog (Decline / Accept All, persisted to `gleam-cookie-consent`),
    back-to-top floating button (appears past 300px scroll).
- **Design tokens extracted from the React reference's `@theme`:**
  - Brand color: **teal** — primary-600 `#0d9488` (buttons, links), 500
    `#14b8a6` (accents), 400 `#2dd4bf` (text on dark), 300 `#5eead4`,
    200 `#99f6e4`, 100 `#ccfbf1` (icon chips), 50 `#f0fdfa`, 700
    `#0f766e` (hover), 800 `#115e59`, 900 `#134e4a` (dark hero/CTA
    sections), 950 `#042f2e`.
  - Neutrals: Tailwind gray scale (gray-950 footer, gray-900 dark text /
    sections, gray-50 light alternates, gray-300 borders).
  - Fonts: **Inter** only (weights 300–800) via one Google Fonts link.
  - Shapes: primary CTAs pill (`rounded-full`), cards
    `rounded-xl`/`rounded-2xl`, inputs `rounded-lg` with gray-300 border +
    teal focus ring, section padding `py-16`/`py-20` rhythm.
  - Dark mode: class-based `.dark` on `<html>` — `@custom-variant dark`,
    toggle in the navbar persisted to `gleam-dark`, inline head script
    prevents the flash.
  - Section backgrounds: white (hero, pricing, testimonials, contact),
    gray-50 (trust row, services, before/after, FAQ), primary-900 (CTA),
    gray-950 (footer).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/gleam-<n>/<w>/<h>`); icons → inline lucide
  geometries (`Icon.astro` for static bands, `Glyph.tsx` for islands — no
  icon package ships); fonts via Google Fonts; the quote calculator keeps
  the same behavior (price updates from inputs) with a documented formula
  (`propertyFactor × (size × 0.18 + bedrooms × 15) × frequencyFactor`,
  $315 default); contact form = client-side demo with native `required`
  validation and a confirmation state, no backend; brand renamed
  "SparkleClean" → "Gleam" everywhere.

Gleam lives in `apps/gleam` and uses shared utilities from `packages/ui`
(`cn` — static `.astro` bands and islands author their own markup).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Gleam", anchor links, a "Get Free Quote" CTA, a dark-mode toggle, and a
mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Gleam page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Gleam" and links to
  About, Services, Pricing, Blog, and Contact
- **AND** the navbar SHALL show a "Get Free Quote" button

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the mobile navigation menu SHALL expand and the button SHALL
  reflect the expanded state via `aria-expanded`

### Requirement: Hero section

The system SHALL render a split hero with a headline, blurb, two CTAs,
a trust stats row, and an "Instant Quote" calculator card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Professional Cleaning,
  Guaranteed Spotless"
- **AND** it SHALL show a short blurb about insured, background-checked,
  eco-friendly cleaning professionals
- **AND** it SHALL show buttons "Get Free Quote" and a call button with
  a phone number
- **AND** it SHALL show trust stats: "5000+ Homes Cleaned", a star
  rating, "100% Satisfaction", and a reviews count

### Requirement: Instant Quote calculator

The system SHALL render an interactive quote calculator that estimates a
price from property type, home size, bedrooms, and cleaning frequency.

#### Scenario: Calculator inputs

- **GIVEN** the Instant Quote card is displayed
- **WHEN** the page loads
- **THEN** it SHALL show a Property Type selector (House, Apartment,
  Condo, Office), a Home Size range slider, a Bedrooms stepper, and a
  Frequency toggle (One-Time, Weekly, Bi-Weekly, Monthly)
- **AND** it SHALL show an estimated price and a "Book Now" button

#### Scenario: Price updates

- **GIVEN** the Instant Quote card is displayed
- **WHEN** the user changes property type, size, bedrooms, or frequency
- **THEN** the estimated price SHALL update to reflect the new inputs

### Requirement: Trust row

The system SHALL render a four-item trust row with icon, title, and
blurb for each item.

#### Scenario: Trust items

- **GIVEN** the page is rendered
- **WHEN** the trust row is displayed
- **THEN** it SHALL show Fully Insured, Background Checked,
  Eco-Friendly, and Satisfaction Guaranteed
- **AND** each item SHALL show an icon, a title, and a short blurb

### Requirement: Stats band

The system SHALL render a stats band with four animated counters.

#### Scenario: Stats counters

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show counters for Homes Cleaned, Five-Star Reviews,
  Years Experience, and Satisfaction Rate
- **AND** the counters SHALL count up when scrolled into view

### Requirement: Services section

The system SHALL render a services grid with six service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the Services section is displayed
- **THEN** it SHALL contain a heading "Cleaning Services for Every
  Need"
- **AND** it SHALL show cards for Regular Cleaning, Deep Cleaning,
  Move-In/Out Cleaning, Commercial Cleaning, Post-Construction, and
  Green Cleaning
- **AND** each card SHALL show an icon, a title, and a short blurb

### Requirement: Pricing section

The system SHALL render a pricing section with a frequency toggle and
four package cards.

#### Scenario: Package cards

- **GIVEN** the page is rendered
- **WHEN** the Pricing section is displayed
- **THEN** it SHALL contain a heading "Choose Your Clean"
- **AND** it SHALL show cards for Basic Clean, Deep Clean, Move-In/Out,
  and Commercial
- **AND** each card SHALL show a name, a price, a feature list, and a
  booking button ("Book ..." or "Get Quote")
- **AND** the Deep Clean card SHALL carry a "Most Popular" badge

#### Scenario: Frequency toggle

- **GIVEN** the Pricing section is displayed
- **WHEN** the user selects a frequency (One-Time, Weekly, Bi-Weekly,
  Monthly)
- **THEN** the selected frequency SHALL be reflected in the toggle
  state

### Requirement: Before/After section

The system SHALL render a "See the Difference" section with at least two
Before/After comparison cards.

#### Scenario: Comparison cards

- **GIVEN** the page is rendered
- **WHEN** the See the Difference section is displayed
- **THEN** it SHALL contain a heading "See the Difference"
- **AND** it SHALL show comparison cards (e.g. Kitchen Deep Clean,
  Bathroom Restoration), each with Before and After labels

### Requirement: Testimonials section

The system SHALL render a testimonials section with quote cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Clients Say"
- **AND** it SHALL show at least three quote cards, each with an
  avatar/initials, a quote, and a name + role

### Requirement: CTA band

The system SHALL render a CTA band promoting a first-time discount.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Ready for a Spotless Space?"
- **AND** it SHALL show a first-time discount offer (20% off the
  initial cleaning)
- **AND** it SHALL show "Get Free Quote" and "Call Now" buttons

### Requirement: FAQ section

The system SHALL render an FAQ accordion with at least four questions.

#### Scenario: FAQ accordion

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show questions about booking lead time, products,
  standard cleaning scope, insurance, and rescheduling
- **AND** pressing a question SHALL expand/collapse its answer

### Requirement: Contact section

The system SHALL render a contact section with a request form and
contact info cards.

#### Scenario: Contact form

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Get in Touch"
- **AND** it SHALL show a form with Full Name, Email Address, Phone
  Number, Service Needed, Preferred Date, and Message fields
- **AND** it SHALL show a "Request Cleaning" submit button

#### Scenario: Contact info

- **GIVEN** the contact section is displayed
- **WHEN** the page loads
- **THEN** it SHALL show Visit Us, Call Us, Email Us, and Office Hours
  cards

### Requirement: Footer

The system SHALL render a dark footer with brand blurb, link columns,
contact info, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Gleam" brand and a blurb
- **AND** it SHALL show Services, Resources, Company, and Contact
  info columns
- **AND** it SHALL show a copyright line with Privacy Policy and Terms
  of Service links

### Requirement: Page chrome and accessibility

The system SHALL render standard page chrome: document title, landmarks,
skip link, dark-mode toggle, cookie consent, and a back-to-top control.

#### Scenario: Document and landmarks

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** the Header SHALL be in the `banner` landmark, the main
  content in the `main` landmark, and the Footer in the `contentinfo`
  landmark
- **AND** the document title SHALL be "Gleam — Cleaning Services"

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Cookie consent

- **GIVEN** the page is rendered
- **WHEN** the cookie consent banner is shown
- **THEN** it SHALL offer "Decline" and "Accept All" choices
- **AND** the banner SHALL disappear after a choice is made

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
under `apps/gleam/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/gleam/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before implementation (this file)
- [x] Island tests at 100% coverage (Glyph, Navbar, Reveal,
      QuoteCalculator, StatsBand, Pricing, BeforeAfter, Faq, Contact,
      CookieConsent, BackToTop)
- [x] Build-output test asserts the exported `dist/index.html` contains
      the required sections and the Component Dock footer link
- [x] Section order matches the reference 1:1 (navbar → hero + quote
      calculator → trust row → stats band → services → pricing →
      before/after → testimonials → CTA band → FAQ → contact → footer)
- [x] Brand tokens in `@theme static`: teal primary `#f0fdfa` →
      `#042f2e` (600 `#0d9488`), Inter 300–800, pill CTAs
- [x] Seeded picsum photography (4 images: 2 before/after pairs)
- [x] NINE `client:load` islands (Navbar, QuoteCalculator, StatsBand,
      Pricing, BeforeAfter, Faq, Contact, CookieConsent, BackToTop);
      Hero, TrustRow, Services, Testimonials, CtaBand and Footer are
      static `.astro`
- [x] Static bands' scroll reveal via `Reveal.astro` + one bundled page
      script; the islands keep the React `Reveal`
- [x] Dark-mode toggle + `dark:` variants + prevent-flash inline script;
      light ships by default
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] `npx openspec validate --specs` passes for `template-gleam`
