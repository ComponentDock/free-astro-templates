# Template: Pixelpress (Gaming Blog Template)

## Purpose

Pixelpress is a single-page gaming-news/blog template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Endgam" website template (see TEMPLATES.md, Blog section, line 259),
built under a different name with the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript + React islands only where the
design needs behaviour.

The reference is a dark, energetic gaming-magazine homepage: a header with
a top "Follow us:" social row, a navy bar holding the logo (left), a
Login/Register user panel (right) and the main menu (HOME, GAMES with a
dropdown, REVIEWS, NEWS, CONTACT); a full-screen two-slide hero slider
over purple-tinted game art ("Game on!" in a giant 160px headline,
subtext, white READ MORE button with the signature magenta offset-block
shadow, magenta bottom border, "01/02" pagination); a deep-purple intro
strip with three story teasers (date / category meta, headline, excerpt,
READ MORE); a split featured section (left: full-height photo, right:
white panel with a 60px headline); a blog section on a purple gradient —
"Latest News" title with a filter row (Racing / Shooters / Strategy /
Online), three large article cards (photo + meta + headline + excerpt +
READ MORE) and a sidebar with a Trending widget (4 thumb+title items) and
a Categories widget (6 links); a video promo section over a dark
game-art background with a circular play button (YouTube popup) and
"Promo video of the game"; a newsletter section on a purple gradient
(email input + subscribe button); and a footer on a darker gradient with
logo, menu, social icons and copyright.

Brand colors: magenta `#b01ba5` (primary accent — category links, hero
bottom border, social hovers, offset button shadow, active slider dot),
brighter magenta `#c313b7`, glow `rgba(226,30,228,0.24)`, dark navy
`#081624` (nav bar, button text), deep purple `#0c062e` (intro section),
purple gradients `#501755→#2d1854` (blog section, 45°), `#3e0f3d→#1c0f3b`
(newsletter), `#330d38→#190d36` (footer). Body font Roboto; muted body
text `#68647d` on dark; buttons are squared (radius 0), uppercase italic
bold 14px, white with the magenta offset block behind them.

## Design reference (replication findings)

- **Original:** ColorLib "Endgam" — gaming blog/magazine template
  (source: https://colorlib.com/wp/template/endgam/). Listed in
  TEMPLATES.md under Blog (line 259). Screenshot:
  `endgam-free-template.jpg` (1200×946).
- **Primary reference:** the React recreation
  `free-react-templates/apps/pixelpress` — already implemented this
  design faithfully (section-for-section layout, copy, colors, fonts,
  responsive behaviour); the Astro port translates its Vite/React-router
  structure into one `src/pages/index.astro` + `.astro` bands + React
  islands.
- **Live preview (secondary):** https://preview.colorlib.com/theme/endgam/
  and the TEMPLATES.md screenshot, used only to confirm proportions.
- **Fonts:** base `font-family: 'Roboto', sans-serif`; buttons and
  read-more links use `font-style: italic` + `font-weight: 700`; the hero
  headline is `font-weight: 500`. Google Fonts via `<link>` in the page
  head (original font files are NOT copied).
- **Signature button (.site-btn):** white bg, `#081624` text, uppercase
  italic bold 14px, radius 0, `min-width: 186px`, `padding: 24px 30px`,
  `box-shadow: 9px 10px 0 0 #b01ba5, 0 0 9px 3px rgba(226,30,228,0.24)`;
  focus outline `2px solid #c313b7` offset 3px.
- **Read-more links:** 15px italic bold, white on dark sections, ink
  `#251e2f` on the white featured panel, magenta-bright hover, arrow
  glyph.
- **Section backgrounds:** header bar `#081624` + glow shadow
  `0 0 9px 3px rgba(226,30,228,0.24)`; hero height 921px,
  `border-bottom: 2px solid #b01ba5`, scrim `#0c062e`/60; intro section
  `#0c062e` padding 115px 0; blog section 45° gradient
  `#501755→#2d1854` padding 100px 0; newsletter 90° gradient
  `#3e0f3d→#1c0f3b` padding 90px 0; footer 90° gradient
  `#330d38→#190d36`.
- **Imagery:** all placeholders are seeded picsum
  (`https://picsum.photos/seed/<seed>/<w>/<h>`); the hero and video bands
  are CSS `background-image` panels; no asset from the source site is
  copied.
- **Island split (Astro-specific):** FIVE React islands, all
  `client:load`, each carrying genuine behaviour the static HTML cannot
  have: `Header` (mobile menu toggle + mobile Games submenu), `HeroSlider`
  (two-slide carousel with wrap-around prev/next and 01/02 pagination),
  `BlogSection` (filter row active state), `VideoPromo` (YouTube modal +
  Escape close), `Newsletter` (regex email validation). Everything else —
  intro teasers, featured split, footer, read-more links, top-meta rows,
  brand marks — ships as static `.astro` (zero JS).

## Requirements

### Requirement: Header

The system SHALL render a header with a white top "Follow us:" social
row and a navy bar carrying the logo, a Login/Register link and the main
navigation. The header ships as ONE React island (`client:load`) because
the mobile menu carries state; the desktop menu and its Games dropdown
stay CSS-driven inside the island's SSR markup.

#### Scenario: Top social row

- **GIVEN** the Pixelpress page is rendered
- **WHEN** the top header row is displayed
- **THEN** it SHALL show "Follow us:" and five social icon links
  (Pinterest, Facebook, Twitter, Dribbble, Behance) as 32px round
  `#343045` chips that hover to magenta
- **AND** each link SHALL carry its `aria-label`

#### Scenario: Navy bar with logo, user panel and menu

- **GIVEN** the Pixelpress page is rendered
- **WHEN** the navy header bar is displayed
- **THEN** it SHALL show the text wordmark "Pixelpress" (34px, bold,
  uppercase, white) on the left and "Login / Register" on the right
- **AND** the desktop nav SHALL show HOME, GAMES, REVIEWS, NEWS, CONTACT
  in white uppercase bold 14px, centered
- **AND** HOME SHALL carry a magenta 20×2px underline marker
- **AND** the GAMES item SHALL open a CSS dropdown with the "Game Single"
  link on hover/focus
- **AND** the bar SHALL have the magenta glow box-shadow

#### Scenario: Mobile menu

- **GIVEN** the nav bar is rendered
- **WHEN** the viewport is narrow (mobile)
- **THEN** the desktop menu SHALL collapse behind a hamburger button
  labelled "Open menu" with `aria-expanded="false"`
- **WHEN** the user presses the hamburger
- **THEN** a `nav[aria-label="Mobile"]` block SHALL open with the five
  items
- **AND** the GAMES item SHALL be a button with `aria-expanded` toggling
  the "Game Single" submenu
- **AND** the toggle SHALL swap the Menu glyph for X and relabel to
  "Close menu"

### Requirement: Hero slider

The system SHALL render a full-viewport hero slider as a React island
(`client:load`) with two slides, wrap-around navigation and 01/02
pagination.

#### Scenario: Hero slide content

- **GIVEN** the Pixelpress page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL be a 921px band with a seeded picsum background
  (`pixelpress-hero-1` on slide 1), the `#0c062e`/60 scrim and a 2px
  magenta bottom border
- **AND** it SHALL show the giant headline "Game on!" (64px → 160px at
  breakpoints, white, weight 500), the subtext paragraph and a white
  site-btn "Read More" CTA linking to `#latest-news`
- **AND** the `hero-anim` rise animation SHALL apply (0.8s, staggered
  0s / 0.2s / 0.4s)

#### Scenario: Slide navigation

- **GIVEN** the hero slider is rendered on slide 1
- **WHEN** the next control ("Next slide") is pressed
- **THEN** the slider SHALL advance to slide 2 (`pixelpress-hero-2`)
- **WHEN** next is pressed again
- **THEN** it SHALL wrap back to slide 1
- **AND** the previous control SHALL wrap backwards the same way
- **AND** the pagination SHALL show 01 / 02 with the active number on a
  magenta round chip

### Requirement: Intro teasers

The system SHALL render a static deep-purple strip with three
equal-width story teasers (`.astro`, no island — no behaviour).

#### Scenario: Intro cards

- **GIVEN** the Pixelpress page is rendered
- **WHEN** the intro strip is displayed
- **THEN** it SHALL show three cards, each with the meta row
  "11.11.18 / in <category>" (magenta category link), a white 26px
  headline, a muted `#68647d` excerpt and an italic "Read More" link
- **AND** the categories SHALL be Games, Playstation, Reviews

### Requirement: Featured split

The system SHALL render a static split section: a full-height photo
panel on the left (300px stacked band on mobile) and a white content
panel on the right with the meta row, a 60px headline, excerpt and a
dark-ink Read More.

#### Scenario: Featured layout

- **GIVEN** the Pixelpress page is rendered
- **WHEN** the featured section is displayed
- **THEN** the left panel SHALL use the seeded `pixelpress-featured`
  background image
- **AND** the white panel SHALL show the meta row (dark variant), the
  headline "The game you've been waiting for is out now", the excerpt and
  the ink Read More

### Requirement: Blog section with filter

The system SHALL render the "Latest News" blog band as a React island
(`client:load`) because the filter row carries active state; the article
cards, Trending widget and Categories widget render inside the island's
SSR markup.

#### Scenario: Blog section header and filter

- **GIVEN** the Pixelpress page is rendered
- **WHEN** the blog band is displayed
- **THEN** it SHALL sit on the 45° `#501755→#2d1854` gradient with
  `id="latest-news"`
- **AND** it SHALL show the italic uppercase "Latest News" heading and
  the four filter buttons Racing, Shooters, Strategy, Online
- **AND** the first filter SHALL be active on load (magenta underline
  marker); pressing another SHALL move the marker there

#### Scenario: Article cards

- **GIVEN** the blog band is rendered
- **WHEN** the article column is displayed
- **THEN** it SHALL show three cards (seeds `pixelpress-blog-1..3`),
  each a two-column photo + content row with meta, 26px white headline,
  muted excerpt and Read More
- **AND** the photos SHALL be `loading="lazy"` with the title as alt

#### Scenario: Trending widget

- **GIVEN** the blog band is rendered
- **WHEN** the sidebar is displayed
- **THEN** it SHALL show "Trending" with four items, each a 100×100
  seeded thumb (`pixelpress-trend-1..4`), meta line with a magenta
  category link and a 16px white title
- **AND** the sidebar SHALL stick to `top-2rem` on large screens

#### Scenario: Categories widget

- **GIVEN** the blog band is rendered
- **WHEN** the Categories widget is displayed
- **THEN** it SHALL list six links (Games, Gaming Tips & Tricks, Online
  Games, Team Games, Community, Uncategorized) on `border-t border-white/10`
  rows that shift right 4px and turn magenta on hover

### Requirement: Video promo

The system SHALL render the video promo band as a React island
(`client:load`) because the play button opens a modal.

#### Scenario: Video section content

- **GIVEN** the Pixelpress page is rendered
- **WHEN** the video band is displayed
- **THEN** it SHALL be a 757px band with the seeded
  `pixelpress-video` background, the `#0c062e`/70 scrim, a 100px
  circular bordered play button centered, the "Promo video of the game"
  heading and the muted subtext
- **WHEN** the play button ("Play promo video") is pressed
- **THEN** a `role="dialog"` modal (`aria-modal`, labelled with the
  video title) SHALL open over `bg-black/85` with a 16:9 iframe to the
  YouTube embed
- **AND** pressing Escape or the backdrop or the "Close video" button
  SHALL close it

### Requirement: Newsletter

The system SHALL render the newsletter band as a React island
(`client:load`) with email validation; on success the form is replaced
by the status line.

#### Scenario: Newsletter form

- **GIVEN** the Pixelpress page is rendered
- **WHEN** the newsletter band is displayed
- **THEN** it SHALL sit on the 90° `#3e0f3d→#1c0f3b` gradient with the
  "Subscribe to our newsletter" heading, an email input (labelled
  "Email address", placeholder "ENTER YOUR E-MAIL", `noValidate`) and a
  site-btn "subscribe" submit
- **WHEN** the form is submitted with an empty or malformed address
- **THEN** an inline `role="alert"` error "Please enter a valid email
  address." SHALL appear, the input SHALL be `aria-invalid="true"`, and
  the form stays mounted
- **WHEN** it is submitted with a valid address
- **THEN** the form SHALL be replaced by a `role="status"` line "Thanks
  for subscribing!"

### Requirement: Footer

The system SHALL render a static footer (`.astro`) on the darkest
gradient with the centered wordmark, menu, social icons, copyright and
the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the Pixelpress page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Pixelpress" wordmark, the five-item menu
  (Home, Games, Reviews, News, Contact), the five round social chips
  (aria-labelled, `bg-white/10`, magenta hover) and the copyright line
  "Copyright © <year> Pixelpress — Game news template"
- **AND** the credit line SHALL read "More templates at Component Dock"
  with `Component Dock` linking to `https://www.componentdock.com/` in a
  new tab

### Requirement: Page composition

The system SHALL ship a single static page whose bands appear in the
reference order and whose document head carries the template title and a
description naming the Astro stack.

#### Scenario: Full page render

- **GIVEN** the app is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the title SHALL be "Pixelpress — Gaming Blog Template" and
  the meta description SHALL name Astro, Tailwind CSS and TypeScript
- **AND** the band order SHALL be header → hero → intro → featured →
  blog → video → newsletter → footer
- **AND** exactly FIVE `<astro-island>` components SHALL ship, all
  `client="load"` (Header, HeroSlider, BlogSection, VideoPromo,
  Newsletter)
- **AND** the body SHALL paint `background: #ffffff`,
  `color: #111111`, `font-size: 14px`

### Requirement: Design tokens

The system SHALL declare the measured palette in the app's `@theme` and
ship it in the built CSS.

#### Scenario: Tokens compile

- **GIVEN** the app is built
- **WHEN** the shipped CSS is inspected
- **THEN** it SHALL contain the tokens magenta `#b01ba5`, magenta-bright
  `#c313b7`, navy `#081624`, deep-purple `#0c062e`, muted `#68647d`,
  ink `#251e2f` and `--font-sans: 'Roboto'`
- **AND** the `.site-btn` component class with its magenta offset shadow
  and the `hero-rise` keyframes SHALL be present

### Requirement: Component Dock attribution

The system SHALL credit Component Dock in the footer instead of any
source-site credit.

#### Scenario: Footer attribution

- **GIVEN** the app is built
- **WHEN** the footer is inspected
- **THEN** it SHALL contain exactly one link to
  `https://www.componentdock.com/` labelled "Component Dock" with
  `target="_blank"`

### Requirement: No source-site references in the app

No file under `apps/pixelpress/` (including tests, comments and
filenames) SHALL contain the source site's name, its domain, or a URL
pointing at it. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/pixelpress/` (excluding
  `node_modules`, `dist`, `.astro`) is searched
- **THEN** none SHALL contain the source site's name or domain
- **AND** the built export SHALL contain no such reference either

## Verification checklist

- [ ] `npx openspec validate --specs` passes for `template-pixelpress`.
- [ ] App renders every band 1:1 in the order above (header → hero →
      intro → featured → blog → video → newsletter → footer).
- [ ] Header shows the Follow-us row (5 aria-labelled chips), the navy
      bar (wordmark + Login/Register + 5-item menu, HOME marker, Games
      CSS dropdown, glow shadow) and a hamburger toggling `aria-expanded` + Menu ⇄ X with the mobile Games submenu.
- [ ] Hero is a 921px two-slide carousel: "Game on!" 64→160px, subtext,
      site-btn CTA to `#latest-news`, `hero-anim` stagger, magenta bottom
      border, wrap-around prev/next, 01/02 pagination with the active
      magenta chip.
- [ ] Intro strip shows three teasers (Games / Playstation / Reviews)
      with meta rows, headlines, excerpts and Read More links.
- [ ] Featured split shows the `pixelpress-featured` photo panel and the
      white panel with the 60px headline and dark Read More.
- [ ] Blog band (`#latest-news`) shows Latest News + four filters with a
      moving marker, three article cards and the sticky Trending (4) +
      Categories (6) sidebar.
- [ ] Video band shows the 100px play button; pressing it opens the
      `role="dialog"` YouTube modal, Escape/backdrop/Close dismiss it.
- [ ] Newsletter validates email: alert + `aria-invalid` on bad input,
      `role="status"` swap on good.
- [ ] Footer shows wordmark, five menu links, five social chips,
      copyright and the Component Dock link (`target="_blank"`).
- [ ] Tokens in `@theme` (`#b01ba5`, `#c313b7`, `#081624`, `#0c062e`,
      `#68647d`, `#251e2f`, Roboto) + the `.site-btn` class and
      `hero-rise` keyframes compile into the shipped CSS.
- [ ] All images are seeded picsum (`picsum.photos/seed/pixelpress-*`);
      the logo is the text wordmark "Pixelpress"; no copied assets.
- [ ] Exactly FIVE React islands (Header, HeroSlider, BlogSection,
      VideoPromo, Newsletter — all `client:load`); every other band is
      static `.astro`.
- [ ] No app file mentions the source site, its domain or its name; no
      copied assets.
- [ ] `npx astro check` clean for this app; `npx eslint .` 0 errors;
      `npx vitest run` green with 100% coverage on shared/island code;
      `npm run build` produces `dist/`.
