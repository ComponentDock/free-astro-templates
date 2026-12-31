# Template: Bullion (Crypto News Template)

## Purpose

Bullion is a single-page cryptocurrency news magazine template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib free "Newsbit" website template design
(source: https://colorlib.com/wp/template/newsbit/), built under a DIFFERENT
name (Bullion — a gold standard for a bitcoin/gold-accented news template,
per the monorepo naming mandate), with the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript, with two React islands for the
header (search toggle + dropdown + mobile menu) and the newsletter form.

## Design reference (replication findings)

- **Original:** ColorLib "Newsbit" — bitcoin / cryptocurrency news magazine
  template (source: https://colorlib.com/wp/template/newsbit/). TEMPLATES.md
  has TWO copies of this item (lines 277 and 2289 — mark EVERY copy `[x]`
  when done).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/bullion` (app source + `src/index.css` tokens),
  ported section-for-section. **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/newsbit/` and the TEMPLATES.md
  screenshot (`newsbit-free-template.jpg`). The demo brands itself
  "Newsbit"; the recreation keeps the assigned name **Bullion**.
- **Visual design (from the reference port + the source stylesheet):** crypto
  news magazine on white. Dark charcoal `#191919` utility top bar (light-grey
  `#aaa` links left: About / Advertise / Submit Press Release / Contact;
  5 social icon links right: Facebook / Twitter / Google / Instagram /
  Bitcoin). White header: bold uppercase "Bullion" wordmark left; uppercase
  desktop nav (NEWS / GUIDES & ANALYTICS with a PAGE 1–PAGE 2 dropdown /
  EVENTS / EXPLAINED / CONTACT — the source's "ICON CLAENDER" typo recreated
  as CONTACT); expanding search form (placeholder "Search here", 45px input
  with 1px accent border + 45×45 submit); `lg:hidden` hamburger. Hero
  mosaic: 600px-tall `lg:grid-cols-3 lg:grid-rows-3` — one big story
  (2×2 cells, 1200×800 photo) over a two-story stack in the right third,
  plus a bottom row of three stories; every tile has a bottom-up black
  gradient (`to-t from-black/70 via-black/40 to-black/10`), white caption
  (bold headline + StoryMeta: "by <accent author>" + date + bolt view count
  - chat comment count), `group-hover:scale-105` image zoom. Main row
    (`max-w-7xl lg:grid-cols-3`, left column spans 2): "RECENT NEWS"
    (uppercase section title with 1px `#ccc` underline — one 600×450 image
    card + four 100×100-thumbnail mini posts) then "CRYPTO MINING NEWS"
    (five image cards in `md:grid-cols-2`) + a bordered accent "VIEW MORE
    CRYPTO MINING EVENTS" button (45px, 1px `#F9B500` border, 2px radius,
    accent text, hover fills accent with black text). Right sidebar: solid
    `#F9B500` price ticker (six `1 BTC = $13,2323`-style rows, white bottom
    borders), "POPULAR POSTS" four mini posts, a dark-overlay banner
    ("Available for mobile & desktop" + accent underlined "Download for
    free"), and the NEWSLETTER widget (blurb + 45px email input with 1px
    accent border + 45×45 accent paper-plane submit button). Very dark
    `#191919` footer: white "Bullion" wordmark + blurb + copyright line with
    an accent heart and the Component Dock credit; two "MOST POPULAR"
    columns (accent headings, bold white headlines, ash bylines, `white/20`
    dividers); `white/20` divider; bottom bar with legal links left (Terms &
    Conditions / Privacy policy / Jobs advertising / Contact us) and the same
    5 social icons right. Brand accent is bright golden yellow `#F9B500`;
    text near-black `#111` on white; font **Encode Sans Expanded** (Google
    Fonts, 300–800), body 14px / line-height 1.7.
- **Design tokens (from the React reference `src/index.css`, which measured
  them from the original stylesheet):** accent golden yellow **`#f9b500`**
  (author names, view/comment icons, ticker bg, button borders/fills,
  newsletter button, footer headings, "Download for free"), dark charcoal
  **`#191919`** (top bar + footer bg), ink near-black **`#111`** (bylines
  on white, banner overlay, text on accent fills), greys meta `#888` /
  ash `#aaa` / subline `#ccc` / softedge `#ddd` / separator `#eee`, plus a
  full primary scale (50 `#fef8e0` … 900 `#8f6800`, 600 `#f9b500`,
  700 `#d99d00`) so the shared ButtonLink renders the accent "view more"
  button; font **Encode Sans Expanded** (Google Fonts, 300–800), body
  14px, line-height 1.7.
- **Recreation decisions (carried over from the React reference):** photos →
  seeded picsum placeholders (`picsum.photos/seed/bullion-<n>/<w>/<h>` —
  hero 1200×800 / 600×450 crops, cards 600×450, thumbs 100×100, banner
  `bullion-banner-1`); icons → lucide-react geometry inside the two islands
  (Search, X, Menu, ChevronDown, Zap, MessageCircle, Send) and inline SVG
  in the static bands (Heart, Zap, MessageCircle, the 5 brand glyphs
  `viewBox="0 0 24 24"` `fill="currentColor"`); Encode Sans Expanded via
  ONE Google Fonts `<link>`; logos recreated as text wordmarks (dark
  "Bullion" in the header on white, white in the footer); the source's
  faint world-map watermark is dropped; nav labels uppercase (the source's
  "ICON CLAENDER" typo recreated as "Contact"); the "VIEW MORE" button
  links to `#more`; newsletter validation uses the repo's regex helper
  (no zod dependency) with per-field `role="alert"` error and `role="status"`
  success, input cleared on success — identical behaviour to the reference.
- **Structure (1:1, section order):** top utility bar → white header
  (wordmark / expanding search / desktop nav + dropdown / hamburger +
  mobile menu) → hero mosaic → main row (RECENT NEWS + CRYPTO MINING NEWS
  - view-more button | sidebar: ticker, POPULAR POSTS, download banner,
    NEWSLETTER) → dark footer (brand column, two MOST POPULAR columns,
    divider, bottom bar).
- **Component Dock attribution:** the source's own credit line ("…made
  with ♥ by …") is replaced by the Component Dock credit (link to
  https://www.componentdock.com/) — chrome, not source copy.

Bullion lives in `apps/bullion` and uses shared components from
`packages/ui` (ButtonLink, cn) plus the shared tokens stylesheet.

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                            |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#f9b500` | live sheet paints it ×20 — `background` on `.bg-primary`; styles.css (77,811 B, sha256 f0d0fd35e2b5) · <https://preview.colorlib.com/theme/newsbit/> |

Recorded so the palette is machine-readable: the prep already states this colour in its design notes, and this row carries the same value with the live-sheet evidence.

## Requirements

### Requirement: Utility top bar

The system SHALL render a dark charcoal top bar above the header with
utility links on the left and social icon links on the right.

#### Scenario: Top bar content

- **GIVEN** the Bullion page is rendered
- **WHEN** the page loads
- **THEN** a `#191919` bar SHALL show links About, Advertise, Submit
  Press Release, and Contact on the left in light grey (`#aaa`)
- **AND** five social icon links (Facebook, Twitter, Google, Instagram,
  Bitcoin) SHALL be visible on the right

### Requirement: Header with search and navigation

The system SHALL render a white header with a wordmark logo, a search
toggle with expanding search form, a desktop navigation menu with a
dropdown, and a mobile hamburger menu, as a React island.

#### Scenario: Header content

- **GIVEN** the header is displayed
- **WHEN** the page loads
- **THEN** the site wordmark "Bullion" SHALL appear on the left in dark
  text
- **AND** uppercase nav links SHALL be shown on the right: NEWS, GUIDES &
  ANALYTICS, EVENTS, EXPLAINED, CONTACT
- **AND** the GUIDES & ANALYTICS item SHALL open a dropdown submenu with
  two page links (PAGE 1, PAGE 2)

#### Scenario: Search toggle

- **GIVEN** the header is displayed
- **WHEN** the user presses the search toggle button
- **THEN** an expanding search form SHALL appear with an input
  placeholder "Search here" and a search submit button
- **AND** pressing the toggle again SHALL collapse the form

#### Scenario: Mobile menu

- **GIVEN** the header is rendered on a narrow viewport
- **WHEN** the user presses the hamburger toggle
- **THEN** a collapsible menu SHALL open with the same uppercase nav
  links and the dropdown items
- **AND** pressing the toggle again, or choosing any link in it, SHALL
  close it

### Requirement: Featured story mosaic

The system SHALL render a 600px-tall featured-story mosaic: one large
story over a two-story stack, plus a bottom row of three stories, each
with an image, a bottom-up gradient overlay, a bold headline, and
author/date/view/comment meta.

#### Scenario: Mosaic layout

- **GIVEN** the featured mosaic is displayed
- **WHEN** the page loads
- **THEN** a large story (2/3 width) SHALL be shown on the left of the
  top rows with a bold white headline and meta (byline in the accent
  color, date, view count, comment count)
- **AND** two stacked stories SHALL fill the right third of the top rows
- **AND** three stories SHALL fill the bottom row
- **AND** every story SHALL overlay its image with a bottom-up black
  gradient and render white caption text at the bottom
- **AND** on a narrow viewport the mosaic SHALL stack into full-width
  fixed-height rows

### Requirement: Recent news and crypto mining news

The system SHALL render a two-column main section: a left column with
"RECENT NEWS" (one image card plus four mini posts) and "CRYPTO MINING
NEWS" (five image cards) with a bordered "view more" button, and a right
sidebar.

#### Scenario: Recent news column

- **GIVEN** the main section is displayed
- **WHEN** the page loads
- **THEN** an uppercase "RECENT NEWS" section title SHALL appear with a
  1px light underline
- **AND** one large card SHALL show a 600×450 image, a bold headline, a
  meta row (byline, date, view count, comment count), and a paragraph
- **AND** four mini posts SHALL each show a 100×100 thumbnail, a bold
  headline, and a byline/date line

#### Scenario: Crypto mining news and view-more button

- **GIVEN** the main column is displayed
- **WHEN** the page loads
- **THEN** an uppercase "CRYPTO MINING NEWS" title SHALL appear followed
  by five image cards with bold headlines and meta rows
- **AND** a "VIEW MORE CRYPTO MINING EVENTS" button SHALL be shown with
  a 1px accent border, 2px radius, and accent text
- **AND** hovering the button SHALL fill it with the accent color and
  darken the text to black

### Requirement: Sidebar with ticker, popular posts, banner, and newsletter

The system SHALL render a right sidebar with a solid-accent price
ticker, a "POPULAR POSTS" mini list, a dark-overlay download banner, and
a newsletter subscribe form (React island).

#### Scenario: Sidebar widgets

- **GIVEN** the sidebar is displayed
- **WHEN** the page loads
- **THEN** a ticker list with a solid `#f9b500` background SHALL show six
  rows of cryptocurrency prices (e.g. "1 BTC = $13,2323") separated by
  white lines
- **AND** a "POPULAR POSTS" list SHALL show four mini posts with
  100×100 thumbnails
- **AND** a banner SHALL show "Available for mobile & desktop" over a
  dark image overlay with an accent-colored "Download for free" link
- **AND** a "NEWSLETTER" block SHALL show a description, an email input
  with a 1px accent border, and a solid-accent paper-plane submit button

#### Scenario: Newsletter submit

- **GIVEN** the newsletter form is displayed
- **WHEN** the user enters an email and presses the submit button
- **THEN** the form SHALL show a success message and clear the input
- **AND** submitting an invalid email SHALL show a validation error and
  no success message
- **AND** a valid submit after an error SHALL clear the error and show
  the success message

### Requirement: Footer

The system SHALL render a dark charcoal footer with a brand column
(wordmark, blurb, copyright with Component Dock credit), two "MOST
POPULAR" link columns, and a bottom bar with legal links and social
icons.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a white "Bullion" wordmark, a blurb paragraph,
  and the copyright line "Copyright © <year> All rights reserved | This
  template is made with ♥ by …" ending in the Component Dock credit
- **AND** two "MOST POPULAR" columns SHALL list bold white headlines
  with dates under accent-colored headings
- **AND** a bottom bar SHALL show links (Terms & Conditions, Privacy
  policy, Jobs advertising, Contact us) on the left and the five social
  icons on the right in light grey

### Requirement: Page composition

The system SHALL compose all sections in a single static page with
header/main/footer landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Bullion page is built
- **WHEN** the page loads
- **THEN** the page SHALL compose the top bar and header in the banner
  landmark, the hero mosaic and main row in main, and the footer in
  contentinfo
- **AND** the document title SHALL be "Bullion — Crypto News Template"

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
under `apps/bullion/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit; where the source paints its own credit
line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/bullion/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npm run spec:validate` passes for this spec
- [ ] App typechecks (`npx astro check` clean for `apps/bullion`)
- [ ] Tests at 100% coverage (lines/functions/branches/statements) for the
      app's instrumented source (islands + data; `.astro` files are excluded
      from the coverage tool and verified by the build-output test)
- [ ] Build succeeds (`npm run build -w @free-astro-templates/bullion`)
- [ ] Section order matches the reference 1:1 (top bar → header → hero
      mosaic → main row [recent news / crypto mining / sidebar] → footer)
- [ ] Design tokens from the reference used in `@theme` (accent #f9b500,
      dark #191919, ink #111, greys #888/#aaa/#ccc/#ddd/#eee, Encode Sans
      Expanded font, full primary scale for the shared ButtonLink)
- [ ] Hero mosaic: 600px container, 2/3-1/3 top rows (big story + 2 stack) + bottom row (3 stories), bottom-up black gradient, white captions
      with accent byline + view/comment counts, hover image zoom
- [ ] Section titles: uppercase bold with 1px #ccc underline (p-title
      pattern)
- [ ] Cards: 600×450 images, bold headlines, meta rows (byline, date, bolt
      count, chat count); mini posts 100×100 thumbnails
- [ ] View-more button: 45px, 1px solid accent border, radius 2px, accent
      text, hover = accent bg + black text
- [ ] Price ticker: solid #f9b500 bg, six rows, white row separators,
      centered bold text
- [ ] Newsletter island: 45px input with 1px accent border, 45×45 accent
      paper-plane button (hover black bg), zod-free regex validation with
      role="alert" error / role="status" success and input cleared
- [ ] Header island: expanding search form, GUIDES & ANALYTICS dropdown
      (aria-expanded/aria-haspopup), lg:hidden hamburger with mobile menu
      that closes on link click
- [ ] Footer: #191919 bg, white wordmark + blurb + copyright, two MOST
      POPULAR columns with accent headings, bottom bar with legal links +
      social icons
- [ ] Placeholder images are seeded picsum (no copied assets); icons from
      lucide-react (islands) / inline SVG (static bands); Encode Sans
      Expanded via ONE Google Fonts link
- [ ] `build-output.test.ts` asserts the export: title, section order,
      2 islands collapsed, image seeds, anchor targets, and the Component
      Dock footer link
- [ ] `TEMPLATES.md` updated by the implementer (`[~]` → `[x]` on lines
      277 AND 2289 "Newsbit")
- [ ] README status counts regenerated after bookkeeping
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
