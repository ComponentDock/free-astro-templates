# Template: Appdeck (App Landing Showcase)

## Purpose

Appdeck is a single-page app-landing **showcase** template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Prantokon" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with exactly one React island for behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Prantokon" — apps landing HTML template
  (source: https://colorlib.com/wp/template/prantokon/).
- **Live preview analyzed:** `https://preview.colorlib.com/theme/prantokon/`
  (HTTP 200; the ColorLib preview for this entry is a product showcase page
  "Prantokon Preview — Apps Landing Html Template" advertising the
  template's home-page variants and blog layouts; the TEMPLATES.md
  screenshot (`prantokon-free-template.jpg`) matches it).
- **Section order (1:1):**
  1. Hero (`header#home`): full-viewport photo background darkened with a
     `#353535` overlay at 0.9 opacity; h1 "Prantokon" (white, uppercase,
     72px, letter-spacing 4px) + subline "Apps Landing Html Template"
     (`#f9f9f9`, 24px, uppercase); orange pill buttons "Purchase Now"
     (cart icon) and "View Demo" (link icon).
  2. Showcase (`#page_layout`): heading "3 HOME PAGE | AND OTHER LAYOUT'S"
     (`#0F7CDD`, bold) + five cards: #1 HOME (IMAGE), #2 HOME (SLIDER),
     #3 HOME (VIDEO), #4 BLOG, #5 BLOG-DETAILS — each a bordered card with
     a preview thumb and a blue-bordered title link (hover: shadow +
     translateY(-3px)).
  3. CTA band: "MAKE YOUR WEBSITE WITH OUR Apps Awesome Landing TEMPALTE" +
     "PURCHASE NOW!" pill (transparent, 3px solid `#0F7CDD`, radius 25px;
     hover → filled blue, white text).
  4. Footer: background `#111`, text `#999`, copyright line.
- **Design tokens extracted from the reference stylesheet:**
  - Primary accent: **blue `#0F7CDD`** (heading, button borders/fills,
    card title borders).
  - Hero buttons: orange pills (approximated `#ff9800`/`#e08600`).
  - Hero: photo + `#353535` overlay at 0.9 opacity.
  - Footer: `#111` background, `#999` text.
  - Font: Poppins (display + body), matching the React reference.
- **Recreation decisions:** same showcase page (navbar → hero → variant
  grid → CTA band → footer); photos → seeded picsum placeholders
  (`picsum.photos/seed/appdeck-<n>/<w>/<h>`); icons → lucide geometry
  inlined as SVG; blue ramp + orange accent in `@theme`; no assets copied.
- **Astro port:** the React pipeline's `apps/appdeck` is the primary
  reference — sections ported copy-for-copy. The React navbar (dark-mode
  flip) is the page's only React island; every other band is static
  `.astro` markup with the shared `ButtonLink`/`Card` class sets
  hand-merged with the real `tailwind-merge`.

Appdeck lives in `apps/appdeck` and imports shared design tokens from
`packages/ui` (`tokens.css`); its React island (Navbar) uses no shared
React components.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Appdeck",
anchor links, and a dark-mode toggle button. The navbar SHALL be the page's
only React island (the dark flip is genuine behaviour); everything around
it SHALL be static `.astro` markup.

#### Scenario: Navbar content

- **GIVEN** the Appdeck page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Appdeck" and links to Home, Showcase, and Contact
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

The system SHALL render a full-viewport hero with a headline, a subline,
and call-to-action buttons over a darkened photo background.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Appdeck"
- **AND** it SHALL show the subline "Apps Landing Html Template"
- **AND** it SHALL show "Purchase Now" and "View Demo" buttons

### Requirement: Showcase section

The system SHALL render a showcase section listing the template's
home-page variants as cards.

#### Scenario: Showcase variants

- **GIVEN** the page is rendered
- **WHEN** the showcase section is displayed
- **THEN** it SHALL show a heading announcing "3 home page" variants
- **AND** it SHALL list at least five variants including Home (Image), Home (Slider), Home (Video), Blog, and Blog Details

### Requirement: CTA band

The system SHALL render a call-to-action band with a headline and a
purchase button.

#### Scenario: CTA band content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a headline and a "Purchase Now" button

### Requirement: Footer

The system SHALL render a dark footer with social links and a copyright
line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Appdeck page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Appdeck — App Landing Showcase"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/appdeck/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the PR; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/appdeck/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Appdeck" and links to Home, Showcase, and Contact
- [x] Dark mode toggle — the `.dark` class toggles on the document root (island test)
- [x] Single island — `dist/index.html` ships exactly one `<astro-island client="load">`
- [x] Hero section — level-1 heading "Appdeck", subline and both CTAs over the darkened photo (build-output test)
- [x] Showcase section — the "3 home page" heading and five variant cards with seeded images (build-output test)
- [x] CTA band — headline and "Purchase Now!" button (build-output test)
- [x] Footer — description, socials, copyright line and credit (build-output test)
- [x] Page composition — banner / main / contentinfo landmarks and the document title "Appdeck — App Landing Showcase" (build-output test)
