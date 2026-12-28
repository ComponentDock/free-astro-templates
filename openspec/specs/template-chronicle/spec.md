# Template: Chronicle (Blog Template)

## Purpose

Chronicle is a single-page blog/magazine template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Content" entry in TEMPLATES.md (Blog category), built under a
different name with the monorepo stack: Astro (static output) + React
islands only where behaviour demands it + Tailwind CSS 4 + TypeScript.
The React pipeline's finished `apps/chronicle` port is the primary
reference — it already implemented this design faithfully (spec
`openspec/specs/template-chronicle/spec.md` in the React repo records
the analyzed source and tokens); this spec records the Astro-specific
translation decisions on top of it.

The design is a minimalist editorial blog: a top utility bar (Sign In
left, centered text logo "Chronicle.", search toggle + burger right)
with a centered category menu below, a full-viewport-height hero slider
whose slides carry a white overlaid post card (share icons, category,
serif title, excerpt, meta), a "Today's Highlight" section with two
vertical and three horizontal post entries plus a sticky
"Subscribe to Newsletter" sidebar card, two half-width category
sections (Lifestyle, Travel), a four-card "Food and Drink" section,
and a centered footer with social icons and legal links. The brand
accent is a tan/beige gold `#c1a57b`; headings are Playfair Display
serif, body is Jost sans. Chronicle recreates that structure
section-for-section with matching layout, colors, typography and
content (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Content" — blog/magazine template
  (source: https://colorlib.com/wp/template/content/); screenshot
  `content-free-template.jpg` recorded in TEMPLATES.md.
- **Primary reference:** the React repo's `apps/chronicle` source
  (`App.tsx`, `data.ts`, `index.css`, `index.html`, `components/*`)
  — read 2026-12-28. Its spec records the stylesheet token analysis
  and the live-preview DOM findings (section order 1:1).
- **Structure (1:1 with the React port; section order from the React
  reference):**
  1. Header (`relative z-40`): TopBar row — "Sign In" link LEFT
     (desktop only, lock icon), centered wordmark "Chronicle."
     (`font-display text-[2rem]`, `#home`), search toggle + burger
     RIGHT (burger `lg:hidden`) — then the `Main` nav (hidden below
     `lg`, centered: Food and Drinks (active, brand color), Categories
     ▾, Travel, Elements, Inner Page, Contact us; the Categories
     dropdown holds Menu One / Menu Two / Menu Three and Menu Two holds
     a nested submenu — all `group-hover` CSS, no JS) — then the two
     toggled panels: an absolutely-positioned inline search form
     (`role="search"`, `aria-label="Site search"`, auto-focused
     `type="search"`, placeholder "Enter keyword and hit enter...")
     and a fixed right aside panel (`aria-label="Menu"`, 360px,
     white, shadow-xl: close button, all menu links with dropdown +
     submenu entries flattened, mobile search form). **Behaviour:**
     the search toggle + burger/close → the ONE React island
     (`client:load`); the dropdowns stay CSS.
  2. Hero slider (`aria-label="Featured posts"`, `h-screen
min-h-[560px]`): 3 slides, each a full-bleed 1600×900 image with
     a centered white card at the bottom (max-w 500px, padding 40px,
     soft shadow) — three share tiles (Facebook, Twitter, Pinterest;
     30×30 radius 4px `bg-tile`), uppercase brand category, serif h2
     title link, grey excerpt, grey meta "May 10, 2020 • 5 mins read"
     — plus prev/next arrows (md+ only) and three dots. **Behaviour:**
     5 s auto-advance + wrap-around arrows + dot jumps → the SECOND
     React island (`client:load`); the export ships slide 1.
  3. Today's Highlight (`aria-label="Today's Highlight"`): section
     title with the brand highlight bar behind the bottom 40% of the
     text, left column (col-span-9) — two vertical post entries in a
     2-col grid, then three horizontal rows (160px image column +
     30px gap) — right column (col-span-3) the sticky newsletter card
     (white, soft shadow, rounded 400×300 image, "Subscribe to
     Newsletter" h3, copy, email input + full-width Subscribe button).
     **Static `.astro`** — the reference's form only `preventDefault`s,
     so it ships `onsubmit="return false"` (the repo's no-JS form
     precedent); no island.
  4. More posts (`aria-label="More posts"`): two half-width columns —
     centered "Lifestyle" title + three horizontal rows, centered
     "Travel" title + three horizontal rows — then Food and Drink
     (`aria-label="Food and Drink"`): centered title + four vertical
     cards. **Static `.astro`** (all hovers are CSS).
  5. Footer (`px-4 pt-[70px] pb-[30px] text-center`): four social
     icon links (Facebook, Twitter, Linkedin, YouTube — each with an
     aria-label), the copyright line "Copyright © <year> All rights
     reserved | This template is made with ♥ by Component Dock" (heart
     `aria-label="love"`, brand red `#dc3545`), and the legal links
     "Terms & Conditions" / "Privacy Policy". **Static `.astro`.**
- **Design tokens (from the React port's measured stylesheet
  analysis):** brand `#c1a57b` (links, hovers, section-title bar,
  active nav link, button bg) + lighter `#c9b18c`, ink `#000000`
  (headings, logo, nav links, post titles), meta `#989898` used at
  70% (`text-meta/70` — dates, read time, footer copy), paper `#f0f0f0`
  (page bg), tile `#f8f9fa` (share tiles, input borders), line
  `#e9ecef` (input focus border); Jost (body, nav, section titles,
  buttons) + Playfair Display (headings, logo, post titles) via ONE
  Google Fonts `<link>`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/chronicle-*`: hero 1600×900, vertical posts
  800×500, horizontal thumbs 160×160, newsletter 400×300); brand
  glyphs → inline SVG `BrandIcon` (`.tsx` for the island, `.astro`
  for the footer); lucide glyphs in the islands (Lock, Menu, Search,
  X, ChevronDown, ChevronLeft, ChevronRight) via `lucide-react`; the
  footer's Heart rendered through `Icon.astro` (lucide geometry, label
  "love"); logo → text wordmark "Chronicle."; no assets copied.
- **Anchor policy:** the reference's dead `href="#"` anchors render
  as `href="#home"` (the repo convention from recent iterations — the
  wordmark's own target, kept as the single internal anchor); zero
  `href="#"` ship.

## Requirements

### Requirement: Top bar

The system SHALL render a top utility bar with a Sign In link, a
centered text logo, a search toggle and a mobile menu toggle.

#### Scenario: Top bar content

- **GIVEN** the Chronicle page is rendered
- **WHEN** the top bar is displayed
- **THEN** it SHALL show a "Sign In" link on the left (desktop only,
  with a lock icon)
- **AND** it SHALL show the centered wordmark "Chronicle." as the logo
- **AND** it SHALL show a search toggle button on the right
- **AND** it SHALL show a burger menu toggle (mobile only)

#### Scenario: Search expansion

- **GIVEN** the top bar is rendered
- **WHEN** the user clicks the search toggle
- **THEN** an inline search input SHALL expand with the placeholder
  "Enter keyword and hit enter..."
- **AND** submitting it SHALL not navigate away (prevent default)

### Requirement: Navigation menu

The system SHALL render a centered category menu below the top bar with
the links Food and Drinks, Categories, Travel, Elements, Inner Page and
Contact us.

#### Scenario: Menu content

- **GIVEN** the desktop viewport is active
- **WHEN** the navigation menu is displayed
- **THEN** it SHALL show the links Food and Drinks (active), Categories,
  Travel, Elements, Inner Page and Contact us

#### Scenario: Dropdown menus

- **GIVEN** the navigation menu is displayed
- **WHEN** a menu item with children (Categories) is hovered/focused
- **THEN** its dropdown with submenu links (Menu One, Menu Two, Menu
  Three plus the nested sub-menu entries under Menu Two) SHALL become
  visible — CSS only, no client JS

#### Scenario: Mobile menu

- **GIVEN** the mobile viewport is active
- **WHEN** the user clicks the burger toggle
- **THEN** an off-canvas menu SHALL open with the menu links, the
  flattened dropdown/submenu entries, a search form and a close button
- **AND** clicking the close button SHALL hide it again

### Requirement: Hero slider

The system SHALL render a full-height hero slider with slides that each
carry a white post card (share icons, category, title, excerpt, meta)
and slider navigation.

#### Scenario: Hero slide content

- **GIVEN** the page is rendered
- **WHEN** a hero slide is displayed
- **THEN** it SHALL show a full-height background image
- **AND** it SHALL show a centered white card with three share icon
  links (each with an aria-label), an uppercase category label, a serif
  headline, an excerpt and meta ("<date> • <n> mins read")

#### Scenario: Slider navigation

- **GIVEN** the hero slider is rendered
- **WHEN** the user clicks a prev/next arrow or a dot
- **THEN** the slider SHALL move to the previous/next slide (cycling)

#### Scenario: Auto-advance

- **GIVEN** the hero slider is rendered
- **WHEN** 5 seconds elapse without interaction
- **THEN** the slider SHALL advance to the next slide and wrap around
  after the last slide

### Requirement: Today's Highlight section

The system SHALL render a "Today's Highlight" section with two vertical
post entries and three horizontal post entries, plus a sticky
newsletter card in the right column.

#### Scenario: Section title

- **GIVEN** the section-latest area is displayed
- **WHEN** the section title is shown
- **THEN** it SHALL read "Today's Highlight" in uppercase with a brand
  highlight bar behind the bottom of the text

#### Scenario: Vertical post entries

- **GIVEN** the section-latest area is displayed
- **WHEN** the first row is shown
- **THEN** it SHALL show two vertical post cards (image on top, then
  category link, serif title link and grey meta)

#### Scenario: Horizontal post entries

- **GIVEN** the section-latest area is displayed
- **WHEN** the second row is shown
- **THEN** it SHALL show three horizontal post rows (fixed-width image
  left ~160px, text right: category link, title, meta)

#### Scenario: Newsletter card

- **GIVEN** the section-latest area is displayed
- **WHEN** the right column is shown
- **THEN** it SHALL show a white sticky card with a rounded image, the
  heading "Subscribe to Newsletter", a short paragraph, an email input
  and a full-width "Subscribe" button
- **AND** submitting SHALL NOT navigate (static `onsubmit="return
false"` — no client JS ships for this form)

### Requirement: Category sections

The system SHALL render two half-width category sections (Lifestyle and
Travel) and a four-card Food and Drink section.

#### Scenario: Lifestyle and Travel

- **GIVEN** the more-posts area is displayed
- **WHEN** the two half-width columns are shown
- **THEN** the left column SHALL have the centered title "Lifestyle" with
  three horizontal post rows
- **AND** the right column SHALL have the centered title "Travel" with
  three horizontal post rows

#### Scenario: Food and Drink cards

- **GIVEN** the final more-posts area is displayed
- **WHEN** the section is shown
- **THEN** it SHALL show the centered title "Food and Drink"
- **AND** it SHALL show four vertical post cards in a row (image on top,
  category link, title, meta)

### Requirement: Footer

The system SHALL render a centered footer with social icon links, a
copyright line and legal links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show four social icon links (each with an
  aria-label)
- **AND** it SHALL show the copyright line "Copyright © <year> All
  rights reserved | This template is made with ♥ by Component Dock"
- **AND** it SHALL show the links "Terms & Conditions" and "Privacy
  Policy"

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Chronicle page is built
- **WHEN** the exported HTML is inspected
- **THEN** the page SHALL compose the header in the banner landmark,
  all sections in the main landmark, and the footer in the contentinfo
  landmark
- **AND** the `<title>` SHALL be "Chronicle — Blog Template" (the
  React port's `document.title`, static in Astro)

#### Scenario: Island split

- **GIVEN** the exported HTML is inspected
- **WHEN** the React islands are counted
- **THEN** exactly TWO `client:load` islands SHALL ship — the Header
  (search toggle + mobile aside menu) and the HeroSlider (5 s
  auto-advance, arrows, dots)
- **AND** every other band SHALL be static `.astro` markup with zero
  client JS (the newsletter form uses `onsubmit="return false"`)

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

The application SHALL NOT carry the source design's provenance: no
file under `apps/chronicle/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/chronicle/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-chronicle`.
- [x] App renders all sections 1:1 in the order above (top bar → nav →
      hero slider → Today's Highlight + newsletter card → Lifestyle/
      Travel → Food and Drink cards → footer).
- [x] Design tokens match the reference: brand tan `#c1a57b` (+
      `#c9b18c`), ink `#000000`, meta `#989898` at 70%, page bg
      `#f0f0f0`, tile `#f8f9fa`, line `#e9ecef`; Jost (body/nav/titles) + Playfair Display (headings); inputs height 45px with 2px
      `#f8f9fa` border.
- [x] Section titles: uppercase Jost 18px letter-spacing .1rem w700
      with the `#c1a57b` highlight bar behind the bottom 40%.
- [x] Hero: full-height (100vh/min 560px) slides with centered white
      card (max-width 500px, padding 40px, soft shadow), share tiles
      30×30 radius 4px bg `#f8f9fa`, "May 10, 2020 • 5 mins read"
      meta; carousel arrows + dots + 5 s auto-advance.
- [x] Horizontal post entries use a fixed ~160px image column with
      30px gap; vertical entries use image-top layout; post title
      20px serif black link; meta grey.
- [x] Sticky newsletter card: white, soft shadow, rounded image, email
      input + full-width Subscribe button, `onsubmit="return false"`.
- [x] Footer: centered socials (4 icons), copyright line with heart
      (aria-label "love"), Terms & Conditions / Privacy Policy links.
- [x] Fonts (Jost + Playfair Display) loaded via ONE Google Fonts
      `<link>`; no font or image assets copied from the original.
- [x] All images are seeded picsum placeholders
      (`picsum.photos/seed/chronicle-*`); logo recreated as text
      wordmark "Chronicle.".
- [x] Exactly TWO React islands (`Header`, `HeroSlider`, both
      `client:load`); every other band is static `.astro`; the
      newsletter form is no-JS (`onsubmit="return false"`).
- [x] `npx astro check` clean for this app.
- [x] `npx vitest run` all green with 100% statements/branches/
      functions/lines (`.astro` files excluded from coverage — verified
      by `astro check` + the build-output test instead).
- [x] `npm run build` succeeds (dist/ produced).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and
      the commit
