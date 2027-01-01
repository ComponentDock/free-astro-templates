# Template: Aperture (Photography Template)

## Purpose

Aperture is a single-page photography-gallery landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Sunzine" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with React islands only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Sunzine" — photography portfolio/gallery
  template (source: https://colorlib.com/wp/template/sunzine/).
- **Primary reference:** the finished React recreation in
  `free-react-templates/apps/aperture` (same assigned name, same copy,
  same measured tokens), ported section-for-section.
- **Secondary reference:** live preview
  https://preview.colorlib.com/theme/sunzine/ and the screenshot in
  TEMPLATES.md — clean, minimalist, modern design on a stark white
  background that lets the photography dominate. Header: camera-icon
  logo + bold uppercase "APERTURE" top-left; uppercase text links
  (HOME, ALBUMS, ABOUT, BLOG, CONTACT) top-right plus search
  (magnifying glass) and hamburger icons. Hero: centered bold uppercase
  headline "HELLO! WELCOME TO APERTURE PHOTO GALLERY WITH CREATIVE &
  UNIQUE STYLE". Main content: a dense 4-column masonry-style grid of
  high-quality photographs (architecture, abstract B&W, food, portraits,
  textures, fashion, travel) with a row of category filters above it.
  No visible CTA buttons — the gallery is the hero.
- **Section order (1:1):** Header (site-logo + main menu HOME / ALBUMS /
  ABOUT [dropdown: Albums Details, Blog Details] / BLOG / CONTACT +
  header switches: search + nav-switch hamburger) → Hero (centered h1
  "Hello! Welcome to Aperture photo gallery With Creative & Unique
  Style") → Gallery (filter bar: ALL • PHOTOGRAPHY • TRAVEL • NATURE •
  FASHION • LIFE STYLE → masonry grid of 20 tiles, each an anchor with
  hover overlay: category + descriptor span and title h3) → Footer
  (dark #222222: footer logo left, centered copyright text, social
  icons right).
- **Design tokens extracted from the reference CSS:**
  - Brand accent: **#0ECE91** (mint green) — active nav item underline
    bar (6px, z-index -1, grows left→right on hover), filter hover
    underline, footer copyright link hover.
  - Headings/text: **#111111** — menu hover color, header switch icons,
    hero h1, active filter.
  - Muted text: **#B7B7B7** — menu links, filter labels, footer
    copyright text; **#707070** secondary.
  - Footer: background **#222222**.
  - Fonts: **"Aldrich"** (display/menu/filters, uppercase) +
    **"Raleway"** (body, gallery captions) via Google Fonts `<link>`.
  - Header: sticky, white, shadow `0 10px 50px rgba(0,0,0,0.1)`. Menu
    links 14px uppercase Aldrich with a 6px green underline growing
    left→right on hover/active. Dropdown: white, shadow
    `0 9px 50px rgba(0,0,0,0.1)`.
  - Header switches: 18px icons, color #111111 (search icon +
    nav-switch hamburger for mobile).
  - Hero: padding 80px 0; h1 30px, weight 400, uppercase, centered,
    line-height 1.6.
  - Filter bar: centered, 14px uppercase Aldrich, color #B7B7B7, `•`
    separators between items, hover #111111 + green underline.
  - Gallery: masonry tiles (CSS columns) with cover images; hover
    overlay reveals span (14px uppercase) + h3 (#fff uppercase, 24px on
    hover) with a 0.3s transition.
  - Footer: padding, centered, background #222222; copyright Raleway
    16px #B7B7B7, link #fff → #0ECE91 on hover; social links white
    16px.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/aperture-<n>/<w>/<h>`, 20 tiles); icons →
  lucide-react (Camera, Search, Menu, X, ChevronDown) + inline SVG
  brand glyphs for social icons; fonts Aldrich + Raleway via Google
  Fonts `<link>` in `index.astro`; brand green #0ECE91 in `@theme`; no
  assets copied. The source's attribution line becomes the monorepo's
  standard Component Dock credit.
- **Island boundaries (Astro-specific):** TWO React islands ship with
  `client:load` — the Navbar (mobile menu open state, About dropdown
  open state, search overlay open state) and the Gallery (active filter
  index; all 20 tiles SSR so the static export shows the full grid).
  Everything else — hero and footer — is static `.astro` markup with
  zero JS (hover effects are CSS-only).

Aperture lives in `apps/aperture` and uses shared components from
`packages/ui` (`cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Aperture", anchor links to the page's sections, a search icon, and a
mobile menu toggle. The navbar SHALL be a React island hydrated with
`client:load`, because it owns mobile-menu, dropdown and search-overlay
open state.

#### Scenario: Navbar content

- **GIVEN** the Aperture page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Aperture"
- **AND** the navbar SHALL show links to Home, Albums, About, Blog, and Contact

#### Scenario: Search and menu icons

- **GIVEN** the page is rendered
- **WHEN** the header switches are displayed
- **THEN** the header SHALL show a search icon and a hamburger menu toggle
- **AND** the icons SHALL be keyboard-focusable with aria-labels

#### Scenario: About dropdown

- **GIVEN** the navbar is rendered
- **WHEN** the user activates the About control
- **THEN** the dropdown SHALL reveal the links Albums Details and Blog Details
- **AND** activating the control again SHALL collapse the dropdown

#### Scenario: Search overlay

- **GIVEN** the navbar is rendered
- **WHEN** the user activates the search icon
- **THEN** a search overlay SHALL open with a text input and a submit control
- **AND** activating the close control SHALL close the overlay

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered on a narrow viewport
- **WHEN** the user activates the menu-open control
- **THEN** an off-canvas panel SHALL open with the same links
- **AND** activating a link or the close control SHALL close it again

### Requirement: Hero section

The system SHALL render a full-width hero with the site's welcome
headline as static `.astro` markup (no behaviour → no island).

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading with the text
  "Hello! Welcome to Aperture photo gallery With Creative & Unique Style"
- **AND** the headline SHALL be centered and uppercase

### Requirement: Gallery filter bar

The system SHALL render a category filter bar above the gallery with an
"All" option and five photography categories.

#### Scenario: Filter bar content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** the filter bar SHALL show the options All, Photography,
  Travel, Nature, Fashion, and Life Style

#### Scenario: Filtering the gallery

- **GIVEN** the gallery contains tiles from multiple categories
- **WHEN** the user activates a category filter
- **THEN** only tiles matching that category SHALL remain visible
- **AND** the active filter SHALL be marked `aria-pressed="true"`

### Requirement: Gallery grid

The system SHALL render a masonry-style gallery grid of at least twelve
photo tiles, each with an image and a hover-revealed caption. The grid
SHALL be a React island (`client:load`) because the active filter hides
and shows tiles; all tiles SHALL be server-rendered so the static
export shows the full grid with the "All" filter active.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show at least twelve photo tiles with placeholder images

#### Scenario: Hover caption

- **GIVEN** a gallery tile is displayed
- **WHEN** the user hovers over the tile
- **THEN** the tile SHALL reveal a caption with a category label and a title

#### Scenario: Server-rendered default state

- **GIVEN** the static export is built
- **WHEN** `dist/index.html` is inspected
- **THEN** all twenty tiles SHALL be present in the HTML with the "All"
  filter pressed

### Requirement: Footer

The system SHALL render a dark footer with the site name, a copyright
line, and social links as static `.astro` markup.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name, a copyright line, and social links
- **AND** the social links SHALL be keyboard-focusable with aria-labels

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Aperture page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Aperture — Photography Template"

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
`apps/aperture/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit/PR
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/aperture/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npm run spec:validate` passes
- [ ] `npx astro check` clean inside `apps/aperture`
- [ ] `npx eslint .` reports 0 errors
- [ ] `npx vitest run` all green with 100% lines/functions/branches/statements (islands + data instrumented; `.astro` files excluded per docs/verification.md)
- [ ] Build-output test asserts the exported HTML: section order, landmarks, island markup (`<astro-island client="load">` × 2), all 20 tiles SSR'd, picsum/Google Fonts placeholders, Component Dock footer link
- [ ] `npm run build` succeeds and produces `apps/aperture/dist/`
- [ ] Section order matches the reference 1:1; brand tokens (#0ECE91, #111111, #B7B7B7, #222222, Aldrich + Raleway) used via `@theme`
- [ ] No design-site assets copied (picsum seeds `aperture-<n>`, Google Fonts links, lucide icons only)
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — site name "Aperture", section links, About dropdown, search overlay, mobile menu (island)
- [ ] Hero — centered uppercase welcome headline (static `.astro`)
- [ ] Gallery — six category filters with green underline, 20 masonry tiles with hover captions, filtering hides non-matching tiles (island)
- [ ] Footer — logo, copyright line with heart, social icons (static `.astro`)
- [ ] Page composition — banner/main/contentinfo landmarks, title "Aperture — Photography Template"
