# Template: Arlo (Portfolio Template)

## Purpose

Arlo is a single-page portfolio landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/arlo` in
free-react-templates (the "Alex Rivera" ColorLib free template — see
TEMPLATES.md), built under a different name with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript + React islands
only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Alex Rivera" — personal portfolio template
  (source: https://colorlib.com/wp/template/alex-rivera/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/arlo`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React-router code into Astro `.astro` pages + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/alex-rivera/ and the TEMPLATES.md
  screenshot (`alexrivera-template-1771943723675.jpg`).

✅ **Pointer status — live reference re-probed at Astro prep time
(2026-12-17):** `https://preview.colorlib.com/theme/alexrivera/`
answers **HTTP 200**, 105,858 B (sha256 `cd02d98d367f8206…`); its
stylesheet `https://preview.colorlib.com/theme/alexrivera/_astro/Base.DSJ9xNgp.css`
is **62,363 B sha256 `da08a59639910283…`** — byte-identical to the
React prep's measurement — and carries `#7c3aed` ×10 plus
`font-family:Inter` and `Space Grotesk`.

⚠️ **Known divergence (documented, not fixed):** the live sheet paints
a **purple** accent (`#7c3aed`), while the React recreation implements
a **yellow** ramp (`#facc15`) — the React port was built from the
pre-migration mirror's tokens and the React spec records that it
follows the mirror, not today's preview host. This Astro port follows
the React app 1:1 (the instruction is to port the React source), so it
ships yellow too. The live evidence above is recorded here so a future
re-theme decision has the numbers.

- **Section order (1:1):** Navbar (About, Skills, Projects, Experience,
  Contact) → Hero (`#home`, "I design & build digital experiences") →
  About (`#about`, "About Me") → Expertise (`#skills`, "My Expertise" +
  Frontend, Backend, Design) → Featured Work (`#projects` +
  E-commerce Platform, Design System, Analytics Dashboard, Mobile
  Fitness App) → Experience (`#experience`, "Career Journey") →
  Testimonials (`#testimonials`, "What Clients Say") → FAQ (`#faq`,
  "Frequently Asked Questions") → Contact (`#contact`, "Let's Work
  Together") → Footer.
- **Design tokens (from the React port's `index.css`, measured from the
  reference's bundled CSS):** yellow primary ramp
  `#fefce8 50 → #fef9c3 100 → #fef08a 200 → #fde047 300 → #facc15 400 →
#eab308 500 → #ca8a04 600 → #a16207 700 → #854d0e 800 → #713f12 900`;
  gray neutrals; `@custom-variant dark` (class toggle on `<html>` —
  the design ships **light**); **Inter** (`--font-sans`) + **Space
  Grotesk** (`--font-display`) in one Google Fonts link.
- **Recreation decisions:** no assets copied — this design ships
  **zero photos** (0 `<img>`); icons are lucide geometries inlined as
  SVG; brand icons (GitHub / X / LinkedIn) inline; Google Fonts via
  `<link>`; yellow accent redeclared after the shared `tokens.css`.

Arlo lives in `apps/arlo` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, Card, cn).

## Astro interactivity policy

Exactly **two React islands** (both `client:load`), matching the
behaviour the React reference actually has:

1. `Navbar` — dark-mode class toggle on `<html>` + mobile menu open
   state (the React reference owns both with `useState`).
2. `Faq` — the four-question accordion (one panel open at a time,
   first open on load).

Every other band is static `.astro` markup: the hero, about,
expertise, projects, experience, testimonials and footer are pure
HTML, and the contact form is a plain `<form>` (its React version only
calls `preventDefault()` — no state, no validation — and its CTA is a
`mailto:` link, so no JS ships for it; the reference's no-handler
behaviour is preserved by having no submit button at all).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Arlo",
anchor links to the page's sections, a mobile menu, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Arlo page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Arlo" and links to About, Skills, Projects, Experience and Contact
- **AND** the navbar SHALL ship a mobile menu (hidden on `md:` and up)
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the hamburger button is pressed
- **THEN** the mobile menu SHALL become visible and the button SHALL report `aria-expanded="true"`
- **AND** activating any menu link SHALL close the menu again

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb and
two CTAs.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "I design & build digital experiences"
- **AND** it SHALL show a blurb
- **AND** it SHALL link "View My Work" to `#projects` and "Let's Talk" to `#contact`

### Requirement: About section

The system SHALL render an about section with a heading and at least two
paragraphs.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "About Me"
- **AND** it SHALL show at least two paragraphs of biography copy

### Requirement: Expertise section

The system SHALL render an expertise section with a heading and at least
three skill cards.

#### Scenario: Expertise content

- **GIVEN** the page is rendered
- **WHEN** the expertise section is displayed
- **THEN** it SHALL contain a heading "My Expertise"
- **AND** it SHALL show at least three skill cards (Frontend, Backend, Design) with blurbs

### Requirement: Featured work section

The system SHALL render a featured work section with a heading and at
least three project cards.

#### Scenario: Featured work content

- **GIVEN** the page is rendered
- **WHEN** the featured work section is displayed
- **THEN** it SHALL contain a heading "Featured Work"
- **AND** it SHALL show at least three project cards (E-commerce Platform, Design System, Analytics Dashboard) with titles and blurbs

### Requirement: Experience section

The system SHALL render a career timeline section with a heading and at
least three roles.

#### Scenario: Experience content

- **GIVEN** the page is rendered
- **WHEN** the experience section is displayed
- **THEN** it SHALL contain a heading "Career Journey"
- **AND** it SHALL show at least three roles with titles and companies

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and at
least three client quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Clients Say"
- **AND** it SHALL show at least three testimonials with names and roles

### Requirement: FAQ section

The system SHALL render an FAQ section with a heading and at least three
expandable questions, shipped as a React island (the accordion needs
state).

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show at least three questions whose answers expand and collapse

#### Scenario: Accordion state

- **GIVEN** the FAQ island has loaded
- **WHEN** the page first renders
- **THEN** the first question SHALL be open (`aria-expanded="true"`) and the rest closed
- **AND** activating a question SHALL toggle its answer

### Requirement: Contact section

The system SHALL render a contact section with a heading, contact
details, and a message form (static markup — no client JS).

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Let's Work Together"
- **AND** it SHALL show contact details and a form with name, email, and message fields
- **AND** the form's CTA SHALL be a `mailto:hello@arlo.dev` link

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Explore, Resources, Contact) and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Astro page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Arlo — Portfolio Template"
- **AND** the page SHALL ship exactly 2 React islands (Navbar, Faq)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/arlo/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/arlo/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the site name "Arlo", the five section links, the mobile menu and the dark-mode toggle
- [x] Hero section — a level-1 heading "I design & build digital experiences" with both CTAs
- [x] About section — the heading "About Me" and two paragraphs
- [x] Expertise section — the heading "My Expertise" and three skill cards
- [x] Featured work section — the heading "Featured Work" and four project cards
- [x] Experience section — the heading "Career Journey" and four roles
- [x] Testimonials section — the heading "What Clients Say" and three testimonials
- [x] FAQ section — the heading "Frequently Asked Questions" and four expandable questions (island, first open)
- [x] Contact section — the heading "Let's Work Together", contact details and the static name/email/message form
- [x] Footer — three link columns, three socials and the copyright line
- [x] Page composition — banner / main / contentinfo landmarks, title "Arlo — Portfolio Template", exactly 2 islands
- [x] Tokens — the yellow primary ramp replaces the shared indigo scale; Inter + Space Grotesk ship; the class-based dark variant exists
