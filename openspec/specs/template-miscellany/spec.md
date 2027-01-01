# Template: Miscellany (Blog Template)

## Purpose

Miscellany is a single-page blog/magazine landing template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib free "Stuff" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Astro (static output) +
Tailwind CSS 4 + TypeScript, with React islands only where behaviour is
required.

## Design reference (replication findings)

- **Original:** ColorLib "Stuff" — blog/magazine template
  (source: https://colorlib.com/wp/template/stuff/).
- **Primary reference:** the finished React recreation in
  `free-react-templates/apps/miscellany` (same assigned name, same copy,
  same measured tokens), ported section-for-section.
- **Secondary reference:** live preview https://preview.colorlib.com/theme/stuff/
  and the screenshot in TEMPLATES.md — clean white minimalist magazine
  blog: white top bar with bold black uppercase logo + small uppercase
  nav links; full-width photo hero with a white article-preview box
  overlaid bottom-left (uppercase meta line "EVENTS 20 MARCH 2018 BY
  RICH" + bold headline); below it a row of three mixed blog cards
  (photo card, solid **orange-red** card, dark grey card with a photo
  carousel); white cards overlap their images with a negative margin;
  section headings are small bold uppercase with letter-spacing.
- **Section order (1:1):** Navbar (Home, Blog ▾ [Blog Single, Video,
  Read, Lifestyle], Event, Travel, About Me, Contact) → Hero slider
  (4 slides, full-bleed photo + overlay + white meta box with
  category/date/author + bold h1) → Blog grid (3-3-3, 3-3-2, 4-4-4,
  4-8 mixed rows of cards; one card is a photo slider, one is a video
  card with round white play button) → Pagination (4 pages) →
  Instagram strip (8 square tiles, hover shows white plus cross) →
  Footer (dark #212125: Navigational / Recent Post (3 thumbnails +
  dates) / Archive (months) / Tags (bordered chips)) → copyright line.
- **Design tokens extracted from the reference CSS:**
  - Brand accent: **#F6490D** (orange-red) — all links, link hover,
    active nav item, video play icon, footer link hover, tag chip hover
    bg.
  - Hero meta icon accent: **#F7AF1D** (yellow).
  - Body text: **#666666** on **#fff**; `font-family: "Roboto", Arial,
    sans-serif`, weight 300, font-size 16px, line-height 2.
  - Headings: **#000**, weight 400 (h1/h2/h3). Nav logo: 24px, weight
    700, uppercase. Section headings: 16px, uppercase, letter-spacing
    2px, weight 700. Blog card title: 28px, weight 700, black link.
  - Blog card: image; white description box `width: 90%`,
    `margin-top: -3em` overlap, `background: #fff`, z-index 1.
  - Meta line: uppercase, 14px; category link black weight 700.
  - Hero: height 650px, cover background, overlay rgba(0,0,0,0.1);
    slider text centered col, h1 28px/1.3 weight 700; hero button 14px
    30px padding.
  - Video card: 90px white circle, radius 50%, shadow
    0 14px 30px -15px rgba(0,0,0,.75), play icon 40px #F6490D;
    overlay rgba(0,0,0,.3) → rgba(0,0,0,.7) on hover.
  - Instagram: tiles 12.5% width, 200px height; hover shows 40px white
    plus (1px bars).
  - Footer: background **#212125**, padding 7em 0; column headings
    14px uppercase letter-spacing 1px color #e6e6e6; links gray with
    check icon #666666; tag chips: 1px solid #333333, color gray,
    padding 5px 12px, font-size 13px, radius 4px; hover bg #F6490D
    white.
  - Container sections: padding 7em 0.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/miscellany-<n>/<w>/<h>`); icons → lucide-react
  (play, arrow-up, check, tag, chevrons for sliders); Roboto via Google
  Fonts `<link>`; orange-red accent in `@theme`; no assets copied.
- **Island boundaries (Astro-specific):** three React islands ship with
  `client:load` — the Navbar (dark-mode toggle + off-canvas menu open
  state + Blog dropdown open state), the HeroSlider (active-slide index
  with wrapping prev/next + dots) and the photo-slider blog card
  (active-photo index with wrapping controls). Everything else —
  blog cards, video card, pagination, Instagram strip, footer — is
  static `.astro` markup with zero JS (hover effects are CSS-only).

Miscellany lives in `apps/miscellany` and uses shared components from
`packages/ui` (`cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Miscellany", anchor links to the page's sections, a Blog dropdown, and a
dark-mode toggle button. The navbar SHALL be a React island hydrated
with `client:load`, because it owns open/toggle state.

#### Scenario: Navbar content

- **GIVEN** the Miscellany page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Miscellany" (bold, uppercase, black)
- **AND** the navbar SHALL show links to Home, Blog, Event, Travel, About Me, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Blog dropdown

- **GIVEN** the navbar is rendered
- **WHEN** the user opens the Blog dropdown
- **THEN** it SHALL show links to Blog Single, Video, Read, and Lifestyle

#### Scenario: Active link styling

- **GIVEN** the navbar is rendered
- **WHEN** a nav link is the current section
- **THEN** the active link SHALL be highlighted with the orange-red accent (#F6490D)

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered on a narrow viewport
- **WHEN** the user activates the menu-open control
- **THEN** an off-canvas panel SHALL open with the same links
- **AND** activating a link or the close control SHALL close it again

### Requirement: Hero slider

The system SHALL render a full-width hero slider as a React island
(`client:load`) with multiple slides, each a full-bleed photo with a
subtle overlay and a white article-preview box.

#### Scenario: Slide content

- **GIVEN** the page is rendered
- **WHEN** the hero slider is displayed
- **THEN** each slide SHALL contain a meta line with a category link, a date (e.g. "20 March 2018"), and an author ("By Rich")
- **AND** each slide SHALL contain a bold level-1 headline (e.g. "How a website designer began customizing and designing")
- **AND** the meta text SHALL be overlaid in a white box at the bottom of the slide

#### Scenario: Slide navigation

- **GIVEN** the hero slider has multiple slides
- **WHEN** the user activates the next/previous control or a dot
- **THEN** the slider SHALL advance to the selected slide, wrap around at both ends, and show that slide's headline

### Requirement: Blog grid

The system SHALL render a masonry-style blog grid of cards, each with an
image, a white overlapping description box (category, date, author,
bold title, excerpt).

#### Scenario: Blog card content

- **GIVEN** the page is rendered
- **WHEN** the blog grid is displayed
- **THEN** each card SHALL contain a photo, an uppercase meta line (category, date, author), a bold 28px title, and an excerpt paragraph

#### Scenario: Grid layout

- **GIVEN** the blog grid is rendered
- **WHEN** the grid is displayed
- **THEN** it SHALL lay out cards in mixed 3/2-column rows matching the reference order (3-3-3, 3-3-2, 4-4-4, 4-8)
- **AND** the white description box SHALL overlap the image with a negative top margin

#### Scenario: Photo slider card

- **GIVEN** the blog grid is rendered
- **WHEN** a card contains a photo slider
- **THEN** it SHALL be a React island (`client:load`) that cycles between photos with wrapping prev/next controls

#### Scenario: Video card

- **GIVEN** the blog grid is rendered
- **WHEN** a card is a video card
- **THEN** it SHALL show a 90px white circular play button with the orange-red play icon over a darkened image (static markup, CSS-only hover)

### Requirement: Pagination

The system SHALL render a pagination control below the blog grid.

#### Scenario: Pagination pages

- **GIVEN** the blog grid is displayed
- **WHEN** the user reaches the bottom of the grid
- **THEN** a pagination control SHALL show page numbers 1–4 with prev/next arrows and the current page highlighted

### Requirement: Instagram strip

The system SHALL render a strip of eight square image tiles with a heading
"Instagram".

#### Scenario: Instagram tiles

- **GIVEN** the page is rendered
- **WHEN** the Instagram section is displayed
- **THEN** it SHALL contain a heading "Instagram" (small, bold, uppercase)
- **AND** it SHALL show eight square photo tiles in a single row

#### Scenario: Tile hover

- **GIVEN** an Instagram tile is rendered
- **WHEN** the user hovers over a tile
- **THEN** a white plus cross SHALL appear over the tile

### Requirement: Footer

The system SHALL render a dark footer with four columns, tag chips, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a Navigational column (Home, About Me, Blog, Travel, Lifestyle, Fashion, Health)
- **AND** it SHALL show a Recent Post column with three thumbnail entries and dates (e.g. "25 March 2018")
- **AND** it SHALL show an Archive column with month links (February 2018 … September 2017)
- **AND** it SHALL show a Tags column with bordered chip links (Modeling, Fashion, Life, Blog, …)
- **AND** it SHALL show a copyright line ("All rights reserved | Made with ♥ by …")

#### Scenario: Tag chip hover

- **GIVEN** a tag chip is rendered
- **WHEN** the user hovers over it
- **THEN** the chip SHALL fill with the orange-red accent (#F6490D) and white text

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Miscellany page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Miscellany — Blog Template"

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
`apps/miscellany/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit/PR
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/miscellany/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npm run spec:validate` passes
- [ ] `npx astro check` clean inside `apps/miscellany`
- [ ] `npx eslint .` reports 0 errors
- [ ] `npx vitest run` all green with 100% lines/functions/branches/statements (islands + data instrumented; `.astro` files excluded per docs/verification.md)
- [ ] Build-output test asserts the exported HTML: section order, landmarks, island markup (`<astro-island client="load">` × 3), picsum/Google Fonts placeholders, Component Dock footer link
- [ ] `npm run build` succeeds and produces `apps/miscellany/dist/`
- [ ] Section order matches the reference 1:1; brand tokens (#F6490D, #F7AF1D, Roboto, white card overlap -3em) used via `@theme`
- [ ] No design-site assets copied (picsum seeds `miscellany-<n>`, Google Fonts links, lucide icons only)
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — site name "Miscellany", section links, Blog dropdown, dark-mode toggle (island)
- [ ] Hero slider — 4 slides with meta line (category/date/"By Rich") and bold headline (island)
- [ ] Blog grid — photo, uppercase meta line, bold 28px title, excerpt; mixed rows; overlap box
- [ ] Photo slider card cycles photos with wrapping controls (island); video card shows the 90px white play button
- [ ] Pagination — page numbers 1–4 with prev/next arrows, current page highlighted
- [ ] Instagram strip — heading "Instagram" + eight square tiles with plus hover
- [ ] Footer — Navigational / Recent Post / Archive / Tags columns + copyright
- [ ] Page composition — banner/main/contentinfo landmarks, title "Miscellany — Blog Template"
