# Template: Endpoint (API Platform Template)

## Purpose

Endpoint is a single-page API platform landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/endpoint` in
free-react-templates (the "Apiforge" ColorLib free template — see
TEMPLATES.md), built under a different name with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript + React islands
only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Apiforge" — API platform template
  (source: https://colorlib.com/wp/template/apiforge/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/endpoint`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` pages + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/apiforge/ and the TEMPLATES.md
  screenshot (`apiforge-template-1771944059634.jpg`).

✅ **Pointer status — live reference re-probed at Astro prep time
(2026-12-17):** `https://preview.colorlib.com/theme/apiforge/` answers
**HTTP 200**, 73,032 B `text/html; charset=utf-8` (raw sha256
`906f3e53fac71f71…`); its stylesheet
`https://preview.colorlib.com/theme/apiforge/_astro/Base.mMnpPx9A.css`
is **69,535 B sha256 `f103be96fd3717b2…`** — byte-identical to the
React prep's recorded `f103be96fd37…` — and carries `#f97316` ×7,
`#ea580c` ×19, `#fb923c` ×11, `#c2410c` ×6, `#030712` ×5,
`#111827` ×12 and `font-family:Outfit`, so the live build still paints
the same palette and typeface the React port implemented. The React
spec additionally records that `apps/endpoint` was built from the
pre-migration mirror's tokens and follows the mirror, not the host —
this port follows the React app 1:1.

- **Section order (1:1, from the React reference):** Navbar → Hero
  (`#home`) → Stats band (`aria-label="Platform metrics"`) → Features
  (`#services`, "Everything You Need to Ship APIs" + 6 icon cards) →
  Testimonials (`#testimonials`, "Trusted by Engineering Teams" +
  carousel) → Contact (`#contact`, "Start Building Today" + validated
  form + 4 info cards) → FAQ (`#faq`, "Frequently Asked Questions" +
  5-question accordion) → CTA band (`aria-label="Call to action"`,
  "Ready to Ship Better APIs?") → Footer.
- **Design tokens (from the React port's `index.css`, re-probed live
  at prep time):** primary **orange** Tailwind ramp
  `#fff7ed 50 → #ffedd5 100 → #fed7aa 200 → #fdba74 300 → #fb923c 400 →
#f97316 500 → #ea580c 600 → #c2410c 700 → #9a3412 800 → #7c2d12 900`;
  surfaces `paper #f9fafb` / `ink #111827` / `body #6b7280` /
  `muted #9ca3af` / `night #030712` / `carbon #111827` /
  `slate #1f2937`; `@custom-variant dark` (class toggle on `<html>` —
  the design ships **light**); **Outfit** (`--font-sans`, 400–800) in
  one Google Fonts link; the terminal uses `font-mono`.
- **Recreation decisions:** no assets copied — this design ships
  **zero photos** (0 `<img>`, 0 picsum refs); icons are lucide
  geometries inlined as SVG; brand icons (GitHub / X / LinkedIn) inline
  as filled paths; Google Fonts via `<link>`; orange accent
  redeclared after the shared `tokens.css`.

Endpoint lives in `apps/endpoint` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, Card, cn).

## Astro interactivity policy

Exactly **four React islands** (all `client:load`), matching the
behaviour the React reference actually has:

1. `Navbar` — dark-mode class toggle on `<html>` (the reference has no
   mobile menu: the five links ship in `hidden lg:flex` only, so the
   island exists purely for the toggle + the shared ButtonLink CTA).
2. `Testimonials` — the prev/next quote carousel (active index state).
3. `Contact` — the validated contact form (field state, error alerts,
   success panel).
4. `Faq` — the five-question accordion (one panel open at a time;
   the reference starts with **none** open, so no answer ships in the
   SSR output).

Every other band is static `.astro` markup: the hero (with its
terminal window), stats band, features grid, CTA band and footer are
pure HTML, rendered with zero client JS.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Endpoint", anchor links to the page's sections, a "Get API Key"
button, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Endpoint page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Endpoint" and links to Products, Pricing, About, Blog, and Contact
- **AND** the navbar SHALL show a "Get API Key" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with an eyebrow line, a
headline, a blurb, two CTA buttons, a stats row, and a terminal
window.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Ship Better APIs Faster"
- **AND** it SHALL show an eyebrow line, a blurb, a "Get Free API Key" CTA, and a "View Documentation" CTA
- **AND** it SHALL show the stats (1M+ Developers, 50B+ API Calls/mo, 99.999% Uptime, 200+ SDKs)
- **AND** it SHALL show a terminal window with CLI command lines

### Requirement: Stats band

The system SHALL render a stats band repeating the hero metrics.

#### Scenario: Stats band content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show four metrics (Developers, API Calls/mo, Uptime, SDKs) with their values

### Requirement: Features section

The system SHALL render a features section with a heading and six
feature cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything You Need to Ship APIs"
- **AND** it SHALL show six feature cards with titles (API Gateway, Rate Limiting, Authentication, Analytics Dashboard, Webhook Management, SDK Generation) and blurbs

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and a
carousel of quotes with previous/next controls (React island).

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Trusted by Engineering Teams"
- **AND** it SHALL show a testimonial quote with an author name and role

#### Scenario: Testimonial navigation

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user activates the next or previous control
- **THEN** the carousel SHALL show the following or preceding testimonial
- **AND** the controls SHALL wrap around at both ends of the list

### Requirement: Contact section

The system SHALL render a contact section with a validated form and
contact info cards (React island).

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show a form with Full Name, Email Address, Phone Number, Project Type, and Project Details fields and a "Send Message" button
- **AND** it SHALL show contact info cards (Phone, Email, Address, Office Hours)

#### Scenario: Form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits the form with an invalid email
- **THEN** the form SHALL show a validation error and not submit
- **AND** when the user submits a valid form, a success message SHALL be shown

### Requirement: FAQ section

The system SHALL render an FAQ section with an accordion of questions
(React island).

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show five accordion questions

#### Scenario: Accordion toggle

- **GIVEN** an FAQ item is displayed
- **WHEN** the user activates its toggle button
- **THEN** the answer SHALL expand/collapse accordingly
- **AND** no answer SHALL be open on first render (matching the reference)

### Requirement: CTA band

The system SHALL render a call-to-action band with a heading and two
buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Ready to Ship Better APIs?"
- **AND** it SHALL show "Get Free API Key" and "Talk to Sales" buttons

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show three link columns (Products, Developers, Company) and a brand blurb
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Astro page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the header, hero, stats band, features, testimonials, contact, FAQ, CTA band, and footer in order
- **AND** the document title SHALL be "Endpoint — Astro Template"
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
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/endpoint/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/endpoint/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the site name "Endpoint", the five section links, the "Get API Key" button and the dark-mode toggle
- [x] Hero section — a level-1 heading "Ship Better APIs Faster" with both CTAs, the stats row and the terminal window
- [x] Stats band — four metrics (Developers, API Calls/mo, Uptime, SDKs) with their values
- [x] Features section — the heading "Everything You Need to Ship APIs" and six feature cards
- [x] Testimonials section — the heading "Trusted by Engineering Teams" and the prev/next carousel (island)
- [x] Contact section — the heading "Start Building Today", the five-field validated form and the four contact info cards (island)
- [x] FAQ section — the heading "Frequently Asked Questions" and five expandable questions (island, none open first)
- [x] CTA band — the heading "Ready to Ship Better APIs?" and both CTAs
- [x] Footer — three link columns, three socials and the copyright line
- [x] Page composition — banner / main / contentinfo landmarks, title "Endpoint — Astro Template", exactly 4 islands
- [x] Tokens — the orange primary ramp replaces the shared indigo scale; Outfit ships; the class-based dark variant exists
