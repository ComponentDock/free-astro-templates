# Template: Tradewell (Fintech / SaaS Landing)

## Purpose

Tradewell is a single-page investing/trading platform landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Investpro" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/tradewell` recreates
https://colorlib.com/wp/template/investpro/ (ColorLib "Investpro" — fintech /
investing platform template).

## Design reference (replication findings)

- **Original:** ColorLib "Investpro" — fintech / SaaS investing template
  (source: https://colorlib.com/wp/template/investpro/).
- **Preview URL:** https://preview.colorlib.com/theme/investpro/ — re-probed
  at Astro prep (2026-12-19): **HTTP 200**, 141,653 B `text/html` — the exact
  byte size the React prep recorded. The port follows the React reference
  (`free-react-templates/apps/tradewell`), which was built from the
  Cloudflare Pages mirror's tokens before that mirror went NXDOMAIN.
- **Screenshot:** https://colorlib.com/wp/wp-content/uploads/sites/2/investpro-template-1770211264537.jpg
- **Section order (1:1, from the React reference):**
  1. Ticker bar — scrolling market quotes (SPY $587.42 +0.72%, QQQ $518.91
     +1.54%, BTC $104,892 +2.28%, ETH $3,342 −1.33%, AAPL $227.63 +1.39%,
     TSLA $424.07 −2.06%, NVDA $137.71 +4.11%, DIA $437.89 +0.36%, looping).
  2. Navbar (sticky) — CandlestickChart tile + "Tradewell" wordmark, links
     Invest / Markets / Pricing / Learn / About, live "Markets Open" status
     pill, "Log in" link, "Get Started" gradient button, dark-mode toggle.
  3. Hero (`id="home"`): "Invest Smarter, Trade Better" + "$0 Commission
     Trading" pill + subtext + "Start Investing" / "Watch Demo" buttons +
     avatar stack + 5 stars "4.9/5 from 50K+ reviews" + portfolio mockup
     card ($47,382.54, line chart, 4 holdings) + two floating notifications.
  4. Stats strip — 4 cards: 12M+ Active Investors, $180B+ Assets Under
     Custody, 5M+ Trades Executed Daily, 50+ Countries Supported.
  5. Features (`id="invest"`): "Everything You Need to Invest Confidently" —
     8 cards (Commission-Free Trading, Fractional Shares, Instant Deposits,
     Professional Research, Award-Winning App, Bank-Level Security,
     Developer API, Tax Optimization).
  6. Markets (`id="markets"`): "Trade Multiple Asset Classes" — 6 cards
     (Stocks, ETFs, Crypto, Options, Bonds, Futures).
  7. Security: dark navy band (`bg-primary-950`) "Your Assets Are Protected
     & Secure" — 6 cards (SIPC Protected, FDIC Insured Cash, 256-bit
     Encryption, Two-Factor Auth, SEC Registered, 24/7 Monitoring).
  8. Pricing (`id="pricing"`): "Simple, Transparent Pricing" — Monthly /
     Yearly switch (Save 20%) + 3 tiers (Basic $0, Pro $9.99/$7.99, Premium
     $29.99/$23.99) with feature lists; Pro highlighted "Most Popular".
  9. Testimonials: "Loved by 12 Million+ Investors" — 6 quote figures with
     star ratings and metric chips (+47%, 500+, 200+, $85K, $3,200, 68%).
  10. FAQ (`id="faq"`): "Frequently Asked Questions" — 8-question
      accordion (all closed on load).
  11. CTA: "Ready to Start Building Wealth?" gradient card + "Get Started
      Free" / "View Pricing" + 3 trust bullets.
  12. Footer: brand blurb, phone/email/address, 4 socials, Products /
      Company / Resources columns, © 2026 bar + legal links + Component Dock
      credit.
- **Visual design:** light SaaS/fintech aesthetic — near-white surfaces with
  a faint grid overlay in the hero, vibrant blue primary, green accent for
  gains, red danger for losses, JetBrains Mono for all numbers, rounded-xl
  cards, gradient CTAs with a colored glow shadow.

## Design tokens (from the React reference's `index.css`, measured from the

original stylesheet)

- **Primary (brand blue, hue 250):** `#dbe3fb` (100) → `#2f6af0` (500,
  gradient start / brand fill) → `#2452d0` (600, gradient end / hover base)
  → `#0c1530` (950, the dark navy Security band).
- **Accent (green, gains):** `#ccf8e6` (100) → `#1cb87a` (500) →
  `#159564` (600) → `#0b422e` (900).
- **Danger (red, losses):** `#fbdcd6` (100) → `#d93a2b` (500) →
  `#8f2820` (700).
- **Fonts (one Google Fonts link):** "Plus Jakarta Sans" (display headings),
  "Inter" (body), "JetBrains Mono" (ticker + all numbers).
- **Buttons:** `linear-gradient(135deg, primary-500, primary-600)`,
  `rounded-xl`, glow `shadow-[0_4px_20px_-4px] shadow-primary-500/40`,
  hover shifts to 400→500.
- **Neutrals:** Tailwind gray scale; sections alternate `white` /
  `gray-50`; dark mode flips to `gray-900` / `gray-950`.
- **Animations:** `--animate-ticker` (40s marquee, content duplicated and
  translated -50%), `--animate-pulse-live` (status dot), `--animate-float` /
  `-delayed` (the two hero notification cards).

## Requirements

### Requirement: Market ticker

The system SHALL render a scrolling ticker bar at the top of the page with
stock symbols, prices, and percentage changes.

#### Scenario: Ticker content

- **GIVEN** the Tradewell page is rendered
- **WHEN** the page loads
- **THEN** the ticker SHALL show at least four stock symbols with prices
- **AND** each quote SHALL show a percentage change styled green for gains
  and red for losses

#### Scenario: Ticker animation

- **GIVEN** the ticker is rendered
- **WHEN** the page is displayed
- **THEN** the ticker content SHALL be duplicated for a seamless marquee
  loop

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name,
anchor links, a status indicator, a call-to-action, and a dark-mode toggle.

#### Scenario: Navbar content

- **GIVEN** the Tradewell page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Tradewell" and links to
  Invest, Markets, Pricing, Learn, and About
- **AND** the navbar SHALL show a "Markets Open" status pill, a "Log in"
  link, a "Get Started" button, and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode after a reload
  (persisted to `tradewell-theme`)

#### Scenario: Navbar ships as an island

- **GIVEN** the page is built to static HTML
- **WHEN** the exported document is inspected
- **THEN** the navbar SHALL ship as a single `client:load` React island
  (mobile drawer + dark toggle are behaviour) and the page SHALL ship light
  (`class="dark"` absent)

#### Scenario: Mobile drawer

- **GIVEN** the navbar island is rendered
- **WHEN** the hamburger button is pressed
- **THEN** the `#mobile-menu` drawer SHALL open (aria-expanded true) and
  close again when a drawer link or the drawer CTA is clicked

### Requirement: Hero section

The system SHALL render a split hero with a headline, badge, call-to-action
buttons, social proof, and a portfolio mockup.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Invest Smarter, Trade Better"
- **AND** it SHALL show a "$0 Commission Trading" badge, a "Start Investing"
  button, and a "Watch Demo" button

#### Scenario: Hero social proof

- **GIVEN** the hero is displayed
- **WHEN** the user views the social proof row
- **THEN** it SHALL show a rating of "4.9/5" with review count

#### Scenario: Hero mockup

- **GIVEN** the hero is displayed
- **WHEN** the portfolio mockup is rendered
- **THEN** it SHALL show a portfolio value, a chart, and at least three
  holdings with percentage gains

### Requirement: Stats section

The system SHALL render a row of four stat cards beneath the hero.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats section is displayed
- **THEN** it SHALL show "12M+ Active Investors" and "$180B+ Assets Under
  Custody" cards
- **AND** it SHALL show "5M+ Trades Executed Daily" and "50+ Countries
  Supported" cards

### Requirement: Features section

The system SHALL render a features section with eight feature cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything You Need to Invest
  Confidently"
- **AND** it SHALL show cards for Commission-Free Trading, Fractional
  Shares, and Instant Deposits

### Requirement: Markets section

The system SHALL render a markets section with six asset-class cards.

#### Scenario: Markets content

- **GIVEN** the page is rendered
- **WHEN** the markets section is displayed
- **THEN** it SHALL contain a heading "Trade Multiple Asset Classes"
- **AND** it SHALL show cards for Stocks, ETFs, and Crypto

### Requirement: Security section

The system SHALL render a dark navy security section with six protection
cards.

#### Scenario: Security content

- **GIVEN** the page is rendered
- **WHEN** the security section is displayed
- **THEN** it SHALL contain a heading "Your Assets Are Protected & Secure"
- **AND** it SHALL show cards for SIPC Protected, FDIC Insured Cash, and
  256-bit Encryption

### Requirement: Pricing section

The system SHALL render a pricing section with three tiers and a
monthly/yearly billing switch.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Simple, Transparent Pricing"
- **AND** it SHALL show Basic, Pro, and Premium tiers with feature lists
- **AND** the Pro tier SHALL be highlighted as "Most Popular"

#### Scenario: Billing switch

- **GIVEN** the pricing section is displayed
- **WHEN** the user presses the billing switch (role="switch")
- **THEN** the prices SHALL flip between the monthly and yearly values
- **AND** the switch SHALL expose `aria-checked` for its current state

#### Scenario: Pricing ships as an island

- **GIVEN** the page is built to static HTML
- **WHEN** the exported document is inspected
- **THEN** the pricing section SHALL ship as a `client:load` React island
  whose SSR state shows the monthly prices

### Requirement: Testimonials section

The system SHALL render a testimonials section with at least three quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Loved by 12 Million+ Investors"
- **AND** it SHALL show at least three testimonial quotes with metrics

### Requirement: FAQ section

The system SHALL render an FAQ accordion with eight questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show at least three question buttons that expand answers

#### Scenario: FAQ ships as an island

- **GIVEN** the page is built to static HTML
- **WHEN** the exported document is inspected
- **THEN** the accordion SHALL ship as a `client:load` React island whose
  SSR state has every answer closed (the reference's default)

### Requirement: Call to action

The system SHALL render a closing CTA with a headline and pricing buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Ready to Start Building Wealth?"
- **AND** it SHALL show a "Get Started Free" button

### Requirement: Footer

The system SHALL render a footer with contact rows, social links, link
columns, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Products, Company, and Resources link columns
- **AND** it SHALL show a copyright line "© 2026 Tradewell. All rights
  reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Tradewell page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the ticker bar and Navbar in the banner
  landmark, all sections in the main landmark, and the Footer in the
  contentinfo landmark
- **AND** the document title SHALL be "Tradewell — Investing Template"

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
`apps/tradewell/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/tradewell/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before implementation (this file)
- [x] `npx astro check` clean for `apps/tradewell` (0 errors / 0 warnings /
      0 hints)
- [x] `npx eslint .` exit 0
- [x] Island tests at 100% coverage (Navbar, Pricing, Faq, Glyph) —
      `npx vitest run` green with coverage thresholds
- [x] Build-output test asserts the exported `dist/index.html` contains the
      required sections, the island SSR states and the Component Dock footer
      link
- [x] `npm run build` succeeds (`apps/tradewell` → `dist/index.html`)
- [x] Navbar island: "Tradewell" logo, 5 anchor links, "Markets Open" pill,
      "Log in" link, "Get Started" CTA, dark-mode toggle, mobile drawer
- [x] Ticker: 8 quotes ×2 (marquee), green gains / red losses
- [x] Hero: badge, H1 with blue accent phrase, subtext, both CTAs, avatar
      stack + 4.9/5 rating, portfolio mockup with chart + 4 holdings, two
      floating notification cards
- [x] Stats: 4 cards (12M+, $180B+, 5M+, 50+)
- [x] Features: "Everything You Need to Invest Confidently" + 8 cards
- [x] Markets: "Trade Multiple Asset Classes" + 6 cards
- [x] Security: dark navy band + 6 protection cards
- [x] Pricing island: Monthly/Yearly switch + 3 tiers, Pro highlighted
- [x] Testimonials: 6 figures with stars and metric chips
- [x] FAQ island: 8-question accordion, all closed on load
- [x] CTA: gradient card + Get Started Free / View Pricing + 3 bullets
- [x] Footer: contact rows, 4 socials, 3 link columns, © bar + Component
      Dock credit
- [x] Brand tokens in `@theme static`: blue `#2f6af0` scale, green
      `#1cb87a`, red `#d93a2b`, Plus Jakarta Sans + Inter + JetBrains Mono
- [x] Placeholder images via `picsum.photos/seed/tradewell-<n>/<w>/<h>`;
      icons from lucide geometry (brand icons as inline SVG)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
