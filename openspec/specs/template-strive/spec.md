# Template: Strive (App Landing Page)

## Purpose

Strive is a single-page startup/marketing landing template in the
**free-astro-templates** monorepo. It is the Astro recreation of the same
design the React pipeline already shipped (`free-react-templates/apps/strive`),
under the same assigned name `apps/strive` so all three repos map to one
template. The React app is the primary reference: it is ported
section-for-section into static `.astro` components plus React islands only
where the design genuinely has behaviour.

The page argues one thing about a startup landing page — launch fast with a
coral hero, prove traction with three metrics, show three trust columns,
explain the product in three alternating feature rows, let one customer
praise it, take the visitor's details in a form, and close with a five-column
footer.

- **Source slug:** `bold` — provenance lives only in this spec,
  `TEMPLATES.md` and the commit text (binding rule: no source-site string
  anywhere under `apps/strive/`).
- **New name:** `strive` (apps/strive, `@free-astro-templates/strive`) —
  one lowercase word; never the source name.
- **Category:** App Landing Page — the TEMPLATES.md row is `[~]`/`[x]`
  under the same entry the React repo uses.
- **Stack:** Astro (current major, `output: 'static'`, no server adapter) +
  Tailwind CSS 4 via `@tailwindcss/vite` + TypeScript strict + React islands
  (`@astrojs/react`, all `client:load`).

## Design reference (replication findings)

- **Primary reference:** `/root/free-react-templates/apps/strive` — source
  and tests, ported component-for-component.
- **Secondary reference:** the live preview linked from TEMPLATES.md and
  the preview screenshot in TEMPLATES.md.
- **Structure (1:1, reference order):**
  1. Header — absolutely positioned over the hero gradient
     (`absolute inset-x-0 top-0 z-50`): brand "Strive" (white,
     `border-l-4 border-primary-500 pl-3`), three anchors (`Home` `#home`,
     `About` `#about`, `Contact` `#contact`) hidden below `lg`, dark-mode
     toggle disc.
  2. Hero (`#home`) — `from-primary-500 to-primary-400` diagonal gradient,
     one `h1` "Another cool free template from Component Dock", the blurb,
     a dark pill `Try it Free` (`#contact`, `bg-night hover:bg-ink`), hero
     illustration (seeded picsum, `rounded-2xl border-4 border-white/20`).
  3. Achievements (white) — h2 "Our Achievements", three metrics
     (`0 M+ Members`, `0 K+ Likes`, `0 K+ Share`) in `primary-500`.
  4. Brand trust (`#about`, `bg-paper`) — h2 "Leading brands trust Strive
     for good", lede, three cards (Rocket `Fast setup`, Palette `Modern
design`, HeartHandshake `Reliable support`) with lucide icons.
  5. Feature rows (white) — three identical rows ("Far far away Behind the
     Word Mountains" + blurb + `Learn more` CTA + seeded illustration),
     alternating image side (`lg:[&>*:first-child]:order-2` on the middle
     row).
  6. Testimonial (`bg-mist`) — lucide Quote glyph, h2 "Join over 1M+ people
     who enjoy using our app", blockquote, seeded avatar, `Kayla Bryant` /
     `Social Media Manager`.
  7. Contact (`#contact`, `bg-paper`) — h2 "Fill out the form", then the
     form island: Name, Email, Company size (select 1 / 2 / 3+), Message,
     `Send message`; submit prevents default, swaps in a `role="status"`
     thank-you naming the submitted first name and resets the fields.
  8. Footer (`bg-night`) — five link columns (`About` with blurb, `Solutions`,
     `Why Strive`, `Resources`, `Company`), social tiles (GitHub, X,
     LinkedIn), copyright line with the current year, `Terms & Conditions` /
     `Privacy Policy` links, and the marketplace credit linking
     `https://www.componentdock.com/` labelled `Component Dock`.
- **Design tokens (from the React port's reference stylesheet):**
  - Brand `primary` = coral ramp, **`500 #ff926b`** (buttons, metrics,
    accents) — `50 #fff5f0` … `400 #ffa585` (lighter), `600 #f57a4d`
    (hover). Redeclared in the app's `@theme` **after** the shared
    `tokens.css` import (later `@theme` wins) — the build test asserts the
    shared indigo `#4f46e5` is absent.
  - `ink #000000` (headings), `night #262626` (footer, hero CTA),
    `paper #f8f9fa`, `mist #f9f9f9`, `muted #7b7b7b`.
  - Class-based dark mode (`@custom-variant dark`) — the toggle island
    owns the `.dark` flip; bands carry `dark:` variants exactly as the
    React reference does.
  - Font: **Raleway** (Google Fonts `<link>`, display + body).
- **Imagery:** seeded placeholders only —
  `https://picsum.photos/seed/strive-<slot>/<w>/<h>` (hero, three feature
  rows, customer avatar). Icons are lucide geometries (extracted from the
  reference repo's `lucide-react`) rendered inline through `Icon.astro`;
  no asset is copied.

## React islands budget (the interactivity policy)

The page SHALL ship static `.astro` markup for every band that is pure
content, and **exactly two React islands**, both hydrated with
`client="load"`:

| #   | island        | why behaviour is required                                         |
| --- | ------------- | ----------------------------------------------------------------- |
| 1   | `ThemeToggle` | flips the `.dark` class on `<html>` and swaps Moon/Sun            |
| 2   | `ContactForm` | controlled fields + thank-you status on submit without navigating |

Static-only (zero JS): header shell, hero, achievements, brand-trust cards,
three feature rows, testimonial, footer shell + social tiles.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Strive",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Strive" and links to Home, About, and Contact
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
- **THEN** it SHALL contain a level-1 heading "Another cool free template from Component Dock"
- **AND** it SHALL show a supporting blurb and a call-to-action button

### Requirement: Achievements section

The system SHALL render an achievements section with three metrics.

#### Scenario: Achievements content

- **GIVEN** the page is rendered
- **WHEN** the achievements section is displayed
- **THEN** it SHALL show metrics for Members, Likes, and Share

### Requirement: Brand trust section

The system SHALL render a brand trust section with a heading and three
columns.

#### Scenario: Brand trust content

- **GIVEN** the page is rendered
- **WHEN** the brand trust section is displayed
- **THEN** it SHALL contain a heading "Leading brands trust Strive for good"
- **AND** it SHALL show three columns each with a heading and a blurb

### Requirement: Feature rows

The system SHALL render three alternating feature rows, each with a heading,
a blurb, and a "Learn more" button.

#### Scenario: Feature row content

- **GIVEN** the page is rendered
- **WHEN** a feature row is displayed
- **THEN** it SHALL show a heading, a blurb, and a "Learn more" button

### Requirement: Testimonial section

The system SHALL render a testimonial section with a heading, a quote, and
a reviewer.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonial section is displayed
- **THEN** it SHALL contain a heading "Join over 1M+ people who enjoy using our app"
- **AND** it SHALL show a quote from "Kayla Bryant", Social Media Manager

### Requirement: Contact form

The system SHALL render a contact form with a heading, a company-size
selector, and a submit button.

#### Scenario: Form content

- **GIVEN** the page is rendered
- **WHEN** the contact form is displayed
- **THEN** it SHALL contain a heading "Fill out the form" and a company-size selector
- **AND** it SHALL show a submit button that does not navigate on submit

#### Scenario: Form submission

- **GIVEN** the contact form is displayed
- **WHEN** the user fills the name field and submits the form
- **THEN** a `role="status"` message SHALL thank the user by name
- **AND** all form fields SHALL reset to their initial values without navigating away

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns for about, solutions, and company
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Strive app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Strive — App Landing Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (binding rule, README). The credit is chrome, not source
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
under `apps/strive/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/strive/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: React islands budget

The built page SHALL contain exactly two `<astro-island>` elements, all
with `client="load"` — `ThemeToggle` and `ContactForm`. Every other
section SHALL be static `.astro` markup emitting no client JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** `<astro-island>` elements are counted
- **THEN** there are exactly two and each carries `client="load"`

### Requirement: Verification strategy

`.astro` files cannot be instrumented by the coverage provider, so the
static page SHALL be verified by `npx astro check` clean plus a
build-output test asserting the exported `dist/index.html` contains the
required sections and the Component Dock footer link. The React islands
and shared TypeScript SHALL hold 100 % lines/functions/branches/statements
coverage.

#### Scenario: Gates

- **GIVEN** the gates run
- **WHEN** `npm run check`, `npx eslint .`, `npx vitest run`, `npm run build`
  complete
- **THEN** all four pass with 100 % coverage thresholds met

## Verification checklist

- [x] Spec validates: `npx openspec validate --specs` passes
- [x] Tokens: coral `primary` redeclared after shared `tokens.css` (brand
      `#ff926b`), ink `#000000`, night `#262626`, paper `#f8f9fa`,
      mist `#f9f9f9`, muted `#7b7b7b`, Raleway, class-based dark variant
- [x] Header: absolute banner, brand + three anchors + toggle island; dark
      mode flips `.dark` on `<html>`
- [x] Hero: one `h1` "Another cool free template from Component Dock",
      blurb, `Try it Free` pill → `#contact`, seeded hero image
- [x] Achievements: "Our Achievements" + Members / Likes / Share metrics
- [x] Brand trust (`#about`): "Leading brands trust Strive for good" +
      three icon cards (Fast setup, Modern design, Reliable support)
- [x] Feature rows: three rows with heading, blurb, `Learn more` CTA,
      seeded illustration, middle row image on the right at `lg`
- [x] Testimonial: "Join over 1M+ people who enjoy using our app", quote
      glyph, `Kayla Bryant` / `Social Media Manager`, seeded avatar
- [x] Contact (`#contact`): "Fill out the form" + island form with
      Company size select 1 / 2 / 3+, thank-you status, field reset
- [x] Footer: five link columns (About blurb, Solutions, Why Strive,
      Resources, Company), social tiles, copyright, Terms/Privacy links,
      Component Dock credit linking `https://www.componentdock.com/`
- [x] Title "Strive — App Landing Template"; banner/main/contentinfo
      landmarks; one `h1`
- [x] Exactly two `<astro-island>` elements, all `client="load"`
- [x] No source-site string in any file under `apps/strive/`; no copied
      SVG/font/stylesheet; images from `picsum.photos/seed/strive-…`
- [x] Gates green: `astro check`, `eslint .`, `vitest run` (100 % coverage
      on islands + shared TS), `astro build`
