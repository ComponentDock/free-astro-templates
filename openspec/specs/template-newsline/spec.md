# Template: Newsline (Blog & Magazine Template)

## Purpose

Newsline is a single-page news & magazine landing template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Vizew" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with React islands only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Vizew" — HTML template for blog & magazine
  (source: https://colorlib.com/wp/template/vizew/).
- **Primary reference:** the finished React recreation in
  `free-react-templates/apps/newsline` (same assigned name, same copy,
  same measured tokens), ported section-for-section.
- **Secondary reference:** live preview
  https://preview.colorlib.com/theme/vizew/ and the screenshot in
  TEMPLATES.md (`vizew-free-template.jpg`, 1200×946): dark news-portal
  design — a black top utility bar with "Breaking News:" + scrolling
  ticker on the left and social icons, search and a Login link on the
  right; below it a bright red (#db4437) main navbar with the "Newsline"
  wordmark (play-triangle inside a white circle, white) on the left and
  uppercase white menu links (Home active with a white underline,
  Archives, Pages ▾, Features ▾, Contact) on the right. The whole page
  background is dark charcoal (#222627). Hero is a split layout: left
  ~2/3 a large featured video card (photo cover, red category tag, big
  white headline, meta icons for comments/views/likes, centered red
  circular play button, dark duration badge bottom right); right ~1/3 a
  dark panel listing 7 recent-video rows (small thumbnail left + title +
  meta right) which act as tabs swapping the featured video. Below the
  hero a centered "Trending Videos" section heading (red underline) over
  a 3-column grid of video cards (thumbnail + duration badge + title +
  meta), then the main two-column content grid (Featured / Sport /
  Business video blocks + Latest News list on the left, widget sidebar
  on the right) and a dark footer.
- **Section order (1:1):** top header (`div.top-header-area`: breaking
  news label + rotating ticker left; social links, search icon, Login
  right) → navbar (`nav` sticky red bar: logo left; Home (active),
  Archives, Pages ▾ (8 sub-links), Features ▾ (8 sub-links), Contact;
  hamburger + mobile panel on small screens) → hero (`div.hero-area`
  row: left ~2/3 featured video card — cover, category tag, headline,
  meta, play overlay, duration badge; right ~1/3 dark playlist of seven
  rows, first active with a red left border) → trending
  (`section.trending-posts-area`: centered "Trending Videos" heading
  with a red-accented divider line + 3-column grid of video cards) →
  main content grid (left column: "Featured Videos" block with large
  cards + prev/next, "Sport Videos" and "Business Videos" blocks with
  prev/next, "Latest News" list rows; right column sidebar: "Latest
  Video", "Hot Channels" with subscribe buttons, "Newsletter" form,
  "Most Viewed Playlist") → footer (`footer.footer-area`, bg #191C1D:
  widget columns "Latest Twister" (tweets), "Sport Videos" (video
  rows), "Our Address" (street/phone/email) + newsletter form + round
  social buttons (facebook #597dca, twitter #1da1f2, google-plus
  #db4437, instagram #a67c52, linkedin #3b5998); copywrite bar with the
  year + attribution; Component Dock credit line).
- **Design tokens extracted from the preview CSS (`style.css`):**
  - Brand accent: **#DB4437** (vivid red) — navbar background, buttons,
    "Breaking News:" label, section-heading underline, active playlist
    left border, footer newsletter submit. Use in `@theme` as
    `--color-brand`.
  - Near-black inks: **#0F1112** (duration badge, button hover),
    **#222627** (page body background).
  - Dark surfaces: **#191C1D** (footer), **#393C3D** (playlist panel,
    ticker borders), **#4D5051** (active playlist row).
  - Text/muted: **#FFFFFF** (titles, nav links), **#A6A6A6** (ticker +
    meta), **#595959** (meta/copyright), **#4E5152** (heading line
    base).
  - Social brand colors: facebook **#597DCA**, twitter **#1DA1F2**,
    google-plus **#DB4437**, instagram **#A67C52**, linkedin
    **#3B5998** (round 40px circle buttons).
  - Font: **"Roboto"** (weights 400/500/700) via Google Fonts `<link>`;
    nav links 700 uppercase white; post titles 700 #fff; meta 12px
    muted.
  - Buttons: `.vizew-btn` — bg #DB4437, min-width 160px, height 50px,
    radius 0, hover #0F1112. `.play-btn` — red circular play overlay on
    video cards. Duration badge: absolute bottom-right, bg #0F1112,
    padding 6px 12px, radius 2px.
  - Section heading: centered h2 700 + divider line 150px × 1px
    #4E5152 with a 60px × 2px #DB4437 accent centered.
  - Cards: horizontal style-2 rows (100px thumb left), full-bleed
    featured video cards, sidebar post rows (thumb mb + title + meta).
- **Recreation decisions:** the hero right-panel tab list becomes a
  clickable playlist that swaps the featured video on the left
  (React island, state-driven tabs — no Bootstrap JS); nav dropdowns
  render as toggleable menus keeping the same labels; the breaking-news
  ticker is a pure-CSS marquee (duplicated track, no ticker plugin);
  owl-carousel blocks become a static card grid with prev/next rotation
  (React island, no owl assets); Hot Channels subscribe buttons toggle
  and the newsletter form clears itself (React island); the newsletter
  forms are non-functional styled inputs; the source site's attribution
  line becomes the monorepo's standard Component Dock credit;
  placeholder images via seeded picsum
  (`picsum.photos/seed/newsline-<n>/<w>/<h>`); icons from lucide-react
  (Play, Search, LogIn, ChevronDown/Left/Right, Menu, X, MessageCircle,
  Eye, ThumbsUp, Mail, MapPin, Phone) and inline-SVG brand marks for the
  social stacks; fonts via Google Fonts `<link>` in `index.astro`;
  brand #DB4437 in `@theme`; no assets copied.

Newsline lives in `apps/newsline` and uses `cn` from
`packages/ui` inside its islands.

### Astro-specific decisions (stack conventions, docs/conventions.md)

- Static sections are `.astro` components with zero shipped JS:
  TopHeader, TrendingVideos, Content (section wrapper), LatestNews,
  Footer, SocialIcon, PostMeta — they import data and render markup.
- Exactly SIX `client:load` islands ship: Navbar (dropdown + mobile
  menu state), Hero (playlist swap), VideoCarousel ×3 (prev/next
  rotation, mounted from Content.astro), Sidebar (subscribe toggle +
  newsletter state). Each island is `.tsx`, fully covered by vitest at
  100%; `.astro` files are excluded from the coverage provider (they
  cannot be instrumented) and are verified by `npx astro check` plus the
  build-output test.
- `FormEvent` (deprecated in the React types) is written as
  `SubmitEvent<HTMLFormElement>` in the Sidebar island — same pattern as
  the other pipeline apps.
- The footer "Sport Videos" column renders its video rows (thumbnail +
  title); the React reference renders only the column heading there.
  Rendering the rows matches the source design's widget and reuses the
  data already present.
- `siteDescription` (meta description) exists only in the Astro port —
  the React entry sets `document.title` from JS instead.

## Requirements

### Requirement: Top header bar

The system SHALL render a dark top utility bar with a breaking-news
ticker on the left and social/search/login controls on the right.

#### Scenario: Breaking news ticker

- **GIVEN** the Newsline page is rendered
- **WHEN** the top header is displayed
- **THEN** a "Breaking News:" label SHALL appear on the left in the
  brand red
- **AND** a scrolling list of breaking-news headlines SHALL follow it

#### Scenario: Utility controls

- **GIVEN** the top header is displayed
- **WHEN** the right side of the bar is inspected
- **THEN** social icon links, a search icon and a Login link SHALL be
  present

### Requirement: Main navigation bar

The system SHALL render a red navbar below the top header with the logo
on the left and the menu items Home, Archives, Pages, Features, Contact.

#### Scenario: Navbar items

- **GIVEN** the page is rendered
- **WHEN** the navbar is displayed
- **THEN** the navbar SHALL have the brand red (#DB4437) background
- **AND** SHALL show a logo/wordmark on the left
- **AND** SHALL show links for Home, Archives, Pages, Features and
  Contact in uppercase white
- **AND** the Home link SHALL be marked active with a white underline

#### Scenario: Dropdown menus

- **GIVEN** the navbar is displayed
- **WHEN** the user opens the Pages or Features menu
- **THEN** a dropdown with sub-links (Home, Archive List, Archive Grid,
  Single Post, Single Video Post, Contact, Typography, Login) SHALL be
  shown

#### Scenario: Accessible controls

- **GIVEN** the navbar is displayed
- **WHEN** the user tabs through the page
- **THEN** all nav links SHALL be keyboard-focusable
- **AND** icon-only controls SHALL have aria-labels

### Requirement: Hero featured video with playlist

The system SHALL render a split hero: a large featured video card on the
left and a vertical playlist on the right whose items swap the featured
video.

#### Scenario: Hero composition

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** the hero SHALL show a large featured video card on the left
  (cover image, category tag, headline, meta and a centered play button)
- **AND** a dark playlist panel with at least 5 video rows SHALL be
  shown on the right

#### Scenario: Playlist row content

- **GIVEN** the playlist panel is displayed
- **WHEN** its rows are inspected
- **THEN** each row SHALL show a small thumbnail, a post title and meta
  counts (comments, views, likes)

#### Scenario: Swapping the featured video

- **GIVEN** the playlist panel is displayed
- **WHEN** the user activates a playlist row
- **THEN** the featured video card SHALL update to show that row's video
  (image, title, meta)
- **AND** the activated row SHALL be highlighted with the brand red
  left border

#### Scenario: Video metadata

- **GIVEN** the featured video card is displayed
- **WHEN** its content is inspected
- **THEN** it SHALL show a category tag, a headline, a play-button
  overlay and a duration badge (e.g. "05.03")

### Requirement: Trending videos section

The system SHALL render a "Trending Videos" section with a centered
heading and a three-column grid of video cards.

#### Scenario: Section heading

- **GIVEN** the page is rendered
- **WHEN** the trending section is displayed
- **THEN** a centered heading "Trending Videos" SHALL be present with a
  divider line accented in the brand red

#### Scenario: Trending grid

- **GIVEN** the trending section is displayed
- **WHEN** the grid is inspected
- **THEN** a three-column grid of video cards SHALL be shown
- **AND** each card SHALL include a thumbnail with a duration badge, a
  post title and post meta

### Requirement: Featured and category video blocks

The system SHALL render content blocks titled "Featured Videos", "Sport
Videos", "Business Videos" and "Latest News" in the main content column.

#### Scenario: Featured videos carousel

- **GIVEN** the main content column is displayed
- **WHEN** the first block is inspected
- **THEN** a "Featured Videos" heading SHALL be shown above a row of
  large featured video cards with prev/next controls

#### Scenario: Category blocks

- **GIVEN** the main content column is displayed
- **WHEN** the Sport and Business blocks are inspected
- **THEN** blocks titled "Sport Videos" and "Business Videos" SHALL
  each show a row of video cards with prev/next controls

#### Scenario: Latest news list

- **GIVEN** the main content column is displayed
- **WHEN** the Latest News block is inspected
- **THEN** a "Latest News" heading SHALL be shown above a list of post
  rows (thumbnail, title, meta)

### Requirement: Sidebar widgets

The system SHALL render a right sidebar with "Latest Video", "Hot
Channels", "Newsletter" and "Most Viewed Playlist" widgets.

#### Scenario: Latest video widget

- **GIVEN** the sidebar is displayed
- **WHEN** the first widget is inspected
- **THEN** a "Latest Video" widget SHALL show a video post card

#### Scenario: Hot channels widget

- **GIVEN** the sidebar is displayed
- **WHEN** the Hot Channels widget is inspected
- **THEN** it SHALL list at least 3 channels, each with an avatar, a
  channel name and a subscribe button

#### Scenario: Newsletter widget

- **GIVEN** the sidebar is displayed
- **WHEN** the Newsletter widget is inspected
- **THEN** a "Newsletter" heading SHALL be shown above an email input
  and a full-width red Subscribe button

#### Scenario: Most viewed playlist

- **GIVEN** the sidebar is displayed
- **WHEN** the bottom widget is inspected
- **THEN** a "Most Viewed Playlist" heading SHALL be shown above a list
  of video post rows

### Requirement: Footer

The system SHALL render a dark footer with widget columns (Latest
Twister, Sport Videos, Our Address), social buttons and a copyright bar.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL show columns titled "Latest Twister",
  "Sport Videos" and "Our Address"
- **AND** the Our Address column SHALL contain a street address, a
  phone number and an email
- **AND** a newsletter form SHALL be present in the footer with an
  input and a red submit button

#### Scenario: Social buttons

- **GIVEN** the footer is displayed
- **WHEN** the social area is inspected
- **THEN** round social buttons (Facebook, Twitter, Google Plus,
  Instagram, LinkedIn) SHALL be present with their brand colors

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom of the footer is inspected
- **THEN** a copyright line SHALL be present with the current year and
  an attribution notice

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Newsline page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the top header, navbar, hero,
  trending grid, featured/category blocks + sidebar, and footer in that
  order
- **AND** the document title SHALL be "Newsline — Blog & Magazine
  Template"

#### Scenario: Static-first rendering

- **GIVEN** the page is exported by `astro build`
- **WHEN** `dist/index.html` is inspected
- **THEN** the static sections SHALL ship as plain HTML with no runtime
  JS of their own
- **AND** exactly six `client="load"` islands SHALL hydrate (Navbar,
  Hero, VideoCarousel ×3, Sidebar)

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
under `apps/newsline/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/newsline/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npm run spec:validate` passes for
      `openspec/specs/template-newsline`
- [x] `npx astro check` clean inside `apps/newsline`
- [x] `npx eslint .` reports 0 errors
- [x] `npx vitest run` all green with 100%
      lines/functions/branches/statements (islands + data instrumented;
      `.astro` files excluded per docs/verification.md)
- [x] Build-output test asserts the exported HTML: section order,
      landmarks, exactly six `<astro-island client="load">` mounts (Navbar,
      Hero, VideoCarousel ×3, Sidebar), collapsed dropdown/mobile/playlist
      SSR state, picsum images, Google Fonts link, Component Dock footer
      link
- [x] `npm run build` succeeds and produces `apps/newsline/dist/`
- [x] Section order matches the reference 1:1: top header → navbar →
      hero (featured + playlist) → trending grid → featured/category
      blocks + sidebar → footer
- [x] Brand red `#DB4437` in `@theme`; Roboto loaded via Google Fonts
      `<link>`
- [x] Playlist swaps the featured video on activation; active row shows
      brand red left border
- [x] Placeholder images seeded `picsum.photos/seed/newsline-<n>/...`;
      no source assets copied
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
- [x] Navbar island — Pages/Features dropdowns, mobile menu, sticky red
      bar (static markup is `.astro`)
- [x] Hero island — playlist swap with red active border, play overlay,
      duration badge
- [x] VideoCarousel island ×3 — prev/next rotation of the card grid
- [x] Sidebar island — subscribe toggles + newsletter clear-on-submit
- [x] Static sections — top header (CSS ticker), trending grid, latest
      news, footer (`.astro`, zero JS)
