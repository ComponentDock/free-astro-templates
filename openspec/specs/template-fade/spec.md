# Template: Fade (Barbershop Template)

## Purpose

Fade is a single-page barbershop landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/fade` in
free-react-templates (the "Barberkraft" ColorLib free template — see
TEMPLATES.md), built under a different name with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript + React islands
only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Barberkraft" — barbershop template
  (source: https://colorlib.com/wp/template/barberkraft/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/fade`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` pages + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/barberkraft/ and the TEMPLATES.md
  screenshot (`barberkraft-template.jpg`).

✅ **Pointer status — live reference re-probed at Astro prep time
(2026-12-17):** `https://preview.colorlib.com/theme/barberkraft/` answers
**HTTP 200**, 109,321 B `text/html; charset=utf-8`; its stylesheet
`https://preview.colorlib.com/theme/barberkraft/_astro/Base.IGJSKSQB.css`
is **58,909 B**, sha256 `1fcc6a7d84100968cf1172007de50efd893266dd1f7e3fc5f15db4155b0b33c8`
— byte-identical to the hash the React prep recorded — and carries the
amber palette and typeface the React port implemented: `#fbbf24`,
`#f59e0b`, `#d97706`, `#030712`, `#111827`, `font-family:Space Grotesk`.
The React demo was re-probed too: `https://componentdock-demo-fade.surge.sh`
answers HTTP 200 and its built stylesheet
`/assets/index-CB8PamWk.css` is 31,567 B carrying `--font-sans:"Space
Grotesk"` and the accent tokens.

- **Section order (1:1, from the React reference):** Navbar (sticky
  header) → Hero (`#home`, "Crafting Style, Building Confidence") →
  Services (`#services`, "Our Service Menu" + category filter) → Team
  (`#team`, "Meet Your Barbers" + 3 barber cards) → Why Us (`#why-us`,
  "The BarberKraft Difference" + 4 feature cards) → Results
  (`#results`, "See the Difference" + 2 transformation cards) →
  Testimonials (`#testimonials`, "What Our Clients Say" + 4 quote
  cards) → CTA band (`aria-label="Call to action"`, "Ready for Your
  Best Cut Yet?") → FAQ (`#faq`, "Frequently Asked Questions" +
  5-question accordion) → Contact (`#contact`, "Get In Touch" +
  validated form + 4 detail cards) → Footer.
- **Design tokens (from the React port's `index.css`, re-probed live
  at prep time):** accent = Tailwind **amber** scale `#fffbeb 50 →
#fef3c7 100 → #fde68a 200 → #fcd34d 300 → #fbbf24 400 → #f59e0b 500 →
#d97706 600 → #b45309 700 → #92400e 800 → #78350f 900`; surfaces
  `paper #f9fafb` / `ink #111827` / `body #6b7280` / `muted #9ca3af` /
  `night #030712` / `carbon #111827` / `slate #1f2937`;
  `@custom-variant dark` (class toggle on `<html>` — the design ships
  **light**); **Space Grotesk** (`--font-sans`, weights 300–700) in one
  Google Fonts `<link>`.
- **Recreation decisions:** no assets copied — the three barber photos
  and the two transformation photos are seeded picsum placeholders
  (`picsum.photos/seed/fade-marcus|jake|tony/600/700`,
  `picsum.photos/seed/fade-result-1|2/800/500`); icons are lucide
  geometries inlined as SVG; brand icons (GitHub / X / LinkedIn) inline
  as filled paths; Google Fonts via `<link>`; the amber accent and the
  shared `primary` ramp are redeclared after the shared `tokens.css`.

Fade lives in `apps/fade` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

**Documented fidelity note — shared `primary` resolves to amber:** the
reference's shared `Button`/`ButtonLink` default variant class is
`bg-primary-600 … hover:bg-primary-700`, but the React reference's
built CSS contains **zero** `primary` occurrences (measured: `grep -c
primary assets/index-CB8PamWk.css` = 0 on the live demo stylesheet), so
those two buttons render unstyled there. Following this repo's
convention (every app redeclares the shared `primary` scale to its own
brand ramp after `tokens.css`), `apps/fade` redeclares `--color-primary-*`
to the same amber values as `--color-accent-*`, so `bg-primary-600`/
`hover:bg-primary-700` paint **accent-600 / accent-700** (`#d97706` /
`#b45309`) — exactly the colors the original design uses for its
"Book Now" nav button. Class strings stay byte-identical to the React
reference; only the palette resolves correctly.

## Astro interactivity policy

Exactly **four React islands** (all `client:load`), matching the
behaviour the React reference actually has:

1. `Navbar` — dark-mode class toggle on `<html>` (the reference ships
   no mobile menu: the six links live in `hidden lg:flex` only, so the
   island exists purely for the toggle + the shared ButtonLink CTA).
2. `Services` — the category filter pills (active category state
   re-renders the visible service cards).
3. `Faq` — the five-question accordion (one panel open at a time; the
   reference starts with **none** open, so no answer ships in the SSR
   output).
4. `Contact` — the validated contact form (field state, error alerts,
   success panel replacing the form).

Every other band is static `.astro` markup: the hero, team grid,
why-us cards, results gallery, the four testimonial quote cards (the
reference's testimonials are a plain grid — no carousel), the CTA band
and the footer are pure HTML, rendered with zero client JS.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Fade", anchor links to the page's sections, a "Book Now" button, and
a dark-mode toggle button (React island).

#### Scenario: Navbar content

- **GIVEN** the Fade page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Fade" (with the
  scissors tile glyph) and links to About, Services, Barbers, Pricing,
  Blog, and Contact
- **AND** the navbar SHALL show a "Book Now" button and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width dark hero with a headline, a
blurb, and two call-to-action buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading with the text
  "Crafting Style, Building Confidence"
- **AND** it SHALL show a blurb about the barbershop
- **AND** it SHALL show a "Book Appointment" button and a
  "Call (555) 741-2580" link

### Requirement: Services section

The system SHALL render a services section with a heading, category
filter buttons, and service cards grouped by category (React island).

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Our Service Menu"
- **AND** it SHALL show filter buttons for All, Haircuts, Beard,
  Coloring, and Kids
- **AND** it SHALL show service cards with names, durations, blurbs,
  and prices (Classic Haircut $35, Skin Fade $40, Buzz Cut $25, Long
  Hair Cut $45, Beard Trim $25, Hot Towel Shave $45, Beard Design
  $35, Grey Blending $50, Full Color $75, Kids Haircut (Under 12)
  $25, Teen Cut (12-17) $30)

#### Scenario: Service category filtering

- **GIVEN** the services section is displayed
- **WHEN** the user activates the "Beard" filter
- **THEN** the section SHALL show only services in the Beard category
- **AND** activating "All" SHALL show every service again

### Requirement: Team section

The system SHALL render a team section with a heading and three
barber profile cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL contain a heading "Meet Your Barbers"
- **AND** it SHALL show three barber cards with names (Marcus Johnson,
  Jake Rivera, Tony Chen) and roles

### Requirement: Why Us section

The system SHALL render a "why choose us" section with a heading and
four feature cards.

#### Scenario: Why Us content

- **GIVEN** the page is rendered
- **WHEN** the why-us section is displayed
- **THEN** it SHALL contain a heading "The BarberKraft Difference"
  (design copy carried verbatim from the React reference)
- **AND** it SHALL show feature cards titled Master Craftsmanship,
  Premium Products, Easy Online Booking, and The Right Atmosphere

### Requirement: Results section

The system SHALL render a results section with a heading and two
transformation cards.

#### Scenario: Results content

- **GIVEN** the page is rendered
- **WHEN** the results section is displayed
- **THEN** it SHALL contain a heading "See the Difference"
- **AND** it SHALL show two transformation cards with captions (Classic
  Fade Transformation, Beard Grooming & Shaping)

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and
four quote cards (static — the reference has no carousel).

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Clients Say"
- **AND** it SHALL show four client quotes with names (Derek Williams,
  Chris Martinez, Kevin Tran, James Patterson) and initials avatars

### Requirement: CTA band

The system SHALL render a dark call-to-action band with a headline
and two buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Ready for Your Best Cut Yet?"
- **AND** it SHALL show a "Book Now" button and a "Call (555)
  741-2580" link

### Requirement: FAQ section

The system SHALL render an FAQ section with a heading and five
expandable questions (React island).

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show five question buttons

#### Scenario: FAQ expand/collapse

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question button
- **THEN** the answer SHALL be revealed
- **AND** activating it again SHALL hide the answer
- **AND** no answer SHALL be open on first render (matching the
  reference)

### Requirement: Contact section

The system SHALL render a contact section with a validated form and
contact detail cards (React island).

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Get In Touch"
- **AND** it SHALL show a form with Full Name, Email Address, Phone
  Number, Service Needed, and Message fields and a "Send Message"
  button
- **AND** it SHALL show contact cards (Visit Us, Call Us, Email Us,
  Shop Hours)

#### Scenario: Contact form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits the form with an empty name, an invalid
  email, and no service selected
- **THEN** inline error messages SHALL be shown for the invalid fields

#### Scenario: Contact form success

- **GIVEN** the contact form is displayed
- **WHEN** the user fills every required field with valid values and
  submits
- **THEN** a success message SHALL be shown in place of the form

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Services, Info, Shop, Contact
  Us) and a brand blurb
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a
  copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Astro page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the header, hero, services, team,
  why-us, results, testimonials, CTA band, FAQ, contact, and footer in
  order
- **AND** the document title SHALL be "Fade — Astro Template"
  (carried verbatim from the React reference's `index.html`)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule). The credit is chrome, not source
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
under `apps/fade/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or a preview.colorlib.com URL — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead. The source template's name
may appear **only** as user-facing design copy carried verbatim from
the React reference (the Why Us heading "The BarberKraft Difference"
and the shop email `hello@barberkraft.com`), never as an identifier —
app name, filename, comment or metadata.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/fade/` is inspected
- **THEN** none SHALL contain "colorlib" (any casing), a colorlib.com
  URL or a preview.colorlib.com URL, and no file SHALL be named after
  the source site
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the site name "Fade" (scissors tile), the six section links, the "Book Now" button and the dark-mode toggle (island, no mobile menu)
- [x] Hero section — a level-1 heading "Crafting Style, Building Confidence" with both CTAs on the dark gradient
- [x] Services section — the heading "Our Service Menu", the five filter pills and all eleven service cards (island, All active first)
- [x] Team section — the heading "Meet Your Barbers" and three barber cards
- [x] Why Us section — the heading "The BarberKraft Difference" and four feature cards
- [x] Results section — the heading "See the Difference" and two transformation cards
- [x] Testimonials section — the heading "What Our Clients Say" and four quote cards (static)
- [x] CTA band — the heading "Ready for Your Best Cut Yet?" and both CTAs
- [x] FAQ section — the heading "Frequently Asked Questions" and five expandable questions (island, none open first)
- [x] Contact section — the heading "Get In Touch", the five-field validated form and the four contact cards (island)
- [x] Footer — four link columns, three socials and the copyright line
- [x] Page composition — header / main / footer landmarks, title "Fade — Astro Template", exactly 4 islands
- [x] Tokens — the amber accent + primary ramps ship (shared indigo scale absent); Space Grotesk ships; the class-based dark variant exists
