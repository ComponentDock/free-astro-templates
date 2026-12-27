# Template: Ivory (Personal Blog)

## Purpose

Ivory is a single-page personal blog template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "Blanca" personal
blog website template design (see TEMPLATES.md, Blog category, line 247),
built under a different name with the monorepo stack: Astro (static output)

- TWO React islands + Tailwind CSS 4 + TypeScript. The React pipeline's
  finished `apps/ivory` port is the primary reference — it already
  implemented this design faithfully (spec
  `openspec/specs/template-ivory/spec.md` in the React repo records the
  analyzed source and tokens); this spec records the Astro-specific
  translation decisions on top of it.

The design is a clean minimalist personal blog on white: a slim utility top
bar (greeting + email left, social icons + search right), a giant script
wordmark over a tiny right-aligned uppercase tagline, a centered uppercase
nav with a 2px underline on hover/current, a full-width hero slider of
three photo slides (square white-outline dots bottom-left, white square
prev/next buttons), a circular lime-green "Subscribe" badge overlapping the
hero's bottom-right corner, a two-column body (three centered blog posts +
square numbered pagination on the left, about-me bio / recent posts / black
tag pills / ad banner on the right), and a footer with four recent-post
columns, a full-width Instagram strip and a dark copyright bar.

## Design reference (replication findings)

- **Original:** ColorLib "Blanca" — https://colorlib.com/wp/template/blanca/
  (preview screenshot `blanca-free-template.jpg`, Blog category line 247 in
  `TEMPLATES.md`; react demo `componentdock-demo-ivory.surge.sh`).
- **Primary reference:** the React repo's `apps/ivory` source
  (`App.tsx`, `data.ts`, `index.css`, `index.html`, `components/*`) — read
  2026-12-27. Its spec records the live-preview DOM/stylesheet analysis
  (Montserrat + Dancing Script substitutes, monochrome `#2f2f2f` ink,
  lime `#9acd32` accent, section order 1:1).
- **Structure (1:1, section order from the React reference):**
  1. Slim top bar (`border-b border-gray-100`) — greeting "Hello world,
     My name is Ivory" + "Contactme@email.com" left (desktop only, 12px
     uppercase `tracking-[0.08rem]`, `#afafaf`); six brand icons
     (`#bec4c9`, darken on hover) + search field right: `#f5f5f5`
     background, only a 2px `#d5d5d5` bottom border, italic 12px gray,
     right-aligned 300px on md+, magnifier glyph at the right edge.
  2. Branding — giant centered script wordmark "Ivory" (72px mobile /
     112px from sm, Dancing Script, `#2f2f2f`) over "Personal Blog"
     (10px, uppercase, `tracking-[0.26rem]`, `#9d9d9d`, right-aligned in a
     284px box).
  3. Sticky white nav (`sticky top-0 z-50`, `border-b border-gray-100`) —
     4-line hamburger below lg (`aria-expanded`), centered uppercase 12px
     `tracking-[0.08rem]` links Home (current) · Features · Portfolio ·
     Blog · About Me · Contact with a transparent 2px bottom border that
     turns `#2f2f2f` on hover/current, and a moon/sun dark-mode toggle
     pinned right that flips `.dark` on `<html>`.
  4. Hero slider (`mt-10`, `max-w-7xl`) — full-width photo slide
     (420px mobile / 560px md), white 54×54px square prev/next buttons
     (`#3a3a3a` glyphs) at `left/right-[42px]` on md+, 12px square dots
     (2px white outline, active filled) at `bottom-[30px] left-[38px]`,
     5s autoplay.
  5. Subscribe badge — 160px circular `#9acd32` disc absolutely positioned
     `-bottom-[84px] right-6 z-20`, overlapping the hero: circular photo
     avatar, "Subscribe" in script (`text-2xl`), "To my Youtube Channel"
     9px uppercase `tracking-[0.15em]`, `hover:scale-105`.
  6. Blog list (main `lg:col-span-9`, `pt-[165px]` mobile / `lg:pt-0`) —
     three `content-wrap` posts (`mt-[110px]`, centered): 12px uppercase
     gray date → 30px `#2f2f2f` title → hashtag tags (16px `#afafaf`,
     `mr-4`) → full-width featured image → left-aligned 14px/2rem
     excerpt → footer row: "Share" + 5 brand icons (`#afafaf`, darken on
     hover), black 200px "Read more" block button (`#2f2f2f` bg, white
     text), "N Comments" link (right-aligned on lg).
  7. Pagination (`mt-[100px]`) — 40×40px squares "01." (active) / "02." /
     "03." in `#2f2f2f` on `#f0f0f0`, invert to white-on-ink on
     hover/active.
  8. Sidebar (`lg:col-span-3`, `mt-[165px]` mobile / `lg:mt-[290px]`,
     290px on lg) — about-me (centered 30px "I'm Amelia Smith" + 14px
     gray blurb `leading-[1.85rem]`), four recent posts (full-width photo,
     11px uppercase date, 18px title, 12px tags; centered on mobile, left
     from sm), black tag pills (`bg-ink`, white 11px uppercase,
     `px-6 py-3.5`, seven pills), full-width ad banner below.
  9. Footer (`border-t border-footerline`, `pt-[100px]`) — four
     recent-post columns (185px photo + date + 18px title + underlined
     "read more"; 2-up on md, 4-up on xl), then a seven-image Instagram
     strip (2-up → 3-up on sm → 5-up on lg → fluid), then the dark
     `#2f2f2f` bar (`py-[22px]`): copyright left (13px `#b8b8b8`),
     six brand icons right (`#74797e`, white on hover).
  10. Component Dock credit line under the dark bar (centered, 12px,
      `opacity-70`), linking `https://www.componentdock.com/` as
      "Component Dock".
- **Design tokens (measured from the React reference `src/index.css`, whose
  `@theme` block is this app's token source):**

| Token                 | Value     | Role                                            |
| --------------------- | --------- | ----------------------------------------------- |
| `--color-ink`         | `#2f2f2f` | body/headings, logo, buttons, pills, footer bar |
| `--color-meta`        | `#afafaf` | dates, tags, top-bar text, share icons          |
| `--color-description` | `#9d9d9d` | tagline under the wordmark                      |
| `--color-copyright`   | `#b8b8b8` | copyright line                                  |
| `--color-headsocial`  | `#bec4c9` | top-bar brand icons                             |
| `--color-footsocial`  | `#74797e` | footer-bar brand icons                          |
| `--color-arrow`       | `#3a3a3a` | slider arrow glyphs                             |
| `--color-search`      | `#f5f5f5` | search input background                         |
| `--color-searchline`  | `#d5d5d5` | search input bottom border                      |
| `--color-pageline`    | `#f0f0f0` | pagination background                           |
| `--color-footerline`  | `#d8d8d8` | footer top border                               |
| `--color-lime`        | `#9acd32` | subscribe badge disc (the only accent)          |

- **Fonts:** Montserrat (400/500/600) for `--font-sans`, Dancing Script
  (400/700) for `--font-script` — Google Fonts `<link>` in the page head
  (the original bundles its own font files; those are never copied).

## Recreation decisions (Astro-specific)

- **Static shell + TWO islands.** `src/pages/index.astro` is zero-JS by
  default. Exactly two React islands ship, both `client:load`:
  - `Navbar` — genuine behaviour: the 4-line hamburger toggle
    (`aria-expanded`, opens/closes the mobile panel, closes on link
    click) and the class-based dark-mode flip (`.dark` on `<html>`,
    moon/sun glyph swap).
  - `HeroSlider` — genuine behaviour: 5s autoplay interval, prev/next
    chevrons with wrap-around, dot navigation with `aria-current` on the
    active dot.
- **Everything else is static `.astro`:** `TopBar`, `Branding`,
  `SubscribeBadge`, `BlogList`, `Pagination`, `Sidebar`, `Footer`,
  `BrandIcon`, `Icon`. The top-bar search field was a controlled input in
  the reference with no user-visible behaviour beyond CSS focus styling
  (its submit handler was a `preventDefault` no-op), so it ships as a
  plain static form; likewise the pagination links were `#` anchors with
  no state.
- **Brand glyphs are inline SVG paths** in `BrandIcon.astro` (the
  reference's `BrandIcon` path table, ported verbatim — pinterest,
  facebook, twitter, dribbble, behance, linkedin, instagram); the lucide
  geometry (Search, Moon, Sun, X, ChevronLeft, ChevronRight) renders
  through `Icon.astro` (static) or inline `<svg>` in the islands. No icon
  library is installed.
- **Montserrat + Dancing Script load via the Google Fonts `<link>` in the
  page head** (preconnect + css2, `Dancing+Script:wght@400;700` and
  `Montserrat:wght@400;500;600`) and resolve through `--font-sans` /
  `--font-script`.
- **Class-based dark mode** via `@custom-variant dark (&:where(.dark, .dark *))`
  — the Navbar island owns the flip, exactly like the React reference
  (no localStorage persistence, matching the reference).
- **Placeholder imagery** stays `https://picsum.photos/seed/ivory-<n>/<w>/<h>`
  (same seeds as the reference); no asset is copied from the source.
- **Copyright line** is paraphrased to the recreation ("Free Astro
  Templates"); the source's own credit is never reproduced — the footer
  instead carries the Component Dock credit.
- Shared tokens come from `packages/ui/tokens.css` (`--font-sans` Inter
  value) which this app's later `@theme` overrides with Montserrat; no
  shared React components are used, so no `@source` registration is
  needed.

## Requirements

### Requirement: Top bar

The system SHALL render a slim utility top bar with a greeting + email on
the left and social icons + a search field on the right.

#### Scenario: Greeting and email

- **GIVEN** the Ivory page is rendered
- **WHEN** the top bar is displayed
- **THEN** it SHALL show the greeting "Hello world, My name is Ivory" in
  small uppercase letterspaced gray text on the left (desktop only)
- **AND** it SHALL show "Contactme@email.com" next to it in the same
  style

#### Scenario: Social icons and search

- **GIVEN** the top bar is displayed
- **WHEN** the right side is inspected
- **THEN** it SHALL show six brand icon links (24px) in light gray
  `#bec4c9` that darken to `#2f2f2f` on hover
- **AND** it SHALL show a search input with `#f5f5f5` background, no side
  borders, a 2px `#d5d5d5` bottom border, italic gray text,
  right-aligned and 300px wide on md+, with a magnifier glyph at its
  right edge

### Requirement: Branding and navigation

The system SHALL render a centered script wordmark logo with a tiny
uppercase tagline, plus a centered uppercase navigation with a 2px
underline hover/current state and a mobile hamburger.

#### Scenario: Logo

- **GIVEN** the header area is displayed
- **WHEN** the branding block is rendered
- **THEN** it SHALL show the wordmark "Ivory" centered in a script font
  (Dancing Script), 72px on mobile and 112px from sm up, in `#2f2f2f`
- **AND** it SHALL show "Personal Blog" beneath it: 10px, uppercase,
  `letter-spacing: .26rem`, gray `#9d9d9d`, right-aligned in a 284px box

#### Scenario: Navigation

- **GIVEN** the sticky nav is displayed
- **WHEN** the links are rendered
- **THEN** it SHALL show centered uppercase 12px letterspaced links: Home
  (current), Features, Portfolio, Blog, About Me, Contact
- **AND** the current link and hovered links SHALL get a 2px solid
  `#2f2f2f` bottom border (transparent otherwise)

#### Scenario: Mobile menu

- **GIVEN** the nav is displayed below the lg breakpoint
- **WHEN** the hamburger button is rendered
- **THEN** it SHALL be a 4-line toggle exposing `aria-expanded="false"`
- **AND** clicking it SHALL open a mobile panel listing every nav link,
  and clicking it again (or any link in the panel) SHALL close it

#### Scenario: Dark mode toggle

- **GIVEN** the nav is displayed
- **WHEN** the toggle button is activated
- **THEN** it SHALL flip the `dark` class on `<html>` and swap the
  moon/sun glyph
- **AND** a second activation SHALL remove the class again

### Requirement: Hero slider

The system SHALL render a full-width hero slider of three photo slides
with square white-outline pagination dots (bottom-left) and white square
prev/next buttons (visible on md+).

#### Scenario: Slides

- **GIVEN** the hero section is displayed
- **WHEN** the slider is rendered
- **THEN** it SHALL show the first slide's seeded photo full width (420px
  tall on mobile, 560px on md+)
- **AND** it SHALL show 12px square dots near the bottom-left (2px white
  outline; active dot filled white) with `aria-current` on the active one

#### Scenario: Slider controls

- **GIVEN** the hero section is displayed
- **WHEN** the controls are inspected
- **THEN** it SHALL show 54px white square prev/next buttons with dark
  `#3a3a3a` chevrons at the sides on md+
- **AND** it SHALL auto-advance every 5000ms, wrapping past the last
  slide back to the first
- **AND** prev SHALL wrap backwards to the last slide; dots SHALL jump to
  a chosen slide

### Requirement: Subscribe badge

The system SHALL render a circular "Subscribe to my YouTube channel"
badge overlapping the hero's bottom-right corner.

#### Scenario: Badge content

- **GIVEN** the hero section is displayed
- **WHEN** the subscribe widget is rendered
- **THEN** it SHALL be a 160px circular `#9acd32` disc at
  `-bottom-[84px] right-6` with `z-20`, overlapping the hero's edge
- **AND** it SHALL contain a circular photo avatar, "Subscribe" in the
  script font and "To my Youtube Channel" in 9px uppercase letterspaced
  text
- **AND** it SHALL scale to 105% on hover

### Requirement: Blog list

The system SHALL render three centered blog posts in the main column, each
with date, title, tags, featured image, excerpt, share row, read-more
button and comments count.

#### Scenario: Post content

- **GIVEN** the blog list is displayed
- **WHEN** a post is rendered
- **THEN** it SHALL show a small uppercase gray date (e.g. "January 30,
  2018"), a 30px `#2f2f2f` title, and gray hashtag tags (16px) beneath
  it
- **AND** it SHALL show a full-width featured image, then left-aligned
  14px/2rem excerpt text

#### Scenario: Share row and read more

- **GIVEN** a post is rendered
- **WHEN** its footer row is inspected
- **THEN** it SHALL show a "Share" label plus five brand icons
  (`#afafaf`, darkening to `#2f2f2f` on hover)
- **AND** a black 200px "Read more" block button (`#2f2f2f` background,
  white text)
- **AND** the post's comment count as an "N Comments" link, right-aligned
  on lg

### Requirement: Pagination

The system SHALL render numbered square pagination (01. 02. 03.) with the
active page inverted.

#### Scenario: Page numbers

- **GIVEN** the blog list is displayed
- **WHEN** the pagination is rendered
- **THEN** it SHALL show 40px square links "01." (active), "02.", "03."
  in `#2f2f2f` on `#f0f0f0`
- **AND** the active page and hovered links SHALL invert to white text on
  `#2f2f2f`

### Requirement: Sidebar

The system SHALL render a right sidebar with an about-me bio, four recent
posts, a tag pill cloud, and an ad banner.

#### Scenario: Bio and recent posts

- **GIVEN** the sidebar is displayed
- **WHEN** the top widgets are rendered
- **THEN** it SHALL show a centered "I'm Amelia Smith" heading (30px)
  with a 14px gray blurb below
- **AND** it SHALL show four recent-post entries (photo, 11px uppercase
  gray date, 18px title, small gray tags), centered on mobile and
  left-aligned from sm

#### Scenario: Tags and ad

- **GIVEN** the sidebar is displayed
- **WHEN** the lower widgets are rendered
- **THEN** it SHALL show black pill tags (white 11px uppercase text,
  `px-6 py-3.5`, inline-block flow) with seven pills
- **AND** it SHALL show a full-width placeholder ad banner below them

### Requirement: Footer

The system SHALL render a footer with four recent-post columns, a
full-width Instagram image strip, and a dark bottom bar with copyright +
social icons.

#### Scenario: Footer columns and Instagram strip

- **GIVEN** the footer is displayed
- **WHEN** it is rendered
- **THEN** it SHALL have `padding-top: 100px` and a 1px `#d8d8d8` top
  border
- **AND** it SHALL show four recent-post columns (185px thumbnail + date
  - 18px title + underlined "read more" link), 2-up on md and 4-up on xl
- **AND** it SHALL show a full-width row of seven Instagram images below
  (2-up → 3-up → 5-up → fluid)

#### Scenario: Footer bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom bar is rendered
- **THEN** it SHALL have a `#2f2f2f` background with 22px vertical
  padding
- **AND** it SHALL show the copyright line left (13px `#b8b8b8`,
  referencing the recreation, no source-site attribution) and six brand
  icons right (`#74797e`, white on hover)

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

### Requirement: Static-first delivery

The page SHALL ship as static HTML with exactly two React islands
(`Navbar`, `HeroSlider`), both `client:load`; every other band SHALL be
`.astro` markup with no client JavaScript.

#### Scenario: Island budget

- **GIVEN** the built page is inspected
- **WHEN** `astro-island` elements are counted
- **THEN** there SHALL be exactly two, both with `client="load"`
- **AND** the top bar, branding, subscribe badge, blog list, pagination,
  sidebar and footer SHALL be server-rendered static markup

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/ivory/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/ivory/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Spec validated — `npx openspec validate --specs` passes (0 failed)
- [ ] Section order matches the original 1:1 (top bar → branding → nav →
      hero slider → subscribe badge → blog list ×3 → pagination → sidebar →
      footer columns → Instagram strip → footer bar → Component Dock
      credit)
- [ ] Tokens wired through `@theme`: ink `#2f2f2f`, meta `#afafaf`,
      description `#9d9d9d`, copyright `#b8b8b8`, header social `#bec4c9`,
      footer social `#74797e`, arrow `#3a3a3a`, search bg `#f5f5f5` /
      border `#d5d5d5`, pagination bg `#f0f0f0`, footer border `#d8d8d8`,
      lime accent `#9acd32` for the subscribe disc
- [ ] Montserrat (400/500/600) + Dancing Script (400/700) loaded via
      Google Fonts `<link>` in the page head and resolving through
      `--font-sans` / `--font-script`
- [ ] All shapes square (radius 0): slider dots/arrows, read-more button,
      pagination squares, tag pills; search input has only a bottom border
      (the subscribe disc is the one circle)
- [ ] Hero slider: 3 slides, square outline dots bottom-left (active
      filled), white square arrows visible md+, 5s autoplay with wrap
- [ ] Subscribe badge: circular lime disc + avatar + script "Subscribe" +
      uppercase tagline, overlapping hero bottom-right
- [ ] Blog post layout: centered header block (date → title → tags),
      featured image, left-aligned excerpt, share row + 200px black
      read-more + comments count
- [ ] Sidebar margin-top 290px on desktop (aligned with first post);
      about-me centered, recent posts, black tag pills, ad banner
- [ ] Footer: 4 recent-post columns, 7-image Instagram strip, dark bar
      (copyright left, social right, white hover), Component Dock credit
- [ ] Placeholder images use `https://picsum.photos/seed/ivory-<n>/<w>/<h>`;
      no assets copied from the original
- [ ] Dark-mode toggle present per repo conventions (dark: variants)
- [ ] Static-first — exactly TWO islands (`Navbar`, `HeroSlider`, both
      `client:load`); every other band is `.astro`
- [ ] `npx astro check` clean for this app (0 errors / 0 warnings / 0
      hints)
- [ ] `npx eslint .` exit 0
- [ ] `npx vitest run` all green with 100% statements/branches/functions/
      lines (`.astro` files excluded from coverage — verified by
      `astro check` + the build-output test instead)
- [ ] `npm run build` succeeds and emits `apps/ivory/dist/index.html`
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
