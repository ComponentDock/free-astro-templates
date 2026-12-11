# Template: Sky (404 Error Page — Blue Zero + Search)

## Purpose

Sky is a single-page 404 error page template in the free-astro-templates
monorepo. It is an Astro recreation of the free "Colorlib Error 404 V2"
error page design (see TEMPLATES.md), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with a
React island only for the dark-mode toggle.

The original design is a clean error page on a light-gray backdrop with a
white card: a giant "404" display whose middle "0" is bright blue, an
uppercase "the page you requested could not found" message, and a
pill-shaped search form with a circular magnifier button that turns blue on
hover. Sky follows the same structure and adds the repo's standard
dark-mode toggle and accessible patterns. The magnifier is recreated as an
original inline SVG (no assets copied).

## Design reference (replication findings)

- **Original:** free error page design "Colorlib Error 404 V2" (source link
  recorded in TEMPLATES.md).
- **Live demo DOM analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-2/`
  (HTTP 200) + its stylesheet `css/style.css`. The official preview portal
  returns 404, but the template page's "Preview" target hosts the rendered
  page — that DOM is the reference below.
- **Structure (1:1, section order):**
  1. Full-viewport `#notfound` container (height 100vh, background `#f6f6f6`).
  2. Centered `.notfound` white card (max-width 767px, padding 110px 40px,
     box-shadow `0 15px 15px -10px rgba(0,0,0,0.1)`, text-align center):
     - `.notfound-404` (180px tall) with a giant `<h1>4<span>0</span>4</h1>`
       — Roboto 700, 165px, uppercase, `#262626`, middle "0" in blue
       `#00b7ff`.
     - `<h2>` "the page you requested could not found" — Roboto 400, 22px,
       uppercase, `#151515`.
     - `.notfound-search` form (max-width 320px): pill input (height 50px,
       border 2px solid `#c5c5c5`, border-radius 40px, padding-left 30px,
       focus border-color `#00b7ff`) + 40×40px circular magnifier button
       (icon `#c5c5c5`, hover icon `#00b7ff`).
  - Mobile (≤480px): 404 shrinks to 141px.
- **Design tokens extracted from the stylesheet (`css/style.css`):**
  - Brand color: **#00b7ff** (bright blue) — the "0", focus ring, hover icon.
  - Text colors: **#262626** (404), **#151515** (message), **#c5c5c5**
    (input border/icon).
  - Backgrounds: **#f6f6f6** page, **#fff** card.
  - Font: **"Roboto"** via Google Fonts.
  - Shape: pill input (border-radius 40px), circular icon button.
- **Recreation decisions:** the repo-standard Navbar (site name, Home link,
  dark-mode toggle) and Footer chrome wrap the error section; the white card
  becomes the error section on the light page background; the search form
  submits to Google (plain HTML `action`, no JS required — it stays static
  markup) with an inline-SVG magnifier button (replaces the CSS-drawn icon).

Sky lives in `apps/sky`. Pages are `.astro` files (zero JS by default); the
only React island is `ThemeToggle` (dark-mode behaviour). The social icons
are a static `SocialLinks.astro` sub-component. Shared design tokens come
from `packages/ui/tokens.css`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Sky", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Sky page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Sky" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with blue-zero display and search form

The system SHALL render a centered white card on a light-gray backdrop with
a giant "404" heading whose middle digit is brand blue, an uppercase "the
page you requested could not found" message, and a pill search form with a
circular search button.

#### Scenario: Blue-zero display

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading matching "404"
- **AND** the middle digit "0" SHALL be rendered in the brand color

#### Scenario: Error message

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show a level-2 heading matching "the page you requested could not found"

#### Scenario: Search form

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show a search text input with a placeholder
- **AND** it SHALL show a search submit button with an accessible name
- **AND** the form SHALL submit to an external search engine (static HTML
  form action, no JavaScript)

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Sky" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Sky page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the navbar in the banner landmark, the error section in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Sky — Error Page Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (README binding rule). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/sky/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/sky/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build-output verification

Because `.astro` page files cannot be instrumented by the coverage tool, the
static page SHALL be verified through its exported output: a build-output
test SHALL assert that `dist/index.html` contains the required sections,
landmarks, island and footer credit, and that the app's brand tokens are
present in the exported stylesheet.

#### Scenario: Exported HTML assertions

- **GIVEN** `apps/sky` has been built
- **WHEN** `dist/index.html` and the exported CSS are inspected
- **THEN** the page SHALL contain the title, landmarks, blue-zero "404"
  heading, error message, search form, the footer social row and the footer
  credit
- **AND** the exported CSS SHALL contain the app's brand token `#00b7ff`,
  the Roboto font stack and the shared `packages/ui` token scale

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — the navbar shows the site name "Sky" and a "Home" link pointing to the page root, plus a dark-mode toggle island
- [ ] Error section — "404" with brand-blue middle digit, "the page you requested could not found" heading, pill search form with accessible submit button
- [ ] Footer — the site name "Sky", tagline, and GitHub/X/LinkedIn social links
- [ ] Page composition — navbar in banner, error section in main, footer in contentinfo, title "Sky — Error Page Template"
- [ ] Build-output test passes against `dist/index.html` and the exported CSS
