# Template: WordpressApp (App Themes Collection)

## Purpose

WordpressApp is a single-page app landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Wordpress App Themes" entry in TEMPLATES.md (App Landing Page category),
built under a DIFFERENT name ("WordpressApp") with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript, with two React
islands for behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Wordpress App Themes" — an app WordPress theme
  from the free catalog (source:
  https://colorlib.com/wp/template/wordpress-app-themes/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/wordpressapp` (sections ported
  copy-for-copy). The live ColorLib preview for this slug returns HTTP
  404 (no free demo published), so the TEMPLATES.md screenshot
  (`app-wordpress-themes.jpg`) is the secondary visual reference.
- **Section order (1:1, from the React port):**
  1. Navbar: site name "WordpressApp." + Home / Features / About /
     Contact links (hidden below `sm`, `aria-label="Primary"`) +
     "Dark mode"/"Light mode" toggle button.
  2. Hero (`#home`): "Eye catching design &amp; sleek aesthetics" +
     blurb + "Buy now" → `#features` + "More info" → `#about`, over a
     `from-brand to-grape` gradient with a radial overlay, a phone
     mockup (Good Morning! avatar, FEBRUARY calendar days 1–14 with 14
     highlighted in the punch accent, three event rows) and a white
     wave transition into the content area.
  3. Features (`#features`): "The Features" + 6 tiles — Powerful Apps /
     Strategic Partners / Business in Mind / Innovative Technologies /
     Many Features / Easy to use — lucide geometry in `bg-brand/10`
     discs.
  4. App split (`#about`): `bg-paper` band — the seeded
     `wordpressapp-split/1200/900` showcase image (rendered twice, in
     the reference's grid: image | text, then image), "Built for every
     device" heading + blurb + "Get started" → `#contact`.
  5. Footer (`#contact`): About Us blurb / Quick Links ×5 (Terms,
     Policy, About Us, Services, Contact Us) / Follow Us (GitHub, X,
     LinkedIn) / Subscribe Newsletter (form island) +
     `© <year> WordpressApp. All rights reserved.` + Component Dock
     credit.
- **Design tokens (carried over from the React port's `index.css`):**
  - Brand **purple `#6a1b9a`**, hot-pink accent **punch `#ec2d8e`**
    (primary CTA + calendar highlight), gradient end **grape
    `#4a148c`**, light section background **paper `#f8f9fa`**, borders
    **line `#dee2e6`**, headings **ink `#212529`**, secondary text
    **mist `#6c757d`**.
  - Font: **"Open Sans"** (weights 300–700) via Google Fonts `<link>`.
  - Class-based dark mode (`@custom-variant dark`), flipped by the
    navbar island.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/wordpressapp-<n>/<w>/<h>`); icons → lucide
  geometry inlined as SVG; brand icons → inline SVG; no assets copied.
  The React `document.title` effect becomes the static `<title>` in
  `index.astro`.
- **Astro port:** the React pipeline's `apps/wordpressapp` is the
  primary reference. Exactly **two** React islands ship — `Navbar`
  (dark-mode flip owns state; the toggle is the shared `Button`
  ghost/sm like the reference) and `NewsletterForm` (submit prevented +
  form reset) — behaviour static markup cannot provide. Every other
  band is static `.astro` markup rendered with zero client JS; the hero
  phone mockup, feature tiles, split band and footer columns stay
  static around their island.

WordpressApp lives in `apps/wordpressapp` and imports shared design
tokens from `packages/ui` (`tokens.css`); the app redeclares its own
tokens in an `@theme static` block, so later `@theme` declarations win
over the shared defaults.

## Design tokens

<!-- design-tokens-backfill:2026-12-14 -->

No machine-readable reference: the demo path
`https://preview.colorlib.com/theme/wordpress-app-themes/` returns HTTP
404 (this ColorLib entry publishes no free demo under that slug). Per
`docs/replication.md` the published screenshot is the sole visual
reference for the original, so the values below were first sampled from
the screenshot (quantised median cut) and then pinned to the React
port's declared `@theme` values, which the recreation copies exactly.

![reference screenshot](https://colorlib.com/wp/wp-content/uploads/sites/2/app-wordpress-themes.jpg)

| Token                       | Value       | Evidence in the reference                                                                                       |
| --------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#6a1b9a`   | React port `index.css` `--color-brand` — the hero's deep purple→violet gradient start, sampled `#8839d4`-family |
| Punch (CTA accent)          | `#ec2d8e`   | React port `index.css` `--color-punch` — hot-pink "BUY NOW" button and the highlighted calendar day             |
| Gradient end (grape)        | `#4a148c`   | React port `index.css` `--color-grape` — hero gradient end stop                                                 |
| Surface (paper)             | `#f8f9fa`   | React port `index.css` `--color-paper` — light section background (bootstrap `#f8f9fa`)                         |
| Borders (line)              | `#dee2e6`   | React port `index.css` `--color-line` — navbar/footer borders (bootstrap `#dee2e6`)                             |
| Ink                         | `#212529`   | React port `index.css` `--color-ink` — near-black headings                                                      |
| Mist                        | `#6c757d`   | React port `index.css` `--color-mist` — secondary body text                                                     |
| Typeface                    | `Open Sans` | React port `index.css` `--font-sans` (weights 300–700 via Google Fonts)                                         |

Recorded so the palette is machine-readable: the prep already states
these colours in its design notes, and these rows carry the same values
with the reference stylesheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"WordpressApp" (the dot in the brand colour), anchor links to the
page's sections, and a dark-mode toggle button labelled "Dark
mode"/"Light mode". The navbar SHALL be a React island (it owns
state).

#### Scenario: Navbar content

- **GIVEN** the WordpressApp page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name linking to `#home` and links to Home, Features, About, and Contact
- **AND** the section links SHALL sit in a navigation landmark labelled "Primary"
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" ↔ "Light mode")

### Requirement: Hero section

The system SHALL render a hero with a level-1 headline, a blurb, two
call-to-action links ("Buy now" → `#features`, "More info" →
`#about`), a phone mockup showing a calendar app, and a wave
transition into the next section.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the level-1 heading "Eye catching design &amp; sleek aesthetics"
- **AND** it SHALL show the supporting blurb and both call-to-action links

#### Scenario: Phone mockup

- **GIVEN** the hero is displayed
- **WHEN** the phone mockup is inspected
- **THEN** it SHALL show "Good Morning!", the "FEBRUARY" month label, a calendar day grid ending at day 14, and three event rows
- **AND** day 14 SHALL be highlighted in the punch accent

### Requirement: Features section

The system SHALL render six feature tiles: "Powerful Apps",
"Strategic Partners", "Business in Mind", "Innovative Technologies",
"Many Features", and "Easy to use", each with an icon disc and a
blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain the heading "The Features"
- **AND** it SHALL show all six tile titles with blurbs

### Requirement: App split section

The system SHALL render an app showcase split section (`#about`) on
the paper background with the seeded showcase image, the heading
"Built for every device", a blurb, and a "Get started" link pointing
at `#contact`.

#### Scenario: App split content

- **GIVEN** the page is rendered
- **WHEN** the app split section is displayed
- **THEN** it SHALL contain the heading "Built for every device" and the blurb
- **AND** it SHALL show the "Get started" link pointing at `#contact`
- **AND** it SHALL show the seeded `wordpressapp-split` showcase image

### Requirement: Footer

The system SHALL render a footer (`#contact`) with an About Us blurb,
a Quick Links column (Terms, Policy, About Us, Services, Contact Us),
social links (GitHub, X, LinkedIn), a Subscribe Newsletter form, a
copyright line with the current year, and the Component Dock credit.
The newsletter form SHALL be a React island (it resets on submit).

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the headings "About Us", "Quick Links", "Follow Us", and "Subscribe Newsletter"
- **AND** it SHALL show the five quick links and three social links with accessible names
- **AND** it SHALL show a copyright line "Copyright © <year> WordpressApp. All rights reserved."

#### Scenario: Newsletter submit

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user submits the form with an email address
- **THEN** the input SHALL be cleared without navigating

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the WordpressApp page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "WordpressApp — App Landing Template"

### Requirement: Two React islands

The page SHALL ship exactly two React islands — the Navbar
(`client:load`, dark-mode flip) and the NewsletterForm
(`client:load`, submit prevented + reset). All other bands SHALL be
static `.astro` markup with no client-side hydration, since none of
them owns state.

#### Scenario: Island budget

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly two `<astro-island>` elements
- **AND** both islands SHALL carry `client="load"`

### Requirement: Static verification strategy

`.astro` page/component files SHALL NOT be excluded from verification:
they are outside the coverage tool's reach (the provider cannot
instrument them), so they SHALL be verified by (a) `npx astro check`
clean and (b) the build-output test asserting the exported `dist/`
HTML contains the required sections, headings, copy, tokens and the
Component Dock footer link.

#### Scenario: Build-output assertions

- **GIVEN** `npm run build` has produced `apps/wordpressapp/dist/`
- **WHEN** `apps/wordpressapp/src/build-output.test.ts` runs
- **THEN** it SHALL assert the title, landmarks, hero copy and phone mockup, all section headings, the six feature tiles, the split band, the footer columns, socials, copyright and Component Dock credit, the brand/punch/grape/paper/line/ink/mist tokens and Open Sans in the built stylesheet, and exactly two `client="load"` islands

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
under `apps/wordpressapp/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/wordpressapp/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes
- [x] Gates: `npx astro check` clean · `npx eslint .` 0 errors · `npx vitest run` all pass with 100% coverage · `npm run build` emits `dist/`
- [x] Lockfile registers `@free-astro-templates/wordpressapp` (`grep -c "free-astro-templates/wordpressapp" package-lock.json` >= 1)
- [x] Commit message records: recreation of ColorLib Wordpress App Themes (https://colorlib.com/wp/template/wordpress-app-themes/), preview URL, tokens
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name linking to `#home` and links to Home, Features, About, and Contact
- [x] Hero section — it SHALL contain the level-1 heading "Eye catching design &amp; sleek aesthetics" and both call-to-action links
- [x] Features section — it SHALL show all six tile titles with blurbs
- [x] App split section — it SHALL contain the heading "Built for every device" and the seeded showcase image
- [x] Footer — it SHALL show link columns, socials, newsletter island and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
