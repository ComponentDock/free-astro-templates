# Template: Freightly (Logistics / Freight Forwarding Landing)

## Purpose

Freightly is a single-page logistics landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Logitrans" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/freightly` recreates
https://colorlib.com/wp/template/logitrans/ (ColorLib "Logitrans" — logistics
/ freight forwarding website template).

## Design reference (replication findings)

- **Original:** ColorLib "Logitrans" — logistics / freight forwarding
  website template (source: https://colorlib.com/wp/template/logitrans/).
- **Pointer status:** the TEMPLATES.md screenshot
  (`logitrans-template-1770211309698.jpg`) was reviewed as the visual
  reference. This Astro port follows the React reference
  (`free-react-templates/apps/freightly`), section-for-section — that port
  already measured the live design and recorded every token below.
- **Section order (1:1, from the React reference):**
  1. Navbar (sticky header island): Truck tile + "Freight**ly**" wordmark →
     `#home`, five desktop links (Services → `#services`, Why Us →
     `#why-us`, Calculator → `#calculator`, Testimonials → `#testimonials`,
     Contact → `#contact`), phone `1-800-SWIFT-GO` (`tel:+180****3846`,
     `xl:flex` only), Moon/Sun dark toggle (persists `freightly-dark`), the
     blue "Get a Quote" pill (`sm:inline-flex`) → `#calculator`, hamburger
     toggling `#mobile-menu`. The header's chrome flips past `scrollY > 8`
     (bordered/blurred → plain).
  2. Hero (`id="home"`, `bg-gradient-to-b from-primary-900/90
via-primary-950 to-gray-950` with a faint 64px grid overlay): H1
     "Ship Anywhere, Anytime" ("Anytime" in a primary-400 → accent-400
     gradient), subcopy, "Explore Services →" pill → `#services`, three
     trust badges (Free tracking, Insured shipments, 24/7 support), and a
     right-side glassmorphism "Track Your Shipment" card (tracking-number
     input + "Track Package" submit that does nothing, plus an "In Transit"
     / "Est. delivery: Tomorrow, 2:00 PM" status row).
  3. Services (`id="services"`, `bg-gray-50`): eyebrow "Our Services" +
     heading "Complete Logistics Solutions" + 6 cards — Air Freight, Ocean
     Freight, Ground Transport, Warehousing, Customs Brokerage, Express
     Delivery — each with an icon tile, blurb, 3 bullets and a "Get Quote"
     link → `#calculator`.
  4. Why Choose Us (`id="why-us"`, `bg-white`): eyebrow "Why Choose Us" +
     heading "Shipping Made Simple" + 4 stat cards (On-Time Delivery 98.5%,
     Global Network 150+, Cargo Insurance 100%, 24/7 Support "Always") +
     a 2-stat row (2,847 Active Routes, 3,247 Deliveries Today).
  5. Calculator (`id="calculator"`, `bg-gray-50`, island): eyebrow
     "Instant Pricing" + heading "Calculate Your Shipping Cost" + a card
     with a destination `<select>` (8 cities), a "Shipping Speed" radio
     fieldset (Economy 7–10 days ×1, Standard 3–5 days ×1.6 with the
     "Most Popular" badge, Express 1–2 days ×2.4, Same Day Today ×3.2),
     a "Calculate Shipping Cost" submit, and — only after a valid submit —
     a `role="status"` estimate panel (`baseRate 120 × multiplier`,
     `toFixed(2)`) with "No hidden fees".
  6. Testimonials (`id="testimonials"`, `bg-white`): eyebrow
     "Testimonials" + heading "Trusted by Industry Leaders" + 3
     `<figure>` quotes (Michael Chen — VP of Operations, TechFlow Inc.;
     Sarah Martinez — Import Manager, Nordica Retail; David Okonkwo — CEO,
     AfriTrade Exports) with `&ldquo;…&rdquo;` quotes + a certification
     strip (ISO 9001 Certified, IATA Member, C-TPAT, WCA Member).
  7. CTA (no id, `bg-gradient-to-br from-primary-900 via-primary-950 to-
gray-950`, same grid overlay): "Ready to Ship?" + copy + 4 check
     bullets (Call 1-800-SWIFT-GO, Free tracking, No hidden fees, Cancel
     anytime) + "Get a Quote" pill → `#calculator` + a tel
     "Call 1-800-SWIFT-GO" outline button.
  8. Contact (`id="contact"`, `bg-gray-50`, island): eyebrow "Contact Us" +
     heading "Let's Discuss Your Shipping Needs" + 4 contact cards (Phone,
     Email `hello@freightly.com`, Headquarters `1250 Logistics Way, Suite
500` / `Chicago, IL 60601`, Business Hours `Monday–Friday` / `8:00 AM –
6:00 PM CT`) + a "Send us a message" card with a Name / Email / Message
     form whose submit blocks on per-field `role="alert"` errors and, once
     valid, swaps to a `role="status"` "Message sent!" panel that names the
     visitor.
  9. Footer (`bg-gray-950`): brand → `#home`, blurb, Services column (6
     links → `#services`), Quick Links column (Get a Quote → `#calculator`,
     Track Shipment → `#home`, Why Choose Us → `#why-us`, Testimonials →
     `#testimonials`, Contact Us → `#contact`), Contact column (4 icon
     rows), copyright "© {year} Freightly. All rights reserved." + Privacy
     Policy / Terms of Service → `#home`, Component Dock credit line.
- **Visual design:** clean modern logistics aesthetic — brand blue
  (`#3b82f6`) CTAs/links/gradient headline word over a deep navy →
  gray-950 hero and CTA gradient with a faint grid, amber (`#f59e0b`)
  badges, status green (`#00c758`) tracking chips, white / gray-50 band
  alternation, pill buttons, rounded-2xl cards, Inter-only typography.

### Design tokens (measured from the React reference's `index.css`)

- Brand primary (blue): `#eff6ff` (50) → `#172554` (950); the CTAs/links
  use primary-600 `#2563eb`, hover primary-700 `#1d4ed8`, hero gradient
  starts at primary-900 `#1e3a8a` / primary-950 `#172554`.
- Accent (amber): `#fffbeb` (50) → `#78350f` (900); accent-500 `#f59e0b`
  is the "Most Popular" badge fill, accent-400 `#fbbf24` the headline
  gradient end.
- Status green: `--color-status-500: #00c758` (tracking chips, "No hidden
  fees").
- Fonts: **"Inter"** 400–800 only, via one Google Fonts link
  (`--font-sans`).
- Section backgrounds: white ↔ `bg-gray-50` alternation with two dark
  navy→gray-950 gradient bands (hero, CTA) and a `bg-gray-950` footer;
  `dark:` variants ride Tailwind's built-in gray scale throughout.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name, anchor
links to the page's sections, a phone link, a "Get a Quote" button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Freightly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name and links to Services, Why
  Us, Calculator, Testimonials, and Contact
- **AND** it SHALL show the phone number `1-800-SWIFT-GO` as a `tel:` link,
  a "Get a Quote" button → `#calculator`, and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the choice SHALL persist to `freightly-dark` in localStorage

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered at any width
- **WHEN** the user presses the hamburger button
- **THEN** the `#mobile-menu` drawer SHALL expand (`aria-expanded`
  flips to `true`)
- **AND** activating a drawer link or the drawer CTA SHALL close it

#### Scenario: Scroll state

- **GIVEN** the page is loaded at the top
- **WHEN** the user scrolls past 8 pixels
- **THEN** the header SHALL switch from its plain state to the
  bordered/blurred state (reference `scrollY > 8` behaviour)

### Requirement: Hero section

The system SHALL render a dark gradient hero with a level-1 headline, a
primary CTA, trust badges, and a shipment-tracking card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Ship Anywhere, Anytime"
  with "Anytime" styled as a gradient word
- **AND** it SHALL show an "Explore Services" button → `#services`
- **AND** it SHALL show the trust badges "Free tracking", "Insured
  shipments", and "24/7 support"

#### Scenario: Tracking card

- **GIVEN** the hero is displayed
- **WHEN** the tracking card is inspected
- **THEN** it SHALL contain a heading "Track Your Shipment", a tracking
  number input, and a "Track Package" submit button
- **AND** submitting SHALL NOT navigate (the reference only prevents the
  default submit)

### Requirement: Services section

The system SHALL render a services section with exactly six cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain a heading "Complete Logistics Solutions"
- **AND** it SHALL show cards for Air Freight, Ocean Freight, Ground
  Transport, Warehousing, Customs Brokerage, and Express Delivery
- **AND** each card SHALL include three bullets and a "Get Quote" link →
  `#calculator`

### Requirement: Why-us section

The system SHALL render a value-proposition section with four stat cards
and a two-stat row.

#### Scenario: Why-us content

- **GIVEN** the page is rendered
- **WHEN** the why-us section (`#why-us`) is displayed
- **THEN** it SHALL contain a heading "Shipping Made Simple"
- **AND** it SHALL show cards for On-Time Delivery (98.5%), Global Network
  (150+), Cargo Insurance (100%), and 24/7 Support (Always)
- **AND** it SHALL show the stats "2,847 Active Routes" and "3,247
  Deliveries Today"

### Requirement: Shipping cost calculator

The system SHALL render an interactive shipping cost calculator whose
estimate appears only after a valid submit.

#### Scenario: Calculator controls

- **GIVEN** the calculator section (`#calculator`) is rendered
- **WHEN** the form is displayed
- **THEN** it SHALL contain a destination select with the 8 reference
  cities (defaulting to "Select destination")
- **AND** it SHALL contain the four shipping-speed radios (Economy,
  Standard, Express, Same Day) with Standard preselected and the "Most
  Popular" badge on Standard
- **AND** it SHALL contain a "Calculate Shipping Cost" submit button

#### Scenario: Estimate calculation

- **GIVEN** the calculator form is displayed
- **WHEN** the user picks a destination and submits
- **THEN** a `role="status"` panel SHALL show `Estimated Total` with
  `120 × multiplier` formatted to two decimals (Standard → `$192.00`)
- **AND** when no destination is selected the submit SHALL show no
  estimate
- **AND** before the first submit no `role="status"` panel SHALL ship in
  the SSR HTML

### Requirement: Testimonials section

The system SHALL render a testimonials section with three attributed
quotes and a certification strip.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section (`#testimonials`) is displayed
- **THEN** it SHALL contain a heading "Trusted by Industry Leaders"
- **AND** it SHALL show quotes from Michael Chen, Sarah Martinez, and
  David Okonkwo
- **AND** it SHALL show the certification chips ISO 9001 Certified, IATA
  Member, C-TPAT, and WCA Member

### Requirement: Call to action

The system SHALL render a dark gradient CTA with a headline, reassurance
bullets, and two actions.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Ready to Ship?"
- **AND** it SHALL show a "Get a Quote" button → `#calculator` and a tel
  "Call 1-800-SWIFT-GO" button
- **AND** it SHALL list the four bullets (Call 1-800-SWIFT-GO, Free
  tracking, No hidden fees, Cancel anytime)

### Requirement: Contact section

The system SHALL render a contact section with four contact cards and a
validated message form.

#### Scenario: Contact cards

- **GIVEN** the page is rendered
- **WHEN** the contact section (`#contact`) is displayed
- **THEN** it SHALL contain a heading "Let's Discuss Your Shipping Needs"
- **AND** it SHALL show the Phone, Email, Headquarters, and Business Hours
  cards with the reference values

#### Scenario: Message form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits with missing or invalid fields
- **THEN** per-field `role="alert"` errors SHALL appear (name required,
  valid email, message required) and no success state SHALL show
- **WHEN** all three fields are valid
- **THEN** the form SHALL be replaced by a `role="status"` panel reading
  "Message sent!" that thanks the visitor by name

### Requirement: Footer

The system SHALL render a footer with the brand, three link columns, a
copyright line, and the credit line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Services, Quick Links, and Contact columns
- **AND** it SHALL show the copyright line "© {year} Freightly. All rights
  reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Freightly page is built
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Freightly — Logistics Template"

#### Scenario: Static-first island policy

- **GIVEN** the page is built
- **WHEN** the shipped HTML is inspected
- **THEN** the bands (hero, services, why-us, testimonials, CTA) SHALL be
  static `.astro` markup with no shipped framework JavaScript
- **AND** only the Navbar (drawer + dark toggle + scroll state), the
  calculator (estimate), and the contact form (validation) SHALL ship as
  `client:load` React islands

#### Scenario: No photographs

- **GIVEN** the reference design is inspected
- **WHEN** the port is implemented
- **THEN** the page SHALL ship zero `<img>` elements — the design carries
  no photographs, so no placeholder service is used

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/freightly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/freightly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before implementation (this file)
      ^- [x] `npx astro check` clean for `apps/freightly` (0 errors / 0
      warnings / 0 hints)
      ^- [x] `npx eslint .` exit 0
- [x] Island tests at 100% coverage (Navbar, Calculator, Contact, Glyph) —
      `npx vitest run` green with coverage thresholds
- [x] Build-output test asserts the exported `dist/index.html` contains
      the required sections, the island SSR states and the Component Dock
      footer link
      ^- [x] `npm run build` succeeds (`apps/freightly` → `dist/index.html`)
- [x] Section order matches the reference 1:1 (navbar → hero + tracking
      card → services → why-us → calculator → testimonials → CTA →
      contact → footer)
- [x] Brand tokens in `@theme static`: blue primary `#eff6ff` → `#172554` + amber accent `#fffbeb` → `#78350f` + `--color-status-500: #00c758`;
      Inter 400–800 linked in `index.astro`
- [x] Calculator with destination select, four speed radios (Standard
      preselected, "Most Popular"), estimate only after submit,
      `role="status"` SSR-absent
- [x] Contact form with per-field `role="alert"` validation; success state
      names the visitor and does not ship in SSR
- [x] Zero `<img>` elements (the design carries no photographs); lucide
      geometries inlined via `Glyph` (islands) / `Icon.astro` (static) — no
      icon package
- [x] Dark-mode toggle + `dark:` variants on gray bands; scroll-driven
      header state
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
