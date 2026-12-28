# Template: Glossy (Megazine/Blog Template)

## Purpose

Glossy is a single-page magazine/blog template ported into the
free-astro-templates monorepo: a tall header-top bar with social icons
(left), a centered text logo and a search/About/Subscribe cluster
(right); a navbar whose active/hover links are coral `#ff7a7f`, whose
Blog item opens a CSS dropdown and whose toggle flips `.dark` on the
document root; a full-width asymmetric featured grid; an "Editor Picks"
section (centered heading + big card + horizontal rows + full-width ad
banner); a "Travel News" video section on light-pink `#fbf1f2` with a
70px white circular play button and comment/like/view counts; two
"Fashion News" blocks (3-column cards, 2-column latest rows); and a
four-widget footer (About Us, Contact Info, Important Link, Newsletter)
with a copyright bar.

It is an Astro recreation of the ColorLib **"Eden"** entry in
TEMPLATES.md, built under a different name with the monorepo stack:
Astro (static output) + React islands only where behaviour demands it +
Tailwind CSS 4 + TypeScript. The React pipeline's finished
`apps/glossy` port is the primary reference — it already implemented
this design faithfully (its spec `openspec/specs/template-glossy/spec.md`
records the analyzed source, stylesheet tokens and live-preview DOM
findings); this spec records the Astro-specific translation decisions
on top of it.

## Design reference (replication findings)

- **Original:** ColorLib "Eden" — Megazine HTML template
  (source: https://colorlib.com/wp/template/eden/); screenshot
  `eden-free-template.jpg` recorded in TEMPLATES.md.
- **Primary reference:** the React repo's `apps/glossy` source
  (`App.tsx`, `data.ts`, `index.css`, `components/*`) — read
  2026-12-28. Its spec records the stylesheet token analysis (coral
  `#ff7a7f` brand, `#33353b` headings, `#797979` body, `#fbf1f2`
  section background) and the live-preview DOM order.
- **Structure (1:1 with the React port; section order from the React
  reference):**
  1. Header top bar (static `.astro`, `border-b border-borderline`):
     the five brand marks Facebook/Twitter/Instagram/Skype/Vimeo LEFT
     (`aria-label` each, `h-[18px] w-[18px]`, `hover:text-brand`), the
     centered `font-display text-3xl font-bold` "Glossy." wordmark
     link, and RIGHT the search icon link (`aria-label="Search"`),
     "About" and "Subscribe" links — on `md:` the grid row is a 100px
     line-height (`md:[line-height:100px]`).
  2. Navbar (the FIRST React island, `client:load` — the whole
     `nav[aria-label="Main"]` bar): `border-b border-borderline
bg-white`, the six entries Home (active → `text-brand`),
     Categories, Archive, Blog (dropdown → Blog, Blog Details — the
     dropdown stays CSS `group-hover`/`group-focus-within`, exactly as
     the reference wires it), Latest news, Contact us; and the
     `h-9 w-9 rounded-full` dark toggle (`aria-label="Toggle dark
mode"`, `aria-pressed`) which toggles `.dark` on
     `document.documentElement` (Moon ⇄ Sun glyph). The reference
     declares no `dark:` styling and no persisted preference — the
     class flip is the whole behaviour, kept verbatim.
  3. Featured grid (`aria-label="Featured posts"`, static `.astro`):
     `lg:grid-cols-12` with col-span 5 (large card 760×520), col-span
     4 (`text-center` card 600×520) and col-span 3 (two stacked cards
     420×250 in a `justify-between` column).
  4. Editor Picks (`aria-label="Editor Picks"`, static `.astro`):
     `SectionHeading` (h3 + 70×2px `after:bg-brand` underline +
     subtitle), col-span 6 featured card (760×520) + col-span 6 two
     `sm:flex-row` horizontal rows (420×300), then the full-width ad
     banner (`glossy-ad` 1200×150, `aria-label="Advertisement"`).
  5. Travel News (`aria-label="Travel News"`, static `.astro`,
     `bg-blush`): SectionHeading; col-span 7 video article — 800×450
     thumb under the absolute-centered 70px white circular play link
     (`aria-label="Play video"`, `hover:scale-110`, solid Play glyph),
     category/date, h4, and the comment/like/view `<ul>` (MessageCircle
     "05 comment", Heart "0 like", Eye "1k view") — plus col-span 5
     two horizontal side posts (420×260).
  6. Fashion News (ONE static `.astro` section with a single
     `aria-label="Fashion News"` — the reference wraps both blocks in
     one landmark): a `md:grid-cols-3` card grid (3 posts, 500×340)
     and a `md:grid-cols-2` latest-news grid (4 horizontal posts,
     420×260), each under its own SectionHeading.
  7. Footer (static `.astro` + the Newsletter island inside the fourth
     widget): `border-t border-borderline bg-white`, `pt-[115px]`
     4-column widget grid — About Us (blurb + `font-display text-2xl`
     "Glossy." link), Contact Info (Address/Phone/Email rows), Important
     Link (five links), Newsletter (blurb + island) — then the
     `border-t` bottom bar: "© <year> All rights reserved | This
     template is made with ♥ by Component Dock" (heart
     `inline h-3.5 w-3.5 text-brand`, credit `target="_blank"`) and the
     four footer brand marks Facebook/Twitter/Dribbble/Linkedin.
- **Islands (exactly TWO, both `client:load`):** `Navbar` (nav +
  dropdown + dark toggle) and `Newsletter` (mounted inside
  `Footer.astro` — zod-free regex validation matching the reference:
  empty/malformed → inline `role="alert"` "Please enter a valid email
  address."; valid → the form is REPLACED by `role="status"` "Thank
  you for subscribing!"). Everything else — header top, all five
  content sections, the post cards, section headings, footer chrome —
  is static `.astro` (hover states are CSS).
- **Anchor normalization (repo convention):** the reference's dead
  `href="#"` anchors all render `href="#home"`, with `id="home"` on
  the static `<header>`; no `href="#"` ships.
- **Imagery:** seeded picsum placeholders only
  (`picsum.photos/seed/glossy-*/<w>/<h>`, 18 refs — 17 card/video
  images + the ad banner), every `<img>` `loading="lazy"`; the logo is
  a text wordmark (no asset copied); brand marks are inline SVG paths,
  UI glyphs are lucide geometry rendered as static SVG (islands import
  the same glyphs from lucide-react).
- **Typography:** Josefin Sans (headings, `--font-display`) + Open Sans
  (body/UI, `--font-sans`) via ONE Google Fonts `<link>`.
- **Tokens in the app `@theme` (from the reference's `index.css`,
  verbatim):** brand `#ff7a7f`, heading `#33353b`, body `#797979`,
  blush `#fbf1f2`, borderline `#e8edf1`, inputborder `#f0e9ff`,
  metagray `#999999`; base layer paints `body` `#ffffff` /
  `#797979`. No dark variant: the design ships no `dark:` classes, so
  the built CSS carries no `.dark` rules — the toggle only flips the
  class, exactly as the reference does.

## Requirements

### Requirement: Header top bar

The system SHALL render a header-top bar with social icons on the left,
the site logo centered, and a search icon + About/Subscribe links on the
right.

#### Scenario: Header top content

- **GIVEN** the Glossy page is rendered
- **WHEN** the page loads
- **THEN** the header-top bar SHALL show social icons (Facebook,
  Twitter, Instagram, Skype, Vimeo) on the left
- **AND** the site logo SHALL be centered in the bar
- **AND** the bar SHALL show a search icon link, an "About" link, and
  a "Subscribe" link on the right

### Requirement: Navigation bar

The system SHALL render a navigation bar below the header-top bar with
links to Home, Categories, Archive, Blog (with dropdown), Latest news,
and Contact us, and a dark-mode toggle. The navbar ships as ONE React
island (`client:load`) because the toggle carries behaviour; the
dropdown itself stays CSS-driven.

#### Scenario: Navbar content

- **GIVEN** the Glossy page is rendered
- **WHEN** the navbar is displayed
- **THEN** it SHALL show links Home, Categories, Archive, Blog, Latest
  news, and Contact us
- **AND** Home SHALL be styled as the active item in the brand color
- **AND** hovering a link SHALL change its color to the brand color
  `#ff7a7f`

#### Scenario: Blog dropdown

- **GIVEN** the navbar is rendered
- **WHEN** the user hovers or focuses the Blog item
- **THEN** a dropdown SHALL open with "Blog" and "Blog Details" links

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode (`aria-pressed`,
  Moon ⇄ Sun)

### Requirement: Featured grid (fullwidth block)

The system SHALL render an asymmetric featured grid: one large post card
(image, category, title, date/author), one centered post card, and two
stacked smaller post cards.

#### Scenario: Featured grid content

- **GIVEN** the page is rendered
- **WHEN** the featured block is displayed
- **THEN** it SHALL show a large card with an image, a category link
  ("Tours & Travel"), a level-4 heading, and a date/author meta line
- **AND** it SHALL show a centered-style card (category, heading, meta)
- **AND** it SHALL show two stacked smaller cards with category +
  heading

### Requirement: Editor Picks section

The system SHALL render an "Editor Picks" section with a centered
heading and subtitle, a large featured card, two horizontal
image-left/text-right cards, and a full-width ad banner at the bottom.

#### Scenario: Editor Picks content

- **GIVEN** the page is rendered
- **WHEN** the Editor Picks section is displayed
- **THEN** it SHALL show the heading "Editor Picks" with a subtitle
- **AND** it SHALL show a large featured post card with image,
  category, heading, and meta
- **AND** it SHALL show two horizontal cards with the image on the left
  and details on the right

#### Scenario: Ad banner

- **GIVEN** the Editor Picks section is rendered
- **WHEN** the section bottom is inspected
- **THEN** it SHALL show a full-width advertisement banner placeholder

### Requirement: Travel News video section

The system SHALL render a "Travel News" section on a light-pink
background with a video post (thumbnail, circular play button,
category/date, heading, comment/like/view counts) and additional post
cards.

#### Scenario: Travel News content

- **GIVEN** the page is rendered
- **WHEN** the Travel News section is displayed
- **THEN** it SHALL use the light-pink section background `#fbf1f2`
- **AND** it SHALL show the heading "Travel News" with a subtitle
- **AND** it SHALL show a video post with a circular play button
  overlaid on the thumbnail
- **AND** the video post SHALL show comment, like, and view counts in
  the meta line

#### Scenario: Play button

- **GIVEN** the Travel News video post is rendered
- **WHEN** the play button is inspected
- **THEN** it SHALL be a focusable link with the accessible label
  "Play video"

### Requirement: Fashion News blocks

The system SHALL render two "Fashion News" blocks: a three-column card
grid and a two-column latest-news grid, each with a centered heading and
subtitle.

#### Scenario: Three-column block

- **GIVEN** the page is rendered
- **WHEN** the first Fashion News block is displayed
- **THEN** it SHALL show the heading "Fashion News" with a subtitle
- **AND** it SHALL show exactly three post cards, each with a
  thumbnail, category/date meta, and a heading

#### Scenario: Two-column latest news block

- **GIVEN** the page is rendered
- **WHEN** the second Fashion News block is displayed
- **THEN** it SHALL show the heading "Fashion News" with a subtitle
- **AND** it SHALL show a two-column grid of four post cards with
  thumbnail, meta, and heading

### Requirement: Footer

The system SHALL render a footer with four widget columns (About Us,
Contact Info, Important Link, Newsletter), a copyright bar, and social
links. The Newsletter widget's form is a React island
(`client:load`); the rest of the footer is static `.astro`.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show an "About Us" widget with a blurb and the site
  logo
- **AND** it SHALL show a "Contact Info" widget with address, phone,
  and email
- **AND** it SHALL show an "Important Link" widget with a link list
- **AND** it SHALL show a "Newsletter" widget with an email input and a
  rounded submit button in the brand color

#### Scenario: Newsletter form

- **GIVEN** the Newsletter widget is rendered
- **WHEN** the user submits the email form with an invalid value
- **THEN** the form SHALL show an inline `role="alert"` per-field error
  ("Please enter a valid email address.") and stay mounted
- **AND** on a valid value it SHALL replace the form with a
  `role="status"` confirmation ("Thank you for subscribing!")

#### Scenario: Footer bottom bar

- **GIVEN** the footer is rendered
- **WHEN** the bottom bar is inspected
- **THEN** it SHALL show a copyright line with the current year
- **AND** it SHALL show social links (Facebook, Twitter, Dribbble,
  LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Glossy app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header (top bar + navbar island)
  in the banner landmark, all sections in the main landmark, and the
  footer in the contentinfo landmark
- **AND** the document title SHALL be "Glossy — Megazine Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (README rule: footer MUST link Component Dock
branded "Component Dock"). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit
line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/glossy/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit; where the source paints its own credit
line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/glossy/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-glossy`.
- [x] App renders every band 1:1 in the order above (header top →
      navbar → featured grid → editor picks + ad → travel news →
      fashion news ×2 → footer).
- [x] Header-top shows five brand marks, the centered wordmark and the
      search/About/Subscribe cluster; no anchor is a dead `href="#"`;
      the static `<header>` carries `id="home"`.
- [x] Navbar shows the six entries with Home active in `#ff7a7f`, the
      Blog → Blog Details CSS dropdown, and the dark toggle flipping
      `.dark` on `<html>` with `aria-pressed` + Moon ⇄ Sun.
- [x] Featured grid is the 5/4/3 asymmetric split; Editor Picks shows
      heading + featured card + two horizontal rows + full-width ad
      banner.
- [x] Travel News sits on `#fbf1f2` with the 70px circular "Play
      video" link and the comment/like/view counts; Fashion News ships
      the 3-card and 4-row blocks.
- [x] Footer shows the four widgets, the © line with the brand heart
      and the Component Dock link, and the four footer socials.
- [x] Newsletter rejects invalid input (inline `role="alert"`) and
      confirms a valid one (`role="status"`, form unmounted).
- [x] Tokens live in `@theme` (`#ff7a7f`, `#33353b`, `#797979`,
      `#fbf1f2`, `#e8edf1`, `#f0e9ff`, `#999999`; Josefin Sans +
      Open Sans) and compile into the shipped CSS — asserted
      token-by-token by the build-output test.
- [x] All images are seeded picsum placeholders
      (`picsum.photos/seed/glossy-*`, 18 refs, all `loading="lazy"`);
      logo recreated as the text wordmark "Glossy.".
- [x] Exactly TWO React islands (Navbar, Newsletter, both
      `client:load`); every other band is static `.astro`.
- [x] No app file mentions ColorLib, the source domain or the source
      name; no copied assets.
- [x] `npx astro check` clean for this app.
- [x] `npx vitest run` all green with 100% statements/branches/
      functions/lines (`.astro` files excluded from coverage — verified
      by `astro check` + the build-output test instead).
- [x] `npm run build` succeeds (dist/ produced).
