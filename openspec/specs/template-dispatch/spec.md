# Template: Dispatch (Blog)

## Purpose

Dispatch is a single-page magazine/blog template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "Avision"
blog/magazine website template design (see TEMPLATES.md, Blog category, lines
244/346/2273), built under a different name with the monorepo stack: Astro
(static output) + React islands + Tailwind CSS 4 + TypeScript. The React
pipeline's finished `apps/dispatch` port is the primary reference — this
spec records the Astro-specific translation decisions on top of it.

## Design reference (replication findings)

- **Original:** ColorLib "Avision" — modern editorial/magazine blog with a
  full-viewport cinematic hero slider, a masonry-ish card feed ("Don't Miss",
  "What's Trending", "Latest Articles"), a dark video player section, a gray
  sidebar with story/video/event carousels, and a dark footer with a subscribe
  panel (source: https://colorlib.com/wp/template/avision/).
- **Live preview REACHABLE:** `https://preview.colorlib.com/theme/avision/`
  (HTTP 200). Tokens below come from the reference stylesheet, measured by
  the React port.
- **Section order (1:1) from the DOM:**
  1. Fixed header (transparent over the hero; on scroll → `background:
rgba(0,0,0,0.75)` + shadow; content height 106px): logo "dispatch"
     left → nav menu Home (active) / Fashion / Gadgets / Lifestyle / Video /
     Contact → weather block (`+10°` + cloud icon) + search input
     (262×46px, placeholder "Type to Search...") + dark toggle + hamburger
     (mobile only). Mobile slide-in menu: close button, logo, search input,
     nav links (hover `#937c6f`).
  2. Hero slider (height 100vh, 3 slides): full-bleed cover image + dark
     overlay, centered content at top 45% — gray-blue category pill
     (`#899091`, radius 14px) → headline (Work Sans 36px 600 white,
     line-height 1.27) → "Continue Reading →" link. Bottom: 3 similar-post
     teasers (hover white). Right edge: "next" panel with the following
     slide's title (hover black/50). Prev/next round arrows (bottom 44px
     left) + numbered dots (bottom 44px right), 6s autoplay.
  3. Page content: `col-lg-9` main + `col-lg-3` sidebar.
     - Main — four sections, each with a section panel (bold Ubuntu 18px
       title + pill filters `all / style hunter / vogue / health & fitness /
travel` + a "more" toggle revealing `new look 2018, street fashion,
business, recipes, sport, celebrities`):
       a. **"Don't Miss"**: grid of 7 cards — 1 large image card (555px) +
       6 small cards (image / background-image / text-only variants).
       b. **"What's Trending"**: grid of 7 cards — large background, large
       image, small image ×1, small background ×2, text ×2.
       c. **"Most Popular Videos"**: dark player panel (16:9 image, 88px
       green `#2ddf80` play circle, title + "1.2M views · Sep 29" meta)
       - 263px playlist of 4 rows (thumb + play mark; active row green
         marker + white title, inactive titles at 25% white).
         d. **"Latest Articles"**: grid of 14 cards (PAGE_SIZE 8 + Load More)
       - pill "Load More" button (118×36, radius 18, 1px `#d7d7d7`
         border, disabled when exhausted).
     - Sidebar (gray `#ededed` panel): "Top Stories" carousel (story rows:
       thumb + title + author · date) → ad block (340px tall image, green
       "-15%" + "Shop the sale") → "Newest Videos" carousel (video rows)
       → square ad (centered "Turbulent Mind" link) → "Future Events"
       carousel (rows with a 70×70 date box: big day + month + title).
       Carousels show 2 rows, cycle with round prev/next chevrons, wrap.
  4. Footer (`#1f1f1f`): logo "dispatch" + 6 round social marks (facebook,
     twitter, pinterest, vimeo, instagram, google) + copyright line
     ("Copyright © <year> All rights reserved | … made with ♥ …") + the
     Subscribe panel (`#111111`: heading, blurb, underline email input with
     an arrow submit button, zod validation → `role="alert"` error /
     `role="status"` "Thanks for subscribing!") + the "More templates at
     Component Dock" credit line.
- **Recreation decisions:** new name **Dispatch** (a news "dispatch" = a
  report sent from the field — fits an editorial magazine brand; no collision
  with `apps/`, `openspec/specs/`, or `docs/templates/`). Logo renders
  "dispatch" in Ubuntu uppercase. Placeholder images use
  `https://picsum.photos/seed/dispatch-<n>/<w>/<h>`; one Google Fonts
  `<link>` carries Ubuntu (display) + Work Sans (body).
- **Astro translation (islands vs static):** exactly SEVEN React island
  components ship as TEN `client:load` instances — `Navbar` (scroll
  background + dark flip + mobile drawer), `HeroSlider` (autoplay + arrows +
  dots), `TaggedGrid` ×2 (pill filter + "more" disclosure), `VideoSection`
  (active playlist row), `LatestArticles` (pill filter + Load More),
  `PostCarousel` ×3 (story/video/event rows, prev/next wrap),
  `SubscribeForm` (zod validation + success swap). Everything else is static
  `.astro`: `Sidebar.astro` (ad blocks), `Footer.astro`, `BrandIcon.astro`.
  Non-island React helpers rendered inside islands (`ArticleCard`,
  `SectionPanel`, `Glyph`/`glyphs`) are plain components, not islands.
- **SSR-safety:** the reference reads `window.localStorage` in a `useState`
  initializer and writes `document.title` from an effect — neither can ship
  in a prerendered page. The port starts `dark = false` (light default, the
  reference's own default), restores a stored `dispatch-dark === 'true'`
  choice from a mount effect, and ships an inline head script that adds the
  `.dark` class before paint so a stored dark choice matches the export.
  The static title is a `<title>` element.
- **PostCarousel prop shape:** the React reference passes a `renderItem`
  callback — functions cannot serialize into island props. The port takes
  `kind: 'story' | 'video' | 'event'` + the plain `items` array and renders
  the row markup per kind; layout, copy and cycling behaviour are unchanged.
- **Copyright line:** the reference credits its own pipeline ("…made with ♥
  by Free React Templates"); this repo's chrome adapts it to "…made with ♥
  by Free Astro Template" (recreation chrome, not source copy), and the
  separate credit line links `https://www.componentdock.com/` branded
  "Component Dock".

Dispatch lives in `apps/dispatch` and uses shared `cn` from
`packages/ui`.

## Design tokens (extracted from the reference stylesheet)

- Fonts (ONE Google Fonts `<link>` in `index.astro`):
  `Ubuntu:300,400,500,700` + `Work+Sans:300,400,500,600,700,800,900`.
  - **Ubuntu** — logo (20px 700 uppercase, `letter-spacing: 0.075em`),
    nav links (14px 700), section/sidebar titles (18px 700), hero category
    pill (12px 500 uppercase), load-more (14px 500), subscribe title,
    temperature, copyright (12px 500), video meta, tag pills, buttons.
  - **Work Sans** — body (14px, `#a5a5a5`, bg `#f7f7f7`), hero slide title
    (36px 600 white), card/side-post titles (14–18px 500–600 black).
- Tokens in `@theme static` (re-declared AFTER the shared tokens import):
  pill `#899091` (gray-blue hero category), accent `#2ddf80` (green —
  active video marker, "-15%" badge, subscribe success), tan `#937c6f`
  (mobile menu hover), page `#f7f7f7`, chip `#ededed`, dark `#1f1f1f`
  (videos/footer), ink `#111111` (subscribe panel), muted `#a5a5a5`,
  line `#d7d7d7`, subline `#888888`; fonts `--font-display: Ubuntu`,
  `--font-sans: Work Sans` (overrides the shared Inter default).
- Class-based dark mode (`@custom-variant dark`): the Navbar island
  toggles `.dark` on `<html>`; dark: variants ship across the markup.
- Base layer: smooth scroll, body bg `#f7f7f7` / text `#a5a5a5`,
  selection `#899091` on white.

## Requirements

### Requirement: Header with search, weather and dark toggle

The system SHALL render a fixed transparent header with a logo, a nav menu,
a weather + search block, a dark-mode toggle, and a mobile hamburger.

#### Scenario: Header content

- **GIVEN** the Dispatch page is rendered
- **WHEN** the header is displayed at the top of the page
- **THEN** it SHALL show the logo "dispatch" in uppercase bold display sans
  on the left
- **AND** it SHALL show menu links Home, Fashion, Gadgets, Lifestyle,
  Video, and Contact
- **AND** the Home link SHALL be marked `aria-current="page"`
- **AND** it SHALL show a temperature reading and a search input with
  placeholder "Type to Search..."

#### Scenario: Header on scroll

- **GIVEN** the page is scrolled down past 40px
- **WHEN** the fixed header re-renders
- **THEN** it SHALL gain `bg-black/75` with the soft shadow, and SHALL
  lose both when scrolled back to the top

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the hamburger button is pressed
- **THEN** a slide-in dialog menu SHALL open with the logo, a search input
  and the nav links, over a dark backdrop
- **AND** the toggle SHALL expose `aria-expanded` and close via the close
  button, a nav link, or the backdrop

#### Scenario: Dark-mode toggle

- **GIVEN** the page is rendered
- **WHEN** the toggle (Moon by default) is pressed
- **THEN** the `.dark` class SHALL toggle on `<html>` and the preference
  SHALL persist to `localStorage` under `dispatch-dark`
- **AND** on mount the island SHALL restore a stored `true` choice
- **AND** an inline head script SHALL apply a stored dark choice before
  first paint while the default export stays light

### Requirement: Hero slider

The system SHALL render a full-viewport slider with 3 slides, each showing a
category pill, a headline, a Continue Reading link, a similar-posts strip, a
"next" panel and navigation arrows/dots.

#### Scenario: Slide content

- **GIVEN** the hero slider is displayed
- **WHEN** a slide is active
- **THEN** it SHALL show a full-bleed background image with a dark overlay
- **AND** it SHALL show a gray-blue rounded category pill (e.g. "sport")
- **AND** it SHALL show a large white headline and a "Continue Reading"
  link below it
- **AND** it SHALL show 3 similar-post teasers pinned to the bottom

#### Scenario: Slide navigation

- **GIVEN** the hero slider has 3 slides
- **WHEN** the user activates the next arrow
- **THEN** the slider SHALL advance to the next slide and show its headline
- **WHEN** the user activates the previous arrow
- **THEN** the slider SHALL go back (wrapping from the first to the last)
- **WHEN** a dot is activated
- **THEN** the slider SHALL jump to that slide and mark it `aria-current`
- **WHEN** the slider is left idle
- **THEN** it SHALL auto-advance every 6 seconds and clear the timer on
  unmount

#### Scenario: Next panel

- **GIVEN** the hero slider is displayed
- **WHEN** the "next" panel on the right edge is hovered
- **THEN** it SHALL darken with an overlay and show the "next" label with
  the following slide's title

### Requirement: Section panels with tag filters

The system SHALL render section headers with pill tag filters and a "more"
disclosure.

#### Scenario: Section panel

- **GIVEN** a blog section is displayed
- **WHEN** the section panel is rendered
- **THEN** it SHALL show the bold section title (e.g. "Don't Miss")
- **AND** it SHALL show tag filter pills (all, style hunter, vogue,
  health & fitness, travel) as rounded gray chips that turn white when
  active (`aria-pressed`)
- **AND** the "more" button SHALL toggle (`aria-expanded`) an extra pill
  row (new look 2018, street fashion, business, recipes, sport, celebrities)

#### Scenario: Filter interaction

- **GIVEN** a section with tag filters is displayed
- **WHEN** the user activates a tag pill
- **THEN** the pill SHALL become active, the "more" row SHALL collapse and
  the card grid SHALL filter to matching cards — or show the empty state
  "No articles found in this category." when nothing matches

### Requirement: Card grids

The system SHALL render the "Don't Miss", "What's Trending" and "Latest
Articles" sections as grids of article cards in the original's mixed
variants.

#### Scenario: Don't Miss grid

- **GIVEN** the "Don't Miss" section is displayed
- **WHEN** its grid is rendered
- **THEN** it SHALL show one large image card plus 6 smaller cards (image,
  background-image and text-only variants), each a title link, images
  rounded, the large card spanning two columns

#### Scenario: What's Trending grid

- **GIVEN** the "What's Trending" section is displayed
- **WHEN** its grid is rendered
- **THEN** it SHALL show 7 cards including large background-image and
  large image variants

#### Scenario: Latest Articles grid and Load More

- **GIVEN** the "Latest Articles" section is displayed
- **WHEN** its grid is rendered
- **THEN** it SHALL show the first 8 cards and a centered pill "Load More"
  button
- **WHEN** the user activates "Load More"
- **THEN** the remaining 6 cards SHALL appear and the button SHALL disable
- **WHEN** a filter is applied
- **THEN** the page size SHALL reset and the button SHALL disable when the
  filtered set fits on one page

### Requirement: Video player section

The system SHALL render a dark video section with a player panel and a
playlist of 4 videos.

#### Scenario: Playlist

- **GIVEN** the "Most Popular Videos" section is displayed
- **WHEN** the playlist is rendered
- **THEN** it SHALL list 4 videos, each with a thumbnail, a title and
  metadata ("1.2M views · Sep 29")
- **AND** the playlist SHALL sit on the near-black `#1f1f1f` surface

#### Scenario: Active video

- **GIVEN** the playlist is displayed
- **WHEN** the user activates a video row
- **THEN** the row SHALL become `aria-current` with a green play marker and
  a white title, the inactive titles dimming to 25% white
- **AND** the player panel SHALL update to the selected video's thumbnail,
  title and meta with the 88px green play circle

### Requirement: Sidebar

The system SHALL render a gray sidebar with "Top Stories", "Newest Videos"
and "Future Events" carousels plus two advertising blocks, in that order.

#### Scenario: Carousel behaviour

- **GIVEN** the sidebar is displayed
- **WHEN** each carousel is rendered
- **THEN** it SHALL show its title with round prev/next chevron buttons and
  2 visible rows at a time
- **WHEN** prev/next is activated
- **THEN** the window SHALL cycle through the items and wrap around

#### Scenario: Row variants

- **GIVEN** the three carousels are rendered
- **WHEN** each row is displayed
- **THEN** story rows SHALL show a thumbnail, title and author · date meta
- **AND** video rows SHALL show a thumbnail, title and views · date meta
- **AND** event rows SHALL show a 70×70 date box (large day + month) and a
  title

#### Scenario: Advertising blocks

- **GIVEN** the sidebar is displayed
- **WHEN** the first ad renders
- **THEN** it SHALL show a 340px image block with a green "-15%" badge and
  a "Shop the sale" link
- **WHEN** the second ad renders
- **THEN** it SHALL show a centered square image with a "Turbulent Mind"
  link

### Requirement: Footer with subscribe

The system SHALL render a near-black footer with logo, social icons,
copyright, credit line and a subscribe panel.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the logo, six social marks (Facebook, Twitter,
  Pinterest, Vimeo, Instagram, Google+) and a copyright line carrying a
  "made with ♥" credit
- **AND** the "More templates at Component Dock" credit SHALL link
  `https://www.componentdock.com/`

#### Scenario: Subscribe validation

- **GIVEN** the subscribe panel is displayed
- **WHEN** the user submits an invalid email
- **THEN** the form SHALL show a `role="alert"` error and SHALL NOT submit
- **WHEN** the user submits a valid email
- **THEN** the form SHALL swap to a `role="status"` "Thanks for
  subscribing!" confirmation
- **WHEN** the user types after an error
- **THEN** the error SHALL clear

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer. The credit is chrome, not source content: it SHALL NOT change
the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/dispatch/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/dispatch/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Static-first composition with islands only where behaviour needs them

The page SHALL be authored as static `.astro` markup wherever the design
needs no behaviour, and SHALL ship exactly the island components listed in
this spec's translation notes (seven components, ten `client:load`
instances), each server-rendered so the exported HTML matches the default
experience.

#### Scenario: Zero-JS bands

- **GIVEN** the page is exported
- **WHEN** the static bands (sidebar ad blocks, footer chrome) are
  inspected
- **THEN** they SHALL contain no client-side behaviour of their own

#### Scenario: Island SSR defaults

- **GIVEN** the page is exported
- **WHEN** the prerendered HTML is inspected
- **THEN** the header SHALL be transparent (unscrolled), the hero SHALL
  show slide 1 with the other two `aria-hidden="true"`, the menus SHALL be
  closed, the playlist SHALL mark row 1 active, each carousel SHALL show
  its first two items, the grids SHALL show every card of their initial
  filter, and the subscribe form SHALL be untouched (no alert/status text)

## Verification checklist

- [x] `npx astro check` clean (0 errors / 0 warnings / 0 hints) for the
      app and `tsc --noEmit` clean for `packages/ui`
- [x] `npx eslint .` exit 0
- [x] `npx vitest run` all green with 100% statements/branches/functions/
      lines (`.astro` files excluded from coverage — verified by
      `astro check` + the build-output test instead)
- [x] `npm run build` succeeds and emits `apps/dispatch/dist/index.html`
- [x] Section order matches the original 1:1 (header → hero slider → Don't
      Miss → What's Trending → Most Popular Videos → Latest Articles →
      sidebar (Top Stories, ad, Newest Videos, ad, Future Events) → footer)
- [x] Tokens wired through `@theme static`: pill `#899091`, green
      `#2ddf80`, tan `#937c6f`, surfaces `#f7f7f7` / `#ededed` /
      `#1f1f1f` / `#111111`, borders `#d7d7d7` / `#888888`
- [x] ONE Google Fonts `<link>` loads Ubuntu + Work Sans
- [x] Placeholder images use
      `https://picsum.photos/seed/dispatch-<n>/<w>/<h>`; no assets copied
      from the original
- [x] Header gains `bg-black/75` on scroll; mobile drawer exposes
      `aria-expanded`; dark toggle persists to `localStorage`
- [x] Hero slider auto-advances (6s) with prev/next arrows, dots and the
      "next" panel; similar posts present
- [x] Video playlist active state updates the player panel; tag filters,
      "more" disclosure and Load More behave
- [x] Subscribe form validates email with zod (error `role="alert"`, success
      `role="status"`); a11y labels present
- [x] Dark-mode toggle present per conventions (`@custom-variant dark`,
      light default export + pre-paint head script)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
