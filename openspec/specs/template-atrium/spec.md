# Template: Atrium (Architecture Template)

## Purpose

Atrium is a single-page architecture/interior-design landing template in
the free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Ararat" website template design (see TEMPLATES.md), built
under the new name **Atrium** with the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript, with React islands only where
the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Ararat" — free HTML architecture template
  (source: https://colorlib.com/wp/template/ararat/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/atrium` (sections ported copy-for-copy —
  Navbar / Hero / About / Services / Projects / Testimonials /
  Contact / Footer / SocialLinks).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/ararat/ and the TEMPLATES.md
  screenshot (`ararat-free-template.jpg`).
- **Section order (1:1, from the React port):**
  1. Navbar (fixed, `border-b border-ink/10`): two-line wordmark
     "Atrium" (serif) over "Architecture" (10px uppercase tracked)
     linking to `#home`; five section links Home / About / Services /
     Projects / Contact hidden below `lg` (Home carries
     `aria-current="page"` and the brand colour); a bordered "Get in
     touch" pill → `#contact` hidden below `sm`; the "Dark mode" ↔
     "Light mode" toggle; and a hamburger that opens a full-screen
     mobile menu (same links + the pill, links close the menu on
     click).
  2. Hero (`#home`, `min-h-[85vh]`, `bg-ink`): seeded
     `atrium-hero/1600/900` photo under a `bg-black/40` overlay, h1
     "We Design Your Space", serif blurb, outlined "See Our Projects"
     button → `#projects`.
  3. About (`#about`): seeded `atrium-about/800/900` photo with the
     centred white badge (25 / Years of Experience), kicker "About Us",
     h2 "Architectural Plan Design and Build", 90px rule, serif
     blurb, two bullet points with `bg-[#02c856]` dots, outlined
     "About Us" button → `#services`.
  4. Services (`#services`): centred kicker "About Us" → h2 "Make
     Your Dream with Us" + rule, three cards — Interior / Exterior /
     Bridge — each a seeded `atrium-service-<n>/600/400` photo, a
     level-3 title and a blurb.
  5. Projects (`#projects`): kicker "Project view" → h2 "Our Latest
     Projects" + rule, four alternating image/text rows (rows 2 and 4
     flip with `lg:order-2` / `lg:order-1`) — Abahoni Building /
     MR Kholifa Tower / Galoni Plan & Design / Hiclick Mirror Design,
     each with location kicker, blurb and an outlined "View More"
     button → `#contact`.
  6. Testimonials (no id — the reference section has none): seeded
     `atrium-testimonial/1600/700` photo under a `bg-black/70`
     overlay, three `figure` blockquotes with curly-quote marks, each
     with a round `atrium-avatar-<n>/100/100` photo, name and role.
  7. Contact (`#contact`): seeded `atrium-contact/800/700` photo,
     kicker "Contact Us", h2 "Send Your Message", rule, then the form
     island (email / subject / message with sr-only labels, "Send Us"
     submit → `role="status"` confirmation that replaces the form).
  8. Footer (`bg-ink`): CTA row — h2 "Do You Have Any Project or
     Query?" + blurb + outlined "Contact Us" button → `#contact`;
     three-column grid — brand block (two-line wordmark, blurb, four
     social circles) / "Footer navigation" (Home · About · Projects ·
     Services · Contact) / "Footer services" (Interior · Exterior ·
     Bridge, all → `#services`); the `© 2026 Atrium. All rights
reserved | More templates at Component Dock` line.
- **Design tokens (carried over from the React port's `index.css`):**
  - Brand **orange `#ff5e13`** (accents, link hovers, focus) with
    hover `#e04e0a` as `--color-brand-dark`.
  - Full orange `--color-primary-50…900` ramp so shared
    `Button`/`ButtonLink` `primary` variants resolve to the brand
    orange (declared AFTER the shared `tokens.css` import — later
    `@theme` wins, so the shared indigo `#4f46e5`/`#6366f1` pair is
    replaced and must not appear in the built stylesheet).
  - Near-black **ink `#131313`** (headings, borders, button
    outlines), **paper `#f9f9ff`** (sent-message surface), **mist
    `#808080`** (secondary body text), **fog `#9e9e9e`** (declared;
    ships via `@theme static`), **line `#c9c9c9`** (kickers, input
    borders, placeholder colour).
  - Fonts: **Roboto** (`--font-sans`, nav/buttons/body) + **Playfair
    Display** (`--font-serif`, wordmark, serif copy, quotes) via one
    Google Fonts `<link>` in `index.astro`.
  - Class-based dark mode (`@custom-variant dark`), flipped by the
    navbar island.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/atrium-<n>/<w>/<h>`); the Menu/X glyphs are
  inlined SVG paths in the island; the four social brand SVG paths
  (Twitter / Instagram / Facebook / LinkedIn) are copied 1:1 into a
  static `SocialLinks.astro`; the React `document.title` effect
  becomes the static `<title>` in `index.astro`. One documented copy
  paraphrase: the meta description says "built with **Astro**,
  Tailwind CSS, and TypeScript" (the React reference names its own
  stack).
- **Astro port:** the React pipeline's `apps/atrium` is the primary
  reference. Exactly **two** React islands ship — `Navbar` (dark flip
  - mobile menu) and `ContactForm` (sent-state swap). Every other band
    (hero, about, services, projects, testimonials, footer columns) is
    static `.astro` markup rendered with zero client JS; the shared
    `ButtonLink` classes are hand-merged into plain `<a>` markup in the
    static bands (React components are not forced into static pages).

Atrium lives in `apps/atrium` and imports shared design tokens from
`packages/ui` (`tokens.css`); the app redeclares its own tokens in an
`@theme static` block, so later `@theme` declarations win over the
shared defaults and every declared token ships in the built
stylesheet.

## Design tokens

<!-- design-tokens-backfill:2026-12-14 -->

| Token                       | Value                     | Evidence in the reference                                                                  |
| --------------------------- | ------------------------- | ------------------------------------------------------------------------------------------ |
| Brand (stated in this prep) | `#ff5e13`                 | React port `index.css` `--color-brand` — accents, link hovers, focus                       |
| Brand hover                 | `#e04e0a`                 | React port `index.css` `--color-brand-dark`                                                |
| Primary ramp (orange)       | `#fff4ee`…`#933306`       | React port `index.css` `--color-primary-50…900` — shared Button/ButtonLink primary variant |
| Ink (headings/borders)      | `#131313`                 | React port `index.css` `--color-ink` — hero band, footer, button outlines                  |
| Surface (paper)             | `#f9f9ff`                 | React port `index.css` `--color-paper` — sent-message surface                              |
| Mist (secondary text)       | `#808080`                 | React port `index.css` `--color-mist` — blurbs, roles, badge caption                       |
| Fog (muted)                 | `#9e9e9e`                 | React port `index.css` `--color-fog` — declared, ships via `@theme static`                 |
| Line (kickers/borders)      | `#c9c9c9`                 | React port `index.css` `--color-line` — kickers, input borders, placeholder colour         |
| Typefaces                   | Roboto + Playfair Display | React port `index.css` `--font-sans`/`--font-serif` + `index.html` Google Fonts link       |

Recorded so the palette is machine-readable: the prep already states
these colours in its design notes, and these rows carry the same
values with the React port's stylesheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar (a React island —
it owns two pieces of state) with the two-line wordmark, five section
links, a CTA button, a dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Atrium page is rendered
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the wordmark "Atrium" over "Architecture"
  linking to `#home`
- **AND** it SHALL show links for Home, About, Services, Projects and
  Contact, with Home marked `aria-current="page"`
- **AND** it SHALL show a "Get in touch" CTA → `#contact` and a
  dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" ↔
  "Light mode")

#### Scenario: Mobile menu

- **GIVEN** the navbar is displayed
- **WHEN** the user presses the "Open menu" button
- **THEN** a full-screen mobile menu with the same links and the CTA
  SHALL be shown
- **AND** choosing any link, or pressing "Close menu", SHALL hide it

### Requirement: Hero section

The system SHALL render a full-width photo hero with a level-1
headline, a serif blurb and an outlined projects CTA.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero (`#home`) is displayed
- **THEN** it SHALL contain exactly one level-1 heading "We Design
  Your Space"
- **AND** it SHALL show the seeded hero photo under a 40% black
  overlay
- **AND** it SHALL show a "See Our Projects" link → `#projects`

### Requirement: About section

The system SHALL render an about split with an experience badge, a
kicker, a level-2 heading, a rule, a serif blurb, two bullet points
and a services CTA.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section (`#about`) is displayed
- **THEN** it SHALL show the photo with the "25 / Years of Experience"
  badge centred over it
- **AND** it SHALL contain the kicker "About Us" and the heading
  "Architectural Plan Design and Build"
- **AND** it SHALL list the two bullet points with green dots
- **AND** it SHALL show an "About Us" link → `#services`

### Requirement: Services section

The system SHALL render three service cards with photos.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain the heading "Make Your Dream with Us"
- **AND** it SHALL show the three cards Interior, Exterior and Bridge
  each with a seeded photo and a blurb

### Requirement: Projects section

The system SHALL render four alternating project rows with location,
name, blurb and a contact CTA.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section (`#projects`) is displayed
- **THEN** it SHALL contain the heading "Our Latest Projects"
- **AND** it SHALL show the four projects Abahoni Building, MR
  Kholifa Tower, Galoni Plan & Design and Hiclick Mirror Design with
  their location kickers
- **AND** rows two and four SHALL flip image and text with
  `lg:order-2` / `lg:order-1`
- **AND** each row SHALL show a "View More" link → `#contact`

### Requirement: Testimonials section

The system SHALL render all three testimonials as static figures over
a darkened photo (the reference shows them simultaneously — no
carousel).

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain exactly three blockquotes
- **AND** each figure SHALL show a round avatar photo, the name and
  the role (Mithila Rahman, Jonas Keller, Priya Nair)

### Requirement: Contact section

The system SHALL render the contact split with a form island that
swaps to a confirmation message on submit.

#### Scenario: Contact form fields

- **GIVEN** the page is rendered
- **WHEN** the contact section (`#contact`) is displayed
- **THEN** it SHALL contain the heading "Send Your Message"
- **AND** the island SHALL show email, subject and message fields
  with sr-only labels and a "Send Us" submit button

#### Scenario: Confirmation on submit

- **GIVEN** the contact form is filled in and submitted
- **WHEN** the submit completes
- **THEN** the form SHALL be replaced by a `role="status"` message
  confirming the message was sent

### Requirement: Footer

The system SHALL render a dark footer with a CTA row, brand block,
two link columns, social circles and the copyright/credit line.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain the CTA heading "Do You Have Any Project
  or Query?" with a "Contact Us" link → `#contact`
- **AND** it SHALL show the two-line wordmark, the blurb and four
  social circles (Twitter, Instagram, Facebook, LinkedIn)
- **AND** it SHALL show the "Footer navigation" and "Footer services"
  link columns
- **AND** it SHALL show `© 2026 Atrium. All rights reserved | More
templates at` followed by the Component Dock credit

### Requirement: Page composition

The system SHALL export a single static page with the expected
landmarks, title and fonts.

#### Scenario: Full page render

- **GIVEN** the build completes
- **WHEN** `dist/index.html` is inspected
- **THEN** it SHALL be a complete HTML document with `lang="en"`,
  `<title>Atrium — Architecture Template</title>` and
  header/main/footer landmarks
- **AND** it SHALL link Google Fonts for Playfair Display and Roboto
- **AND** the meta description SHALL name this stack (Astro, Tailwind
  CSS, TypeScript)

### Requirement: Island budget

The page SHALL ship exactly two React islands, both `client:load`.

#### Scenario: Two islands

- **GIVEN** the built HTML is inspected
- **WHEN** `<astro-island>` elements are counted
- **THEN** there SHALL be exactly two
- **AND** both SHALL use `client="load"`
- **AND** they SHALL be the Navbar and the ContactForm

### Requirement: Component Dock attribution

The footer SHALL link to Component Dock branded with the exact name.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/atrium/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the PR; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/atrium/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — two-line wordmark + five section links (Home `aria-current`) + "Get in touch" pill + dark toggle + mobile menu (React island)
- [x] Hero section — level-1 "We Design Your Space" over the darkened seeded photo + serif blurb + "See Our Projects" → `#projects`
- [x] About section — photo with the 25 / Years of Experience badge + kicker + heading + rule + serif blurb + two green-dot bullets + "About Us" → `#services`
- [x] Services section — "Make Your Dream with Us" + Interior / Exterior / Bridge cards with seeded photos
- [x] Projects section — "Our Latest Projects" + four alternating rows (rows 2/4 flipped) + "View More" → `#contact`
- [x] Testimonials section — three static figures (blockquote + avatar + name + role) over the `bg-black/70` photo
- [x] Contact section — "Send Your Message" heading + form island (email / subject / message, sr-only labels) that swaps to `role="status"` on submit
- [x] Footer — CTA row + brand block + four social circles + "Footer navigation" / "Footer services" columns + `© 2026 Atrium. All rights reserved | More templates at` + Component Dock credit
- [x] Page composition — header/main/contentinfo landmarks, title "Atrium — Architecture Template", Playfair Display + Roboto via Google Fonts, Astro-named description
- [x] Island budget — exactly two `astro-island` (`client="load"`): Navbar, ContactForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Static verification — `npx astro check` clean, `npx eslint .` 0 errors, `npx vitest run` green at 100% coverage on the island code, `npm run build` emits `dist/`
