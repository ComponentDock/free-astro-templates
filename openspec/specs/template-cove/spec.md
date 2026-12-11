# Template: Cove (404 Error Page — Emoji in Gray Circle)

## Purpose

Cove is a single-page 404 error page template in the free-astro-templates
monorepo. It is an Astro recreation of the free "Colorlib Error 404 V18"
error page design (see TEMPLATES.md), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with a
React island only for the dark-mode toggle.

The original design is a clean, light error page with a confused-face emoji
illustration set inside a large light-gray circle on the left, an uppercase
"404" display, an "Oops! Page Not Be Found" heading, a short explanatory
paragraph, and a blue "Back to homepage" pill link. Cove follows the same
structure and adds the repo's standard dark-mode toggle and accessible
patterns. The emoji illustration is recreated as an original inline SVG (no
assets copied).

## Design reference (replication findings)

- **Original:** free error page design "Colorlib Error 404 V18" — free error
  page (source link recorded in TEMPLATES.md).
- **Live demo DOM analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-18/`
  (HTTP 200) + its stylesheet `css/style.css`. The official preview portal
  (`https://preview.colorlib.com/theme/colorlib-error-404-18/` and variants)
  returns 404, but the template page's "Preview" target hosts the rendered
  page — that DOM is the reference below.
- **Structure (1:1, section order):**
  1. Full-viewport `#notfound` container (height 100vh).
  2. Centered `.notfound` block (max-width 560px, padding-left 160px):
     - `.notfound-404` (140×140px, absolutely positioned left) — emoji image
       with a large light-gray circle behind it (`:before` scaled 2.4×,
       border-radius 50%, background `#f2f5f8`, z-index -1).
     - `<h1>404</h1>` — Nunito 700, 65px, uppercase, near-navy `#151723`.
     - `<h2>Oops! Page Not Be Found</h2>` — Nunito 400, 21px, uppercase,
       `#151723`.
     - `<p>` "Sorry but the page you are looking for does not exist, have
       been removed. name changed or is temporarily unavailable" — Nunito
       400, gray `#999fa5`.
     - `<a>Back to homepage</a>` — Nunito 700, border-radius 40px,
       blue `#388dbc`.
  - Mobile (≤767px): emoji shrinks to 110px and stacks above the text.
- **Design tokens extracted from the stylesheet (`css/style.css`):**
  - Brand color: **#388dbc** (blue) — homepage link.
  - Text colors: **#151723** (dark navy headings), **#999fa5** (paragraph).
  - Circle color: **#f2f5f8** (light gray).
  - Font: **"Nunito"** via Google Fonts.
  - Shape: circular emoji backdrop, pill link (border-radius 40px).
  - Section backgrounds: plain light (white) page, no image.
- **Recreation decisions:** the repo-standard navbar (site name, Home link,
  dark-mode toggle) and footer chrome wrap the error section; the emoji is
  recreated as an original inline SVG (`role="img"` + accessible label)
  inside a light-gray circle (`bg-circle`); the "Back to homepage" pill links
  to the page root in brand blue; no assets copied.

Cove lives in `apps/cove`. Pages are `.astro` files (zero JS by default);
the only React island is `ThemeToggle` (dark-mode behaviour). The footer's
social icons are a static `SocialLinks.astro` sub-component. Shared design
tokens come from `packages/ui/tokens.css`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Cove", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Cove page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Cove" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with emoji illustration

The system SHALL render a centered error section with a confused-face emoji
illustration in a light-gray circle, an uppercase "404" heading, an "Oops!
Page Not Be Found" heading, an explanatory paragraph, and a "Back to
homepage" pill link pointing to the page root.

#### Scenario: Emoji illustration

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show the emoji illustration with an accessible label inside the light-gray circle

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404" and a level-2 heading matching "Oops! Page Not Be Found"
- **AND** it SHALL show an explanatory message about the page being unavailable
- **AND** it SHALL show a "Back to homepage" link pointing to the page root

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Cove" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Cove page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the navbar in the banner landmark, the error section in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Cove — Error Page Template"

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
`apps/cove/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/cove/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build-output verification

Because `.astro` page files cannot be instrumented by the coverage tool, the
static page SHALL be verified through its exported output: a build-output
test SHALL assert that `dist/index.html` contains the required sections,
landmarks, island and footer credit, and that the app's brand tokens are
present in the exported stylesheet.

#### Scenario: Exported HTML assertions

- **GIVEN** `apps/cove` has been built
- **WHEN** `dist/index.html` and the exported CSS are inspected
- **THEN** the page SHALL contain the title, landmarks, "404" heading, emoji
  illustration label, "Back to homepage" link and footer socials
- **AND** the exported CSS SHALL contain the app's brand token `#388dbc` and
  the shared `packages/ui` token scale

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — the navbar shows the site name "Cove" and a "Home" link pointing to the page root, plus a dark-mode toggle island
- [ ] Error section with emoji illustration — accessible labeled emoji inside the light-gray circle, "404" + "Oops! Page Not Be Found" headings, explanatory paragraph, "Back to homepage" pill
- [ ] Footer — the site name "Cove", tagline, and GitHub/X/LinkedIn social links
- [ ] Page composition — navbar in banner, error section in main, footer in contentinfo, title "Cove — Error Page Template"
- [ ] Build-output test passes against `dist/index.html` and the exported CSS
