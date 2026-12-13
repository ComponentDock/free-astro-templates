# Template: Verve (App Landing Page)

## Purpose

Verve is a single-page services/portfolio landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Racks" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with exactly two React islands for behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Racks" — Free Bootstrap 4 services template
  (source: https://colorlib.com/wp/template/racks/).
- **Live preview analyzed:** `https://preview.colorlib.com/theme/racks/`
  (HTTP 200, full rendered DOM + `css/style.css` extracted in the React
  pipeline). The TEMPLATES.md screenshot (`racks-free-template.jpg`) is the
  visual reference.
- **Section order (1:1):** Navbar (Home, Services, Portfolio, Blog,
  Contact) → Hero ("I love to" + blurb + Watch Video) → Services ("Our
  Services — Verve provides a fully featured text services platform!" +
  Unlimited Features, Multiple Functions, Advanced Visualizations,
  Community & Supports) → CTA ("Turn every channel into a revenue channel
  and drive business growth" + View more details) → Works ("Recent Works"
  - Illustration, Application, Web Design) → Testimonials ("Customer Says
    — Our satisfied customer says" + Dennis Green as Marketing Manager /
    Interface Designer / UI Designer) → Achievements ("Our achievements" +
    3 stats) → Blog ("Recent Blog" + 3 posts) → Footer (Quick Links,
    Contact Information, Newsletter + copyright).
- **Design tokens extracted from the reference stylesheet:**
  - Primary **cyan `#78d5ef`** (brand, buttons, footer accents) with dark
    text on the cyan buttons.
  - **Pink `#ee76ad`** accent (achievements band background).
  - Hero overlay **blue `#448ef6`** at 0.9 opacity over a photo.
  - Service icons: circular 90px tinted pairs — `#eaf8fd`/`#78d5ef`,
    `#ebfdf4`/`#79efb4` (mint), `#fce7f1`/`#ee76ad`, `#fdf2ea`/`#efac78`
    (peach).
  - Dark text `#404044`; footer `#111`-style gray-900 ground.
  - Font: **"Work Sans"** (Google Fonts, display + body).
  - Subheadings: 12px uppercase, letterspaced, muted.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/verve-<n>/<w>/<h>`); icons → lucide geometry
  inlined as SVG; stats rendered as static values; no assets copied.
- **Astro port:** the React pipeline's `apps/verve` is the primary
  reference — sections ported copy-for-copy. Two React islands ship:
  `Navbar` (dark-mode flip) and `NewsletterForm` (submit clears the input
  without navigating) — both genuine behaviour; every other band is
  static `.astro` markup with the shared `ButtonLink`/`Card` class sets
  hand-merged with the real `tailwind-merge`.

Verve lives in `apps/verve` and imports shared design tokens from
`packages/ui` (`tokens.css`); its React islands use no shared React
components.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Verve",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Verve page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Verve" and links to Home, Services, Portfolio, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and a
"Watch Video" button over a blue-washed photo background.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "I love to"
- **AND** it SHALL show a supporting blurb and a "Watch Video" button

### Requirement: Services section

The system SHALL render a services section with a heading and four
service cards, each with an icon, a title, and a blurb.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Verve provides a fully featured text services platform!"
- **AND** it SHALL show cards titled "Unlimited Features", "Multiple Functions", "Advanced Visualizations", and "Community & Supports"

### Requirement: Call-to-action band

The system SHALL render a cyan call-to-action band with a heading and a
"View more details" link.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain the heading "Turn every channel into a revenue channel and drive business growth"
- **AND** it SHALL show a "View more details" link

### Requirement: Works section

The system SHALL render a works section with a heading and at least three
project cards.

#### Scenario: Works content

- **GIVEN** the page is rendered
- **WHEN** the works section is displayed
- **THEN** it SHALL contain a heading "Recent Works"
- **AND** it SHALL show at least three project cards titled "Illustration", "Application", and "Web Design"

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading, quotes,
and reviewers.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Our satisfied customer says"
- **AND** it SHALL show three quotes from "Dennis Green" with the roles Marketing Manager, Interface Designer, and UI Designer

### Requirement: Achievements counter

The system SHALL render an achievements band with a heading and three
stats.

#### Scenario: Counter content

- **GIVEN** the page is rendered
- **WHEN** the achievements band is displayed
- **THEN** it SHALL contain a heading "Our achievements"
- **AND** it SHALL show stats about customers satisfied, preset options, and response time

### Requirement: Blog section

The system SHALL render a blog section with a heading and three posts.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Recent Blog"
- **AND** it SHALL show three blog posts with titles and excerpts

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Quick Links, Contact Information, and Newsletter columns and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Newsletter subscribe

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user enters an email address and presses Subscribe
- **THEN** the form SHALL submit without reloading and the input SHALL be cleared

### Requirement: Page islands

The page SHALL ship exactly two React islands — `Navbar` (dark flip) and
`NewsletterForm` (controlled subscribe input) — both `client:load`. Every
other band SHALL be static `.astro` markup.

#### Scenario: Island budget

- **GIVEN** the built page in `dist/`
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly two `<astro-island>` elements with `client="load"`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Verve page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Verve — App Landing Template"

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
under `apps/verve/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/verve/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Verve" and links to Home, Services, Portfolio, Blog, and Contact (island test)
- [x] Dark mode toggle — the `.dark` class toggles on the document root (island test)
- [x] Hero section — level-1 heading "I love to", blurb and Watch Video button (build-output test)
- [x] Services section — heading and four titled cards with tinted icons (build-output test)
- [x] Call-to-action band — the revenue headline and "View more details" link (build-output test)
- [x] Works section — "Recent Works" and three project cards (build-output test)
- [x] Testimonials section — heading, three quotes and three roles (build-output test)
- [x] Achievements counter — heading and three stats (build-output test)
- [x] Blog section — "Recent Blog" and three posts with meta rows (build-output test)
- [x] Footer — Quick Links / Contact Information / Newsletter columns, socials and copyright line (build-output test)
- [x] Newsletter subscribe — input clears on submit (island test)
- [x] Page islands — `dist/index.html` ships exactly two `<astro-island client="load">` (build-output test)
- [x] Page composition — banner / main / contentinfo landmarks and the document title "Verve — App Landing Template" (build-output test)
