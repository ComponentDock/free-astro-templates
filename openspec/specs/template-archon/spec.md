# Template: Archon (Architecture Template)

## Purpose

Archon is a single-page architecture/agency landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Alpha" website template design (see TEMPLATES.md), built under the new
name **Archon** with the monorepo stack: Astro (static output) +
Tailwind CSS 4 + TypeScript, with React islands only where the design
genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Alpha" — free HTML architecture template
  (source: https://colorlib.com/wp/template/alpha/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/archon` (sections ported copy-for-copy —
  Navbar / Hero / Mission / Services / News / Testimonials / Footer).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/alpha/ and the TEMPLATES.md
  screenshot (`alpha-free-template.jpg`).
- **Section order (1:1, from the React port):**
  1. Navbar (sticky, `border-b border-line`): site name "Archon." (the
     dot in the brand colour) linking to `#home`; three section links
     Home / Inner Page / Contact us (hidden below `lg`); a "Dropdown"
     control opening Menu One → `#services`, Menu Two → `#news`, Menu
     Three → `#testimonials`; a black pill "Get a quote" → `#footer`;
     the "Dark mode" ↔ "Light mode" toggle; and a hamburger that opens
     a full-screen mobile menu (same links + the three dropdown items,
     indented `pl-8`).
  2. Hero (`#home`): full-width seeded photo with an overlapping
     blockquote at `-top-10 left-[8%]` (giant “ glyph, h1 "Awesome free
     HTML template for **modern websites**.", author photo + cite
     "Adam Aderson"), a bordered "Get Quote" box at
     `-top-10 right-[8%]` (2px ink border, blurb, black "Get a quote"
     button pinned bottom-right), and a "Share me please!" row with
     Facebook/Twitter circles.
  3. Mission (`#mission`, `bg-paper`): two alternating image/text
     blocks ("Structures that speak to the sky" with an "Our Mission"
     pill button; "A practice built on craft and curiosity" with three
     counters 30,210 Share / 9,102 Likes / 40,244 Love in lucide
     Share2/ThumbsUp/Heart marks).
  4. Services (`#services`): intro ("Our Services" → "Everything a
     building needs, under one roof" + "Contact Us" pill) beside a
     2×2 card grid — Square / Technology / Brilliant Ideas / Blueprint
     with lucide Square/Cpu/Lightbulb/DraftingCompass geometry.
  5. News (`#news`): grey band with centered "Ideas & Publications" →
     "Keep up to date", four dated cards pulled up over it
     (`-mt-28`), each with a "Read more →" link, then the "Our Blog
     Posts" pill.
  6. Testimonials (`#testimonials`, `bg-paper`): "What They Say" →
     "Testimonials", one testimonial at a time (photo, curly-quote
     blockquote, name) with Prev/Next pills that wrap around.
  7. Footer (`bg-coal`): About Us blurb + "Learn more" pill; two
     Navigation columns (6 links each); five social circles
     (Facebook / Twitter / LinkedIn / Google / YouTube); a Subscribe
     email form with error/success messages; Recent Posts ×4; the
     `© 2026 Archon. All rights reserved.` line and the Component
     Dock credit.
- **Design tokens (carried over from the React port's `index.css`):**
  - Brand **coral `#ff926b`** (primary buttons, nav hover; hover
    `#ffa585` as `--color-brand-dark`).
  - Full coral `--color-primary-50…900` ramp so shared
    `Button`/`ButtonLink` `primary` variants resolve to the design's
    coral (declared AFTER the shared `tokens.css` import — later
    `@theme` wins, so the shared indigo `#4f46e5`/`#6366f1` pair is
    replaced and must not appear in the built stylesheet).
  - Near-black **ink `#000000`** (headings, hero box border, CTA
    pills), **paper `#f5f5f5`** (mission/news/testimonials bands),
    **mist `#878787`** (secondary text), **coal `#191919`**
    (footer), **line `#e6e6e6`** (borders — this app DOES declare
    `--color-line`, unlike zest).
  - Font: **Montserrat** 400/600/700/800 via a Google Fonts `<link>`
    in `index.astro` (the reference's font), sans fallback in
    `@theme`.
  - Class-based dark mode (`@custom-variant dark`), flipped by the
    navbar island.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/archon-<n>/<w>/<h>`); icons → lucide geometry
  inlined as SVG (static marks via `Icon.astro`, island glyphs as
  inline paths); brand marks (facebook/twitter/linkedin/google/youtube)
  as a static `BrandIcon.astro` copied from the React port's
  `BrandIcon.tsx` paths; the React `document.title` effect becomes the
  static `<title>` in `index.astro`. One documented copy paraphrase:
  the meta description says "built with **Astro**, Tailwind CSS, and
  TypeScript" (the React reference names its own stack).
- **Documented deviation (dangling-anchor fix):** the React reference
  links `#footer` from seven places (navbar CTA, hero quote button,
  services CTA, footer navigation) but never sets `id="footer"` on the
  footer element, so those anchors do not resolve there. The Astro port
  adds `id="footer"` to the footer so the in-page links work — layout,
  copy and classes are unchanged (asserted in the build test).
- **Astro port:** the React pipeline's `apps/archon` is the primary
  reference. Exactly **three** React islands ship — `Navbar` (dark flip
  - dropdown + mobile menu), `Testimonials` (Prev/Next carousel) and
    `SubscribeForm` (email validation with error/success status). Every
    other band (hero, mission, services, news, footer columns) is static
    `.astro` markup rendered with zero client JS; the shared
    `ButtonLink` classes are hand-merged into plain `<a>` markup in the
    static bands (React components are not forced into static pages).

Archon lives in `apps/archon` and imports shared design tokens from
`packages/ui` (`tokens.css`); the app redeclares its own tokens in an
`@theme static` block, so later `@theme` declarations win over the
shared defaults and every declared token ships in the built stylesheet.

## Design tokens

<!-- design-tokens-backfill:2026-12-14 -->

| Token                       | Value               | Evidence in the reference                                                                    |
| --------------------------- | ------------------- | -------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#ff926b`           | React port `index.css` `--color-brand` — buttons, nav hover (original `.btn-primary` colour) |
| Brand hover                 | `#ffa585`           | React port `index.css` `--color-brand-dark` — `hover:bg-brand-dark`                          |
| Primary ramp (coral)        | `#fff5f1`…`#8f3a21` | React port `index.css` `--color-primary-50…900` — shared Button/ButtonLink primary variant   |
| Ink (headings/borders/CTA)  | `#000000`           | React port `index.css` `--color-ink` — hero box 2px border, black pills                      |
| Surface (paper)             | `#f5f5f5`           | React port `index.css` `--color-paper` — mission/news/testimonials bands                     |
| Mist (secondary text)       | `#878787`           | React port `index.css` `--color-mist` — blurbs, labels                                       |
| Footer charcoal (coal)      | `#191919`           | React port `index.css` `--color-coal` — footer background                                    |
| Line (borders/dividers)     | `#e6e6e6`           | React port `index.css` `--color-line` — navbar bottom border, testimonial pills              |
| Typeface                    | Montserrat          | React port `index.css` `--font-sans` + `index.html` Google Fonts link (400;600;700;800)      |

Recorded so the palette is machine-readable: the prep already states
these colours in its design notes, and these rows carry the same values
with the React port's stylesheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar (a React island —
it owns three pieces of state) with the site name "Archon", three
section links, a dropdown menu, a CTA button, a dark-mode toggle, and a
mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Archon page is rendered
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the site name "Archon" linking to `#home`
- **AND** it SHALL show links for Home, Inner Page, and Contact us
- **AND** it SHALL show a "Dropdown" control, a "Get a quote" CTA, and
  a dark-mode toggle button

#### Scenario: Dropdown menu

- **GIVEN** the navbar is displayed
- **WHEN** the user activates the Dropdown control
- **THEN** a menu with Menu One, Menu Two, and Menu Three SHALL be shown
- **AND** activating the control again SHALL hide it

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
- **THEN** a mobile menu with the same links SHALL be shown
- **AND** pressing "Close menu" SHALL hide it

### Requirement: Hero section

The system SHALL render a full-width photo hero with an overlapping
blockquote (quote + author), a bordered "Get Quote" box with a button,
and a share row.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading with the template tagline
  and a brand-coloured "modern websites" accent
- **AND** it SHALL show the author name "Adam Aderson" with a photo
- **AND** it SHALL show a "Get Quote" box with a "Get a quote" button

#### Scenario: Share row

- **GIVEN** the hero is displayed
- **WHEN** the share row is rendered
- **THEN** it SHALL contain the text "Share me please!"
- **AND** it SHALL show Facebook and Twitter share links

### Requirement: Mission section

The system SHALL render a mission section with two alternating
image/text blocks and three counters.

#### Scenario: Mission blocks

- **GIVEN** the page is rendered
- **WHEN** the mission section is displayed
- **THEN** it SHALL contain the subtitle "Our Mission"
- **AND** it SHALL contain two level-2 headings with mission copy
- **AND** the first block SHALL show an image and an "Our Mission"
  button

#### Scenario: Counters

- **GIVEN** the second mission block is displayed
- **WHEN** the counters render
- **THEN** it SHALL show the numbers 30,210, 9,102, and 40,244
- **AND** each counter SHALL have a label (Share, Likes, Love)

### Requirement: Services section

The system SHALL render a services section with an intro and four
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain the label "Our Services" and a heading
  introducing the services
- **AND** it SHALL show four cards titled Square, Technology,
  Brilliant Ideas, and Blueprint
- **AND** each card SHALL have a blurb
- **AND** the intro SHALL show a "Contact Us" button

### Requirement: News section

The system SHALL render a news section with a grey band, four dated
entries, and an "Our Blog Posts" button.

#### Scenario: News content

- **GIVEN** the page is rendered
- **WHEN** the news section is displayed
- **THEN** it SHALL contain the subtitle "Ideas & Publications" and
  the heading "Keep up to date"
- **AND** it SHALL show four entries, each with a date, a title, a
  blurb, and a "Read more" link
- **AND** it SHALL show an "Our Blog Posts" button

### Requirement: Testimonials section

The system SHALL render a testimonials section (a React island — the
carousel owns state) with three people and previous/next controls.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the subtitle "What They Say" and the
  heading "Testimonials"
- **AND** it SHALL show the first testimonial (Adam Aderson) with a
  photo and quote

#### Scenario: Carousel navigation

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user presses Next
- **THEN** the next testimonial SHALL be shown
- **AND** pressing Prev SHALL show the previous one
- **AND** the carousel SHALL wrap around at both ends

### Requirement: Footer

The system SHALL render a dark footer (static `.astro` columns) with
an about widget, navigation columns, social icons, a subscribe form
(the `SubscribeForm` island hydrates inside the static column), recent
posts, and a copyright line.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "About Us" with a "Learn more" button
- **AND** it SHALL show two navigation columns of links
- **AND** it SHALL show five social links (Facebook, Twitter,
  LinkedIn, Google, YouTube)
- **AND** it SHALL show a "Subscribe" form and a "Recent Posts" list
- **AND** it SHALL show a copyright line containing "All rights
  reserved"

#### Scenario: Subscribe validation

- **GIVEN** the subscribe form is displayed
- **WHEN** the user submits an invalid or empty email
- **THEN** an error message SHALL be shown
- **AND** no success message SHALL be shown

#### Scenario: Subscribe success

- **GIVEN** the subscribe form is displayed
- **WHEN** the user submits a valid email address
- **THEN** a success message SHALL be shown

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
banner, main and contentinfo landmark and the document title
"Archon — Architecture Template".

#### Scenario: Full page render

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL sit in the banner landmark, all sections
  in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Archon — Architecture Template"
- **AND** the page SHALL load Montserrat from Google Fonts (the
  reference's typeface)

### Requirement: Island budget

The page SHALL ship exactly three React islands — `Navbar` (dark flip

- dropdown + mobile menu), `Testimonials` (Prev/Next carousel) and
  `SubscribeForm` (email validation). Every other band (hero, mission,
  services, news, footer columns) SHALL be static `.astro` markup
  rendered with zero client JavaScript.

#### Scenario: Three islands

- **GIVEN** the built page is inspected
- **WHEN** the exported HTML is counted
- **THEN** it SHALL contain exactly three `astro-island` elements, all
  with `client="load"`
- **AND** they SHALL be the Navbar, Testimonials and SubscribeForm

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
under `apps/archon/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/archon/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Archon." + Home/Inner Page/Contact us links + Dropdown (Menu One/Two/Three) + "Get a quote" pill + dark toggle + mobile menu (React island)
- [x] Hero section — level-1 tagline with "modern websites" accent + Adam Aderson author row + bordered "Get Quote" box + "Share me please!" row (Facebook/Twitter)
- [x] Mission section — two alternating blocks, "Our Mission" button, counters 30,210 / 9,102 / 40,244 (Share / Likes / Love)
- [x] Services section — "Our Services" intro + Contact Us button + four cards Square / Technology / Brilliant Ideas / Blueprint
- [x] News section — "Ideas & Publications" band + "Keep up to date" + four dated cards with "Read more" + "Our Blog Posts" button
- [x] Testimonials section — "What They Say" + first testimonial + Prev/Next with wrap-around (React island)
- [x] Footer — About Us + Learn more, two navigation columns, five social circles, Subscribe form (island), Recent Posts ×4, `© 2026 Archon. All rights reserved.`
- [x] Subscribe validation — invalid email → error message, valid email → success message
- [x] Page composition — banner/main/contentinfo landmarks, title "Archon — Architecture Template", Montserrat via Google Fonts
- [x] Island budget — exactly three `astro-island` (`client="load"`): Navbar, Testimonials, SubscribeForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Static verification — `npx astro check` clean, `npx eslint .` 0 errors, `npx vitest run` green at 100% coverage on the island code, `npm run build` emits `dist/`
