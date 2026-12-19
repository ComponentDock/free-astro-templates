# Template: Forgefit (Fitness / Gym Landing)

## Purpose

Forgefit is a single-page fitness/gym landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Ironforge" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/forgefit` recreates
https://colorlib.com/wp/template/ironforge/ (ColorLib "Ironforge" — fitness
center / gym template).

## Design reference (replication findings)

- **Original:** ColorLib "Ironforge" — fitness center / gym template
  (source: https://colorlib.com/wp/template/ironforge/).
- **Preview URL:** https://preview.colorlib.com/theme/ironforge/ — re-probed
  at Astro prep (2026-12-19): **HTTP 200**, 118,096 B `text/html; charset=
  utf-8` — the exact byte size the React prep recorded. The port follows the
  React reference (`free-react-templates/apps/forgefit`), section-for-section.
- **Screenshot:** https://colorlib.com/wp/wp-content/uploads/sites/2/ironforge-template-1771943626586.jpg
- **Section order (1:1, from the React reference):**
  1. Navbar (fixed, transparent → solid on scroll) — Dumbbell tile +
     "Forgefit" wordmark → `#home`, seven desktop links (About → `#home`,
     Programs → `#programs`, Schedule → `#schedule`, Trainers → `#trainers`,
     Pricing → `#pricing`, Blog → dead `#`, Contact → `#contact`),
     Moon/Sun dark-mode toggle, "Join Now" pill → `#pricing`, hamburger +
     `#mobile-menu` drawer.
  2. Hero (`id="home"`): dark gym photo under a heavy gradient overlay,
     "Now Open 24/7" pulse badge, H1 "Push Beyond Your Limits" (two-tone,
     Limits in orange), blurb, three CTAs (Start Free Trial → `#pricing`,
     View Programs → `#programs`, Watch Demo → `#trainers`), 4-stat row
     (5,000+ Members / 50+ Classes/Week / 15+ Expert Trainers / 24/7 Access).
  3. Counters band (`aria-label="Gym statistics"`): animated count-up from
     zero — Active Members 5,000+, Weekly Classes 50+, Expert Trainers 15+,
     Years Open 12.
  4. Programs (`id="programs"`): "Training Programs for Every Goal" —
     6 icon cards: Strength Training, HIIT, Yoga & Flexibility, Boxing &
     MMA, CrossFit, Personal Training.
  5. Schedule (`id="schedule"`): "This Week's Classes" — Monday–Friday
     timetable, 5 classes/day (time, class name, coach, level badge —
     Beginner green / Intermediate amber / Advanced red).
  6. Trainers (`id="trainers"`): "Expert Trainers" — 4 cards (Marcus
     Johnson 12 yrs, Sarah Chen 8 yrs, Diego Reyes 10 yrs, Emily Park 7
     yrs), photo + Twitter/Instagram overlay links + specialty + bio.
  7. Pricing (`id="pricing"`): "Choose Your Plan" — Monthly/Yearly
     `role="switch"` (Save 20% badge) + 3 tiers Basic $29 / Pro $59
     ("Most Popular", dark card) / Elite $99; the billing note flips
     between "Billed monthly" and "Billed annually ($276|$564|$948/year)".
  8. Testimonials: "Real Results, Real People" — 6-slide carousel
     (prev/next wrap-around buttons + 6 slide dots, `aria-current`).
  9. FAQ (`id="faq"`): "Frequently Asked Questions" — 5-question
     accordion, first answer open on load (the reference's
     `useState<number | null>(0)`), `aria-expanded` + rotating ChevronDown.
  10. CTA: dark band "Your Transformation Starts Today" + "Claim Free Week"
      → `#pricing` and "Talk to a Trainer" → `#contact`.
  11. Footer (`id="contact"`): brand + blurb + 3 socials (Twitter,
      Instagram, YouTube), PROGRAMS / COMPANY / SUPPORT columns, "Stay
      Updated" newsletter form, © bar + Privacy Policy / Terms of Service /
      Style Guide legal links, Component Dock credit.
- **Visual design:** dark hero/footer with burnt-orange accents on
  white / gray-50 light sections; pill buttons; rounded-xl/2xl cards;
  class-based dark mode (`.dark` toggled on `<html>` by the navbar island).
- **Island split (behaviour vs static):** SIX `client:load` React islands —
  Navbar (drawer + dark flip + scroll variant), Counters (count-up),
  Pricing (billing switch), Testimonials (carousel), Faq (accordion),
  NewsletterForm (submit confirmation). Static `.astro` bands: Hero,
  Programs, Schedule, Trainers, Cta, and the Footer shell around the
  newsletter island.

## Design tokens (from the React reference's `index.css`, measured from the

original stylesheet)

- **Primary (brand orange, Tailwind orange scale):** `#fff7ed` (50) →
  `#f97316` (500) → `#ea580c` (600, button fill / accents) → `#c2410c`
  (700, hover) → `#7c2d12` (900). The primary scale IS the brand color, so
  shared `Button`/`ButtonLink` defaults render in brand orange.
- **Neutrals:** Tailwind gray scale; near-black surfaces (`gray-950`
  `#030712` hero/CTA/footer), light sections alternate `white` / `gray-50`;
  dark mode flips them via the `.dark` custom variant.
- **Fonts (one Google Fonts link):** "Space Grotesk" (display headings,
  300–700) + "DM Sans" (body, 400–700).
- **Buttons:** fully rounded pills — orange primary with white text,
  white-on-dark secondary, outlined tertiary.
- **Animations:** the count-up runs a 1600 ms ease-out cubic interval in
  the Counters island; the hero badge dot uses `animate-pulse`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Forgefit", anchor links to the page's sections, a "Join Now" CTA, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Forgefit page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Forgefit" and links to
  Programs, Schedule, Trainers, and Pricing
- **AND** the navbar SHALL show a "Join Now" button and a dark-mode toggle
  button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the choice SHALL persist to `forgefit-dark` and the toggle SHALL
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

The system SHALL render a full-width dark hero with a badge, a headline, a
blurb, three CTAs, and a stats row over a photo with a gradient overlay.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a badge "Now Open 24/7" and a level-1 heading
  "Push Beyond Your Limits"
- **AND** it SHALL show "Start Free Trial", "View Programs", and
  "Watch Demo" buttons
- **AND** it SHALL show gym stats including 5,000+ Members and 24/7 Access

#### Scenario: Hero photo

- **GIVEN** the hero is displayed
- **WHEN** the hero markup is inspected
- **THEN** it SHALL show one eager seeded placeholder photo
  (`picsum.photos/seed/forgefit-1/1920/1080`) under a gradient overlay

### Requirement: Counters band

The system SHALL render an animated stats band with four counters that
ship as a React island.

#### Scenario: Counters content

- **GIVEN** the page is rendered
- **WHEN** the counters band is displayed
- **THEN** it SHALL show counters for Active Members, Weekly Classes,
  Expert Trainers, and Years Open
- **AND** the counters SHALL animate from zero to their target values

#### Scenario: Counters SSR state

- **GIVEN** the page is built to static HTML
- **WHEN** the exported document is inspected
- **THEN** the band SHALL ship as a `client:load` island whose SSR output
  shows the zeroed counters (`0+`, `0+`, `0+`, `0`)

### Requirement: Programs section

The system SHALL render a programs section with six program cards.

#### Scenario: Programs content

- **GIVEN** the page is rendered
- **WHEN** the programs section is displayed
- **THEN** it SHALL contain a heading "Training Programs for Every Goal"
- **AND** it SHALL show cards for Strength Training, HIIT, Yoga &
  Flexibility, Boxing & MMA, CrossFit, and Personal Training

### Requirement: Schedule section

The system SHALL render a weekly class schedule section.

#### Scenario: Schedule content

- **GIVEN** the page is rendered
- **WHEN** the schedule section is displayed
- **THEN** it SHALL contain a heading "This Week's Classes"
- **AND** it SHALL show class days including Monday and Friday
- **AND** each day SHALL list classes with time, class name, coach, and
  level

### Requirement: Trainers section

The system SHALL render a trainers section with four trainer cards.

#### Scenario: Trainers content

- **GIVEN** the page is rendered
- **WHEN** the trainers section is displayed
- **THEN** it SHALL contain a heading "Expert Trainers"
- **AND** it SHALL show cards for Marcus Johnson, Sarah Chen, Diego Reyes,
  and Emily Park
- **AND** each card SHALL show the trainer's specialty, years of
  experience, a seeded photo, and two social overlay links

### Requirement: Pricing section

The system SHALL render a pricing section with a billing toggle and three
tiers, shipping as a React island.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Choose Your Plan"
- **AND** it SHALL show Basic, Pro, and Elite tiers
- **AND** it SHALL show a monthly/yearly billing toggle with a "Save 20%"
  hint

#### Scenario: Billing toggle

- **GIVEN** the pricing section is displayed
- **WHEN** the user presses the billing switch (role="switch")
- **THEN** each tier's billing note SHALL flip between "Billed monthly"
  and its annual total
- **AND** the switch SHALL expose `aria-checked` for its current state

#### Scenario: Pricing ships as an island

- **GIVEN** the page is built to static HTML
- **WHEN** the exported document is inspected
- **THEN** the pricing section SHALL ship as a `client:load` island whose
  SSR state shows monthly prices (`$29`/`$59`/`$99`, "Billed monthly" ×3,
  `aria-checked="false"`)

### Requirement: Testimonials section

The system SHALL render a testimonial carousel with six quotes, shipping
as a React island.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Real Results, Real People"
- **AND** it SHALL show at least one testimonial quote
- **AND** the user SHALL be able to move between slides with previous/next
  controls or slide dots

#### Scenario: Carousel controls

- **GIVEN** the carousel is displayed
- **WHEN** the user presses next at the last slide (or previous at the
  first)
- **THEN** the carousel SHALL wrap around to the other end

### Requirement: FAQ section

The system SHALL render an FAQ accordion with five questions, shipping as
a React island.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show five question buttons that expand answers

#### Scenario: Single-open accordion

- **GIVEN** the FAQ is displayed
- **WHEN** the user opens a question
- **THEN** every other answer SHALL close and the trigger SHALL expose
  `aria-expanded`

#### Scenario: FAQ ships as an island

- **GIVEN** the page is built to static HTML
- **WHEN** the exported document is inspected
- **THEN** the accordion SHALL ship as a `client:load` island whose SSR
  state has the first answer open and the other four closed (the
  reference's default)

### Requirement: Call to action

The system SHALL render a closing dark CTA with a headline and two
buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Your Transformation Starts Today"
- **AND** it SHALL show "Claim Free Week" and "Talk to a Trainer" buttons

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter signup
island, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns Programs, Company, and Support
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

- **GIVEN** the Forgefit page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Forgefit — Fitness Template"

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
`apps/forgefit/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/forgefit/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Spec written before implementation (this file)
- [ ] `npx astro check` clean for `apps/forgefit` (0 errors / 0 warnings /
      0 hints)
- [ ] `npx eslint .` exit 0
- [ ] Island tests at 100% coverage (Navbar, Counters, Pricing,
      Testimonials, Faq, NewsletterForm, Glyph) — `npx vitest run` green
      with coverage thresholds
- [ ] Build-output test asserts the exported `dist/index.html` contains
      the required sections, the island SSR states and the Component Dock
      footer link
- [ ] `npm run build` succeeds (`apps/forgefit` → `dist/index.html`)
- [ ] Navbar island: Dumbbell tile + "Forgefit" wordmark, 7 anchor links
      (Blog dead `#`), "Join Now" CTA, dark toggle, mobile drawer,
      transparent → solid scroll variant
- [ ] Hero: "Now Open 24/7" badge, two-tone H1, blurb, three CTAs, 4-stat
      row, eager seeded photo under gradient overlay
- [ ] Counters island: 4 counters, SSR zeroed, 1600 ms count-up
- [ ] Programs: heading + 6 icon cards
- [ ] Schedule: heading + 5 day cards × 5 classes with level badges
- [ ] Trainers: heading + 4 cards with seeded photos and social overlays
- [ ] Pricing island: Monthly/Yearly switch + Basic/Pro/Elite, Pro
      "Most Popular" dark card
- [ ] Testimonials island: 6-slide carousel with wrap-around controls and
      dots
- [ ] FAQ island: 5-question accordion, first answer open on load
- [ ] CTA: "Your Transformation Starts Today" + Claim Free Week / Talk to
      a Trainer
- [ ] Footer: brand, 3 socials, 3 link columns, newsletter island, © bar +
      legal links + Component Dock credit
- [ ] Brand tokens in `@theme static`: orange `#ea580c` scale
      (#fff7ed…#7c2d12), Space Grotesk + DM Sans in one Google Fonts link
- [ ] Placeholder images via `picsum.photos/seed/forgefit-<n>/<w>/<h>`;
      icons from lucide geometry (brand icons as inline SVG)
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
