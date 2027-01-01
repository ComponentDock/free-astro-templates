# Template: Sojourn (Travel Blog Template)

## Purpose

Sojourn is a single-page travel/lifestyle blog website template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib "Sasha" starter blog template (see TEMPLATES.md), built under a
DIFFERENT name (Sojourn — a neutral wordmark, per the monorepo naming
mandate), with the monorepo stack: Astro (static output) + Tailwind CSS 4

- TypeScript, with THREE React islands: the two-tier header (slide-in
  navigation panel state), the banner slider (slide/autoplay state), and the
  sidebar newsletter form (email validation). Everything else — the eight-post
  two-column grid, the four remaining sidebar widgets, the Instagram strip
  and the footer — ships as static `.astro` markup with zero JS.

## Design reference (replication findings)

- **Original:** ColorLib "Sasha" — a travel/lifestyle blog template
  (source: https://colorlib.com/wp/template/sasha/).
  TEMPLATES.md in this repo has ONE copy of this item (line 287 —
  ROW-SINGLE; one react demo URL `componentdock-demo-sojourn.surge.sh`;
  mark that row `[x]` when done).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/sojourn` (app source + `src/index.css`
  tokens + tests), ported section-for-section. **Secondary reference:**
  the live preview https://preview.colorlib.com/theme/sasha/ and the
  TEMPLATES.md screenshot (`sasha-free-template.jpg`): light logo bar
  with hamburger, dark nav bar, 50vh banner slider, centered post grid +
  widget sidebar, Instagram strip, minimal footer.
- **Section order (1:1, from the React reference):**
  1. Header — `header-top` light bar: serif wordmark "Sojourn" (link),
     centered `Travel & Lifestyle Blog` tagline (11px uppercase
     `tracking-[0.25em]`), hamburger trigger (`aria-label="Open
navigation menu"`, `aria-controls` the panel id) — then
     `header-bottom`: dark `#171717` nav bar
     (`aria-label="Main navigation"`, hidden until `lg:block`) with the
     five uppercase 11px links Home / Features / Categories / About /
     Contact, Home `aria-current="page"` in rust. Activating the
     hamburger opens a FIXED LEFT slide-in panel (`w-72` white,
     `role="dialog"` `aria-label="Slide-in navigation"` `aria-modal`,
     wordmark + close button, centered links, active item rust) that
     UNMOUNTS on close and locks body scroll while open.
  2. Banner slider (`aria-label="Featured slides"`, `h-[50vh]
min-h-[360px]`): two full-bleed 1600×900 seeded photo slides under
     a `bg-black/25` overlay, centered white content per slide —
     bordered category tag ("Lifestyle"/"Travel"), white uppercase
     `font-serif` `h2` title (34px) "Natural summer" / "Cruise to
     Alaska", white "Read More" button (`rounded-none`, inverts to rust
     on hover); two dot indicators (`Go to slide <n>`, `aria-current`
     on the active), circular prev/next arrows on the left/right edges,
     5000 ms autoplay wrapping at both ends, timer cleared on unmount.
  3. Two-column main grid (`max-w-7xl lg:grid-cols-12`, 8/12 + 4/12):
     - Post grid (`aria-label="Blog posts"`, `bg-white py-14
md:py-[80px]`, `md:grid-cols-2` cards): eight posts — "Cruise to
       Alaska" (full-width, `md:col-span-2`) · "Russian River" ·
       "Workout for the Road" · "California 'Tunnel Tree'" · "Hawaiian
       Prints" · "What to Explore in Key West" (full-width) · "ROAD TRIP
       TRAVEL GEAR" · "Cruising into Spring". Each card: linked 900×560
       seeded thumbnail, rust uppercase 11px category label, serif `h2`
       title link (24px / 28px full-width), `post-meta` list
       (`aria-label="Post meta"`: date · MessageCircle comments count ·
       three inline brand social icons), excerpt, rust "Read more"
       button (`rounded-none`).
     - Sidebar (`aside aria-label="Sidebar"`, centered, five bordered
       `border-hairline p-8` widgets top to bottom): About me (120×120
       round avatar, "Emily Hart", "Travel writer & photographer",
       bio), Newsletter (tagline + email field `#e1e1e1` border +
       full-width rust "Subscribe" button — the validation ISLAND),
       Instagram (3×2 grid of 106×106 tiles, hover → `bg-black/50`
       overlay + `scale-110 skew-x-[5deg]`), Recent Posts (four 100×100
       thumb rows: title + date), Ad placeholder (`border-dashed
border-soft bg-mist`, 300×120 seeded image).
  4. Instagram strip (`aria-label="Instagram strip"`, `border-t
border-hairline`): full-width `grid-cols-3 md:grid-cols-6` of six
     320×320 tiles with the same hover zoom + dark overlay.
  5. Footer (`border-t border-hairline bg-white`): centered row —
     serif wordmark "Sojourn" (link), copyright line `© <year> Sojourn.
All rights reserved. |` + underlined "Component Dock" credit link,
     four brand social icons on the right (`text-ink`).
- **Design tokens extracted from the React reference `src/index.css`
  (measured from the original stylesheet):** primary brand rust
  `#af7152` (`--color-brand`, plus the 50–900 ramp so the shared
  Button/ButtonLink primary variant resolves rust), `--color-ink:
#171717` (dark nav bar, body text), `--color-mist: #f7f7f7`,
  `--color-soft: #e1e1e1` (input borders), `--color-hairline: #eaeaea`
  (dividers), `--color-meta: #999999` (meta text); fonts **Poppins**
  (headings — `--font-serif`), **Lato** (nav/buttons/widget titles —
  `--font-sans`), **Raleway** (body/footer — `--font-body`); sharp
  `rounded-none` buttons (`radius 0`), 50vh slider.

Sojourn lives in `apps/sojourn`. Shared `cn` + `Button`/`ButtonLink`
from `packages/ui` are used inside the two islands that need them
(BannerSlider Read More pill, NewsletterForm submit), so `global.css`
registers `@source ../../../../packages/ui/src` and declares the
primary rust ramp.

## Recreation decisions

- Single-page travel blog in the section order above. Brand name
  "Sojourn" replaces the source's brand word; the source brand never
  appears anywhere in the app.
- **Static vs island split (repo convention, docs/conventions.md):**
  exactly THREE islands, all `client:load` — `Header` (slide-in panel
  mount/unmount + body scroll lock), `BannerSlider` (slide state,
  autoplay, arrows + indicators), `NewsletterForm` (email pattern
  validation with `role="status"`/`role="alert"` feedback). The post
  grid, the four static sidebar widgets, the Instagram strip and the
  footer are static `.astro` (zero JS).
- **Anchors:** the React reference decoratively targets `href="#"`;
  per repo precedent (glyph, sonder, rekindle) every decorative internal
  anchor targets the wrapper `id="top"` — the wordmark, the five desktop
  nav links, the five slide-in links (client-only), the banner Read
  More, the eight post image/title/read-more links, the six Instagram
  tiles, the four recent-post titles, the six strip tiles, the footer
  wordmark and four socials — plus `#main` for the skip link and the
  external Component Dock credit. Each id present exactly once
  (`#top` on the wrapper div, `#main` on `<main>`). Zero `href="#"`,
  zero `href="/"`, every hash target resolves (asserted in
  `build-output.test.ts`).
- Photos → seeded picsum placeholders
  (`picsum.photos/seed/sojourn-<slug>/<w>/<h>`: banner 1600×900, posts
  900×560, writer 120×120, instagram 106×106, recent 100×100, ad
  300×120, strip 320×320); no assets copied.
- Icons → `lucide-react` inside the islands (Menu, X, ChevronLeft,
  ChevronRight, MessageCircle) and the simple-icons brand paths as
  inline SVG in the static `SocialIcons.astro` twin (rendered without
  `xmlns`, Astro static markup precedent; `viewBox="0 0 24 24"` +
  `fill="currentColor"`).
- Fonts: ONE Google Fonts `<link>` in `index.astro` — "Poppins"
  weights 300/400/500/600/700 + "Lato" weights 400/700 + "Raleway"
  weights 400/500/600, the reference's exact request. The document
  title is static in `<head>` (no `document.title` effect): "Sojourn —
  Travel Blog Template".
- The copyright year resolves at BUILD time in the footer frontmatter
  (`© ${new Date().getFullYear()} Sojourn. All rights reserved.`); the
  build-output test asserts the year at TEST time with the same
  expression (midnight-year-rollover rule, PIPELINE Current state).
- The slide-in menu unmounts on close (collapsed SSR state ships
  without it) and closes on the close button, the overlay, or a link
  inside it; body scroll is locked while open and restored on close and
  on unmount.
- The banner `h2` titles live inside the island (the reference
  composes them there); Astro SSRs island markup, so the export still
  carries the headings.
- `aria-invalid` is a boolean prop on the newsletter input — it ships
  `"false"` at rest (React SSR behavior kept from the reference).

## Design tokens (from the React reference `src/index.css`, measured from the original stylesheet)

| Token      | Value                     | Where                                    |
| ---------- | ------------------------- | ---------------------------------------- |
| Brand      | `#af7152` (+ 50–900 ramp) | buttons, hover links, active nav, submit |
| Ink        | `#171717`                 | dark nav bar, body text                  |
| Mist       | `#f7f7f7`                 | ad widget surface                        |
| Soft       | `#e1e1e1`                 | input borders, dashed ad border          |
| Hairline   | `#eaeaea`                 | header/widget/footer borders             |
| Meta       | `#999999`                 | tagline, post meta, widget dates         |
| Font serif | Poppins (Google)          | headings, wordmark, banner titles        |
| Font sans  | Lato (Google)             | nav, buttons, category labels, meta      |
| Font body  | Raleway (Google)          | body paragraphs, footer                  |

## Requirements

### Requirement: Header

The system SHALL render a two-tier header: a light top bar with the site
logo and a hamburger trigger, and a dark navigation bar below it. The
header is a React island (`client:load`) because it owns the slide-in
panel state.

#### Scenario: Header content

- **GIVEN** the Sojourn page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show a light top bar with the site name
  "Sojourn" (wordmark link targeting `#top`), the tagline "Travel &
  Lifestyle Blog", and a hamburger button labelled "Open navigation
  menu"
- **AND** the header SHALL show a dark (`#171717`) navigation bar
  (`aria-label="Main navigation"`, visible from `lg`) with the links
  Home, Features, Categories, About, and Contact — Home marked
  `aria-current="page"` in the rust brand color

#### Scenario: Slide-in menu

- **GIVEN** the header is rendered
- **WHEN** the user activates the hamburger trigger
- **THEN** a fixed left slide-in panel (`role="dialog"`,
  `aria-label="Slide-in navigation"`, `aria-modal="true"`) SHALL open
  showing the site name, a close button ("Close navigation menu") and
  the five navigation links
- **AND** the active navigation item SHALL be highlighted in the rust
  brand color and body scroll SHALL be locked while the panel is open
- **AND** activating the close button, the dark overlay ("Close
  navigation overlay"), or a link inside the panel SHALL close it and
  restore body scroll; unmounting while open SHALL restore body scroll

### Requirement: Banner slider

The system SHALL render a full-width carousel of featured posts, each
slide with an image background, a dark overlay, and centered white
content — a React island (`client:load`) because it owns the slide
state.

#### Scenario: Slider content

- **GIVEN** the page is rendered
- **WHEN** the banner slider (`aria-label="Featured slides"`) is
  displayed
- **THEN** it SHALL show two `sojourn-banner-<n>` 1600×900 seeded
  slides under a `bg-black/25` overlay
- **AND** each slide SHALL contain a bordered category tag
  ("Lifestyle"/"Travel"), a white uppercase serif `h2` title ("Natural
  summer"/"Cruise to Alaska") and a white "Read More" button
  targeting `#top`

#### Scenario: Slide navigation

- **GIVEN** the banner slider is displayed
- **WHEN** the user activates the next control (or the slider
  auto-advances after 5000 ms)
- **THEN** the slider SHALL advance to the following slide, wrapping
  around at both ends, and previous SHALL step backward
- **AND** two indicator buttons SHALL expose `Go to slide <n>` with
  `aria-current="true"` on the active one; the timer SHALL be cleared
  on unmount

### Requirement: Post grid

The system SHALL render a centered two-column grid of blog post cards,
each with a thumbnail, category, title, meta line, excerpt, and a
read-more button, with the first and sixth cards spanning the full
width — static `.astro`, zero JS.

#### Scenario: Post grid content

- **GIVEN** the page is rendered
- **WHEN** the post grid section (`aria-label="Blog posts"`) is
  displayed
- **THEN** it SHALL show eight post cards in a two-column grid
- **AND** the first ("Cruise to Alaska") and sixth ("What to Explore
  in Key West") cards SHALL span the full grid width (`md:col-span-2`)

#### Scenario: Post card structure

- **GIVEN** a post card is displayed
- **WHEN** the user inspects it
- **THEN** it SHALL show a linked 900×560 seeded thumbnail, a rust
  uppercase category label, a serif level-2 title link, a meta list
  (`aria-label="Post meta"`: date, MessageCircle comment count, three
  brand social icons), an excerpt, and a rust "Read more" button
- **AND** every card link SHALL target `#top`

### Requirement: Sidebar widgets

The system SHALL render a right-hand sidebar with About, Newsletter,
Instagram, Recent Posts, and Ad widgets — the four non-newsletter
widgets static `.astro`, the newsletter form a React island
(`client:load`) because it validates input.

#### Scenario: Sidebar content

- **GIVEN** the sidebar (`aria-label="Sidebar"`) is rendered
- **WHEN** the user inspects it
- **THEN** it SHALL show, top to bottom: an "About the author" widget
  (120×120 round avatar, "Emily Hart", "Travel writer &
  photographer", bio), a "Newsletter" widget, an "Instagram" 3×2 grid
  of six 106×106 tiles, a "Recent Posts" list (four 100×100 thumb
  rows: title + date), and an "Advertisement" placeholder

#### Scenario: Newsletter subscribe

- **GIVEN** the sidebar Newsletter widget is rendered
- **WHEN** the user submits an invalid address
- **THEN** the form SHALL show `role="alert"` text "Please enter a
  valid email address." and set `aria-invalid`
- **AND** a valid address SHALL show `role="status"` text "Thanks for
  subscribing!"

#### Scenario: Instagram hover effect

- **GIVEN** an Instagram widget thumbnail is displayed
- **WHEN** the user hovers over it
- **THEN** a `bg-black/50` overlay SHALL appear and the thumbnail
  SHALL `scale-110 skew-x-[5deg]`

### Requirement: Instagram strip

The system SHALL render a full-width Instagram feed strip below the
main content with hover-overlay tiles — static `.astro`, zero JS.

#### Scenario: Strip content

- **GIVEN** the page is rendered
- **WHEN** the section (`aria-label="Instagram strip"`) is displayed
- **THEN** it SHALL show a full-width strip of six `sojourn-strip-<n>`
  320×320 tiles (`grid-cols-3 md:grid-cols-6`)
- **AND** hovering a tile SHALL reveal the dark overlay with the same
  zoom/skew transform

### Requirement: Footer

The system SHALL render a footer with the wordmark, a copyright bar
and social icons — static `.astro`, zero JS.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the serif wordmark "Sojourn" (link to
  `#top`), the copyright line "© <year> Sojourn. All rights reserved."
  and four brand social icons on the right of the row

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Sojourn page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header, the banner slider, the
  post grid and sidebar in the main landmark, the Instagram strip, and
  the footer in order
- **AND** the document title SHALL be "Sojourn — Travel Blog Template"

### Requirement: Design tokens

The app stylesheet SHALL declare the measured palette and fonts via
`@theme` and base-layer rules.

#### Scenario: Palette

- **GIVEN** the app is built
- **WHEN** the bundled CSS is inspected
- **THEN** it SHALL carry the tokens `--color-brand: #af7152`,
  `--color-ink: #171717`, `--color-mist: #f7f7f7`, `--color-soft:
#e1e1e1`, `--color-hairline: #eaeaea` and `--color-meta: #999999`
  plus the primary 50–900 ramp anchored on `#af7152`
- **AND** it SHALL set `scroll-behavior: smooth`, a white body on the
  ink text color with the Raleway body stack, and the brand
  `::selection`

#### Scenario: Fonts

- **GIVEN** the page is rendered
- **WHEN** the document head is inspected
- **THEN** ONE Google Fonts stylesheet link SHALL request Poppins
  weights 300, 400, 500, 600, 700 AND Lato weights 400, 700 AND
  Raleway weights 400, 500, 600
- **AND** `--font-serif` SHALL name Poppins first, `--font-sans` SHALL
  name Lato first, and `--font-body` SHALL name Raleway first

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
under `apps/sojourn/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/sojourn/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

### Requirement: Placeholder images

All imagery SHALL be seeded `picsum.photos` placeholders; no design
asset, icon font, or stylesheet from the source SHALL be copied.

#### Scenario: Seeded placeholders only

- **GIVEN** the page is rendered
- **WHEN** the export's image sources are collected
- **THEN** every `src` SHALL be a `https://picsum.photos/seed/...` URL
  with a `sojourn-` seed
- **AND** no other image host SHALL appear in the export

## Verification checklist

- [ ] `openspec/specs/template-sojourn/spec.md` present with the REAL
      section list (two-tier header → banner slider → post grid +
      sidebar → Instagram strip → footer).
- [ ] Design tokens above (rust `#af7152`, dark `#171717`, Poppins +
      Lato + Raleway, sharp radius-0 buttons, 50vh slider) captured in
      the spec.
- [ ] `npx openspec validate --specs` passes for this spec.
- [ ] TDD red seen before the implementation (failing island/data
      tests on unresolved components).
- [ ] Tests at 100% coverage (lines/functions/branches/statements) for
      the app's instrumented source (Header island + BannerSlider
      island + NewsletterForm island + `data.ts`; `.astro` files are
      excluded from the coverage tool and verified by `astro check` +
      the build-output test)
- [ ] App typechecks (`npx astro check` clean for `apps/sojourn`)
- [ ] `npx eslint .` exits 0 with 0 errors
- [ ] Build succeeds (`npm run build -w @free-astro-templates/sojourn`)
- [ ] Section order matches the reference 1:1 (light header-top +
      dark nav → banner slider → eight-post grid (1st/6th full-width) + five-widget sidebar → six-tile Instagram strip → footer)
- [ ] Header island: wordmark + tagline + hamburger, five-link dark
      nav with Home `aria-current="page"`, slide-in dialog open/close
      paths with body scroll lock
- [ ] BannerSlider island: two seeded 1600×900 slides, category tag +
      uppercase serif title + Read More, 5000 ms autoplay wrapping,
      two indicators with `aria-current` + prev/next arrows
- [ ] Static post grid: eight cards, first/sixth `md:col-span-2`,
      category/serif title/meta list/excerpt/Read more
- [ ] Static sidebar: About + Instagram + Recent Posts + Ad widgets;
      NewsletterForm island validates email (`role="status"` /
      `role="alert"`)
- [ ] Static Instagram strip (six tiles) and footer (wordmark +
      copyright + Component Dock credit + four social icons)
- [ ] Placeholder images are seeded picsum (no copied assets); lucide
      geometry inside islands, inline SVG brand paths in
      SocialIcons.astro
- [ ] `build-output.test.ts` asserts the export: title, section order,
      three collapsed islands, anchor targets, image seeds and the
      Component Dock footer link
- [ ] TEMPLATES.md updated by the implementer (line 287 `[~]` → `[x]`)
- [ ] README status counts regenerated after bookkeeping
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to the source site or source template name in any
      app file or filename — provenance stays in this spec,
      TEMPLATES.md and the commit
