# Template: Query (404 Error Page — Search Bar Design)

## Purpose

Query is a single-page 404 error page template in the free-astro-templates
monorepo. It is an Astro recreation of the free "Colorlib Error 404 V5" error
page design (see TEMPLATES.md), built under a different name with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with a React island
only for the dark-mode toggle.

The original design is a clean error page with a giant light-gray "404"
display, an uppercase "Oops, The Page you are looking for can't be found!"
heading, a search form with a blue "Search" button, and a blue "Go Back" link
with a left arrow. Query follows the same structure and adds the repo's
standard dark-mode toggle and accessible patterns.

## Design reference (replication findings)

- **Original:** free error page design "Colorlib Error 404 V5" (source link
  recorded in TEMPLATES.md).
- **Live demo DOM analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-5/`
  (HTTP 200) + its stylesheet `css/style.css`. The official preview portal
  returns 404, but the template page's "Preview" target hosts the rendered
  page — that DOM is the reference below.
- **Structure (1:1, section order):** Full-viewport `#notfound` container
  with a centered `.notfound` block (max-width 520px):
  1. `.notfound-404` (height 150px, `z-index: -1`): `<h1>404</h1>` —
     238px, Poppins weight 700, uppercase, letter-spacing 7px, light
     gray **#e3e3e3** (rendered behind the heading).
  2. `<h2>Oops, The Page you are looking for can't be found!</h2>` —
     28px, weight 400, uppercase, near-black **#222**.
  3. `.notfound-search` form: full-width `input` (height 40px, border
     2px solid rgba(21,23,35,0.2), focus border **#57a3f8**) with a
     right-anchored `button` "Search" (width 120px, height 40px,
     background **#57a3f8**, white bold text).
  4. `<a href="#">` "Go Back" with a left-pointing arrow — blue
     **#57a3f8**, border-radius 15px.
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#57a3f8** (blue — search button, link, focus border);
    display **#e3e3e3** (light gray 404); text **#222**.
  - Font: **"Poppins"** (weights 400/700) via Google Fonts.
  - Page background: white (light); dark-mode support in the repo theme.
  - Responsive: ≤767px "404" 170px, heading 24px; ≤480px "404" 120px,
    heading 18px.
- **Recreation decisions:** repo-standard Navbar (site name, Home link,
  dark-mode toggle) + Footer chrome; centered error section with the giant
  gray "404", uppercase heading, accessible search form (label + submit to
  Google Search), and a "Go Back" link styled with the original blue arrow;
  Google Fonts via `<link>` in `index.astro`. The original has no social icons
  in the error section, so the repo-standard Footer keeps its social icon row,
  tinted by the app brand token.

Query lives in `apps/query`. Pages are `.astro` files (zero JS by default);
the only React island is `ThemeToggle` (dark-mode behaviour). The search form
is a plain HTML form (it navigates to the search engine — no island needed).
The social icons are a static `SocialLinks.astro` sub-component. The brand
blue, mist display gray and ink text live in the app's `@theme` (app-local
tokens); the shared indigo primary scale from `packages/ui/tokens.css`
remains untouched.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Query", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Query page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Query" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with search form

The system SHALL render a centered error section with a large "404" display,
an "Oops" heading, a search form, and a "Go Back" link to the page root.

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404"
- **AND** it SHALL show the heading "Oops, The Page you are looking for can't be found!"
- **AND** it SHALL show a search form with a text input and a "Search" button
- **AND** it SHALL show a "Go Back" link pointing to the page root

#### Scenario: Search form behaviour

- **GIVEN** the search form is displayed
- **WHEN** the user types a query and submits the form
- **THEN** the form SHALL submit to a search engine with the typed query

#### Scenario: Responsive display sizes

- **GIVEN** the page is rendered at narrow viewports
- **WHEN** the media queries apply
- **THEN** the "404" heading SHALL shrink to 170px at ≤767px and 120px at ≤480px
- **AND** the heading SHALL shrink to 24px at ≤767px and 18px at ≤480px

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Query" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Query page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the navbar in the banner landmark, the error section in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Query — Error Page Template"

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
`apps/query/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/query/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build-output verification

Because `.astro` page files cannot be instrumented by the coverage tool, the
static page SHALL be verified through its exported output: a build-output
test SHALL assert that `dist/index.html` contains the required sections,
landmarks, island and footer credit, and that the app's fonts and tokens are
present in the exported stylesheet.

#### Scenario: Exported HTML assertions

- **GIVEN** `apps/query` has been built
- **WHEN** `dist/index.html` and the exported CSS are inspected
- **THEN** the page SHALL contain the title, landmarks, the giant "404"
  display, the search form and the "Go Back" link, the footer social row and
  the footer credit
- **AND** the exported CSS SHALL contain the Poppins font stack, the
  brand/mist/ink tokens and the shared `packages/ui` token scale

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — the navbar shows the site name "Query" and a "Home" link pointing to the page root, plus a dark-mode toggle island
- [ ] Error section with search form — level-1 "404" (238px/170px/120px), "Oops" heading, Google search form, blue "Go Back" link
- [ ] Footer — the site name "Query", tagline, and GitHub/X/LinkedIn social links
- [ ] Page composition — navbar in banner, error section in main, footer in contentinfo, title "Query — Error Page Template"
- [ ] Build-output test passes against `dist/index.html` and the exported CSS
