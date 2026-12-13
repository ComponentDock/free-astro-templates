# Template: OnePage (WordPress Themes Collection)

## Purpose

OnePage is a single-page app landing template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib "One Page Wordpress
Themes" entry in TEMPLATES.md (App Landing Page category), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with exactly one React island for behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "One Page Wordpress Themes" — a one-page website
  template from the free catalog
  (source: https://colorlib.com/wp/template/one-page-wordpress-themes/).
- **Live preview UNREACHABLE:** `https://preview.colorlib.com/theme/one-page-wordpress-themes/`
  returned HTTP 404 (variants also 404). Per `docs/replication.md`, the
  design is reconstructed from the TEMPLATES.md screenshot
  (`one-page-wordpress-themes-2.jpg`) as the sole visual reference.
- **Design reference (from screenshot):** a classic single-page marketing
  landing — top navigation with logo and menu links, a full-width hero with
  headline + CTA, feature/service cards with icons, a portfolio or split
  section, and a dark footer with link columns. Typical ColorLib one-page
  layout with a blue accent color.
- **Recreation decisions:** standard one-page structure (Navbar → Hero →
  Features → About → Footer); photos → seeded picsum placeholders
  (`picsum.photos/seed/onepage-<n>/<w>/<h>`); icons → lucide geometry
  inlined as SVG; blue/indigo primary in `@theme`; no assets copied.
- **Astro port:** the React pipeline's `apps/onepage` is the primary
  reference — sections ported copy-for-copy. The React navbar (dark-mode
  flip) is the page's only React island; every other band is static
  `.astro` markup with the shared `ButtonLink`/`Card` class sets
  hand-merged with the real `tailwind-merge`.

OnePage lives in `apps/onepage` and imports shared design tokens from
`packages/ui` (`tokens.css`); its React island (Navbar) uses no shared
React components.

## Design tokens

<!-- design-tokens-backfill:2026-10-23 -->

No machine-readable reference: the demo path
`https://preview.colorlib.com/theme/one-page-wordpress-themes/` and the source bundle
`https://preview.colorlib.com/downloads/free/one-page-wordpress-themes.zip` both return HTTP 404
(checked 2026-10-23 — this ColorLib entry publishes no free demo under that slug).
Per `docs/replication.md` the published screenshot is the sole reference, so the
values below are **sampled from the screenshot** (quantised, 12-colour median cut),
not read from CSS. Treat them as approximate: match the hue, not the byte.

![reference screenshot](https://colorlib.com/wp/wp-content/uploads/sites/2/one-page-wordpress-themes-2.jpg) — 1200×916, 46,602 B.

| Token                       | Value                             | Evidence in the screenshot                                                                                                       |
| --------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Accent (dominant chromatic) | `#1088d5`                         | 31.7% of sampled pixels                                                                                                          |
| Other chromatic values      | `#4656ed`                         | secondary hues in the same screenshot                                                                                            |
| Surface                     | `#f8f8f9`                         | dominant light ground                                                                                                            |
| Ink / dark surface          | `#111111`                         | no dark neutral sampled — keep the app's existing text token                                                                     |
| Header band                 | `#f9f8f8`                         | most common colour in the top 12%                                                                                                |
| Typeface                    | not recoverable from a screenshot | pick a neutral geometric sans already used by neighbouring templates (Poppins / Inter) and keep the screenshot's weight contrast |

Palette sampled in order of area: `#1088d5` ×31.7%, `#f8f8f9` ×19.1%, `#4656ed` ×11.2%.

- The app ships the React reference's indigo ramp (`--color-primary-50` …
  `--color-primary-900`, brand `#4f46e5`) plus `--color-ink: #1f2937` and
  Poppins (display + body) in `apps/onepage/src/styles/global.css`,
  redeclared `@theme static` after the shared `tokens.css` import so the
  shared `#6366f1` does not ship.
- Because these values are sampled rather than declared, keep the palette to
  these few hues — do not derive new shades from the screenshot's photo areas.
- Spacing/radii are not recoverable either: reuse the shared `packages/ui`
  button and card class sets instead of guessing from the thumbnail.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "OnePage",
anchor links to the page's sections, and a dark-mode toggle button. The
navbar SHALL be the page's only React island (the dark flip is genuine
behaviour); everything around it SHALL be static `.astro` markup.

#### Scenario: Navbar content

- **GIVEN** the OnePage page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "OnePage" and links to Home, Features, About, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Single island

- **GIVEN** the built page in `dist/`
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly one `<astro-island>` element with `client="load"`

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and a
call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading
- **AND** it SHALL show a supporting blurb and a call-to-action button

### Requirement: Features section

The system SHALL render a features section with a heading and at least three
feature cards, each with an icon, a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading
- **AND** it SHALL show at least three feature cards with titles and blurbs

### Requirement: About split section

The system SHALL render an about split section with a heading, a blurb, and
a call-to-action button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading and a blurb
- **AND** it SHALL show a call-to-action button

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the OnePage page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "OnePage — App Landing Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/onepage/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/onepage/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "OnePage" and links to Home, Features, About, and Contact
- [x] Dark mode toggle — the `.dark` class toggles on the document root (island test)
- [x] Single island — `dist/index.html` ships exactly one `<astro-island client="load">`
- [x] Hero section — it SHALL contain a level-1 heading (build-output test)
- [x] Features section — it SHALL contain a heading and three cards (build-output test)
- [x] About split section — it SHALL contain a heading, a blurb and a CTA (build-output test)
- [x] Footer — it SHALL show link columns, socials and a copyright line (build-output test)
- [x] Page composition — banner / main / contentinfo landmarks and the document title "OnePage — App Landing Template" (build-output test)
