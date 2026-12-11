# Template: Diamond (404 Error Page — Amber Diamond Badge)

## Purpose

Diamond is a single-page 404 error page template in the free-astro-templates
monorepo. It is an Astro recreation of the free "Colorlib Error 404 V9" error
page design (see TEMPLATES.md), built under a different name with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with a React island
only for the dark-mode toggle.

The original design is a light error page: a rotated amber square (dashed
black border) acting as a diamond badge holding a big black "404" in Cabin
700, an uppercase "Page not found" label, a short explanation paragraph, and
a gray pill-shaped "home page" button. Diamond follows the same structure and
adds the repo's standard dark-mode toggle and accessible patterns.

## Design reference (replication findings)

- **Original:** free error page design "Colorlib Error 404 V9" (source link
  recorded in TEMPLATES.md).
- **Live demo DOM analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-9/`
  (HTTP 200) + its stylesheet `css/style.css`. The template page's rendered
  demo page is the reference below (confirmed against the TEMPLATES.md
  screenshot).
- **Structure (1:1, section order):**
  1. Full-viewport `#notfound` container (light background — the page is
     white).
  2. Centered `.notfound` block (max-width 460px, centered text):
     - `.notfound-404` (180×180px, `margin: 0 auto 50px`): a first child
       `<div>` rotated 45deg — background **#ffa200** (amber), dashed
       black border, `border-radius: 5px`, plus a subtle inset box-shadow
       (`0 0 0 5px rgba(0,0,0,.1)`); centered `<h1>404</h1>` — 90px,
       weight 700, black, line-height 40px.
     - `<h2>Page not found</h2>` — 33px, weight 700, uppercase,
       letter-spacing 7px, black.
     - `<p>The page you are looking for might have been removed had its name
       changed or is temporarily unavailable.</p>` — 16px, weight 400,
       black.
     - `<a href="#">home page</a>` — 14px, weight 700, uppercase, white
       text on a gray **#8f8f8f** pill (border-radius 40px, padding 10px
       25px); hover darkens to **#2c2c2c**.
- **Design tokens extracted from `css/style.css`:**
  - Brand colors: **#ffa200** (amber diamond), **#8f8f8f** (pill button),
    **#2c2c2c** (button hover), black **#000** (404 + text), white **#fff**
    (button text).
  - Font: **"Cabin"** (weights 400/700) via Google Fonts.
  - Page background: light by default (the original is a light design);
    the repo dark-mode toggle still applies to the chrome.
  - Shape language: rotated square (diamond) badge with dashed border,
    fully-rounded pill button.
- **Recreation decisions:** repo-standard Navbar (site name, Home link,
  dark-mode toggle) + Footer chrome; the error section keeps the original
  light treatment in both modes (white background, amber diamond badge,
  black "404" + label + paragraph, gray pill "Go to homepage" link styled
  as the original button); Google Fonts via `<link>` in `index.astro`. The
  original has no social icons in the error section, so the repo-standard
  Footer keeps its social icon row, tinted by the app brand token. CTA
  renamed "Go to homepage" for clarity.

Diamond lives in `apps/diamond`. Pages are `.astro` files (zero JS by
default); the only React island is `ThemeToggle` (dark-mode behaviour) — the
error section is entirely static markup (the rotated badge is a CSS
transform, no behaviour). The social icons are a static `SocialLinks.astro`
sub-component. The amber brand, smoke/charcoal button grays and Cabin font
stack live in the app's `@theme` (app-local tokens); the shared indigo
primary scale from `packages/ui/tokens.css` remains untouched.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Diamond", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Diamond page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Diamond" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with diamond badge

The system SHALL render a centered light error section with a rotated amber
diamond badge holding the "404" heading, a "Page not found" label, a
description paragraph, and a pill-shaped "Go to homepage" link to the page
root.

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading whose text is "404", centered inside the rotated badge
- **AND** the badge SHALL be an amber rotated square with a dashed black border and an inset shadow
- **AND** it SHALL show the "Page not found" heading (uppercase, letter-spaced)
- **AND** it SHALL show the description paragraph about the page being removed or unavailable
- **AND** it SHALL show a "Go to homepage" pill link pointing to the page root

#### Scenario: Pill button hover treatment

- **GIVEN** the error section is displayed
- **WHEN** the "Go to homepage" link is hovered
- **THEN** the pill background SHALL darken to the charcoal token

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Diamond" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Diamond page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the navbar in the banner landmark, the error section in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Diamond — Error Page Template"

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
`apps/diamond/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/diamond/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build-output verification

Because `.astro` page files cannot be instrumented by the coverage tool, the
static page SHALL be verified through its exported output: a build-output
test SHALL assert that `dist/index.html` contains the required sections,
landmarks, island and footer credit, and that the app's fonts and tokens are
present in the exported stylesheet.

#### Scenario: Exported HTML assertions

- **GIVEN** `apps/diamond` has been built
- **WHEN** `dist/index.html` and the exported CSS are inspected
- **THEN** the page SHALL contain the title, landmarks, the amber diamond
  badge with the "404" heading, the "Page not found" label, the paragraph
  and the pill link, the footer social row and the footer credit
- **AND** the exported CSS SHALL contain the Cabin font stack, the
  brand/smoke/charcoal tokens and the shared `packages/ui` token scale

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — the navbar shows the site name "Diamond" and a "Home" link pointing to the page root, plus a dark-mode toggle island
- [ ] Error section with diamond badge — rotated amber badge with dashed border holding the level-1 "404", "Page not found" heading, paragraph, pill "Go to homepage" link
- [ ] Footer — the site name "Diamond", tagline, and GitHub/X/LinkedIn social links
- [ ] Page composition — navbar in banner, error section in main, footer in contentinfo, title "Diamond — Error Page Template"
- [ ] Build-output test passes against `dist/index.html` and the exported CSS
