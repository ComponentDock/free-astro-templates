# Template: Saffron (Lifestyle Blog Template)

## Purpose

Saffron is a single-page lifestyle/fashion blog template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Juli" website template design (see TEMPLATES.md: TWO copies of this
item, lines 268 under Blog and 2483 under Website — mark BOTH when done),
built under a different name with the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript + React islands.

Saffron recreates the ColorLib "Juli" free Bootstrap lifestyle blog
template — a clean, white, feminine blog layout with an orange (`#ffad4d`)
brand accent: a three-row header (welcome top bar with search + social
icons, centered script-font logo with "PERSONAL BLOG" tagline, centered
uppercase nav with a HOME dropdown), a full-width hero with a dark
translucent content card (category chip + headline + date), a 2-column
blog area (left: 7 post cards in mixed layouts with share/likes/comments
meta and READ MORE buttons; right: sidebar with about-author card,
search, dark newsletter subscribe box, image categories, latest posts,
advertisement, Instagram grid, tags), a 7-image "Follow me © instagram"
strip, and a dark footer with copyright and social icons.

## Design reference (replication findings)

- **Original:** ColorLib "Juli" — lifestyle / fashion blog template
  (source: https://colorlib.com/wp/template/juli/). TEMPLATES.md has TWO
  copies of this item (lines 268 under Blog and 2483 under Website — same
  `componentdock-demo-saffron.surge.sh` demo URL, so both flip together).
  Screenshot: `juli-free-lifestyle-blog-website-template.jpg`. The demo
  brands itself "Juli"; our recreation uses the NEW name **Saffron** (the
  brand orange is the color of saffron).
- **Primary reference:** the React pipeline's finished app
  `free-react-templates/apps/saffron` — its source is ported
  section-for-section (layout, copy, colors, fonts, responsive behaviour)
  into Astro bands + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/juli/ (the bare path 404s; the real
  demo lives at a numbered path such as `01-homepage.html`) and the
  TEMPLATES.md screenshot — cross-checked for visual fidelity.
- **Layout (1:1), section order:** the React reference's own component
  boundaries are preserved:
  1. Header (React `Navbar` → **island `Navbar`, client:load**): (a)
     welcome top bar, hidden on mobile, 45px, italic greeting "Hello
     nice people, welcome to my blog" + `mailto:` contact link on the
     left separated by `#ddd` rules, a search form (input + search
     submit button, submit must NOT navigate) and 5 outline social
     icons (Facebook, Twitter, Instagram, Vimeo, Pinterest) on the
     right; (b) centered script-font "Saffron" wordmark + "PERSONAL
     BLOG" small-caps tagline between `#ddd` rules; (c) centered
     uppercase nav — HOME dropdown trigger (chevron) opening a panel
     with FEATURED / ABOUT / CATEGORIES + a nested CATEGORIES submenu
     (Travel / Fashion / Lifestyle), then FEATURED / ABOUT /
     CATEGORIES / CONTACT links (`#top`, `#blog`, `#about`,
     `#categories`, `#footer`), plus a mobile hamburger (Menu/X swap)
     that toggles a stacked mobile panel with the same links.
  2. Hero (React `Hero` → **island `Hero`, client:load**): full-bleed
     section `h-[calc(100vh-265px)] min-h-[550px]` with 2 slides —
     1600×800 seeded photo, `bg-black/25` scrim, a lower-left
     `rounded-[3px] bg-black/60` content card (orange TRAVEL chip,
     letter-spaced bold headline, date), prev/next chevron buttons and
     2 bar indicators, 6 s autoplay with wrap-around; inactive slides
     `opacity-0` + `aria-hidden`.
  3. Blog column (React `BlogPosts` → **static `BlogPosts.astro`**,
     `#blog`): posts 1–2 full-width (1000×600 photo, category chip,
     Share / likes / comments meta with lucide glyphs, italic date,
     bold title with orange hover, excerpt, white READ MORE button with
     orange border + soft shadow); posts 3–6 in a 2-col grid
     (500×400 photos); post 7 a split card (image left half, details
     right half); then a solid orange LOAD OLDER POSTS button.
  4. Sidebar (React `Sidebar` → **static `Sidebar.astro` with TWO
     islands inside**: `SearchForm` for the underline search field and
     `NewsletterForm` for the dark subscribe box, both `client:load`):
     8 stacked widgets — about-author card (portrait pulled up over the
     card edge, 5 social icons, name, bio, script signature, orange
     READ MORE whose underline slides away on hover), search, dark
     `#29333C` newsletter box (white heading, email input, orange
     outline SUBSCRIBE button; submit prevents navigation and swaps the
     form for a `role="status"` confirmation), 4 category images with
     orange name bars (TRAVEL / FASHION / LIFESTYLE / DESIGN), 4 latest
     posts (80px thumb + chip + title + date), Advertisement image with
     white-outline DISCOVER overlay, 3×2 Instagram grid, 7 tag pills
     (design, fashion, travel, music, video, photography, adventure).
  5. Instagram strip (React `InstagramStrip` → **static
     `InstagramStrip.astro`**): `border-t border-[#cccccc]`, centered
     "Follow me © instagram" heading + 7 equally sized 300×400 photos.
  6. Footer (React `Footer` → **static `Footer.astro`**, `#footer`):
     dark `#29333C` bar — copyright line ("Saffron © <year>. All rights
     reserved. | Made with ♥ by Component Dock", heart glyph, credit
     link to https://www.componentdock.com/ branded "Component Dock")
     and 5 right-aligned social icon links.
- **Design tokens (from the reference stylesheet):** brand orange
  `#FFAD4D` (chips, buttons, category name bars, hover text); dark slate
  `#29333C` (newsletter box + footer, light text `#ddd` inside); ink
  `#444444` (headings); body `#555555` (paragraphs); date `#999999`;
  muted `#888888`; rule `#dddddd` (all separators). Buttons: 1px radius,
  1px solid brand border, letter-spacing 2px; READ MORE white with
  shadow `1px 10px 15px rgba(0,0,0,.15)`. Radii: 1px buttons/chips,
  3px slider card + author portrait — nothing else rounded. Type: Roboto
  (300/400/500) UI + Maven Pro (400/500) paragraphs + Dancing Script
  (600) wordmark/signature, all via ONE Google Fonts `<link>` (font
  files NOT copied).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/saffron-<n>/<w>/<h>`); icons → lucide geometry
  (search, share-2, heart, message-square, chevron-left/right,
  chevron-down, menu/x) rendered inline in `.astro` via `Icon.astro`
  or imported directly in islands; social brand icons as inline SVG
  (icon libraries no longer ship brand marks); logo = text wordmark
  "Saffron" + "PERSONAL BLOG" tagline (no image asset); no assets
  copied. Demo typos fixed ("througn" → "throw", tag "fasinon" →
  "fashion"); slide-2 headline paraphrased (the demo duplicates slide-1
  copy on both slides). Copy paraphrased but same content kinds.
- **Island policy for this template:** exactly FOUR `client:load`
  islands — `Navbar` (search submit must not navigate, mobile menu
  toggle, HOME dropdown), `Hero` (stateful 2-slide carousel with
  autoplay), `SearchForm` (submit must not navigate), `NewsletterForm`
  (submit swaps to a confirmation). Everything else is static `.astro`
  markup — the header chrome, blog cards, all other sidebar widgets,
  the Instagram strip and the footer ship zero JS.

Saffron will live in `apps/saffron` and uses shared code from
`packages/ui` (`cn` for class merges in `.astro` frontmatter and in
islands).

## Requirements

### Requirement: Page shell

The system SHALL export a static HTML page with the template title, the
reference typefaces, and a Component Dock footer credit.

#### Scenario: Document shell

- **GIVEN** the Saffron page is built
- **WHEN** `dist/index.html` is read
- **THEN** it SHALL carry `<html lang="en">`, the title "Saffron —
  Lifestyle Blog Template", a meta description and a viewport tag
- **AND** the head SHALL load Roboto, Maven Pro and Dancing Script from
  one Google Fonts stylesheet link (no bundled font files)
- **AND** a skip link to `#main` and a page-level `sr-only` h1 naming
  the template SHALL be present

#### Scenario: Design tokens

- **GIVEN** the app stylesheet is built
- **WHEN** the CSS is inspected
- **THEN** it SHALL define `--color-brand: #ffad4d`, `--color-midnight:
#29333c`, `--color-ink: #444444`, `--color-body: #555555`,
  `--color-date: #999999`, `--color-muted: #888888`, `--color-rule:
#dddddd`, plus `--font-sans` (Roboto), `--font-body` (Maven Pro) and
  `--font-script` (Dancing Script)
- **AND** it SHALL NOT carry the shared indigo `#4f46e5`/`#6366f1` as a
  used token and SHALL NOT ship a dark-mode variant

### Requirement: Top bar and header

The system SHALL render a white three-row header: a welcome top bar, a
centered logo, and a centered navigation bar with a dropdown. The header
SHALL ship as a single React island (`Navbar`, `client:load`) because it
owns the search submit, the mobile menu and the dropdown state.

#### Scenario: Welcome bar

- **GIVEN** the Saffron page is rendered on a wide viewport
- **WHEN** the top bar is displayed
- **THEN** the top bar SHALL show the italic greeting "Hello nice
  people, welcome to my blog" and a contact email link on the left,
  separated by `#ddd` rules
- **AND** the top bar SHALL show a search input with a search button
  and 5 social icon links (Facebook, Twitter, Instagram, Vimeo,
  Pinterest) on the right
- **AND** submitting the search form SHALL NOT navigate away from the
  page

#### Scenario: Logo and navigation

- **GIVEN** the Saffron page is rendered
- **WHEN** the header middle area is displayed
- **THEN** a centered Saffron wordmark with a "PERSONAL BLOG" tagline
  SHALL be displayed between `#ddd` rules
- **AND** the nav SHALL show centered uppercase links: HOME (with
  dropdown), FEATURED, ABOUT, CATEGORIES, CONTACT
- **AND** the HOME dropdown SHALL list FEATURED, ABOUT, and CATEGORIES
  with a nested CATEGORIES submenu (Travel, Fashion, Lifestyle)
- **AND** nav links SHALL highlight on hover

#### Scenario: Mobile menu toggle

- **GIVEN** the Saffron page is rendered on a narrow viewport
- **WHEN** the hamburger menu icon is activated
- **THEN** a mobile menu SHALL open showing the nav links plus the
  category submenu
- **AND** the menu SHALL close when the toggler or a link is activated
  again

### Requirement: Hero slider

The system SHALL render a full-width hero slider with two slides, each
showing a background photo and a dark content card with category chip,
headline, and date. The slider SHALL ship as a React island
(`Hero`, `client:load`).

#### Scenario: Slide content and controls

- **GIVEN** the Saffron page is rendered
- **WHEN** the hero slider is displayed
- **THEN** the slider SHALL show a full-bleed 1600×800 background photo
  per slide with a translucent `rgba(0,0,0,0.6)` content card (radius
  3px) positioned lower-left
- **AND** each card SHALL show an orange category chip (TRAVEL), a bold
  white headline with letter-spacing, and a date line
- **AND** slide 1 SHALL show the headline "Travel, Love, Live" and
  slide 2 a distinct travel-themed headline (the demo repeats the same
  copy on both slides — slide 2 is paraphrased)
- **AND** the slider SHALL provide accessible previous/next controls
  and slide indicators, wrap around, and auto-advance every 6 seconds

#### Scenario: Slide state

- **GIVEN** the hero island is rendered
- **WHEN** the slider is at rest
- **THEN** slide 1 SHALL be active (`aria-current` on its indicator)
  and slide 2 SHALL be `aria-hidden`
- **AND** activating a control SHALL move the active state and keep
  inactive slides hidden

### Requirement: Blog posts list

The system SHALL render a main blog column with seven post cards in the
original's mixed layouts (full-width, paired grid, split card) plus a
load-more button, as static `.astro` markup.

#### Scenario: Post card content

- **GIVEN** the Saffron page is rendered
- **WHEN** the blog posts column is displayed
- **THEN** the column SHALL show post 1 and post 2 as full-width cards
  (1000×600 image, category chip TRAVEL, Share / 03 likes / 06 comments
  meta, italic date, bold title, excerpt, white READ MORE button with
  orange border)
- **AND** posts 3-6 SHALL be shown in a 2-column grid with 500×400
  images
- **AND** post 7 SHALL be a split card with the image on the left half
  and the details on the right half
- **AND** every card title SHALL turn orange `#FFAD4D` on hover
- **AND** a solid orange LOAD OLDER POSTS button SHALL appear below the
  list

#### Scenario: Post titles

- **GIVEN** the blog posts column is rendered
- **WHEN** the post cards are displayed
- **THEN** the post titles SHALL be: "This is post about travel,
  adventure and fun", "This is post for the ones that love to travel",
  "How to paint the wall and street", "One more night in the local
  clubs", "A new festival in your town", "How to make your home modern",
  and "How to throw the best engagement party"

### Requirement: Sidebar widgets

The system SHALL render a sidebar with eight stacked widgets: about
author, search, newsletter, categories, latest posts, advertisement,
Instagram, and tags — static `.astro` markup except the two form
islands.

#### Scenario: About author widget

- **GIVEN** the Saffron page is rendered
- **WHEN** the about author widget is displayed
- **THEN** the widget SHALL show a portrait card that overlaps upward
  (`translateY(-30px)` effect) with 5 social icons, the author name, a
  bio, a signature rendered in the script font, and an orange READ MORE
  link with an underline that slides away on hover

#### Scenario: Newsletter widget

- **GIVEN** the Saffron page is rendered
- **WHEN** the newsletter widget is displayed
- **THEN** the widget SHALL show a dark `#29333C` box with the white
  heading "Subscribe to our newsletter", an email input, and an orange
  outline SUBSCRIBE button that fills orange on hover
- **AND** the form SHALL be the `NewsletterForm` island: submitting it
  SHALL prevent the default page reload and SHALL show a confirmation
  message in a `role="status"` element

#### Scenario: Search widget

- **GIVEN** the Saffron page is rendered
- **WHEN** the sidebar search widget is displayed
- **THEN** it SHALL show an underline-bordered search field with a
  labelled input and submit button (the `SearchForm` island)
- **AND** submitting it SHALL NOT navigate away from the page

#### Scenario: Remaining widgets

- **GIVEN** the Saffron page is rendered
- **WHEN** the sidebar is displayed
- **THEN** the sidebar SHALL show 4 category images with orange name
  bars: TRAVEL, FASHION, LIFESTYLE, DESIGN
- **AND** the sidebar SHALL show 4 latest posts, each with an 80px
  thumbnail, a category chip, a title, and a date
- **AND** the sidebar SHALL show an Advertisement image with a
  white-outline DISCOVER button
- **AND** the sidebar SHALL show a 3×2 Instagram image grid and a Tags
  list (design, fashion, travel, music, video, photography, adventure)

### Requirement: Instagram strip and footer

The system SHALL render a 7-image "Follow me © instagram" strip above a
dark footer with copyright and social icons, both as static `.astro`
markup.

#### Scenario: Instagram strip

- **GIVEN** the Saffron page is rendered
- **WHEN** the footer instagram strip is displayed
- **THEN** the strip SHALL show a centered heading "Follow me ©
  instagram" above a horizontal row of 7 equally sized images

#### Scenario: Footer

- **GIVEN** the Saffron page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL have a dark `#29333C` background with light
  text
- **AND** the footer SHALL show the copyright line with the current
  year, "All rights reserved", a heart icon, and a credit link branded
  "Component Dock" pointing to https://www.componentdock.com/
- **AND** the footer SHALL show 5 right-aligned social icon links

#### Scenario: Export hygiene

- **GIVEN** the built export is inspected
- **WHEN** the HTML and CSS are swept for provenance
- **THEN** neither the source-site word nor the source-template word
  SHALL appear anywhere in `apps/saffron` (content, filenames or
  `dist/`) — provenance lives only in this spec, TEMPLATES.md and the
  commit text
- **AND** every seeded placeholder, font and credit host in the export
  SHALL be from the allowed set (picsum.photos, fonts.googleapis.com,
  fonts.gstatic.com, www.w3.org, www.componentdock.com)

## Verification checklist

- [ ] `npx openspec validate --specs` passes (0 failed)
- [ ] `apps/saffron` created (package `@free-astro-templates/saffron`,
      same skeleton as the other Astro apps)
- [ ] TDD: tests written first (red — files fail on missing island
      modules), then implementation (green)
- [ ] 100% coverage lines/functions/branches/statements on the
      instrumented sources (`data.ts` + the four islands); `.astro`
      files excluded per docs/verification.md and verified by
      `astro check` + the build-output test
- [ ] `npx astro check` clean (0 errors / 0 warnings / 0 hints)
- [ ] `npx eslint .` exit 0; `npm run build` emits `dist/index.html`
- [ ] `npx vitest run` all green including `src/build-output.test.ts`
      (needles pre-measured against the real `dist/`)
- [ ] Tokens: brand `#ffad4d`, midnight `#29333c`, ink `#444444`, body
      `#555555`, date `#999999`, muted `#888888`, rule `#dddddd`;
      Roboto + Maven Pro + Dancing Script via ONE Google Fonts link
- [ ] Section order matches the reference 1:1 (header → hero → blog +
      sidebar → instagram strip → footer)
- [ ] Header island: welcome bar (greeting + email left, search + 5
      social icons right), centered Saffron wordmark + "PERSONAL BLOG"
      tagline, centered uppercase nav (HOME dropdown with nested
      category submenu, FEATURED, ABOUT, CATEGORIES, CONTACT); mobile
      hamburger toggles the menu; search submit does not navigate
- [ ] Hero island: 2 full-bleed slides (1600×800) with
      `rgba(0,0,0,0.6)` card (radius 3px) — orange TRAVEL chip,
      letter-spaced bold headline, date; accessible prev/next +
      indicators + 6 s autoplay; slide 2 headline paraphrased
- [ ] Blog list (static): posts 1-2 full width, posts 3-6 in 2-col
      grid, post 7 split card; each with category chip, share / likes /
      comments meta, italic date, title (orange hover), excerpt, white
      READ MORE (orange border, soft shadow); LOAD OLDER POSTS button
- [ ] Sidebar (static + 2 islands): about-author card with
      upward-overlapping portrait, script signature, orange READ MORE
      with sliding underline; SearchForm island (underline field, no
      navigation); dark newsletter box (white heading + orange
      SUBSCRIBE outline, NewsletterForm island confirms on submit); 4
      category images with orange name bars; 4 latest posts with 80px
      thumbnails; Advertisement + DISCOVER overlay; 3×2 Instagram grid;
      7 tag pills
- [ ] Footer: 7-image "Follow me © instagram" strip (top border
      `#ccc`); dark footer with copyright (year + heart + Component
      Dock credit link) and 5 right-aligned social icons
- [ ] Radii: 1px buttons/chips, 3px slider card + author portrait;
      nothing else rounded
- [ ] Placeholder images via `picsum.photos/seed/saffron-*`; logo as
      text wordmark; lucide geometry + inline SVG brand icons; no
      assets copied
- [ ] Demo typos fixed ("througn" → "throw", tag "fasinon" →
      "fashion"); slide-2 headline paraphrased
- [ ] After green gates: TEMPLATES.md Juli rows 268 + 2483 `[x]`,
      README status regenerated, PIPELINE.md updated; HEAD ==
      origin/main
