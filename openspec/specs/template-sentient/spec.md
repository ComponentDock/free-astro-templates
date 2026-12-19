# Template: Sentient (AI Platform Template)

## Purpose

Sentient is a single-page AI platform landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"NeuralFlow" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/sentient` recreates
https://colorlib.com/wp/template/neuralflow/ (ColorLib "NeuralFlow" — AI
platform / ML API landing website template).

## Design reference (replication findings)

- **Original:** ColorLib "NeuralFlow" — AI platform / ML API landing
  website template (source: https://colorlib.com/wp/template/neuralflow/).
- **Pointer status:** the live preview was re-probed at prep time for this
  port — `https://preview.colorlib.com/theme/neuralflow/` answered HTTP 200
  with 109,802 B `text/html` and its stylesheet
  `/_astro/Base.BNSIsLS6.css` returned 70,731 B, both the exact sizes the
  React reference recorded, so the live design still matches what this
  port follows. This Astro port follows the React reference
  (`free-react-templates/apps/sentient`) section-for-section — that port
  already measured the design and recorded every token below; the TEMPLATES.md
  screenshot (`neuralflow-template-1771943830583.jpg`) matches the live
  demo.
- **Section order (1:1, from the React reference):**
  1. Navbar (fixed header island): Sparkles tile + "Sentient" wordmark →
     `#home`, six desktop links (Capabilities → `#capabilities`, How It
     Works → `#how-it-works`, Use Cases → `#use-cases`, Pricing →
     `#pricing`, Developers → `#developers`, Contact → `#contact`), the
     Moon/Sun dark toggle (persists `sentient-dark`), the violet "Try Free"
     pill (`lg:inline-flex`) → `#pricing`, hamburger toggling
     `#mobile-menu`.
  2. Hero (`id="home"`, dark `bg-gray-950` with the faint violet grid and
     three pulsing glow orbs): pill badge "Powered by GPT-5 Architecture"
     with a pulsing dot, H1 "Build Intelligent Apps" + a typewriter
     gradient span cycling ["in Half the Time", "at Any Scale", "with Full
     Control"] + caret, subcopy, three CTAs ("Start Building Free" →
     `#pricing`, "View Documentation" → `#developers`, "Watch Demo" →
     `#how-it-works`), a 4-stat row (1M+ API Calls/Day, 99.99% Uptime,
     50ms Avg Latency, 10,000+ Developers) and a code window labelled
     `api_example.py` with syntax-highlighted Python.
  3. Stats strip (`bg-gray-950`, island): four count-up counters that
     animate on scroll into view — Active Users 128K+, Uptime SLA 99.99%,
     API Calls Served 2.4M+, User Rating 4.9 — over a violet blur glow.
  4. Capabilities (`id="capabilities"`): "AI That Actually Works" + 6
     cards (Natural Language Processing, Computer Vision, Predictive
     Analytics, Voice AI, Code Generation, Custom Models) — icon tile +
     title + blurb.
  5. How It Works (`id="how-it-works"`): "From Data to Intelligence in
     Minutes" + 3 numbered steps (01 Connect Your Data, 02 Train &
     Fine-tune, 03 Deploy & Scale).
  6. Use Cases (`id="use-cases"`): "AI for Every Industry" + 4 cards
     (Healthcare, Finance, E-commerce, Manufacturing) — seeded image +
     title + blurb + 3 bullets each.
  7. Pricing (`id="pricing"`, island): "Usage-based pricing that scales"
     - a Monthly/Yearly billing toggle with a "Save 20%" badge + 3 tiers —
       Free $0 "Start Free", Pro $49 "Most Popular" "Start Pro Trial",
       Enterprise $299 "Contact Sales" — each with a feature list; yearly
       shows $0 / $39 / $239 with "billed annually" notes.
  8. Developers (`id="developers"`, dark band): "Built by Developers, for
     Developers" + a code window labelled `example.py` + 4 feature cards
     (SDKs in 8 Languages, OpenAPI Spec, Webhooks & Streaming, 99.99%
     Uptime SLA).
  9. Testimonials (`id="testimonials"`, island): "Trusted by AI-first
     teams" + a carousel of 6 quotes (Dr. Sarah Chen, James Rodriguez,
     Priya Patel, Daniel Kim, Elena Vasquez, James O'Brien) with prev/next
     arrows, slide dots and a seeded round avatar.
  10. FAQ (`id="faq"`, island): "Frequently Asked Questions" + a
      single-open accordion of 5 questions (free trial, data security, API
      rate limits, custom models, enterprise solutions), all collapsed on
      load.
  11. CTA (`id="cta"`): violet → cyan gradient card "The Future of AI is
      Here" + "Start Free" → `#pricing` + "Talk to Sales" → `#contact`.
  12. Footer (`id="contact"`, dark): gradient hairline, brand → `#home`,
      blurb, 4 socials (X, GitHub, LinkedIn, Discord), PRODUCT / RESOURCES
      / COMPANY link columns, a "Stay Updated" newsletter form (email
      input + Subscribe, `role="alert"` validation, success swap), © 2026
      - Privacy Policy / Terms of Service / Style Guide, Component Dock
        credit.
  - Extras: skip-to-content link (`#main`), scroll-reveal `fade-in-up`
    animations on every static band.
- **Visual design:** dark AI-platform aesthetic — brand violet (`#7c3aed`)
  CTAs/links/glows over `gray-950` hero + stats + developers + CTA +
  footer bands, white / `gray-50` light bands with class-based `dark:`
  variants, cyan (`#06b6d4`) gradient text ends and glow orbs, rounded-xl
  / rounded-2xl cards, Space Grotesk display + Inter body + JetBrains Mono
  code.

### Design tokens (measured from the React reference's `index.css`)

- Brand primary (violet): `#f5f3ff` (50) → `#2e1065` (950); primary-600
  `#7c3aed` is the button fill and glow color, primary-700 `#6d28d9` the
  hover.
- Accent (cyan): `#ecfeff` (50) → `#083344` (950); accent-500 `#06b6d4`,
  accent-400 `#22d3ee` the gradient text end and caret/pulse color.
- Fonts: **"Space Grotesk"** 300–700 (`--font-display`), **"Inter"** 300–800
  (`--font-sans`), **"JetBrains Mono"** 400–600 (`--font-mono`), via one
  Google Fonts link.
- Motion: `--animate-glow-pulse: glow-pulse 6s ease-in-out infinite`
  (hero orbs), `.text-gradient` (violet → cyan clipped text),
  `.typewriter-caret`/caret-blink keyframes (see the caret note below).
- Section backgrounds: `gray-950` dark bands (hero, stats, developers, CTA,
  footer) ↔ white / `gray-50` light bands; `dark:` variants ride Tailwind's
  built-in gray scale.

### Recreation decisions (this port)

- **Scroll reveal:** the static bands (hero, capabilities, how-it-works,
  use-cases, developers, CTA) wrap their blocks in a `Reveal.astro` static
  component (`data-reveal`, initial `translate-y-6 opacity-0`, optional
  `transition-delay`) driven by ONE bundled page script
  (IntersectionObserver; content is immediately visible when the API is
  unavailable, matching the reference's fallback). Inside the React islands
  (Pricing, FAQ, Testimonials) the reference's `Reveal` component ships
  verbatim as React code with its own observer, so island DOM is never
  touched by the page script. Both paths animate identically (700ms
  ease-out, fade-in-up).
- **Two markup classes the reference ships without CSS are wired here:**
  the hero's `hero-grid` (the reference renders no grid because the class
  is undefined; the original design's grid — `#8b5cf60d` 1px lines at 60px
  — is defined as an `@utility` in `global.css`) and the hero caret's
  `animate-caret` (the reference defines the `caret-blink` keyframes but
  applies a class name that never matches them; this port defines the
  utility so the caret blinks as intended). Disclosed in PIPELINE.md.
- **Islands (exactly seven `client:load` mounts):** Navbar (drawer + dark
  toggle), Typewriter (cycling headline phrase), StatsStrip (count-up
  stats), Pricing (billing toggle), Faq (accordion), Testimonials
  (carousel), NewsletterForm (subscribe validation). Everything else is
  static `.astro`.
- Photos → seeded picsum placeholders
  (`picsum.photos/seed/sentient-<n>/<w>/<h>`, exactly the seeds the
  reference uses); icons → lucide geometry inlined via `Glyph` (islands) /
  `Icon.astro` (static), no icon package; fonts via Google Fonts.

Sentient lives in `apps/sentient` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, cn) in island code only.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Sentient",
anchor links to the page's sections, a "Try Free" CTA, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Sentient page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Sentient" and links to
  Capabilities, How It Works, Use Cases, Pricing, Developers, and Contact
- **AND** the navbar SHALL show a "Try Free" button and a dark-mode toggle
  button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the choice SHALL persist to `sentient-dark` in localStorage and
  be restored on the next visit (the server render ships the light state)

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered on a narrow viewport
- **WHEN** the user presses the hamburger button
- **THEN** the `#mobile-menu` drawer SHALL open (`aria-expanded` flips to
  `true`) with the same links and CTA
- **AND** clicking any drawer link or the CTA SHALL close it again

### Requirement: Hero section

The system SHALL render a dark hero with a badge, a typewriter headline,
CTAs, a stats row, and a code window.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a pill badge with "Powered by GPT-5
  Architecture" and a level-1 heading "Build Intelligent Apps"
- **AND** it SHALL show buttons "Start Building Free", "View
  Documentation", and "Watch Demo"
- **AND** it SHALL show stats including 1M+ API Calls/Day and 99.99%
  Uptime
- **AND** it SHALL show a code window labelled "api_example.py" with code
  content

#### Scenario: Typewriter effect

- **GIVEN** the hero is displayed
- **WHEN** the page has loaded
- **THEN** the headline accent span SHALL cycle through the phrases "in
  Half the Time", "at Any Scale", and "with Full Control" every 2400ms,
  wrapping around
- **AND** the server render SHALL ship the first phrase

### Requirement: Scroll reveal

The system SHALL fade content up as it enters the viewport
(`fade-in-up`, 700ms ease-out, optional per-block delay).

#### Scenario: Static bands reveal on scroll

- **GIVEN** the page is built
- **WHEN** a static band's block first intersects the viewport
- **THEN** the block SHALL transition from `translate-y-6 opacity-0` to
  `translate-y-0 opacity-100`
- **AND** blocks below the fold SHALL start hidden in the shipped HTML,
  carrying their authored `transition-delay`

#### Scenario: Reveal fallback

- **GIVEN** the page runs where IntersectionObserver is unavailable
- **WHEN** the reveal script or an island's Reveal component initialises
- **THEN** all reveal-wrapped content SHALL be immediately visible

### Requirement: Stats counters

The system SHALL render a stats strip with animated count-up counters.

#### Scenario: Counter animation

- **GIVEN** the page is rendered
- **WHEN** the stats strip scrolls into view
- **THEN** counters for Active Users, Uptime SLA, API Calls Served, and
  User Rating SHALL count up from zero to their target values (1600ms
  eased), rendering the formatted zeroed values before the animation
- **AND** counters that are not intersecting SHALL stay at zero

### Requirement: Capabilities section

The system SHALL render a capabilities section with at least six feature
cards.

#### Scenario: Capabilities content

- **GIVEN** the page is rendered
- **WHEN** the capabilities section is displayed
- **THEN** it SHALL contain a heading "AI That Actually Works"
- **AND** it SHALL show cards for Natural Language Processing, Computer
  Vision, Predictive Analytics, Voice AI, Code Generation, and Custom
  Models
- **AND** each card SHALL show an icon tile, a title, and a blurb

### Requirement: How It Works section

The system SHALL render a three-step "How It Works" section.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL contain a heading "From Data to Intelligence in
  Minutes"
- **AND** it SHALL show steps 01 Connect Your Data, 02 Train & Fine-tune,
  and 03 Deploy & Scale

### Requirement: Use Cases section

The system SHALL render a use-cases section with at least four industry
cards.

#### Scenario: Use cases content

- **GIVEN** the page is rendered
- **WHEN** the use-cases section is displayed
- **THEN** it SHALL contain a heading "AI for Every Industry"
- **AND** it SHALL show cards for Healthcare, Finance, E-commerce, and
  Manufacturing
- **AND** each card SHALL show an image, a title, a blurb, and at least
  three bullet points

### Requirement: Pricing section

The system SHALL render a pricing section with a billing toggle and three
tiers.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Usage-based pricing that scales"
- **AND** it SHALL show a Monthly/Yearly billing toggle with a "Save 20%"
  hint
- **AND** it SHALL show Free, Pro (with a "Most Popular" badge), and
  Enterprise tiers, each with a price and a CTA

#### Scenario: Billing toggle

- **GIVEN** the pricing section is displayed
- **WHEN** the user switches the billing toggle to Yearly
- **THEN** the displayed prices SHALL update to $0 / $39 / $239 with the
  "billed annually" notes
- **AND** the switch SHALL report `aria-checked="true"` (the server render
  ships monthly, `aria-checked="false"`)

### Requirement: Developers section

The system SHALL render a developers section with a code example and four
feature cards.

#### Scenario: Developers content

- **GIVEN** the page is rendered
- **WHEN** the developers section is displayed
- **THEN** it SHALL contain a heading "Built by Developers, for
  Developers"
- **AND** it SHALL show a code window labelled "example.py"
- **AND** it SHALL show cards for SDKs in 8 Languages, OpenAPI Spec,
  Webhooks & Streaming, and 99.99% Uptime SLA

### Requirement: Testimonials carousel

The system SHALL render a testimonials section as a carousel.

#### Scenario: Carousel content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Trusted by AI-first teams"
- **AND** it SHALL show at least one testimonial with a quote, name, and
  role
- **AND** it SHALL show previous/next controls and slide indicators

#### Scenario: Carousel navigation

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user presses the next control
- **THEN** the carousel SHALL advance to the following testimonial and
  wrap around after the sixth
- **AND** the previous control SHALL wrap backwards, and each dot SHALL
  jump to its slide

### Requirement: FAQ accordion

The system SHALL render an FAQ section with an accordion.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show questions including "How does the free trial
  work?" and "Is my data secure?"

#### Scenario: Accordion toggle

- **GIVEN** the FAQ section is displayed
- **WHEN** the user clicks a question
- **THEN** its answer SHALL expand, and clicking again SHALL collapse it
- **AND** only one question SHALL be open at a time (all collapsed on
  load)

### Requirement: Call to action

The system SHALL render a closing CTA banner.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA banner is displayed
- **THEN** it SHALL contain a heading "The Future of AI is Here"
- **AND** it SHALL show "Start Free" and "Talk to Sales" buttons

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form, and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns PRODUCT, RESOURCES, and COMPANY
- **AND** it SHALL show a "Stay Updated" newsletter form with an email
  input and a "Subscribe" button
- **AND** it SHALL show a copyright line with Privacy Policy, Terms of
  Service, and Style Guide links

#### Scenario: Newsletter validation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an empty or malformed email
- **THEN** a `role="alert"` error "Please enter a valid email address."
  SHALL block the submit
- **AND** a valid email SHALL swap the form for "Thanks for subscribing!
  Watch your inbox." (client-only; the server render ships the form)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Sentient page is built
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Sentient — AI Platform Template"
- **AND** a skip link SHALL target `#main`

#### Scenario: Static-first island policy

- **GIVEN** the page is built
- **WHEN** the shipped HTML is inspected
- **THEN** the bands (hero, capabilities, how-it-works, use-cases,
  developers, CTA, footer chrome) SHALL be static `.astro` markup
- **AND** exactly seven `client:load` React islands SHALL ship — Navbar,
  Typewriter, StatsStrip, Pricing, Faq, Testimonials, NewsletterForm —
  each owning only its interactive subtree

#### Scenario: Placeholder images

- **GIVEN** the reference design is inspected
- **WHEN** the port is implemented
- **THEN** every `<img>` SHALL use a seeded
  `picsum.photos/seed/sentient-…` placeholder (the four use-case cards and
  the carousel avatar) and load lazily — no copied assets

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
under `apps/sentient/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/sentient/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before implementation (this file)
- [x] `npx astro check` clean for `apps/sentient` (0 errors / 0 warnings
      / 0 hints)
- [x] `npx eslint .` exit 0
- [x] Island tests at 100% coverage (Glyph, Navbar, Typewriter,
      StatsStrip, Pricing, Faq, Testimonials, NewsletterForm, Reveal) —
      `npx vitest run` green with coverage thresholds
- [x] Build-output test asserts the exported `dist/index.html` contains
      the required sections, the island SSR states, the reveal wiring and the
      Component Dock footer link
- [x] `npm run build` succeeds (`apps/sentient` → `dist/index.html`)
- [x] Section order matches the reference 1:1 (navbar → hero + typewriter
      → stats strip → capabilities → how-it-works → use-cases → pricing →
      developers → testimonials → faq → CTA → footer)
- [x] Brand tokens in `@theme static`: violet primary `#f5f3ff` →
      `#2e1065` + cyan accent `#ecfeff` → `#083344`; Space Grotesk + Inter +
      JetBrains Mono linked in `index.astro`
- [x] Dark-mode toggle + `dark:` variants on the light bands; hero grid
      (`hero-grid`) and blinking caret (`animate-caret`) utilities defined
- [x] Typewriter headline, count-up stats, testimonial carousel, FAQ
      accordion, billing toggle and scroll-reveal fade-in-up all behave as
      specified — no extra runtime dependencies
- [x] Placeholder images seeded (`picsum.photos/seed/sentient-<n>`);
      lucide geometries inlined via `Glyph` (islands) / `Icon.astro`
      (static) — no icon package
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
