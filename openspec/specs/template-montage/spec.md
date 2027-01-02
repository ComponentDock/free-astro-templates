# Template: Montage (Video Magazine Template)

## Purpose

Montage is a single-page video & magazine landing template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Videomag" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with React islands only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Videomag" — HTML template for video & magazine
  (source: https://colorlib.com/wp/template/videomag/).
- **Primary reference:** the finished React recreation in
  `free-react-templates/apps/montage` (same assigned name, same copy,
  same measured tokens), ported section-for-section.
- **Secondary reference:** live preview
  https://preview.colorlib.com/theme/videomag/ and the screenshot in
  TEMPLATES.md (`videomag-free-template.jpg`, 1200×946): bright pink
  (#ff1662) top header with "Video Mag" logo (play icon) on the left and
  an "ADD BANNER" placeholder on the right; below it a dark charcoal
  navbar strip (Home highlighted pink, Videos, Pages ▾, Features ▾,
  Music, Contact, with a search field on the far right). Hero is a
  masonry-style grid: one large featured video card on the left
  (river-bend photo, centered semi-transparent play button, "FEATURED"
  tag, title "Watch a tiny cat taking a bath", author James Smith, date
  July 21 2018, comment/view icons) and three stacked/split cards on the
  right ("Spain: Take a virtual tour", "5 Tips to create your garden",
  "10 Movies you need to see" — all tagged FEATURED). Below the grid a
  white section with tab navigation (LATEST / TOP VIEWED / SEE ALL
  VIDEOS) and carousel arrows. Content background stark white; pink
  accent on header, active nav, tags and buttons; footer not visible in
  the shot.
- **Section order (1:1):** Top header (`div.top-header-area`:
  `.logo-area` logo + `.top-add-area` ad banner) → navbar
  (`nav.classy-navbar` id `videomagNav`, with `#topSearch` search input
  in `.top-search-area`) → hero grid (`div.hero-area`: four
  `.single-welcome-post.bg-img.item1..item4` featured cards) → tabs +
  carousels (`div.video-mag-tabs-area`: `.tab-content` with three
  `.tab-pane` — Latest / Top Viewed / See All Videos — each an
  `owl-carousel` of `.single-blog-post.style2` cards) → travel videos
  (`section.travel-videos-area`: featured + `.single-blog-post.style3`
  rows with `.post-meta` spread) → small videos
  (`section.small-videos-area`: three category columns — vertical
  featured card + horizontal `.style4.d-flex` thumb-left rows) → big ad
  (`div.big-add-area` banner) → footer (`footer.footer-area`: widget
  columns "Usefull Links" / "About Us" / "Video Categories", social
  links, copywrite bar).
- **Design tokens extracted from the preview CSS (`style.css`):**
  - Brand accent: **#FF1662** (hot pink) — top header background,
    active nav link, FEATURED tags, hover states; use in `@theme` as
    `--color-brand`.
  - Secondary accent: **#E10735** (deeper red-pink, hover states).
  - Dark surfaces: **#282828** (navbar), **#312E2E** (nav links /
    dropdown panel), **#1F1C1C** (footer background), **#565151**
    (video-category bar).
  - Light surface: **#EDF1F4** (hero-area background), **#FFFFFF**
    (content background, card surfaces).
  - Text/muted: **#6A6A6A** (post-meta, footer muted), **#A5A5A5**,
    **#DCDCDC** (borders), **#000000** (headings).
  - Font: **"Montserrat"** (weights 300/400/500/600/700) via Google
    Fonts `<link>`; the reference uses Montserrat for body text too.
  - Hero grid: one large card (700px on lg) left, three stacked split
    cards right, 5px gutters on the light background — a masonry-style
    featured grid.
  - Cards: `.single-blog-post.style2` = image thumb, title,
    `.post-meta` (author / calendar / chat / like icons); `.style4` =
    horizontal thumb-left + content-right rows.
  - Tabs: Bootstrap-style tab panes; carousels via `owl-carousel`
    (recreate as a static grid with prev/next rotation — no owl assets).
  - Footer: bg **#1F1C1C**, widget titles Montserrat 18px #fff, links
    14px #6A6A6A (hover #FF1662), copywrite bar 12px.
- **Recreation decisions:** the top header ad banner becomes a styled
  placeholder box ("ADD BANNER"); nav dropdowns (Pages ▾, Features ▾)
  render as toggleable dropdown menus keeping the same labels (Home,
  Videos, Pages, Features, Music, Contact); the navbar search field is
  a styled input with a submit that clears itself; the tabbed carousels
  are a static grid with prev/next rotation (no owl-carousel); the big
  ad banner is a dashed placeholder box; placeholder images via seeded
  picsum (`picsum.photos/seed/montage-<n>/<w>/<h>`); icons from
  lucide-react in islands and inline SVG in `.astro` markup; fonts via
  Google Fonts `<link>` in `index.astro`; brand #FF1662 in `@theme`; no
  assets copied. The source's attribution line in the footer becomes
  the monorepo's standard Component Dock credit.
- **Astro split (islands vs static):** everything that is pure markup
  ships as `.astro` with zero JS — `Header`, `HeroGrid`, `PostMeta`,
  `TravelVideos`, `SmallVideos`, `AdBanner`, `Footer` (+ `SocialIcon`).
  Exactly TWO React islands ship, both `client:load`: `Navbar` (desktop
  dropdown toggles, mobile menu toggle, search submit) and `VideoTabs`
  (tab selection + prev/next card rotation). `.astro` files are excluded
  from the coverage tool and verified by `astro check` + the
  build-output test (docs/verification.md).

Montage lives in `apps/montage` and uses shared utilities from
`packages/ui` (`cn`).

## Requirements

### Requirement: Top header bar

The system SHALL render a pink top header bar with the site logo on the
left and an ad-banner placeholder on the right.

#### Scenario: Header content

- **GIVEN** the Montage page is rendered
- **WHEN** the page loads
- **THEN** the top header SHALL show the site logo (play icon + wordmark
  "Montage") on the left
- **AND** an ad-banner placeholder box SHALL be visible on the right

#### Scenario: Brand treatment

- **GIVEN** the header bar is displayed
- **WHEN** the user views it
- **THEN** the header background SHALL use the brand pink (#FF1662)

### Requirement: Main navigation bar

The system SHALL render a dark navbar below the header with the menu
items Home, Videos, Pages, Features, Music, Contact and a search input.
The navbar SHALL be a hydrated React island (dropdown and mobile-menu
behaviour).

#### Scenario: Navbar items

- **GIVEN** the page is rendered
- **WHEN** the navbar is displayed
- **THEN** the navbar SHALL show links for Home, Videos, Pages, Features,
  Music and Contact
- **AND** the active link (Home) SHALL be highlighted in the brand pink

#### Scenario: Dropdown menus

- **GIVEN** the navbar is displayed
- **WHEN** the user activates the Pages or Features control
- **THEN** a dropdown menu SHALL open with `aria-expanded="true"`
- **AND** the menu SHALL list Home, Catagory, Video Post, Single Post,
  Contact
- **AND** activating the control again SHALL close the menu

#### Scenario: Search input

- **GIVEN** the navbar is displayed
- **WHEN** the user inspects the right side of the navbar
- **THEN** a search input with placeholder "Search" SHALL be present
- **AND** submitting the search form SHALL clear the input without
  navigating

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small viewport
- **WHEN** the user activates the hamburger control
- **THEN** a mobile nav panel SHALL open with `aria-expanded="true"`
- **AND** the control's aria-label SHALL switch between "Open menu" and
  "Close menu"

#### Scenario: Accessible controls

- **GIVEN** the navbar is displayed
- **WHEN** the user tabs through the page
- **THEN** all nav links and the search input SHALL be keyboard-focusable
- **AND** icon-only controls SHALL have aria-labels

### Requirement: Hero featured grid

The system SHALL render a masonry-style hero grid of featured video
cards on a light background, with one large primary card and several
smaller cards.

#### Scenario: Hero composition

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** the hero SHALL show a light (#EDF1F4) background with a grid
  of featured video cards
- **AND** the first card SHALL be visually larger than the others
- **AND** the primary card SHALL include a play button overlay

#### Scenario: Card content

- **GIVEN** a hero card is displayed
- **WHEN** its content is inspected
- **THEN** each card SHALL show a cover image, a "FEATURED" tag, a video
  title, and post meta (author, date, comments, likes)

#### Scenario: Post meta

- **GIVEN** a hero card is displayed
- **WHEN** the meta row is inspected
- **THEN** the meta SHALL include an author name, a date, a comment
  count and a like count with icons

### Requirement: Tabbed video carousels

The system SHALL render a tabbed section with three tabs (Latest, Top
Viewed, See All Videos), each showing a row of video cards with
prev/next controls. The tabbed section SHALL be a hydrated React island.

#### Scenario: Tabs

- **GIVEN** the tabbed section is displayed
- **WHEN** the page loads
- **THEN** tabs labeled "Latest", "Top Viewed" and "See All Videos"
  SHALL be present
- **AND** the Latest tab SHALL be active by default

#### Scenario: Switching tabs

- **GIVEN** the tabbed section is displayed
- **WHEN** the user activates another tab
- **THEN** the corresponding set of video cards SHALL be displayed
- **AND** the active tab SHALL be visually indicated in the brand pink

#### Scenario: Carousel controls

- **GIVEN** a tab pane is displayed
- **WHEN** the user inspects the pane
- **THEN** prev/next arrow controls SHALL be present that rotate the
  card order
- **AND** each video card SHALL show a thumbnail image, a title and
  post meta

### Requirement: Travel videos section

The system SHALL render a "Travel Videos" section below the tabs with a
featured card and a list of video posts.

#### Scenario: Section heading and content

- **GIVEN** the page is rendered
- **WHEN** the travel videos section is displayed
- **THEN** the section SHALL have a "Travel Videos" heading
- **AND** SHALL show a featured video card plus additional video post
  rows (thumb, title, meta)

### Requirement: Small videos section

The system SHALL render a "small videos" content area with a mix of
vertical cards and horizontal thumbnail-left rows.

#### Scenario: Mixed card layout

- **GIVEN** the small videos section is displayed
- **WHEN** its cards are inspected
- **THEN** the section SHALL contain three category columns (Fashion,
  Technology, July Top), each with a vertical featured card and
  horizontal rows with the thumbnail on the left and content on the right
- **AND** every item SHALL show a title and post meta

### Requirement: Ad banner

The system SHALL render a full-width ad-banner placeholder between the
content sections and the footer.

#### Scenario: Banner placeholder

- **GIVEN** the page is rendered
- **WHEN** the ad-banner region is displayed
- **THEN** a full-width banner placeholder box SHALL be visible with
  ad-like styling

### Requirement: Footer

The system SHALL render a dark footer with widget columns (Useful
Links, About Us, Video Categories), social links and a copyright bar.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL show columns titled "Useful Links",
  "About Us" and "Video Categories"
- **AND** the Useful Links column SHALL contain links such as About us,
  Categories, Testimonials, Contact Us, Jobs, Terms
- **AND** the Video Categories column SHALL list categories such as
  Travel and Games

#### Scenario: Social links

- **GIVEN** the footer is displayed
- **WHEN** the social list is inspected
- **THEN** six social links (Pinterest, Facebook, Twitter, Dribbble,
  Behance, LinkedIn) SHALL be rendered as inline SVG brand marks with
  accessible labels

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom of the footer is inspected
- **THEN** a copyright line SHALL be present with the build-time year
  and an attribution notice

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Montage page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header, navbar, hero grid, tabbed
  carousels, travel videos, small videos, ad banner and footer in that
  order
- **AND** the document title SHALL be "Montage — Video Magazine
  Template"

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
`apps/montage/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit text;
where the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/montage/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npm run spec:validate` passes for `openspec/specs/template-montage`
- [x] `npx astro check` clean inside `apps/montage`
- [x] `npx eslint .` reports 0 errors
- [x] `npx vitest run` all green with 100% lines/functions/branches/statements (islands + data instrumented; `.astro` files excluded per docs/verification.md)
- [x] Build-output test asserts the exported HTML: section order, landmarks, exactly two `<astro-island client="load">` mounts (Navbar + VideoTabs), collapsed dropdown/mobile/tab SSR state, picsum images, Google Fonts link, Component Dock footer link
- [x] `npm run build` succeeds and produces `apps/montage/dist/`
- [x] Section order matches the reference 1:1: top header → navbar → hero grid → tabs/carousels → travel videos → small videos → ad banner → footer
- [x] Brand pink `#FF1662` in `@theme`; Montserrat loaded via Google Fonts `<link>`
- [x] Placeholder images seeded `picsum.photos/seed/montage-<n>/...`; no source assets copied
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navbar island — dropdown toggles, mobile menu, search submit (static markup is `.astro`)
- [x] VideoTabs island — tab selection + prev/next rotation, three tab panes of cards
- [x] Static sections — header, hero grid, travel videos, small videos, ad banner, footer (`.astro`, zero JS)
