# Template: Chroma (Creative Studio Landing Page)

## Purpose

Chroma is a single-page creative-studio landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Transcend" website template design (see TEMPLATES.md), built under a
DIFFERENT name ("Chroma") with the monorepo stack: Astro (static output) +
Tailwind CSS 4 + TypeScript, with exactly one React island for behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Transcend" — creative studio / digital experiences
  landing page (source: https://colorlib.com/wp/template/transcend/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/chroma` (sections ported copy-for-copy). The
  live preview `https://preview.colorlib.com/theme/transcend/` and the
  TEMPLATES.md screenshot (`transcend-free-template-1.jpg`) are the
  secondary visual references.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky): site name "Chroma Studio" + Home / About / Services /
     Works / Contact links + dark-mode toggle.
  2. Hero (`#home`): "Hello folks, we are Chroma Studio." (the studio name
     in the magenta accent) + blurb + quick links (About / Services /
     Contact) + social row + "Scroll Down" with the lucide ChevronDown.
  3. Who We Are (`#about`): heading + blurb + 4 process steps — Define,
     Design, Build, Launch (numbered 01–04 cards).
  4. What We Do (`#services`): heading + blurb + 6 service cards — Brand
     Identity, Illustration, Web Design, Product Strategy, UI/UX Design,
     Mobile Development (magenta icon discs).
  5. Works (`#works`): "Featured Works" + 3 project cards (Lamp / Web
     Design, Salad / Illustration, Orbit / Product Strategy) with seeded
     `chroma-work-<n>/600/400` photos and a round "Project Link" action
     (lucide ArrowUpRight) to `#contact`.
  6. Stats: 4 counters — 129 Awards Received, 1507 Cups of Coffee, 108
     Projects Completed, 103 Happy Clients.
  7. Contact (`#contact`): "Contact Us" + blurb + e-mail / phone / address
     rows (lucide Mail / Phone / MapPin in magenta discs) + "Follow Us"
     socials + the seeded `chroma-studio/640/480` studio photo on an ink
     card.
  8. Footer: brand + stack mention + socials + copyright + Component Dock
     credit.
- **Design tokens (carried over from the React port's `index.css`):**
  - Primary **magenta `#cc147f`** (ramp 50–600), teal **accent `#26bfb5`**
    (300/400), muted copy **smoke `#626262`**, near-black **ink `#0a0a0a`**.
  - Fonts: **"Domine"** (serif display) + **"Poppins"** (sans body) via
    Google Fonts `<link>` (the reference pairing Domine + Metropolis).
  - Class-based dark mode (`@custom-variant dark`), flipped by the navbar
    island.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/chroma-<n>/<w>/<h>`); icons → lucide geometry
  inlined as SVG; no assets copied; the footer's stack mention is
  paraphrased to "crafted with Astro and Tailwind CSS" (the copy names the
  stack it is actually built with).
- **Astro port:** the React pipeline's `apps/chroma` is the primary
  reference. Exactly **one** React island ships — `Navbar` (the dark-mode
  flip owns state; it is genuine behaviour static markup cannot provide).
  Every other band is static `.astro` markup, rendered with zero client
  JS. The React `App`'s `document.title` effect is replaced by the static
  `<title>` in `index.astro`.

Chroma lives in `apps/chroma` and imports shared design tokens from
`packages/ui` (`tokens.css`); its Navbar island is the only client
component on the page. The static bands (hero quick links, works action
discs, contact rows) are plain markup — the design has no other behaviour
to hydrate.

## Design tokens

<!-- brand-claim:2026-12-14 -->

| Token                       | Value     | Evidence in the reference                                                                                                    |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#cc147f` | React port `index.css` `@theme` (`--color-primary-400`), measured from the reference stylesheet's magenta accent (`#cc147f`) |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
reference stylesheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Chroma
Studio", anchor links to the page's sections, and a dark-mode toggle
button. The navbar SHALL be a React island (it owns state).

#### Scenario: Navbar content

- **GIVEN** the Chroma page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Chroma Studio" and links to Home, About, Services, Works, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, quick
links to About / Services / Contact, a social row, and a Scroll Down link.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Hello folks, we are Chroma Studio."
- **AND** it SHALL show quick links for About, Services, and Contact
- **AND** it SHALL show a "Scroll Down" link to `#about`

### Requirement: Who We Are section

The system SHALL render a "Who We Are" section with a heading, a blurb, and
four process steps: "Define", "Design", "Build", and "Launch".

#### Scenario: Who We Are content

- **GIVEN** the page is rendered
- **WHEN** the Who We Are section is displayed
- **THEN** it SHALL contain a heading "Who We Are"
- **AND** it SHALL show steps titled "Define", "Design", "Build", and "Launch" each with a blurb

### Requirement: What We Do section

The system SHALL render a "What We Do" section with a heading and six
service cards with titles and blurbs.

#### Scenario: What We Do content

- **GIVEN** the page is rendered
- **WHEN** the What We Do section is displayed
- **THEN** it SHALL contain a heading "What We Do"
- **AND** it SHALL show cards titled "Brand Identity", "Illustration", "Web Design", "Product Strategy", "UI/UX Design", and "Mobile Development"

### Requirement: Works section

The system SHALL render a works section with a heading and three project
cards, each with a title, a category, a seeded photo, and a "Project
Link" action to the contact section.

#### Scenario: Works content

- **GIVEN** the page is rendered
- **WHEN** the works section is displayed
- **THEN** it SHALL contain a heading "Featured Works"
- **AND** it SHALL show project cards titled "Lamp", "Salad", and "Orbit" with their categories

### Requirement: Stats section

The system SHALL render a stats section with four metrics.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats section is displayed
- **THEN** it SHALL show "129 Awards Received", "1507 Cups of Coffee", "108 Projects Completed", and "103 Happy Clients"

### Requirement: Contact section

The system SHALL render a contact section with a heading, contact details,
and social links.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Contact Us"
- **AND** it SHALL show an e-mail address and a phone number

### Requirement: Footer

The system SHALL render a footer with a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a copyright line with the current year
- **AND** the footer copy SHALL name Astro as the stack it is built with (paraphrase of the React reference's stack mention — documented in this spec)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Chroma page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Chroma — Studio Landing Template"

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

- **GIVEN** `npm run build` has produced `apps/chroma/dist/`
- **WHEN** `apps/chroma/src/build-output.test.ts` runs
- **THEN** it SHALL assert the title, landmarks, hero copy and quick links, all section headings, the six service cards, the three project cards, the four stats, the contact rows, the footer copyright and Component Dock credit, the magenta/teal/smoke/ink tokens in the built stylesheet, and exactly one `client="load"` island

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
under `apps/chroma/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/chroma/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes
- [x] Gates: `npx astro check` clean · `npx eslint .` 0 errors · `npx vitest run` all pass with 100% coverage · `npm run build` emits `dist/`
- [x] Lockfile registers `@free-astro-templates/chroma` (`grep -c "free-astro-templates/chroma" package-lock.json` >= 1)
- [x] Commit message records: recreation of ColorLib Transcend (https://colorlib.com/wp/template/transcend/), preview URL, tokens
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Chroma Studio" and links to Home, About, Services, Works, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Hello folks, we are Chroma Studio."
- [x] Who We Are section — it SHALL contain a heading "Who We Are"
- [x] What We Do section — it SHALL contain a heading "What We Do"
- [x] Works section — it SHALL contain a heading "Featured Works"
- [x] Stats section — it SHALL show "129 Awards Received", "1507 Cups of Coffee", "108 Projects Completed", and "103 Happy Clients"
- [x] Contact section — it SHALL contain a heading "Contact Us"
- [x] Footer — it SHALL show a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- [x] Single React island — exactly one `<astro-island>` (Navbar, client:load) in the built HTML
- [x] Static verification strategy — build-output test asserts sections, tokens and the Component Dock footer link in `dist/`
