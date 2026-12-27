# Template: Feature (Blog Template)

## Purpose

Feature is a single-page editorial blog template in the
free-astro-templates monorepo. It is the Astro recreation of the React
`apps/feature` port of the free "Article" design (see TEMPLATES.md — Blog
line 243, the first unchecked item; the source appears exactly once),
built under a different name with the monorepo stack: Astro (static
output) + React islands + Tailwind CSS 4 + TypeScript.

The original is a clean, editorial lifestyle blog by an author persona
("Steph"): a **top navbar** with a cursive script logo ("Feature." in
Grand Hotel) and an uppercase, letter-spaced menu (Home active in orange,
Blog with a hover/focus dropdown of 4 real-estate links, Lifestyle,
Travels, Gallery, About Me — menu hidden on mobile) plus a dark-mode
toggle; a full-width **hero slider** (4 slides, each a full-bleed photo
with a faint black overlay and a white text block bottom-left: an orange
60px square badge with a Fira Sans number, a Lora 28px title and an
orange uppercase date); then a two-column body — **left content column
(2fr)** with 4 blog entries (category row, italic title, media, share
rail, meta row, drop-cap body) and a square-edge pagination bar, **right
sidebar (1fr)** with search, About Me, Recent Post, Categories, Video
Post, Tags, Gallery, Blockquote, Paragraph and a newsletter subscribe
block; then an **Instagram strip** (8 square tiles) and a light-grey
**3-column footer** with a copyright bar; a floating back-to-top button
sits above it all. Signature look: white/`#fafafa` surfaces, **Grand
Hotel** script logo, **Lora** serif headings (italic post titles),**
Open Sans** body, and a bright orange accent **`#F6490D`** on links, the
active nav item, the slider number badge, category text, pagination
active page, buttons and the sidebar heading underline. The recreation
keeps the reference's content kinds but writes distinct sidebar Recent
Post titles and sequential hero badge numbers 1–4.

## Design reference (replication findings)

- **Primary reference:** the React repo's `free-react-templates/apps/feature`
  — it already implemented this design faithfully (section order, copy,
  colors, fonts, responsive behaviour), ported here section-for-section
  into `.astro` bands + six React islands. Its spec
  (`openspec/specs/template-feature/spec.md`) records the original's
  analyzed DOM and stylesheet in detail; this spec inherits those findings.
- **Original:** the free "Article" Bootstrap 3 personal / editorial blog
  template (source: https://colorlib.com/wp/template/article/). New name:
  **feature** (an editorial "feature article" concept; assigned name
  reused 1:1 from the React pipeline — ColorLib "Article" → `apps/feature`).
- **Live preview / screenshot:** `https://preview.colorlib.com/theme/article/`
  and the TEMPLATES.md screenshot (`article-free-template.jpg`) confirm the
  navbar + full-width hero + two-column blog/sidebar layout on white with
  bright orange accents.
- **Section order (1:1):** navbar (logo + uppercase menu + Blog dropdown +
  dark toggle) → hero slider (4 slides + prev/next + numbered dots) →
  blog container (4 blog entries → pagination | sidebar: search → About
  Me → Recent Post → Categories → Video Post → Tags → Gallery →
  Blockquote → Paragraph → Subscribe) → Instagram strip → footer
  (Navigational → Recent Post → Tags → copyright) → back-to-top.
- **Island split (this Astro port):** six `client:load` islands —
  Navbar (dark flip + Blog dropdown), HeroSlider (carousel), GalleryCarousel
  (entry 1's two-image carousel), Pagination (active page state),
  Subscribe (newsletter validation) and BackToTop (scroll listener).
  BlogList, Sidebar, InstagramStrip and Footer are static `.astro`
  (hover states are pure CSS; the reference wires no other JS). The
  static export ships the reference's default state: light theme (no
  `dark` class on `<html>`), slide 1 visible, page 1 active, dropdown
  closed, back-to-top hidden, both forms untouched.

## Design tokens (extracted from the reference stylesheet)

- Fonts (ONE Google Fonts `<link>`): **Grand Hotel** — logo ONLY
  (40px); **Lora** — all headings + italic post titles (28px) + sidebar
  headings (20px italic) + blockquotes; **Open Sans** — body + nav menu
  (12px uppercase, letter-spacing 0.16em); **Fira Sans** — hero number
  badges.
- Brand: `--color-brand-400: #f75b26` (hover), `--color-brand-500:
  #f6490d` (links, active nav, badges, pagination active, buttons,
  sidebar underline), `--color-brand-600: #dd3f08` (hover), gold accent
  `--color-gold-400: #f7af1d` (hero Sparkle icon).
- Ink: body `--color-ink-body: #333333`, headings `--color-ink-heading:
  #4d4d4d`, nav `--color-ink-soft: rgba(0,0,0,0.7)`, meta
  `--color-meta-500: #808080`.
- Surfaces/borders: `--color-card-100: #fafafa` (blog cards, search,
  recent posts), `--color-footer-100: #f6f6f6`, `--color-line-300:
  #e6e6e6` (entry dividers), `--color-line-dash: #d9d9d9` (category
  dividers), `--color-line-page: #b3b3b3` (pagination borders).
- Fonts as tokens: `--font-display: 'Grand Hotel'`, `--font-serif:
  'Lora'`, `--font-sans: 'Open Sans'`, `--font-numeral: 'Fira Sans'`.
- Class-based dark mode is REAL here (the Navbar island toggles `.dark`
  on `<html>`), so `@custom-variant dark (&:where(.dark, .dark *))` is
  declared and the `dark:` variants throughout the reference markup are
  kept; the export still ships light.

## Requirements

### Requirement: Navbar

The system SHALL render a top navbar with the script logo, the
uppercase menu and a dark-mode toggle.

#### Scenario: Logo and menu

- **GIVEN** the Feature page is rendered on a desktop viewport
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the wordmark "Feature." in Grand Hotel cursive
  (40px, black) with an orange period
- **AND** a right-aligned uppercase menu (12px, letter-spacing 0.16em)
  with: Home (active — orange with an underline), Blog (dropdown),
  Lifestyle, Travels, Gallery, About Me
- **AND** the navbar SHALL sit on a white bar with a `#e6e6e6` bottom
  border

#### Scenario: Blog dropdown

- **GIVEN** the menu is displayed
- **WHEN** "Blog" is hovered or focused
- **THEN** a dropdown SHALL appear with four links (Commercial,
  Apartment, House, Building) on a white card with a soft shadow
- **AND** the button SHALL carry `aria-expanded` reflecting the state,
  closing again on mouse-leave or on blur to a target outside the
  dropdown

#### Scenario: Dark-mode toggle

- **GIVEN** the navbar is displayed
- **WHEN** the toggle button (aria-label "Toggle dark mode") is clicked
- **THEN** the `.dark` class SHALL toggle on `<html>` and the icon SHALL
  swap Moon ⇄ Sun
- **AND** unmounting SHALL remove the class (no residue)

#### Scenario: Mobile nav

- **GIVEN** a narrow viewport (≤1024px)
- **WHEN** the page is rendered
- **THEN** the menu SHALL be hidden (the source has no hamburger —
  match that; logo and toggle stay)

### Requirement: Hero slider

The system SHALL render a full-width hero slider with four slides, each
with a numbered text block.

#### Scenario: Slide layout

- **GIVEN** the hero slider is displayed
- **WHEN** a slide is inspected
- **THEN** it SHALL show a full-bleed photo (650px tall) with a faint
  `rgba(0,0,0,0.1)` overlay
- **AND** a text block bottom-left with: an orange 60×60 square badge
  containing a white Fira Sans number, a Lora 28px black title
  (padding-left 5rem), and an orange uppercase date (letter-spacing
  0.28em) preceded by a gold Sparkle icon

#### Scenario: Slide numbers

- **GIVEN** all four slides are rendered
- **WHEN** the badges are inspected
- **THEN** they SHALL show sequential numbers 1–4 with four DISTINCT
  titles and the same date (January 20, 2017)

#### Scenario: Slider controls

- **GIVEN** the hero slider is displayed
- **WHEN** its controls are inspected
- **THEN** it SHALL provide Previous/Next buttons (aria-labels) and a
  numbered indicator list 1–4 where the active item is marked
  `aria-current`
- **AND** clicking a control SHALL switch the visible slide, wrapping
  in both directions

### Requirement: Blog entries

The system SHALL render four blog entries in the left content column,
each with a `#fafafa` card (category row, title, media, share rail, meta
row, article body and Continue Reading link).

#### Scenario: Entry card

- **GIVEN** the blog list is displayed
- **WHEN** an entry is inspected
- **THEN** it SHALL show, inside a `#fafafa` card: an uppercase orange
  category row (Lora 13px, letter-spacing 0.3em, two links separated by
  " | "), a centered 28px italic Lora title, the media area, a centered
  meta row (calendar date | user "By Stephy" | message-circle "5
  Comments" — 13px uppercase Lora, gray), the article body and an
  italic "Continue Reading" link
- **AND** entries SHALL be separated by a `1px solid #e6e6e6` bottom
  border (last entry none)

#### Scenario: Media variants

- **GIVEN** the four entries are rendered
- **WHEN** their media areas are inspected
- **THEN** entry 1 SHALL have a two-image gallery carousel (400px) with
  prev/next round controls that wrap around
- **AND** entries 2–3 SHALL have a single 400px cover image
- **AND** entry 4 SHALL be a video placeholder (400px, 300px mobile)
  with a `rgba(0,0,0,0.5)` overlay and a centered 90×90 orange play
  button

#### Scenario: Share rail

- **GIVEN** an entry's media area is displayed
- **WHEN** the left edge is inspected on a ≥768px viewport
- **THEN** a vertical share rail SHALL sit left of the card with a
  Share icon and Facebook/Twitter/Google links (each an accessible
  link); it SHALL be hidden on mobile

#### Scenario: Article body

- **GIVEN** an entry's description is displayed
- **WHEN** the body is inspected
- **THEN** entry 1 SHALL start with a paragraph whose first letter is a
  large Georgia drop cap (110px, floated left), include an italic
  blockquote, a numbered list and a bulleted list
- **AND** the other entries SHALL use the short body paragraph
- **AND** every entry SHALL end with the "Continue Reading" link

### Requirement: Pagination

The system SHALL render a square-edge pagination bar below the blog
list.

#### Scenario: Pages

- **GIVEN** the pagination bar is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show « (disabled on page 1), pages 1–4, and »
  (disabled on page 4) as square items (`border-radius: 2px`, `1px
  solid #b3b3b3`)
- **AND** page 1 SHALL be active — orange background, white text — and
  clicking a page or arrow SHALL move the active page within 1–4

### Requirement: Sidebar

The system SHALL render the right widget sidebar with search, About Me,
Recent Post, Categories, Video Post, Tags, Gallery, Blockquote,
Paragraph and Subscribe blocks.

#### Scenario: Search

- **GIVEN** the sidebar is displayed
- **WHEN** the top block is inspected
- **THEN** it SHALL be a `#fafafa` box with a text input (placeholder
  "Enter any key to search...") and an orange square search button at
  its right

#### Scenario: About Me

- **GIVEN** the About Me block is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show a centered italic Lora heading with a 50×2px
  orange underline bar below it, a 350px cover photo, an intro
  paragraph naming Steph, and four orange social links (Facebook,
  Twitter, Instagram, Google)

#### Scenario: Recent Post

- **GIVEN** the Recent Post block is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show FOUR entries, each a `#fafafa` card with a
  120×100 cover thumbnail, an italic 19px Lora title link and a 13px
  gray date with calendar icon
- **AND** the four titles SHALL be distinct

#### Scenario: Categories and Video Post

- **GIVEN** the Categories block is displayed
- **WHEN** it is inspected
- **THEN** it SHALL list Blog, Lifestyle, Travel, Fashion as links with
  a folder icon and dashed `#d9d9d9` dividers
- **AND** the Video Post block SHALL show a 250px cover image with a
  centered play button and dark overlay

#### Scenario: Tags and Gallery

- **GIVEN** the Tags block is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show 19 uppercase tag links (Modeling, Fashion,
  Life, Blog, Workout, Vacation, Travel, Exercise, Health, News, Model,
  Women, Animals, Nature, Art, Sea, Ocean, Office, Home) with tag icons
- **AND** the Gallery block SHALL show eight cover-image tiles (half
  width × 170px) with a dark hover overlay and search icon

#### Scenario: Blockquote, Paragraph and Subscribe

- **GIVEN** the lower widgets are displayed
- **WHEN** they are inspected
- **THEN** the Blockquote widget SHALL show an italic quotation and the
  Paragraph widget a paragraph, each under a centered italic heading
- **AND** the Subscribe block SHALL show an email input (placeholder
  "Enter your email") and an orange pill Subscribe button
- **AND** submitting an invalid email SHALL show a `role="alert"` error
  with `aria-invalid` on the input; a valid email SHALL swap in a
  `role="status"` thank-you

### Requirement: Instagram strip

The system SHALL render an Instagram strip with eight square tiles
above the footer.

#### Scenario: Tiles

- **GIVEN** the Instagram strip is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show a centered uppercase "Instagram" heading and
  eight cover-image tiles (200px tall, responsive 2/4/8 columns) with a
  hover overlay

### Requirement: Footer

The system SHALL render a light-grey three-column footer with a
copyright bar.

#### Scenario: Columns

- **GIVEN** the footer is displayed
- **WHEN** it is inspected
- **THEN** it SHALL be on a `#f6f6f6` background with three columns:
  Navigational (Home, About Me, Blog, Travel, Lifestyle, Fashion,
  Health), Recent Post (4 date + italic-title entries), and Tags (the
  19-tag cloud)
- **AND** the copyright bar SHALL read "Copyright © <year> All rights
  reserved | Made with ♥ by" followed by the Component Dock credit

### Requirement: Back-to-top

The system SHALL provide a back-to-top button that appears after
scrolling.

#### Scenario: Scroll to top

- **GIVEN** the page is scrolled past 400px
- **WHEN** the back-to-top button is clicked
- **THEN** the page SHALL scroll smoothly to the top
- **AND** below the threshold the button SHALL not render

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer. The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: Static export and island split

The template SHALL export as a static Astro site whose interactive
surface is carried by exactly six React islands, all `client:load`:
Navbar, HeroSlider, GalleryCarousel, Pagination, Subscribe and
BackToTop. Everything else SHALL ship as zero-JS `.astro` markup.

#### Scenario: Island inventory

- **GIVEN** the built `dist/index.html` is inspected
- **WHEN** the astro-island elements are counted
- **THEN** there SHALL be exactly six, all `client="load"`, none taking
  props
- **AND** the SSR defaults SHALL be: light theme (no `dark` class),
  dropdown closed, slide 1 active, page 1 current, forms untouched,
  back-to-top absent

#### Scenario: No JS on static bands

- **GIVEN** the blog list, sidebar widgets, Instagram strip and footer
- **WHEN** they are inspected in the export
- **THEN** they SHALL contain no inline event handlers or scripts of
  their own (hover effects are CSS only)

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/feature/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/feature/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec.
- [x] `npx astro check` reports 0 errors / 0 warnings / 0 hints for
      `apps/feature`.
- [x] `npx eslint .` exits 0 with no diagnostics.
- [x] 100% Vitest coverage on `apps/feature` island/unit code
      (lines/functions/branches/statements); `.astro` files excluded by
      the coverage tool and verified by `astro check` + the build-output
      test.
- [x] `npm run build` succeeds and `dist/index.html` carries the
      required sections, copy and footer credit (build-output test).
- [x] App renders all bands 1:1 in the order above (navbar → hero
      slider → blog entries + pagination | sidebar → Instagram strip →
      footer → back-to-top).
- [x] Design tokens match the reference: brand `#f6490d` ramp
      (`#f75b26` / `#dd3f08`), gold `#f7af1d`, body `#333333`, headings
      `#4d4d4d`, nav `rgba(0,0,0,0.7)`, meta `#808080`, surfaces
      `#fff`/`#fafafa`/`#f6f6f6`, borders `#e6e6e6`/`#d9d9d9`/`#b3b3b3`;
      Grand Hotel + Lora + Open Sans + Fira Sans in ONE Google Fonts
      link.
- [x] Exactly six `client:load` islands (Navbar, HeroSlider,
      GalleryCarousel, Pagination, Subscribe, BackToTop); BlogList,
      Sidebar, InstagramStrip and Footer static.
- [x] Four distinct sidebar Recent Post titles; hero badges sequential
      1–4; four distinct blog titles.
- [x] Placeholder images use
      `https://picsum.photos/seed/feature-<n>/<w>/<h>`; no assets
      copied.
- [x] Icons are extracted lucide geometry rendered through `Glyph.tsx`
      (islands) and `Icon.astro` (static bands) — no icon package
      ships; brand marks are inline SVG paths in `BrandIcon.astro`.
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
- [x] Commit text records: source template (Article), preview URL,
      design tokens used, what differs (renames, distinct placeholder
      copy, island split, footer credit).
