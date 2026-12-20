# Template: Helios (Solar Energy Company Template)

## Purpose

Helios is a single-page solar energy company landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Solarshift" website template design
(source: https://colorlib.com/wp/template/solarshift/), built under a
DIFFERENT name (Helios — the Greek sun god) per the monorepo naming
mandate, with the monorepo stack: Astro (static output) + Tailwind CSS 4
+ TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/helios` recreates
https://colorlib.com/wp/template/solarshift/ (ColorLib "Solarshift" —
solar energy company landing template).

## Design reference (replication findings)

- **Original:** ColorLib "Solarshift" — solar energy website template
  (category "Astro Website Templates"; "built with Astro and Tailwind
  CSS. Features a savings calculator, product showcases, ROI charts, and
  financing comparisons").
- **Pointer status:** the TEMPLATES.md screenshot
  (`solarshift-template.jpg`) is the visual reference — a light,
  green-accented, flat minimal design with a savings calculator card in
  the hero. This Astro port follows the React reference
  (`free-react-templates/apps/helios`), section-for-section — that port
  already measured the design and recorded every token below.
- **Section order (1:1, from the React reference):**
  1. Navbar (island): SunMedium tile + "Helios" wordmark → `#home`,
     six desktop links (`lg:flex`) — About → `#about`, Products →
     `#products`, Services (dropdown: Residential Solar, Commercial
     Solar, Battery Storage — all → `#services`) → `#services`, Pricing
     → `#pricing`, Blog → `#blog`, Contact → `#contact` — the right
     cluster: Moon/Sun dark toggle persisting `helios-dark` (`'1'`/`'0'`
     strings, SSR-guarded so light ships), "Get Free Quote" CTA
     (`sm:inline-flex`) → `#contact`, and the hamburger (`lg:hidden`)
     with the `#mobile-menu` drawer (same six links + the three service
     links + CTA) closing on link click or Escape.
  2. Hero (static + SavingsCalculator island): light gradient
     (`from-primary-50 via-white to-white`, `dark:from-primary-950/40`)
     with two blurred blobs, pill badge "Go Solar Today" (Leaf), H1
     "Power Your Home With **Clean Energy**" (accent word in
     `text-primary-600`), blurb, "Get Free Quote" (primary, shadowed)
     → `#contact` + phone link "Call (555) 123-4567", social proof
     "Join 10,000+ homeowners who switched to solar" (Zap); right
     column = the **savings calculator island** ("Estimate Your
     Savings" / "See how much you could save with solar"): state
     dropdown (Texas / California / Arizona / Florida / New York),
     monthly-bill range slider ($50–$500, step 10, default 150), 4
     result boxes (Annual Savings, CO2 Offset, Payback Period, Total
     Cost), wide "Get Free Assessment" button → `#contact`.
  3. Stats bar (static): `border-y` gray-50 strip, 4 centered stats —
     10K+ Installations, $50M+ Saved for Customers, 98% Customer
     Satisfaction, 50 States Served.
  4. Services (`id="services"`, static): badge "Services", H2
     "Complete Solar Solutions" — 6 cards (icon tile `h-12 w-12
     rounded-xl bg-primary-100 text-primary-600` + title + blurb):
     Residential Solar, Commercial Solar, Battery Storage, Solar
     Maintenance, Energy Audit, Roof Assessment.
  5. Products (`id="products"`, static): badge "Products", H2 "Premium
     Solar Equipment" — 3 cards (seeded photo `aspect-[3/2]` with a
     gradient shine overlay, title, blurb, 3 mini-spec cells): SunPower
     Maxeon 6, LG NeON H+, Canadian Solar HiKu7.
  6. Impact (island): badge "Impact", H2 "Our Environmental Impact" on
     a **primary green band** (`bg-primary-600`) — 4 white count-up
     counters with icon tiles (Tons CO2 Offset 25,000 / Trees
     Equivalent 1,500,000 / kWh Generated 48,000,000 / Homes Powered
     12,000), animated with `IntersectionObserver` + rAF, final values
     rendered instantly where `IntersectionObserver` is unavailable.
  7. Financing (`id="pricing"`, static): badge "Financing", H2
     "Flexible Payment Options" — 3 pricing cards, each with a corner
     Badge (Best Value / Most Popular / Zero Risk), blurb, 4
     checkmark bullets, "Learn More" → `#contact` (the Most Popular
     card's button is primary, the others outline): Cash Purchase
     $15,000, Solar Lease $0 down, Power Purchase Agreement $0
     upfront.
  8. Process (static): badge "Process", H2 "How It Works" — 4 steps
     with numbered green circles connected by a line (`lg`): Free
     Consultation, Design & Permits, Professional Installation,
     Activation & Monitoring.
  9. Testimonials (island): badge "Testimonials", H2 "What Our
     Customers Say" — carousel of 6 quote cards (5 amber stars +
     quote + name + role), dot indicators + prev/next controls,
     `aria-live="polite"` figure.
  10. CTA banner (static): `bg-primary-600` band, H2 "Ready to Go
      Solar?" + subtext + white "Get Free Quote" button → `#contact`
      + phone link.
  11. FAQ (island): badge "FAQ", H2 "Frequently Asked Questions" — 5
      accordion items (first expanded on load): cost, installation
      time, cloudy-day performance, power outages, maintenance.
  12. Quote form (island): badge "Contact", H2 "Get Your Free Quote" —
      form (Name, Email, Service select, Message) + "Submit Request"
      button with `noValidate` custom validation and a `role="status"`
      confirmation; right sidebar card with Office Hours / contact
      info / average response time.
  13. Footer (static, dark gray-900): brand + blurb + 4 social icons,
      columns Solutions (Residential Solar, Commercial Solar, Battery
      Storage, EV Charging, Savings Calculator, Incentives & Rebates) /
      Resources (Blog, FAQ) / Company (About, Products, Pricing,
      Contact) / Contact Us (890 Solar Way, Austin, TX 78701 · (555)
      763-2748 · hello@heliosenergy.com), copyright "© 2026 Helios.
      All rights reserved." + Privacy Policy / Terms of Service, and
      the Component Dock credit line.
  - Extras: scroll-reveal animations (static bands via `Reveal.astro`
    + one bundled page script; islands via the React `Reveal`),
    dark-mode support (class-based `.dark` toggled in the navbar),
    BackToTop island (appears past `scrollY > 400`).
- **Design tokens extracted from the React reference's `@theme`:**
  - Brand color: **green** — primary-600 #16a34a (buttons, links,
    headline accent, badges, the impact/CTA bands), scale 50 #f0fdf4,
    100 #dcfce7, 200 #bbf7d0, 300 #86efac, 400 #4ade80, 500 #22c55e,
    700 #15803d, 800 #166534, 900 #14532d, 950 #052e16.
  - Accent amber — 100 #fef3c7, 400 #fbbf24, 500 #f59e0b, 600
    #d97706, 700 #b45309 ("Best Value" corner badges, star fills).
  - Neutrals: Tailwind gray scale (gray-50 section bg … gray-950 dark
    page bg).
  - Font: **Manrope** (300–800) via Google Fonts, declared as
    `--font-sans`.
  - Shapes: cards `rounded-2xl` (`p-6/p-8 shadow-sm`, hover
    `shadow-lg`); icon tiles `rounded-xl`; badge pills `rounded-full`;
    step circles `rounded-full bg-primary-600`; inputs `rounded-lg`
    with `border-gray-300`; impact section solid `bg-primary-600` with
    `bg-white/10` tiles.
  - Dark mode: class-based `.dark` on `<html>` — `@custom-variant
    dark`, toggle in the navbar persisted to `helios-dark`.
  - Section backgrounds: white, gray-50 (stats, products, process,
    testimonials, contact), solid primary-600 (impact, CTA), dark
    gray-900 (footer).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/helios-…/<w>/<h>`); icons → inline lucide
  geometries (`Icon.astro` for static bands, `Glyph.tsx` for islands —
  no icon package ships); fonts via Google Fonts; calculator = a small
  client-side state hook (slider + dropdown + computed estimates), no
  backend.

Helios lives in `apps/helios` and uses shared utilities from
`packages/ui` (`cn`, and the React `Button`/`ButtonLink`/`Badge`
components inside islands only — static `.astro` bands author their own
button markup).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Helios",
anchor links to the page's sections, a "Get Free Quote" CTA, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Helios page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Helios" and links to
  About, Products, Services, Pricing, Blog, and Contact
- **AND** the navbar SHALL show a "Get Free Quote" button and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the mobile navigation menu SHALL expand and the button SHALL
  reflect the expanded state via `aria-expanded`

#### Scenario: Services dropdown

- **GIVEN** the page is rendered at a wide viewport
- **WHEN** the user presses the Services control
- **THEN** a dropdown SHALL open listing Residential Solar, Commercial
  Solar, and Battery Storage
- **AND** activating a dropdown link SHALL close the dropdown

### Requirement: Hero section

The system SHALL render a light hero with a badge, a headline, CTAs, a
social-proof line, and a savings calculator card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a pill badge "Go Solar Today" and a level-1
  heading "Power Your Home With Clean Energy"
- **AND** it SHALL show buttons "Get Free Quote" and a phone link
- **AND** it SHALL show the line "Join 10,000+ homeowners who switched to
  solar"

#### Scenario: Savings calculator

- **GIVEN** the hero is displayed
- **WHEN** the user changes the monthly-bill slider or the state dropdown
- **THEN** the four estimate values (Annual Savings, CO2 Offset, Payback
  Period, Total Cost) SHALL update accordingly
- **AND** the card SHALL show a "Get Free Assessment" button

### Requirement: Stats bar

The system SHALL render a stats bar with four key metrics.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats bar is displayed
- **THEN** it SHALL show the metrics 10K+ Installations, $50M+ Saved for
  Customers, 98% Customer Satisfaction, and 50 States Served

### Requirement: Services section

The system SHALL render a services section with six service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Complete Solar Solutions"
- **AND** it SHALL show cards for Residential Solar, Commercial Solar,
  Battery Storage, Solar Maintenance, Energy Audit, and Roof Assessment
- **AND** each card SHALL show an icon tile, a title, and a blurb

### Requirement: Products section

The system SHALL render a products section with three product cards.

#### Scenario: Products content

- **GIVEN** the page is rendered
- **WHEN** the products section is displayed
- **THEN** it SHALL contain a heading "Premium Solar Equipment"
- **AND** it SHALL show cards for SunPower Maxeon 6, LG NeON H+, and
  Canadian Solar HiKu7
- **AND** each card SHALL show an image, a title, a blurb, and three
  mini-spec cells

### Requirement: Impact section

The system SHALL render an impact section on a green band with four
animated counters.

#### Scenario: Impact content

- **GIVEN** the page is rendered
- **WHEN** the impact section is displayed
- **THEN** it SHALL contain a heading "Our Environmental Impact"
- **AND** it SHALL show counters for Tons CO2 Offset, Trees Equivalent,
  kWh Generated, and Homes Powered

#### Scenario: Counter animation

- **GIVEN** the impact section is displayed
- **WHEN** a counter enters the viewport
- **THEN** its value SHALL count up from 0 to the final figure
- **AND** without `IntersectionObserver` the final figures SHALL render
  immediately

### Requirement: Financing section

The system SHALL render a financing section with three pricing cards.

#### Scenario: Financing content

- **GIVEN** the page is rendered
- **WHEN** the financing section is displayed
- **THEN** it SHALL contain a heading "Flexible Payment Options"
- **AND** it SHALL show Cash Purchase (badge "Best Value"), Solar Lease
  (badge "Most Popular"), and Power Purchase Agreement (badge "Zero
  Risk") cards
- **AND** each card SHALL show a blurb, four feature bullets, and a
  "Learn More" link

### Requirement: Process section

The system SHALL render a four-step process section.

#### Scenario: Process content

- **GIVEN** the page is rendered
- **WHEN** the process section is displayed
- **THEN** it SHALL contain a heading "How It Works"
- **AND** it SHALL show the steps Free Consultation, Design & Permits,
  Professional Installation, and Activation & Monitoring in order, each
  with a numbered circle and a description

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with at least three quote
cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Customers Say"
- **AND** it SHALL show at least three testimonials, each with a 5-star
  rating, a quote, a name, and a role

#### Scenario: Carousel navigation

- **GIVEN** the testimonials section is displayed
- **WHEN** the user presses the next/previous control or a dot indicator
- **THEN** the visible testimonial SHALL change accordingly

### Requirement: Call to action

The system SHALL render a closing CTA banner on a green band.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA banner is displayed
- **THEN** it SHALL contain a heading "Ready to Go Solar?"
- **AND** it SHALL show a "Get Free Quote" button and a phone link

### Requirement: FAQ section

The system SHALL render an FAQ section with at least four accordion items.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show accordion items for cost, installation time,
  cloudy-day performance, power outages, and maintenance

#### Scenario: Accordion behavior

- **GIVEN** the FAQ section is displayed
- **WHEN** the user presses an accordion header
- **THEN** the corresponding answer SHALL expand and the item SHALL be
  marked expanded

### Requirement: Quote form

The system SHALL render a contact form with name, email, service, and
message fields, plus a submit button.

#### Scenario: Form content

- **GIVEN** the page is rendered
- **WHEN** the quote form is displayed
- **THEN** it SHALL show labeled inputs for Name, Email, a Service select,
  and Message
- **AND** it SHALL show a "Submit Request" button

#### Scenario: Validation and confirmation

- **GIVEN** the quote form is displayed
- **WHEN** the user submits an invalid form
- **THEN** field errors SHALL be announced via `role="alert"` and the
  invalid fields SHALL be marked `aria-invalid`
- **WHEN** the user submits a valid form
- **THEN** a `role="status"` confirmation naming the visitor SHALL appear

### Requirement: Footer

The system SHALL render a dark footer with link columns, contact info, and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns Solutions, Resources, Company, and
  Contact Us
- **AND** it SHALL show the address "890 Solar Way, Austin, TX 78701",
  a phone number, and an email address
- **AND** it SHALL show a copyright line with Privacy Policy and Terms of
  Service links

### Requirement: Scroll reveal

The system SHALL reveal each band's content as it enters the viewport.

#### Scenario: Reveal on intersect

- **GIVEN** the static bands are rendered
- **WHEN** a `data-reveal` block first intersects the viewport
- **THEN** it SHALL transition from `translate-y-6 opacity-0` to
  `translate-y-0 opacity-100` with its authored delay
- **AND** without `IntersectionObserver` all blocks SHALL reveal
  immediately
- **AND** island-internal reveal blocks SHALL be driven by the React
  `Reveal` component, never by the page script

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Helios app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Helios — Solar Energy Template"
- **AND** the page SHALL ship light (no `dark` class in the static HTML)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/helios/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/helios/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Spec written before implementation (this file)
- [ ] Island tests at 100% coverage (Glyph, Navbar, SavingsCalculator,
      Impact, Testimonials, Faq, QuoteForm, Reveal, BackToTop)
- [ ] Build-output test asserts the exported `dist/index.html` contains
      the required sections and the Component Dock footer link
- [ ] Section order matches the reference 1:1 (navbar → hero +
      calculator → stats → services → products → impact → financing →
      process → testimonials → cta → faq → quote form → footer)
- [ ] Brand tokens in `@theme static`: green primary `#f0fdf4` →
      `#052e16` (600 `#16a34a`), amber accent `#f59e0b`, Manrope font,
      rounded-lg CTAs
- [ ] Seeded picsum product photography (3 cards, `loading="lazy"`)
- [ ] Exactly SEVEN `client:load` islands (Navbar, SavingsCalculator,
      Impact, Testimonials, Faq, QuoteForm, BackToTop); Hero, StatsBar,
      Services, Products, Financing, Process, CtaBanner and Footer are
      static `.astro`
- [ ] Static bands' scroll reveal via `Reveal.astro` + one bundled page
      script; island-internal reveals keep the React `Reveal`
- [ ] Dark-mode toggle + `dark:` variants; light ships by default
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
- [ ] `npx openspec validate --specs` passes for `template-helios`
