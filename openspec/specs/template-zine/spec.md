# Template: Zine (Blog Template)

## Purpose

Zine is a single-page creative blog template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "Katt" website
template design (see TEMPLATES.md: THREE copies of this item — lines 269,
1551 and 2607, all carrying the same `componentdock-demo-zine.surge.sh`
demo URL, so ALL THREE flip together), built under a different name with
the monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript +
React islands.

Zine recreates the dark, minimal editorial creative-blog design: a deep
charcoal (`#2f2f2b`) page with a pale-yellow (`#f5de87`) accent, a fixed
header (square logo + dark-mode toggle + hamburger), a full-screen
overlay menu with huge white links, a full-width photo hero slider with
an overlaid category tag + headline, alternating white editorial post
rows (text-only / image-left / image-right, each with an uppercase
spaced category tag and a hand-drawn zigzag decoration on the text
rows), a block "Load more articles" button, and a three-column footer
(credit link, centered wordmark, social icons) with a pulsing-heart
copyright line.

## Design reference (replication findings)

- **Original:** ColorLib "Katt" — creative blog template, Blog category
  (source: https://colorlib.com/wp/template/katt/). TEMPLATES.md has
  THREE copies of this item (lines 269, 1551 and 2607 — same demo URL
  `componentdock-demo-zine.surge.sh`, so all three flip together;
  ROW-MULTI). Screenshot:
  `katt-free-creative-blog-website-template.jpg` (1200×993) — deep
  charcoal page, pale-yellow square logo, hamburger top-left, hero photo
  with large white overlay text + 3 slider dots (one yellow), poetic
  text-only post, mixed image/text rows, uppercase spaced category
  labels, hand-drawn yellow zigzag, block load-more button, three-column
  footer with pulsing heart. The demo brands itself "katt"; our
  recreation uses the NEW name **Zine**.
- **Primary reference:** the React pipeline's finished app
  `free-react-templates/apps/zine` — its source is ported
  section-for-section (layout, copy, colors, fonts, responsive
  behaviour) into Astro bands + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/katt/ and the TEMPLATES.md
  screenshot — cross-checked for visual fidelity.
- **Layout (1:1), section order:** the React reference's own component
  boundaries are preserved:
  1. Fixed header (React `Navbar` → **island `Navbar`, client:load**):
     square `bg-brand` "Z" logo box + "Zine" wordmark (link → `#top`),
     a dark-mode toggle button (Sun icon while dark, Moon while light,
     `aria-pressed` reflects the mode; the reference starts in dark mode
     and toggles `.dark` on `<html>`) and a hamburger whose three cream
     bars animate into a brand-yellow X when open; while open it also
     renders a `fixed inset-0` `bg-overlay/95` full-screen menu
     (`aria-label="Main menu"`) with large white display-font links
     Home / About / Contact, Home marked `aria-current="page"`, each
     closing the menu on click.
  2. Hero slider (React `HeroSlider` → **island `HeroSlider`,
     client:load**): `section aria-label="Featured post"`,
     `h-[70vh] min-h-[480px]`, 3 stacked 1600×900 seeded photos with a
     `duration-500` opacity crossfade (inactive slides `opacity-0` +
     `aria-hidden`), a lower-left overlay with the 11px `tracking-[5px]`
     uppercase "Design" tag and the display-font headline "We are design
     & digital studio based in New York. This is our showcase of crafted
     awesomeness.", circular prev/next chevron buttons (hover → brand
     yellow) and 3 bottom-left dots (`bg-brand` + `aria-current` when
     active). No autoplay — the reference advances only on user action.
  3. Blog list (React `BlogList` → **static `BlogList.astro`**,
     `section aria-label="Blog posts"`, `max-w-[1170px]`): six
     editorial rows in a `space-y-12` column — two text-only rows
     (`bg-white px-6 py-14 md:px-16`, zigzag bottom-left, serif title)
     and four image rows (`md:flex-row` / `md:flex-row-reverse`, photo
     `md:w-2/3` + content `md:w-1/3` with uppercase category tag and
     display-font title). Every row carries an 11px uppercase
     `tracking-[5px]` category tag (Handmade, Interior, Packaging,
     Lifestyle).
  4. Load more (React `LoadMore` → **static `LoadMore.astro`**): a
     full-width block anchor `bg-overlay` / cream text (`#3a3a37`,
     hover `#464642`), `py-6 text-xl`, href `#top` — the shared
     primary/md ButtonLink base cn()-merged with the reference's
     overrides in the frontmatter.
  5. Footer (React `Footer` → **static `Footer.astro`**): three
     columns — the Component Dock credit link (left, `text-footer`,
     → https://www.componentdock.com/), the centered uppercase "Zine"
     wordmark, and 4 social icon links (Twitter, Linkedin, Dribbble,
     Instagram — inline SVG brand paths, `href="#top"`) — plus the
     centered copyright line "Zine © <year>. All rights reserved | This
     template is made with ♥ by Component Dock" with the small
     `fill-heart` pulsing-heart glyph.
- **Design tokens (from the reference stylesheet):** pale yellow accent
  **`#f5de87`** (logo box, hamburger X, active dot, zigzag, hover);
  page bg charcoal **`#2f2f2b`**; menu overlay / load-more bg
  **`#3a3a37`** (hover `#464642`); cream **`#faf8f3`** (wordmark,
  load-more text, hamburger bars); body text muted **`#aaa6a0`**;
  white-row title ink **`#121212`**; footer text **`#50504c`**; heart
  accent **`#e76f7d`**; category tags `text-gray-400`. Buttons: no
  radius (load-more `rounded-none`). Type: **Montserrat** (sans +
  display — logo, menu, hero title, image-row titles) + **PT Serif**
  (text-only row titles), both via ONE Google Fonts `<link>` (font
  files NOT copied).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/zine-<seed>/<w>/<h>` — `zine-hero-1..3` at
  1600×900, `zine-p3/p4/p5/p7` at 770×500); icons → lucide geometry
  (Sun/Moon/ChevronLeft/ChevronRight imported directly in the islands,
  the footer Heart rendered inline from the installed lucide geometry);
  social brand icons as inline SVG (icon libraries no longer ship brand
  marks); logo = square "Z" box + text wordmark (no image asset);
  zigzag = the reference's own inline SVG (never the source PNG); no
  assets copied. Copy ported verbatim from the React reference
  (including the `’` typographic apostrophes in the post titles).
- **Island policy for this template:** exactly TWO `client:load`
  islands — `Navbar` (dark-mode toggle + hamburger full-screen menu)
  and `HeroSlider` (stateful 3-slide carousel). Everything else is
  static `.astro` markup — the six post rows, the load-more button and
  the footer ship zero JS. The `@custom-variant dark` declaration is
  kept (repo convention, docs/conventions.md); the reference ships no
  `dark:` utilities, so the `.dark` class flip itself is the behaviour
  (glossy precedent) and the page paints charcoal either way.

Zine will live in `apps/zine` and uses shared code from `packages/ui`
(`cn` for class merges in `.astro` frontmatter and in islands).

## Requirements

### Requirement: Page shell

The system SHALL export a static HTML page with the template title, the
reference typefaces, and a Component Dock footer credit.

#### Scenario: Document shell

- **GIVEN** the Zine page is built
- **WHEN** `dist/index.html` is read
- **THEN** it SHALL carry `<html lang="en">`, the title "Zine — Blog
  Template", a meta description and a viewport tag
- **AND** the head SHALL load Montserrat and PT Serif from one Google
  Fonts stylesheet link (no bundled font files)
- **AND** the body SHALL paint the charcoal background `#2f2f2b` with
  muted body text `#aaa6a0` and an `id="top"` anchor target

#### Scenario: Design tokens

- **GIVEN** the app stylesheet is built
- **WHEN** the CSS is inspected
- **THEN** it SHALL define `--color-brand: #f5de87`, `--color-charcoal:
#2f2f2b`, `--color-overlay: #3a3a37`, `--color-overlay-hover:
#464642`, `--color-cream: #faf8f3`, `--color-footer: #50504c`,
  `--color-heart: #e76f7d`, plus `--font-sans`/`--font-display`
  (Montserrat) and `--font-serif` (PT Serif)
- **AND** the primary scale SHALL be redeclared after the shared tokens
  import so shared Button/ButtonLink classes render brand yellow
- **AND** it SHALL NOT carry the shared indigo `#4f46e5`/`#6366f1` as a
  used token

### Requirement: Fixed header with dark-mode toggle and full-screen menu

The system SHALL render a fixed header with the site logo, a dark-mode
toggle and a hamburger that opens a full-screen navigation overlay. The
header SHALL ship as a single React island (`Navbar`, `client:load`)
because it owns the menu open state and the dark-mode state.

#### Scenario: Header content

- **GIVEN** the Zine page is rendered
- **WHEN** the header is displayed
- **THEN** it SHALL show the square brand-yellow "Z" logo box and the
  uppercase "Zine" wordmark linking to `#top`
- **AND** it SHALL show a dark-mode toggle button labelled "Toggle dark
  mode" whose `aria-pressed` reflects the current mode
- **AND** it SHALL show a hamburger toggle button with an accessible
  label ("Open menu" while closed)

#### Scenario: Toggle opens the menu

- **GIVEN** the header is displayed
- **WHEN** the user presses the hamburger toggle
- **THEN** the full-screen navigation menu (`aria-label="Main menu"`)
  SHALL become visible over the `bg-overlay/95` backdrop
- **AND** the toggle SHALL animate into a brand-yellow X shape
  (`aria-expanded` true, label "Close menu")

#### Scenario: Menu links

- **GIVEN** the menu is open
- **WHEN** the user views the overlay
- **THEN** it SHALL show large display-font links Home, About, and
  Contact
- **AND** the Home link SHALL be marked `aria-current="page"`
- **AND** activating any link SHALL close the menu

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered (the reference design is dark
  charcoal, so the island starts in dark mode)
- **WHEN** the page hydrates and the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element (present after mount, absent after the first press)
- **AND** the toggle SHALL reflect the current mode via `aria-pressed`
  and swap the Sun/Moon glyph

### Requirement: Hero slider

The system SHALL render a full-width hero slider as the first content
block, with overlaid category tag and headline. The slider SHALL ship as
a React island (`HeroSlider`, `client:load`).

#### Scenario: Hero content

- **GIVEN** the Zine page is rendered
- **WHEN** the hero section (`aria-label="Featured post"`) is displayed
- **THEN** it SHALL stack three 1600×900 seeded photo slides with an
  opacity crossfade (inactive slides `opacity-0` + `aria-hidden`)
- **AND** the lower-left overlay SHALL show the uppercase spaced
  category tag "Design" and the headline "We are design & digital
  studio based in New York. This is our showcase of crafted
  awesomeness."
- **AND** slider pagination dots SHALL be visible (3 dots, active dot
  brand yellow with `aria-current`)

#### Scenario: Slider navigation

- **GIVEN** the hero slider has multiple slides
- **WHEN** the user activates the next control
- **THEN** the visible slide SHALL change to the following slide and
  wrap around at both ends
- **AND** activating a dot SHALL jump directly to that slide and mark
  it `aria-current`

### Requirement: Blog post rows

The system SHALL render six alternating editorial post rows with the
reference layout variants (text-only, image-left, image-right) as
static `.astro` markup.

#### Scenario: Post row variants

- **GIVEN** the Zine page is rendered
- **WHEN** the blog section (`aria-label="Blog posts"`) is displayed
- **THEN** it SHALL show six post entries
- **AND** at least one post SHALL be text-only (white row, serif
  title, zigzag bottom-left, no image)
- **AND** at least one post SHALL show the image on the left with the
  title on the right
- **AND** at least one post SHALL show the image on the right with the
  title on the left

#### Scenario: Category tags

- **GIVEN** a blog post row is displayed
- **WHEN** the category area is shown
- **THEN** it SHALL show an uppercase 5px-spaced category tag (the
  set: Handmade, Interior, Packaging, Lifestyle)

### Requirement: Load more articles button

The system SHALL render a "Load more articles" block button below the
posts as static `.astro` markup.

#### Scenario: More posts button

- **GIVEN** the blog section is displayed
- **WHEN** the user scrolls to the bottom of the posts
- **THEN** a full-width block anchor labeled "Load more articles" SHALL
  be visible linking to `#top`
- **AND** it SHALL use the dark overlay background (`#3a3a37`, hover
  `#464642`) with cream text and no border radius

### Requirement: Footer

The system SHALL render a three-column footer with a credit link, a
centered wordmark, and social links — static `.astro` markup.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** the footer SHALL show the Component Dock link column, the
  centered uppercase "Zine" wordmark, and 4 social icon links (Twitter,
  Linkedin, Dribbble, Instagram) linking to `#top`
- **AND** the footer SHALL include the copyright line "Zine © <year>.
  All rights reserved | This template is made with ♥ by Component Dock"
  with a small heart glyph

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/zine/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/zine/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

#### Scenario: Export hygiene

- **GIVEN** the built export is inspected
- **WHEN** the HTML and CSS are swept for provenance
- **THEN** neither the source-site word nor the source-template word
  SHALL appear anywhere in `apps/zine` (content, filenames or
  `dist/`) — provenance lives only in this spec, TEMPLATES.md and the
  commit text
- **AND** every seeded placeholder, font and credit host in the export
  SHALL be from the allowed set (picsum.photos, fonts.googleapis.com,
  fonts.gstatic.com, www.w3.org, www.componentdock.com)

## Verification checklist

- [ ] `npx openspec validate --specs` passes (0 failed)
- [ ] `apps/zine` created (package `@free-astro-templates/zine`, same
      skeleton as the other Astro apps)
- [ ] TDD: tests written first (red — files fail on missing island
      modules), then implementation (green)
- [ ] 100% coverage lines/functions/branches/statements on the
      instrumented sources (`data.ts` + the two islands); `.astro`
      files excluded per docs/verification.md and verified by
      `astro check` + the build-output test
- [ ] `npx astro check` clean (0 errors / 0 warnings / 0 hints)
- [ ] `npx eslint .` exit 0; `npm run build` emits `dist/index.html`
- [ ] `npx vitest run` all green including `src/build-output.test.ts`
      (needles pre-measured against the real `dist/`)
- [ ] Tokens: brand `#f5de87`, charcoal `#2f2f2b`, overlay `#3a3a37`,
      overlay-hover `#464642`, cream `#faf8f3`, footer `#50504c`, heart
      `#e76f7d`; Montserrat + PT Serif via ONE Google Fonts link
- [ ] Section order matches the reference 1:1 (fixed header → hero
      slider → blog rows → load more → footer)
- [ ] Header island: "Z" logo box + wordmark → `#top`; dark-mode
      toggle (Sun while dark, `aria-pressed` true, `.dark` on `<html>`);
      hamburger animates to yellow X and opens the `Main menu`
      full-screen overlay (Home/About/Contact, Home current, link click
      closes)
- [ ] Hero island: 3 stacked 1600×900 slides with opacity crossfade +
      `aria-hidden` inactive slides; "Design" tag + reference headline;
      prev/next chevrons + 3 dots (`aria-current` on active), wrap
      around, no autoplay
- [ ] Blog list (static): 6 rows — 2 text-only (serif title + zigzag) + 4 image rows (left/right alternating), uppercase spaced category
      tags
- [ ] Load more (static): full-width `bg-overlay` cream block anchor →
      `#top`, ButtonLink base cn()-merged with the reference overrides
- [ ] Footer (static): credit link column + centered wordmark + 4
      brand-icon socials; copyright line with heart glyph and Component
      Dock credit
- [ ] Placeholder images via `picsum.photos/seed/zine-*`; logo as text
      wordmark; lucide geometry + inline SVG brand icons; no assets
      copied
- [ ] After green gates: TEMPLATES.md Katt rows 269 + 1551 + 2607
      `[x]`, README status regenerated, PIPELINE.md updated; HEAD ==
      origin/main
