# Template: Punch (404 Error Page — Bold Oops Display)

## Purpose

Punch is a single-page 404 error page template in the free-astro-templates
monorepo. It is an Astro recreation of the free "Colorlib Error 404 V4"
error page design (see TEMPLATES.md), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with a
React island only for the dark-mode toggle.

The original design is a bold, minimal error page: a giant light-weight
"Oops!" headline in near-black, a white pill label "404 - The Page can't be
found" overlapping its bottom edge, and a solid orange "GO TO HOMEPAGE"
button. Punch follows the same structure and adds the repo's standard
dark-mode toggle and accessible patterns.

## Design reference (replication findings)

- **Original:** free error page design "Colorlib Error 404 V4" (source link
  recorded in TEMPLATES.md).
- **Live demo DOM analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-4/`
  (HTTP 200) + its stylesheet `css/style.css`. The official preview portal
  returns 404, but the template page's "Preview" target hosts the rendered
  page — that DOM is the reference below.
- **Structure (1:1, section order):** Full-viewport `#notfound` container
  with a centered `.notfound` block (max-width 520px, centered text):
  1. `.notfound-404` (height 200px, `z-index: -1`): centered
     `<h1>Oops!</h1>` — 236px, Montserrat weight 200, uppercase, near-black
     **#211b19**; and `<h2>404 - The Page can't be found</h2>` — 28px,
     weight 400, uppercase, near-black text on a **white** pill
     (`background: #fff`, padding 10px 5px, inline-block) anchored to the
     bottom of the block so it overlaps the giant "Oops!".
  2. `<a href="#">Go TO Homepage</a>` — 18px, weight 700, uppercase, white
     text on solid **#ff6300** (orange), padding 13px 23px; hover inverts
     to orange text on **#211b19**.
- **Responsive:** ≤767px "Oops!" 148px; ≤480px block 148px, "Oops!" 86px,
  pill label 16px, button 14px.
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#ff6300** (orange — CTA button); contrast **#211b19**
    (near-black — display text, hover fill).
  - Font: **"Montserrat"** (weights 200/400/700) via Google Fonts.
  - Page background: white (light); near-black display text.
- **Recreation decisions:** repo-standard Navbar (site name, Home link,
  dark-mode toggle) + Footer chrome; centered error section with the giant
  "Oops!" display, white pill "404 - The Page can't be found" label, and a
  "Go to homepage" link styled as the original orange CTA; Google Fonts via
  `<link>` in `index.astro`. The original has no social icons in the error
  section, so the error section is link-free apart from the homepage CTA;
  the repo-standard Footer keeps its social icon row, tinted by the app
  brand token.

Punch lives in `apps/punch`. Pages are `.astro` files (zero JS by default);
the only React island is `ThemeToggle` (dark-mode behaviour). The social
icons are a static `SocialLinks.astro` sub-component. The brand orange and
near-black ink live in the app's `@theme` (app-local tokens); the shared
indigo primary scale from `packages/ui/tokens.css` remains untouched.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Punch", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Punch page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Punch" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with bold Oops display

The system SHALL render a centered error section with a large "Oops!"
heading, a "404 - The Page can't be found" pill label overlapping its bottom
edge, and a "Go to homepage" link to the page root.

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "Oops!"
- **AND** it SHALL show the label "404 - The Page can't be found" as a white pill at the bottom of the display block
- **AND** it SHALL show a "Go to homepage" link pointing to the page root

#### Scenario: CTA styling

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** the "Go to homepage" link SHALL use the brand orange background with uppercase bold white text
- **AND** on hover it SHALL invert to near-black background with brand orange text

#### Scenario: Responsive display sizes

- **GIVEN** the page is rendered at narrow viewports
- **WHEN** the media queries apply
- **THEN** the "Oops!" heading SHALL shrink to 148px at ≤767px and 86px at ≤480px
- **AND** the display block SHALL shrink to 148px at ≤480px

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Punch" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Punch page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the navbar in the banner landmark, the error section in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Punch — Error Page Template"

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
`apps/punch/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/punch/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build-output verification

Because `.astro` page files cannot be instrumented by the coverage tool, the
static page SHALL be verified through its exported output: a build-output
test SHALL assert that `dist/index.html` contains the required sections,
landmarks, island and footer credit, and that the app's fonts and tokens are
present in the exported stylesheet.

#### Scenario: Exported HTML assertions

- **GIVEN** `apps/punch` has been built
- **WHEN** `dist/index.html` and the exported CSS are inspected
- **THEN** the page SHALL contain the title, landmarks, the giant "Oops!"
  display with the pill label and the orange homepage CTA, the footer social
  row and the footer credit
- **AND** the exported CSS SHALL contain the Montserrat font stack, the
  brand/ink tokens and the shared `packages/ui` token scale

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — the navbar shows the site name "Punch" and a "Home" link pointing to the page root, plus a dark-mode toggle island
- [ ] Error section — giant "Oops!" (236px/148px/86px), white pill "404 - The Page can't be found" label, orange "Go to homepage" CTA
- [ ] Footer — the site name "Punch", tagline, and GitHub/X/LinkedIn social links
- [ ] Page composition — navbar in banner, error section in main, footer in contentinfo, title "Punch — Error Page Template"
- [ ] Build-output test passes against `dist/index.html` and the exported CSS
