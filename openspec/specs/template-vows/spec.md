# Template: Vows (Wedding Planner Template)

## Purpose

Vows is a single-page wedding planner landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/vows` in
free-react-templates (the "Forever Always" ColorLib free template — see
TEMPLATES.md, THREE copies: lines 147, 2999, 3181; mark ONLY the first
`[x]`, duplicates stay `[ ]`), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript +
React islands only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Forever & Always" — wedding planner / wedding
  website template (source: https://colorlib.com/wp/template/forever-always/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/vows`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` components + three React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/foreveralways/ and the TEMPLATES.md
  screenshot (`foreveralways-template-1771943944925.jpg`).

**Pointer status — live reference re-probed at Astro prep time
(2026-12-19):** the hyphenated slug answers **HTTP 404** (9 B "Not
Found": `preview.colorlib.com/theme/forever-always/` and
`…/forever-always` both 404), while
`https://preview.colorlib.com/theme/foreveralways/` answers **HTTP 200**,
106,410 B `text/html` — byte-for-byte the size the React prep recorded;
its stylesheet
`https://preview.colorlib.com/theme/foreveralways/_astro/Base.DPJob0lg.css`
is **63,412 B**, sha256
`7dd53e579b98935a4c4bcafaabbff7f17bf39d136eb9603ace25d35f99f23b63`
— identical to the hash the React prep recorded — carrying the rose brand
scale (`#e11d48` ×19, `#be123c` ×7, `#fff1f2` ×3, `#9f1239` ×3) plus
`Playfair Display` and `Lora`; the shared indigo (`#6366f1`) is absent
(this design's brand IS rose). The React app was built from the
Cloudflare Pages mirror's tokens before that mirror went away, so this
port follows the React app 1:1 (as the React spec instructs).

- **Section order (1:1, from the React reference):** Navbar island
  (client:load, inside the sticky `<header>` outside `<main>`) — Heart
  tile + "Vows" wordmark → `#home`, eight desktop links Services /
  Portfolio / About / Packages / Testimonials / Blog / Gallery / Contact
  (Blog and Gallery are decorative dead `#` anchors), a desktop-only
  "Start Planning" ButtonLink → `#contact`, the Moon/Sun dark-mode toggle
  (`.dark` on `<html>`, persisted to `vows-theme`) and the hamburger +
  `#mobile-menu` drawer (link and CTA clicks close it) → main = Hero
  (`bg-gradient-to-b from-primary-50 to-white` with three floating blur
  circles on `animate-hero-float`, line + `&` mark, serif h1 "Your Dream
  Wedding Begins Here", sub, solid "Start Planning" + outline "View Our
  Work" CTAs, 3-stat row 500+/12/5-Star, seeded `vows-venue/1200/600`
  photo, wave divider out) → StatsBand (`border-y bg-gray-50`: 500+
  Weddings Planned, 12+ Years Experience, 99% Happy Couples, 50+ Venue
  Partners — target values rendered directly, the reference's count-up is
  an optional nicety) → Services (`#services`: eyebrow "What We Do" +
  "Our Services"; 6 cards Full Planning / Day-of Coordination / Design &
  Decor / Venue Selection / Catering & Cake / Entertainment with lucide
  icons) → Portfolio (`#portfolio`: eyebrow "Our Work" + "Our Portfolio";
  6 couple cards, seeded `vows-portfolio-1…6/600/600` lazy photos) →
  Transformations (`#results`: pill "Venue Styling" + "Venue
  Transformations"; Ceremony Setup + Reception Design before/after cards
  — the before photo clipped to `width: 50%` over the after photo, "Before"
  / "After" corner badges, seeded `vows-before|after-1|2/800/600` lazy) →
  Planner (`#about`: "Meet Your Planner" — Isabella Sterling portrait
  (seeded `vows-planner/600/750`) in a rose outline frame, bio,
  credentials, pull-quote) → Packages (`#packages`: eyebrow
  "Investment" + "Wedding Packages"; Intimate $3,500 / Classic $7,500
  ("Most Popular" badge, primary "Inquire") / Grand $15,000, 5 features
  each with a Check glyph) → Testimonials (`#testimonials`: eyebrow
  "Love Letters" + "What Our Couples Say"; 3 figures with 5-star rows,
  quotes, authors, dates) → FAQ (`#faq`: pill "FAQ" + "Frequently Asked
  Questions" shell is static `.astro`; the five-question accordion is the
  FaqAccordion island — one answer open at a time, all closed on load,
  `aria-expanded` mirrors state) → ContactCta (`#contact`: rose gradient
  `from-primary-600 to-primary-800` band, white serif "Let's Create Your
  Perfect Day", white "Schedule Consultation" + outline "Call Us"
  pills) → Footer (`bg-gray-900`: Heart tile + "Vows" brand blurb,
  Services / Information / Connect columns, Mailing List "Stay Inspired"
  — the subscribe form is the NewsletterForm island — © 2026 bar +
  Privacy Policy / Terms of Service / Style Guide, and the Component Dock
  credit line).
- **Islands (exactly 3, all `client:load`):** Navbar (dark flip +
  mobile drawer), FaqAccordion (5-question accordion), NewsletterForm
  (footer subscribe). Everything else is static `.astro`.
- **Design tokens (from the React reference's `index.css`, measured from
  the demo CSS):** brand primary (**rose** scale in `@theme static`):
  primary-50 `#fff1f2`, 100 `#ffe4e6`, 200 `#fecdd3`, 300 `#fda4af`,
  400 `#fb7185`, 500 `#f43f5e`, 600 `#e11d48` (buttons, badges, links,
  gradient start), 700 `#be123c` (hover), 800 `#9f1239` (gradient end),
  900 `#881337`, 950 `#82181a`. Grays: Tailwind defaults (footer
  `gray-900`, dark sections `gray-950`/`gray-900`). Fonts (one Google
  Fonts link): **Playfair Display** (headings/logo/stat numbers,
  `--font-serif`) + **Lora** (body/nav/buttons, `--font-sans`). Radii:
  rounded-full (buttons, pills, badges), rounded-xl (portfolio cards),
  rounded-2xl (service/testimonial/package cards). `scroll-behavior:
smooth` via a base rule; `animate-hero-float` / `-reverse` keyframes.
- **DARK MODE: this template HAS dark variants throughout** (`.dark`
  class on `<html>`, toggle in the header, every section has `dark:`
  counterparts) — the class-based `@custom-variant dark` must be active
  here, unlike light-only templates.
- **Recreation decisions:** brand wordmark "Vows" (lucide Heart in a
  rose badge) instead of "Forever & Always"; copy keeps the same kind of
  content; photos → seeded picsum (`picsum.photos/seed/vows-<n>/<w>/<h>`),
  icons → inlined lucide geometry (no icon package), Blog nav link stays
  a decorative dead anchor. No assets copied; brand rose `#e11d48` in
  `@theme`.

Vows lives in `apps/vows` and uses shared components from
`packages/ui` (ButtonLink/Button/cn) in its React islands; static bands
author the resolved class sets as plain markup.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the brand
wordmark, section links, a "Start Planning" button, a dark-mode toggle and
a mobile drawer menu — as a React island (`client:load`), since it owns
the drawer and theme state.

#### Scenario: Navbar content

- **GIVEN** the Vows page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the wordmark "Vows" with a heart icon on
  the left
- **AND** SHALL show links for Services, Portfolio, About, Packages,
  Testimonials, Blog, Gallery and Contact
- **AND** SHALL show a rose pill "Start Planning" button on the right

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode and persist it to
  `localStorage` (`vows-theme`)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a collapsible drawer SHALL show the same nav links and the CTA
- **AND** the toggle SHALL expose the menu state via `aria-expanded`

### Requirement: Hero section

The system SHALL render a centered hero on a blush gradient background with
a serif headline, a sub-paragraph, two CTAs and a stats row (static
`.astro`).

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the serif headline "Your Dream Wedding Begins
  Here"
- **AND** SHALL show the sub-paragraph about crafting unforgettable
  celebrations
- **AND** SHALL show a solid rose "Start Planning" button and an outlined
  "View Our Work" button
- **AND** SHALL show the stats row: "500+ Weddings", "12 Years" and
  "5-Star Rated"

### Requirement: Stats band

The system SHALL render a bordered gray stats band with four statistics
(static `.astro`).

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the statistics "Weddings Planned", "Years
  Experience", "Happy Couples" and "Venue Partners" with numeric values

### Requirement: Services section

The system SHALL render an "Our Services" section with six service cards
(static `.astro`).

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the eyebrow "What We Do" and the heading "Our
  Services"
- **AND** SHALL show six cards: Full Planning, Day-of Coordination,
  Design & Decor, Venue Selection, Catering & Cake and Entertainment

### Requirement: Portfolio section

The system SHALL render an "Our Portfolio" section with six couple cards
(static `.astro`).

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL show the eyebrow "Our Work" and the heading "Our
  Portfolio"
- **AND** SHALL show six couple cards (e.g. "Sarah & Michael" — The Grand
  Estate, Napa Valley) each with names and a venue line

### Requirement: Venue Transformations section

The system SHALL render a "Venue Transformations" section with before/after
image cards (static `.astro`).

#### Scenario: Transformations content

- **GIVEN** the page is rendered
- **WHEN** the venue transformations section is displayed
- **THEN** it SHALL show the eyebrow "Venue Styling" and the heading
  "Venue Transformations"
- **AND** SHALL show at least two before/after card pairs (Ceremony Setup,
  Reception Design) with "Before" and "After" badges

### Requirement: Meet Your Planner section

The system SHALL render a "Meet Your Planner" section with a planner
profile (static `.astro`).

#### Scenario: Planner content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the eyebrow "About Us" and the heading "Meet
  Your Planner"
- **AND** SHALL show the planner's portrait, name, bio and credentials

### Requirement: Wedding Packages section

The system SHALL render a "Wedding Packages" section with three pricing
cards (static `.astro`).

#### Scenario: Packages content

- **GIVEN** the page is rendered
- **WHEN** the packages section is displayed
- **THEN** it SHALL show the eyebrow "Investment" and the heading
  "Wedding Packages"
- **AND** SHALL show three packages: Intimate ($3,500), Classic ($7,500)
  and Grand ($15,000)
- **AND** the Classic card SHALL show a "Most Popular" badge and the
  primary "Inquire" button
- **AND** each card SHALL list its features and an "Inquire" button

### Requirement: Testimonials section

The system SHALL render a "What Our Couples Say" section with at least
three testimonial cards (static `.astro`).

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the eyebrow "Love Letters" and the heading "What
  Our Couples Say"
- **AND** SHALL show at least three testimonials with star ratings,
  quotes, author names and wedding dates

### Requirement: FAQ section

The system SHALL render a "Frequently Asked Questions" section whose
header is static `.astro` and whose five-question accordion is a React
island (`client:load`).

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show the heading "Frequently Asked Questions"
- **AND** SHALL show five question buttons (booking advance, pricing
  structure, destination weddings, involvement level, rain plan)
- **AND** each question SHALL expand to reveal its answer with the state
  exposed via `aria-expanded`, one answer open at a time

### Requirement: Contact CTA section

The system SHALL render a rose gradient call-to-action band with two
buttons (static `.astro`).

#### Scenario: Contact CTA content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show the heading "Let's Create Your Perfect Day" in
  white serif on the rose gradient background
- **AND** SHALL show a white "Schedule Consultation" button and an
  outlined "Call Us" button

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, three link
columns and a newsletter signup — static `.astro`, with the subscribe form
as a React island (`client:load`).

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand blurb and the Services, Information and
  Connect link columns
- **AND** SHALL show a "Stay Inspired" newsletter input with a "Subscribe"
  rose button
- **AND** SHALL show a copyright bar with Privacy Policy, Terms of
  Service and Style Guide links

#### Scenario: Newsletter subscribe

- **GIVEN** the footer newsletter form is rendered
- **WHEN** the user submits an email address
- **THEN** the form SHALL be replaced by the confirmation "Thanks for
  subscribing — wedding inspiration is on its way!"

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
banner, a main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Vows page is built
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Vows — Wedding Planner Template"
- **AND** exactly three `client:load` islands SHALL ship (Navbar,
  FaqAccordion, NewsletterForm)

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
under `apps/vows/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/vows/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written and `openspec validate`d in this run before the push (this file — authored alongside the port, not strictly before the first component file)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navbar — Heart tile + "Vows" wordmark, 8 links, rose "Start Planning", dark-mode toggle (`vows-theme`), mobile drawer with aria-expanded (island, `client:load`)
- [x] Hero — blush gradient (primary-50 → white), floating blur circles, line + `&` mark, serif "Your Dream Wedding Begins Here", sub, solid + outline CTAs, 3-stat row, seeded venue photo, wave divider (static)
- [x] Stats band — `bg-gray-50` + border-y, 4 stats (Weddings Planned, Years Experience, Happy Couples, Venue Partners) with target values (static)
- [x] Services — "What We Do" / "Our Services" — 6 cards with lucide icons (static)
- [x] Portfolio — "Our Work" / "Our Portfolio" — 6 couple cards with venue lines and seeded lazy photos (static)
- [x] Transformations — "Venue Styling" / "Venue Transformations" — 2 before/after pairs with badges, `width: 50%` clip (static)
- [x] Planner — "About Us" / "Meet Your Planner" — portrait, name, bio, credentials, pull-quote (static)
- [x] Packages — "Investment" / "Wedding Packages" — Intimate $3,500, Classic $7,500 (Most Popular badge), Grand $15,000, features + "Inquire" (static)
- [x] Testimonials — "Love Letters" / "What Our Couples Say" — 3 figures with 5 stars, quotes, authors, dates (static)
- [x] FAQ — static shell ("FAQ" pill + heading + sub) + 5-question accordion island with aria-expanded, one open at a time
- [x] Contact CTA — rose gradient band, "Let's Create Your Perfect Day", white + outline pills (static)
- [x] Footer — dark, blurb + 3 link columns, "Stay Inspired" newsletter island, copyright bar + legal links, Component Dock credit (static + island)
- [x] Newsletter island — submit swaps the form for "Thanks for subscribing — wedding inspiration is on its way!"
- [x] DARK MODE INCLUDED (`.dark` class toggle + `dark:` variants everywhere — not built light-only)
- [x] Placeholder images via seeded picsum (`seed/vows-<n>/<w>/<h>`), `loading="lazy"` on every non-hero photo
- [x] Tokens — full rose primary ramp (50 → 950), Lora + Playfair Display, `@theme static`, shared indigo absent, `scroll-behavior` + `hero-float` keyframes and the class-based dark variants ship in the built CSS
- [x] Page composition — banner/main/contentinfo landmarks, title "Vows — Wedding Planner Template", exactly 3 islands (Navbar, FaqAccordion, NewsletterForm)
- [x] No copied assets; brand rose `#e11d48` in `@theme`
