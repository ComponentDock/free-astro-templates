# Template: Glow (404 Error Page — Neon Outline Display)

## Purpose

Glow is a single-page 404 error page template in the free-astro-templates
monorepo. It is an Astro recreation of the free "Colorlib Error 404 V8" error
page design (see TEMPLATES.md), built under a different name with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with a React island
only for the dark-mode toggle.

The original design is a dark (near-black) error page where a giant "404" is
drawn as a light-gray neon outline (the glyph fill matches the background),
with the "0" outlined in amber and lit by an orange glow, a short paragraph
underneath, and a thin outlined "HOME PAGE" button that turns amber on hover.
Glow follows the same structure and adds the repo's standard dark-mode toggle
and accessible patterns.

## Design reference (replication findings)

- **Original:** free error page design "Colorlib Error 404 V8" (source link
  recorded in TEMPLATES.md).
- **Live demo DOM analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-8/`
  (HTTP 200) + its stylesheet `css/style.css`. The template page's rendered
  demo page is the reference below.
- **Structure (1:1, section order):**
  1. Full-viewport `#notfound` container with background **#222**.
  2. Centered `.notfound` block (max-width 460px, text-align center):
     - `.notfound-404` (height 158px, line-height 153px): `<h1>4<span>0</span>4</h1>` —
       220px, "Josefin Sans" weight 700, letter-spacing 10px, fill **#222**,
       with a light-gray neon outline text-shadow (`2px 2px 0 #c9c9c9,
       -2px -2px 0 #c9c9c9`); the `<span>0</span>` uses an amber outline +
       orange glow text-shadow (`2px 2px 0 #ffab00, -2px -2px 0 #ffab00,
       0 0 8px #ff8700`).
     - `<p>` "The page you are looking for might have been removed had its
       name changed or is temporarily unavailable." — Josefin Sans 16px,
       weight 400, color **#c9c9c9**, margin-bottom 15px.
     - `<a href="#">` "home page" — uppercase, 14px, weight 700, transparent
       background, color **#c9c9c9**, 2px solid **#c9c9c9** border,
       padding 10px 25px; hover turns color + border amber **#ffab00**.
- **Design tokens extracted from `css/style.css`:**
  - Background: **#222** (near-black); outline gray **#c9c9c9**; amber
    **#ffab00** (the "0" outline + hover); orange glow **#ff8700**.
  - Font: **"Josefin Sans"** (weights 400/700) via Google Fonts.
  - Responsive: ≤480px "404" 122px (container height 122px).
- **Recreation decisions:** repo-standard Navbar (site name, Home link,
  dark-mode toggle) + Footer chrome; centered error section on the original
  dark **#222** background (darker still in dark mode) with the neon-outline
  "404" (the glyph fill equals the background so only the outline reads),
  the amber-glowing "0", the description paragraph, and an outlined
  "home page" link to the page root that turns amber on hover; Google Fonts
  via `<link>` in `index.astro`. The original has no social icons in the
  error section, so the repo-standard Footer keeps its social icon row,
  tinted by the app brand token.

Glow lives in `apps/glow`. Pages are `.astro` files (zero JS by default); the
only React island is `ThemeToggle` (dark-mode behaviour) — the error section
is entirely static markup (text-shadows are inline `style` attributes, no
behaviour). The social icons are a static `SocialLinks.astro` sub-component.
The amber brand, orange flare, mist outline gray and near-black ink live in
the app's `@theme` (app-local tokens); the shared indigo primary scale from
`packages/ui/tokens.css` remains untouched.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Glow", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Glow page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Glow" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with neon-outline display

The system SHALL render a centered error section on a dark background with a
neon-outline "404" display (amber "0"), a description paragraph, and a
"home page" link to the page root.

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading whose text is "404"
- **AND** the heading SHALL contain a span with the text "0" carrying the amber glow styling
- **AND** it SHALL show the description paragraph about the page being removed or unavailable
- **AND** it SHALL show a "home page" link pointing to the page root with an outlined style

#### Scenario: Home link hover treatment

- **GIVEN** the error section is displayed
- **WHEN** the "home page" link is styled
- **THEN** the link SHALL use the amber brand color on hover

#### Scenario: Responsive display sizes

- **GIVEN** the page is rendered at narrow viewports
- **WHEN** the media queries apply
- **THEN** the "404" heading SHALL shrink to 122px at ≤480px
- **AND** the display container SHALL shrink to 122px height at ≤480px

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Glow" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Glow page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the navbar in the banner landmark, the error section in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Glow — Error Page Template"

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
`apps/glow/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/glow/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build-output verification

Because `.astro` page files cannot be instrumented by the coverage tool, the
static page SHALL be verified through its exported output: a build-output
test SHALL assert that `dist/index.html` contains the required sections,
landmarks, island and footer credit, and that the app's fonts and tokens are
present in the exported stylesheet.

#### Scenario: Exported HTML assertions

- **GIVEN** `apps/glow` has been built
- **WHEN** `dist/index.html` and the exported CSS are inspected
- **THEN** the page SHALL contain the title, landmarks, the neon-outline
  "404" display with the amber "0", the description paragraph and the
  outlined "home page" link, the footer social row and the footer credit
- **AND** the exported CSS SHALL contain the Josefin Sans font stack, the
  brand/flare/mist/ink tokens and the shared `packages/ui` token scale

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — the navbar shows the site name "Glow" and a "Home" link pointing to the page root, plus a dark-mode toggle island
- [ ] Error section with neon-outline display — level-1 "404" (220px/122px) with amber "0", description paragraph, outlined "home page" link
- [ ] Footer — the site name "Glow", tagline, and GitHub/X/LinkedIn social links
- [ ] Page composition — navbar in banner, error section in main, footer in contentinfo, title "Glow — Error Page Template"
- [ ] Build-output test passes against `dist/index.html` and the exported CSS
