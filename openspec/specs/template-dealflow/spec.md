# Template: Dealflow (Sales CRM Landing)

## Purpose

Dealflow is a single-page sales-CRM landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Pipelineiq" website template design (see TEMPLATES.md), built under a
different name (Dealflow — deals + pipeline flow) with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript (strict), with React
islands only where the design needs behaviour, 100% coverage on shared
packages and island code.

Source mapping: `apps/dealflow` recreates
https://colorlib.com/wp/template/pipelineiq/ (ColorLib "Pipelineiq" —
sales / CRM platform website template).

## Design reference (replication findings)

- **Original:** ColorLib "Pipelineiq" — sales / CRM platform template
  (source: https://colorlib.com/wp/template/pipelineiq/).
- **Pointer status:** the TEMPLATES.md screenshot
  (`pipelineiq-template-1771943984801.jpg`) was reviewed as the visual
  reference. This Astro port follows the React reference
  (`free-react-templates/apps/dealflow`), section-for-section — that port
  already measured the live design and recorded every token below.
- **Section order (1:1, from the React reference):**
  1. Navbar (`fixed` header island): Workflow tile + "Dealflow" wordmark →
     `#home`, six desktop links (Features → `#features`, Pricing →
     `#pricing`, Integrations → `#integrations`, About → `#about`, Blog →
     `#blog`, Contact → `#contact`; only `#features`/`#contact` name real
     sections — the rest are the reference's dead anchors), Moon/Sun dark
     toggle persisting `dealflow-dark` (SSR-guarded so light ships), the
     "Start Free Trial" pill → `#contact` (`lg:inline-flex`), hamburger +
     `#mobile-menu` drawer (link and CTA clicks close it).
  2. Hero (`id="home"`, `bg-gradient-to-b from-gray-950 via-blue-950/30
     to-gray-950`): trust badge "Trusted by 10,000+ sales teams worldwide",
     H1 "Close More Deals with AI-Powered CRM" ("AI-Powered CRM" in
     primary-400), subtext, "Start Free Trial" / "Book a Demo" pills →
     `#contact`, a stats `dl` (10K+ Teams Worldwide, 50M+ Deals Tracked,
     99.9% Uptime SLA, 4.9/5 User Rating), and a glassmorphism dashboard
     mockup (macOS window dots, `app.dealflow.app/dashboard` chip, green
     "Live Demo" badge, "Revenue Pipeline" + `$2.4M` + "+24% this month"
     badge, a four-bar chart — Qualified 42 / Proposal 28 / Negotiation 15 /
     Closed Won $890K — and "Revenue Generated" caption).
  3. Features (`id="features"`, `border-y bg-gray-50`): heading "Everything
     You Need to Sell Smarter" + 6 cards (Pipeline Management, Contact
     Management, Email Automation, Sales Analytics, Team Collaboration, AI
     Lead Scoring), each an icon tile + title + blurb.
  4. Testimonials (`id="testimonials"`, `border-y bg-gray-50`, island):
     heading "Trusted by Sales Leaders" + a single-`figure` carousel of 6
     quotes (Sarah Chen — VP of Sales, TechScale Inc.; Marcus Johnson —
     Sales Director, GrowthWave; Emily Rodriguez — Head of Revenue,
     CloudFirst; David Park — Sales Manager, DataBridge; Rachel Foster —
     RevOps Lead, ScaleUp Labs; James Mitchell — CRO, Velocity Partners)
     with round prev/next buttons (wrap-around) and a seeded initial
     avatar.
  5. Contact (`id="contact"`, `border-y bg-gray-50`, island): eyebrow "Get
     In Touch" + heading "Talk to Our Sales Team" + a 5-field form (Full
     Name, Work Email, Phone Number, Team Size select, message textarea)
     whose submit blocks on per-field `role="alert"` errors and, once
     valid, swaps to a "Request received!" panel that thanks the visitor by
     name + 4 detail cards (Phone (555) 234-5678, Email
     sales@dealflow.app, Address 350 Market Street / San Francisco, CA
     94105, Office Hours Mon–Fri 8:00 AM – 6:00 PM PST / Sat–Sun: Closed).
  6. FAQ (`id="faq"`, white band, island): heading "Frequently Asked
     Questions" + a single-open accordion of 6 questions (setup time,
     CRM import, integrations, data security, free trial, support) with
     `aria-expanded` triggers and a rotating ChevronDown.
  7. CTA (no id, `bg-gradient-to-br from-primary-600 to-primary-800`):
     "Ready to Close More Deals?" + join-10,000+ copy + "Start Free Trial"
     (white pill) / "Book a Demo" (outline pill) → `#contact`.
  8. Footer (`bg-gray-900`): brand → `#home`, blurb, phone + email,
     Product / Company / Support columns (4 links each → `#`), copyright
     "© 2026 Dealflow. All rights reserved." + Privacy Policy / Terms of
     Service / Style Guide → `#`, Component Dock credit line.
  9. Cookie banner (island): fixed `role="region"` "Cookie consent" card
     with Decline / Accept All — both dismiss it; SSR ships it visible.
  10. Back-to-top (island): round button that appears past `scrollY >
      400` and smooth-scrolls to the top; SSR ships nothing (reference
      renders null below the threshold).
- **Design tokens (measured from the React reference's `index.css`):**
  - Brand primary (blue): `#eff6ff` (50) → `#172554` (950); primary-600
    `#2563eb` fills CTAs/links/highlight, primary-700 `#1d4ed8` is the
    hover, primary-400 `#60a5fa` paints the headline highlight and
    `from-primary-600 to-primary-800` the CTA band.
  - Neutrals: Tailwind gray scale (`#f9fafb` … `#030712`); dark hero /
    footer bands; `dark:` variants throughout.
  - Fonts: **"Inter"** 300–800 via one Google Fonts link (`--font-sans`).
  - Shapes: `rounded-full` pill CTAs, `rounded-xl` cards, `rounded-2xl`
    dashboard card, `rounded-lg` inputs; class-based `dark` variant
    active (the Navbar toggles `.dark`).
- **Island policy (6 `client:load` islands):** Navbar (drawer + dark
  flip), Testimonials (carousel), Faq (single-open accordion), Contact
  (validation + success swap), CookieBanner (dismiss), BackToTop
  (scroll-driven visibility). Hero, Features, CTA and Footer are static
  `.astro` markup — the design carries no photographs (zero `<img>`), so
  no placeholder service is used; lucide geometry is inlined via `Glyph`
  (islands) / `Icon.astro` (static), no icon package ships.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Dealflow", anchor links to the page's sections, a "Start Free Trial" CTA,
a mobile-menu toggle, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Dealflow page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Dealflow" and links to
  Features, Pricing, Integrations, About, Blog, and Contact
- **AND** the navbar SHALL show a "Start Free Trial" button → `#contact`
  and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the choice SHALL persist to `dealflow-dark` in localStorage

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered at any width
- **WHEN** the user presses the hamburger button
- **THEN** the `#mobile-menu` drawer SHALL expand (`aria-expanded` flips
  to `true`) and the Menu icon SHALL swap to the X icon
- **AND** activating a drawer link or the drawer CTA SHALL close it

### Requirement: Hero section

The system SHALL render a full-width dark hero with a trust badge, a
level-1 headline, call-to-action buttons, a stats row, and a dashboard
mockup.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a badge "Trusted by 10,000+ sales teams
  worldwide"
- **AND** it SHALL contain a level-1 heading "Close More Deals with
  AI-Powered CRM" with "AI-Powered CRM" highlighted in primary-400
- **AND** it SHALL show "Start Free Trial" and "Book a Demo" buttons →
  `#contact`

#### Scenario: Hero stats

- **GIVEN** the hero is displayed
- **WHEN** the stats row renders
- **THEN** it SHALL show 10K+ Teams Worldwide, 50M+ Deals Tracked, 99.9%
  Uptime SLA, and 4.9/5 User Rating

#### Scenario: Dashboard mockup

- **GIVEN** the hero is displayed
- **WHEN** the dashboard mockup renders
- **THEN** it SHALL show the revenue figure `$2.4M`, a "+24% this month"
  badge, a green "Live Demo" badge, and the four chart bars (Qualified,
  Proposal, Negotiation, Closed Won)

### Requirement: Features section

The system SHALL render a features section with six feature cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything You Need to Sell
  Smarter"
- **AND** it SHALL show cards for Pipeline Management, Contact
  Management, Email Automation, Sales Analytics, Team Collaboration, and
  AI Lead Scoring

### Requirement: Testimonials section

The system SHALL render a testimonials section whose quotes rotate in a
carousel.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Trusted by Sales Leaders"
- **AND** it SHALL show the first quote attributed to Sarah Chen, VP of
  Sales, TechScale Inc.

#### Scenario: Carousel navigation

- **GIVEN** the testimonials carousel shows a quote
- **WHEN** the user presses the next / previous round buttons
- **THEN** the figure SHALL swap to the next / previous quote, wrapping
  around at both ends of the six-quote list
- **AND** before any interaction the SSR HTML SHALL ship only the first
  quote

### Requirement: Contact section

The system SHALL render a contact section with four contact detail cards
and a validated demo-request form.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain the eyebrow "Get In Touch" and a heading
  "Talk to Our Sales Team"
- **AND** it SHALL show Phone, Email, Address, and Office Hours cards
  with the reference values

#### Scenario: Form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits with missing or invalid fields
- **THEN** per-field `role="alert"` errors SHALL appear (name required,
  valid work email, message required) and no success state SHALL show
- **WHEN** all three required fields are valid
- **THEN** the form SHALL be replaced by a "Request received!" panel that
  thanks the visitor by name

### Requirement: FAQ section

The system SHALL render an FAQ section with a single-open accordion of six
questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show six question triggers, including "Can I import
  data from my existing CRM?" and "Do you offer a free trial?"

#### Scenario: FAQ toggle

- **GIVEN** the FAQ section is displayed
- **WHEN** the user clicks a question
- **THEN** its answer SHALL expand and the trigger's `aria-expanded` SHALL
  flip to `true`
- **AND** clicking a second question SHALL collapse the first (single-open)
- **AND** all answers SHALL be collapsed in the SSR HTML

### Requirement: Call to action

The system SHALL render a closing CTA band with a headline and demo
buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Ready to Close More Deals?"
- **AND** it SHALL show "Start Free Trial" and "Book a Demo" buttons →
  `#contact`

### Requirement: Footer

The system SHALL render a dark footer with brand blurb, link columns,
contact details, a copyright line, and the credit line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Product, Company, and Support link columns and
  the copyright line "© 2026 Dealflow. All rights reserved."
- **AND** it SHALL show the phone number (555) 234-5678 and the email
  sales@dealflow.app

### Requirement: Cookie consent banner

The system SHALL render a fixed cookie-consent region whose actions
dismiss it.

#### Scenario: Consent actions

- **GIVEN** the page loads
- **WHEN** the banner is displayed
- **THEN** it SHALL be a `role="region"` labelled "Cookie consent" with
  Decline and Accept All buttons
- **AND** pressing either button SHALL remove the banner from the page

### Requirement: Back-to-top button

The system SHALL render a back-to-top button that appears only after the
page is scrolled past 400 pixels.

#### Scenario: Scroll threshold

- **GIVEN** the page is loaded at the top
- **WHEN** the user has not scrolled past 400 pixels
- **THEN** no back-to-top button SHALL ship in the SSR HTML nor appear
  on the page
- **WHEN** `window.scrollY` exceeds 400
- **THEN** the button SHALL appear and clicking it SHALL scroll the
  window to the top smoothly

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Dealflow page is built
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Dealflow — CRM Template"

#### Scenario: Static-first island policy

- **GIVEN** the page is built
- **WHEN** the shipped HTML is inspected
- **THEN** the bands (hero, features, CTA, footer) SHALL be static
  `.astro` markup with no shipped framework JavaScript
- **AND** only the Navbar, Testimonials, FAQ, Contact, CookieBanner and
  BackToTop SHALL ship as `client:load` React islands (exactly six)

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
under `apps/dealflow/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/dealflow/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Spec written before implementation (this file)
      ^- [ ] `npx astro check` clean for `apps/dealflow` (0 errors / 0
      warnings / 0 hints)
      ^- [ ] `npx eslint .` exit 0
- [ ] Island tests at 100% coverage (Navbar, Testimonials, Faq, Contact,
      CookieBanner, BackToTop, Glyph) — `npx vitest run` green with
      coverage thresholds
- [ ] Build-output test asserts the exported `dist/index.html` contains
      the required sections, the island SSR states and the Component Dock
      footer link
      ^- [ ] `npm run build` succeeds (`apps/dealflow` → `dist/index.html`)
- [ ] Section order matches the reference 1:1 (navbar → hero → features →
      testimonials → contact → FAQ → CTA → footer; cookie banner +
      back-to-top overlay)
- [ ] Brand tokens in `@theme static`: blue primary `#eff6ff` → `#172554`;
      Inter 300–800 linked in `index.astro`
- [ ] Dashboard mockup with `$2.4M`, "+24% this month", "Live Demo" and
      the four chart bars
- [ ] Testimonials 6-quote carousel (wrap-around prev/next, first quote
      SSR); FAQ 6-question single-open accordion (all collapsed in SSR)
- [ ] Contact form with per-field `role="alert"` validation; success panel
      names the visitor and does not ship in SSR
- [ ] Cookie banner dismisses on either action; back-to-top appears past
      400px and ships absent from SSR
- [ ] Zero `<img>` elements (the design carries no photographs); lucide
      geometries inlined via `Glyph` (islands) / `Icon.astro` (static) —
      no icon package
- [ ] Dark-mode toggle + `dark:` variants; light ships by default
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
