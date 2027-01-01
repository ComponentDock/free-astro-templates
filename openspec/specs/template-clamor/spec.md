# Template: Clamor (Blog Template)

## Purpose

Clamor is a single-page blog homepage template in the free-astro-templates
monorepo. It is an original Astro recreation of the ColorLib "Shout"
blog / creative-agency design (see TEMPLATES.md, lines 289 and 1811 —
mark BOTH `[x]` when done; both rows share one demo URL
`componentdock-demo-clamor.surge.sh`, ROW-MULTI ×2), built under a
DIFFERENT name (Clamor — a neutral wordmark, per the monorepo naming
mandate), with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with THREE React islands: the header (off-canvas
menu open state + search input state), the featured posts slider
(active-slide + autoplay state), and the newsletter form (subscribe
state). Everything else — the pink intro panel, the blog card grid,
the Instagram strip and the footer columns — ships as static `.astro`
markup with zero JS.

The original is a personal-blog / creative-agency hybrid: an absolute
top header (white uppercase logo wordmark left, hamburger toggle
right) over a 600px featured flex — a 30% hot-pink intro panel ("We Are
Functional & Creative Agency" headline + uppercase sub-line) beside a
70% five-slide image carousel (dark overlay, white title + uppercase
meta pinned to the bottom); a centered "Most popular post" / "What's
hot" heading over a responsive 3/2/1-column grid of white blog cards
(image / video / quote / audio / gallery variants, pink "Read More"
buttons); a centered "Instagram" heading with eight image tiles; and a
white three-column footer (About Me portrait + pink social icons,
Latest Blog thumb rows, Newsletter subscribe form) over a centered
copyright bar. A right slide-in off-canvas menu carries the search
form, uppercase menu links (Blog active in pink), an About Me block
and a 2×2 Instagram tile grid. Clamor recreates that structure
section-for-section with matching layout, colors, typography and
content types (no source assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Shout" — free blog website template
  (source: https://colorlib.com/wp/template/shout/).
  TEMPLATES.md in this repo has TWO copies of this item (lines 289 +
  1811 — ROW-MULTI, both carry the same react demo URL
  `componentdock-demo-clamor.surge.sh`; flip BOTH rows `[x]` together).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/clamor` (app source + `src/index.css`
  tokens + tests), ported section-for-section. **Secondary reference:**
  the live preview https://preview.colorlib.com/theme/shout/ and the
  TEMPLATES.md screenshot (`shout-free-template.jpg`): left hot-pink
  `#FF63B5` branding panel ("SHOUT." logo + white serif headline +
  tiny uppercase sub-line), lifestyle image panels with white text
  overlays, centered "Most popular post" label + "What's hot" serif
  heading, three-column white blog card grid below, hamburger menu
  top-right. Overall aesthetic: clean modern blog — Tenor Sans serif
  headings + Open Sans body on a whitesmoke page, hot-pink accents,
  30px-radius pink buttons.
- **Section order (1:1, from the React reference):**
  1. Header island (`<header>`, absolute top over the featured area,
     `py-8`): white uppercase logo wordmark "Clamor." left
     (`font-serif text-xl uppercase tracking-[5px]`, `ml-5`), 44px
     hamburger toggle right (`mr-5`, `rounded-[2px] bg-black/5`,
     hover `bg-black`; lucide Menu ↔ X while open,
     `aria-label` Open/Close menu, `aria-expanded`,
     `aria-controls` the off-canvas id). The off-canvas panel is
     part of this island and UNMOUNTS when closed.
  2. Featured flex (`<section aria-label="Featured posts">`, flex
     `flex-col md:flex-row`):
     a. Static pink intro panel (`IntroPanel.astro`, 30% width):
     `bg-primary-600`, `h-[320px] md:h-[600px] md:w-[30%]`,
     table-style centered white content — `h1` "We Are Functional
     & Creative Agency" (`font-serif text-3xl md:text-[40px]`) +
     uppercase sub-line "html5 blog template" (`text-xs
 tracking-[2px] text-white/70`).
     b. Slider island (70% width, `h-[320px] md:h-[600px] md:w-[70%]`,
     `overflow-hidden`): five absolutely-positioned slides
     (`opacity` crossfade, `duration-500`, `data-active`, first
     active), each a 1200×600 seeded photo + `bg-black/30` overlay
     - bottom-pinned (`bottom-16 px-8`) white `h2` title and
       uppercase meta "Feb 08, 2018 | Web Design | 4"; prev/next
       round `bg-white/20 backdrop-blur-sm` chevron buttons
       (`aria-label` Previous/Next slide) wrap around; autoplay
       every 5000 ms, timer cleared on unmount.
  3. Blog grid (static `BlogGrid.astro`,
     `aria-label="Blog posts"`, `py-28`): centered intro heading —
     `text-[10px] uppercase tracking-widest text-label` span "Most
     popular post" above a `font-serif text-[34px]` h2 "What's hot"
     — then `grid gap-8 md:grid-cols-2 lg:grid-cols-3` of nine white
     cards (`rounded-[2px] shadow-sm text-center`, `group`):
     a. Image post (×5): full-width 600×400 seeded photo scaling
     `group-hover:scale-110`, `px-[30px] py-10` desc with serif
     `text-2xl` h3 title, meta line with a MessageCircle glyph
     ("Feb 07, 2018 | Web Design | 4"), excerpt paragraph, pink
     rounded-full "Read More" ButtonLink + ArrowRight.
     b. Video post: 300px photo under `bg-black/50` → `group-hover
 :bg-black/70` with a centered 90px white circular Play button
     (`shadow-[0_14px_30px_-15px_rgba(0,0,0,0.7)]`, `hover:scale-110`,
     `aria-label` "Play video").
     c. Quote post: `bg-surface` blockquote (`font-serif text-xl
 text-gray-600`) with the quote text + "— John Doe"
     attribution; meta + Read More below, NO title heading.
     d. Audio post: `h-[180px] bg-border-soft` area with a Music
     glyph (`aria-label` "Audio post player") above the desc.
     e. Gallery post: two side-by-side 400×400 seeded tiles
     (`grid grid-cols-2`, `h-[250px]`).
  4. Instagram strip (static `InstagramStrip.astro`,
     `aria-label="Instagram feed"`, `pb-28`): centered
     `font-serif text-base uppercase tracking-widest` h2 "Instagram"
     over `grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8` of eight
     300×200 seeded tiles (`h-[200px]`, alt "Instagram image N").
  5. Footer (static `Footer.astro`, `bg-white py-24`), three columns
     (`md:grid-cols-3 gap-12`):
     a. About Me: `font-serif text-lg uppercase tracking-widest` h2,
     96px round seeded portrait (alt "Portrait of Vanessa
     Morgan"), serif author name "Vanessa Morgan", blurb "A small
     river named Duden flows by their place and supplies.", static
     SocialIcons twin (`text-brand`, four pink 24px brand glyphs).
     b. Latest Blog: h2 + four `mb-8 flex` rows — 80×80 seeded thumb
     - date line "February 9, 2018" with a Calendar glyph
       (`text-[13px] text-date`) + serif `text-lg text-latest` title
       link (hover → brand).
       c. Newsletter: h2 + blurb + the NewsletterForm ISLAND — rounded-
       full `bg-surface` email input (placeholder "Enter Email
       address", `focus:border-brand`), red `role="alert"` error
       "Please enter a valid email address." for invalid input, and
       a full-width pink rounded-full "Subscribe" Button; on a valid
       submit the form is replaced by `role="status"` "Thanks for
       subscribing!".
       Bottom copyright bar (`border-t border-border-soft pt-6`,
       centered): `© <year> Clamor. All rights reserved.` (year
       resolved at build time) over the underlined "Component Dock"
       credit → `https://www.componentdock.com/`.
  6. Off-canvas menu island (part of the Header island, renders
     NOTHING while closed): `fixed inset-y-0 right-0 z-[1002]
w-[360px] max-w-full bg-white px-10 py-16` shadowed panel —
     close button (`aria-label` "Close off-canvas menu", hover →
     brand); search form (sr-only label, `type="search"` input
     placeholder "Enter any key to search...", pink submit button
     with a Search glyph `aria-label` "Submit search", submit does
     not navigate); uppercase menu links Blog (active →
     `text-brand`, `aria-current="page"`) / Single Blog / About me /
     Contact me (each closes the panel on click, `border-b
border-border-soft py-3`); About Me block (head-title h3,
     64px round portrait, name, blurb, `text-brand` socials);
     Instagram h3 + 2×2 grid of four 300×150 seeded tiles
     (alt "Menu Instagram image N").
- **Design tokens extracted from the React reference `index.css`:**
  - Brand pink: **#FF63B5** — intro panel background, active nav
    link, footer/menu social icons, `btn-primary` bg/border, search
    button, focus ring `rgba(255,99,181,0.8)`. Hover shade
    **#ff7dc1**. Full `--color-primary-50…900` ramp declared so the
    ramp step values resolve to the brand (500/600 `#ff63b5`,
    700 `#ff7dc1`).
  - Dark text: `#000000` (`--color-ink` — blog titles, footer h2,
    author name, nav links), `rgba(0,0,0,0.5)` (`--color-meta`),
    `#999999` (`--color-date`), `#bfbfbf` (`--color-label`),
    `#4d4d4d` (`--color-latest`), `#1a1a1a` (`--color-copyright`).
  - Muted body: `#666666` (`--color-muted`); page background
    **whitesmoke** (`--color-page`); surfaces `#fafafa`
    (`--color-surface` — quote block, inputs), `#f2f2f2`
    (`--color-border-soft`).
  - Fonts: **"Tenor Sans"** (`--font-serif` — h1–h6, quote, author
    name, footer/instagram headings) + **"Open Sans"** (`--font-sans`
    — body 14px/300/1.8, meta, sub-labels), ONE Google Fonts link in
    `index.astro` (the original bundles font files — DO NOT copy).
  - Buttons `.btn`: radius 30px, 13px font — recreated as the shared
    `Button`/`ButtonLink` `primary` variants + `rounded-full`
    overrides; cards radius 2px; featured slides 600px tall;
    section rhythm `py-28` (blog/instagram) / `py-24` (footer).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/clamor-<n>/<w>/<h>`); icons → lucide-react
  (Menu, X, ChevronLeft/Right, Play, Music, MessageCircle, ArrowRight,
  Calendar, Search) + inline SVG brand glyphs (Facebook, Twitter,
  Dribbble, Instagram) — no icon-font copying; Tenor Sans + Open Sans
  via one Google Fonts `<link>`; brand pink `#FF63B5` in `@theme` so
  shared Button/ButtonLink `primary` variants resolve to pink with
  `rounded-full` overrides; no asset/CSS/font-file copying. Demo
  copy paraphrased but same kinds (agency headline + slide
  title/meta; card title + meta + excerpt + Read More; footer About /
  Latest Blog / Newsletter + copyright). Demo typos fixed:
  "Unobstrusive" → "Unobtrusive", "places to visits" → "places to
  visit", "Auio Post" → "Audio Post".
- **Astro conversion (island policy):** React-router-free single page
  → `src/pages/index.astro`; `.astro` static: IntroPanel, BlogGrid
  (+ BlogCard), InstagramStrip, Footer, SocialIcons twin; THREE
  islands / THREE `client:load` mounts: `Header` (menu open state +
  off-canvas panel + search input state), `FeaturedSlider`
  (active-slide + autoplay), `NewsletterForm` (validate + success
  state). `.astro` files are excluded from the coverage provider and
  verified by `npx astro check` + the build-output test
  (docs/verification.md).

## Design tokens

<!-- brand-claim:2027-01-01 -->

| Token                       | Value     | Evidence in the reference                                                                                                                      |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#ff63b5` | live sheet paints it — `background` on the off-canvas search button; preview CSS `css/style.css` · <https://preview.colorlib.com/theme/shout/> |

Recorded so the palette is machine-readable: the prep already states
this colour in its design notes, and this row carries the same value
with the live-sheet evidence.

## Requirements

### Requirement: Header

The system SHALL render an absolute-positioned header with a white uppercase
logo wordmark on the left and a hamburger menu toggle on the right.

#### Scenario: Header content

- **GIVEN** the Clamor page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the site name "Clamor." as the logo (white, uppercase, letter-spaced)
- **AND** the header SHALL show a hamburger toggle button on the right

#### Scenario: Toggle opens the off-canvas menu

- **GIVEN** the header is rendered
- **WHEN** the user clicks the hamburger toggle
- **THEN** an off-canvas panel SHALL slide in from the right with the search form, menu links, About Me block, and Instagram tiles

### Requirement: Featured flex

The system SHALL render a two-part featured area: a pink intro panel (30%)
with the agency headline, and a 70% slider of five image slides with white
title + meta text.

#### Scenario: Intro panel

- **GIVEN** the page is rendered
- **WHEN** the featured area is displayed
- **THEN** the left panel SHALL have a pink background and show the headline "We Are Functional & Creative Agency" with a small uppercase sub-line

#### Scenario: Slide content

- **GIVEN** the featured area is displayed
- **WHEN** the user inspects a slide
- **THEN** the slide SHALL show an image with a dark overlay, a white title, and an uppercase meta line ("Feb 08, 2018 | Web Design | 4")

#### Scenario: Slider navigation

- **GIVEN** the featured slider is displayed
- **WHEN** the user activates the next/previous control
- **THEN** the slider SHALL advance to the following/preceding slide

### Requirement: Blog grid

The system SHALL render a "Most popular post" / "What's hot" section heading
followed by a responsive grid of blog entry cards.

#### Scenario: Section heading

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show a small uppercase label ("Most popular post") above a large serif heading ("What's hot"), both centered

#### Scenario: Image post card

- **GIVEN** the blog grid is displayed
- **WHEN** the user inspects an image post card
- **THEN** the card SHALL show an image that scales up on hover, a title, a meta line (date | category | comment count), an excerpt, and a pink "Read More" button

#### Scenario: Video post card

- **GIVEN** the blog grid is displayed
- **WHEN** the user inspects a video post card
- **THEN** the card SHALL show a background image with a centered white circular play button that scales on hover

#### Scenario: Quote post card

- **GIVEN** the blog grid is displayed
- **WHEN** the user inspects a quote post card
- **THEN** the card SHALL show a light-gray quote block with a serif quote, an attribution ("— John Doe"), a meta line, and a "Read More" button

#### Scenario: Audio and gallery post cards

- **GIVEN** the blog grid is displayed
- **WHEN** the user inspects the remaining card variants
- **THEN** an audio post card SHALL show an audio area above its description
- **AND** a gallery post card SHALL show two side-by-side image tiles above its description

### Requirement: Instagram strip

The system SHALL render a centered "Instagram" heading followed by a row of
eight square image tiles.

#### Scenario: Instagram content

- **GIVEN** the page is rendered
- **WHEN** the Instagram strip is displayed
- **THEN** it SHALL show the uppercase "Instagram" heading
- **AND** a row of eight image tiles in a responsive grid (8-across desktop, 4-across tablet, 2-across mobile)

### Requirement: Footer

The system SHALL render a white footer with About Me, Latest Blog, and
Newsletter columns plus a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show three columns: "About Me" (portrait, author name, blurb, pink social icons), "Latest Blog" (four thumb + title + date rows), and "Newsletter" (email input with pink "Subscribe" button)
- **AND** the footer SHALL show a centered copyright bar

#### Scenario: Newsletter subscribe

- **GIVEN** the footer Newsletter column is rendered
- **WHEN** the user submits an email
- **THEN** the form SHALL validate the email address and show a confirmation on success

### Requirement: Off-canvas menu

The system SHALL render a right-side off-canvas navigation panel with a search
form, menu links, an About Me block, and Instagram tiles.

#### Scenario: Menu content

- **GIVEN** the off-canvas menu is open
- **WHEN** the user inspects it
- **THEN** it SHALL show a search input with a pink search button, menu links (Blog, Single Blog, About me, Contact me), an About Me block (portrait, name, blurb, socials), and Instagram tiles
- **AND** the active "Blog" link SHALL render in the pink brand color

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Clamor app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header, featured flex, blog grid, Instagram strip, and footer in order
- **AND** the document title SHALL be "Clamor — Blog Template"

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
`apps/clamor/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/clamor/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `openspec/specs/template-clamor/spec.md` present with the REAL
      section list (header → featured flex → blog grid → Instagram
      strip → footer + off-canvas menu).
- [x] Design tokens above (pink `#FF63B5` / `#ff7dc1`, whitesmoke
      body, Tenor Sans + Open Sans, 30px-radius pink buttons, 600px
      featured slides, 7em/6em section rhythm) captured in the spec.
- [x] `npx openspec validate --specs` passes for this spec.
- [x] TDD red seen before the implementation (failing island/data
      tests on unresolved components).
- [x] Tests at 100% coverage (lines/functions/branches/statements)
      for the app's instrumented source (Header island + SocialIcons
      island helper + FeaturedSlider island + NewsletterForm island +
      `data.ts`; `.astro` files are excluded from the coverage tool
      and verified by `astro check` + the build-output test)
- [x] App typechecks (`npx astro check` clean for `apps/clamor`)
- [x] `npx eslint .` exits 0 with 0 errors
- [x] Build succeeds (`npm run build -w @free-astro-templates/clamor`)
- [x] Section order matches the reference 1:1 (absolute header →
      pink intro panel + 5-slide featured flex → "What's hot" card
      grid → Instagram strip → white three-column footer)
- [x] Header island: white "Clamor." wordmark + 44px hamburger with
      `aria-expanded`/`aria-controls`, off-canvas panel unmounts on
      close, search form does not navigate, Blog link
      `aria-current="page"` in brand pink, links close the panel
- [x] FeaturedSlider island: five seeded slides with crossfade,
      `data-active` first slide, 5000 ms autoplay wrapping, prev/next
      chevron controls wrap at both ends
- [x] NewsletterForm island: invalid email → `role="alert"` error,
      valid email → `role="status"` success replacing the form
- [x] Static IntroPanel, BlogGrid (five variants), InstagramStrip,
      Footer (three columns + copyright + Component Dock credit) and
      the static SocialIcons twin
- [x] Provenance sweep: no source-site name/domain/URL under
      `apps/clamor/` (filenames AND file contents), source name
      assembled at runtime in the build-output test
