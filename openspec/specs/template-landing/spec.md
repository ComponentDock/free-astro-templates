# Template: Landing (WordPress Themes Collection)

## Purpose

Landing is a single-page app landing template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib "Landing Page Wordpress
Themes" entry in TEMPLATES.md (App Landing Page category), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with React used only for interactive islands.

## Design reference (replication findings)

- **Original:** ColorLib "Landing Page Wordpress Themes" — a landing-page
  website template from the free catalog
  (source: https://colorlib.com/wp/template/landing-page-wordpress-themes/).
  NOTE: the URL 301-redirects to a roundup article ("42 Best Landing Page
  WordPress Themes (Free & Premium)"), so the item is treated as a single
  landing-page design; the TEMPLATES.md screenshot is the reference.
- **Live preview UNREACHABLE:** the preview path for this slug returns HTTP
  404 (the `landing` preview that answers belongs to a different checklist
  item). Per `docs/replication.md`, the design is reconstructed from the
  TEMPLATES.md screenshot (`landing-page-themes.jpg`) as the sole visual
  reference.
- **Primary port reference:** `/root/free-react-templates/apps/landing` —
  the finished React recreation of this same design (section-for-section
  copy, colors, fonts, responsive behavior) plus its spec under
  `openspec/specs/`. The Astro port mirrors that React app's rendered HTML.
- **Design reference (from screenshot, programmatic color analysis):**
  white/very light-gray backgrounds (`#ffffff`, `#f4f4f4`, `#fafafa`) with a
  **violet brand color**:
  - Deep violet `#7020c0` / `#6020b0` (buttons/CTAs)
  - Mid violet `#7c44d6` (average of all violet pixels — primary)
  - Light violet `#8060e0` / `#9050e0` (gradients/accents)
  - Structure (from screenshot + genre): top navigation with logo and menu
    links, hero with headline + CTA button, feature/service cards with icons,
    an about split, and a footer.
- **Recreation decisions:** standard landing structure (Navbar → Hero →
  Features → About split → Footer); photos → seeded picsum placeholders
  (`picsum.photos/seed/landing-<n>/<w>/<h>`); icons → lucide geometry
  rendered through static `Icon.astro`; violet primary in `@theme`;
  "Poppins" (Google Fonts) as the display/body font (approximation — not
  extractable from a screenshot); no assets copied.

Landing lives in `apps/landing` and reuses the shared design tokens from
`packages/ui` (`tokens.css`) with the app's own violet `@theme` declared
afterwards (later `@theme` wins, so the shared indigo never leaks in — the
build test asserts that).

## Design tokens

<!-- design-tokens-backfill:2026-10-23 -->

No machine-readable reference: this ColorLib entry publishes no free demo
under that slug (checked — HTTP 404 on both the preview path and the
download zip). Per `docs/replication.md` the published screenshot is the
sole reference, so the values below are **sampled from the screenshot**
(quantised, 12-colour median cut), not read from CSS. Treat them as
approximate: match the hue, not the byte.

| Token                       | Value                             | Evidence in the screenshot                                                                                                                  |
| --------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Accent (dominant chromatic) | `none declared — see note`        | 6.6% of sampled pixels                                                                                                                      |
| —                           | —                                 | the only chromatic clusters are `#8f6153` (6.6%) and neighbours — that is screenshot photography, not page chrome; the UI itself is neutral |
| Surface                     | `#dee2e1`                         | dominant light ground                                                                                                                       |
| Ink / dark surface          | `#242625`                         | darkest text / section ground                                                                                                               |
| Header band                 | `#eae9ea`                         | most common colour in the top 12%                                                                                                           |
| Typeface                    | not recoverable from a screenshot | Poppins via Google Fonts (the React reference's choice, carried over 1:1)                                                                   |

The app's `@theme` (declared after the shared `tokens.css` import):

| Token                    | Value                                                        | Role                                                                                   |
| ------------------------ | ------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| `--color-primary-50…900` | violet ramp (`500 #7c44d6`, `600 #6d22bd`, `400 #a37cdd`, …) | brand color — redeclared AFTER `tokens.css` so the shared indigo `#4f46e5` never ships |
| `--color-ink`            | `#1d1d1d`                                                    | body text on light surfaces                                                            |
| `--color-paper`          | `#f4f4f4`                                                    | light section background (Features, Footer)                                            |
| `--font-sans`            | `'Poppins', …`                                               | display/body font (Google Fonts `<link>` in `index.astro`)                             |

The `@theme` block is `static` so declared-but-unused primary steps still
ship in the built stylesheet (the build test asserts them).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Landing",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Landing page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Landing" and links to Home, Features, About, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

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

- **GIVEN** the Landing app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Landing — App Landing Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (README binding rules). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/landing/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/landing/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Island budget

Interactive behavior SHALL be shipped as React islands; everything else SHALL
be static `.astro` markup. The dark-mode toggle is the design's only genuine
behavior, so the app SHALL ship **exactly one** React island (the Navbar,
`client:load`). Static bands (Hero, Features, About, Footer, SocialLinks)
SHALL ship zero client JS.

#### Scenario: Island count in the built output

- **GIVEN** `apps/landing` has been built
- **WHEN** `dist/index.html` is inspected
- **THEN** it SHALL contain exactly one `<astro-island`
- **AND** that island SHALL be `client="load"`

### Requirement: Static page verification (Astro coverage exclusion)

`.astro` files cannot be instrumented by the coverage provider (documented
exclusion in README/docs). They SHALL instead be verified by (a) `astro
check` clean and (b) a build-output test asserting the exported HTML
contains the required sections, copy, seeded images, tokens, and the
Component Dock footer link. React island code SHALL still meet the 100 %
coverage thresholds.

#### Scenario: Build-output assertions

- **GIVEN** the app has been built
- **WHEN** `src/build-output.test.ts` runs against `dist/index.html`
- **THEN** it SHALL assert the title, landmarks, every section's heading
  and copy, the seeded placeholder images, the violet tokens in the built
  stylesheet, the absence of the shared indigo, and the footer credit

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Landing" and links to Home, Features, About, and Contact
- [x] Hero section — it SHALL contain a level-1 heading
- [x] Features section — it SHALL contain a heading
- [x] About split section — it SHALL contain a heading and a blurb
- [x] Footer — it SHALL show link columns and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- [x] Island budget — exactly one React island (`client="load"`), asserted in the build-output test
- [x] Static verification — `astro check` clean + build-output test covers the `.astro` bands; island code covered by unit tests at 100 %
