# Template: Vaultly (AI Financial Advisor Template)

## Purpose

Vaultly is a single-page AI financial advisor landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Wealthwise" website template design
(source: https://colorlib.com/wp/template/wealthwise/), built under a
DIFFERENT name (Vaultly — evokes "vault", fitting a fintech brand) per the
monorepo naming mandate (never reuse the ColorLib source name), with the
monorepo stack: Astro (static output, no server adapter) + Tailwind CSS 4 +
TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/vaultly` recreates
https://colorlib.com/wp/template/wealthwise/ (ColorLib "Wealthwise" — free
financial advisor website template). The primary implementation reference is
the finished React port `free-react-templates/apps/vaultly`, ported
section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Wealthwise" — free financial advisor website
  template; the source demo's internal brand is "Wealthwise"; the recreation
  brands itself **Vaultly** instead (the React reference already made this
  rename and kept the demo's AI-advisor content — an AI chat mockup, a
  Finley assistant persona, an SEC-registered-advisor footer note), keeping
  the same section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/vaultly`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette from the live demo's
  stylesheet. The TEMPLATES.md screenshot (`wealthwise-template-…jpg`) is
  the visual reference.
- **No photography:** the reference authors zero `<img>` elements — the hero
  right column is a pure-CSS AI chat card, the dashboard is CSS bars, the
  testimonial avatars are gradient initials. No seeded photos ship.
- **Section order (1:1, from the React reference):**
  1. Header (island): fixed translucent `header` (`fixed left-0 right-0
     top-0 z-50 border-b bg-white/80 backdrop-blur-lg`) — Bot mark in a
     purple→teal gradient tile + "Finley" wordmark → `#home`; four desktop
     links (`hidden lg:flex`): Features / How It Works / Pricing / About;
     right cluster: dark-mode toggle (`aria-label="Toggle dark mode"`,
     LIGHT by default — the stored value `'dark'` opts in, persisted under
     the `theme` key), a `Log In` link (`href="#"`), the purple "Get
     Started Free" button (`ButtonLink` → `#pricing`); mobile: the
     `lg:hidden` hamburger with the `#mobile-menu` drawer (the same four
     links + Log In + CTA, closing on link click or Escape,
     `aria-expanded`/`aria-controls` on the button).
  2. Hero (`#home`, static): a blurred purple glow blob; left column:
     ping-dot badge "AI-Powered Financial Planning", H1 "Your Personal
     **AI Financial Advisor**" (the second line is a
     `from-primary-600 to-secondary-500` gradient-clip span), the 24/7
     guidance blurb, two CTAs ("Start Free Trial" + arrow → `#pricing`,
     "See How It Works" outline → `#how-it-works`), the 3-stat row
     ($2.5B+ Assets Advised / 150K+ Happy Users / 4.9/5 App Rating, mono
     numerals); right column: the AI chat preview card (Bot avatar with a
     teal online dot, "Finley / Online • Ready to help" header, a user
     bubble about a $50,000 house down payment, the assistant's reply with
     the $1,389/month figure, two suggestion chips, and a message input
     row with a purple Send button — the input is a static mockup exactly
     as in the reference: no handler, no state).
  3. Features (`#features`, static): `bg-gray-50` band, eyebrow
     "Features", H2 "Everything You Need to Build Wealth", sub; 6 cards
     (purple icon chip, title, description): 24/7 AI Advisor (Bot),
     Smart Portfolio Management (TrendingUp), Goal-Based Planning (Target),
     Bank-Level Security (ShieldCheck), Tax Optimization (Receipt),
     Proactive Alerts (Bell).
  4. How It Works (`#how-it-works`, static): H2 "Get Started in Minutes",
     sub; 4 step cards (gradient icon chip, mono "Step N", title,
     description) — Connect Your Accounts (Link2), Tell Finley Your Goals
     (Target), Get Your Personalized Plan (Sparkles), Automate & Grow
     (LineChart) — plus a centered purple "Start Your Free Trial" CTA →
     `#pricing`.
  5. Dashboard (`#dashboard`, static): H2 "Your Complete Financial
     Picture", sub; a browser-style card with the LayoutDashboard header
     "Finley Dashboard", three tab buttons (`aria-pressed` — the FIRST tab
     is active and the buttons carry NO handler in the reference, so they
     ship as static markup), the Total Net Worth panel ($127,450.32,
     +24.5% teal pill, "Across 7 connected accounts" with a Wallet icon, a
     12-bar mini chart where the last three bars use the gradient fill),
     and the Recent Activity list (Portfolio Rebalanced +$4,250.00, VTI
     Dividend +$128.40).
  6. Testimonials (`#testimonials`, static): H2 "Loved by 150,000+
     Users", sub; 3 cards (5 amber stars with `aria-label="5 out of 5
     stars"`, quote with curly quotes, gradient initials avatar) — Sarah
     Chen (Small Business Owner), Marcus Johnson (Software Engineer),
     Emily Rodriguez (First-Time Homebuyer).
  7. Pricing (`#pricing`, static): H2 "Simple, Transparent Pricing", sub;
     3 plans — Free $0 (Free forever), Plus $12/month (MOST POPULAR:
     purple border + ring + badge), Premium $29/month — each with a Check
     list (4/5/5 features) and a `ButtonLink href="#"` CTA (Get Started /
     Start Free Trial / Talk to Sales).
  8. FAQ (`#faq`, ISLAND): H2 "Frequently Asked Questions", sub; 6
     accordion items (`aria-expanded` + `aria-controls="faq-answer-N"`,
     all CLOSED on load — `openIndex` starts `null`, one open at a time,
     re-click collapses; the answer only renders while open and the panel
     animates through `grid-rows-[1fr]`/`grid-rows-[0fr]`); the rotating
     ChevronDown; footer line "Still have questions? Contact support" →
     `#contact`.
  9. CTA band (`#contact`, static): `from-primary-600 to-primary-800`
     gradient with two glow blobs, H2 "Ready to Take Control of Your
     Finances?", the 150,000+ blurb, two CTAs (white "Start Free Trial" +
     arrow → `#pricing`, outline "Talk to Sales" → `#`), the 30-day trial
     line.
  10. Footer (static): brand block (Bot tile + "Finley" → `#home`, the
      advisor blurb, the SEC-registration risk note), four link columns
      (Product / Company / Resources / Legal — 4 `href="#"` links each),
      `© 2026 Finley. All rights reserved.`, and the Component Dock
      credit.
- **Palette (`@theme static`, from the React reference's `@theme`):**
  primary purple 50–950 (500 `#7a5cf5`, 600 `#6d49f4` buttons/logo/
  gradient start, 700 `#5b3ee0` hover, 800 `#260c66`, 900 `#11023a`,
  950 `#0b0324`) + secondary teal (100 `#ccf2ef`, 300 `#33b3a9`, 500
  `#00978a`, 700 `#00756a`, 900 `#00322d`) — the shared indigo primary
  is fully re-declared away.
- **Type:** Inter 400–700 (body), Plus Jakarta Sans 500–800
  (`font-display`), JetBrains Mono 400–500 (`font-mono` for figures) in
  one Google Fonts link.
- **Interactivity split:** exactly TWO `client:load` islands — `Navbar`
  (dark flip + mobile drawer) and `Faq` (accordion). Hero, Features,
  HowItWorks, Dashboard, Testimonials, Pricing, CtaSection and Footer are
  static `.astro`: the reference's chat input, dashboard tabs and pricing
  CTAs carry no behaviour, so islanding them would ship JS the design does
  not need.

## Requirements

### Requirement: Header with logo, nav, and actions

The system SHALL render a fixed translucent header as a React island with a
logo mark + wordmark, navigation links, a Log In link, a Get Started Free
button, a dark-mode toggle, and a mobile menu.

#### Scenario: Header content

- **GIVEN** the Vaultly page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the logo: a Bot mark in a purple→teal
  gradient tile plus the wordmark "Finley" in the display font, linking to
  `#home` with the accessible name "Finley home"
- **AND** the header SHALL show the desktop nav links Features, How It
  Works, Pricing, and About
- **AND** the header SHALL show a "Log In" link and a purple "Get
  Started Free" button targeting `#pricing`
- **AND** the header SHALL stay fixed at the top when the page scrolls
  (translucent with backdrop blur)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** a drawer SHALL expand listing the four nav links plus Log In
  and the Get Started Free CTA
- **AND** the button SHALL reflect the expanded state via `aria-expanded`
  and point at `aria-controls="mobile-menu"`
- **AND** the drawer SHALL close when the user presses Escape, activates a
  nav link, the Log In link, or the CTA

#### Scenario: Dark mode toggle

- **GIVEN** the header is rendered (light is the default — the exported
  document ships no `dark` class)
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode (Sun when dark, Moon
  when light)
- **AND** the choice SHALL persist across reloads under the `theme` key
  (`'dark'`/`'light'`), and a stored dark choice SHALL be restored after
  hydration without a hydration mismatch

### Requirement: Hero with AI chat preview

The system SHALL render a hero section with a glowing badge, a headline
with a gradient accent line, a subtext, two CTAs, a stats row, and a
static AI chat preview card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** the badge SHALL read "AI-Powered Financial Planning" with a
  pulsing teal dot
- **AND** the headline SHALL read "Your Personal" followed by "AI
  Financial Advisor" rendered in a purple-to-teal gradient
  (background-clip: text) on its own line
- **AND** the subtext SHALL describe 24/7 expert-level financial guidance

#### Scenario: Hero CTAs and stats

- **GIVEN** the hero is displayed
- **WHEN** the user views the call-to-action row
- **THEN** a primary link "Start Free Trial" with an arrow icon SHALL
  target `#pricing`
- **AND** an outline link "See How It Works" SHALL target `#how-it-works`
- **AND** three stats SHALL show: $2.5B+ Assets Advised, 150K+ Happy
  Users, 4.9/5 App Rating, in mono numerals above a top border

#### Scenario: AI chat preview card

- **GIVEN** the hero is displayed
- **WHEN** the user views the right column
- **THEN** a rounded chat card SHALL show the Bot avatar with a teal
  online dot, "Finley" and "Online • Ready to help"
- **AND** it SHALL show the user bubble ("I want to save $50,000 for a
  house down payment in 3 years…") and the assistant reply ending with
  the recommendation
- **AND** it SHALL show the two suggestion chips and a static message
  input row (placeholder "Message Finley anything about your finances…"
  with a purple Send button) with no behaviour, exactly as in the
  reference

### Requirement: Features grid

The system SHALL render the features band with six feature cards.

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the `#features` section is displayed
- **THEN** it SHALL show the eyebrow "Features", the H2 "Everything You
  Need to Build Wealth", and the sub "Powerful tools that work together
  to grow your money — automatically."
- **AND** six cards SHALL show: 24/7 AI Advisor, Smart Portfolio
  Management, Goal-Based Planning, Bank-Level Security, Tax Optimization,
  Proactive Alerts — each with its own icon chip and description

### Requirement: How it works steps

The system SHALL render the how-it-works band with four numbered step
cards and a CTA.

#### Scenario: Step cards

- **GIVEN** the page is rendered
- **WHEN** the `#how-it-works` section is displayed
- **THEN** it SHALL show the H2 "Get Started in Minutes" and four steps —
  Connect Your Accounts, Tell Finley Your Goals, Get Your Personalized
  Plan, Automate & Grow — each with a gradient icon chip, a mono "Step N"
  label, a title and a description
- **AND** a centered "Start Your Free Trial" button SHALL target
  `#pricing`

### Requirement: Dashboard preview

The system SHALL render the dashboard band with a static dashboard mockup
card.

#### Scenario: Dashboard card

- **GIVEN** the page is rendered
- **WHEN** the `#dashboard` section is displayed
- **THEN** it SHALL show the H2 "Your Complete Financial Picture" and a
  rounded card headed by the Dashboard icon and "Finley Dashboard"
- **AND** the card SHALL show three tab buttons — Portfolio Allocation,
  Goals, Recent Activity — with the first tab marked `aria-pressed="true"`
  and no behaviour (the reference ships static tabs)
- **AND** the card SHALL show Total Net Worth $127,450.32 with a +24.5%
  teal pill, "Across 7 connected accounts", a 12-bar mini chart whose
  last three bars use the gradient fill, and the Recent Activity rows
  (Portfolio Rebalanced +$4,250.00, VTI Dividend +$128.40)

### Requirement: Testimonials

The system SHALL render the testimonials band with three quote cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the `#testimonials` section is displayed
- **THEN** it SHALL show the H2 "Loved by 150,000+ Users" and three
  cards — Sarah Chen (Small Business Owner), Marcus Johnson (Software
  Engineer), Emily Rodriguez (First-Time Homebuyer)
- **AND** each card SHALL show five amber stars labelled "5 out of 5
  stars", the quote wrapped in curly quotes, and a gradient initials
  avatar

### Requirement: Pricing plans

The system SHALL render the pricing band with three plans.

#### Scenario: Plan cards

- **GIVEN** the page is rendered
- **WHEN** the `#pricing` section is displayed
- **THEN** it SHALL show the H2 "Simple, Transparent Pricing" and three
  plans: Free ($0, Free forever), Plus ($12 /month) and Premium ($29
  /month)
- **AND** the Plus plan SHALL carry the "Most Popular" badge, the purple
  border and the ring
- **AND** each plan SHALL list its Check-marked features (4 / 5 / 5) and
  a `href="#"` CTA button — Get Started, Start Free Trial, Talk to Sales

### Requirement: FAQ accordion

The system SHALL render the FAQ band as a React island with a
single-open accordion.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the `#faq` section is displayed
- **THEN** it SHALL show the H2 "Frequently Asked Questions" and six
  questions with their answers
- **AND** every item SHALL start collapsed (`aria-expanded="false"`) with
  its answer absent from the DOM
- **AND** the footer line SHALL read "Still have questions? Contact
  support" linking to `#contact`

#### Scenario: Accordion behaviour

- **GIVEN** the FAQ island is hydrated
- **WHEN** the user activates a question
- **THEN** its answer SHALL render and `aria-expanded` SHALL become
  "true"
- **AND** activating the same question again SHALL collapse it
- **AND** activating another question SHALL collapse the previously open
  one (single-open), and the ChevronDown SHALL rotate on the open item

### Requirement: CTA band

The system SHALL render the closing CTA band.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the `#contact` section is displayed
- **THEN** it SHALL show the purple gradient background with two glow
  blobs, the H2 "Ready to Take Control of Your Finances?", the 150,000+
  blurb, and the trial line "30-day free trial • No credit card required •
  Cancel anytime"
- **AND** a white "Start Free Trial" button SHALL target `#pricing` and
  an outline "Talk to Sales" button SHALL target `#`

### Requirement: Footer

The system SHALL render the footer with the brand block, four link
columns, the copyright line, and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the Bot mark + "Finley" → `#home`, the advisor
  blurb, and the SEC-registration risk note
- **AND** it SHALL show four columns — Product, Company, Resources,
  Legal — with four `href="#"` links each
- **AND** it SHALL show `© 2026 Finley. All rights reserved.`

#### Scenario: Footer attribution

- **GIVEN** the footer is rendered
- **WHEN** the credit line is displayed
- **THEN** it SHALL read "More templates at" followed by a link labelled
  "Component Dock" pointing at https://www.componentdock.com/

### Requirement: Accessibility and page composition

The system SHALL compose the page with the reference's landmarks, heading
order, and skip link.

#### Scenario: Skip link and landmarks

- **GIVEN** the page is rendered
- **WHEN** the document structure is inspected
- **THEN** a "Skip to content" link SHALL target `#main`
- **AND** `<header>`, `<main id="main">` and `<footer>` SHALL each appear
  once, in that order, with `<nav aria-label="Main">` inside the header
- **AND** the document SHALL carry exactly one `<h1>` (the hero headline)
  and the H2s SHALL appear in the reference's section order

#### Scenario: Full page render

- **GIVEN** the page is rendered
- **WHEN** the exported HTML is inspected
- **THEN** the title SHALL be "Vaultly — AI Financial Advisor"
- **AND** the eight sections SHALL carry the ids home, features,
  how-it-works, dashboard, testimonials, pricing, faq, contact in
  document order

### Requirement: Static bands verified through the build output

Because `.astro` files cannot be instrumented by the coverage provider,
the static page SHALL be verified through a build-output test asserting
the exported `dist/index.html` content.

#### Scenario: Build output

- **GIVEN** `npm run build` has produced `apps/vaultly/dist/`
- **WHEN** the build-output test runs
- **THEN** it SHALL assert the landmarks, the section ids in order, the
  H1/H2/H3 texts, the island count and their SSR states, the pricing and
  dashboard figures, the absence of client-only state, the Component Dock
  credit, the external-host allow-list, and the brand ramps in the built
  stylesheet

### Requirement: Component Dock attribution

The footer SHALL credit the marketplace on every page.

#### Scenario: Footer attribution

- **GIVEN** any Vaultly page
- **WHEN** the footer renders
- **THEN** it SHALL contain a link to https://www.componentdock.com/
  labelled "Component Dock"

### Requirement: No source-site references in the app

The app SHALL not contain any reference to the original template source.

#### Scenario: Clean provenance

- **GIVEN** any file under `apps/vaultly/` (excluding `node_modules`,
  `dist`, `.astro`)
- **WHEN** the file contents and filenames are searched
- **THEN** there SHALL be no occurrence of the source site's name or
  domain, and no occurrence of the source template's slug
- **AND** provenance SHALL live only in this spec, TEMPLATES.md, and the
  commit text

## Verification checklist

- [ ] `npx openspec validate --specs` passes for `template-vaultly`
- [ ] Spec committed before the first test execution and the first build
      (section/island source may be drafted in the same authoring pass —
      disclose in the run report)
- [ ] TDD: island tests written per component, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [ ] `npx astro check` clean, `npx eslint .` 0 errors, `npx vitest run`
      green with 100% coverage thresholds, `npm run build` produces
      `apps/vaultly/dist/`
- [ ] Fidelity: section order 1:1 with the React reference; brand tokens
      (primary purple 50–950, secondary teal 100–900, Inter / Plus
      Jakarta Sans / JetBrains Mono) in `@theme static`
- [ ] No photography (the reference authors none); icons are lucide
      geometry in `glyphs.ts` (no icon package ships)
- [ ] TWO `client:load` islands (Navbar, Faq); Hero, Features,
      HowItWorks, Dashboard, Testimonials, Pricing, CtaSection and Footer
      are static `.astro`
- [ ] Light-first document (no `dark` class in the exported HTML) +
      class-based `dark:` variants + the prevent-flash inline script; the
      toggle persists the `theme` key as `'dark'`/`'light'`
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
