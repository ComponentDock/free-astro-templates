# Template: Cortex (AI Agent Platform)

## Purpose

Cortex is a single-page AI agent platform landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Agentforge" website template (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with React islands only where the design needs
behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Agentforge" — AI agent platform template
  (source: https://colorlib.com/wp/template/agentforge/).
- **Primary reference for this port:** the React recreation at
  `/root/free-react-templates/apps/cortex` — it already implemented the
  design faithfully, so this app ports it section-for-section (layout,
  copy, colours, fonts, responsive behaviour). The live preview
  (https://preview.colorlib.com/theme/agentforge/) and the TEMPLATES.md
  screenshot (`agentforge-template-1771944000058.jpg`) are secondary
  references.
- **Live preview re-probed at prep time (2026-12-17):** `GET
https://preview.colorlib.com/theme/agentforge/` → **HTTP 200**, 80,888 B
  `text/html` — the same size the React prep recorded; its stylesheet
  `https://preview.colorlib.com/theme/agentforge/_astro/Base.Doq5tvlT.css`
  → **HTTP 200**, 64,808 B, sha256 `d40abb483f9835309add7222ba2b66fef5abb972ab6f58efac1c5452d4f8b0c0`
  (prefix `d40abb483f98…` — identical to the React prep's hash) carrying
  `#059669` ×20 (incl. alpha variants), `#34d399` ×12, `#10b981` ×8,
  `#047857` ×6 and `font-family:Manrope`, so the live build still matches
  the design the React port follows.
- **Section order (1:1, from the React reference):**
  1. Navbar (React island): Bot logo tile + "Cortex" wordmark → `#home`,
     six desktop links Platform / Pricing / Integrations / About / Blog /
     Contact, "Start Building" CTA → `#contact`, Moon/Sun dark-mode
     toggle, hamburger menu.
  2. Hero (static, `#home`): badge "Trusted by 10,000+ developers
     worldwide", h1 "Build Autonomous AI Agents", blurb, "Start Building
     Free" + "View Documentation" CTAs, stats row (100K+ Agents
     Deployed, 5B+ Tasks Completed, 200+ Integrations, 99.99% Uptime),
     Python code panel (`agent.py`).
  3. Features (static, `#platform`): "Everything You Need to Build AI
     Agents" + six cards (Agent Builder, Workflow Orchestration,
     Knowledge Base, Multi-Agent Teams, API Gateway, Monitoring &
     Observability).
  4. Social proof (static, `#about`): "Trusted by AI Teams Everywhere" +
     two testimonial figures (Sarah Chen, Marcus Webb).
  5. Contact (React island, `#contact`): "Talk to Our Team" + form
     (Full Name, Email Address, Phone Number, Project Type, Project
     Details, Send Message) + Phone / Email / Address / Office Hours
     info cards.
  6. FAQ (React island, `#faq`): "Frequently Asked Questions" +
     accordion of four Q&As (first open on load).
  7. CTA band (static): "Ready to Build Your First Agent?" + "Start
     Building Free" / "Read the Docs".
  8. Footer (static): Platform / Resources / Company link columns,
     GitHub / X / LinkedIn socials, copyright, Component Dock credit.
- **Design tokens extracted from the DOM + CSS (via the React port's
  `index.css`, values confirmed in the live sheet above):**
  - Primary **emerald green `#059669`** (`--color-primary-600`; scale:
    `#34d399` 400 / `#10b981` 500 / `#059669` 600 / `#047857` 700) —
    solid buttons, links, highlights.
  - Dark surfaces `gray-950 #030712` / `gray-900 #111827` / `gray-800
#1f2937`; light surfaces `gray-50` / `gray-100`.
  - Body text `gray-400/500/600`, headings `gray-900`, white on dark.
  - Font: **"Manrope"** (Google Fonts, weights 300–800).
  - Buttons: `rounded-lg`, solid primary (`bg-primary-600 text-white`,
    hover `primary-700`); outline variant with `border border-gray-300`.
  - Cards: `rounded-2xl`, white with subtle border/shadow (dark:
    `gray-800`).
- **Recreation decisions:** the code panel is recreated as plain text
  (no asset copy); this design ships **no photos** (no `<img>` anywhere
  in the reference); icons → lucide geometries inlined as SVG (static
  bands via `Icon.astro`, the footer's brand glyphs via
  `BrandIcon.astro`, island glyphs inline in the TSX); Manrope via one
  Google Fonts `<link>`; light-default + class-based dark mode matching
  the original's `dark:` classes; emerald primary ramp redeclared after
  the shared `tokens.css` so the shared indigo scale is replaced.

Cortex lives in `apps/cortex`. Interactive behaviour ships as exactly
**three React islands** (`Navbar` — dark flip + hamburger + mobile
menu; `Contact` — form validation + success state; `Faq` — accordion;
all `client:load`); every other section is static `.astro` markup.
Islands may use shared React components from `packages/ui` (`Button`,
`ButtonLink`, `cn`); static pages render the same class sets as plain
anchors, resolved with the real `tailwind-merge`.

## Design tokens

<!-- brand-claim:2026-12-17 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                                                                                                  |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Brand (stated in this prep) | `#059669` | live sheet paints it ×20 incl. alpha variants (e.g. `border-primary-600{border-color:#059669}`, `--tw-shadow-color:#05966940`) — `Base.Doq5tvlT.css` (64,808 B, sha256 `d40abb483f98…`) · <https://preview.colorlib.com/theme/agentforge/> |

Recorded so the palette is machine-readable: the prep already states
this colour in its design notes, and this row carries the same value
with the live-sheet evidence (re-probed 2026-12-17, hashes match the
React prep). The port's own `@theme static` scale uses the React port's
ramp (`primary-600 #059669`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Cortex",
anchor links to the page's sections, a "Start Building" call-to-action,
and a dark-mode toggle button. The navbar ships as a React island
(`client:load`) because it owns state (dark-mode class + menu
open/close).

#### Scenario: Navbar content

- **GIVEN** the Cortex page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Cortex" and links to Platform, Pricing, and Contact
- **AND** the navbar SHALL show a "Start Building" CTA link
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the menu button
- **THEN** a mobile menu SHALL open with the same section links plus the Start Building action
- **AND** the user SHALL be able to close it (close control or link click)

### Requirement: Hero section

The system SHALL render a hero with a trust badge, a level-1 headline,
a blurb, two CTA buttons, a statistics row, and a code panel.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Build Autonomous AI Agents"
- **AND** it SHALL show a badge, a blurb, and "Start Building Free" and "View Documentation" buttons
- **AND** it SHALL show statistics for agents deployed, tasks completed, integrations, and uptime
- **AND** it SHALL show a code panel with a Python agent example

### Requirement: Features section

The system SHALL render a features section with a heading and at least
six feature cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything You Need to Build AI Agents"
- **AND** it SHALL show six feature cards titled Agent Builder, Workflow Orchestration, Knowledge Base, Multi-Agent Teams, API Gateway, and Monitoring &amp; Observability, each with a blurb

### Requirement: Social proof section

The system SHALL render a social-proof section with a heading and
testimonials.

#### Scenario: Social proof content

- **GIVEN** the page is rendered
- **WHEN** the social-proof section is displayed
- **THEN** it SHALL show a heading "Trusted by AI Teams Everywhere"
- **AND** it SHALL show at least two testimonial quotes with authors

### Requirement: Contact section

The system SHALL render a contact section with a heading, a validated
form, and contact information cards. The section ships as a React island
(`client:load`) because the form owns validation and success state.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show a heading "Talk to Our Team" and a form with Full Name, Email Address, Phone Number, Project Type, and Project Details fields and a Send Message submit button
- **AND** it SHALL show Phone, Email, Address, and Office Hours details

#### Scenario: Form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits the form with an invalid email
- **THEN** an error message SHALL be shown and the message SHALL NOT be sent

#### Scenario: Successful submit

- **GIVEN** the contact form is displayed
- **WHEN** the user fills every field with valid values and submits
- **THEN** the form SHALL show a success confirmation

### Requirement: FAQ section

The system SHALL render an FAQ section with a heading and an accordion
of questions. The section ships as a React island (`client:load`)
because the accordion owns open/close state.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show a heading "Frequently Asked Questions"
- **AND** it SHALL show at least four questions

#### Scenario: Expand and collapse

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question
- **THEN** the answer SHALL be revealed
- **AND** activating it again SHALL hide the answer

### Requirement: CTA band

The system SHALL render a closing CTA band with a heading and buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL show a heading "Ready to Build Your First Agent?"
- **AND** it SHALL show "Start Building Free" and "Read the Docs" buttons

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Platform, Resources, and Company link columns and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Static-first page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title, shipping exactly three React
islands — the Navbar, the Contact form and the FAQ accordion
(`client:load`). Every other section SHALL be static `.astro` markup
that ships no client JavaScript.

#### Scenario: Full page render

- **GIVEN** the Cortex app is built
- **WHEN** the exported `dist/index.html` is inspected
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Cortex — AI Agent Platform Template"
- **AND** the page SHALL contain exactly three `astro-island`s with `client="load"`

#### Scenario: Static sections ship as HTML

- **GIVEN** the built page
- **WHEN** the hero, features, social-proof and CTA sections are inspected
- **THEN** they SHALL be plain HTML elements (no island wrapper)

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
under `apps/cortex/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/cortex/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Cortex" and links to Platform, Pricing, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Build Autonomous AI Agents"
- [x] Features section — it SHALL contain a heading "Everything You Need to Build AI Agents"
- [x] Social proof section — it SHALL show a heading "Trusted by AI Teams Everywhere"
- [x] Contact section — it SHALL show a heading "Talk to Our Team" and a form with Full Name, Email Address, Phone Number, Project Type, and Project Details fields and a Send Message submit button
- [x] FAQ section — it SHALL show a heading "Frequently Asked Questions"
- [x] CTA band — it SHALL show a heading "Ready to Build Your First Agent?"
- [x] Footer — it SHALL show Platform, Resources, and Company link columns and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark, with exactly three client:load islands
- [x] Contact validation — an invalid submit SHALL show error alerts and no success state; a valid submit SHALL show the success confirmation
- [x] FAQ accordion — the first question ships open; activating a question reveals its answer and activating it again hides it
