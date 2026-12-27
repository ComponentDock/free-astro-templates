# Template: Marginalia (Blog Template)

## Purpose

Marginalia is a single-page personal blog template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Blog Wordpress Themes" entry in TEMPLATES.md (Blog category),
built under a different name with the monorepo stack: Astro (static
output) + ONE React island + Tailwind CSS 4 + TypeScript. The React
pipeline's finished `apps/marginalia` port is the primary reference —
it already implemented this design faithfully (spec
`openspec/specs/template-marginalia/spec.md` in the React repo records
the analyzed source and tokens); this spec records the Astro-specific
translation decisions on top of it.

The reference is a dark-header personal/travel blog design: a charcoal
nav bar (search icon left, centered thin logo, hamburger right), a
full-bleed dark photo hero with a centered headline whose accent word is
set in italic serif, and a white alternating horizontal post-card feed
(image ↔ text), plus a floating vertical share rail on the right edge.
Marginalia recreates that structure section-for-section with matching
layout, colors, typography, and content types (no ColorLib assets
copied).

## Design reference (replication findings)

- **Original:** ColorLib "Blog Wordpress Themes" — a blog-themes
  ROUNDUP/listicle page, not a single free template
  (source: https://colorlib.com/wp/template/blog-wordpress-themes/; the
  article is "37 Best WordPress Blog Themes (Free & Premium) 2026").
  All demo links on that page are third-party (ThemeForest affiliate)
  links; there is no ColorLib-hosted free template behind this slug.
- **Live preview UNREACHABLE:** `https://preview.colorlib.com/theme/blog-wordpress-themes/`
  returned HTTP 404 (recorded by the React pipeline's spec). Per
  `docs/replication.md`, the design is reconstructed from the
  TEMPLATES.md screenshot (`blog-templates.jpg`, 1200×904) as the sole
  visual reference.
- **NOTE — the screenshot depicts a third-party theme:** the capture
  shows a personal blog design whose centered logo reads "Jevelin"
  (a Shufflehound blog theme featured in the roundup). Per the fidelity
  rules we do NOT copy that theme's assets or name — we recreate the
  VISUAL DESIGN shown in the screenshot (dark header, dark photo hero
  with serif-italic accent, alternating horizontal post cards, floating
  share rail) under the new name "Marginalia".
- **Primary reference:** the React repo's `apps/marginalia` source
  (`App.tsx`, `data.ts`, `index.css`, `index.html`, `components/*`) —
  read 2026-12-27. Its spec records the screenshot analysis and tokens.
- **Structure (1:1 as visible; remainder reconstructed; section order
  from the React reference):**
  1. Navbar island (dark bar): search icon left, centered thin white
     logo wordmark "Marginalia", moon/sun dark toggle + hamburger
     right; hamburger opens a mobile menu overlay (links Home / About /
     Blog / Contact); search trigger opens a full-width search strip
     with input + close button.
  2. Hero (`#home`): full-viewport (~90vh) background photo with a
     `#141414`/60 overlay, centered h1 "My personal journey for
     inspiration" — sans headline with "inspiration" in italic serif.
     No CTA button (matches the reference screenshot).
  3. Blog feed (`#blog`): white background, ≥4 alternating horizontal
     cards (photo + uppercase meta row "by <author> · <date>" + bold
     title + excerpt + uppercase tags + speech-bubble comments count),
     generous vertical rhythm.
  4. Share rail: fixed right-edge vertical stack of social icon links
     (Facebook, X/Twitter, Instagram, Pinterest) with aria-labels, plus
     a back-to-top icon at the bottom; hidden below `md`.
  5. Footer: centered wordmark, nav links, social icons, copyright bar,
     then the Component Dock credit line.
- **Design tokens (screenshot-derived; no stylesheet available):**
  near-black **`#141414`** (header bar, hero overlay, footer), pure
  white **`#ffffff`** content background, near-black text
  **`#222222`**, light-grey meta **`#9b9b9b`** (uppercase 11–12px),
  excerpt grey **`#6b6b6b`**. No bright brand accent — the "accent" is
  the italic serif word. Fonts: Montserrat (thin sans: logo, headlines,
  meta) + Playfair Display (italic serif accent), both via Google
  Fonts `<link>`.
- **Astro translation decisions (this repo, on top of the React port):**
  - Static-first: `Hero`, `BlogFeed`/`PostCard`, `ShareRail`, `Footer`,
    `BrandIcon` are `.astro` bands (zero JS). Exactly ONE React island —
    `Navbar` (`client:load`) — because it owns three pieces of real
    behaviour: the search overlay, the mobile menu, and the class-based
    dark flip with localStorage persistence. The React reference's
    `App.tsx` title effect becomes the static `<title>` in the page
    head.
  - `data.ts` (nav links, posts, socials, hero image) is shared by the
    island and the static bands; it stays a plain TS module so it is
    coverage-instrumented.
  - lucide glyphs become inline SVG: `Search`/`Menu`/`X`/`Moon`/`Sun`
    inside the Navbar island, `MessageCircle`/`ArrowUp` inside
    `Icon.astro` for the static bands; social brand glyphs live in
    `BrandIcon.astro`.
  - All images are seeded picsum placeholders
    (`picsum.photos/seed/marginalia-<n>/<w>/<h>`: hero 1600×900, cards
    800×600), Montserrat + Playfair Display via Google Fonts `<link>`;
    no assets copied.
  - Tokens go through `@theme` in `src/styles/global.css` (after the
    shared `tokens.css` import, so this app's fonts win); `.astro`
    files are excluded from coverage and verified by `astro check` +
    the build-output test (see docs/verification.md).

Marginalia lives in `apps/marginalia` and uses the shared
`@free-astro-templates/ui` package — its `tokens.css` design-token base
is imported by `src/styles/global.css` (the app's `@theme` overrides
land after it). Conditional classes in the static bands use Astro's
`class:list`, so no class-merging helper is needed.

## Requirements

### Requirement: Navigation bar

The system SHALL render a dark top navigation bar with a search icon on
the left, the site name centered, and a menu trigger on the right.

#### Scenario: Navbar content

- **GIVEN** the Marginalia page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show a search trigger icon on the left
- **AND** the site name "Marginalia" SHALL be centered in the navbar
- **AND** a hamburger menu trigger SHALL be shown on the right

#### Scenario: Search overlay

- **GIVEN** the navbar is rendered
- **WHEN** the user clicks the search trigger icon
- **THEN** a full-width search bar SHALL appear with a text input and a
  placeholder (e.g. "Search...")
- **AND** clicking the close icon SHALL hide it again

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user clicks the hamburger trigger
- **THEN** a menu overlay SHALL open listing the navigation links
  (Home, About, Blog, Contact)
- **AND** clicking the close control SHALL close it
- **AND** clicking a navigation link SHALL close the menu

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the preference SHALL persist across reloads (localStorage)
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-height hero with a background photo, a
dark overlay, and a centered headline with a serif-italic accent word.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a level-1 heading (e.g. "My personal journey
  for inspiration") centered over the background image
- **AND** the accent word of the heading (e.g. "inspiration") SHALL be
  styled in an italic serif font
- **AND** the hero SHALL use a full-viewport background image with an
  overlay so the white text stays readable
- **AND** the hero SHALL NOT render a call-to-action button (matches the
  reference screenshot)

### Requirement: Blog feed

The system SHALL render a blog feed of alternating horizontal post
cards, each with a photo, meta row, title, excerpt, tags and a comments
count.

#### Scenario: Post card content

- **GIVEN** the blog feed is rendered
- **WHEN** a post card is displayed
- **THEN** it SHALL show an uppercase meta row with an author and a date
- **AND** it SHALL show a bold post title and a short excerpt
- **AND** it SHALL show an uppercase tag list (e.g. "CLEAR, NATURE")
- **AND** it SHALL show a speech-bubble icon with a comments count

#### Scenario: Alternating layout

- **GIVEN** the blog feed is rendered
- **WHEN** more than one post card is displayed
- **THEN** the first card SHALL place its photo on one side and the
  text on the other
- **AND** the next card SHALL mirror that layout (photo on the opposite
  side)

### Requirement: Share rail

The system SHALL render a fixed vertical rail of social share icons on
the right edge of the viewport.

#### Scenario: Share rail content

- **GIVEN** the page is rendered
- **WHEN** the share rail is displayed
- **THEN** it SHALL show a vertical stack of social icon links (e.g.
  Facebook, X/Twitter, Instagram, Pinterest)
- **AND** each icon-only link SHALL have an accessible name
  (aria-label)
- **AND** the rail SHALL stay fixed while the page scrolls

### Requirement: Footer

The system SHALL render a footer with the site name, navigation links,
social icons and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Marginalia"
- **AND** it SHALL show navigation links (Home, About, Blog, Contact)
- **AND** it SHALL show social icon links
- **AND** it SHALL show a copyright line in the bottom bar

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Marginalia app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Marginalia — Blog Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/marginalia/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/marginalia/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec validated — `npx openspec validate --specs` passes (0 failed)
- [x] App renders all sections 1:1 in the order above (navbar → hero →
      blog feed → share rail → footer), composed as banner / main /
      contentinfo with `<title>Marginalia — Blog Template</title>`
- [x] Design tokens match the reference: near-black `#141414` header/
      hero overlay/footer, white content bg, `#222222` text, `#9b9b9b`
      meta, `#6b6b6b` excerpts; thin sans logo/headlines, italic serif
      accent word (Playfair Display italic), uppercase small meta;
      alternating card layout
- [x] Fonts (Montserrat + Playfair Display) loaded via Google Fonts
      `<link>`; no font or image assets copied from the original
- [x] All images are seeded picsum placeholders
      (`picsum.photos/seed/marginalia-<n>/<w>/<h>`)
- [x] Static-first: exactly ONE React island (`Navbar`, `client:load`);
      every other band is `.astro`
- [x] `npx astro check` clean for this app (0 errors / 0 warnings / 0
      hints)
- [x] `npx eslint .` exit 0
- [x] `npx vitest run` all green with 100% statements/branches/
      functions/lines (`.astro` files excluded from coverage — verified
      by `astro check` + the build-output test instead)
- [x] `npm run build` succeeds and emits `apps/marginalia/dist/index.html`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit
- [x] Navbar — search trigger left, centered "Marginalia", hamburger +
      dark toggle right; search overlay and mobile menu open/close
      (island tests)
- [x] Hero — level-1 heading with the italic-serif accent word over a
      full-bleed photo with overlay, no CTA
- [x] Blog feed — uppercase meta row (author · date), bold title,
      excerpt, uppercase tags, speech-bubble comments count, alternating
      photo side
- [x] Share rail — fixed vertical social icon links with aria-labels
      plus back-to-top
- [x] Footer — site name, nav links, social icons, copyright line
- [x] PR/commit text records: source template (ColorLib "Blog Wordpress
      Themes" roundup entry), preview URL unreachable (404; screenshot
      only, depicting the featured "Jevelin" theme recreated under the
      new name), design tokens used, what differs (name, placeholder
      images, reconstructed navbar links/footer)
