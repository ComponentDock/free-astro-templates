# Template: Stratos (Cloud Platform Template)

## Purpose

Stratos is a single-page cloud platform landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/stratos` in
free-react-templates (the "Cloudnest" ColorLib free template — see
TEMPLATES.md), built under a different name with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript + React islands
only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Cloudnest" — cloud platform / SaaS template
  (source: https://colorlib.com/wp/template/cloudnest/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/stratos`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` pages + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/cloudnest/ and the TEMPLATES.md
  screenshot (`cloudnest-template-1771944017064.jpg`).

✅ **Pointer status — live reference re-probed at Astro prep time
(2026-12-18):** `https://preview.colorlib.com/theme/cloudnest/`
answers **HTTP 200**, 64,602 B `text/html; charset=utf-8`; its
stylesheet `https://preview.colorlib.com/theme/cloudnest/_astro/Base.Br5w7dWI.css`
is **65,014 B**, sha256
`e21f2a892cfd07e99965c489064669301bf0e659a37ba184a15ef8a6bad63569`
— byte-identical to the hash the React prep recorded — and carries the
palette and typeface the React port implemented: `#6366f1` ×9,
`#4f46e5` ×18, `#4338ca` ×6, `#818cf8` ×12, `#a5b4fc` ×4, `#38bdf8`
×2, `#030712` ×6, `#111827` ×12, `#1f2937` ×11 and `font-family:DM Sans`
(×1). The one token the React prep flagged as absent from the live
sheet is absent here too: `#1e1b4b` (indigo-950, the hero gradient's
`via` stop) = **0 hits** — the port follows the React app 1:1 for it.
The React prep's note stands: `apps/stratos` was built from the
Cloudflare Pages mirror's tokens before the migration.

- **Section order (1:1, from the React reference):** Navbar (sticky
  header island: Cloud tile + "Stratos" wordmark → `#home`, five
  desktop links Products (`#services`) / Pricing (`#faq`) / About
  (`#testimonials`) / Blog (`#cta`) / Contact (`#contact`), "Get
  Started Free" CTA → `#cta`, Moon/Sun dark toggle) → Hero (`#home`,
  `from-gray-950 via-primary-950 to-gray-950` gradient, badge
  "Trusted by 10,000+ developers worldwide", H1 "Deploy at the Speed
  of Light" with the gradient span, blurb, "Start Deploying Free" +
  "View Documentation" CTAs, four-stat dl 500K+ / 40+ / 99.99% /
  &lt;50ms, terminal mockup `stratos — zsh`) → Stats band
  (aria-label "Company statistics", border-y: 500K+ Deployments /
  40+ Global Regions / 99.99% Uptime SLA / 10K+ Active Teams) →
  Features (`#services`: "Products" pill, H2 "Everything You Need to
  Ship", six cards — App Hosting, Managed Databases, Edge Functions,
  Object Storage, Container Registry, Load Balancing) →
  Testimonials (`#testimonials`: H2 "Loved by Developers", three
  quote cards — Sarah Chen, Marcus Rodriguez, Aisha Patel) → FAQ
  (`#faq`: H2 "Frequently Asked Questions", five-item accordion) →
  CTA (`#cta`, aria-label "Start deploying": H2 "Ready to Ship
  Faster?", "Get Started Free" + "Talk to Sales") → Footer
  (`id="contact"`, dark: Cloud brand block, phone / email / address,
  GitHub / X / LinkedIn socials, Products / Developers / Company
  columns, copyright + Privacy Policy / Terms of Service / Style
  Guide).
- **Design tokens (from the React port's `index.css`, re-probed live at
  prep time):** primary = **indigo** ramp `#eef2ff 50 → #e0e7ff 100 →
#c7d2fe 200 → #a5b4fc 300 → #818cf8 400 → #6366f1 500 → #4f46e5
600 → #4338ca 700 → #3730a3 800 → #312e81 900 → #1e1b4b 950`
  (buttons `#4f46e5`, hover `#4338ca`, hero stat values `#818cf8`,
  pill text `#a5b4fc`, hero gradient `via` indigo-950 `#1e1b4b`),
  accent = sky `#38bdf8` (gradient text end stop), surfaces paper
  `#f9fafb` / ink `#111827` / body `#6b7280` / muted `#9ca3af` /
  night `#030712` / carbon `#111827` / slate `#1f2937`;
  `@custom-variant dark` (class toggle on `<html>` — the design ships
  **light**); **DM Sans** (Google Fonts `<link>` in the page head).
  The shared `tokens.css` indigo ramp already matches this design's
  primary for 50–700; the app's own `@theme static` block re-declares
  the full 50–950 ramp (the shared file stops at 700 — the hero needs
  `--color-primary-950`), the `accent-400` sky stop and the DM Sans
  stack, exactly like the React port's `index.css`.
- **Recreation decisions:** no assets copied — the three testimonial
  avatars are seeded picsum placeholders
  (`picsum.photos/seed/stratos-<n>/96/96`); icons are lucide
  geometries inlined as SVG (Cloud, Moon, Sun, ArrowRight, Rocket,
  Database, Zap, HardDrive, Container, Scale, ChevronDown, Phone, Mail,
  MapPin); brand icons (GitHub / X / LinkedIn) inline as filled paths;
  Google Fonts via `<link>`. The demo's separate pages (Pricing, About,
  Blog, Contact) become in-page anchors in the single-page
  recreation; the "terminal" is static markup (no typewriter JS).
- **Interactivity (2 islands, everything else static `.astro`):**
  `Navbar` (`client:load` — Moon/Sun dark flip toggling `.dark` on
  `<html>`) and `Faq` (`client:load` — five-question accordion, none
  open first). Hero / Stats / Features / Testimonials / Cta / Footer
  are static markup — the reference's testimonials are three plain
  quote cards (no carousel) and it ships no contact form.

Stratos lives in `apps/stratos` and uses shared components from
`packages/ui` (Button, ButtonLink, cn) inside the islands; the static
bands mirror the shared components' resolved class sets as plain markup
(a `.astro` page cannot render React components) — the four static
anchor class sets (hero primary, hero secondary, CTA white, CTA
outline) were resolved with the real `tailwind-merge` via the repo's
`cn()` (the React reference never passes `variant`, so all four resolve
from the default primary variant) and are asserted verbatim in the
build-output test; the navbar CTA's `size="sm"` set is the island's
own.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Stratos", anchor links to the page's sections, a "Get Started Free"
button, and a dark-mode toggle button. The navbar SHALL ship as a
React island.

#### Scenario: Navbar content

- **GIVEN** the Stratos page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Stratos" and links to Products, Pricing, About, Blog, and Contact
- **AND** the navbar SHALL show a "Get Started Free" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: No mobile menu

- **GIVEN** the page is rendered at any viewport width
- **WHEN** the navbar is inspected
- **THEN** the navbar SHALL contain only the desktop navigation — the
  reference ships no hamburger menu and this port SHALL NOT invent one

### Requirement: Hero section

The system SHALL render a full-width dark hero with a badge, a
level-1 headline with a gradient span, a blurb, two call-to-action
links, a four-item stats row, and a terminal mockup.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the badge "Trusted by 10,000+ developers worldwide"
- **AND** it SHALL contain a level-1 heading whose text mentions "Deploy at the" and "Speed of Light"
- **AND** it SHALL show a blurb about the developer-first cloud platform
- **AND** it SHALL show "Start Deploying Free" and "View Documentation" links

#### Scenario: Hero stats

- **GIVEN** the hero is displayed
- **WHEN** the stats row renders
- **THEN** it SHALL show 500K+ Deployments, 40+ Global Regions, 99.99% Uptime SLA, and &lt;50ms Global Latency

#### Scenario: Terminal mockup

- **GIVEN** the hero is displayed
- **WHEN** the terminal panel renders
- **THEN** it SHALL show a "stratos login" command line and a "Deployment successful!" status line

### Requirement: Stats band

The system SHALL render a stats band with four headline statistics.

#### Scenario: Stats band content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show 500K+ Deployments, 40+ Global Regions, 99.99% Uptime SLA, and 10K+ Active Teams

### Requirement: Features section

The system SHALL render a features section with a heading and six
feature cards, each with an icon, a title, and a description.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything You Need to Ship"
- **AND** it SHALL show six feature cards titled App Hosting, Managed Databases, Edge Functions, Object Storage, Container Registry, and Load Balancing

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and
three quote cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Loved by Developers"
- **AND** it SHALL show three testimonials with author names (Sarah Chen, Marcus Rodriguez, Aisha Patel) and roles

### Requirement: FAQ section

The system SHALL render an FAQ section with a heading and an
accordion of five questions, each expandable to reveal an answer. The
section SHALL ship as a React island.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show the question "What frameworks and languages does Stratos support?"
- **AND** none of the answers SHALL be visible before the user interacts

#### Scenario: Expanding an FAQ item

- **GIVEN** the FAQ section is displayed
- **WHEN** the user presses an FAQ question
- **THEN** the answer for that question SHALL be revealed
- **AND** pressing another question SHALL reveal its answer and collapse the previous one
- **AND** pressing the open question again SHALL hide its answer

### Requirement: CTA section

The system SHALL render a gradient call-to-action section with a
heading, a blurb, and two links.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Ready to Ship Faster?"
- **AND** it SHALL show a blurb about joining 10,000+ developers
- **AND** it SHALL show "Get Started Free" and "Talk to Sales" links

### Requirement: Footer

The system SHALL render a dark footer with a brand block, a blurb,
contact details, three link columns, socials, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Stratos" and a brand blurb
- **AND** it SHALL show contact details (phone, email, address)
- **AND** it SHALL show Products, Developers, and Company columns
- **AND** it SHALL show a copyright line and legal links (Privacy Policy, Terms of Service)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Stratos app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Stratos — Cloud Platform Template"
- **AND** the shipped HTML SHALL contain exactly two `client="load"`
  React islands (Navbar, Faq)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/stratos/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/stratos/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the site name "Stratos" (Cloud tile), the five section links, the "Get Started Free" button and the dark-mode toggle (island, no mobile menu)
- [x] Hero section — the badge "Trusted by 10,000+ developers worldwide", the level-1 heading "Deploy at the Speed of Light", both CTAs, the four-stat row and the terminal mockup
- [x] Stats band — 500K+ Deployments, 40+ Global Regions, 99.99% Uptime SLA and 10K+ Active Teams
- [x] Features section — the heading "Everything You Need to Ship" and the six feature cards with lucide icons
- [x] Testimonials section — the heading "Loved by Developers" and the three quote cards with seeded avatars
- [x] FAQ section — the heading "Frequently Asked Questions", five questions and the accordion behaviour (island)
- [x] CTA section — the "Ready to Ship Faster?" heading, the blurb and both CTAs
- [x] Footer — the site name "Stratos", the blurb, contact details, three columns, the socials and the copyright line
- [x] Page composition — header / main / footer landmarks, title "Stratos — Cloud Platform Template", exactly 2 islands
- [x] Tokens — the indigo primary ramp ships (indigo-950 for the hero gradient), DM Sans ships, the class-based dark variant exists
