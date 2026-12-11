# Template: Slice (404 Error Page — Tight Cut Digits)

## Purpose

Slice is a single-page 404 error page template in the free-astro-templates
monorepo. It is an Astro recreation of the free "Colorlib Error 404 V3"
error page design (see TEMPLATES.md), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with a
React island only for the dark-mode toggle.

The original design is a minimal centered error page: a small uppercase
"Oops! Page not found" overline above a giant black "404" whose digits are
pulled tightly together (negative letter-spacing) and separated by thin
white cut-shadow slivers, with an uppercase apologetic message below.
Slice follows the same structure and adds the repo's standard dark-mode
toggle and accessible patterns.

## Design reference (replication findings)

- **Original:** free error page design "Colorlib Error 404 V3" (source link
  recorded in TEMPLATES.md).
- **Live demo DOM analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-3/`
  (HTTP 200) + its stylesheet `css/style.css`. The official preview portal
  returns 404, but the template page's "Preview" target hosts the rendered
  page — that DOM is the reference below.
- **Structure (1:1, section order):** Full-viewport container (height 100vh)
  with a centered block (max-width 520px, text-align center):
  1. `.notfound-404` (240px tall) containing:
     - `<h3>Oops! Page not found</h3>` — Cabin 700, 16px, uppercase,
       letter-spacing 3px, `#262626` (above the digits).
     - `<h1><span>4</span><span>0</span><span>4</span></h1>` — Montserrat
       900, 252px, uppercase, `#262626`, letter-spacing −40px (digits
       pulled together), each digit with `text-shadow: -8px 0 0 #fff`
       (thin white cut between digits).
  2. `<h2>` "we are sorry, but the page you requested was not found" —
     Cabin 400, 20px, uppercase, black.
  - Mobile (≤767px): digits 200px, container 200px; ≤480px: digits 162px,
    container 162px, message 16px.
- **Design tokens extracted from the stylesheet (`css/style.css`):**
  - Text colors: **#262626** (digits + overline), **#000** (message),
    **#fff** (cut-shadow between digits).
  - Fonts: **"Montserrat"** (900, digits) + **"Cabin"** (overline/message)
    via Google Fonts.
  - Shape: negative letter-spacing display with per-digit white
    text-shadow sliver.
  - Section backgrounds: plain light (white) page, no image.
- **Recreation decisions:** the repo-standard Navbar (site name, Home link,
  dark-mode toggle) and Footer chrome wrap the error section; the tight
  digit treatment is recreated with `tracking-[-40px]` on the 252px display
  heading plus `[text-shadow:-8px_0_0_#fff]` per-digit sliver (dark: variant
  swaps to `#030712`); the design is monochrome, so the shared indigo
  primary scale from `packages/ui/tokens.css` provides the UI accents
  (nav hover, social icons) — no app-local brand token; no assets copied.

Slice lives in `apps/slice`. Pages are `.astro` files (zero JS by default);
the only React island is `ThemeToggle` (dark-mode behaviour). The social
icons are a static `SocialLinks.astro` sub-component. Shared design tokens
come from `packages/ui/tokens.css`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Slice", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Slice page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Slice" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with tight cut-digit display

The system SHALL render a centered error section with an "Oops! Page not
found" overline, a giant tight-tracked "404" display whose digits are
separated by thin white cut-shadow slivers, and an uppercase apologetic
message.

#### Scenario: Cut-digit display

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show an "Oops! Page not found" overline
- **AND** it SHALL contain a level-1 heading matching "404" split into three digit spans with the tight letter-spacing treatment

#### Scenario: Error message

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show a level-2 heading matching "we are sorry, but the page you requested was not found"

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL show the site name "Slice" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Slice page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the navbar in the banner landmark, the error section in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Slice — Error Page Template"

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
`apps/slice/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/slice/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build-output verification

Because `.astro` page files cannot be instrumented by the coverage tool, the
static page SHALL be verified through its exported output: a build-output
test SHALL assert that `dist/index.html` contains the required sections,
landmarks, island and footer credit, and that the app's fonts and the shared
token scale are present in the exported stylesheet.

#### Scenario: Exported HTML assertions

- **GIVEN** `apps/slice` has been built
- **WHEN** `dist/index.html` and the exported CSS are inspected
- **THEN** the page SHALL contain the title, landmarks, the "Oops! Page not
  found" overline, the tight-cut 404 display, the error message, the footer
  social row and the footer credit
- **AND** the exported CSS SHALL contain the Montserrat/Cabin font stacks
  and the shared `packages/ui` token scale

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — the navbar shows the site name "Slice" and a "Home" link pointing to the page root, plus a dark-mode toggle island
- [ ] Error section — "Oops! Page not found" overline, tight-cut 404 display (252px, tracking −40px, white cut-shadow), uppercase message heading
- [ ] Footer — the site name "Slice", tagline, and GitHub/X/LinkedIn social links
- [ ] Page composition — navbar in banner, error section in main, footer in contentinfo, title "Slice — Error Page Template"
- [ ] Build-output test passes against `dist/index.html` and the exported CSS
