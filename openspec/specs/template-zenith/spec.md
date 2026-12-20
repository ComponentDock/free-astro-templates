# Template: Zenith (SaaS Product Landing)

## Purpose

Zenith is a single-page SaaS product landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Saasify" website template design (see TEMPLATES.md), built under a
different name (Zenith — zenith = highest point, the top-tier SaaS
landing) with the monorepo stack: Astro (static output) + Tailwind CSS 4

- TypeScript (strict), with React islands only where the design needs
  behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/zenith` recreates
https://colorlib.com/wp/template/saasify/ (ColorLib "Saasify" — SaaS
product website template).

## Design reference (replication findings)

- **Original:** ColorLib "Saasify" — SaaS / product website template
  (source: https://colorlib.com/wp/template/saasify/).
- **Pointer status:** the TEMPLATES.md screenshot
  (`saasify-template-1770211006733.jpg`) was reviewed as the visual
  reference. This Astro port follows the React reference
  (`free-react-templates/apps/zenith`), section-for-section — that port
  already measured the live design and recorded every token below.
- **Section order (1:1, from the React reference):**
  1. Navbar (`sticky` header island): Rocket tile + "Zenith" wordmark →
     `#home`, eight desktop links (Features → `#features`, Pricing →
     `#pricing`, Testimonials → `#testimonials`, Resources → `#features`,
     Documentation → `#features`, Blog → `#testimonials`, Help Center →
     `#cta`, Contact → `#cta` — the flattened Resources group of the
     source's dropdown, as in the reference), Moon/Sun dark toggle
     persisting `zenith-dark` (SSR-guarded so light ships), the filled
     "Get Started" pill → `#pricing` (`lg:inline-flex`), hamburger +
     `#mobile-menu` drawer (link and CTA clicks close it).
  2. Hero (`id="home"`, `bg-gradient-to-b from-primary-50 to-white`),
     two `aria-hidden` blur orbs (violet `primary-200/50`, `primary-100/60`),
     badge "New with AI-powered automation" with a `animate-ping` dot,
     H1 "Build better products," / gradient-clipped "faster than ever",
     the 18px blurb, "Start free trial" (ArrowRight) → `#pricing` and
     "Watch demo" (Play) → `#demo`, a four-stat `dl` under a `border-t`
     rule (10k+ Active users, 99.9% Uptime SLA, 50+ Integrations, 4.9★
     User rating) and a `role="img"` dashboard mockup (dark sidebar —
     Overview / Analytics / Customers / Billing / Settings — and the
     `$24,563` / `1,234` / `98.5%` metric tiles plus the "Monthly growth"
     bar row).
  3. Features (`id="features"`, `bg-gray-50`): heading "Everything you
     need to ship faster" + 6 cards (Workflow Automation, Real-time
     Collaboration, Advanced Analytics, Enterprise Security, API &
     Integrations, 24/7 Support), each a violet icon tile + `h3` + blurb.
  4. Pricing (`id="pricing"`, island): heading "Simple, transparent
     pricing", "All plans include a 14-day free trial" subtext, the
     monthly/annual `role="switch"` pill with the "Save 20%" chip, and
     three tiers — Starter $29 / Pro $79 (Most Popular) / Enterprise
     $199 — each with a description, price with `/month`, billing note
     ("Billed monthly" / "Billed annually ($276|$756|$1908/year)"),
     check list (6 / 6 / 5) and a full-width CTA ("Get started" ×2,
     "Contact sales").
  5. Testimonials (`id="testimonials"`, `bg-gray-50`): heading "Loved by
     teams worldwide" + three cards — five-star `role="img"` row, quote
     between `&ldquo;`/`&rdquo;`, initial avatar, name and role (Sarah
     Chen — CTO, TechFlow; Marcus Johnson — Head of Engineering,
     DataSync; Emily Rodriguez — Product Manager, CloudBase). Static
     markup: the reference has no carousel, so no island.
  6. CTA band (`id="cta"`, `bg-gradient-to-br from-primary-600
to-primary-800`): two `aria-hidden` white orbs, H2 "Ready to
     transform your workflow?", the supporting line naming Zenith, a
     white "Start free trial" → `#pricing` and an outline "Contact
     sales" → `#contact`.
  7. Footer (`bg-gray-900`, static) with the NewsletterForm island:
     brand column (Rocket tile + "Zenith" → `#home`, blurb, three
     `bg-gray-800` social tiles — Twitter / GitHub / LinkedIn inline
     SVG), three `uppercase` link columns (Product, Company, Legal),
     the "Stay Updated" column (e-mail field + "Subscribe" island),
     the `mt-16 border-t border-gray-800 py-8` bar ("© 2026 Zenith. All
     rights reserved." + Privacy Policy / Terms of Service → `#home`)
     and the Component Dock credit line.
- **Islands (exactly THREE `client:load`):** Navbar (drawer + dark
  flip), Pricing (billing switch), NewsletterForm (subscribe swap).
  Hero, Features, Testimonials, CTA and Footer are static `.astro`
  markup — the design carries no photographs (zero `<img>`), so no
  placeholder service is used; lucide geometry is inlined via `Glyph`
  (islands) / `Icon.astro` (static), no icon package ships.
- **Scroll reveal:** every static band wraps its blocks in
  `Reveal.astro` (`data-reveal`, initial `translate-y-6 opacity-0`,
  authored `transition-delay`) driven by one bundled page script
  (IntersectionObserver; everything reveals immediately when the API is
  unavailable). Inside the Pricing island the reference's React `Reveal`
  component ships verbatim with its own observer, so page script never
  touches hydrated DOM — both paths animate identically (700ms
  ease-out fade-in-up), exactly like the reference's
  `data-animate="fade-in-up"` behaviour.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky translucent top navigation bar with the
site name "Zenith", eight anchor links, a dark-mode toggle and a filled
"Get Started" CTA, and SHALL collapse the navigation into a toggleable
panel below the `lg` breakpoint.

#### Scenario: Navbar content

- **GIVEN** the Zenith page is rendered
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the wordmark "Zenith" (aria-label "Zenith home")
  and the links Features, Pricing, Testimonials, Resources,
  Documentation, Blog, Help Center and Contact
- **AND** it SHALL show a dark-mode control and a "Get Started" button →
  `#pricing`

#### Scenario: Sticky translucent bar

- **GIVEN** the page is at the top
- **WHEN** the visitor scrolls down
- **THEN** the navbar SHALL remain pinned to the top of the viewport
  (`sticky top-0`) with an 80% white ground and a bottom hairline

#### Scenario: Mobile menu

- **GIVEN** the viewport is narrower than the `lg` breakpoint
- **WHEN** the visitor activates the menu control
- **THEN** the `#mobile-menu` panel SHALL expand and the control SHALL
  report `aria-expanded="true"`
- **AND** activating it again, or activating a drawer link or the drawer
  CTA, SHALL hide the panel

### Requirement: Dark mode

The system SHALL toggle a class-based dark theme from the navbar control
and SHALL restore the visitor's choice on the next visit.

#### Scenario: Toggle persists

- **GIVEN** the navbar dark-mode control
- **WHEN** the visitor activates it
- **THEN** the document root SHALL gain the `dark` class
- **AND** the choice SHALL be written to `zenith-dark` in localStorage
- **AND** activating it again SHALL remove the class

#### Scenario: Toggle geometry

- **GIVEN** the theme is light
- **WHEN** the control is inspected
- **THEN** it SHALL sit in a `rounded-lg` hit area with an accessible
  name ("Toggle dark mode")
- **AND** its icon SHALL change with the active theme (Moon ships, Sun
  does not)

### Requirement: Hero section

The system SHALL render a gradient hero with a pill badge, a two-line
headline whose second line is gradient-clipped, a blurb, two calls to
action, a four-statistic row and a framed dashboard preview.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the badge "New with AI-powered automation"
- **AND** it SHALL show the headline "Build better products, faster than
  ever" as the page's only `h1`, the second line clipped to a violet
  gradient
- **AND** it SHALL show a "Start free trial" CTA → `#pricing` and a
  "Watch demo" CTA → `#demo`

#### Scenario: Hero ground

- **GIVEN** the hero is painted
- **WHEN** its layers are inspected
- **THEN** its ground SHALL be a vertical gradient from `#f5f3ff` to
  white
- **AND** both decorative blur orbs SHALL be `aria-hidden`

#### Scenario: Statistics row

- **GIVEN** the hero is displayed
- **WHEN** the statistics are read
- **THEN** there SHALL be exactly four: `10k+` Active users, `99.9%`
  Uptime SLA, `50+` Integrations, `4.9★` User rating
- **AND** each SHALL pair a value with its label under a top hairline

#### Scenario: Dashboard preview

- **GIVEN** the hero is displayed
- **WHEN** the dashboard preview is inspected
- **THEN** it SHALL sit in a `rounded-2xl` frame with a ring and a
  shadow and carry `role="img"` with the accessible name "Product
  dashboard preview"
- **AND** it SHALL show the metric tiles `$24,563` Total Revenue, `1,234`
  Active Users and `98.5%` Uptime

### Requirement: Features grid

The system SHALL render six feature cards, each an icon, a heading and a
blurb, in a responsive grid.

#### Scenario: Feature content

- **GIVEN** the features band is displayed
- **WHEN** its cards are read
- **THEN** there SHALL be exactly six
- **AND** their headings SHALL include "Workflow Automation",
  "Real-time Collaboration", "Advanced Analytics", "Enterprise
  Security", "API & Integrations" and "24/7 Support"
- **AND** each card SHALL carry an icon tile and a one-sentence blurb

#### Scenario: Feature layout

- **GIVEN** a viewport at or above the `lg` breakpoint
- **WHEN** the grid is measured
- **THEN** it SHALL lay the six cards out in three columns
- **AND** it SHALL fall back to two columns at `sm` and one below it

### Requirement: Pricing

The system SHALL render three pricing tiers with a monthly/annual switch
that reprices every tier.

#### Scenario: Tier content

- **GIVEN** the pricing band is displayed
- **WHEN** the tiers are read
- **THEN** there SHALL be three: Starter `$29`, Pro `$79`, Enterprise
  `$199` per month
- **AND** each SHALL show a description, a feature list and a call to
  action
- **AND** exactly one tier (Pro) SHALL be marked "Most Popular"

#### Scenario: Billing switch

- **GIVEN** the switch reports monthly billing (`aria-checked="false"`)
- **WHEN** the visitor activates it
- **THEN** it SHALL report `aria-checked="true"` for annual billing
- **AND** every tier's price SHALL change to its annual rate
  ($23 / $63 / $159)
- **AND** each tier SHALL show the annual total it is billed
  (`$276`, `$756`, `$1908` per year)
- **AND** the switch SHALL advertise a 20% saving

#### Scenario: Pricing copy

- **GIVEN** the pricing band is displayed
- **WHEN** its heading is read
- **THEN** it SHALL read "Simple, transparent pricing"
- **AND** the subtext SHALL mention the 14-day free trial

### Requirement: Testimonials section

The system SHALL render three testimonial cards, each a five-star
rating, a quote, an initial avatar, a name and a role.

#### Scenario: Testimonial content

- **GIVEN** the testimonials band is displayed
- **WHEN** its cards are read
- **THEN** there SHALL be three
- **AND** each SHALL show a five-star row with the accessible label "5
  out of 5 stars"
- **AND** each SHALL show a quoted quote, an avatar initial, a name and
  a role
- **AND** the names SHALL include "Sarah Chen", "Marcus Johnson" and
  "Emily Rodriguez"

### Requirement: CTA band

The system SHALL render a full-width gradient band with a headline, a
supporting line and two calls to action.

#### Scenario: CTA content

- **GIVEN** the CTA band is displayed
- **WHEN** it is read
- **THEN** it SHALL show the headline "Ready to transform your
  workflow?"
- **AND** it SHALL show a "Start free trial" CTA → `#pricing` and a
  "Contact sales" CTA → `#contact`
- **AND** its ground SHALL be a diagonal violet gradient from `#7c3aed`
  to `#5b21b6` with two `aria-hidden` white blur orbs

### Requirement: Footer

The system SHALL render a dark footer with a brand column, three link
columns, a newsletter form and a copyright bar.

#### Scenario: Footer columns

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the wordmark "Zenith" with a blurb and three
  social links (Twitter, GitHub, LinkedIn)
- **AND** it SHALL show three link columns (Product, Company, Legal)
  with `uppercase` headings
- **AND** it SHALL show a "Stay Updated" column with an e-mail field and
  a "Subscribe" control

#### Scenario: Newsletter submit

- **GIVEN** the newsletter form
- **WHEN** the visitor submits an e-mail address
- **THEN** the form SHALL NOT reload the page
- **AND** it SHALL confirm the subscription in place ("Thanks for
  subscribing!") and the form SHALL be gone

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** its last row is read
- **THEN** it SHALL show "© 2026 Zenith. All rights reserved."
- **AND** the row SHALL be separated from the columns by a top hairline

### Requirement: Scroll reveal

The system SHALL fade content up the first time it enters the viewport,
for both the static bands and the pricing island, with an immediate
reveal fallback when IntersectionObserver is unavailable.

#### Scenario: Static bands reveal

- **GIVEN** the page loads with an IntersectionObserver
- **WHEN** a `[data-reveal]` block enters the viewport
- **THEN** its `translate-y-6 opacity-0` initial state SHALL swap to
  `translate-y-0 opacity-100`
- **AND** before intersection the block SHALL ship hidden in the SSR
  HTML

#### Scenario: Island reveal

- **GIVEN** the pricing island is hydrated
- **WHEN** its `Reveal` wrappers enter the viewport
- **THEN** they SHALL animate identically (700ms ease-out) without the
  page script touching them

### Requirement: Page composition

The system SHALL compose the bands in reference order inside one page
with a banner, a main and a contentinfo landmark, and SHALL set the
document title.

#### Scenario: Full page render

- **GIVEN** the Zenith page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be in the banner landmark, the hero,
  features, pricing, testimonials and CTA band SHALL be in the main
  landmark, and the footer SHALL be in the contentinfo landmark
- **AND** the bands SHALL appear in the order navbar, hero, features,
  pricing, testimonials, CTA, footer
- **AND** the document title SHALL be "Zenith — SaaS Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit replaces the source's
own copyright-only line and SHALL NOT change the footer's layout
otherwise.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/zenith/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
TEMPLATES.md and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/zenith/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before implementation (this file)
- [ ] Island tests at 100% coverage (Navbar, Pricing, NewsletterForm,
      Reveal, Glyph)
- [ ] Build-output test asserts the exported `dist/index.html` contains
      the required sections and the Component Dock footer link
- [ ] Section order matches the reference 1:1 (navbar → hero → features →
      pricing → testimonials → CTA → footer)
- [ ] Brand tokens in `@theme static`: violet primary `#f5f3ff` →
      `#2e1065` (600 `#7c3aed`, 700 `#6d28d9`, CTA band end `#5b21b6`);
      `text-gradient` violet → cyan clipped to the headline
- [ ] Hero dashboard mockup with `$24,563`, `1,234`, `98.5%` tiles and
      the sidebar nav (role="img", decorative for AT)
- [ ] Pricing switch reprices all three tiers with the annual totals
      `$276` / `$756` / `$1908`; Pro carries "Most Popular"
- [ ] Testimonials 3 cards with five-star rows and the three named
      people; static markup (no carousel in the reference)
- [ ] Newsletter form confirms in place without a reload
- [ ] Zero `<img>` elements (the design carries no photographs); lucide
      geometry inlined via Glyph/Icon, no icon package
- [ ] Dark-mode toggle + `dark:` variants; light ships by default
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
- [ ] `npx openspec validate --specs` passes for `template-zenith`
