# Template: Motif (App Landing Page)

## Purpose

Motif is a single-page creative-business landing template in the
free-astro-templates monorepo. It is an original Astro recreation of the
free "Mosh" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with React only where behaviour genuinely needs it.

## Design reference (replication findings)

- **Original:** "Mosh" — creative business template
  (source link recorded in TEMPLATES.md).
- **Demo DOM analyzed:** the live preview + TEMPLATES.md screenshot
  (`mosh-free-template.jpg`) are the visual reference; the section copy,
  tokens and structure below follow the React recreation
  (`free-react-templates/apps/motif`), which analyzed the demo DOM and
  `style.css` (33KB) and implemented this design faithfully.
- **Section order (1:1 with the React reference):** Navbar (Home, About
  Us, Services, Portfolio, Contact + Login + dark-mode toggle) → Hero
  ("A Clean and Modern Template" + "Get your freebie template now!") →
  numbered highlights (01. No1 in Sales! … 06. Great Support) → Clients
  ("clients / All our clients love our work") → Services ("What you get
  if you start your business with us" + Development, Design, SEO) →
  feature cards (No1 in Sales!, Documentation inside, Modern Design,
  Marketing Strategist) → Portfolio ("Our Work / See our Online
  Portfolio") → Workflow ("This is how we work on Projects" + numbered
  steps) → Call-to-action ("Give us a shout / Are you Ready to have a
  Talk?" + Contact Us) → Footer.
- **Design tokens (from the React reference's measured token block):**
  primary blue `#4a7aec` (full 50–900 scale), dark text `ink #211b31`,
  secondary `muted #404551`, light gray `paper #f1f2f3`; font **Roboto**
  (400/500/700/900) via Google Fonts. Class-based dark mode
  (`@custom-variant dark`), flipped by the Navbar island.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/motif-<n>/<w>/<h>`); icons → lucide geometry
  rendered by `Icon.astro` / inlined SVG; no assets copied.

Motif lives in `apps/motif`; shared `ButtonLink`/`Button` class sets are
resolved into static markup with the real `tailwind-merge` (Hero and CTA
keep `h-10 text-sm`, drop the base `rounded-lg px-4 bg-primary-600`
conflicts).

## Architecture: static pages + islands

- Every band ships as static `.astro` markup (zero client JS): Hero,
  Highlights, Clients, Services, FeatureCards, Portfolio, Workflow,
  CallToAction, Footer + SocialLinks, Icon.
- **Exactly one React island** (`client:load`): `Navbar` — the sticky
  bar's dark-mode flip (`.dark` on `<html>`) needs state. Everything else
  is behaviour-free and stays static.
- `.astro` files cannot be instrumented by the coverage provider, so the
  static page is verified by (a) `npx astro check` clean and (b) a
  build-output test asserting the exported `dist/index.html` contains the
  required sections, icon geometry, tokens and the Component Dock footer
  link (see docs/verification.md).

## Design tokens

| Token               | Value           | Evidence in the reference                                                        |
| ------------------- | --------------- | -------------------------------------------------------------------------------- |
| Brand (primary 500) | `#4a7aec`       | React reference token block measured from the demo `style.css` (buttons/accents) |
| Primary light       | `#a2baff` (200) | highlights numeral / gradients                                                   |
| Ink                 | `#211b31`       | dark text + footer surface                                                       |
| Muted               | `#404551`       | secondary text                                                                   |
| Paper               | `#f1f2f3`       | light section backgrounds                                                        |

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Motif",
anchor links to the page's sections, a "Login" link, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Motif page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Motif" and links to Home, About Us, Services, Portfolio, and Contact
- **AND** the navbar SHALL show a "Login" link and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline and a "Get
your freebie template now!" call-to-action.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "A Clean and Modern Template"
- **AND** it SHALL show a "Get your freebie template now!" call-to-action linking to `#services`

### Requirement: Highlights section

The system SHALL render a highlights section with six numbered items.

#### Scenario: Highlights content

- **GIVEN** the page is rendered
- **WHEN** the highlights section is displayed
- **THEN** it SHALL show numbered items including "No1 in Sales!", "Online Marketing", and "Modern Design"
- **AND** each item SHALL render its lucide icon geometry inline

### Requirement: Clients section

The system SHALL render a clients section with a heading and a row of
client logos.

#### Scenario: Clients content

- **GIVEN** the page is rendered
- **WHEN** the clients section is displayed
- **THEN** it SHALL contain a heading "All our clients love our work"
- **AND** it SHALL show six seeded client logo images

### Requirement: Services section

The system SHALL render a services section with a heading and three
service items.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "What you get if you start your business with us"
- **AND** it SHALL show services titled "Development", "Design", and "SEO"

### Requirement: Feature cards section

The system SHALL render a feature-cards section with four cards titled
with value propositions.

#### Scenario: Feature cards content

- **GIVEN** the page is rendered
- **WHEN** the feature cards section is displayed
- **THEN** it SHALL show cards titled "No1 in Sales!", "Documentation inside", "Modern Design", and "Marketing Strategist"

### Requirement: Portfolio section

The system SHALL render a portfolio section with a heading and a grid of
six project cards.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL contain a heading "See our Online Portfolio"
- **AND** it SHALL show six project cards with seeded images and name captions

### Requirement: Workflow section

The system SHALL render a workflow section with a heading and four
numbered steps.

#### Scenario: Workflow content

- **GIVEN** the page is rendered
- **WHEN** the workflow section is displayed
- **THEN** it SHALL contain a heading "This is how we work on Projects"
- **AND** it SHALL show four steps titled "This is the first step" … "This is the fourth step" with `1.`–`4.` badges

### Requirement: Call-to-action section

The system SHALL render a call-to-action band with a heading and a
"Contact Us" button.

#### Scenario: Call-to-action content

- **GIVEN** the page is rendered
- **WHEN** the call-to-action section is displayed
- **THEN** it SHALL contain the eyebrow "Give us a shout" and the heading "Are you Ready to have a Talk?"
- **AND** it SHALL show a "Contact Us" button linking to `#home`

### Requirement: Footer

The system SHALL render a footer with link columns, contact info,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the columns "About Motif", "Fast links", "Blog", and "Contact Info" with the address, phone, and email rows
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a `Copyright © <year> Motif. All rights reserved.` line

### Requirement: Page composition

The system SHALL compose all sections in a single static page with
header/main/footer landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Motif page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the Navbar in the header landmark, all sections in the main landmark, and the Footer in the footer landmark
- **AND** the document title SHALL be "Motif — App Landing Template"

### Requirement: Island budget

The page SHALL ship exactly one React island — the Navbar dark-mode
toggle (`client:load`). No other component may ship client JS.

#### Scenario: Single island

- **GIVEN** the built page
- **WHEN** `dist/index.html` is counted for `<astro-island`
- **THEN** exactly one island SHALL be present with `client="load"`

### Requirement: Static verification strategy

Because `.astro` files cannot be instrumented by the coverage provider,
the static page SHALL be verified by `npx astro check` (type/template
cleanliness) and by a build-output test that asserts the exported HTML
contains every required section, the app tokens in the built CSS, the
inline icon geometry, and the Component Dock footer link. React island
code keeps the 100 % coverage bar.

#### Scenario: Build-output assertions

- **GIVEN** the app has been built
- **WHEN** `src/build-output.test.ts` runs
- **THEN** it SHALL assert the title, each section's heading and key copy, the seeded image URLs, representative lucide geometry, the blue `#4a7aec` tokens, the absence of the shared indigo `#4f46e5`, and exactly one island

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer. The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/motif/` may contain the source site's name, its domain, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/motif/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Motif", links Home / About Us / Services / Portfolio / Contact, Login pill, dark-mode toggle island
- [x] Hero — level-1 heading "A Clean and Modern Template" + "Get your freebie template now!" → `#services`
- [x] Highlights — six numbered cards incl. "No1 in Sales!", "Online Marketing", "Modern Design" with inline lucide geometry
- [x] Clients — heading "All our clients love our work" + six seeded logos
- [x] Services — heading "What you get if you start your business with us" + Development / Design / SEO
- [x] Feature cards — "No1 in Sales!", "Documentation inside", "Modern Design", "Marketing Strategist"
- [x] Portfolio — heading "See our Online Portfolio" + six seeded project cards
- [x] Workflow — heading "This is how we work on Projects" + four numbered steps
- [x] Call-to-action — "Give us a shout" / "Are you Ready to have a Talk?" + "Contact Us" → `#home`
- [x] Footer — four columns, contact rows, three socials, copyright line
- [x] Page composition — header/main/footer landmarks + title "Motif — App Landing Template"
- [x] Island budget — exactly one `<astro-island client="load">` (Navbar)
- [x] Static verification — astro check clean + build-output test asserting sections, tokens, geometry, footer link
