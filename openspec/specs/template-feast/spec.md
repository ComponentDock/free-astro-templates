# Template: Feast (Food Catering Service)

## Purpose

Feast is a single-page food-catering landing page in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Flatter" website template (see TEMPLATES.md: Foodblog row line 263
under Blog, Flatter rows lines 1083 under Business and 1862 under Food
Drinks — all three rows carry the same demo URL and are marked together,
ROW-MULTI), built under a different name with the monorepo stack: Astro
(static output) + Tailwind CSS 4 + TypeScript + React islands.

The reference is a catering-service landing page (demo brand in the
preview: "Feast"): a sticky white header with the Feast wordmark, an
uppercase desktop nav (About, Services, Menu, Gallery, Blog dropdown,
Pages dropdown, Contact) and an outlined "Custom Order" CTA, plus a
hamburger-toggled mobile menu; a full-bleed hero with the "Food Catering
Service." headline over a dimmed photo and a white zigzag bottom edge; a
six-card services grid with circular pastel icon badges; a dark navy
video banner ("Watch Video") framed by zigzag edges top and bottom; a
six-card "Popular Orders" meal grid with a price chip, ingredient list
and "Order Now!" button; a navy testimonials band with three feedback
cards (avatar, name, role, quote); an eight-logo brands strip
(grayscale, color on hover); and a deep-navy footer with four link
columns, a newsletter subscribe form, a copyright bar with the Component
Dock credit and four social marks.

Design tokens (measured from the reference app's stylesheet): warm
red-orange primary scale `#fef3f0 · #fde2d8 · #fac3b0 · #f5987a ·
#ef6d42 · #e8511b · #d13e12 · #ae3010 · #8c2814 · #722414` (primary-50 …
primary-900; primary-500 `#e8511b` is the accent used on price chips,
icon glyphs, hover states), dark navy surfaces `navy #020c26` (hero,
video banner, testimonials, footer) and `navy-light #0a1a3a`
(testimonial cards), white `#ffffff` page surface, grey body text
`#6b7280`-family Tailwind grays. Typeface: `Josefin Sans` (the
reference's `font-family`) for everything.

## Design reference (replication findings)

- **Original:** ColorLib "Flatter" — food/catering template (source:
  https://colorlib.com/wp/template/flatter/). Listed in TEMPLATES.md as
  Foodblog (Blog line 263) and Flatter (Business line 1083, Food Drinks
  line 1862) — all three rows carry the same demo URL and are marked
  together (ROW-MULTI). Screenshots: `foodblog-free-template.jpg`,
  `flatter-free-template.jpg`.
- **Primary reference:** the React pipeline's finished app
  `free-react-templates/apps/feast` — its source is ported
  section-for-section (layout, copy, colors, fonts, responsive
  behaviour) into Astro bands + React islands.
- **Live preview URL:** https://preview.colorlib.com/theme/flatter/ —
  secondary reference for visual fidelity.
- **Fonts:** `Josefin Sans` (400/500/600/700) via one Google Fonts
  `<link>` (original font files are NOT copied).
- **Section order (1:1):** 1. Sticky header (wordmark "Feast" ·
  About · Services · Menu · Gallery · Blog dropdown (Blog, Single Post)
  · Pages dropdown (Elements) · Contact · outlined "Custom Order" CTA ·
  hamburger → mobile menu with the same links + full-width CTA) ·
  2. Hero (`#home`: `min-h-[600px]` navy panel, dimmed 1920×800 photo
  `opacity-50`, "Food Catering\nService." h1 + description, white
  zigzag bottom border) · 3. Services (`#services`: heading + lead +
  6 icon cards in a 1/2/3 grid) · 4. Video banner (navy, zigzag top
  rotated 180° + zigzag bottom, "Watch Video" + circled play button) ·
  5. Popular Orders (`#menu`: heading + lead + 6 meal cards — photo,
  `$` price chip, name, 5-item ingredient list, full-width "Order Now!"
  button) · 6. Testimonials (navy band, 3 `navy-light` cards: 64px
  round avatar + name + role + quote) · 7. Brands (`#gallery`: heading
  + lead + 8 grayscale logos, 3/4/6 columns) · 8. Footer (`#footer`:
  navy, 4 link columns + newsletter island, `border-t border-gray-800`
  copyright bar with "© 2026 Feast. All rights reserved. More templates
  at Component Dock" + four `aria-label`ed social marks).
- **Buttons:** outlined navy "Custom Order" (`border-navy text-navy
  hover:bg-navy hover:text-white`, `rounded-lg`), solid
  `bg-primary-500` "Order Now!" full-width, circled `border-white/30`
  play button hovering to primary, square newsletter submit button
  (`bg-primary-600`).
- The template ships inner pages (blog, single post, elements) — NOT
  required; recreate the single page only, and normalize nav anchors to
  the real section ids (`#home`, `#services`, `#menu`, `#gallery`,
  `#footer`).

## Requirements

### Requirement: Sticky navbar with navigation, dropdowns and CTA

The system SHALL render a sticky header with the "Feast" wordmark,
desktop navigation links (About, Services, Menu, Gallery), click-opened
Blog and Pages dropdowns, a Contact link, an outlined "Custom Order" CTA
and a hamburger-toggled mobile menu. The header ships as a React island
(`Navbar`, `client:load`) because the dropdowns and the mobile menu
toggle are behaviour, not markup.

#### Scenario: Desktop navigation renders all links

- **GIVEN** the Feast page is rendered
- **WHEN** the header loads
- **THEN** the wordmark link SHALL read "Feast", point at `#home` and
  carry `aria-label="Feast home"`
- **AND** `nav[aria-label="Main navigation"]` SHALL list About
  (`#home`), Services (`#services`), Menu (`#menu`), Gallery
  (`#gallery`), the Blog and Pages dropdown triggers, and Contact
  (`#footer`), styled `text-sm font-semibold uppercase tracking-wide`
  with primary hover
- **AND** an outlined "Custom Order" button SHALL sit at the right,
  hidden below `lg`

#### Scenario: Blog dropdown opens on click

- **WHEN** the user clicks the "Blog" trigger
- **THEN** `aria-expanded` SHALL become `true` and a white `w-40`
  dropdown SHALL list Blog and Single Post (both `#menu`)
- **AND** clicking either item SHALL close the dropdown; the dropdowns
  SHALL be absent from the export while closed (React parity)

#### Scenario: Pages dropdown opens on click

- **WHEN** the user clicks the "Pages" trigger
- **THEN** `aria-expanded` SHALL become `true` and the dropdown SHALL
  list Elements (`#gallery`); opening it SHALL close the Blog dropdown

#### Scenario: Mobile menu toggle

- **WHEN** the user clicks the hamburger button
- **THEN** its label SHALL swap "Open menu" ⇄ "Close menu",
  `aria-expanded` SHALL follow, and a `nav[aria-label="Mobile
  navigation"]` block SHALL render the four links + Contact + a
  full-width Custom Order button
- **AND** activating any link inside the mobile menu SHALL close it

### Requirement: Hero section with heading and background

The system SHALL render the hero as static `.astro` markup: a
`min-h-[600px]` navy section (`id="home"`) with the dimmed seeded
background photo, the two-line headline and the description, closed by
the white zigzag border.

#### Scenario: Hero renders heading and description

- **GIVEN** the hero section is rendered
- **WHEN** the page loads
- **THEN** the `h1` SHALL read "Food Catering\nService."
  (`whitespace-pre-line`, white, `text-5xl md:text-6xl` bold)
- **AND** the description SHALL mention exceptional catering services
  for all occasions
- **AND** an eager `picsum.photos/seed/feast-hero-1/1920/800` image
  SHALL sit behind the content at `opacity-50`
- **AND** the bottom zigzag SVG (1440×60 path, white fill) SHALL span
  the section's bottom edge

### Requirement: Services section with 6 service cards

The system SHALL render the services section as static `.astro`
markup: a centered heading + lead and a responsive grid of six service
cards with circular pastel icon badges.

#### Scenario: All services are displayed

- **GIVEN** the services section is rendered (`id="services"`)
- **WHEN** it loads
- **THEN** it SHALL show the heading "Our Services" and six cards:
  Birthday Catering (gift), Wedding Service (cake), Party Catering
  (party popper), Event Catering (calendar), Corporate Service
  (briefcase), Catering On Demand (truck)
- **AND** each card SHALL have a `h-16 w-16 rounded-full bg-primary-100`
  badge with the `text-primary-500` lucide-geometry icon
  (`aria-hidden`), an `h3` title and a lorem description

### Requirement: Video banner with play button

The system SHALL render the video banner as static `.astro` markup: a
navy band framed by the zigzag edge on top (rotated 180°) and bottom,
with the "Watch Video" heading and a circled play button.

#### Scenario: Video banner renders

- **GIVEN** the video banner section is rendered
- **WHEN** it loads
- **THEN** it SHALL show `h2` "Watch Video", the lead "You will love
  our execution" and a `h-20 w-20 rounded-full border-2 border-white/30`
  button labelled "Play video" with the lucide play glyph, hovering to
  primary

### Requirement: Popular Orders section with 6 meal cards

The system SHALL render the popular-orders section as static `.astro`
markup: heading + lead and six meal cards.

#### Scenario: All meals are displayed

- **GIVEN** the popular orders section is rendered (`id="menu"`)
- **WHEN** it loads
- **THEN** six cards SHALL render Western Set Meal 01–03 and Eastern
  Set Meal 01–03, each with a 400×300 seeded photo, an absolute
  `bg-primary-500` price chip (`$10.00` … `$15.00`), the `h3` name, a
  five-item ingredient `<ul>` and a full-width `bg-primary-500` "Order
  Now!" button

### Requirement: Testimonials section with customer feedback

The system SHALL render the testimonials band as static `.astro`
markup: navy background, centered heading + lead, three feedback cards.

#### Scenario: Testimonials render

- **GIVEN** the testimonials section is rendered
- **WHEN** it loads
- **THEN** it SHALL show the `h2` "Feedback from Customers" and three
  `bg-navy-light` cards: Adame Nesane (Chief Customer), Adam Nahan
  (Event Director), Sarah Mitchell (Wedding Planner)
- **AND** each card SHALL have a 64px round seeded avatar image, the
  name as `h3`, the role and the quote

### Requirement: Brands section with logo grid

The system SHALL render the brands section as static `.astro`
markup: heading + lead and eight grayscale logo placeholders.

#### Scenario: Brand logos render

- **GIVEN** the brands section is rendered (`id="gallery"`)
- **WHEN** it loads
- **THEN** eight `picsum.photos/seed/feast-brand-N/120/60` images
  (alt "Brand 1" … "Brand 8", `loading="lazy"`, `opacity-60
  grayscale` → `opacity-100` on hover) SHALL render in a 3/4/6-column
  grid

### Requirement: Footer with newsletter and Component Dock link

The system SHALL render the footer as static `.astro` markup — four
link columns, the newsletter island slot, the copyright bar and four
social marks — mounting the newsletter island.

#### Scenario: Footer widgets

- **GIVEN** the footer is rendered (`id="footer"`, `bg-navy`)
- **WHEN** it loads
- **THEN** it SHALL show the columns Top Products, Quick Links,
  Features and Resources (four `#home` links each) plus the Newsletter
  column (heading + "You can trust us. We only send promo offers.")
- **AND** the bottom bar SHALL read "© 2026 Feast. All rights reserved.
  More templates at Component Dock" with the credit link
- **AND** four `aria-label`ed social marks (Facebook, Twitter,
  Dribbble, Behance) SHALL point at `#home`

#### Scenario: Component Dock link is present

- **WHEN** the page loads
- **THEN** the footer SHALL contain a link to
  `https://www.componentdock.com/` with text "Component Dock"
  (`target="_blank"`, `rel="noopener noreferrer"`)

### Requirement: Newsletter signup

The system SHALL render the newsletter form inside the footer as a
React island (`Newsletter`, `client:load`) because it handles the
subscribe behaviour.

#### Scenario: Newsletter form works

- **GIVEN** the footer is rendered
- **WHEN** the signup loads
- **THEN** it SHALL show a labelled email input
  (`id="feast-newsletter-email"`, `sr-only` label "Email address",
  placeholder "Your email address") and a submit button labelled
  "Subscribe" with the lucide send glyph
- **AND** when the user enters any non-whitespace address and submits,
  the form SHALL be replaced by a `role="status"` line "Thanks for
  subscribing!"

#### Scenario: Empty submit does not subscribe

- **WHEN** the user submits the form with an empty (or whitespace-only)
  address
- **THEN** no status message SHALL appear and the form SHALL stay
  mounted (the reference suppresses the empty submit silently)

### Requirement: Page composition

The system SHALL compose all sections on `src/pages/index.astro` with
proper landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Feast page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL sit in the banner landmark, the hero,
  services, video banner, popular orders, testimonials and brands
  sections in the main landmark and the footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Feast — Catering Service
  Template"
- **AND** the meta description SHALL name the Astro stack
- **AND** the page SHALL be responsive from 320px to 1920px (nav
  collapses to the hamburger below `lg`, grids go 1-up → 2-up → 3-up,
  footer collapses to one column)

### Requirement: Island policy and JavaScript budget

The page SHALL ship exactly TWO React islands — `Navbar` and
`Newsletter`, both `client:load` — and zero JavaScript for every static
band (hero, services, video banner, popular orders, testimonials,
brands, footer chrome). Static content SHALL be `.astro` markup; island
code SHALL be covered at 100% lines/functions/branches/statements while
`.astro` files are verified by `astro check` and the build-output test.

#### Scenario: Island budget

- **GIVEN** the built `dist/index.html`
- **WHEN** the export is inspected
- **THEN** it SHALL contain exactly two `astro-island` elements, each
  with `client="load"` and `props="{}"`
- **AND** the island names SHALL be `Navbar` and `Newsletter`
- **AND** every static band SHALL ship as plain HTML with no hydration
  markup around it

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
under `apps/feast/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or either source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/feast/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npm run spec:validate` passes.
- [ ] `npx astro check` clean (0 errors) for `apps/feast`.
- [ ] `npx eslint .` exits 0.
- [ ] `npx vitest run` all pass with 100% lines/functions/branches/
      statements coverage (islands + data instrumented; `.astro` excluded
      per docs/verification.md and verified by the build-output test).
- [ ] `npm run build` succeeds and emits `apps/feast/dist/index.html`.
- [ ] Visual fidelity: sticky white header (Feast wordmark, uppercase
      nav with Blog/Pages dropdowns, outlined Custom Order CTA,
      hamburger mobile menu), hero ("Food Catering Service." over a
      dimmed photo + white zigzag), 6 service cards with pastel icon
      badges, navy video banner with zigzag edges, 6 popular-order
      cards with price chips + Order Now buttons, navy testimonials
      band with 3 avatar cards, 8-logo grayscale brand strip, navy
      footer (4 link columns + newsletter + copyright + Component Dock
      credit + 4 socials) match the reference 1:1.
- [ ] Design tokens in `@theme`: primary scale `#fef3f0 … #722414`
      (primary-500 `#e8511b`), navy `#020c26`, navy-light `#0a1a3a`;
      Josefin Sans (400/500/600/700) via Google Fonts.
- [ ] Placeholder images use `picsum.photos/seed/feast-*` (hero, 6
      meals, 3 avatars, 8 brands); icons are inline SVG (lucide
      geometry for static bands, lucide-react inside islands); no
      source assets copied (wordmark is styled text).
- [ ] Exactly two islands (`Navbar`, `Newsletter`), both `client:load`;
      static bands ship no JS.
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) or to either
      source template name in any app file or filename — provenance
      stays in this spec, TEMPLATES.md and the commit
