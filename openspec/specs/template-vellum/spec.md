# Template: Vellum (Blog Template)

## Purpose

Vellum is a single-page blog website template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib "Readit" starter blog template (see TEMPLATES.md), built under
a DIFFERENT name (Vellum — a neutral wordmark, per the monorepo naming
mandate), with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with ONE React island: the fixed page header (scroll
state + collapsible mobile menu). Everything else — the full-height
gradient hero, the split image/text article list, the pagination, and
the four-column footer — ships as static `.astro` markup with zero JS.

## Design reference (replication findings)

- **Original:** ColorLib "Readit" — a clean light blog starter template
  (source: https://colorlib.com/wp/template/readit/). TEMPLATES.md in
  this repo has **ONE copy** of this item (line 284 — ROW-SINGLE; mark
  it `[x]` when done).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/vellum` (app source + `src/index.css`
  tokens + tests), ported section-for-section. **Secondary reference:**
  the live preview https://preview.colorlib.com/theme/readit/ and the
  TEMPLATES.md screenshot (`readit-free-template.jpg`): fixed dark
  header, full-height photo hero under a magenta→amber gradient,
  white article list with large left images and right-hand text
  columns, gold pagination, dark cocoa four-column footer.
- **Section order (1:1):** fixed header (wordmark "Vellum." + nav
  Home, Articles, Team, Contact + hamburger) → full-height hero
  (seeded photo under the 45° `#f200ff → #ffba42` gradient at 80%
  opacity: "Hello! Welcome to" subheading, huge bold "Vellum blog"
  headline, paragraph, mouse-shaped scroll anchor → `#blog`) → white
  article list (nine split cards: 8/12 image left with 400px height,
  4/12 text right — category tag, bold 40px title link, three share
  icons revealed on hover at desktop, "date | read-time" meta) →
  centered pagination (prev, pages 1–5 with page 1 active in brand
  gold, next — all `#blog` anchors) → dark cocoa footer `#3c312e`
  (four columns: wordmark + blurb + 3 social icons, "latest News" 2
  items, "Information" 4 links, "Have a Questions?" address/phone/email
  rows with lucide glyphs; bottom bar "Copyright © All rights
  reserved | This template is made with ♥ by Component Dock").
- **Hero:** `min-h-screen`, seeded 1600×900 photo (`vellum-hero`) as
  `object-cover` background, the 45° magenta→amber gradient overlay at
  `opacity-80` (`aria-hidden`), white `h2` subheading + `h1` headline
  scaling `text-5xl → text-8xl`, paragraph, and the centered mouse
  scroll anchor (`h-20 w-[30px]` rounded border + bouncing dot +
  ChevronDown) targeting `#blog`.
- **Article list:** nine entries (`vellum-1` … `vellum-9`), each an
  `md:grid-cols-12` article: linked 800×400 image (hover
  `scale-105`), then category (uppercase, `text-black/30`), `h2`
  title link (40px bold, hover → brand), the three share icons
  (always visible on mobile, `lg:opacity-0 lg:group-hover:opacity-100`
  on desktop), and `date | read-time` meta.
- **Pagination:** `aria-label="Pagination"`, seven `#blog` anchors —
  ChevronLeft, pages 1–5 (`aria-current="page"` on 1, brand gold
  fill), ChevronRight — 40×40 bordered squares.
- **Footer:** `#3c312e`, `md:grid-cols-2 lg:grid-cols-4`: wordmark →
  `#top` + blurb + social icons; "latest News" (2 headlines + meta);
  "Information" (Home, About, Articles, Contact → `#top`); "Have a
  Questions?" (address text, `tel:` phone, `mailto:` email, each with
  a brand-colored MapPin/Phone/Mail glyph). Bottom bar: copyright +
  `|` + underlined credit link → `https://www.componentdock.com/`.

## Recreation decisions

- Single-page blog in the section order above. Brand name "Vellum"
  replaces the source's brand word; the source brand never appears
  anywhere in the app.
- **Static vs island split (repo convention, docs/conventions.md):**
  the header owns two behaviour axes (scroll threshold `> 80px` →
  white bar + shadow + text flip, and the mobile menu that unmounts
  on close) — it is the ONE React island (`client:load`). The hero,
  the nine-entry article list, the share icons, the pagination and
  the footer shell are static `.astro` with zero JS; the share-icon
  hover reveal is pure CSS.
- **Anchors:** links that have a real target keep it — `#main` (skip
  link), `#blog` (scroll anchor, all nine image + nine title links,
  all seven pagination links), `#top` (header wordmark + four nav
  links, footer wordmark, two latest-news links, four information
  links, 30 share icons). Each id present exactly once (`#main` on
  `<main>`, `#blog` on the article section, `#top` on the hero
  section). Zero `href="#"`, zero `href="/"`, every hash target
  resolves (asserted in `build-output.test.ts`).
- Photos → seeded picsum placeholders
  (`picsum.photos/seed/vellum-<n>/<w>/<h>`; hero 1600×900, articles
  800×400); no assets copied.
- Icons → `lucide-react` inside the island (Menu, X); inline SVG
  lucide geometry in the static components (ChevronLeft, ChevronRight,
  ChevronDown, MapPin, Phone, Mail) and the three simple-icons brand
  paths (Twitter, Facebook, Instagram) rendered without `xmlns` (Astro
  static markup precedent).
- Fonts: Google Fonts `<link>` in `index.astro` — "Poppins" (weights
  400/500/700), the whole template's family. The document title is
  static in `<head>` (no `document.title` effect).
- No shared `Button` renders in this app (every control is a plain
  anchor), so no `@source packages/ui` registration and no primary
  scale is declared — brand gold is used directly (bullion precedent).
- The scroll state flips the header from `bg-coal` to `bg-white
shadow-md` past 80px; the mobile menu unmounts on close (collapsed
  SSR state ships without it) and closes when a link inside it is
  activated.

## Design tokens (from the React reference `src/index.css`, measured from the original stylesheet)

| Token      | Value                  | Where                                             |
| ---------- | ---------------------- | ------------------------------------------------- |
| Brand gold | `#ffd369`              | hover fills, active pagination, selection, glyphs |
| Flare      | `#f200ff`              | hero gradient start (45deg)                       |
| Ember      | `#ffba42`              | hero gradient end (45deg)                         |
| Ink        | `#000000`              | headings/links text                               |
| Coal       | `#343a40`              | header bg before scroll (Bootstrap bg-dark)       |
| Cocoa      | `#3c312e`              | footer bg (ftco-bg-dark)                          |
| Font sans  | Poppins (Google Fonts) | whole template                                    |

## Requirements

### Requirement: Page header

The system SHALL render a fixed page header with the brand wordmark, a
navigation bar, and a hamburger menu. The header is a React island
(`client:load`) because it owns the scroll state and the mobile-menu
state.

#### Scenario: Header content

- **GIVEN** the Vellum page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the wordmark link "Vellum." targeting
  `#top`
- **AND** it SHALL show the nav links Home, Articles, Team, Contact
- **AND** it SHALL show a hamburger button with accessible name "Open
  menu" and `aria-expanded="false"`

#### Scenario: Scroll state

- **GIVEN** the header is rendered
- **WHEN** `window.scrollY` is at or below 80
- **THEN** the header SHALL keep the dark `bg-coal` bar with white
  wordmark and `text-white/80` links
- **AND** when `window.scrollY` passes 80 the header SHALL switch to
  `bg-white shadow-md` with an `text-ink` wordmark and `text-ink/80`
  links

#### Scenario: Mobile menu

- **GIVEN** the header is rendered on a small screen
- **WHEN** the user activates the hamburger button
- **THEN** its accessible name SHALL flip to "Close menu",
  `aria-expanded` SHALL become `true`, and a panel with the four nav
  links SHALL appear below the bar
- **AND** activating the toggle again, or activating any link inside
  the panel, SHALL close the menu (the panel unmounts and the name
  returns to "Open menu")

### Requirement: Hero

The system SHALL render a full-height hero section (`id="top"`,
`aria-label="Welcome"`) with a seeded photo under the magenta→amber
gradient — static `.astro`, zero JS.

#### Scenario: Hero content

- **GIVEN** the hero is displayed
- **WHEN** the page loads
- **THEN** it SHALL show a full-bleed `vellum-hero` 1600×900 photo with
  an `aria-hidden` gradient overlay (`linear-gradient(45deg, #f200ff
0%, #ffba42 100%)`, `opacity-80`)
- **AND** the text block SHALL show the subheading "Hello! Welcome to",
  the `h1` headline "Vellum blog", and the reference paragraph

#### Scenario: Scroll anchor

- **GIVEN** the hero is displayed
- **WHEN** the user reaches the bottom of the hero
- **THEN** a centered anchor with accessible name "Scroll down to the
  blog" SHALL target `#blog`
- **AND** it SHALL render the mouse-shaped outline with bouncing dot
  and a ChevronDown glyph

### Requirement: Article list

The system SHALL render the white article section (`id="blog"`,
`aria-label="Blog"`) with nine split cards — static `.astro`, zero JS.

#### Scenario: Nine entries

- **GIVEN** the article section is displayed
- **WHEN** the list renders
- **THEN** it SHALL contain exactly nine `article` elements in the
  reference order (`vellum-1` … `vellum-9`)
- **AND** each SHALL show an 800×400 seeded image (hover
  `scale-105`), the category, an `h2` title link, the share icons, and
  the `date | read-time` meta line

#### Scenario: Share icons

- **GIVEN** an article card is displayed
- **WHEN** the share row renders
- **THEN** it SHALL carry three brand-icon links (Twitter, Facebook,
  Instagram) with the reference accessible names
- **AND** on desktop (`lg`) they SHALL be hidden until the card is
  hovered (`lg:opacity-0 lg:group-hover:opacity-100`), always visible
  on mobile

### Requirement: Pagination

The system SHALL render the centered pagination nav
(`aria-label="Pagination"`) with seven links — static `.astro`, zero
JS.

#### Scenario: Page controls

- **GIVEN** the article list is displayed
- **WHEN** the pagination renders
- **THEN** it SHALL show a previous link ("Previous page"), links for
  pages 1–5, and a next link ("Next page"), all targeting `#blog`
- **AND** page 1 SHALL carry `aria-current="page"` with the brand gold
  fill while the others stay outlined

### Requirement: Footer

The system SHALL render the dark cocoa footer with four columns and a
copyright bar — static `.astro`, zero JS.

#### Scenario: Footer columns

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show four columns: the "Vellum." wordmark + blurb
  - share icons, "latest News" (two headlines with meta),
    "Information" (Home, About, Articles, Contact), and "Have a
    Questions?" (address, phone `tel:` link, email `mailto:` link, each
    with a brand-colored glyph)
- **AND** every internal link SHALL target `#top`

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom bar renders
- **THEN** it SHALL read "Copyright © All rights reserved |" followed
  by the underlined credit link
- **AND** the credit link SHALL target
  `https://www.componentdock.com/` and be branded "Component Dock"

### Requirement: Design tokens

The app stylesheet SHALL declare the measured palette and font via
`@theme` and base-layer rules.

#### Scenario: Palette

- **GIVEN** the app is built
- **WHEN** the bundled CSS is inspected
- **THEN** it SHALL carry the used tokens `--color-brand: #ffd369`,
  `--color-ink: #000000`, `--color-coal: #343a40`, `--color-cocoa:
#3c312e`
- **AND** the hero gradient's `--color-flare: #f200ff` /
  `--color-ember: #ffba42` SHALL be declared in `@theme` (the
  reference ships them in the hero's inline gradient as literal hex
  values, so Tailwind drops the unused declarations from the bundle —
  unused-token drop-out, repo precedent)
- **AND** it SHALL set `scroll-behavior: smooth`, a white body on
  black text, and the brand-gold `::selection`

#### Scenario: Font

- **GIVEN** the page is rendered
- **WHEN** the document head is inspected
- **THEN** ONE Google Fonts stylesheet link SHALL request Poppins
  weights 400, 500 and 700
- **AND** `--font-sans` SHALL name Poppins first

### Requirement: Accessibility and provenance

The page SHALL ship accessible landmarks, resolvable anchors, and no
source-site provenance strings.

#### Scenario: Landmarks and skip link

- **GIVEN** the page is rendered
- **WHEN** the export is inspected
- **THEN** the first interactive element SHALL be the skip link
  "Skip to main content" targeting `#main`
- **AND** the document SHALL contain exactly one header, one main, one
  footer, the nav elements, and the section order Welcome → Blog →
  Pagination inside `main`

#### Scenario: No provenance strings

- **GIVEN** the app source and its built export are swept
- **WHEN** filenames and file contents are searched
- **THEN** neither the source-site name nor the source template name
  SHALL appear anywhere (the words are assembled at runtime in the
  build-output test per docs/verification.md)

#### Scenario: Placeholder images

- **GIVEN** the page is rendered
- **WHEN** the export is inspected
- **THEN** all ten images SHALL be `picsum.photos` seeded placeholders
  and no other image host SHALL appear

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx astro check` clean for `apps/vellum`)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for
      the app's instrumented source (Navbar island + `data.ts`;
      `.astro` files are excluded from the coverage tool and
      verified by `astro check` + the build-output test)
- [x] Build succeeds (`npm run build -w @free-astro-templates/vellum`)
- [x] Section order matches the reference 1:1 (fixed header → gradient
      hero → nine-entry article list → pagination → cocoa footer)
- [x] Design tokens from the reference used in `@theme` (brand #ffd369,
      flare #f200ff, ember #ffba42, ink #000000, coal #343a40, cocoa
      #3c312e, Poppins via Google Fonts)
- [x] Header island: "Vellum." wordmark → `#top`, Home/Articles/Team/
      Contact nav, scroll > 80px → white bar + shadow + text flip,
      mobile menu with all four links and its close paths
- [x] Static hero (`id="top"`): seeded 1600×900 photo + 45°
      magenta→amber gradient overlay, "Hello! Welcome to" subheading,
      "Vellum blog" `h1`, reference paragraph, mouse scroll anchor →
      `#blog`
- [x] Static article list (`id="blog"`): nine split cards (800×400
      image, category, 40px title link, share icons with the desktop
      hover reveal, `date | read-time` meta)
- [x] Static pagination: prev + pages 1–5 + next, page 1
      `aria-current="page"` in brand gold, all → `#blog`
- [x] Static footer shell (`#3c312e`): wordmark + blurb + share icons,
      "latest News", "Information", "Have a Questions?" columns, bottom
      bar with copyright and Component Dock credit link
- [x] Placeholder images are seeded picsum (no copied assets); lucide
      geometry inline SVG in static components, lucide-react in the
      island
- [x] `build-output.test.ts` asserts the export: title, section order,
      exactly one collapsed island, image seeds, anchor targets and the
      Component Dock footer link
- [x] TEMPLATES.md updated by the implementer (`[~]` → `[x]` on the
      Readit row)
- [x] README status counts regenerated after bookkeeping
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site or source template name in any
      app file or filename — provenance stays in this spec, TEMPLATES.md
      and the commit
- [x] No shared `Button` renders (all controls are plain anchors), so
      no `@source packages/ui` and no primary scale ship
