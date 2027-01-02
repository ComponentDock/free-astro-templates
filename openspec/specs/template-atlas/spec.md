# Template: Atlas (Blog & Magazine Template)

## Purpose

Atlas is a blog & magazine home-page template in the free-astro-templates
monorepo. It is an Astro recreation of the free "World" website template
design (see TEMPLATES.md — appears 3×: lines 299, 540, 2305; all three
rows point to the same source, one app covers all; verified with
`grep -c 'wp/template/world/'` = 3), built under a different name with
the monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript,
with React islands only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "World" — Blog & Magazine Template (`<title>World -
  Blog &amp; Magazine Template</title>`). A magazine/news one-pager: fixed
  navbar (logo image + Home / Pages dropdown / Gadgets / Lifestyle / Video /
  Contact + search trigger) over a full-width 600px hero photo slider with a
  70% black overlay; an absolutely-positioned "numbered posts" strip over the
  hero bottom (circular 1-2-3-4 badges + post titles); a white content area
  with TWO tabbed category sections ("Don't Miss" and "What's Trending", 9
  tabs each: All, Style hunter, Vogue, Health & Fitness, Travel, Gadgets,
  Sports, Politices, Features) where each pane mixes a featured post with a
  stack of small thumb+title rows; a 4-widget sidebar (About World, Top
  Stories, Stay Connected social circles, Today's Pick); a 3-card row, a
  "Latest Articles" / "Most Popular Videos" split, a pill "Load More" button,
  and a dark #161616 footer (brand + copyright, 2-column menu, Subscribe
  form). Source: https://colorlib.com/wp/template/world/.
- **Primary reference:** the finished React recreation in
  `free-react-templates/apps/atlas` (same assigned name, same copy, same
  measured tokens), ported section-for-section.
- **Secondary reference:** live preview https://preview.colorlib.com/theme/world/
  and the screenshot in TEMPLATES.md (`world-free-template-1.jpg`,
  1200×946) — "WORLD" logo white uppercase top-left over a dark city-skyline
  night photo hero; white nav links (Home, Pages ▾, Gadgets ▾, Lifestyle,
  Video, Contact) + magnifier icon; hero shows 3 numbered circles (1, 2, 3;
  the active one filled in the blue accent) with a van Gogh headline snippet;
  a circular scroll-down arrow sits bottom-right of the hero; below, a white
  content section titled "Don't Miss" with tabs (All active with a blue
  underline) — a large highway photo card with a blue "TRAVEL" chip and two
  stacked abstract-art thumb+title rows; sidebar widgets "About World"
  (paragraph) and "Top Stories" (cut off). Clean modern sans-serif design,
  single pure-blue #0000ff accent on white/grays. Matches the live DOM 1:1
  (DOM is the reference — e.g. it has 4 numbered posts, not 3; 9 tabs, not 7;
  no scroll-down button in the DOM).
- **Section order (1:1):** Header (fixed, top margin 20px, z-index 300;
  55px navbar with a 1px white bottom border, white uppercase text logo
  "ATLAS" left → Home (current), Pages dropdown (Home, Catagory, Single
  Blog, Regular Page), Gadgets, Lifestyle, Video, Contact in 500-weight
  white nav links → search trigger opens a full-screen overlay with a text
  input placeholder "Search something..." + close button; white hamburger on
  narrow viewports) → Hero (`section` full-width ~600px tall (450px lg /
  400px md) with a rgba(0,0,0,0.7) overlay; 2 pure-imagery background-image
  slides with prev/next arrows + dot indicators) → Hero post strip
  (absolute bottom 40px over the hero, 4 × numbered posts — 55px circular
  badge (5px solid #8d8d8d border, radius 50%, Ubuntu 700 24px) + 14px 700
  title; active slide gets the blue accent border + white title; the strip
  auto-advances and is navigable) → Main content (white, 100px top/bottom
  padding) →
  1. "Don't Miss" tabbed section: title (Ubuntu 700 18px black) + 9 tabs
     (All, Style hunter, Vogue, Health & Fitness, Travel, Gadgets, Sports,
     Politices, Features); tab bar bottom border 2px #f1f1f1; active tab
     black with a 2px #0000ff underline (shadow 0 2px 10px
     rgba(0,0,0,0.15)). Each pane: featured post card left (thumbnail +
     category chip + 18px headline + excerpt + author/date meta, card
     shadow 0 2px 8px rgba(0,0,0,0.15)) + 4 stacked small rows right
     (97px thumb + 14px 700 title + meta).
  2. "What's Trending" tabbed section (50px top margin): same 9 tab
     labels; each pane: 2 columns × 4 stacked small rows, then a
     horizontally sliding row (carousel) of post groups of 4 with
     prev/next controls.
  3. Sidebar (right): 4 widgets separated by 2px #f1f1f1 bottom borders —
     "About World" (paragraph), "Top Stories" (5 small posts, 70px widget
     thumb), "Stay Connected" (6 circular 36px social icon buttons, 1px
     #f1f1f1 border), "Today's Pick" (one shadowless featured post).
  4. Three post-style-3 cards (thumbnail under a 0.5 black overlay with
     centered chip + white 18px headline + meta), responsive 3/2/1 grid.
  5. "Latest Articles" (4 horizontal rows, 200×140 thumb + excerpt) /
     "Most Popular Videos" (2 post cards with category chip) split.
  6. Pill "Load More" button, centered, 50px top margin, blue #0000ff bg +
     white text.
  7. Footer (bg #161616, 70px top/bottom padding): white logo + copyright
     line → 6-link flex menu (Home, Fashion, Lifestyle, Contact, Gadgets,
     Video) → "Subscribe" heading + form (email input 35px, transparent,
     1px #959595 bottom border, placeholder "Enter your mail" + arrow
     submit; success state swaps the form) → Component Dock credit.
- **Design tokens extracted from the reference stylesheet (measured):**
  - Brand blue: **#0000ff** — pill buttons, active-tab underline, chip text
    + hover fill, link hover.
  - Footer dark: **#161616** — footer background.
  - Ink: **#000000** — headings, section titles, active tab.
  - Text gray: **#8d8d8d** — muted text, number-badge borders, footer links.
  - Divider gray: **#f1f1f1** — 2px section/meta/tab borders, social circle
    borders.
  - Border gray: **#d7d7d7** — outlined button border.
  - Input gray: **#959595** — footer subscribe input text/placeholder +
    bottom border.
  - Paper: **#ffffff** — page/section background, chip backgrounds.
  - Hero overlay: **rgba(0,0,0,0.7)**; card overlay: rgba(0,0,0,0.5);
    card shadow: **0 2px 8px rgba(0,0,0,0.15)**.
  - Fonts: headings/UI **"Ubuntu"** (300/400/500/700); body **"Work Sans"**
    (300–700) — loaded via ONE Google Fonts link in `index.astro`.
  - Buttons: pill (radius 50px), height 35px, padding 0 25px, 14px.
  - Chips: height 20px, uppercase 10px, weight 500, letter-spacing 0.75px.
  - Number badges: 55×55px, radius 50%, 5px solid #8d8d8d border.
- **Recreation decisions:** all photos → seeded picsum
  (`https://picsum.photos/seed/atlas-<n>/<w>/<h>`): hero slides atlas-1..2,
  posts atlas-3..20, sidebar/cards/videos atlas-21..35, hero strip
  atlas-36..39; icons → lucide-react (Search, X, Menu, ChevronLeft,
  ChevronRight, ArrowRight); social brand icons → inline SVG; fonts Ubuntu +
  Work Sans via Google Fonts `<link>`; logo → bold white uppercase text
  "ATLAS" (Ubuntu 700). **Astro split:** static sections (sidebar, cards
  row, latest articles/videos, footer) are `.astro` components with zero JS;
  React islands (`client:load`) only where behaviour is required — Navbar
  (dropdown + mobile menu + search overlay), HeroSlider (slide index),
  HeroPostStrip (auto-advance + nav), CategoryTabs ×2 (tab state + trending
  carousel), SubscribeForm (submit → success). Presentational pieces needed
  by BOTH the static sections and the islands exist in two forms:
  `.astro` (static) and `.tsx` (island subtree) — same markup, same
  classes. Tokens #0000ff / #161616 / #8d8d8d / #f1f1f1 / #d7d7d7 /
  #959595 / #000 / #fff + rgba(0,0,0,0.7) in `@theme`. The screenshot's
  bottom-right circular scroll-down arrow is NOT in the live DOM — skipped.

Atlas lives in `apps/atlas` and uses `cn()` from `packages/ui` in island
code.

## Requirements

### Requirement: Header

The system SHALL render a fixed transparent header over the hero with a logo,
a navbar with a dropdown, and a search trigger that opens a search overlay.

#### Scenario: Header content

- **GIVEN** the Atlas page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL be fixed at the top with a 20px top offset, a
  55px-tall navbar with a 1px white bottom border, the logo on the left and
  the search trigger on the right
- **AND** the logo SHALL read "ATLAS" in bold white uppercase Ubuntu
- **AND** the nav SHALL show Home (current), Pages (dropdown), Gadgets,
  Lifestyle, Video, and Contact in 500-weight Ubuntu with white hover
- **AND** the Pages dropdown SHALL contain Home, Catagory, Single Blog, and
  Regular Page
- **AND** a white hamburger toggler SHALL be available on narrow viewports

#### Scenario: Search overlay

- **GIVEN** the header is rendered
- **WHEN** the user activates the search trigger
- **THEN** a search overlay SHALL appear with a text input (placeholder
  "Search something...") and a close control
- **AND** the user SHALL be able to close the overlay again

### Requirement: Hero slider

The system SHALL render a full-width hero photo slider with a dark overlay
and a numbered-posts strip over its bottom edge.

#### Scenario: Hero slides

- **GIVEN** the hero is rendered
- **WHEN** the page loads
- **THEN** the hero SHALL show a full-width background-image slide ~600px
  tall (450px on desktop, 400px on mobile) with a rgba(0,0,0,0.7) overlay
- **AND** the slider SHALL contain two slides with prev/next and/or dot
  controls

#### Scenario: Numbered posts strip

- **GIVEN** the hero is rendered
- **WHEN** the page loads
- **THEN** a strip of four numbered post slides SHALL sit at the bottom of
  the hero, each with a 55px circular number badge (5px solid #8d8d8d
  border, radius 50%) and a 14px 700 post title link
- **AND** the strip SHALL auto-advance and/or be navigable

### Requirement: Don't Miss tabs

The system SHALL render the first tabbed category section ("Don't Miss")
with a featured post and a stack of small posts per tab.

#### Scenario: Tab bar

- **GIVEN** the "Don't Miss" section is rendered
- **WHEN** the page loads
- **THEN** the section SHALL show the title "Don't Miss" (Ubuntu 700 18px
  black) followed by nine tabs: All, Style hunter, Vogue, Health & Fitness,
  Travel, Gadgets, Sports, Politices, Features
- **AND** the active tab SHALL be black with a 2px #0000ff underline
- **AND** switching tabs SHALL swap the pane content

#### Scenario: Tab pane layout

- **GIVEN** a tab pane is visible
- **WHEN** the page loads
- **THEN** the pane SHALL show a featured post card (thumbnail, category
  chip, 18px headline, excerpt, and an author/date meta row) on the left
  half
- **AND** the pane SHALL show four stacked small posts on the right half,
  each with a 97px thumbnail, a title, and meta

### Requirement: What's Trending tabs

The system SHALL render the second tabbed category section ("What's
Trending") with two post columns and a sliding row of posts per tab.

#### Scenario: Trending tab bar

- **GIVEN** the "What's Trending" section is rendered
- **WHEN** the page loads
- **THEN** the section SHALL show the title "What's Trending" (50px top
  margin) with the same nine tab labels as "Don't Miss"
- **AND** the active tab SHALL carry the same 2px #0000ff underline style

#### Scenario: Trending pane layout

- **GIVEN** a trending tab pane is visible
- **WHEN** the page loads
- **THEN** the pane SHALL show two columns of stacked small posts (97px
  thumbnail + title + meta)
- **AND** below them a horizontally sliding row (carousel) of post groups
  SHALL be navigable with prev/next controls

### Requirement: Sidebar widgets

The system SHALL render a right sidebar with About, Top Stories, Stay
Connected, and Today's Pick widgets.

#### Scenario: Widget list

- **GIVEN** the sidebar is rendered
- **WHEN** the page loads
- **THEN** the sidebar SHALL show four widgets separated by 2px #f1f1f1
  bottom borders, each headed by an Ubuntu 700 18px black title with a 2px
  #f1f1f1 underline and 30px left padding
- **AND** the "About World" widget SHALL show a paragraph of copy
- **AND** the "Top Stories" widget SHALL list five small posts (97px
  thumbnail + title + meta)
- **AND** the "Stay Connected" widget SHALL show six circular 36px social
  icon buttons (1px #f1f1f1 border, radius 50%)
- **AND** the "Today's Pick" widget SHALL show one large post (thumbnail +
  headline + meta)

### Requirement: Featured cards row

The system SHALL render a row of three post cards below the sidebar section.

#### Scenario: Post-style-3 cards

- **GIVEN** the cards row is rendered
- **WHEN** the page loads
- **THEN** three cards SHALL be laid out in a responsive 3-column grid (2 on
  tablet, 1 on mobile), each with a thumbnail and a content row holding a
  category chip (white bg, #0000ff text, hover invert) and a meta row

### Requirement: Latest articles and videos

The system SHALL render a Latest Articles column and a Most Popular Videos
column.

#### Scenario: Latest Articles

- **GIVEN** the latest-articles section is rendered
- **WHEN** the page loads
- **THEN** the left column SHALL show the title "Latest Articles" (2px
  #f1f1f1 bottom border) followed by four horizontal post rows (thumbnail +
  content + meta)

#### Scenario: Most Popular Videos

- **GIVEN** the latest-articles section is rendered
- **WHEN** the page loads
- **THEN** the right column SHALL show the title "Most Popular Videos"
  followed by two post cards, each with a thumbnail, a category chip, and a
  content + meta block

### Requirement: Load more

The system SHALL render a centered "Load More" button below the content.

#### Scenario: Load more button

- **GIVEN** the content sections are rendered
- **WHEN** the page loads
- **THEN** a pill "Load More" button SHALL be centered below the latest
  articles with a 50px top margin, blue #0000ff background and white text

### Requirement: Footer

The system SHALL render a dark footer with brand + copyright, a link menu,
and a subscribe form.

#### Scenario: Footer content

- **GIVEN** the footer is rendered
- **WHEN** the page loads
- **THEN** the footer SHALL have a #161616 background with 70px top/bottom
  padding
- **AND** the first column SHALL show the white logo and the copyright line
  "Copyright © <year> All rights reserved" (paraphrased)
- **AND** the second column SHALL show a flex menu of six links (Home,
  Fashion, Lifestyle, Contact, Gadgets, Video) at 33.3% width each
- **AND** the third column SHALL show a white "Subscribe" heading and a form
  with an email input (35px, transparent, 1px #959595 bottom border,
  placeholder "Enter your mail") and an arrow submit button that swaps the
  form for a success message

### Requirement: Page composition

The system SHALL compose all sections in a single page with proper landmarks
and a document title.

#### Scenario: Full page render

- **GIVEN** the Atlas page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header in the banner landmark, the
  hero, tabs sections, sidebar, cards row, latest-articles section, and load
  more button in the main landmark, and the footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Atlas — Blog & Magazine Template"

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
`apps/atlas/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/atlas/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npm run spec:validate` passes for
      `openspec/specs/template-atlas`
- [x] `npx astro check` clean inside `apps/atlas`
- [x] `npx eslint .` reports 0 errors
- [x] `npx vitest run` all green with 100% lines/functions/branches/
      statements (islands + data instrumented; `.astro` files excluded
      per docs/verification.md)
- [x] Build-output test asserts the exported HTML: section order,
      landmarks, the `<astro-island client="load">` mounts (Navbar,
      HeroSlider, HeroPostStrip, CategoryTabs ×2, SubscribeForm),
      collapsed SSR state (dropdown/mobile/search/tabs/form), picsum
      images, Google Fonts link, Component Dock footer link
- [x] `npm run build` succeeds and produces `apps/atlas/dist/`
- [x] Section order matches the reference 1:1: fixed header over the
      hero slider + numbered posts strip → Don't Miss tabs → What's
      Trending tabs → sidebar → cards row → latest articles/videos →
      Load More → dark footer
- [x] Blue #0000ff + footer #161616 + muted #8d8d8d + divider #f1f1f1 +
      border #d7d7d7 + input #959595 in `@theme`; Ubuntu + Work Sans
      loaded via ONE Google Fonts link
- [x] No ColorLib assets copied (picsum seeds `atlas-<n>`, Google Fonts
      link, lucide icons + inline SVG brand icons only)
- [x] Two tab groups ("Don't Miss" + "What's Trending") implemented with
      client-side state; panes share one post dataset
- [x] Hero slider + hero-post strip + trending slider implemented as
      state-based carousels (fake timers in tests where needed)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and the
      PR
