# Template: Azure (404 Error Page — Watermark 404 + Blue Pill)

## Purpose

Azure is a single-page 404 error page template in the free-astro-templates
monorepo. It is an Astro recreation of the free "Colorlib Error 404 V20"
error page design (see TEMPLATES.md), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with a
React island only for the dark-mode toggle.

The original design is a bold, centered error page: a giant light-gray "404"
watermark floating behind the content, a heavy black uppercase "We are
sorry, Page not found!" heading, a short uppercase paragraph, and a blue
pill "Back To Homepage" button that inverts to white-on-blue on hover. Azure
follows the same structure and adds the repo's standard dark-mode toggle
and accessible patterns.

## Design reference (replication findings)

- **Original:** free error page design "Colorlib Error 404 V20" (source link
  recorded in TEMPLATES.md).
- **Live demo DOM analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-20/`
  (HTTP 200) + its stylesheet `css/style.css`. The official preview portal
  returns 404, but the template page's "Preview" target hosts the rendered
  page — that DOM is the reference below.
- **Structure (1:1, section order):** Full-viewport container with a
  centered block (max-width 920px, text-align center) containing:
  1. `.notfound-404` — a giant watermark `<h1>404</h1>` — Maven Pro 900,
     276px, light gray `#ececec`, rendered BEHIND the content (absolute,
     centered, negative stacking).
  2. `<h2>We are sorry, Page not found!</h2>` — Maven Pro 900, 46px,
     uppercase, black.
  3. `<p>` "The page you are looking for might have been removed had its
     name changed or is temporarily unavailable." — Maven Pro 400, 16px,
     uppercase, black.
  4. `<a>Back To Homepage</a>` — blue `#189cf0` pill (border-radius 40px,
     padding 16px 38px, 2px transparent border, white text); hover: white
     background, blue border, blue text.
  - Mobile (≤480px): watermark 162px, heading 26px.
- **Design tokens extracted from the stylesheet (`css/style.css`):**
  - Brand color: **#189cf0** (blue) — button + hover border/text.
  - Watermark color: **#ececec** (light gray 404 behind content).
  - Text colors: **#000** (heading/paragraph), **#fff** (button text).
  - Font: **"Maven Pro"** via Google Fonts.
  - Shape: pill button (border-radius 40px) with hover inversion.
  - Section backgrounds: plain light (white) page, no image.
- **Recreation decisions:** the repo-standard Navbar (site name, Home link,
  dark-mode toggle) and Footer chrome wrap the error section; the watermark
  "404" is recreated as an absolutely positioned oversized `aria-hidden`
  span behind the content (light gray, `dark:` variant); the "Back To
  Homepage" pill links to the page root with the blue→white hover inversion;
  no assets copied.

Azure lives in `apps/azure`. Pages are `.astro` files (zero JS by default);
the only React island is `ThemeToggle` (dark-mode behaviour). The social
icons are a static `SocialLinks.astro` sub-component. Shared design tokens
come from `packages/ui/tokens.css`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Azure", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Azure page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Azure" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with watermark display

The system SHALL render a centered error section with a giant light-gray
"404" watermark behind the content, a heavy black "We are sorry, Page not
found!" heading, an uppercase explanatory paragraph, and a blue pill "Back
To Homepage" link pointing to the page root.

#### Scenario: Watermark display

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show a giant "404" watermark behind the content in the light-gray treatment

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading matching "We are sorry, Page not found"
- **AND** it SHALL show an explanatory message about the page being unavailable
- **AND** it SHALL show a "Back To Homepage" link pointing to the page root

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Azure" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Azure page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the navbar in the banner landmark, the error section in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Azure — Error Page Template"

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
`apps/azure/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/azure/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build-output verification

Because `.astro` page files cannot be instrumented by the coverage tool, the
static page SHALL be verified through its exported output: a build-output
test SHALL assert that `dist/index.html` contains the required sections,
landmarks, island and footer credit, and that the app's brand tokens are
present in the exported stylesheet.

#### Scenario: Exported HTML assertions

- **GIVEN** `apps/azure` has been built
- **WHEN** `dist/index.html` and the exported CSS are inspected
- **THEN** the page SHALL contain the title, landmarks, the "404" watermark,
  the error heading and paragraph, the "Back To Homepage" pill, the footer
  social row and the footer credit
- **AND** the exported CSS SHALL contain the app's brand token `#189cf0`,
  the Maven Pro font stack and the shared `packages/ui` token scale

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — the navbar shows the site name "Azure" and a "Home" link pointing to the page root, plus a dark-mode toggle island
- [ ] Error section — giant light-gray "404" watermark behind content, "We are sorry, Page not found!" heading, uppercase paragraph, "Back To Homepage" pill
- [ ] Footer — the site name "Azure", tagline, and GitHub/X/LinkedIn social links
- [ ] Page composition — navbar in banner, error section in main, footer in contentinfo, title "Azure — Error Page Template"
- [ ] Build-output test passes against `dist/index.html` and the exported CSS
