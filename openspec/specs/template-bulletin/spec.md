# Template: Bulletin (News Magazine Template)

## Purpose

Bulletin is a single-page news magazine template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib free "Newsflex" website template design
(source: https://colorlib.com/wp/template/newsflex/), built under a DIFFERENT
name (Bulletin — a news bulletin / newsbox-flavoured name, per the monorepo
naming mandate), with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with FOUR React islands: the navbar (two dropdowns +
mobile menu), the hero carousel, the tabbed news section and the newsletter
form.

## Design reference (replication findings)

- **Original:** ColorLib "Newsflex" — news / magazine template
  (source: https://colorlib.com/wp/template/newsflex/). TEMPLATES.md has TWO
  copies of this item (lines 278 and 2290 — mark EVERY copy `[x]` when
  done).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/bulletin` (app source + `src/index.css` tokens),
  ported section-for-section. **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/newsbox/` and the TEMPLATES.md
  screenshot (`newsbox-free-template.jpg`). NOTE: the live preview slug is
  `newsbox`, not `newsflex` — the demo brands itself "Newsbox"; the
  recreation keeps the assigned name **Bulletin**.
- **Visual design (from the reference port + the source stylesheet):** news
  magazine on white. White header: two-tone wordmark ("BULL" accent +
  "ETIN" ink) left; uppercase desktop nav — International (megamenu:
  United Kingdom / Germany / France / Italy / Algeria / Egypt) · Local
  News · Pages (About Us / Contact) · Sport · Lifestyle — with a teal
  "YOUR ADD HERE" placeholder ad right and an `lg:hidden` hamburger opening
  a bordered mobile menu (every nav item, children indented, "Browse <item>"
  for childless ones). Breaking-news bar: light `#f0f4f8` strip with a
  solid-accent "Trending" box beside a CSS marquee of five headlines
  (rendered twice for the seamless loop, 40s linear infinite). Hero
  carousel: `lg:grid-cols-2` — one large post beside a stacked pair, all
  seeded photos with a bottom-up black gradient, date + white bold title,
  `group-hover:scale-105`, auto-advancing every 5s with circular
  prev/next controls (`bg-white/80`, hover accent). Main row
  (`max-w-7xl lg:grid-cols-3`, left column spans 2): "ALL THE NEWS" with a
  LATEST / POPULAR / INTERNATIONAL / LOCAL tablist (active tab =
  `border-b-2 border-accent text-accent`) over two large style-2 cards
  (thumbnail on top, date, 22px title, "by <bold author>") and six
  style-4 thumb-left rows (120×120 photo, date, 16px title); right sidebar:
  the NEWSLETTER widget (light `#f0f4f8` block, 54px `#d4dfe3` italic
  centered input + full-width square 54px accent SUBSCRIBE button) and a
  `h-64` "ADVERTISEMENT" placeholder. Full-width video band: `#232323`
  background image under `bg-black/60` with a centered 63px accent circular
  play button, date + white h2 "Traffic Problems in Time Square", then six
  video cards under a 2px accent top border (thumbnail + accent play-circle
  overlay, date, white title). Top news: six style-2 cards in
  `md:grid-cols-2 lg:grid-cols-3` with `py-[100px]`. Big add: `h-28`
  "YOUR AD HERE" placeholder with `pb-[100px]`. Footer: centered two-tone
  wordmark over a 2px `#d6dfe2` hairline, footer nav (Contact Us /
  Closed Captioning / Site Map) left and six social icon links
  (Pinterest / Facebook / Twitter / Dribbble / Behance / LinkedIn) right,
  then a pale copyright bar "Copyright © 2026 All rights reserved | This
  template is made with ♥ by Component Dock". Brand accent is hot pink/red
  **`#ef1b48`**; section background `#f0f4f8`; text `#232323` / `#404040` /
  `#636363` / `#8a8a8a` / `#a9a9a9`; font **Raleway** (Google Fonts,
  300–900), body 14px / line-height 1.7.
- **Design tokens (from the React reference `src/index.css`, which measured
  them from the original stylesheet):** accent **`#ef1b48`** (Trending box,
  buttons, active tab, hover states, play buttons, video strip top border),
  mist **`#f0f4f8`** (breaking-news bar, newsletter widget, ad boxes), ink
  **`#232323`** (card titles), inklight **`#404040`** (nav/footer links,
  ticker text), meta **`#636363`** (dates/authors), ash **`#8a8a8a`**
  (inactive tabs), pale **`#a9a9a9`** (copyright), hairline **`#d6dfe2`**
  (dividers), field **`#d4dfe3`** (newsletter input), plus a full primary
  scale (50 `#fef2f5` … 900 `#7e0d26`, 600 `#ef1b48`, 700 `#c8143b`) so the
  shared Button renders the accent subscribe fill; font **Raleway** (Google
  Fonts 300–900), body 14px, line-height 1.7.
- **Recreation decisions (carried over from the React reference):** photos →
  seeded picsum placeholders (`picsum.photos/seed/bulletin-<n>/<w>/<h>` —
  hero 800×600/400 crops, cards 600×400, thumbs 120×120, video 400×250,
  video band `bulletin-video-bg` 1600×700); icons → lucide-react geometry
  inside the islands (ChevronDown / Menu / X / ChevronLeft / ChevronRight /
  Play / Heart) and inline SVG in the static bands (the 6 brand glyphs
  `viewBox="0 0 24 24"` `fill="currentColor"`, the play triangles, the
  footer heart); Raleway via ONE Google Fonts `<link>`; logos recreated as
  text wordmarks; the tabs filter the same news data client-side; the hero
  carousel auto-advances every 5s (the reference's video strip is a plain
  card grid — no slideshow behaviour to port); newsletter validation uses
  the repo's regex helper (no zod dependency) with per-field
  `role="alert"` error and `role="status"` success, input cleared on
  success — identical behaviour to the reference.
- **Structure (1:1, section order):** header (wordmark / desktop nav with
  two dropdowns / header ad / hamburger + mobile menu) → breaking-news
  ticker → hero carousel → main row (ALL THE NEWS [tabs + cards] | sidebar:
  newsletter + ad) → video band → top news grid → big add → footer
  (wordmark, nav + socials, copyright bar with the Component Dock credit).
- **Component Dock attribution:** the source's own credit line ("…made
  with ♥ by …") is recreated with the Component Dock credit (link to
  https://www.componentdock.com/) — chrome, not source copy.

Bulletin lives in `apps/bulletin` and uses shared components from
`packages/ui` (Button, cn) plus the shared tokens stylesheet.

## Design tokens

| Token                       | Value     | Evidence in the reference                                                                                                                            |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#ef1b48` | measured from the React reference `src/index.css` (extracted from the live sheet) — Trending box, buttons, active tab, play buttons, hover states      |

Recorded so the palette is machine-readable: the value above is the accent
the reference port ships in `@theme`, and the same value is redeclared on
the shared primary scale so the shared Button renders accent fills.

## Requirements

### Requirement: Navigation bar

The system SHALL render a navbar with the site wordmark, a desktop
navigation with dropdown menus, a header ad placeholder, and a mobile
menu, as a React island.

#### Scenario: Navbar content

- **GIVEN** the Bulletin page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the two-tone wordmark ("BULL" in the
  accent color + "ETIN" in ink)
- **AND** it SHALL show links International, Local News, Pages, Sport,
  and Lifestyle
- **AND** the International and Pages items SHALL open dropdown submenus
  (aria-expanded / aria-haspopup) with their children
- **AND** it SHALL show a header ad placeholder ("YOUR ADD HERE" /
  "Insert your advertisement here")

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** the menu SHALL list every nav item, with the children indented
  and a "Browse <item>" link for childless items
- **AND** choosing any link SHALL close the menu

### Requirement: Breaking news ticker

The system SHALL render a breaking-news bar below the navbar with a
"Trending" label and a scrolling list of headlines.

#### Scenario: Breaking news content

- **GIVEN** the page is rendered
- **WHEN** the breaking-news bar is displayed
- **THEN** it SHALL show an accent "Trending" label box on a light
  `#f0f4f8` strip
- **AND** it SHALL show scrolling headline links, the list rendered
  twice for a seamless marquee loop (40s linear infinite)

### Requirement: Hero carousel

The system SHALL render a hero carousel of featured posts that
auto-advances and supports manual navigation, as a React island.

#### Scenario: Hero slide content

- **GIVEN** the page is rendered
- **WHEN** the hero carousel displays a slide
- **THEN** the slide SHALL show one large post (date + white title over
  a dark bottom-up gradient, e.g. "Traffic Problems in Time Square")
  beside two stacked posts (e.g. "The best way to spend your holliday"
  and "Sport results for the weekend games")

#### Scenario: Carousel navigation

- **GIVEN** any hero slide is displayed
- **WHEN** the user presses the next or previous control
- **THEN** the carousel SHALL show the corresponding slide, wrapping
  around at both ends
- **AND** the carousel SHALL auto-advance every five seconds

### Requirement: All the news tabs

The system SHALL render a tabbed news section titled "All the news"
with LATEST, POPULAR, INTERNATIONAL, and LOCAL tabs, each pane
containing two large cards and six small thumb-left rows, as a React
island.

#### Scenario: Tab bar content

- **GIVEN** the page is rendered
- **WHEN** the news section is displayed
- **THEN** it SHALL show the heading "All the news"
- **AND** it SHALL show the tabs LATEST (active by default, aria-selected
  true), POPULAR, INTERNATIONAL, and LOCAL

#### Scenario: Latest pane content

- **GIVEN** the LATEST tab is active
- **WHEN** the pane is displayed
- **THEN** it SHALL show two large post cards (thumbnail on top, date,
  title, author)
- **AND** it SHALL show six small posts (120px thumbnail left, date +
  title right)

#### Scenario: Tab switching

- **GIVEN** the news section is displayed
- **WHEN** the user presses the POPULAR, INTERNATIONAL, or LOCAL tab
- **THEN** the pane SHALL switch to the corresponding category (the
  previous pane's posts leave the document)
- **AND** the active tab SHALL be styled with the accent color

#### Scenario: Sidebar widgets

- **GIVEN** the news section is displayed
- **WHEN** the sidebar is rendered
- **THEN** it SHALL show a newsletter widget titled "Subscribe to our
  newsletter" with an email input and a Subscribe button (React island)
- **AND** it SHALL show an ad placeholder widget ("ADVERTISEMENT")

### Requirement: Newsletter form

The system SHALL render the sidebar newsletter form as a React island
with client-side validation.

#### Scenario: Newsletter submit

- **GIVEN** the newsletter form is displayed
- **WHEN** the user enters a valid email and presses Subscribe
- **THEN** the form SHALL show a success message (role="status") and
  clear the input
- **AND** submitting an invalid email SHALL show a per-field error
  (role="alert", aria-invalid) and no success message
- **AND** typing after an error SHALL clear it, and a valid submit after
  an error SHALL show the success message

### Requirement: Video section

The system SHALL render a full-width video section with a centered play
button, date, title, and a strip of six video post cards below.

#### Scenario: Featured video content

- **GIVEN** the page is rendered
- **WHEN** the video section is displayed
- **THEN** it SHALL show a circular play button over a darkened
  background image
- **AND** it SHALL show the date "June 20, 2018" and the title "Traffic
  Problems in Time Square"

#### Scenario: Video card strip

- **GIVEN** the video section is displayed
- **WHEN** the card strip is rendered
- **THEN** it SHALL show six video cards, each with a thumbnail, a play
  icon overlay, a date, and a white title
- **AND** the strip SHALL have a 2px accent-colored top border

### Requirement: Top news grid

The system SHALL render a "top news" grid of six post cards in three
columns.

#### Scenario: Top news content

- **GIVEN** the page is rendered
- **WHEN** the top news section is displayed
- **THEN** it SHALL show six post cards (thumbnail on top, date, title,
  author), laid out 3 per row on desktop

### Requirement: Big add area

The system SHALL render a full-width advertisement placeholder below the
top news grid.

#### Scenario: Add placeholder

- **GIVEN** the page is rendered
- **WHEN** the big add area is displayed
- **THEN** it SHALL show a placeholder ad box ("YOUR AD HERE") with
  100px bottom padding

### Requirement: Footer

The system SHALL render a footer with a centered wordmark, footer nav
links, social icons, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the two-tone wordmark centered over a 2px
  hairline divider
- **AND** it SHALL show the links Contact Us, Closed Captioning, and
  Site Map
- **AND** it SHALL show social icon links (Pinterest, Facebook, Twitter,
  Dribbble, Behance, LinkedIn) with accessible names
- **AND** it SHALL show the copyright line "Copyright © 2026 All rights
  reserved | This template is made with ♥ by Component Dock"

### Requirement: Page composition

The system SHALL compose all sections in a single static Astro page with
header/main/footer landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Bulletin page is built
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in the banner landmark, the
  ticker, hero, news row, video band, top news and big add in main, and
  the footer in contentinfo
- **AND** the document title SHALL be "Bulletin — News Magazine Template"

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

### Requirement: No source-site references in the application

The application SHALL NOT carry the source design's provenance: no file
under `apps/bulletin/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit; where the source paints its own credit
line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/bulletin/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npm run spec:validate` passes for this spec
- [ ] App typechecks (`npx astro check` clean for `apps/bulletin`)
- [ ] Tests at 100% coverage (lines/functions/branches/statements) for the
      app's instrumented source (islands + data; `.astro` files are excluded
      from the coverage tool and verified by the build-output test)
- [ ] Build succeeds (`npm run build -w @free-astro-templates/bulletin`)
- [ ] Section order matches the reference 1:1 (header → ticker → hero →
      news row [tabs | sidebar] → video band → top news → big add → footer)
- [ ] Design tokens from the reference used in `@theme` (accent #ef1b48,
      mist #f0f4f8, ink #232323, inklight #404040, meta #636363, ash
      #8a8a8a, pale #a9a9a9, hairline #d6dfe2, field #d4dfe3, full primary
      scale for the shared Button, Raleway font)
- [ ] Navbar island: two-tone wordmark, two dropdowns
      (aria-expanded/aria-haspopup), header ad, hamburger with a mobile
      menu that closes on link click
- [ ] Ticker: accent "Trending" box + marquee (headline list doubled,
      40s linear infinite)
- [ ] Hero island: 1 large + 2 stacked posts per slide, prev/next wrap,
      5s autoplay
- [ ] NewsTabs island: four tabs (LATEST active), pane swap, active tab
      accent underline; sidebar newsletter island + ADVERTISEMENT box
- [ ] Video band: 63px accent play circle, darkened background, six cards
      under a 2px accent border
- [ ] Top news: six cards 3-per-row; big add placeholder with 100px
      bottom padding
- [ ] Footer: two-tone wordmark over the 2px hairline, nav + six socials,
      pale copyright bar with the Component Dock credit
- [ ] Placeholder images are seeded picsum (no copied assets); icons from
      lucide-react (islands) / inline SVG (static bands); Raleway via ONE
      Google Fonts link
- [ ] `build-output.test.ts` asserts the export: title, section order,
      4 islands collapsed, image seeds, anchor targets, and the Component
      Dock footer link
- [ ] `TEMPLATES.md` updated by the implementer (`[~]` → `[x]` on lines
      278 AND 2290 "Newsflex")
- [ ] README status counts regenerated after bookkeeping
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
