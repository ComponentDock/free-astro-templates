# Template: Lagoon (404 Error Page — Teal Sad-Face)

## Purpose

Lagoon is a single-page 404 error page template in the free-astro-templates
monorepo. It is an Astro recreation of the free "Colorlib Error 404 V17" error
page design (see TEMPLATES.md), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with a
React island only for the dark-mode toggle.

The original design is a clean, light error page with a distinctive left-side
teal `:(` emoticon display, an uppercase "404 - Page not found" heading, a
short explanatory paragraph, and a white pill "home page" button that turns
teal on hover. Lagoon follows the same structure and adds the repo's standard
dark-mode toggle and accessible patterns.

## Design reference (replication findings)

- **Original:** free error page design "Colorlib Error 404 V17" — free error
  page (source link recorded in TEMPLATES.md).
- **Live demo DOM analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-17/`
  (HTTP 200) + its stylesheet `css/style.css`. The official preview portal
  (`https://preview.colorlib.com/theme/colorlib-error-404-17/` and variants)
  returns 404, but the template page's "Preview" target hosts the rendered
  page — that DOM is the reference below.
- **Structure (1:1, section order):**
  1. Full-viewport `#notfound` container (height 100vh).
  2. Centered `.notfound` block (max-width 710px, padding-left 190px):
     - `.notfound-404` (150×150px, absolutely positioned left) with a giant
       `<h1>:(</h1>` — Passion One 900, 150px, teal `#00b5c3`,
       letter-spacing 15.5px.
     - `<h2>` "404 - Page not found" — Raleway 700, 28px, uppercase,
       letter-spacing 2.5px, near-black `#292929`.
     - `<p>` "The page you are looking for might have been removed had its
       name changed or is temporarily unavailable." — Raleway 400, 14px,
       `#333`.
     - `<a>` "home page" — white pill (border-radius 40px), Raleway 700,
       14px uppercase, `#292929` text, box-shadow
       `0 4px 15px -5px rgba(0,0,0,0.3)`; hover: white text on teal
       `#00b5c3` background.
  - Mobile (≤480px): block centers, emoticon stacks above the text.
- **Design tokens extracted from the stylesheet (`css/style.css`):**
  - Brand color: **#00b5c3** (teal) — emoticon + hover background.
  - Text colors: **#292929** (heading/button), **#333** (paragraph), **#fff**
    (button background, hover text).
  - Fonts: **"Passion One"** (display) + **"Raleway"** (body) via Google Fonts.
  - Shape: pill button (border-radius 40px) with soft drop shadow.
  - Section backgrounds: plain light (white) page, no image.
- **Recreation decisions:** the repo-standard navbar (site name, Home link,
  dark-mode toggle) and footer chrome wrap the error section; the `:(`
  emoticon is recreated as an inline text display in Passion One (teal) with
  the repo's dark-mode support; the "home page" pill links to the page root
  with teal hover; no assets copied.

Lagoon lives in `apps/lagoon`. Pages are `.astro` files (zero JS by default);
the only React island is `ThemeToggle` (dark-mode behaviour). The footer's
social icons are a static `SocialLinks.astro` sub-component shared by the
error section and the footer. Shared design tokens come from
`packages/ui/tokens.css`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Lagoon", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Lagoon page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Lagoon" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with teal emoticon

The system SHALL render a centered error section with a teal `:(` emoticon
display, an uppercase "404 - Page not found" heading, an explanatory
paragraph, and a "home page" pill button linking to the page root with a teal
hover state.

#### Scenario: Emoticon display

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show the `:(` emoticon in the brand color

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading matching "404 - Page not found"
- **AND** it SHALL show an explanatory message about the page being unavailable
- **AND** it SHALL show a "Home page" link pointing to the page root

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Lagoon" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark and
a document title.

#### Scenario: Full page render

- **GIVEN** the Lagoon page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in the banner landmark, the error section in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Lagoon — Error Page Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (binding rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/lagoon/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/lagoon/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Static build output verification

Because `.astro` files are excluded from the coverage tool, the static page
SHALL be verified by a build-output test asserting the exported `dist/index.html`
contains the required sections, plus a clean `npx astro check`.

#### Scenario: Static HTML carries the page

- **WHEN** `npm run build` has produced `dist/index.html`
- **THEN** the HTML SHALL contain the `:(` emoticon display with its accessible label, the "404 - Page not found" heading, the explanatory paragraph, the "Home page" link, the social icon links and the Component Dock link
- **AND** it SHALL ship the React island for the dark-mode toggle

## Verification checklist

- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navbar — site name "Lagoon", "Home" link to `/`, dark-mode toggle button
- [x] Dark mode toggle — `.dark` flips on `<html>`, label reflects mode, cleaned up on unmount
- [x] Error section — teal `:(` emoticon with accessible label, level-1 "404 - Page not found" heading, explanatory paragraph, "Home page" link to `/`
- [x] Footer — site name, tagline, social icon links, Component Dock link
- [x] Page composition — banner/main/contentinfo landmarks and document title "Lagoon — Error Page Template"
- [x] Static shell in the build output — `dist/index.html` contains all sections and the island ships
