# Template: Blastoff (Startup / SaaS Landing)

## Purpose

Blastoff is a single-page startup/SaaS landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Launchpad" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/blastoff` recreates
https://colorlib.com/wp/template/launchpad/ (ColorLib "Launchpad" — startup
/ dev-platform SaaS landing template).

## Design reference (replication findings)

- **Original:** ColorLib "Launchpad" — startup / dev-platform (CI/CD,
  deploy, analytics) SaaS landing template
  (source: https://colorlib.com/wp/template/launchpad/).
- **Preview URL:** https://preview.colorlib.com/theme/launchpad/ — the React
  prep re-probed it HTTP 200 (101,019 B); the port follows the React
  reference (`free-react-templates/apps/blastoff`), section-for-section.
- **Screenshot:**
  https://colorlib.com/wp/wp-content/uploads/sites/2/launchpad-template-1771943657968.jpg
- **Section order (1:1, from the React reference):**
  1. Navbar (fixed, transparent → solid on scroll) — Rocket tile +
     "Blastoff" wordmark → `#home`, ten desktop links (About → `#features`,
     Features → `#features`, How It Works → `#how-it-works`, Pricing →
     `#pricing`, Testimonials → `#testimonials`, FAQ → `#faq`,
     Integrations → `#integrations`, Blog → dead `#`, Changelog → dead `#`,
     Contact → `#contact`), Moon/Sun dark-mode toggle, "Get Early Access"
     pill → `#waitlist`, hamburger + `#mobile-menu` drawer closing on link /
     CTA click.
  2. Hero (`id="home"`): soft gradient (`from-primary-50 to-white`), badge
     "Now in Beta — 2,000+ on the waitlist" with Rocket icon, H1 "Ship
     products 10x faster" ("10x faster" in primary), blurb, two CTAs ("Join
     the Waitlist" → `#waitlist`, "See it in action" with Play icon →
     `#how-it-works`), 4-stat row (2,000+ Beta Users / 99.9% Uptime / $2.5M
     Raised / 4.9 Rating), eager seeded dashboard mockup photo.
  3. Stats band (`aria-label="Key statistics"`): animated count-up from
     zero — Active Users 2,000+ / Uptime 99.9% / Funding Raised $2.5M /
     User Rating 4.9 (1400 ms interval count-up, SSR zeroed).
  4. Features (`#features`, bg-gray-50): eyebrow pill "Features", H2
     "Everything you need to ship", 6 icon cards: CI/CD Pipeline,
     Real-time Analytics, Team Collaboration, Auto-scaling, Security First,
     Developer API.
  5. How It Works (`#how-it-works`, bg-white): eyebrow pill, H2 "From idea
     to production in minutes", 3 numbered steps 01 Connect / 02 Build /
     03 Deploy.
  6. Integrations (`#integrations`, bg-gray-50): eyebrow pill, H2 "Works
     with your favorite tools", 8 cards with "Connected" badge: GitHub,
     GitLab, Slack, AWS, Vercel, Docker, Jira, Figma.
  7. Pricing (`#pricing`, bg-white): eyebrow pill, H2 "Simple, transparent
     pricing", Monthly/Yearly `role="switch"` with "Save 20%" badge, 3
     tiers — Hobby $0/mo, Startup $49/mo ("Most Popular", primary card),
     Scale $149/mo; yearly prices 0 / 468 / 1428.
  8. Testimonials (`#testimonials`, bg-gray-50): eyebrow pill, H2 "Trusted
     by fast-moving startups", 6-slide carousel with prev/next wrap-around
     buttons and dots: Alex Rivera (CTO · NexaFlow), Priya Sharma (Head of
     Engineering · DataPulse), Jordan Kim (Lead Developer · CloudSync),
     Chris Park (CEO · QuickShip), Rebecca Stone (Founder · MedConnect),
     Ahmed Hassan (CTO · GreenRoute).
  9. FAQ (`#faq`, bg-white): eyebrow pill, H2 "Frequently Asked
     Questions", 4-question single-open accordion (first answer open on
     load).
  10. Waitlist CTA (`#waitlist`, `from-primary-600 to-primary-800`): H2
      "Ready to launch faster?", copy, "Get Early Access" button →
      `#contact`, note "Join 2,000+ developers already on the waitlist. No
      credit card required."
  11. Footer (`#contact`, bg-gray-900): Rocket tile + "Blastoff" →
      `#home`, blurb, GitHub + LinkedIn social circles, PRODUCT / RESOURCES
      / COMPANY columns, "STAY UPDATED" newsletter island (email input +
      Subscribe → confirmation), © bar + Privacy Policy / Terms of Service
      / Style Guide legal links, Component Dock credit.
- **Visual design:** light page (white / gray-50 sections) with indigo
  accents, gradient hero, gradient waitlist band, dark gray-900 footer;
  rounded-lg buttons, rounded-2xl cards, rounded-full eyebrow pills;
  class-based dark mode (`.dark` toggled on `<html>` by the navbar island).
- **Island split (behaviour vs static):** SIX `client:load` React islands —
  Navbar (drawer + dark flip + scroll variant), StatsBand (count-up),
  Pricing (billing switch), Testimonials (carousel), Faq (accordion),
  NewsletterForm (footer submit). Static `.astro` bands: Hero, Features,
  HowItWorks, Integrations, Waitlist, and the Footer shell around the
  newsletter island.

## Design tokens (from the React reference's `index.css`)

- **Primary (brand indigo):** `#eef2ff` (50) → `#e0e7ff` (100) →
  `#c7d2fe` (200) → `#a5b4fc` (300) → `#818cf8` (400) → `#6366f1` (500) →
  `#4f46e5` (600, button fill / accents) → `#4338ca` (700, hover) →
  `#3730a3` (800) → `#312e81` (900). The primary scale IS the brand color,
  matching the shared `packages/ui` primary scale for the first seven keys;
  the app re-declares 800/900 (which the shared tokens do not carry) and
  the full scale in its own `@theme` so every token ships.
- **Neutrals:** Tailwind gray scale; dark surfaces `gray-900` (footer)
  `#111827`, `gray-950` `#030712` dark sections; light sections alternate
  `white` / `gray-50`.
- **Font (one Google Fonts link):** "Manrope" (300–800) via Google Fonts.
- **Buttons:** rounded-lg — indigo primary filled with white text +
  `shadow-lg shadow-primary-600/25`, white/gray outlined secondary;
  eyebrow pills rounded-full (`bg-primary-100 px-3 py-1 text-sm
  text-primary-700`).
- **Cards:** rounded-2xl (feature cards `bg-white p-8 shadow-sm`,
  testimonial card `ring-1 ring-gray-200`).
- **Animations:** count-up interval in the StatsBand island (1400 ms,
  48 steps); class-based dark variant (`@custom-variant dark`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Blastoff", anchor links to the page's sections, a "Get Early Access" CTA,
and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Blastoff page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Blastoff" and links to
  About, Features, How It Works, Pricing, Testimonials, FAQ, Integrations,
  Blog, Changelog, and Contact
- **AND** the navbar SHALL show a "Get Early Access" button and a
  dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the choice SHALL persist to `blastoff-dark` and the toggle SHALL
  reflect the current mode

#### Scenario: Navbar ships as an island

- **GIVEN** the page is built to static HTML
- **WHEN** the exported document is inspected
- **THEN** the navbar SHALL ship as a single `client:load` React island
  (drawer + dark toggle + scroll variant are behaviour) and the page SHALL
  ship light (`class="dark"` absent) with `data-variant="transparent"`

#### Scenario: Mobile drawer

- **GIVEN** the navbar island is rendered
- **WHEN** the hamburger button is pressed
- **THEN** the `#mobile-menu` drawer SHALL open (aria-expanded true) and
  close again when a drawer link or the drawer CTA is clicked

### Requirement: Hero section

The system SHALL render a gradient hero with a badge, a headline, a blurb,
two CTAs, a dashboard image, and a stats row.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a badge "Now in Beta — 2,000+ on the waitlist"
  and a level-1 heading "Ship products 10x faster"
- **AND** it SHALL show "Join the Waitlist" and "See it in action" buttons
- **AND** it SHALL show a dashboard image and the stats 2,000+ Beta Users,
  99.9% Uptime, $2.5M Raised, and 4.9 Rating

#### Scenario: Hero photo

- **GIVEN** the hero is displayed
- **WHEN** the hero markup is inspected
- **THEN** it SHALL show one eager seeded placeholder photo
  (`picsum.photos/seed/blastoff-1/1200/675`)

### Requirement: Stats band

The system SHALL render an animated stats band with four counters,
shipping as a React island.

#### Scenario: Counters content

- **GIVEN** the page is rendered
- **WHEN** the counters band is displayed
- **THEN** it SHALL show counters for Active Users, Uptime, Funding Raised,
  and User Rating
- **AND** the counters SHALL animate from zero to their target values
  (2,000+, 99.9%, $2.5M, 4.9)

#### Scenario: Counters SSR state

- **GIVEN** the page is built to static HTML
- **WHEN** the exported document is inspected
- **THEN** the band SHALL ship as a `client:load` island whose SSR output
  shows the zeroed counters

### Requirement: Features section

The system SHALL render a features section with six feature cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything you need to ship"
- **AND** it SHALL show cards for CI/CD Pipeline, Real-time Analytics,
  Team Collaboration, Auto-scaling, Security First, and Developer API
- **AND** each card SHALL show an icon, a title, and a blurb

### Requirement: How It Works section

The system SHALL render a three-step process section.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL contain a heading "From idea to production in minutes"
- **AND** it SHALL show three numbered steps: 01 Connect, 02 Build, and
  03 Deploy, each with a title and description

### Requirement: Integrations section

The system SHALL render an integrations grid with eight connected tools.

#### Scenario: Integrations content

- **GIVEN** the page is rendered
- **WHEN** the integrations section is displayed
- **THEN** it SHALL contain a heading "Works with your favorite tools"
- **AND** it SHALL show GitHub, GitLab, Slack, AWS, Vercel, Docker, Jira,
  and Figma, each with a "Connected" badge

### Requirement: Pricing section

The system SHALL render a pricing section with a billing toggle and three
tiers, shipping as a React island.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Simple, transparent pricing"
- **AND** it SHALL show Hobby, Startup, and Scale tiers
- **AND** it SHALL show a monthly/yearly billing toggle with a "Save 20%"
  hint

#### Scenario: Billing toggle

- **GIVEN** the pricing section is displayed
- **WHEN** the user switches the billing toggle to yearly
- **THEN** the prices SHALL update to annual amounts (e.g. Startup
  $468/year) and the toggle SHALL expose `aria-checked` for its state

#### Scenario: Pricing ships as an island

- **GIVEN** the page is built to static HTML
- **WHEN** the exported document is inspected
- **THEN** the pricing section SHALL ship as a `client:load` island whose
  SSR state shows monthly prices (`$0`/`$49`/`$149`, `aria-checked="false"`)

### Requirement: Testimonials section

The system SHALL render a six-quote testimonial carousel, shipping as a
React island.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Trusted by fast-moving startups"
- **AND** it SHALL show at least one testimonial quote with the author's
  name, role, and company
- **AND** the user SHALL be able to move between slides with previous/next
  controls

#### Scenario: Carousel controls

- **GIVEN** the carousel is displayed
- **WHEN** the user presses next at the last slide (or previous at the
  first)
- **THEN** the carousel SHALL wrap around to the other end

### Requirement: FAQ section

The system SHALL render an FAQ accordion with four questions, shipping as
a React island.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show four question buttons that expand answers

#### Scenario: Single-open accordion

- **GIVEN** the FAQ is displayed
- **WHEN** the user opens a question
- **THEN** every other answer SHALL close and the trigger SHALL expose
  `aria-expanded`

#### Scenario: FAQ ships as an island

- **GIVEN** the page is built to static HTML
- **WHEN** the exported document is inspected
- **THEN** the accordion SHALL ship as a `client:load` island whose SSR
  state has the first answer open and the other three closed

### Requirement: Waitlist call to action

The system SHALL render a closing CTA on a brand gradient with a headline
and a button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the waitlist section is displayed
- **THEN** it SHALL contain a heading "Ready to launch faster?"
- **AND** it SHALL show a "Get Early Access" button and the note "Join
  2,000+ developers already on the waitlist. No credit card required."

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter signup
island, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns PRODUCT, RESOURCES, and COMPANY
- **AND** it SHALL show a newsletter signup with a Subscribe button
- **AND** it SHALL show a copyright line and legal links (Privacy Policy,
  Terms of Service, Style Guide)

#### Scenario: Newsletter confirmation

- **GIVEN** the newsletter island is rendered
- **WHEN** the user submits a valid email
- **THEN** the form SHALL be replaced by a "Thanks for subscribing"
  confirmation

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Blastoff page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Blastoff — Startup Template"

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
`apps/blastoff/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/blastoff/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Spec written before implementation (this file)
- [ ] `npx astro check` clean for `apps/blastoff` (0 errors / 0 warnings /
      0 hints)
- [ ] `npx eslint .` exit 0
- [ ] Island tests at 100% coverage (Navbar, StatsBand, Pricing,
      Testimonials, Faq, NewsletterForm, Glyph) — `npx vitest run` green
      with coverage thresholds
- [ ] Build-output test asserts the exported `dist/index.html` contains
      the required sections, the island SSR states and the Component Dock
      footer link
- [ ] `npm run build` succeeds (`apps/blastoff` → `dist/index.html`)
- [ ] Navbar island: Rocket tile + "Blastoff" wordmark, 10 anchor links
      (Blog/Changelog dead `#`), "Get Early Access" CTA, dark toggle,
      mobile drawer, transparent → solid scroll variant
- [ ] Hero: "Now in Beta" badge, two-tone H1, blurb, two CTAs, 4-stat
      row, eager seeded dashboard photo
- [ ] StatsBand island: 4 counters, SSR zeroed, 1400 ms count-up
- [ ] Features: heading + 6 icon cards
- [ ] How It Works: heading + 3 numbered steps
- [ ] Integrations: heading + 8 cards with Connected badges
- [ ] Pricing island: Monthly/Yearly switch + Hobby/Startup/Scale,
      Startup "Most Popular" primary card
- [ ] Testimonials island: 6-slide carousel with wrap-around controls
- [ ] FAQ island: 4-question accordion, first answer open on load
- [ ] Waitlist: "Ready to launch faster?" gradient CTA + note
- [ ] Footer: brand, GitHub/LinkedIn socials, 3 link columns, newsletter
      island, © bar + legal links + Component Dock credit
- [ ] Brand tokens in `@theme`: indigo `#4f46e5` scale (#eef2ff…#312e81),
      Manrope (300–800) in one Google Fonts link
- [ ] Placeholder images via `picsum.photos/seed/blastoff-<n>/<w>/<h>`;
      icons from lucide geometry (brand icons as inline SVG)
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
