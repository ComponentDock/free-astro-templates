# Template: Synapse (SaaS Landing Page)

## Purpose

Synapse is a single-page SaaS landing template in the free-astro-templates
monorepo. It is an original Astro recreation of the free "Nexus" website
template design (see TEMPLATES.md), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with
React only where behaviour genuinely needs it.

## Design reference (replication findings)

- **Original:** "Nexus" — SaaS software landing page
  (source link recorded in TEMPLATES.md).
- **Demo DOM analyzed:** the live preview + TEMPLATES.md screenshot
  (`nexus-free-template.jpg`) are the visual reference; the section copy,
  tokens and structure below follow the React recreation
  (`free-react-templates/apps/synapse`), which analyzed the demo DOM and
  `css/style.css` (66KB) and implemented this design faithfully.
- **Section order (1:1 with the React reference):** Navbar (Home, About,
  Services, Pricing, Contact + "Free Trial" + dark-mode toggle) → Hero
  ("Mass People Oriented Software" + Get Started / Download) → How It
  Works ("Stunning Visuals / How It work for you" + Easy to use,
  Unlimited Colors, Unique Features) → CTA split ("We've made a life that
  will change you" + Get Started Now) → Screenshots ("Unique Screens that
  work perfectly" + four seeded shots) → CTA split (inverted) → Pricing
  ("Choose Your Price Plan" + Real Basic $39 / Real Standard $69 /
  Real Premium $99) → Testimonials ("Feedback from Customers" + Mark
  Alviro Wiens and two more) → CTA split (repeat) → Impress ("Got
  Impressed to our features?" + Request Free Demo) → Footer.
- **Design tokens (from the React reference's measured token block):**
  primary blue `#3bacf0` (full 50–900 scale) with cyan `#62ddff` (300)
  and deep blue `#4dabff` (400), yellow `accent #f8b600`, dark text
  `ink #222222`, light surface `paper #f9f9ff`; fonts **Heebo**
  (display) + **Roboto** (body) via Google Fonts. Class-based dark mode
  (`@custom-variant dark`), flipped by the Navbar island.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/synapse-<n>/<w>/<h>`); icons → lucide geometry
  rendered by `Icon.astro` / inlined SVG; no assets copied.

Synapse lives in `apps/synapse`; shared `ButtonLink` class sets are
resolved into static markup with the real `tailwind-merge` (hero, CTA
splits, pricing and impress keep `h-10 text-sm` and drop the base
`rounded-lg px-4 bg-primary-600` conflicts).

## Architecture: static pages + islands

- Every band ships as static `.astro` markup (zero client JS): Hero,
  HowItWorks, CtaSplit, Screenshots, Pricing, Testimonials, Impress,
  Footer + SocialLinks, Icon.
- **Exactly one React island** (`client:load`): `Navbar` — the sticky
  bar's dark-mode flip (`.dark` on `<html>`) needs state. Everything else
  is behaviour-free and stays static.
- `.astro` files cannot be instrumented by the coverage provider, so the
  static page is verified by (a) `npx astro check` clean and (b) a
  build-output test asserting the exported `dist/index.html` contains the
  required sections, icon geometry, tokens and the Component Dock footer
  link (see docs/verification.md).

## Design tokens

| Token               | Value     | Evidence in the reference                                                |
| ------------------- | --------- | ------------------------------------------------------------------------ |
| Brand (primary 500) | `#3bacf0` | React reference token block measured from the demo `style.css` (buttons) |
| Cyan (primary 300)  | `#62ddff` | hero gradient top / accents                                              |
| Deep blue (400)     | `#4dabff` | hero gradient end                                                        |
| Accent yellow       | `#f8b600` | testimonial star rating                                                  |
| Ink                 | `#222222` | dark text                                                                |
| Paper               | `#f9f9ff` | light section backgrounds                                                |

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Synapse",
anchor links to the page's sections, a "Free Trial" button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Synapse page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Synapse" and links to Home, About, Services, Pricing, and Contact
- **AND** the navbar SHALL show a "Free Trial" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and
two buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Mass People Oriented Software"
- **AND** it SHALL show "Get Started" (→ `#pricing`) and "Download" (→ `#screenshots`) buttons over a blue gradient wash

### Requirement: How-it-works section

The system SHALL render a how-it-works section with an eyebrow, a heading
and three feature tiles.

#### Scenario: How-it-works content

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL contain the eyebrow "Stunning Visuals" and the heading "How It work for you"
- **AND** it SHALL show tiles titled "Easy to use", "Unlimited Colors", and "Unique Features" with inline lucide geometry (rocket, palette dots, sparkles)

### Requirement: CTA splits

The system SHALL render three CTA splits (two blue, one inverted white)
with the heading "We've made a life that will change you", a blurb, and
a "Get Started Now" button.

#### Scenario: CTA split content

- **GIVEN** the page is rendered
- **WHEN** a CTA split is displayed
- **THEN** it SHALL contain the heading "We've made a life that will change you"
- **AND** it SHALL show the blurb "We are here to listen from you deliver exellence…", a seeded `synapse-cta/640/480` preview image, and a "Get Started Now" button linking to `#pricing`

#### Scenario: Invariant CTA split

- **GIVEN** the page is rendered
- **WHEN** the second CTA split is displayed
- **THEN** it SHALL render the inverted (white) variant with the image on the right (`lg:order-2`)

### Requirement: Screenshots section

The system SHALL render a screenshots section with a heading and a row of
screenshot placeholder images.

#### Scenario: Screenshots content

- **GIVEN** the page is rendered
- **WHEN** the screenshots section is displayed
- **THEN** it SHALL contain a heading "Unique Screens that work perfectly"
- **AND** it SHALL show four seeded screenshot images (dashboard, analytics, reports, team)

### Requirement: Pricing section

The system SHALL render a pricing section with a heading and three
plans, each with a monthly price, feature list, and a "Get Started"
button.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Choose Your Price Plan"
- **AND** it SHALL show plans "Real Basic" at "$39", "Real Standard" at "$69" (featured) and "Real Premium" at "$99", each with a "Get Started" button

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and three
customer quotes with authors.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Feedback from Customers"
- **AND** it SHALL show a quote attributed to "Mark Alviro Wiens" plus two more authors, each card carrying a Quote glyph and five filled stars

### Requirement: Impress section

The system SHALL render an impress section with a heading and a
"Request Free Demo" button.

#### Scenario: Impress content

- **GIVEN** the page is rendered
- **WHEN** the impress section is displayed
- **THEN** it SHALL contain a heading "Got Impressed to our features?"
- **AND** it SHALL show a "Request Free Demo" button linking to `#pricing` over a seeded `synapse-impress/1600/700` wash

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand blurb, three link columns ("Product", "Company", "Support") and a `Copyright © <year> Synapse. All rights reserved.` line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with
header/main/footer landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Synapse page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the Navbar in the header landmark, all sections in the main landmark, and the Footer in the footer landmark
- **AND** the document title SHALL be "Synapse — SaaS Landing Template"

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
- **THEN** it SHALL assert the title, each section's heading and key copy, the seeded image URLs, representative lucide geometry, the blue `#3bacf0` tokens, the absence of the shared indigo `#4f46e5`, and exactly one island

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
under `apps/synapse/` may contain the source site's name, its domain, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/synapse/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Synapse", links Home / About / Services / Pricing / Contact, Free Trial button, dark-mode toggle island
- [x] Hero — level-1 heading "Mass People Oriented Software" + Get Started / Download buttons
- [x] How-it-works — "Stunning Visuals" eyebrow + "How It work for you" + Easy to use / Unlimited Colors / Unique Features
- [x] CTA splits — heading "We've made a life that will change you" + Get Started Now, second split inverted
- [x] Screenshots — heading "Unique Screens that work perfectly" + four seeded shots
- [x] Pricing — heading "Choose Your Price Plan" + Real Basic $39 / Real Standard $69 / Real Premium $99
- [x] Testimonials — heading "Feedback from Customers" + Mark Alviro Wiens and two more authors
- [x] Impress — heading "Got Impressed to our features?" + Request Free Demo
- [x] Footer — brand blurb, Product / Company / Support columns, three socials, copyright line
- [x] Page composition — header/main/footer landmarks + title "Synapse — SaaS Landing Template"
- [x] Island budget — exactly one `<astro-island client="load">` (Navbar)
- [x] Static verification — astro check clean + build-output test asserting sections, tokens, geometry, footer link
