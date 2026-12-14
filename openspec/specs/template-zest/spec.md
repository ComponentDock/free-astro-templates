# Template: Zest (App Landing Showcase)

## Purpose

Zest is a single-page app-landing showcase template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Zeedapp" website template design (see TEMPLATES.md), built under the
new name **Zest** with the monorepo stack: Astro (static output) +
Tailwind CSS 4 + TypeScript, with a single React island for behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Zeedapp" — SaaS & app landing startups
  template (source: https://colorlib.com/wp/template/zeedapp/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/zest` (sections ported copy-for-copy —
  Navbar / Hero / Demos / Cta / Footer).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/zeedapp/ (HTTP 200 — a compact
  demo-showcase page) and the TEMPLATES.md screenshot
  (`zeedapp-free-template.jpg`).
- **Section order (1:1, from the React port):**
  1. Navbar: site name "Zest." (the dot in the brand colour) + the
     "Dark mode"/"Light mode" toggle button. The reference navbar has
     **no section links** — brand + toggle only.
  2. Hero (`#home`, `bg-ink`, radial pink/violet overlay): eyebrow
     "SaaS &amp; App Landing Template" → h1 "Zest is a SaaS &amp; App
     Landing Startups Template" → blurb → white "Purchase Now" button
     → `#demos` → the `dl` counter row: 10 total pages / 6 home pages /
     4 blog pages in white `rounded-[3px]` shadow cards.
  3. Demos (`#demos`, `bg-paper`): eyebrow "Demo Showcase" → "Choose
     your favorite demo" → blurb → 6 home variant cards (Home One /
     background Slider … Home Six / background video) in a
     `sm:grid-cols-2 lg:grid-cols-3` grid, then 4 blog cards (blog
     standard, blog with sidebar, blog left sidebar, blog details) in a
     `lg:grid-cols-4` grid. Every card: a gradient tile
     (`bg-gradient-to-br …` — the original's thumbnail placeholders)
     with a round ArrowUpRight disc, over a `bg-fog` title bar with the
     uppercase monospace punch-coloured title; the tile links to
     `#home` with `aria-label="View demo: <title>"`.
  4. CTA (`aria-label="Call to action"`, `bg-paper`): "CREATE YOUR
     OWN WEBSITE TODAY !" + blurb + white "Purchase Now" button →
     `#home`.
  5. Footer (`border-t border-line`): `Copyright © <year> Zest. All
rights reserved.` + "More templates at" Component Dock credit,
     laid out as a centered/space-between row.
- **Design tokens (carried over from the React port's `index.css`):**
  - Brand **pink/red `#f26367`** (copy-right colour of the original)
    and **punch `#f16266`** (demo-title colour).
  - Hero/overlay **ink `#372940`**, counter numbers **ink-strong
    `#444`**, counter labels / secondary text **mist `#555`**,
    section surface **paper `#f9f9f9`**, demo-title bar **fog
    `#f3f3f3`**.
  - Font: the **system sans stack** (monospace reserved for demo
    titles) — no Google Fonts `<link>` ships, exactly like the
    reference.
  - Class-based dark mode (`@custom-variant dark`), flipped by the
    navbar island.
- **Inert `border-line` (documented, not "fixed"):** the React port
  declares no `--color-line` token, so `border-line` in the navbar and
  footer generates no rule there and the border falls back to
  `currentColor`. The Astro port ships the same class with no token
  (asserted absent from the built stylesheet) so the rendering matches
  the reference 1:1.
- **Recreation decisions:** the original's thumbnail images are
  rendered as gradient swatch cards (placeholders, no assets copied);
  icons → lucide geometry inlined as SVG; the React `document.title`
  effect becomes the static `<title>` in `index.astro`. One documented
  copy paraphrase: the hero blurb says "a ready-to-use **Astro** app
  landing template … each rebuilt with **Astro**, Tailwind CSS, and
  TypeScript" (the React reference names its own stack).
- **Astro port:** the React pipeline's `apps/zest` is the primary
  reference. Exactly **one** React island ships — `Navbar` (the
  dark-mode flip owns state; the toggle is the shared `Button`
  ghost/sm like the reference). Every other band is static `.astro`
  markup rendered with zero client JS.

Zest lives in `apps/zest` and imports shared design tokens from
`packages/ui` (`tokens.css`); the app redeclares its own tokens in an
`@theme static` block, so later `@theme` declarations win over the
shared defaults.

## Design tokens

<!-- design-tokens-backfill:2026-12-14 -->

| Token                         | Value             | Evidence in the reference                                                                            |
| ----------------------------- | ----------------- | ---------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep)   | `#f26367`         | React port `index.css` `--color-brand` — eyebrow text, gradient stops (original `copy-right` colour) |
| Punch (demo titles / accent)  | `#f16266`         | React port `index.css` `--color-punch` — demo title bar text (original `demo-title` colour)          |
| Ink (hero background/overlay) | `#372940`         | React port `index.css` `--color-ink` — hero `bg-ink` band                                            |
| Ink strong (counter numbers)  | `#444`            | React port `index.css` `--color-ink-strong` — the 10 / 6 / 4 numerals                                |
| Mist (secondary text)         | `#555`            | React port `index.css` `--color-mist` — counter labels, blurbs                                       |
| Surface (paper)               | `#f9f9f9`         | React port `index.css` `--color-paper` — demos/CTA section background                                |
| Fog (demo title bar)          | `#f3f3f3`         | React port `index.css` `--color-fog` — the card title bar                                            |
| Typeface                      | system sans stack | React port `index.css` `--font-sans` + `--font-mono` (no webfont loaded)                             |

Recorded so the palette is machine-readable: the prep already states
these colours in its design notes, and these rows carry the same values
with the React port's stylesheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Zest"
(the dot in the brand colour) linking to `#home` and a dark-mode toggle
button labelled "Dark mode"/"Light mode". The navbar SHALL be a React
island (it owns state).

#### Scenario: Navbar content

- **GIVEN** the Zest page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name linking to `#home`
- **AND** the navbar SHALL show a dark-mode toggle button
- **AND** the navbar SHALL carry no section links (brand + toggle only, like the reference)

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" ↔ "Light mode")

### Requirement: Hero section

The system SHALL render a hero on the ink background with a radial
pink/violet overlay, an eyebrow line, a level-1 headline, a blurb, a
white "Purchase Now" button pointing at `#demos`, and a counter row of
three cards: 10 total pages, 6 home pages, 4 blog pages.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the eyebrow "SaaS &amp; App Landing Template"
- **AND** it SHALL contain the level-1 heading "Zest is a SaaS &amp; App Landing Startups Template"
- **AND** it SHALL show the blurb and the "Purchase Now" link pointing at `#demos`

#### Scenario: Demo counters

- **GIVEN** the hero is displayed
- **WHEN** the counter row is inspected
- **THEN** it SHALL show the values 10, 6 and 4
- **AND** the values SHALL be labelled "total pages", "home pages" and "blog pages"

### Requirement: Demo showcase section

The system SHALL render a demo showcase section (`#demos`) listing
six home-page variants and four blog layouts as gradient-swatch cards,
each card linking to `#home` with an accessible "View demo: <title>"
name and an uppercase monospace punch-coloured title bar.

#### Scenario: Demo variants

- **GIVEN** the page is rendered
- **WHEN** the demo showcase section is displayed
- **THEN** it SHALL contain the heading "Choose your favorite demo"
- **AND** it SHALL list the six home variants (Home One / background Slider through Home Six / background video)
- **AND** it SHALL list "blog standard", "blog with sidebar", "blog left sidebar" and "blog details"

#### Scenario: Demo card links

- **GIVEN** the demo showcase section is displayed
- **WHEN** the cards are inspected
- **THEN** there SHALL be exactly ten links named "View demo: …", each pointing at `#home`
- **AND** each card SHALL render its ArrowUpRight disc over a gradient tile

### Requirement: CTA section

The system SHALL render a CTA section on the paper background with the
heading "CREATE YOUR OWN WEBSITE TODAY !", a blurb, and a white
"Purchase Now" button pointing at `#home`.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain the heading "CREATE YOUR OWN WEBSITE TODAY !"
- **AND** it SHALL show the "Purchase Now" link pointing at `#home`

### Requirement: Footer

The system SHALL render a footer with a copyright line
"Copyright © <year> Zest. All rights reserved." and the Component Dock
credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the copyright line with the current year
- **AND** it SHALL show the "More templates at Component Dock" credit

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
banner, main and contentinfo landmark and the document title
"Zest — App Landing Template".

#### Scenario: Full page render

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL sit in the banner landmark, all sections in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Zest — App Landing Template"
- **AND** the page SHALL ship no webfont `<link>` (the reference uses the system font stack)

### Requirement: Island budget

The page SHALL ship exactly one React island — the `Navbar` (dark-mode
flip). Every other band (hero, demo showcase, CTA, footer) SHALL be
static `.astro` markup rendered with zero client JavaScript.

#### Scenario: Single island

- **GIVEN** the built page is inspected
- **WHEN** the exported HTML is counted
- **THEN** it SHALL contain exactly one `astro-island` with `client="load"`
- **AND** it SHALL be the Navbar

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
under `apps/zest/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/zest/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — the navbar SHALL show the site name "Zest" and the dark-mode toggle (React island)
- [x] Hero section — level-1 heading "Zest is a SaaS &amp; App Landing Startups Template" + Purchase Now → `#demos` + counters 10/6/4
- [x] Demo showcase section — six home variants + four blog layouts, ten "View demo: …" links
- [x] CTA section — heading "CREATE YOUR OWN WEBSITE TODAY !" + Purchase Now → `#home`
- [x] Footer — copyright line "Copyright © <year> Zest. All rights reserved."
- [x] Page composition — banner/main/contentinfo landmarks, title "Zest — App Landing Template", no webfont link
- [x] Island budget — exactly one `astro-island` (`client="load"`): the Navbar
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Static verification — `npx astro check` clean, `npx eslint .` 0 errors, `npx vitest run` green at 100% coverage on the island code, `npm run build` emits `dist/`
