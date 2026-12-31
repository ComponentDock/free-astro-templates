# Template: Rekindle (Blog Magazine Template)

## Purpose

Rekindle is a single-page blog magazine website template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib "Revive" starter blog template (see TEMPLATES.md), built under
a DIFFERENT name (Rekindle — a neutral wordmark, per the monorepo naming
mandate), with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with TWO React islands: the sticky page header
(mobile-menu state) and the full-width photo banner slider (slide
state + autoplay). Everything else — the eight-card post grid, the
pagination, the six sidebar widgets, and the black four-column footer —
ships as static `.astro` markup with zero JS.

## Design reference (replication findings)

- **Original:** ColorLib "Revive" — a light editorial blog magazine
  template (source: https://colorlib.com/wp/template/revive/).
  TEMPLATES.md in this repo has **TWO copies** of this item (lines 285
  and 2294 — ROW-MULTI; both share the one demo URL
  `componentdock-demo-rekindle.surge.sh`; mark BOTH `[x]` when done).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/rekindle` (app source + `src/index.css`
  tokens + tests), ported section-for-section. **Secondary reference:**
  the live preview https://preview.colorlib.com/theme/revive/ and the
  TEMPLATES.md screenshot (`revive-free-template-1.jpg`): sticky white
  header with centered serif wordmark, full-width photo banner with a
  white serif headline and a rotated share strip, two-column post grid
  of light lavender cards, pale sidebar widgets, black footer.
- **Section order (1:1):** sticky header (left links Home, Category,
  Archive — centered serif wordmark "Rekindle" — right links Elements,
  Blog Detail, Contact, hamburger on mobile) → full-width banner slider
  (`aria-label="Home banner"`, four seeded 1600×900 photos fading
  `opacity-0/opacity-100` on a 4000 ms autoplay, `bg-black/20` scrim,
  white serif `h1` "Make the world a better place with camera", the
  left-edge `-rotate-90` share strip with Facebook/Twitter/Pinterest +
  "sharre now", four dot indicators with `aria-current="true"` on the
  active one) → main grid `max-w-7xl lg:grid-cols-12`: 8/12 column
  with the white blog section (eight `md:grid-cols-2` cards — linked
  800×600 photo, serif `h3` title link, `date + comments` meta with
  lucide Calendar/MessageCircle, excerpt, "Read More" + ArrowRight and
  Folder category, `hover:bg-white hover:shadow-[0_20px_30px_rgba(0,35,71,0.1)]`
  over `bg-mist`) and the pagination (prev, pages 01–04 + 09, next —
  square `rounded-none` links), 4/12 column with the `aside
  aria-label="Sidebar"` (six `bg-mist p-[50px_30px]` widgets: search
  form, "Instagram" 3×2 thumbnails, "Catgories" five white rows with
  counts, "Popular Posts" four 64px-thumb rows, "Newsletter" form with
  `bg-ink` Subscribe, "Share this post" four brand icons) → black
  footer (four columns: "About Us" blurb, "Newsletter" form with the
  `Email Address` field + arrow button, "Instragram Feed" 3-column
  eight thumbnails, "Follow Us" + "Let us be social" + four icons; bottom
  bar "Copyright © All rights reserved | This template is made with ♥
  by Component Dock").
- **Banner:** the ONE interactive section besides the header — it is a
  React island (`client:load`) because it owns the active-slide state,
  the indicator clicks and the autoplay interval (timer cleared on
  unmount). The four slides are plain `<img>` layers with
  `aria-hidden={index !== active}` toggling opacity.
- **Grid / pagination / sidebar / footer:** static `.astro`, zero JS.
  The three static forms (sidebar search, sidebar newsletter, footer
  newsletter) ship `onsubmit="return false"` — static markup cannot
  `preventDefault` (chronicle/jobfield/journal precedent; the
  reference only preventDefaults, so behavior matches and no client JS
  ships).

## Recreation decisions

- Single-page blog magazine in the section order above. Brand name
  "Rekindle" replaces the source's brand word; the source brand never
  appears anywhere in the app.
- **Static vs island split (repo convention, docs/conventions.md):**
  exactly TWO islands, both `client:load` — `Navbar` (mobile menu that
  unmounts on close) and `Banner` (slider state + autoplay). The post
  grid, pagination, sidebar and footer shell are static `.astro`.
- **Anchors:** links that have a real target keep it — `#main` (skip
  link), `#blog` (the blog section: every post-card image/title/
  Read More link ×24, the seven pagination links, the four Popular
  Post titles), `#top` (the page wrapper: the island's 7 nav links +
  3 banner share icons, the five category rows, the four sidebar share
  icons, the four footer Follow Us icons = 23). Each id present exactly
  once (`#main` on `<main>`, `#blog` on the blog section, `#top` on the
  wrapper div). Zero `href="#"`, zero `href="/"`, every hash target
  resolves (asserted in `build-output.test.ts`).
- Photos → seeded picsum placeholders
  (`picsum.photos/seed/rekindle-<slug>/<w>/<h>`: banner 1600×900,
  posts 800×600, sidebar Instagram 200×200, popular 120×120, footer
  feed 200×200); no assets copied.
- Icons → `lucide-react` inside the islands (Navbar Menu/X); inline
  SVG lucide geometry in the static components (Calendar,
  MessageCircle, Folder, ArrowRight, ArrowLeft, Search) and the
  simple-icons brand paths in BOTH twins — `SocialIcons.tsx` (React,
  rendered by the Banner island; a React island cannot render an
  `.astro` component) and `SocialIcons.astro` (static, rendered by the
  sidebar + footer) — rendered without `xmlns` in the static twin
  (Astro static markup precedent).
- Fonts: ONE Google Fonts `<link>` in `index.astro` — "Open Sans"
  weights 400/500/600 + "Playfair Display" weights 400/600/700, the
  reference's exact request. The document title is static in `<head>`
  (no `document.title` effect).
- No shared `Button` renders in this app (every control is a plain
  anchor, button, or input), so no `@source packages/ui` registration
  and no primary scale is declared — `ink` navy is used directly
  (vellum/bullion precedent).
- The header stays `sticky top-0` white with `shadow-sm` (no scroll
  threshold in the reference); the mobile menu unmounts on close
  (collapsed SSR state ships without it) and closes when a link inside
  it is activated.
- The banner `h1` lives inside the island (the reference composes the
  headline there); Astro SSRs island markup, so the export still
  carries exactly one `h1`.

## Design tokens (from the React reference `src/index.css`, measured from the original stylesheet)

| Token      | Value                         | Where                                    |
| ---------- | ----------------------------- | ---------------------------------------- |
| Ink        | `#13113a`                    | headings, nav active, buttons, read-more |
| Muted      | `#706f87`                    | body copy, meta, excerpts                |
| Mist       | `#f9f9ff`                    | cards + sidebar widgets                  |
| Font serif | Playfair Display (Google)     | headings, nav, wordmark                  |
| Font sans  | Open Sans (Google)            | body                                     |

## Requirements

### Requirement: Page header

The system SHALL render a sticky page header with a left link group, a
centered brand wordmark, a right link group, and a hamburger menu. The
header is a React island (`client:load`) because it owns the
mobile-menu state.

#### Scenario: Header content

- **GIVEN** the Rekindle page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the left links Home, Category, Archive
  and the right links Elements, Blog Detail, Contact in italic serif
- **AND** it SHALL show the centered wordmark link "Rekindle" targeting
  `#top` with the Home link marked `aria-current="page"`
- **AND** it SHALL show a hamburger button with accessible name "Open
  menu" and `aria-expanded="false"` (hidden on `md` and up)

#### Scenario: Mobile menu

- **GIVEN** the header is rendered on a small screen
- **WHEN** the user activates the hamburger button
- **THEN** its accessible name SHALL flip to "Close menu",
  `aria-expanded` SHALL become `true`, and a panel with all six links
  SHALL appear below the bar
- **AND** activating the toggle again, or activating any link inside
  the panel, SHALL close the menu (the panel unmounts and the name
  returns to "Open menu")

### Requirement: Banner slider

The system SHALL render the full-width banner section
(`aria-label="Home banner"`) with four fading photo slides, the white
serif headline, the rotated share strip, and dot indicators — a React
island (`client:load`) because it owns the slide state and autoplay.

#### Scenario: Slides and headline

- **GIVEN** the banner is displayed
- **WHEN** the page loads
- **THEN** it SHALL render four `rekindle-banner-<n>` 1600×900 seeded
  photos, only the active one at `opacity-100` (the rest `opacity-0`
  and `aria-hidden`)
- **AND** the `h1` SHALL read "Make the world a better place with
  camera" in white serif over the `bg-black/20` scrim

#### Scenario: Share strip and indicators

- **GIVEN** the banner is displayed
- **WHEN** it renders
- **THEN** the left-edge rotated strip SHALL show Facebook, Twitter and
  Pinterest share links plus the label "sharre now"
- **AND** it SHALL show one indicator button per slide with accessible
  name `Go to slide <n>`, `aria-current="true"` on the active slide
- **AND** activating an indicator SHALL switch the visible slide, and
  the autoplay SHALL advance every 4000 ms, wrapping, with the timer
  cleared on unmount

### Requirement: Blog post grid

The system SHALL render the white blog section (`id="blog"`,
`aria-label="Blog posts"`) with eight post cards — static `.astro`,
zero JS.

#### Scenario: Eight cards

- **GIVEN** the blog section is displayed
- **WHEN** the list renders
- **THEN** it SHALL contain exactly eight `article` elements in the
  reference order (`rekindle-1` … `rekindle-8`)
- **AND** each SHALL show an 800×600 seeded image link, the serif
  `h3` title link, the `date + comments` meta with Calendar and
  MessageCircle glyphs, the excerpt, and the "Read More" + Folder
  category row
- **AND** the card SHALL hover from `bg-mist` to white with the
  reference shadow

#### Scenario: Read-more and category row

- **GIVEN** a post card is displayed
- **WHEN** the footer row renders
- **THEN** the "Read More" link SHALL carry the ArrowRight glyph and
  the category SHALL carry the Folder glyph with the post's category
  text

### Requirement: Pagination

The system SHALL render the pagination nav (`aria-label="Pagination"`)
with seven links — static `.astro`, zero JS.

#### Scenario: Page controls

- **GIVEN** the blog grid is displayed
- **WHEN** the pagination renders
- **THEN** it SHALL show a previous link ("Previous"), links for pages
  `01`, `02`, `03`, `04`, `09` with `aria-label="Page <n>"`, and a
  next link ("Next"), all targeting `#blog` with square corners
  (`rounded-none`) and ArrowLeft/ArrowRight glyphs

### Requirement: Sidebar

The system SHALL render the sidebar (`aside aria-label="Sidebar"`)
with six light widget boxes — static `.astro`, zero JS.

#### Scenario: Six widgets

- **GIVEN** the sidebar is displayed
- **WHEN** it renders
- **THEN** it SHALL contain exactly six `bg-mist` boxes in the order
  search, Instagram, Catgories, Popular Posts, Newsletter, Share this
  post
- **AND** the search box SHALL carry `role="search"` with the
  "Search Posts" field and the Search submit button, shipping
  `onsubmit="return false"`

#### Scenario: Instagram, categories, popular, newsletter, share

- **GIVEN** the sidebar is displayed
- **WHEN** the widgets render
- **THEN** the Instagram widget SHALL show six
  `rekindle-instagram-<n>` 200×200 thumbnails titled "Instagram"
- **AND** the Catgories widget SHALL show five white rows with the
  reference name/count pairs
- **AND** the Popular Posts widget SHALL show four
  `rekindle-popular-<n>` 120×120 rows with title + byline
- **AND** the Newsletter widget SHALL show the "Enter email" field and
  the `bg-ink` "Subscribe" button, shipping `onsubmit="return false"`
- **AND** the Share widget SHALL show four brand-icon links
  (Facebook, Twitter, Pinterest, Instagram)

### Requirement: Footer

The system SHALL render the black footer with four columns and a
copyright bar — static `.astro`, zero JS.

#### Scenario: Footer columns

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show four columns: "About Us" + blurb, "Newsletter"
  + tagline + the `Email Address` form (arrow submit,
  `onsubmit="return false"`), "Instragram Feed" + eight
  `rekindle-feed-<n>` 200×200 thumbnails, and "Follow Us" + "Let us be
  social" + four brand icons
- **AND** every internal footer icon link SHALL target `#top`

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom bar renders
- **THEN** it SHALL read "Copyright © All rights reserved |" followed
  by the underlined credit link
- **AND** the credit link SHALL target
  `https://www.componentdock.com/` and be branded "Component Dock"

### Requirement: Design tokens

The app stylesheet SHALL declare the measured palette and fonts via
`@theme` and base-layer rules.

#### Scenario: Palette

- **GIVEN** the app is built
- **WHEN** the bundled CSS is inspected
- **THEN** it SHALL carry the tokens `--color-ink: #13113a`,
  `--color-muted: #706f87` and `--color-mist: #f9f9ff`
- **AND** it SHALL set `scroll-behavior: smooth`, a white body on the
  muted text color, and the ink `::selection`

#### Scenario: Fonts

- **GIVEN** the page is rendered
- **WHEN** the document head is inspected
- **THEN** ONE Google Fonts stylesheet link SHALL request Open Sans
  weights 400, 500, 600 AND Playfair Display weights 400, 600, 700
- **AND** `--font-serif` SHALL name Playfair Display first and
  `--font-sans` SHALL name Open Sans first

### Requirement: Accessibility and provenance

The page SHALL ship accessible landmarks, resolvable anchors, and no
source-site provenance strings.

#### Scenario: Landmarks and skip link

- **GIVEN** the page is rendered
- **WHEN** the export is inspected
- **THEN** the first interactive element SHALL be the skip link
  "Skip to main content" targeting `#main`
- **AND** the document SHALL contain exactly one header, one main, one
  footer, one aside, the nav elements, and the section order Banner →
  Blog posts → Pagination → Sidebar inside `main`

#### Scenario: No provenance strings

- **GIVEN** the app source and its built export are swept
- **WHEN** filenames and file contents are searched
- **THEN** neither the source-site name nor the source template name
  SHALL appear anywhere (the words are assembled at runtime in the
  build-output test per docs/verification.md)

#### Scenario: Placeholder images

- **GIVEN** the page is rendered
- **WHEN** the export is inspected
- **THEN** all thirty images SHALL be `picsum.photos` seeded
  placeholders and no other image host SHALL appear

## Verification checklist

- [ ] `npx openspec validate --specs` passes for this spec
- [ ] App typechecks (`npx astro check` clean for `apps/rekindle`)
- [ ] Tests at 100% coverage (lines/functions/branches/statements) for
      the app's instrumented source (Navbar island + Banner island +
      SocialIcons island helper + `data.ts`; `.astro` files are
      excluded from the coverage tool and verified by `astro check` +
      the build-output test)
- [ ] Build succeeds (`npm run build -w @free-astro-templates/rekindle`)
- [ ] Section order matches the reference 1:1 (sticky header → banner
      slider → eight-card post grid + pagination → six-widget sidebar →
      black footer)
- [ ] Design tokens from the reference used in `@theme` (ink #13113a,
      muted #706f87, mist #f9f9ff, Playfair Display + Open Sans via
      Google Fonts)
- [ ] Header island: left/right link groups, centered "Rekindle"
      wordmark → `#top`, Home `aria-current="page"`, hamburger mobile
      menu with all six links and its close paths
- [ ] Banner island: four seeded 1600×900 slides, `h1` headline,
      rotated "sharre now" share strip, four indicators with
      `aria-current` + click switching + 4000 ms autoplay (timer
      cleared on unmount)
- [ ] Static blog section (`id="blog"`): eight cards with 800×600
      image link, serif title link, meta glyphs, excerpt, Read More +
      category row, reference hover shadow
- [ ] Static pagination: prev + 01/02/03/04/09 + next, all → `#blog`,
      `rounded-none`
- [ ] Static sidebar: six `bg-mist` widgets (search with
      `onsubmit="return false"`, Instagram ×6, Catgories ×5, Popular
      Posts ×4, Newsletter, Share ×4)
- [ ] Static footer: About Us / Newsletter / Instragram Feed ×8 /
      Follow Us columns + copyright bar with Component Dock credit
- [ ] Placeholder images are seeded picsum (no copied assets); lucide
      geometry inline SVG in static components, lucide-react in the
      Navbar island
- [ ] `build-output.test.ts` asserts the export: title, section order,
      exactly two collapsed islands, thirty image seeds, anchor
      targets and the Component Dock footer link
- [ ] TEMPLATES.md updated by the implementer (both Revive rows
      `[~]` → `[x]`)
- [ ] README status counts regenerated after bookkeeping
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to the source site or source template name in any
      app file or filename — provenance stays in this spec, TEMPLATES.md
      and the commit
- [ ] No shared `Button` renders (all controls are plain anchors,
      buttons or inputs), so no `@source packages/ui` and no primary
      scale ship
