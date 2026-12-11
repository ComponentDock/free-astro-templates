# Template: Glitch (404 Error Page — Neon 3D Display)

## Purpose

Glitch is a single-page 404 error page template in the free-astro-templates
monorepo. It is an Astro recreation of the free "Colorlib Error 404 V6" error
page design (see TEMPLATES.md), built under a different name with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with a React island
only for the dark-mode toggle.

The original design is a dark, neon error page: a near-black background with a
giant "404" in Montserrat 900 carrying a purple/pink 3D offset text-shadow, a
white "Page not found" label with a purple drop shadow, and an outlined pink
"Homepage" link. Glitch follows the same structure and adds the repo's
standard dark-mode toggle and accessible patterns.

## Design reference (replication findings)

- **Original:** free error page design "Colorlib Error 404 V6" (source link
  recorded in TEMPLATES.md).
- **Live demo DOM analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-6/`
  (HTTP 200) + its stylesheet `css/style.css`. The official preview portal
  returns 404, but the template page's "Preview" target hosts the rendered
  page — that DOM is the reference below.
- **Structure (1:1, section order):**
  1. Full-viewport `#notfound` container with background **#030005**
     (near-black).
  2. Centered `.notfound` block (max-width 767px, centered text):
     - `.notfound-404` (height 180px, `z-index: -1`): centered
       `<h1>404</h1>` — 224px, Montserrat weight 900, uppercase,
       letter-spacing -20px, color **#030005** with a 3D offset
       text-shadow: `-1px -1px 0 #8400ff, 1px 1px 0 #ff005a`; and
       `<h2>Page not found</h2>` — 42px, weight 700, white, uppercase,
       letter-spacing 13px, text-shadow `0 2px 0 #8400ff`.
     - `<a href="#">` "Homepage" — 14px, weight 700, uppercase, pink
       **#ff005a** text on transparent background with a 2px solid border;
       hover turns purple **#8400ff**.
- **Design tokens extracted from `css/style.css`:**
  - Brand colors: **#8400ff** (purple) and **#ff005a** (pink) — the neon
    3D shadows; background **#030005** (near-black).
  - Font: **"Montserrat"** (weights 700/900) via Google Fonts.
  - Page background: dark by default (the original is a dark design);
    the repo dark-mode toggle still applies to the chrome.
  - Responsive: ≤767px label 24px; ≤480px "404" 182px.
- **Recreation decisions:** repo-standard Navbar (site name, Home link,
  dark-mode toggle) + Footer chrome; the error section keeps the original
  dark treatment in both modes (near-black background, neon 3D "404",
  white label, outlined pink "Go to homepage" link); Google Fonts via
  `<link>` in `index.astro`. The original has no social icons in the error
  section, so the repo-standard Footer keeps its social icon row, tinted by
  the app brand token.

Glitch lives in `apps/glitch`. Pages are `.astro` files (zero JS by default);
the only React island is `ThemeToggle` (dark-mode behaviour). The social
icons are a static `SocialLinks.astro` sub-component. The neon pink/purple
tokens, the abyss background and the two `text-shadow` utilities live in the
app's `global.css` (`@theme` + `@utility`); the shared indigo primary scale
from `packages/ui/tokens.css` remains untouched.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Glitch", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Glitch page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Glitch" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with neon 3D 404

The system SHALL render a centered error section on a dark background with a
large "404" display, a "Page not found" label, and a "Go to homepage" link to
the page root.

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404"
- **AND** it SHALL show the label "Page not found"
- **AND** it SHALL show a "Go to homepage" link pointing to the page root

#### Scenario: Neon display

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** the "404" heading SHALL use the neon 3D text-shadow treatment (brand purple/pink shadows)
- **AND** the error section SHALL use the dark background treatment

#### Scenario: Responsive display sizes

- **GIVEN** the page is rendered at narrow viewports
- **WHEN** the media queries apply
- **THEN** the "404" heading SHALL shrink to 182px at ≤480px
- **AND** the "Page not found" label SHALL shrink to 24px at ≤767px

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Glitch" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Glitch page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the navbar in the banner landmark, the error section in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Glitch — Error Page Template"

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
`apps/glitch/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/glitch/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build-output verification

Because `.astro` page files cannot be instrumented by the coverage tool, the
static page SHALL be verified through its exported output: a build-output
test SHALL assert that `dist/index.html` contains the required sections,
landmarks, island and footer credit, and that the app's fonts, tokens and
neon text-shadow utilities are present in the exported stylesheet.

#### Scenario: Exported HTML assertions

- **GIVEN** `apps/glitch` has been built
- **WHEN** `dist/index.html` and the exported CSS are inspected
- **THEN** the page SHALL contain the title, landmarks, the neon "404"
  display with the "Page not found" label and the homepage CTA, the footer
  social row and the footer credit
- **AND** the exported CSS SHALL contain the Montserrat font stack, the
  glow/flare/abyss tokens, the neon text-shadow utilities and the shared
  `packages/ui` token scale

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — the navbar shows the site name "Glitch" and a "Home" link pointing to the page root, plus a dark-mode toggle island
- [ ] Error section — neon 3D "404" (224px/182px), "Page not found" label (42px/24px), outlined pink "Go to homepage" CTA
- [ ] Footer — the site name "Glitch", tagline, and GitHub/X/LinkedIn social links
- [ ] Page composition — navbar in banner, error section in main, footer in contentinfo, title "Glitch — Error Page Template"
- [ ] Build-output test passes against `dist/index.html` and the exported CSS
