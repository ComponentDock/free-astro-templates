# Template: Forma (Design Studio Template)

## Purpose

Forma is a single-page design studio landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/forma` in
free-react-templates (the "Atelier" ColorLib free template — see
TEMPLATES.md), built under a different name with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript + React islands
only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Atelier" — interior design studio template
  (source: https://colorlib.com/wp/template/atelier/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/forma`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` pages + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/atelier/ and the TEMPLATES.md
  screenshot (`atelier-template.jpg`).

✅ **Pointer status — live reference re-probed at Astro prep time
(2026-12-17):** `https://preview.colorlib.com/theme/atelier/` answers
**HTTP 200**, 103,351 B `text/html; charset=utf-8`; its stylesheet
`https://preview.colorlib.com/theme/atelier/_astro/Base.C6KfloYb.css`
is **56,193 B** as fetched this run and carries the gold palette and
both typefaces the React port implemented: `#c49536` ×9, `#a87a2a` ×16,
`#d4a854` ×10, `#8c6124` ×6, `#030712` ×3, `#111827` ×11,
`Playfair` ×1, `DM Sans` ×1. The React prep recorded the same
stylesheet hash (`52ae2615565f…`, 56,194 B) — the live build still
paints the same palette and typefaces. The React spec additionally
records that `apps/forma` was built from the Cloudflare Pages mirror's
tokens before the migration; this port follows the React app 1:1.

- **Section order (1:1, from the React reference):** Navbar (sticky
  header) → Hero (`#home`, "Transforming Spaces Into Extraordinary
  Experiences") → Services (`#services`, "Comprehensive Design
  Services" + 6 icon cards) → Portfolio (`#portfolio`, "Featured
  Projects" + 6-project gallery) → Process (`#process`, "How We Work" +
  4 numbered steps) → Testimonials (`#testimonials`, "What Our Clients
  Say" + carousel) → Awards (`#awards`, "Awards & Accolades" + 6 award
  items) → FAQ (`#faq`, "Frequently Asked Questions" + 5-question
  accordion) → Contact (`#contact`, "Start Your Design Journey" +
  validated form + 4 info cards) → CTA band (`aria-label="Call to
action"`, "Ready to Transform Your Space?") → Footer.
- **Design tokens (from the React port's `index.css`, re-probed live
  at prep time):** primary **gold/bronze** ramp `#fbf6ec 50 → #f5ead2
100 → #ead3a5 200 → #ddba74 300 → #d4a854 400 → #c49536 500 → #a87a2a
600 → #8c6124 700 → #6f4c1f 800 → #573a1a 900`; surfaces `paper
#f9fafb` / `ink #111827` / `body #6b7280` / `muted #9ca3af` / `night
#030712` / `carbon #111827` / `slate #1f2937`; `@custom-variant dark`
  (class toggle on `<html>` — the design ships **light**); **Playfair
  Display** (`--font-serif`) + **DM Sans** (`--font-sans`) in one
  Google Fonts `<link>` (DM Sans 400–700, Playfair Display 400–800).
- **Recreation decisions:** no assets copied — the hero background and
  the six portfolio images are seeded picsum placeholders
  (`picsum.photos/seed/forma-hero/1920/1080`,
  `picsum.photos/seed/forma-port-<n>/800/600`); icons are lucide
  geometries inlined as SVG; brand icons (GitHub / X / LinkedIn) inline
  as filled paths; Google Fonts via `<link>`; gold accent redeclared
  after the shared `tokens.css`.

Forma lives in `apps/forma` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, Card, cn).

## Astro interactivity policy

Exactly **four React islands** (all `client:load`), matching the
behaviour the React reference actually has:

1. `Navbar` — dark-mode class toggle on `<html>` (the reference ships
   no mobile menu: the six links live in `hidden lg:flex` only, so the
   island exists purely for the toggle + the shared ButtonLink CTA).
2. `Testimonials` — the prev/next quote carousel (active index state).
3. `Contact` — the validated contact form (field state, error alerts,
   success panel).
4. `Faq` — the five-question accordion (one panel open at a time; the
   reference starts with **none** open, so no answer ships in the SSR
   output).

Every other band is static `.astro` markup: the hero (with its seeded
background image), services grid, portfolio gallery, process steps,
awards grid, CTA band and footer are pure HTML, rendered with zero
client JS.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Forma", anchor links to the page's sections, a "Book Consultation"
button, and a dark-mode toggle button (React island).

#### Scenario: Navbar content

- **GIVEN** the Forma page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Forma" and links to About, Portfolio, Services, Pricing, Blog, and Contact
- **AND** the navbar SHALL show a "Book Consultation" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with an eyebrow, a serif
headline, a blurb, and two CTA buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Transforming Spaces Into Extraordinary Experiences"
- **AND** it SHALL show an eyebrow line, a blurb, and primary and outline CTA buttons

### Requirement: Services section

The system SHALL render a services section with a heading and six
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Comprehensive Design Services"
- **AND** it SHALL show six service cards with titles (Residential Design, Commercial Design, Hospitality Design, Color & Material Consulting, Space Planning, Renovation Management) and blurbs

### Requirement: Portfolio section

The system SHALL render a portfolio section with a gallery of six
projects.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL contain a heading "Featured Projects"
- **AND** it SHALL show six project captions (Coral Gables Residence, SoFi Office Complex, The Setai Penthouse, Mandarin Oriental Suite, Wynwood Gallery, Brickell Heights Loft)

### Requirement: Process section

The system SHALL render a process section with a heading and four
steps.

#### Scenario: Process content

- **GIVEN** the page is rendered
- **WHEN** the process section is displayed
- **THEN** it SHALL contain a heading "How We Work"
- **AND** it SHALL show four steps (Consult, Design, Refine, Execute)

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and a
carousel of client quotes with previous/next controls (React island).

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Clients Say"
- **AND** it SHALL show a client quote with an author name and role

#### Scenario: Testimonial navigation

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user activates the next or previous control
- **THEN** the carousel SHALL show the following or preceding testimonial
- **AND** the controls SHALL wrap around at both ends of the list

### Requirement: Awards section

The system SHALL render an awards section with a heading and six
award items.

#### Scenario: Awards content

- **GIVEN** the page is rendered
- **WHEN** the awards section is displayed
- **THEN** it SHALL contain a heading "Awards & Accolades"
- **AND** it SHALL show six award items (Best Residential Design, Hospitality Design Award, Innovation in Commercial Design, Emerging Studio of the Year, Sustainable Design Leader, Top 50 Interior Designers)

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

### Requirement: Contact section

The system SHALL render a contact section with a validated form and
contact info cards (React island).

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show a form with Full Name, Email Address, Phone Number, Project Type, and Project Details fields and a "Send Message" button
- **AND** it SHALL show contact info cards (Phone, Email, Studio, Studio Hours)

#### Scenario: Form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits the form with an invalid email
- **THEN** the form SHALL show a validation error and not submit
- **AND** when the user submits a valid form, a success message SHALL be shown

### Requirement: CTA band

The system SHALL render a call-to-action band with a heading and two
buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Ready to Transform Your Space?"
- **AND** it SHALL show "Book a Consultation" and "View Portfolio" buttons

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show three link columns (Studio, Services, Resources) and a brand blurb
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Astro page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the header, hero, services, portfolio, process, testimonials, awards, FAQ, contact, CTA band, and footer in order
- **AND** the document title SHALL be "Forma — Astro Template"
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
under `apps/forma/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/forma/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the site name "Forma", the six section links, the "Book Consultation" button and the dark-mode toggle (island)
- [x] Hero section — a level-1 heading "Transforming Spaces Into Extraordinary Experiences" with both CTAs on the seeded background
- [x] Services section — the heading "Comprehensive Design Services" and six service cards
- [x] Portfolio section — the heading "Featured Projects" and the six-project gallery
- [x] Process section — the heading "How We Work" and four numbered steps
- [x] Testimonials section — the heading "What Our Clients Say" and the prev/next carousel (island)
- [x] Awards section — the heading "Awards & Accolades" and six award items
- [x] FAQ section — the heading "Frequently Asked Questions" and five expandable questions (island, none open first)
- [x] Contact section — the heading "Start Your Design Journey", the five-field validated form and the four contact info cards (island)
- [x] CTA band — the heading "Ready to Transform Your Space?" and both CTAs
- [x] Footer — three link columns, three socials and the copyright line
- [x] Page composition — header / main / footer landmarks, title "Forma — Astro Template", exactly 4 islands
- [x] Tokens — the gold primary ramp replaces the shared indigo scale; Playfair Display + DM Sans ship; the class-based dark variant exists
