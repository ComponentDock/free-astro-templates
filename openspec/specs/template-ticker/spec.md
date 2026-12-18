# Template: Ticker (Trading Education Template)

## Purpose

Ticker is a single-page trading education landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/ticker` in
free-react-templates (the "Financeflow" ColorLib free template — see
TEMPLATES.md, THREE copies: lines 145, 1833, 2997; mark ONLY the first
`[x]`, duplicates stay `[ ]`), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript +
React islands only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Financeflow" — trading education template
  (source: https://colorlib.com/wp/template/financeflow/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/ticker`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` components + two React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/financeflow/ and the TEMPLATES.md
  screenshot (`financeflow-template-1770211224122.jpg`).

**Pointer status — live reference re-probed at Astro prep time
(2026-12-18):** `https://preview.colorlib.com/theme/financeflow/`
answers **HTTP 200**, 173,497 B `text/html`; its stylesheet
`https://preview.colorlib.com/theme/financeflow/_astro/Base.KX0sDdux.css`
is **55,018 B**, sha256
`e5b4aa3bf2e47456e0924e08ef479498cfe83b0a1cc354626c67aa76aac81f8f`
— byte-identical to the hash the React prep recorded — carrying 6 of the
20 hex tokens recorded below (`#DE3B3D` ×1, `#030304` ×1, `#EEF2F7` ×1,
`#6D7277` ×1, `#191B1D` ×1, `#08090A` ×1) plus the `Sora` and
`JetBrains Mono` families (`font-display` / `font-mono` custom
properties); the amber primary scale (`#CC7800` … `#713408`), the
success green and the blue-tinted gray ramp are absent from the live
sheet, exactly as the React prep recorded. The React app was built from
the Cloudflare Pages mirror's tokens before that mirror went away, so
this port follows the React app 1:1 (as the React spec instructs).

- **Section order (1:1, from the React reference):** `header` band =
  TickerBar (static `.astro`: `border-y border-gray-200 bg-gray-100
dark:border-gray-800 dark:bg-gray-900` strip, `role="list"`
  aria-label "Live market prices", the six price items BTC / ETH / SPY /
  EUR/USD / XAU/USD / TSLA rendered twice for the seamless
  `ticker-animate` CSS marquee — symbol in `text-gray-600
dark:text-gray-400`, price in `text-gray-900 dark:text-white`, change
  green `text-success-500 dark:text-success-400` or red
  `text-danger-500` in JetBrains Mono) + Navbar island (client:load)
  inside `<header class="sticky top-0 z-50">` → main = Hero
  (`section#home`: two-column — left: pulsing-dot badge "1,247 traders
  online now", h1 "Learn to Trade from" + gold-gradient span
  "Millionaire Mentors", sub-paragraph (50,000+ students), "Start
  Trading" gradient ButtonLink with ArrowRight + "Meet Our Mentors"
  outline ButtonLink → `#mentors`, the four-avatar stack + 5 Stars +
  "4.9/5 from 2,847 traders"; right: glass "Live Portfolio" card —
  Total Balance **$124,723.45** in mono, "+18.2% all time" pill, upward
  green SVG line chart (polyline + gradient-fill polygon), "BTC Long
  +12.4% just now" pill with TrendingUp, inner 3-col stats strip 156
  Traders / 73% Win Rate / 2.4 Profit Factor) → StatsStrip (`border-y`,
  156 / 73% / 2.4 with the three captions) → Markets (`#markets`:
  "Choose Your Market" + 8 cards — Cryptocurrency, Stock Trading,
  Forex, Options Trading, Prediction Markets, Technical Analysis, Risk
  Management, Algorithmic Trading — each with an `Icon.astro` chip,
  description and "Learn more" → `#courses`) → Courses (`#courses`:
  "Master the Markets" + 5 cards with seeded `ticker-1…5/800/450`
  lazy thumbnails, level chip with Play glyph, instructor · students,
  5 Stars + rating, price + "Enroll") → Mentors (`#mentors`:
  "Learn from Millionaire Traders" + 4 cards — Alex Krieger, Sarah
  Chen, Marcus Williams, Elena Kowalski — round seeded `ticker-11…14/
200/200` lazy avatars, role, bio, green record pill, three social
  links) → Testimonials (`#testimonials`: "Traders Who Changed Their
  Lives" + 3 `figure`/`blockquote` cards with Quote glyph, 5 Stars,
  round seeded `ticker-15…17/200/200` lazy avatars) → Pricing
  (`#pricing`: "Invest in Your Trading Future" + Free $0 / Trader $79
  (featured, "Most Popular" gradient badge) / Elite $149 cards with
  Check feature lists and resolved ButtonLink sets + the dashed "Need a
  Custom Solution?" card with "Contact Sales") → Faq island
  (client:load, `#faq`: "FAQ" pill, "Common" + gold-gradient
  "Questions" h2, sub, eight-question accordion — none open first,
  `aria-expanded`, ChevronDown rotates 180°) → CtaBanner (`#cta`:
  "Ready to Start Your Trading Journey?" + sub + "Start Trading"
  gradient ButtonLink with ArrowRight) → Footer (static: brand block
  — CandlestickChart tile + "Ticker" wordmark → `#home` + blurb + three
  socials; Markets / Popular Courses / Company / Legal columns all
  → `#home`; copyright "© 2026 Ticker. All rights reserved.", the
  trading-risk disclaimer, and the `More templates at{' '}` Component
  Dock credit → `https://www.componentdock.com/`).
- **Recreation decisions (carried from the React spec):** brand
  wordmark "Ticker" (lucide `CandlestickChart`) instead of the demo's
  own brand; copy keeps the same _kind_ of content. Photos → seeded
  picsum (`picsum.photos/seed/ticker-<n>/<w>/<h>`). Icons → lucide
  v1.48.0 geometries inlined (islands via `Glyph.tsx`, static bands via
  `Icon.astro`), brand socials via `BrandIcon.astro` filled paths. The
  demo's multi-page routes collapse to single-page anchors.
- **Design tokens (from the React port's `index.css`, re-probed live
  above):** amber/orange primary `--color-primary-300 #ebb25f` →
  `--color-primary-800 #713408` (500 `#cc7800` brand / gradient start,
  600 `#ab5900` gradient end, 700 `#8f4700` gold-gradient end),
  success `400 #2ecb84 / 500 #1c985a / 600 #1e7f4e`, danger
  `500 #de3b3d`, surfaces `paper #f6f9fc / ink #08090a / night
#030304`; fonts **Sora** (`--font-display`), **Inter**
  (`--font-sans`), **JetBrains Mono** (`--font-mono`) in ONE Google
  Fonts link (`family=Inter:wght@400;500;600;700&family=JetBrains+Mono:
wght@400;500;600&family=Sora:wght@500;600;700;800&display=swap`, raw
  `&`) + 2 preconnects; `.gold-gradient` headline accents ship as
  `bg-gradient-to-br from-primary-500 to-primary-700 bg-clip-text
text-transparent` utilities; `.ticker-animate` marquee keyframes
  (32s linear infinite, content row doubled and translated -50%);
  **dark is the DEFAULT** — `<html lang="en" class="dark">`, the
  Navbar island toggles `.dark` and persists `ticker-theme` in
  `localStorage`.
- **Shared components:** `packages/ui` ButtonLink/Button/Badge/Card/cn
  are React-only helpers — the islands import them, static `.astro`
  anchors ship the identical class sets resolved with the repo's real
  `tailwind-merge` (computed before authoring, asserted verbatim in the
  build test).

Ticker lives in `apps/ticker`.

## Requirements

### Requirement: Ticker bar

The system SHALL render a scrolling ticker strip above the header with
live market prices in monospace font.

#### Scenario: Ticker content

- **GIVEN** the Ticker page is rendered
- **WHEN** the page loads
- **THEN** a ticker bar SHALL be visible at the very top with at least
  six market items (BTC, ETH, SPY, EUR/USD, XAU/USD, TSLA)
- **AND** each item SHALL show a symbol, a price and a change percentage
  in JetBrains Mono
- **AND** positive changes SHALL be green and negative changes red
- **AND** the items SHALL be duplicated so the CSS marquee loops
  seamlessly

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar (React island,
`client:load`) with the brand wordmark, section links, a "Sign in" link,
a "Start Trading" button, a dark-mode toggle and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Ticker page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the wordmark "Ticker" on the left
- **AND** SHALL show links for Courses, Mentors, Markets, Pricing and
  About
- **AND** SHALL show a "Sign in" link and a gradient "Start Trading"
  button on the right

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a collapsible drawer SHALL show the same nav links and CTAs
- **AND** the toggle SHALL expose the menu state via aria-expanded

### Requirement: Hero section

The system SHALL render a two-column hero with a headline,
sub-paragraph, CTAs, social proof and a "Live Portfolio" glass card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the headline "Learn to Trade from Millionaire
  Mentors" with "Millionaire Mentors" in the gold gradient text
- **AND** SHALL show the sub-paragraph about joining 50,000+ students
- **AND** SHALL show a "Start Trading" gradient button and an outline
  secondary button
- **AND** SHALL show the "1,247 traders online now" badge and "4.9/5
  from 2,847 traders" social proof

#### Scenario: Live Portfolio card

- **GIVEN** the hero is displayed
- **WHEN** the portfolio card is visible
- **THEN** it SHALL show the title "Live Portfolio" with a "Total
  Balance" amount
- **AND** SHALL show an upward green line chart and a "BTC Long +12.4%"
  notification
- **AND** SHALL show three stats: 156 Traders, 73% Win Rate, 2.4 Profit
  Factor

### Requirement: Stats strip

The system SHALL render a stats strip between the hero and markets
section with three statistics.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats strip is displayed
- **THEN** it SHALL show the three figures 156 / 73% / 2.4
- **AND** SHALL show the captions "Combined profits from our trading
  community", "Across all verified student trades" and "Learning and
  trading with us daily"

### Requirement: Markets section

The system SHALL render a "Choose Your Market" section with eight market
category cards.

#### Scenario: Markets content

- **GIVEN** the page is rendered
- **WHEN** the markets section is displayed
- **THEN** it SHALL show the heading "Choose Your Market"
- **AND** SHALL show eight cards: Cryptocurrency, Stock Trading, Forex,
  Options Trading, Prediction Markets, Technical Analysis, Risk
  Management and Algorithmic Trading
- **AND** each card SHALL show a description and a "Learn more" link

### Requirement: Courses section

The system SHALL render a "Master the Markets" section with five course
cards, each with a price, rating and student count.

#### Scenario: Courses content

- **GIVEN** the page is rendered
- **WHEN** the courses section is displayed
- **THEN** it SHALL show the heading "Master the Markets"
- **AND** SHALL show five courses: Crypto Trading Masterclass, Day
  Trading Stocks, Options Trading: The Wheel Strategy, Algorithmic
  Trading with Python and Technical Analysis: Complete Price Action
- **AND** each card SHALL show a price, rating and student count

### Requirement: Mentors section

The system SHALL render a "Learn from Millionaire Traders" section with
four mentor cards.

#### Scenario: Mentors content

- **GIVEN** the page is rendered
- **WHEN** the mentors section is displayed
- **THEN** it SHALL show the heading "Learn from Millionaire Traders"
- **AND** SHALL show four mentors: Alex Krieger, Sarah Chen, Marcus
  Williams and Elena Kowalski
- **AND** each card SHALL show a round avatar, role and track record

### Requirement: Testimonials section

The system SHALL render a "Traders Who Changed Their Lives" section with
testimonial cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Traders Who Changed Their Lives"
- **AND** SHALL show at least three testimonials with round avatar
  images

### Requirement: Pricing section

The system SHALL render an "Invest in Your Trading Future" section with
three plan cards and a custom-solution card.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Invest in Your Trading Future"
- **AND** SHALL show three plans: Free ($0), Trader ($79) and Elite
  ($149)
- **AND** the Trader plan SHALL be highlighted as the popular option
- **AND** SHALL show a "Need a Custom Solution?" enterprise card

### Requirement: FAQ section

The system SHALL render a "Common Questions" accordion (React island,
`client:load`) with at least eight questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show the heading "Common Questions" with "Questions"
  in the gold gradient text
- **AND** SHALL show at least eight questions including "Do I need any
  prior trading experience?" and "Do you guarantee profits or specific
  returns?"

#### Scenario: Accordion interaction

- **GIVEN** an FAQ item is closed
- **WHEN** the user clicks the question
- **THEN** the answer SHALL expand and the chevron SHALL rotate
- **AND** clicking again SHALL collapse the answer

### Requirement: CTA banner

The system SHALL render a final "Ready to Start Your Trading Journey?"
CTA section with a Start Trading button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL show the headline "Ready to Start Your Trading
  Journey?"
- **AND** SHALL show a large "Start Trading" gradient button

### Requirement: Footer

The system SHALL render a footer with a brand blurb, four link columns,
a disclaimer and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand blurb and logo
- **AND** SHALL show Markets links (Cryptocurrency, Stock Trading,
  Forex, Options Trading, Prediction Markets)
- **AND** SHALL show Popular Courses links (Crypto Trading, Day Trading
  Stocks, Options Strategy, Algo Trading, Prediction Markets)
- **AND** SHALL show Company links (About, Mentors, Careers, Contact)
- **AND** SHALL show Legal links (Terms of Service, Privacy Policy,
  Disclaimer)
- **AND** SHALL show a copyright line and a trading-risk disclaimer

### Requirement: Dark mode

The system SHALL ship with dark mode as the DEFAULT (`class="dark"` on
the document root) and SHALL support a toggle that persists the choice.

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the theme toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the choice SHALL persist via localStorage (`ticker-theme`)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner, a
main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Ticker page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the ticker bar and Navbar in the
  banner landmark, all sections in the main landmark, and the Footer in
  the contentinfo landmark
- **AND** the document title SHALL be "Ticker — Trading Education
  Template"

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
under `apps/ticker/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/ticker/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before any implementation (this file)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] TickerBar — six mono price items duplicated for the `ticker-animate` marquee, green/red changes (static)
- [x] Navbar — CandlestickChart tile + "Ticker" wordmark, five links, "Sign in" + gradient "Start Trading", persisted dark toggle (dark default), mobile drawer with aria-expanded (island, `client:load`)
- [x] Hero — "Learn to Trade from Millionaire Mentors" (gold gradient span), sub, gradient CTA + outline CTA, live badge, avatar rating row; "Live Portfolio" glass card with balance, green chart, BTC notification, 156/73%/2.4 stats (static)
- [x] Stats strip — 156 / 73% / 2.4 with the three captions (static)
- [x] Markets — "Choose Your Market" — 8 category cards with icon chips, descriptions, "Learn more" (static)
- [x] Courses — "Master the Markets" — 5 cards with seeded lazy thumbnails, price/rating/students (static)
- [x] Mentors — "Learn from Millionaire Traders" — 4 cards (Krieger, Chen, Williams, Kowalski) with roles, record pills, socials (static)
- [x] Testimonials — "Traders Who Changed Their Lives" — 3 figure/blockquote cards with round seeded lazy avatars (static)
- [x] Pricing — "Invest in Your Trading Future" — Free/Trader/Elite + "Need a Custom Solution?" card, Trader highlighted, resolved ButtonLink sets (static)
- [x] FAQ — "Common Questions" accordion — 8 Q&As, chevron rotation, expand/collapse (island, `client:load`)
- [x] CTA — "Ready to Start Your Trading Journey?" + large gradient button (static)
- [x] Footer — blurb, Markets/Popular Courses/Company/Legal columns, disclaimer, copyright, Component Dock credit (static)
- [x] Dark mode default ON (`<html class="dark">`), toggle persists via localStorage (`ticker-theme`), restores on load, ships dark (no stored preference → default)
- [x] Placeholder images via seeded picsum (`seed/ticker-<n>/<w>/<h>`), `loading="lazy"` on course/mentor/testimonial/hero-avatar photos
- [x] Page composition — header/main/footer landmarks, title "Ticker — Trading Education Template", exactly 2 islands (Navbar, Faq)
- [x] Tokens — amber primary ramp, success/danger, Sora + Inter + JetBrains Mono, `.ticker-animate` marquee keyframes, class-based dark variant ship in the built CSS
- [x] No copied assets; brand amber `#cc7800` → `#ab5900` gradient in `@theme`/utilities
