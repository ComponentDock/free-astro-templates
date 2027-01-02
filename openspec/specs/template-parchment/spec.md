# Template: Parchment (Minimal Blog Website Template)

## Purpose

Parchment is a minimal editorial blog home-page template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Wordsmith" website template design (see TEMPLATES.md — ONE copy: line 298;
mark `[x]` when done), built under a different name with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with React
islands only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Wordsmith" — minimal editorial blog one-pager (white
  78px absolute header with a serif italic logo left, centered uppercase nav
  with two dropdowns and a SEARCH trigger right, full-screen search overlay;
  full-bleed 600px featured slider of 3 posts with a 40% black overlay and
  white serif headlines; light-gray #f2f2f2 content section with a 3-column
  grid of white centered post cards and centered pagination; white "extra"
  section with Popular Posts / Categories / Site Links; deep navy #111860
  footer with About + newsletter + socials + copyright; source:
  https://colorlib.com/wp/template/wordsmith/).
- **Primary reference:** the finished React recreation in
  `free-react-templates/apps/parchment` (same assigned name, same copy, same
  measured tokens), ported section-for-section.
- **Secondary reference:** live preview
  https://preview.colorlib.com/theme/wordsmith/ and the screenshot in
  TEMPLATES.md (`wordsmith-free-template.jpg`, 1200×946) — stark white
  header: "wordsmith." logo in black italic serif on the far left, centered
  uppercase nav (HOME CATEGORIES BLOG STYLES ABOUT CONTACT) with dropdown
  arrows, "SEARCH" label + magnifier icon on the right; hero: dark moody
  guitar photo with small uppercase "MUSIC" label, large white serif
  headline "What Your Music Preference Says About You and Your
  Personality.", meta row "Jonathan Smith • June 02, 2018" (circular
  avatar); three black dots centered below the hero (middle dot filled =
  active slide); light gray page background; below the hero the tops of three
  photo-card thumbnails peek in. The deep navy footer is below the fold in
  the screenshot but confirmed on the live preview. Matches the live DOM
  1:1.
- **Section order (1:1):** Header (white 78px, absolute top, over the gray
  featured section: `div.header__logo` left — "parchment." italic serif
  wordmark; centered `ul.header__nav` uppercase Nunito Sans 600 12px ls 2px
  — Home (current), Categories (dropdown: Lifestyle, Health, Family,
  Management, Travel, Work), Blog (dropdown: Video Post, Audio Post,
  Standard Post), Styles, About, Contact; dropdowns `ul` bg #151515 radius
  0 0 3px 3px, links rgba(255,255,255,.6) hover #FFF; search trigger right
  — "SEARCH" + magnifier → full-screen white search overlay (fixed,
  z-index 900, giant 6rem bold input with a bottom-border underline, hint
  "Press Enter to begin your search.", Close button; mobile: hamburger
  opens a full-screen white panel with 18px links, current link bold navy
  #111860) → Featured slider (`section.s-featured`, bg #f2f2f2: 3 slides
  ~600px tall, inline background-image cover + black overlay opacity .4,
  content table-cell middle: uppercase 1.4rem ls .3rem white category
  (Music / Management / LifeStyle), Libre Baskerville white headline,
  meta row 42px circular avatar + author + bullet + date in rgba(255,255,
  255,.5); slick dots 10px black circles, active = transparent + 3px black
  border; 70px white circle prev/next arrows at the slider edges, hover
  scale) → Blog entries (`section.s-content`, bg #f2f2f2: `div.entries`
  grid of 12 `article.item-entry` — white centered cards, 3-col desktop /
  2-col / 1-col, cover thumb (hover scale), uppercase indigo #1d28a1
  category link (hover black), Libre Baskerville title, date pinned near
  the card bottom (1.3rem uppercase ls .2rem); card shadow 0 1px 3px
  rgba(0,0,0,.12); centered `nav.pgn` pagination — Prev 1 2 3 4 5 … 8
  Next, numbers 3.6rem tall, hover bg #DDDDDD, `.current` bg #111860
  white, prev/next 5rem × 3.6rem radius 3px) → s-extra (white bg: h3
  uppercase 1.4rem ls .25rem with a 1px full-width rule above + a 90px ×
  2px #111860 bar; "POPULAR POSTS" 2-col grid of 6 `article.popular__meta`
  (thumb + serif title + "By John Doe on <date>" meta), "CATEGORIES"
  (Lifestyle, Travel, Recipes, Management, Health, Creativity — hover
  #111860), "SITE LINKS" (Home, Blog, Styles, About, Contact, Privacy
  Policy)) → Footer (`footer.s-footer`, no own background — the #111860
  body background shows through; "ABOUT PARCHMENT" 3 paragraphs +
  "OUR NEWSLETTER" blurb + subscribe form (mail-icon email input
  rgba(0,0,0,.25) bg, white text, black "Send" button, success message on
  submit) + bottom bar: copyright "© Copyright All rights reserved" |
  attribution + 5 white social brand icons (Facebook, Twitter, Instagram,
  Pinterest, Google+) + the Component Dock credit line).
- **Design tokens extracted from the reference CSS (measured in the React
  port):**
  - Brand navy: **#111860** — body page background (shows through as the
    footer band), pagination `.current` bg, s-extra heading accent bar,
    mobile nav current/hover, categories hover.
  - Navy hover: **#0d134a**.
  - Indigo link: **#1d28a1** — card category labels.
  - Ink: **#000000** — logo, headings, pagination numbers, slider dots,
    newsletter submit bg, desktop nav hover/current.
  - Paper: **#ffffff** — header bg, entry cards, s-extra bg, slide text,
    footer text.
  - Section gray: **#f2f2f2** — featured + entries sections.
  - Dropdown dark: **#151515** — dropdown panel bg.
  - Hover gray: **#dddddd** — pagination hover bg.
  - Text: body rgba(0,0,0,.8); nav links rgba(0,0,0,.6); muted-on-light
    rgba(0,0,0,.5); muted-on-dark rgba(255,255,255,.5).
  - Fonts: headings + logo **"Libre Baskerville"** serif (logo italic);
    body/UI **"Nunito Sans"** (nav 600 12px uppercase ls 2px; section
    headings 700 1.4rem uppercase ls .25rem; search input 700 6rem).
  - Radii: **3px** (buttons, pagination prev/next, dropdown bottom
    corners); **50%** (avatar 42px, slider dots 10px, slider arrows 70px).
  - Shadows/overlays: card `0 1px 3px rgba(0,0,0,.12)`; slide black
    overlay opacity .4.
- **Recreation decisions:** all photos → seeded picsum
  (`https://picsum.photos/seed/parchment-<n>/<w>/<h>`): featured slides
  parchment-1..3, entry thumbs parchment-4..15, popular-post thumbs
  parchment-16..21, author avatar parchment-22 (reused everywhere the
  author appears); icons → lucide-react (Search, X, Menu, ChevronLeft,
  ChevronRight, ChevronDown, Mail); social brand icons → inline SVG path
  data (simple-icons / Font Awesome paths, MIT/CC-BY as noted in the
  source); fonts Libre Baskerville (400, 700, italic 400) + Nunito Sans
  (400, 600, 700, 800) via ONE Google Fonts `<link>` in `index.astro`;
  the logo wordmark is text ("parchment." in italic Libre Baskerville).
  Tokens #111860 / #0d134a / #1d28a1 / #151515 / #f2f2f2 / #dddddd / #000
  / #fff + rgba text colors in `@theme`.
- **Astro split (static vs island):** static `.astro` — `index.astro`
  shell, `EntriesGrid`, `EntryCard`, `ExtraSection`, `Footer`,
  `SocialIcon` (zero JS). React islands (`client:load`), exactly FOUR:
  `Header` (wordmark + nav dropdown state + mobile panel + search overlay),
  `FeaturedSlider` (slide index, dots, arrows), `Pagination` (active page,
  prev/next clamping), `NewsletterForm` (controlled email input + success
  swap). The newsletter's success state lives in the island; the footer
  heading/blurb/copyright stay static.

Parchment lives in `apps/parchment`; shared helpers come from
`packages/ui` (`cn`).

## Requirements

### Requirement: Header

The system SHALL render a white 78px header with the logo left, a centered
uppercase nav with dropdowns, and a search trigger that opens a full-screen
search overlay.

#### Scenario: Header content

- **GIVEN** the Parchment page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL have a white background, be 78px tall, and sit
  at the top of the page with the logo on the left and the search trigger on
  the right
- **AND** the logo SHALL read "parchment." in italic Libre Baskerville serif
  in black
- **AND** the nav SHALL show Home (current), Categories, Blog, Styles, About,
  and Contact in Nunito Sans 600 12px uppercase with 2px letter-spacing
- **AND** the Categories dropdown SHALL contain Lifestyle, Health, Family,
  Management, Travel, and Work
- **AND** the Blog dropdown SHALL contain Video Post, Audio Post, and
  Standard Post
- **AND** dropdown menus SHALL use a #151515 background with near-white
  links (white on hover)
- **AND** the search trigger SHALL show "SEARCH" with a magnifier icon

#### Scenario: Search overlay

- **GIVEN** the header is rendered
- **WHEN** the user activates the search trigger
- **THEN** a full-screen white search overlay SHALL appear with a large
  centered search input (6rem bold Nunito Sans, bottom-border underline) and
  the hint "Press Enter to begin your search."
- **AND** the user SHALL be able to close the overlay again

#### Scenario: Mobile menu

- **GIVEN** the header is rendered on a narrow viewport
- **WHEN** the user opens the mobile menu
- **THEN** the nav links SHALL be reachable via a collapsible full-screen
  panel with the current link in #111860 bold

### Requirement: Featured slider

The system SHALL render a full-width featured slider of three posts with a
black overlay and white serif headlines.

#### Scenario: Slider content

- **GIVEN** the featured slider is rendered
- **WHEN** the page loads
- **THEN** the slider SHALL show one featured post at a time (~600px tall,
  full-width background image with a 40% black overlay)
- **AND** each slide SHALL show an uppercase white category label (Music /
  Management / LifeStyle), a white Libre Baskerville headline ("What Your
  Music Preference Says About You and Your Personality.", "The Pomodoro
  Technique Really Works.", "The difference between Classics, Vintage &
  Antique Cars."), and a meta row with a 42px circular author avatar, the
  author name (Jonathan Smith / John Doe), a bullet, and a date (June 02,
  2018 / June 13, 2018 / June 12, 2018) in 50%-white text

#### Scenario: Slider navigation

- **GIVEN** the featured slider is displayed
- **WHEN** the user clicks a dot indicator or a prev/next arrow
- **THEN** the visible slide SHALL change accordingly
- **AND** the dots SHALL be 10px black circles with the active dot shown as
  a transparent circle with a 3px black border
- **AND** the arrows SHALL be 70px white circles positioned at the slider
  edges

### Requirement: Blog entries grid

The system SHALL render the light-gray content section with a responsive
grid of post cards.

#### Scenario: Entry cards

- **GIVEN** the entries grid is rendered
- **WHEN** the page loads
- **THEN** the section SHALL have a #f2f2f2 background
- **AND** it SHALL render twelve post cards in a responsive grid (3 columns
  on desktop, 2 on tablet, 1 on mobile)
- **AND** each card SHALL be white and centered with a cover thumbnail, a
  category label (700 1.4rem uppercase, indigo #1d28a1, black on hover), a
  Libre Baskerville title, and a date centered near the card bottom (1.3rem
  uppercase with .2rem letter-spacing)
- **AND** cards SHALL carry a subtle 1px shadow and hover-scale the
  thumbnail

### Requirement: Pagination

The system SHALL render a centered pagination row under the entries grid.

#### Scenario: Pagination content

- **GIVEN** the entries grid is rendered
- **WHEN** the page loads
- **THEN** a centered pagination SHALL show Prev, 1–5, …, 8, and Next
- **AND** page numbers SHALL be 3.6rem-tall black text with a #dddddd hover
  background
- **AND** the current page SHALL use a #111860 background with white text
- **AND** the Prev/Next controls SHALL be arrow-icon buttons with 3px
  radius and a #dddddd hover background

### Requirement: Popular posts, categories, and site links

The system SHALL render a white section with Popular Posts, Categories, and
Site Links columns, each headed by an uppercase label with a 2px #111860
underline bar.

#### Scenario: Section headings

- **GIVEN** the s-extra section is rendered
- **WHEN** the page loads
- **THEN** each column SHALL have an uppercase 1.4rem heading with .25rem
  letter-spacing, a 1px full-width rule above it, and a 90px × 2px #111860
  accent bar

#### Scenario: Popular posts

- **GIVEN** the s-extra section is rendered
- **WHEN** the page loads
- **THEN** the "POPULAR POSTS" column SHALL list six entries in a 2-column
  grid, each with a thumbnail, a serif title, and a "By John Doe on <date>"
  meta line in 50%-black text

#### Scenario: Categories and site links

- **GIVEN** the s-extra section is rendered
- **WHEN** the page loads
- **THEN** the "CATEGORIES" column SHALL list Lifestyle, Travel, Recipes,
  Management, Health, and Creativity (links turn #111860 on hover)
- **AND** the "SITE LINKS" column SHALL list Home, Blog, Styles, About,
  Contact, and Privacy Policy

### Requirement: Footer

The system SHALL render a deep navy footer on the page background with an
about column, a newsletter signup, social links, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the footer is rendered
- **WHEN** the page loads
- **THEN** the footer SHALL sit on the #111860 page background with text in
  50%-white (links white) and white uppercase 1.4rem headings with a 120px
  semi-transparent white underline
- **AND** the "ABOUT PARCHMENT" column SHALL show the brand story paragraphs
- **AND** the "OUR NEWSLETTER" column SHALL show a blurb and a subscribe
  form with a mail-icon email input (rgba(0,0,0,.25) background, white
  text) and a black "Send" button that swaps to a success message on submit
- **AND** the footer SHALL show five social brand icons in white and a
  copyright bar with "© Copyright All rights reserved" separated from an
  original attribution by a "|" divider

### Requirement: Page composition

The system SHALL compose all sections in a single page with proper
landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Parchment page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header in the banner landmark, the
  featured slider, entries grid, pagination, and s-extra section in the
  main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Parchment — Minimal Blog Template"

### Requirement: Static-first rendering with minimal islands

The system SHALL render every non-behavioural part of the page as static
`.astro` markup (zero client JavaScript) and ship React islands
(`client:load`) ONLY for the four behavioural units: the header (menu +
dropdown + search-overlay state), the featured slider (slide index), the
pagination (active page), and the newsletter form (controlled input +
success state).

#### Scenario: Collapsed SSR state

- **GIVEN** the built page is served
- **WHEN** the HTML is inspected before hydration
- **THEN** exactly FOUR `<astro-island client="load">` mounts SHALL be
  present (Header, FeaturedSlider, Pagination, NewsletterForm), each with a
  named export (not `default`)
- **AND** the header SHALL SSR with the mobile panel absent, both dropdown
  toggles `aria-expanded="false"`, and only one copy of the nav
- **AND** the slider SHALL SSR the first slide, the first dot
  `aria-current="true"`, and one set of arrows
- **AND** the pagination SHALL SSR page 1 as `aria-current="page"`
- **AND** the newsletter SHALL SSR the form (not the success message)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule). The credit is chrome, not source content:
it SHALL NOT change the footer's own layout or copy beyond the credit
line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/parchment/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/parchment/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npm run spec:validate` passes for
      `openspec/specs/template-parchment`
- [ ] `npx astro check` clean inside `apps/parchment`
- [ ] `npx eslint .` reports 0 errors
- [ ] `npx vitest run` all green with 100% lines/functions/branches/
      statements (islands + data instrumented; `.astro` files excluded
      per docs/verification.md)
- [ ] Build-output test asserts the exported HTML: section order,
      landmarks, exactly four `<astro-island client="load">` mounts
      (Header, FeaturedSlider, Pagination, NewsletterForm), collapsed
      header/slider/pagination/newsletter SSR state, picsum images,
      Google Fonts link, Component Dock footer link
- [ ] `npm run build` succeeds and produces `apps/parchment/dist/`
- [ ] Section order matches the reference 1:1: white header over the
      gray featured slider → entries grid + pagination → white
      popular/categories/site-links section → navy footer band
- [ ] Navy `#111860` + hover `#0d134a` + indigo `#1d28a1` + dropdown
      `#151515` + section `#f2f2f2` + hover gray `#dddddd` in `@theme`;
      Libre Baskerville + Nunito Sans loaded via ONE Google Fonts link;
      body background #111860 visible behind the footer band
- [ ] No ColorLib assets copied (picsum seeds `parchment-<n>`, Google
      Fonts link, lucide icons + inline SVG brand icons only)
- [ ] Featured slider implemented with client-side state (dots +
      prev/next, wrap-around)
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and the
      PR
