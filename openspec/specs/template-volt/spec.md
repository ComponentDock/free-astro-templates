# Template: Volt (Travel & Lifestyle Blog Template)

## Purpose

Volt is a single-page blog template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "Ionize"
website template design (see TEMPLATES.md: TWO copies of this item,
lines 267 under Blog and 1794 under Website — mark BOTH when done),
built under a different name with the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript + React islands.

The reference is a fixed-left-sidebar travel/lifestyle blog (demo brand
in the preview: "ionize"): a 25%-wide full-height sidebar pinned to the
left edge — a photo covered by a translucent royal-blue `#0028ff`
overlay, the big white Abril Fatface wordmark (~74px), a vertical white
nav (Home active, Travel, Lifestyle, About, Contact) with animated
underline bars, a "Subscribe for newsletter" email field with a
paper-plane submit icon, and a copyright credit line at the bottom —
and a 75%-wide light `#f8f9fa` main area holding a masonry-style grid
of blog cards: one featured card whose top is a 3-image carousel above
a solid-blue content block, two wide horizontal cards (image 50% +
text 50%, the second one right-aligned with the image on the right),
and nine vertical cards in rows of three (340px image on top, white
content block below). Cards flip whole to blue with white text on
hover. On ≤991px the sidebar becomes a 320px off-canvas drawer opened
by a fixed hamburger toggle. A white footer bar under the main area
carries the Component Dock credit line.

Design tokens (measured from the reference stylesheet in the React
pipeline's spec): brand royal blue `#0028ff` (sidebar photo overlay at
60%, card hover/active background, image hover overlay at 70%, Read
More link, newsletter submit) with a full primary scale so the shared
Button/ButtonLink render brand blue; ink `#000000` (card titles, meta
category links); body `#6c757d`; meta gray `#bfbfbf` (13px meta row);
blog section surface `#f8f9fa`. Type: "Poppins" everywhere (body 400,
nav 18px 500 / active 600, card h3 20px 400) + "Abril Fatface" for the
logo only (62px ≤1199px, 74px at xl), both via one Google Fonts
`<link>` (font files NOT copied). Geometry: square corners everywhere
(no radii on cards/buttons), 50% circles only for the carousel
prev/next buttons.

## Design reference (replication findings)

- **Original:** ColorLib "Ionize" — travel/lifestyle blog template with
  a fixed sidebar layout (source: https://colorlib.com/wp/template/ionize/).
  TEMPLATES.md has TWO copies (line 267 under Blog, line 1794 under
  Website — same `componentdock-demo-volt.surge.sh` demo URL, so both
  flip together). Screenshot: `ionize-free-template.jpg`. The demo
  brands itself "ionize"; our recreation uses the NEW name **Volt**.
- **Primary reference:** the React pipeline's finished app
  `free-react-templates/apps/volt` — its source is ported
  section-for-section (layout, copy, colors, fonts, responsive
  behaviour) into Astro bands + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/ionize/ and the TEMPLATES.md
  screenshot — cross-checked for visual fidelity.
- **Layout (1:1):** a fixed-left-sidebar page, NOT a top-nav layout:
  1. Sidebar (`<aside aria-label="Sidebar">`, fixed, `w-1/4`, full
     height, `hidden lg:block`, `z-30`): background photo
     (`picsum.photos/seed/volt-sidebar/600/900`, `object-cover`
     `absolute inset-0`) + a `bg-brand/60` overlay, then relative
     content: `h1` wordmark "Volt" (`font-display text-[62px]
leading-[0.8] xl:text-[74px]`, white, `mb-4`, `inline-block`) ·
     `nav aria-label="Main"` with 5 stacked links (Home `aria-current=
"page"` + weight 600, Travel, Lifestyle, About, Contact; white
     18px `font-medium`, `py-2.5`, animated `after:` underline bar
     that scales from the left on hover/focus) · `mt-auto` block: `h2`
     "Subscribe for newsletter", the newsletter form (transparent
     `type="email" required` input, 52px, `border-white/20`,
     `sr-only` label, square paper-plane submit button absolutely
     positioned inside on the right), and the credit line
     "Copyright © <year> All rights reserved | This template is made
     with <heart> by Volt" in `text-white/70`.
  2. Mobile navigation (≤1023px / `lg:hidden`): a fixed hamburger
     toggle at `left-4 top-4 z-50` (`bg-brand/80`, `aria-expanded`,
     `aria-label` Open/Close menu, lucide Menu/X icon swapped) + a
     `role="region"` drawer at `left-0 z-40 w-80` translated
     `-translate-x-full` off-canvas (→ `translate-x-0` when open)
     rendering the SAME sidebar content; `lg:hidden`.
  3. Main (`min-h-screen bg-section lg:ml-[25%]`): `mx-auto max-w-6xl
px-6 py-12 lg:py-16` → `grid grid-cols-1 gap-6 lg:grid-cols-12`:
     left `lg:col-span-4` = the featured card; right `lg:col-span-8`
     `flex flex-col gap-6` = the two wide cards (second one
     `md:flex-row-reverse` + `md:items-end md:text-right`); then the
     nine vertical cards in `lg:col-span-4` cells (the fifth one
     `flex-col-reverse`, image below the text).
  4. Featured card (`article` `bg-brand`, white/80 text): `h-64`
     carousel of 3 stacked slides (`absolute inset-0`,
     `transition-opacity duration-500`, active `opacity-100`, inactive
     `opacity-0` + `aria-hidden="true"`, 800×500 seeded photo, `alt`
     text per slide), a `group-hover:opacity-70` brand overlay, 36px
     circular prev/next buttons (`bg-white/10`, lucide ChevronLeft/
     ChevronRight, `aria-label` Previous/Next slide) — then `p-6`
     content: `h3` title, meta row (calendar + date, folder + category
     link, message-circle + "N Comment"), excerpt, "Read More" link
     with ArrowRight.
  5. Wide/vertical cards (`bg-white`, `transition-colors
duration-300 hover:bg-brand`): image (`h-[340px] w-full
object-cover` vertical / `md:w-1/2` wide, `group-hover:scale-105`
     - a brand overlay at `group-hover:opacity-70`) + `p-6` content —
       `h3` 20px `text-ink` title, 13px `text-meta` meta row (date ·
       category link `text-ink` · comment count), `text-body` excerpt,
       "Read More" link `text-brand` → white on hover. Reversed wide
       cards right-align their text.
  6. Footer (`border-t border-black/10 bg-white py-6 text-center
text-[13px] text-body lg:ml-[25%]`): "More templates at
     Component Dock" with the branded `https://www.componentdock.com/`
     link.
- **Nav anchors:** all links resolve to `#top` (the React
  reference's normalization — the root wrapper carries `id="top"`); the
  page ships no dead `href="#"` / `href="/"` anchors.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/volt-<n>/<w>/<h>`); icons → lucide-react inside
  islands (Menu, X, ChevronLeft, ChevronRight, Calendar, Folder,
  MessageCircle, Send, Heart, ArrowRight); Poppins + Abril Fatface via
  one Google Fonts `<link>`; no assets copied. Copy paraphrased into
  travel/lifestyle post titles but same content kinds. The source
  paints its own credit line — this recreation credits Component Dock
  (`https://www.componentdock.com/`).
- **Astro architecture (islands vs static):** the design's behaviour
  lives in exactly THREE React islands, all `client:load`:
  `SidebarContent` (mounted inside the static desktop `<aside>`; the
  newsletter submit prevents navigation and swaps the form for a
  `role="status"` confirmation — the reference's behaviour),
  `MobileNav` (hamburger `aria-expanded` toggle + the off-canvas
  drawer, which renders the same `SidebarContent` inside the island so
  the drawer's newsletter works too), and `FeaturedCard` (prev/next
  wrap-around slide switching + 5 s autoplay). BlogGrid, BlogCard,
  Sidebar chrome, and the footer ship as static `.astro` (zero JS —
  hover flips are pure CSS; the reference wires no other behaviour).
  The two `SidebarContent` instances are independent React trees, exactly
  like the reference's two rendered copies.

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                    |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Brand (stated in this prep) | `#0028ff` | live sheet paints it ×16 — `background` on `#colorlib-aside:after`; style.css (58,917 B, sha256 a708d397351b) · <https://preview.colorlib.com/theme/ionize/> |

Recorded so the palette is machine-readable: the prep already states
this colour in its design notes, and this row carries the same value
with the live-sheet evidence.

## Requirements

### Requirement: Sidebar

The system SHALL render a fixed left sidebar (25% width on desktop)
with a brand logo, vertical navigation, a newsletter subscribe form,
and a credit footer, over a photo with a translucent royal-blue
overlay.

#### Scenario: Sidebar branding and navigation

- **GIVEN** the Volt page is rendered on a desktop viewport
- **WHEN** the sidebar is displayed
- **THEN** the sidebar SHALL be fixed to the left edge, 25% wide and
  full height, with a background photo covered by a `#0028ff` overlay
  at 60% opacity
- **AND** it SHALL show a "Volt" logo in the Abril Fatface font at
  ~74px (62px below xl) in white
- **AND** it SHALL show navigation links Home (active), Travel,
  Lifestyle, About, Contact — white, Poppins 18px weight 500, stacked
  vertically with 2.5 gaps
- **AND** the active link SHALL be weight 600 with a visible white
  underline, and links SHALL reveal the underline on hover/focus

#### Scenario: Newsletter subscribe form

- **GIVEN** the sidebar is displayed
- **WHEN** the user focuses the "Subscribe for newsletter" email input
- **THEN** the input SHALL be a transparent field with a subtle white
  border (rgba(255,255,255,0.2)), white 80% placeholder text, and a
  paper-plane submit icon inside the field on the right

#### Scenario: Newsletter submit

- **GIVEN** the user has typed a valid-looking email address into the
  newsletter input
- **WHEN** the user submits the form
- **THEN** the form SHALL prevent the default page reload
- **AND** SHALL replace the form with an inline confirmation message
  ("Subscribed! Check your inbox.") carrying `role="status"`

#### Scenario: Sidebar credit footer

- **GIVEN** the sidebar is displayed
- **WHEN** the user scrolls to the bottom of the sidebar
- **THEN** the sidebar SHALL show a copyright credit line "Copyright
  © <current year> All rights reserved | This template is made with
  <heart> by Volt" at the bottom, white at 70% opacity

### Requirement: Mobile navigation

The system SHALL collapse the sidebar into an off-canvas drawer with a
hamburger toggle on small screens.

#### Scenario: Off-canvas sidebar on mobile

- **GIVEN** the viewport is at most 1023px wide (`lg:hidden`)
- **WHEN** the page is rendered
- **THEN** the desktop sidebar SHALL be hidden and the drawer SHALL be
  off-canvas (translated left) with a fixed hamburger toggle button
  visible (`aria-expanded="false"`, `aria-label` "Open menu")
- **AND** the main content SHALL span the full width

#### Scenario: Opening and closing the drawer

- **GIVEN** the sidebar is off-canvas on a mobile viewport
- **WHEN** the user activates the hamburger toggle
- **THEN** the drawer SHALL slide in (320px wide) with the logo, nav,
  newsletter form, and credit
- **AND** the toggle SHALL switch to a close affordance (`aria-label`
  "Close menu", `aria-expanded` true, X icon)
- **AND** activating it again SHALL slide the drawer back out and
  restore the hamburger affordance

### Requirement: Blog grid layout

The system SHALL render the main content area (75% width on desktop,
light `#f8f9fa` background) as a masonry-style grid of blog post cards
matching the demo arrangement: one featured carousel card, alternating
wide horizontal cards, and rows of vertical cards.

#### Scenario: Featured card with image carousel

- **GIVEN** the blog grid is displayed
- **WHEN** the first (featured) card renders
- **THEN** it SHALL occupy the left column of the first row
  (`lg:col-span-4`) and show a carousel of 3 rotating images above a
  content block
- **AND** the featured card SHALL have a solid `#0028ff` background
  with white/80% text (title, meta, excerpt, Read More)
- **AND** the carousel SHALL expose prev/next controls with accessible
  labels, advance automatically every 5 seconds, and wrap around at
  both ends
- **AND** inactive slides SHALL be `aria-hidden` (only the active slide
  is exposed to the accessibility tree)

#### Scenario: Wide horizontal cards

- **GIVEN** the blog grid is displayed
- **WHEN** a wide card row renders
- **THEN** the row SHALL pair an image column (50%) with a text column
  (50%)
- **AND** the second card of each pair SHALL be reversed
  (`md:flex-row-reverse`) with right-aligned text (`md:items-end
md:text-right`)

#### Scenario: Vertical cards in rows of three

- **GIVEN** the blog grid is displayed
- **WHEN** a three-up row renders
- **THEN** it SHALL show three vertical cards, each with a 340px
  image on top and a white content block below
- **AND** one card in the nine SHALL be reversed (`flex-col-reverse`,
  image below the text)

### Requirement: Blog card content

The system SHALL render each blog card with a title, meta row (date,
category, comment count), excerpt, and Read More link, with
placeholder travel/lifestyle copy.

#### Scenario: Card anatomy

- **GIVEN** a blog card is rendered
- **WHEN** the card content is inspected
- **THEN** the card SHALL contain an `h3` title (Poppins 20px, black)
  linking to `#top`
- **AND** a 13px gray meta row with a calendar icon + date, a folder
  icon + category link (black), and a message-circle icon + comment
  count
- **AND** a short excerpt paragraph
- **AND** a "Read More" text link with a forward-arrow icon

#### Scenario: Card hover interaction

- **GIVEN** a blog card is rendered
- **WHEN** the user hovers the card
- **THEN** the card background SHALL transition to `#0028ff`, the text
  SHALL become white (80% for body copy), and the card image SHALL
  gain a blue overlay at 70% opacity while the photo scales up 5%
- **AND** the Read More link SHALL render white on the hovered card

### Requirement: Astro static architecture

The page SHALL be a static Astro export: `.astro` components for every
band with no behaviour, and `client:load` React islands ONLY for the
three behaviour holders (SidebarContent, MobileNav, FeaturedCard).

#### Scenario: Static-first export

- **GIVEN** `npm run build` runs for `apps/volt`
- **WHEN** `dist/index.html` is inspected
- **THEN** it SHALL contain exactly THREE `<astro-island>` elements
  with `client="load"` (SidebarContent, MobileNav, FeaturedCard) and
  their collapsed SSR state
- **AND** the `.astro` bands SHALL ship no client JavaScript of their
  own (no `<script src>`, no inline behaviour scripts)

#### Scenario: Coverage boundary

- **GIVEN** `npx vitest run` runs with coverage
- **WHEN** the thresholds are evaluated
- **THEN** instrumented files (islands, data, build-output test) SHALL
  be at 100% lines/functions/branches/statements
- **AND** `.astro` files SHALL be excluded from the coverage tool and
  verified instead by `npx astro check` plus the build-output test
  asserting the exported HTML (per docs/verification.md)

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/volt/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit/PR text; where the source paints
its own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/volt/` (content + filenames,
  excluding node_modules/dist/.astro) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** none SHALL contain the source template's name (the
  build-output test assembles both words at runtime per
  docs/verification.md)
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Spec-first, TDD and gates

The implementation SHALL follow the pipeline's binding rules: a spec
file committed before any implementation, tests authored first and
executed red before the implementation exists, and all four gates
(`npx astro check`, `npx eslint .`, `npx vitest run` with coverage,
`npm run build`) run for real on the final tree before every push.

#### Scenario: Red then green

- **GIVEN** the spec is committed
- **WHEN** the tests are authored
- **THEN** `npx vitest run apps/volt` SHALL fail (red) before the
  implementation files exist
- **AND** after the implementation, the same command SHALL pass (green)
  with 100% coverage on the instrumented files

## Verification checklist

- [x] `npm run spec:validate` passes (219 passed / 0 failed)
- [x] `apps/volt` created with package `@free-astro-templates/volt`
- [x] TDD: tests written first and the RED state executed before the
      implementation (`npx vitest run apps/volt` → 4 test files failed
      on unresolved `./SidebarContent` / `./MobileNav` /
      `./FeaturedCard` / `../data` imports), then implementation →
      green (5 files, 19/19 tests)
- [x] 100% coverage lines/functions/branches/statements on instrumented
      files (islands + data; `.astro` excluded per docs/verification.md
      and verified by the build-output test) — gate measured
      11062/11062 stmts, 4510/4510 branches, 4623/4623 funcs,
      10208/10208 lines, 814/814 files fully covered; volt scoped:
      4 files 100% ×4 (49 stmts / 15 branches / 18 funcs / 41 lines)
- [x] Design tokens in `@theme`: primary scale `#0028ff … #001470`
      (primary-600 `#0028ff`, primary-500 `#0f3aff`, primary-700
      `#0020cc` — only the used steps survive the build), brand
      `#0028ff`, ink `#000000`, body `#6c757d`, meta `#bfbfbf`,
      section `#f8f9fa`; Poppins + Abril Fatface via one Google Fonts
      `<link>`; shared indigo `#4f46e5`/`#6366f1` and `Inter` absent
      from the built CSS
- [x] Section layout matches the original 1:1 (fixed `w-1/4` aside,
      `lg:ml-[25%]` main/footer, `lg:grid-cols-12`: featured
      `lg:col-span-4`, wide pair `lg:col-span-8`, nine `lg:col-span-4`
      verticals; second wide card `md:flex-row-reverse` +
      `md:items-end md:text-right`, fifth vertical `flex-col-reverse`)
- [x] Featured carousel: 3 slides, prev/next wrap-around, 5 s
      autoplay, inactive slides `aria-hidden` (1 `aria-hidden="false"`
      for the active slide), solid-blue content block
- [x] Card hover flip to `#0028ff` (pure CSS) with the 70% image
      overlay and scale-up (11 cards)
- [x] Newsletter submit → `role="status"` confirmation replacing the
      form, in BOTH sidebar instances (desktop + drawer) — collapsed in
      the export, asserted in the island tests
- [x] Mobile drawer: `role="region"` "Mobile navigation",
      `-translate-x-full` ↔ `translate-x-0`, toggle label/`aria-expanded`
      swap
- [x] Placeholder images via `picsum.photos/seed/volt-<n>/<w>/<h>`
      (16 `<img>`, 15 unique seeds, 5 island preloads in document
      order); no assets copied; `loading="lazy"` 0
- [x] Exactly THREE `client:load` islands (SidebarContent, MobileNav,
      FeaturedCard), 3 `<astro-island>` elements each `props="{}"`;
      all other bands static `.astro` (55 svgs, 0 `<script src>`,
      2 inline scripts)
- [x] Anchor hygiene: 0 `href="#"`, 0 `href="/"`, all 48 internal
      links target `#top` (present on the root wrapper)
- [x] After the green gate: TEMPLATES.md Ionize (lines 267 + 1794,
      same demo URL) `[~]` → `[x]` + README status (total 2928 · done
      511 · wip 0 · todo 2417) + PIPELINE record
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in
      this spec, TEMPLATES.md and the commit text (sweeps: 0/0 in
      content + filenames, 0 in dist)
