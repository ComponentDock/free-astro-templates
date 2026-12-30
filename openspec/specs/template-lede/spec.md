# Template: Lede (News Magazine Template)

## Purpose

Lede is a single-page news/magazine website template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib free "Magazine" website template design
(source: https://colorlib.com/wp/template/magazine/), built under a DIFFERENT
name (Lede — the opening section of a news story, matching the design's
newsroom character) per the monorepo naming mandate, with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript, with two React islands
for the interactive header and the newsletter form.

## Design reference (replication findings)

- **Original:** ColorLib "Magazine" — news/magazine template. TEMPLATES.md
  has TWO copies of this item (lines 272 and 2280; duplicate lines exist for
  some items; implementer must mark ALL copies when done — ROW-MULTI, grouped
  by demo URL `componentdock-demo-lede.surge.sh`).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/lede` (app source + `src/index.css` tokens),
  ported section-for-section. **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/magazine/` and the TEMPLATES.md
  screenshot (`magazine-free-template.jpg`) — cross-checked, all match. The
  demo brands itself "Lede"; the recreation keeps that assigned name.
- **Visual design:** classic news-magazine layout on a light gray page
  (`#ecf0f1`). Three-row header: a dark navy (`#04091e`) top bar (4 social
  glyphs left, phone + `mailto:` right), a white logo strip (round pink-red
  "L" badge + wordmark left, 728×90 banner ad right), and a navy nav bar
  (uppercase links, "Post Types" click dropdown, bordered search form,
  hamburger below `lg` → mobile menu). Below: a white hero band with one
  large feature card (2/3 width) + two stacked cards (1/3), each with a
  `bg-black/40` scrim, a pink-red tag pill, white title and meta line. Then
  a breaking-news ticker strip (white, "Breaking News:" in pink-red). The
  body is a `lg:grid-cols-12` split: 8-column main column (Latest News
  rows, a 728×90 ad, Popular Posts feature + 2-card grid, Relavent Stories
  rows) and a 4-column sidebar (Editor's Pick card + 3 minis, a 300×250 ad,
  Newsletter form, Most Popular 4 minis, 4 colored Social Network rows).
  Navy footer: 4 link columns + an "Instragram Feed" 4×2 tile grid, then a
  copyright line with a pink-red heart and 4 social glyphs, and the
  Component Dock credit line.
- **Structure (1:1, index page):** header (top bar → logo strip → nav) →
  `main` (top posts hero → breaking ticker → 12-col grid: latest news +
  ad + popular posts + relevant stories | sidebar) → footer (widgets +
  instagram grid + copyright + credit).
- **Design tokens (from the React reference `src/index.css`, which measured
  them from the original stylesheet):** navy **`#04091e`** (top bar, nav,
  section-title pills, footer), pink-red accent **`#f6214b`** (tag pills,
  breaking-news label, subscribe button, title hover) with a full primary
  scale (50 `#fef1f4` … 900 `#8f112f`, 500/600 both `#f6214b`, 700
  `#d40f38`), heading **`#222222`**, body **`#777777`**, page bg
  **`#ecf0f1`**, social rows fb **`#4c63a2`** / tw **`#69c9ff`** / yt
  **`#c41713`** / rss **`#f17300`**; font **Poppins** (300/400/500/600)
  via one Google Fonts `<link>`, body weight 300.
- **Recreation decisions (carried over from the React reference):** photos →
  seeded picsum placeholders (`picsum.photos/seed/lede-<slug>/<w>/<h>` —
  ad-1, hero-1…3, news-1…4, ad-2, pop-1…7, rel-1…3, side-1…4, side-ad,
  ig-1…8 = 32 seeds); icons → lucide-react geometry (Phone, Mail,
  ChevronDown, Menu, X, Search, User, CalendarDays, MessageCircle, Heart)
  rendered inline in `.astro` / in the islands, plus 6 inline-SVG brand
  glyphs (Facebook, Twitter, Dribbble, Behance, Youtube, Rss —
  `viewBox="0 0 24 24"`); fonts via Google Fonts `<link>`; no assets copied.
- **Astro interactivity policy (this repo):** everything ships as static
  `.astro` markup except **exactly TWO React islands, both `client:load`:
  `Navbar`** (Post Types dropdown open state, hamburger ⇄ mobile menu swap,
  search forms) and **`Newsletter`** (submit → swap the form for a
  `role="status"` confirmation). TopBar, LogoStrip, TopPosts, NewsTicker,
  LatestNews, AdWidget, PopularPosts, RelevantStories, the sidebar widgets
  and Footer carry no handlers in the reference, so they ship with zero JS.
  `.astro` files are excluded from the coverage tool and are verified by
  `npx astro check` plus the build-output test (see docs/verification.md).
- **Anchor normalization (documented deviation):** the reference ships dead
  anchors (`#breaking`, `#post`, `#home`… with no matching ids). The port
  gives every internal link a real target: wrapper `id="top"`, TopPosts
  `id="home"`, Latest News `id="archive"` (+ the ticker link → `#archive`),
  the first Latest News article `id="post"` (all content/dropdown links →
  `#post`), Relevant Stories `id="category"`, Sidebar `id="sidebar"`
  (nav About → `#sidebar`), Footer `id="footer"` (nav Contact →
  `#footer`), AdWidget `id="ad"` (both ad links), SocialNetworks section
  `id="social"` (topbar + footer social glyphs → `#social`) with per-row
  `id="facebook|twitter|youtube|rss"` for the row CTAs, footer instagram
  grid `id="instagram"`. 0 `href="#"`, 0 `href="/"`, 0 dead targets.

Lede lives in `apps/lede` and uses shared code from `packages/ui` (`cn` in
`.astro` frontmatter and inside the islands).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                  | Value                                                      | Evidence in the reference                                                          |
| ---------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Navy (header/footer)   | `#04091e`                                                  | React `src/index.css` `--color-navy`, measured from the original stylesheet        |
| Accent (pills/buttons) | `#f6214b` (primary-500/600)                                | React `src/index.css` `--color-primary-600`, measured from the original stylesheet |
| Heading / body / page  | `#222222` / `#777777` / `#ecf0f1`                          | React `src/index.css` `--color-heading` / `--color-body` / `--color-page`          |
| Social row tones       | fb `#4c63a2` · tw `#69c9ff` · yt `#c41713` · rss `#f17300` | React `src/index.css` `--color-fb/tw/yt/rss`                                       |
| Font                   | Poppins 300/400/500/600 (body weight 300)                  | React `index.html` Google Fonts `<link>`                                           |

## Requirements

### Requirement: Three-row header

The system SHALL render a navy top bar (4 social glyph links, phone number,
`mailto:` link), a white logo strip (brand badge + wordmark linking `#top`,
a 728×90 ad linking `#ad`) and a navy navigation bar.

#### Scenario: Top bar and logo strip

- **GIVEN** the Lede page is rendered
- **WHEN** the header is displayed
- **THEN** the top bar SHALL show social links Facebook, Twitter, Dribbble,
  Behance and the phone/email lines (email as a `mailto:` anchor)
- **AND** the logo strip SHALL show the "Lede" wordmark linking to `#top`
  and a 728×90 advertisement linking to `#ad`

#### Scenario: Desktop navigation

- **GIVEN** the page is rendered
- **WHEN** the nav bar is displayed
- **THEN** it SHALL be a `nav` labelled "Main navigation" with the links
  Home, Archive, Category, About, Contact (Home `text-primary-600`)
- **AND** the "Post Types" control SHALL be a button with
  `aria-expanded="false"` and `aria-haspopup="true"` that reveals five
  post-type links (Standard/Image/Gallery/Video/Audio Post)
- **AND** it SHALL show a `role="search"` form with a search input and a
  submit button

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at any width
- **WHEN** the user presses the hamburger (`aria-expanded="false"`, label
  "Open menu")
- **THEN** a `role="region"` labelled "Mobile menu" with the nav links,
  the Post Types sub-list and a full-width search form SHALL appear
- **AND** pressing the control again (label "Close menu") or choosing any
  link SHALL close it again

### Requirement: Top posts hero

The system SHALL render a white hero band with one large feature card and
two stacked cards, each with a dark scrim, tag pill, title and meta line.

#### Scenario: Hero cards

- **GIVEN** the page is rendered
- **WHEN** the "Top posts" section is displayed
- **THEN** it SHALL show the feature card (`lg:col-span-2`, `h-72
md:h-[480px]`) and two stacked cards (`h-48 md:h-56`) in a
  `lg:grid-cols-3` grid
- **AND** each card SHALL carry the tag pill "Food Habit", the title and
  the meta line (author / date / N Comments) over a `bg-black/40` scrim

### Requirement: Breaking news ticker

The system SHALL render a breaking-news strip between the hero and the
content grid.

#### Scenario: Ticker content

- **GIVEN** the page is rendered
- **WHEN** the ticker is displayed
- **THEN** it SHALL show "Breaking News:" in the accent color followed by
  a link to the headline "Astronomy Binoculars A Great Alternative"

### Requirement: Main column sections

The system SHALL render, in the 8-column main column, Latest News (four
image-left/text-right rows), a 728×90 ad, Popular Posts (one scrim
feature card + a 2-card grid) and Relavent Stories (three rows).

#### Scenario: Section composition

- **GIVEN** the page is rendered
- **WHEN** the main column is displayed
- **THEN** each section SHALL be introduced by the navy uppercase pill
  heading ("Latest News", "Popular Posts", "Relavent Stories")
- **AND** every post row SHALL show a tag pill, a title linking `#post`,
  the meta line and an excerpt
- **AND** the ad SHALL carry `id="ad"` and an "Advertisement" label

### Requirement: Sidebar widgets

The system SHALL render a sidebar with Editor's Pick (feature + three
mini rows), a 300×250 ad, the Newsletter island, Most Popular (four mini
rows) and Social Networks (four colored rows).

#### Scenario: Sidebar content

- **GIVEN** the page is rendered
- **WHEN** the sidebar is displayed
- **THEN** it SHALL be an `aside` labelled "Sidebar" containing the
  "Editor's Pick", "Newsletter", "Most Popular" and "Social Networks"
  widgets
- **AND** the social rows SHALL paint fb/tw/yt/rss tones with counts
  ("983 Likes" etc.) and CTA links

### Requirement: Newsletter island

The system SHALL render the newsletter form as a React island that swaps
the form for a success message on submit.

#### Scenario: Subscribe flow

- **GIVEN** the Newsletter island is hydrated
- **WHEN** the user submits a non-empty email address
- **THEN** the form SHALL be replaced by the success text "Thanks! You are
  now subscribed."
- **AND** submitting an empty/whitespace address SHALL leave the form in
  place with no success message

### Requirement: Footer

The system SHALL render a navy footer with four link columns, an Instagram
tile grid, a copyright line with the accent heart, four social glyphs and
the Component Dock credit line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the widget headings Top Products, Quick Links,
  Features, Resources and "Instragram Feed" (8 tiles linking `#instagram`)
- **AND** the copyright line SHALL read "Copyright © <year> All rights
  reserved | This template is made with ♥ Lede"
- **AND** the credit line SHALL link "Component Dock" to
  `https://www.componentdock.com/`

### Requirement: Page composition

The system SHALL compose all sections in a single static page with the
header/main/footer landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Lede page is built
- **WHEN** `astro build` emits `dist/index.html`
- **THEN** the page SHALL compose header (top bar, logo strip, nav) →
  hero → ticker → 12-col content grid (main | sidebar) → footer in the
  expected order
- **AND** the document title SHALL be "Lede — News Magazine Template"
- **AND** the export SHALL contain exactly TWO `<astro-island>` elements
  (Navbar + Newsletter) with `client="load"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/lede/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

**Documented carve-out:** the source template's name appears in exactly two
mandated copy strings — the document title "Lede — News Magazine Template"
and the meta description's "news & magazine template" — both ported verbatim
from the reference's own copy (the title is asserted by the Page composition
requirement). The build-output test asserts each occurs exactly once in the
export (0 in the stylesheet, 0 in any filename under `apps/lede/`); any
further occurrence is a violation.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/lede/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the source template's name SHALL appear only inside the two
  mandated copy strings (title + meta description)
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `apps/lede` exists with package name `@free-astro-templates/lede`
- [x] `astro.config.mjs` sets `output: 'static'` with the react + tailwindcss
      integrations (no server adapter)
- [x] Poppins 300/400/500/600 via Google Fonts `<link>` in `index.astro`
- [x] Navy `#04091e`, accent `#f6214b`, heading `#222222`, body `#777777`,
      page `#ecf0f1` and the 4 social tones defined in `@theme`
- [x] Section order matches the reference 1:1 (top bar → logo strip → nav →
      hero (1+2 cards) → ticker → 8-col main (latest/ad/popular/relevant) +
      4-col sidebar (editor's pick/ad/newsletter/most popular/social) →
      footer (4 widgets + 8 instagram tiles + credit))
- [x] Exactly TWO React islands (`Navbar`, `Newsletter`, both `client:load`);
      all other bands are static `.astro` with zero JS
- [x] Every internal anchor resolves (0 `href="#"`, 0 `href="/"`, 0 dead
      targets — normalized per the spec's anchor table)
- [x] `.astro` files excluded from coverage; verified by `astro check` +
      `src/build-output.test.ts` (docs/verification.md)
- [x] TDD red executed before implementation
- [x] Four gates pass: `npx astro check` · `npx eslint .` ·
      `npx vitest run` (100% coverage) · `npm run build`
- [x] TEMPLATES.md: mark BOTH Magazine copies (lines 272 and 2280) `[~]` →
      `[x]`
- [x] `npm run readme:status` regenerates README Templates status table
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
