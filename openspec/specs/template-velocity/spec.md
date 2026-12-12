# Template: Velocity (App & SaaS Landing Page)

## Purpose

Velocity is a multi-section app/SaaS landing page template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Applab" design (see TEMPLATES.md), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with a
React island only where the design genuinely has behaviour. The app ships as
**Velocity** (`apps/velocity`) — an original app-promo name; the source
design's own name is never reused as the app folder, package or brand
(binding rule: new name per template).

The original design is an orange app-promo landing page: hero with a
"Promote your app with applab" headline, feature blocks, a three-step "how
it works", a features strip, testimonials, a three-tier pricing table, a
productivity CTA, and a multi-column footer. Velocity follows the same
structure and adds the repo's standard dark-mode toggle and accessible
patterns. All imagery is recreated with seeded placeholder images (no assets
copied).

## Design reference (replication findings)

- **Original:** "Applab" — free app/SaaS landing page template (source link
  kept in TEMPLATES.md).
- **Primary reference for this port:** the React pipeline's finished app
  (`free-react-templates/apps/velocity`), ported section-for-section into
  `.astro` components + one React island.
- **Secondary reference:** live preview `https://preview.colorlib.com/theme/applab/`
  (HTTP 200) + the screenshot in TEMPLATES.md.
- **Structure (1:1, section order, as implemented in the React reference):**
  1. Navbar — brand "Velocity", links Home / Features / Pricing / Blog /
     Contact, "Download" pill + dark-mode toggle.
  2. Hero (`#home`) — h1 "Promote your app with Velocity", supporting copy,
     "Get Start Now" + "Download Now" buttons, seeded hero photo.
  3. Feature blocks (`#features`) — three alternating image/copy rows:
     "Manage team in One Place" (Users), "All-powerful Pointing has no
     control" (Zap), "Establish a solid online presence" (Globe).
  4. How it works (paper band) — "Get started in three simple steps" with
     01 Sign Up for free (UserPlus), 02 Make your profile (UserCircle),
     03 Enjoy the app (Smile).
  5. Features (`#blog`) — "Features that give you real feel" (Sparkles) and
     "Easy setup and management" (Settings), each with a "Download Now"
     button.
  6. Testimonials — "Review from our regular users" with four quote cards
     (Quote glyph + 5 stars each).
  7. Pricing (`#pricing`) — "Unlock full Power"; plans Basic / Team
     (featured) / Business at $06/mo with "Get Now" buttons.
  8. CTA (`#download`) — "Get start from now and increase productivity" +
     Apple Store / Play Store download buttons on the orange gradient.
  9. Footer (`#contact`) — brand "Velocity" + blurb, Services / Useful
     Links / Downloads columns, copyright bar, social links (inline SVG),
     Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Brand color: **#ff5e13** (orange — primary buttons/accents) with green
    **#37ef8d** (`--color-accent`) and blue **#0181f5** (`--color-sky`)
    accents.
  - Text/background: **#415094** (`--color-navy`, headings), **#999999**
    (`--color-muted`), **#f9f9ff** (`--color-paper`) / **#f0e9ff**
    (`--color-lavender`) light section bands.
  - Fonts: **"Poppins"** (display) + **"Roboto"** (body) via Google Fonts.
  - Buttons: filled orange pills (rounded).
- **Confirmed copy (from the React reference, itself verified against the
  live preview DOM):** nav links Home / Features / Pricing / Blog /
  Contact + Download; hero h1 "Promote your app with Velocity" with eyebrow
  "App & SaaS Landing Page"; feature-block headings "Manage team in One
  Place" / "All-powerful Pointing has no control" / "Establish a solid
  online presence"; how-it-works steps Sign Up for free / Make your profile /
  Enjoy the app; features strip "Features that give you real feel" / "Easy
  setup and management"; testimonials heading "Review from our regular
  users" with Robert Smile / Sarah Mitchell / James Carter / Emma Wilson;
  pricing heading "Unlock full Power" with Basic / Team / Business at $06;
  CTA "Get start from now and increase productivity"; footer columns
  Services / Useful Links / Downloads.
- **Recreation decisions:** sections recreated as static `.astro`
  components with Tailwind tokens (the orange `--color-primary-50…900` scale
  redeclared in the app's `@theme` AFTER the shared `tokens.css` import —
  later `@theme` wins, so the shared Button primary variant turns orange;
  the build test asserts the shared indigo `#4f46e5` is ABSENT); placeholder
  images via `https://picsum.photos/seed/velocity-<n>/<w>/<h>`; icons as
  inline SVG geometries extracted from the reference repo's lucide-react
  icon modules (Rocket, Download, Users, Zap, Globe, UserPlus, UserCircle,
  Smile, Sparkles, Settings, Quote, Star, Apple) — no icon package
  dependency; social icons inline SVG; **exactly one React island**
  (`client:load`): `ThemeToggle` (the repo-standard dark-mode toggle in the
  navbar). The design has no other behaviour (no slider, no form, no
  tabs), so every other section ships zero JS.

Velocity lives in `apps/velocity` and uses shared components from
`packages/ui` (cn, tokens.css) plus app-local `.astro` markup for buttons
(static sections do not hydrate shared React components).

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar with the site name "Velocity",
links to the main sections, a "Download" button, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Velocity page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Velocity" and links to the main sections
- **AND** the navbar SHALL show a "Download" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a hero section with the headline "Promote your app
with Velocity", supporting copy, and CTA buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL contain a level-1 heading matching "Promote your app with Velocity"
- **AND** it SHALL show a supporting paragraph and CTA buttons

### Requirement: Feature blocks section

The system SHALL render feature blocks with at least two of: "Manage team
in One Place", "All-powerful Pointing has no control", "Establish a solid
online presence".

#### Scenario: Feature blocks

- **GIVEN** the page is rendered
- **WHEN** the feature blocks section is displayed
- **THEN** it SHALL show at least two feature blocks with headings and copy

### Requirement: How-it-works section

The system SHALL render a three-step section: Sign Up for free, Make your
profile, and Enjoy the app.

#### Scenario: Steps

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL show the three steps in order

### Requirement: Features strip

The system SHALL render a features strip with "Features that give you real
feel" and "Easy setup and management".

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features strip is displayed
- **THEN** it SHALL show the feature headings with supporting copy

### Requirement: Testimonials section

The system SHALL render a "Review from our regular users" section with at
least two testimonial cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Review from our regular users"
- **AND** it SHALL show at least two testimonial cards with quotes and names

### Requirement: Pricing section

The system SHALL render a pricing section titled "Unlock full Power" with
three plans: Basic, Team, and Business.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Unlock full Power"
- **AND** it SHALL show the Basic, Team, and Business plans with prices and "Get Now" buttons

### Requirement: CTA section

The system SHALL render a CTA section with the heading "Get start from now
and increase productivity" and download buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL show the heading "Get start from now and increase productivity"
- **AND** it SHALL show download buttons

### Requirement: Footer

The system SHALL render a footer with an about blurb, link columns
(Services, Useful Links, Downloads), and social links.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show the site name "Velocity" and an about blurb
- **AND** it SHALL show link columns and social links

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the page is loaded
- **WHEN** the document renders
- **THEN** the navbar SHALL sit in the banner landmark, the sections in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Velocity — App & SaaS Landing Page Template"

### Requirement: React islands budget

The page SHALL ship React islands only where behaviour is required: exactly
one island — the dark-mode toggle. Every other section SHALL be static
`.astro` markup emitting no client JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** the `<astro-island>` elements are counted
- **THEN** there SHALL be exactly one, hydrated with `client="load"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (repo rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/velocity/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/velocity/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Velocity" and links to the main sections
- [x] Hero section — it SHALL contain a level-1 heading matching "Promote your app with Velocity"
- [x] Feature blocks section — it SHALL show at least two feature blocks with headings and copy
- [x] How-it-works section — it SHALL show the three steps in order
- [x] Features strip — it SHALL show the feature headings with supporting copy
- [x] Testimonials section — it SHALL show the heading "Review from our regular users"
- [x] Pricing section — it SHALL show the heading "Unlock full Power"
- [x] CTA section — it SHALL show the heading "Get start from now and increase productivity"
- [x] Footer — it SHALL show the site name "Velocity", an about blurb, link columns and social links
- [x] Page composition — Navbar in banner, sections in main, Footer in contentinfo; title "Velocity — App & SaaS Landing Page Template"
- [x] React islands budget — exactly one `<astro-island>` element (dark-mode toggle), `client="load"`
