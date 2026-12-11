# Template: Nova (404 Error Page — Modern Gradient Display)

## Purpose

Nova is a single-page 404 error page template in the free-astro-templates
monorepo. It is an Astro recreation of the free "Colorlib Error 404 V19"
error page design (see TEMPLATES.md), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with a
React island only for the dark-mode toggle.

The original design is a clean, light error page with a giant gradient
"404" display, an uppercase "Oops! Nothing was found" heading, a short
explanatory paragraph with a "Return to homepage" link, and a row of social
icon links. Nova follows the same structure and adds the repo's standard
dark-mode toggle and accessible patterns. Social icons are recreated as
original inline SVGs (no assets copied).

## Design reference (replication findings)

- **Original:** free error page design "Colorlib Error 404 V19" — free error
  page (source link recorded in TEMPLATES.md).
- **Live demo DOM analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-19/`
  (HTTP 200) + its stylesheet `css/style.css`. The official preview portal
  (`https://preview.colorlib.com/theme/colorlib-error-404-19/` and variants)
  returns 404, but the template page's "Preview" target hosts the rendered
  page — that DOM is the reference below.
- **Structure (1:1, section order):**
  1. Full-viewport `#notfound` container.
  2. Centered `.notfound` block:
     - `.notfound-404` (height 220px): centered `<h1>404</h1>` — 186px,
       font-weight 200, transparent fill with a gradient
       `linear-gradient(130deg, #ffa34f, #ff6f68)` clipped to the text.
     - `<h2>Oops! Nothing was found</h2>` — 33px, uppercase, weight 200.
     - `<p>` — "The page you are looking for might have been removed had
       its name changed or is temporarily unavailable." with an inline
       `<a href="#">Return to homepage</a>` (coral **#ff6f68**, dashed
       underline).
     - `.notfound-social` — 4 icon links on coral **#ff6f68** circular
       tiles.
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#ff6f68** (coral — links, social tiles, gradient end);
    gradient start **#ffa34f** (orange).
  - Font: **"Kanit"** (sans-serif, weight 200) via Google Fonts.
  - Page background: light (white in the recreation, with dark-mode
    support).
  - 404 display: 186px uppercase, gradient text clipped to the glyphs.
- **Recreation decisions:** repo-standard Navbar (site name, Home link,
  dark-mode toggle) + Footer chrome; centered error section with gradient
  "404", "Oops! Nothing was found" heading, explanatory paragraph with a
  "Return to homepage" link to the page root, and social icon links
  (GitHub, X, LinkedIn per repo convention, rendered both under the error
  copy and in the footer); Google Fonts (Kanit) via `<link>`.

Nova lives in `apps/nova`. Pages are `.astro` files (zero JS by default);
the only React island is `ThemeToggle` (dark-mode behaviour). The social
icons are a static `SocialLinks.astro` sub-component. Shared design tokens
come from `packages/ui/tokens.css`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Nova", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Nova page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Nova" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with gradient 404

The system SHALL render a centered error section with a large gradient "404"
heading, an "Oops! Nothing was found" subheading, a short explanatory
message, and a "Return to homepage" link to the page root.

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404"
- **AND** it SHALL show a level-2 heading "Oops! Nothing was found"
- **AND** it SHALL show an explanatory message
- **AND** it SHALL show a "Return to homepage" link pointing to the page root

#### Scenario: Gradient display

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** the "404" heading SHALL use the gradient text treatment (brand
  gradient colors, background clipped to the text)

### Requirement: Social links

The system SHALL render social icon rows with accessible links — one under
the error copy and one in the footer.

#### Scenario: Social links

- **GIVEN** the page is rendered
- **WHEN** the error section and footer are displayed
- **THEN** each SHALL show social icon links (GitHub, X, LinkedIn) with
  accessible names

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Nova" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Nova page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Nova — Error Page Template"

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
`apps/nova/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/nova/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build-output verification

Because `.astro` page files cannot be instrumented by the coverage tool, the
static page SHALL be verified through its exported output: a build-output
test SHALL assert that `dist/index.html` contains the required sections,
landmarks, island and footer credit, and that the app's brand tokens are
present in the exported stylesheet.

#### Scenario: Exported HTML assertions

- **GIVEN** `apps/nova` has been built
- **WHEN** `dist/index.html` and the exported CSS are inspected
- **THEN** the page SHALL contain the title, landmarks, gradient "404"
  heading, "Return to homepage" link, both social icon rows and the footer
  credit
- **AND** the exported CSS SHALL contain the app's brand tokens `#ff6f68`
  and `#ffa34f`, the Kanit font stack and the shared `packages/ui` token
  scale

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — the navbar shows the site name "Nova" and a "Home" link pointing to the page root, plus a dark-mode toggle island
- [ ] Error section — gradient "404" + "Oops! Nothing was found" headings, explanatory paragraph, "Return to homepage" link to the page root
- [ ] Social links — GitHub/X/LinkedIn icon links with accessible names under the error copy and in the footer
- [ ] Footer — the site name "Nova", tagline, and GitHub/X/LinkedIn social links
- [ ] Page composition — navbar in banner, error section in main, footer in contentinfo, title "Nova — Error Page Template"
- [ ] Build-output test passes against `dist/index.html` and the exported CSS
