# Template: Showkit (App Landing Page)

## Purpose

Showkit is a single-page app landing template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "SuSan"
website template design (see TEMPLATES.md), built under a DIFFERENT name
("Showkit") with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with exactly one React island for behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "SuSan" — app landing page template with demo
  showcase (source: https://colorlib.com/wp/template/susan/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/showkit` (sections ported copy-for-copy).
  The live preview `https://preview.colorlib.com/theme/susan/` and the
  TEMPLATES.md screenshot (`susan-free-app-showcase-website-template.jpg`)
  are the secondary visual references.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky): site name "Showkit" + dark-mode toggle only — no
     section anchors (the React reference navbar is brand + toggle).
  2. Hero (`#home`): seeded `showkit-hero/1600/900` photo covered by the
     150° purple→pink gradient overlay at 70% opacity, h1 "Showkit" +
     tagline "Showkit App Landing Page Template" + blurb "A Complete
     Landing Page and Multipurpose Package" + two white pill buttons
     **View Demos** and **Buy Showkit** (design mock buttons — no
     action, rendered as static `<button type="button">`).
  3. Home onepage Demos (`#demos`): h2 "Home onepage Demos" + 2 demo
     cards — OnePage - 01, OnePage - 02 (seeded `showkit-demo-1/2`).
  4. Blog Page Demos: h2 "Showkit Blog Page Demos" + 4 demo cards —
     Blog List - 01/02, Blog Details - 01/02 (seeded `showkit-blog-1..4`).
     Cards are the shared `DemoCard` (image + caption, caption hover →
     pink bg / white text).
  5. Footer: `#161716` band — "Copyright © 2026 All rights reserved |
     This template is made with ♥ in Astro" + "More templates at
     Component Dock" credit line.
- **Design tokens (carried over from the React port's `index.css`):**
  - Primary **pink `#f8395d`** (ramp 50–900) + purple gradient partner
    **grape `#a640d0`** (400–700), dark ink `#191919`, muted caption
    `#4f4f4f`, light section `#f7f7f7`, footer `#161716`.
  - Fonts: **"Montserrat"** (body, hero headline, buttons) +
    **"Open Sans"** (display: tagline, section titles) via Google
    Fonts `<link>`.
  - Class-based dark mode (`@custom-variant dark`), flipped by the
    navbar island.
- **Recreation decisions:** demo mockup images → seeded picsum
  placeholders (`picsum.photos/seed/showkit-<n>/<w>/<h>`); icons →
  lucide geometry inlined as SVG; no assets copied; the footer's stack
  mention is paraphrased to "in Astro" (the copy names the stack it is
  built with).
- **Astro port:** the React pipeline's `apps/showkit` is the primary
  reference. Exactly **one** React island ships — `Navbar` (the
  dark-mode flip owns state; it is genuine behaviour static markup
  cannot provide). Every other band is static `.astro` markup,
  rendered with zero client JS. The React `App`'s `document.title`
  effect is replaced by the static `<title>` in `index.astro`.

Showkit lives in `apps/showkit` and imports shared design tokens from
`packages/ui` (`tokens.css`); its Navbar island is the only client
component on the page. The two hero buttons use the shared `Button`
class set from `packages/ui`, resolved with the real `tailwind-merge`
and shipped as static markup (no behaviour to hydrate).

## Design tokens

<!-- brand-claim:2026-12-14 -->

| Token                       | Value     | Evidence in the reference                                                                                                 |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#f8395d` | React port `index.css` `@theme` (`--color-primary-500`), measured from the reference stylesheet's pink accent (`#f8395d`) |

Recorded so the palette is machine-readable: the prep already states this colour in its design notes, and this row carries the same value with the reference stylesheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Showkit" and a dark-mode toggle button. The navbar SHALL be a React
island (it owns state).

#### Scenario: Navbar content

- **GIVEN** the Showkit page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Showkit"
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width gradient hero with a headline, a
tagline, a blurb, and two buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Showkit"
- **AND** it SHALL show the tagline "Showkit App Landing Page Template"
- **AND** it SHALL show the blurb "A Complete Landing Page and Multipurpose Package"
- **AND** it SHALL show "View Demos" and "Buy Showkit" buttons

### Requirement: Home onepage demos section

The system SHALL render a home onepage demo showcase with two demo cards.

#### Scenario: Home demo variants

- **GIVEN** the page is rendered
- **WHEN** the home demos section is displayed
- **THEN** it SHALL show a heading "Home onepage Demos"
- **AND** it SHALL list demo cards titled "OnePage - 01" and "OnePage - 02"

### Requirement: Blog page demos section

The system SHALL render a blog demo showcase with four demo cards.

#### Scenario: Blog demo variants

- **GIVEN** the page is rendered
- **WHEN** the blog demos section is displayed
- **THEN** it SHALL show a heading "Showkit Blog Page Demos"
- **AND** it SHALL list demo cards titled "Blog List - 01", "Blog List - 02",
  "Blog Details - 01", and "Blog Details - 02"

### Requirement: Footer

The system SHALL render a footer with a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a copyright line with the current year
- **AND** the footer copy SHALL name Astro as the stack it is built with
  (paraphrase of the React reference's stack mention — documented in
  this spec)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Showkit page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Showkit — App Landing Template"

### Requirement: Single React island

The page SHALL ship exactly one React island — the Navbar
(`client:load`). All other bands SHALL be static `.astro` markup with
no client-side hydration, since none of them owns state.

#### Scenario: Island budget

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly one `<astro-island>` element
- **AND** that island SHALL be the Navbar with `client="load"`

### Requirement: Static verification strategy

`.astro` page/component files SHALL NOT be excluded from verification:
they are outside the coverage tool's reach (the provider cannot
instrument them), so they SHALL be verified by (a) `npx astro check`
clean and (b) the build-output test asserting the exported `dist/`
HTML contains the required sections, headings, card titles, tokens and
the Component Dock footer link.

#### Scenario: Build-output assertions

- **GIVEN** `npm run build` has produced `apps/showkit/dist/`
- **WHEN** `apps/showkit/src/build-output.test.ts` runs
- **THEN** it SHALL assert the title, landmarks, hero copy and buttons,
  both demo headings and all six card titles, the seeded image URLs,
  the footer copyright and Component Dock credit, the pink/grape/ink/
  caption tokens in the built stylesheet, and exactly one
  `client="load"` island

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/showkit/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/showkit/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes
- [x] Gates: `npx astro check` clean · `npx eslint .` 0 errors · `npx vitest run` all pass with 100% coverage · `npm run build` emits `dist/`
- [x] Lockfile registers `@free-astro-templates/showkit` (`grep -c "free-astro-templates/showkit" package-lock.json` >= 1)
- [x] Commit message records: recreation of ColorLib SuSan (https://colorlib.com/wp/template/susan/), preview URL, tokens
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Showkit"
- [x] Hero section — it SHALL contain a level-1 heading "Showkit"
- [x] Home onepage demos section — it SHALL show a heading "Home onepage Demos"
- [x] Blog page demos section — it SHALL show a heading "Showkit Blog Page Demos"
- [x] Footer — it SHALL show a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- [x] Single React island — exactly one `<astro-island>` (Navbar, client:load) in the built HTML
- [x] Static verification strategy — build-output test asserts sections, tokens and the Component Dock footer link in `dist/`
