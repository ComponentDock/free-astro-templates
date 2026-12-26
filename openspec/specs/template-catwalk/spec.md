# Template: Catwalk (Model Agency Landing)

## Purpose

Catwalk is a single-page model-agency landing template in the
`free-astro-templates` monorepo. It is an Astro recreation of the ColorLib
"Topmodel" design (see TEMPLATES.md, lines 234/518/1283/1818), built under
the monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript,
with React islands only where the design needs behaviour.

The original is a light, elegant model-agency page: a white navbar with a
split "Catwalk" wordmark and a dark-mode toggle, a full-bleed photo hero
with a terracotta arrow CTA, a dusty-rose model-search bar, four circular
icon services, a photo stats strip, an about split with three features, a
six-card popular-models grid with hover measurement overlays, a
testimonial carousel, a split events band, three blog case-study cards,
and a peach footer. Catwalk recreates that structure section-for-section
with matching layout, copy, colors, typography, and responsive behaviour
(no source assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Topmodel" — free model agency website template
  (source: https://colorlib.com/wp/template/topmodel/). New name:
  **catwalk** (the model-agency runway — the assigned name in the React
  pipeline), per the monorepo naming mandate (never reuse the ColorLib
  source name).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/catwalk` — ported section-for-section (layout,
  copy, colors, fonts, responsive behaviour); its tests document the
  expected behaviour and were ported to the island/static split below.
- **Secondary reference:** live preview
  `https://preview.colorlib.com/theme/topmodel/` + the TEMPLATES.md
  screenshot (`topmodel-free-template.jpg`): white header, full-bleed
  photo hero under a dark overlay, dusty-rose search band, circular icon
  services, tall photo model cards with rose hover overlays, peach footer.
- **Section order (1:1 with the React reference):**
  1. Navbar (island, `client:load`, white translucent bar with bottom
     border): "Cat**walk**" split wordmark → `#home`, four links (Home,
     About, Models, Blog — `hidden sm:flex`), a "Contact Us" brand button
     → `#contact` (`hidden md:inline-block`) and a Dark/Light mode toggle.
     The reference ships NO mobile drawer — links simply hide below `sm`,
     a quirk kept 1:1.
  2. Hero (`#home`, `min-h-[90vh]` photo band): seeded photo under a
     black/30 overlay, eyebrow "Top Model", h1 "Your Career of A Model",
     sub "We Are Professional Model Agency Based in London", and the
     "Contact Us" CTA — uppercase, 4px `#dfb2a1` underline with a
     `#d59883` arrow box on the right edge.
  3. Model search bar (`#daa592` band): h2 "Search A Model" + five
     selects — Height (5.5–6), Bust (85–110cm), Weist (65–90), Hips
     (90–115), Eye (Amber/Blue/Brown/Gray/Green/Black), each with an
     "Any" option — and a dark "Search" submit button with a search glyph.
  4. Services (white band): "Our Services" eyebrow + "What we do" h2 over
     four centered cards with `#f8f9fa` circular icons — Finding Agency
     (handshake), Types of Modeling (sparkles), Freelance (briefcase),
     Search Models (search).
  5. Stats strip (photo band + black/50 overlay): Models 1,200 · Agency
     60 · Awards 45 · Events 32 (static numbers — the source animates a
     count-up; static is an accepted recreation decision).
  6. About (`#about`, `#f8f9fa` band): split — seeded photo left;
     "Welcome to Catwalk" eyebrow, "We Are Model Agency" h2, blind-text
     paragraph, and three icon features — Fashion Shows (shirt),
     Photosessions (camera), Model Video (video).
  7. Popular Model (`#models`, white band): "Model" eyebrow + "Popular
     Model" h2 over a 3-column grid of six seeded 480px cards; hovering a
     card fades in a `#daa592`/90 overlay listing Age/Height/Bust/Waist/
     Hips/Shoes/Eyes; the grid re-renders to the submitted search filters
     and shows `role="status"` "No models match your search." when empty.
  8. Testimonials (white band): "My satisfied customer says" h2 over a
     `#f8f9fa` quote card (oversized `"` glyph, quote, author, role) with
     round Previous/Next chevron buttons that cycle three quotes and wrap.
  9. Events (`#f8f9fa` band): split — seeded photo left; "Events" eyebrow,
     "Latest Fashion Shows" h2, two paragraphs and a `#daa592` "Join us"
     button → `#contact`.
  10. Blog (`#blog`, white band): "Our latest update" eyebrow + "Case
      Study" h2 over three `#f8f9fa` cards — seeded photo, "date · Admin
      · N comments" meta, title, blurb, "Read more" link → `#blog`.
  11. Footer (`#contact`, `#cd866c` band): About Me / Popular Links /
      Quick Links / "Have a Questions?" columns (203 Fake St. Mountain
      View, San Francisco, California, USA · +2 392 3929 210 ·
      info@yourdomain.com), a copyright line over a `white/20` divider
      with four round social buttons (facebook / twitter / dribbble /
      behance fill marks), and the Component Dock credit line.
- **Anchor quirk kept:** several links point at `#home` (Terms &
  Conditions, FAQ, the social marks) — the reference's own shape, kept.

### Tokens (measured from the reference stylesheet)

| token       | value     | used for                                         |
| ----------- | --------- | ------------------------------------------------ |
| brand       | `#daa592` | search band, eyebrows, icons, CTAs, hover cards  |
| peach       | `#cd866c` | footer background, "Read more" hover             |
| peach-deep  | `#d59883` | hero arrow box                                   |
| peach-light | `#dfb2a1` | hero CTA underline                               |
| mist        | `#6c757d` | body copy                                        |
| ink         | `#212529` | headings, search submit, hover text              |
| paper       | `#f8f9fa` | light bands (about, events, blog cards, circles) |

Type: **Poppins** (300;400;500;600;700) via ONE Google Fonts link — a
single family for body + headings. Shapes: hero H1 up to 72px bold white;
uppercase `.35em` eyebrows in `#daa592`; circular 80px service icons; tall
480px model cards; square (non-rounded) search submit; flat bands, no
shadowed cards. Class-based dark mode (`@custom-variant dark`) — the
toggle flips `.dark` on `<html>`; the reference persists nothing, so the
toggle starts from `false` on every load (a quirk kept).

### Architecture (Astro-specific)

- Static `.astro` sections (zero JS): Hero, Services, Stats, About,
  Events, Blog, Footer — the reference wires no behaviour to any of them
  (the photo overlays, card hover overlays and link hovers are CSS).
- React islands (4), all mounted `client:load` from `index.astro`:
  - **Navbar** — the Dark/Light toggle (`useEffect` toggling `.dark` on
    `<html>`, cleanup on unmount; no persistence, as in the reference).
  - **SearchBar** — controlled form; on submit it publishes the selected
    `ModelFilters` as a `catwalk:search` window `CustomEvent` (`detail`).
  - **Models** — subscribes to `catwalk:search` on mount and re-filters
    the six-card grid (AND semantics, `role="status"` empty state).
  - **Testimonials** — index-based carousel with wrap-around.
    All four are `client:load` (not `client:visible`) on purpose: the search
    event is one-shot, so the grid must be hydrated before any submit can
    fire — a below-the-fold `client:visible` grid could miss it and silently
    drop the search. The page shell (head, sections, footer) stays static.
- Cross-island state is the ONLY wiring between islands: `SearchBar` and
  `Models` never import each other; the event name and filter types live
  in `src/data/models.ts` (also the unit-tested filter logic).
- Icon geometry lives in `glyphs.ts` (extracted from the reference repo's
  lucide-react v1.48.0 modules — search, chevron-left, chevron-right for
  the islands; arrow-right, handshake, sparkles, briefcase, shirt, camera,
  video, map-pin, phone, mail for the static bands), rendered by
  `Glyph.tsx` in islands and `Icon.astro` in static sections (paths,
  circles and rects; lucide `line` nodes ship as their equivalent paths).
  Social marks are fill paths in `SocialLinks.astro`. No icon package
  ships.
- Photos are seeded `picsum.photos` placeholders (`catwalk-*` seeds) —
  never a copied asset.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Catwalk",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Catwalk page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Catwalk" (with "walk" in
  `#daa592`) linking to `#home`, and links to About, Models, and Blog
  (plus Home)
- **AND** the navbar SHALL show a "Contact Us" button linking to
  `#contact` and a dark-mode toggle button
- **AND** the links SHALL be hidden below the `sm` breakpoint and the
  "Contact Us" button below `md` (the reference ships no mobile drawer)

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" →
  "Light mode")
- **AND** unmounting the island SHALL remove the `dark` class
- **AND** the preference SHALL NOT persist across loads (the reference
  ships no storage read)

### Requirement: Hero section

The system SHALL render a full-width photo hero with an eyebrow label, a
headline, a subheadline, and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain an eyebrow "Top Model", a level-1 heading
  "Your Career of A Model", and the subheadline "We Are Professional
  Model Agency Based in London"
- **AND** it SHALL show a "Contact Us" button linking to `#contact` with
  a `#d59883` arrow box on its right edge
- **AND** the photo SHALL be a seeded placeholder under a black/30
  overlay

### Requirement: Model search bar

The system SHALL render a search bar with five attribute selects and a
search button, and publish the selected filters to the model grid.

#### Scenario: Search bar content

- **GIVEN** the page is rendered
- **WHEN** the search bar is displayed
- **THEN** it SHALL contain a "Search A Model" heading and selects for
  Height, Bust, Weist, Hips, and Eye
- **AND** each select SHALL offer an "Any" option plus the reference's
  six values
- **AND** it SHALL show a "Search" submit button

#### Scenario: Search publishes filters

- **GIVEN** the search bar is rendered
- **WHEN** the user selects Height "5.8" and presses Search
- **THEN** a `catwalk:search` `CustomEvent` SHALL be dispatched on
  `window` with `detail` `{ height: '5.8', bust: '', waist: '', hips: '',
eyes: '' }`
- **AND** submitting with nothing selected SHALL dispatch the empty
  filter set

#### Scenario: Search filters models

- **GIVEN** the search bar and the model grid are both rendered
- **WHEN** the user selects a Height of "5.8" and presses Search
- **THEN** the model list SHALL show only models matching the selected
  Height (Emily Stewart)
- **AND** non-matching model cards SHALL be removed from the document

### Requirement: Services section

The system SHALL render a services section with four icon cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show cards for Finding Agency, Types of Modeling,
  Freelance, and Search Models
- **AND** each card SHALL have a circular icon and a short description

### Requirement: Stats strip

The system SHALL render a stats strip with four counters.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats strip is displayed
- **THEN** it SHALL show counts for Models (1,200), Agency (60), Awards
  (45), and Events (32) over a seeded photo with a dark overlay

### Requirement: About section

The system SHALL render an about section with an eyebrow, a heading, and
three feature items.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain "Welcome to Catwalk" and a heading "We Are
  Model Agency"
- **AND** it SHALL show features for Fashion Shows, Photosessions, and
  Model Video
- **AND** it SHALL show a seeded photo with descriptive alt text

### Requirement: Model cards

The system SHALL render a popular models section with six model cards,
each with stats, filtered by the submitted search.

#### Scenario: Model card content

- **GIVEN** the page is rendered
- **WHEN** the popular models section is displayed
- **THEN** it SHALL contain a heading "Popular Model" and six cards for
  Patricia Becket, Emily Stewart, Sofia Scott, Chloe Johnson, Victoria
  Henderson, and Ella Turner
- **AND** each card SHALL show stats including Age, Height, Bust, Waist,
  Hips, Shoes, and Eyes in a hover overlay

#### Scenario: Empty result state

- **GIVEN** the model grid is rendered
- **WHEN** a submitted filter set matches no model
- **THEN** the grid SHALL be replaced by a `role="status"` message "No
  models match your search."

### Requirement: Testimonials section

The system SHALL render a testimonials section with at least one quote and
navigation controls.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "My satisfied customer says"
- **AND** it SHALL show at least one testimonial quote with an author name

#### Scenario: Testimonial navigation

- **GIVEN** the testimonials section is displayed
- **WHEN** the user activates the next control
- **THEN** the displayed quote SHALL change to the next testimonial
- **AND** the previous control SHALL show the previous testimonial,
  wrapping around at both ends

### Requirement: Events section

The system SHALL render an events section with an image, an eyebrow, a
heading, and descriptive paragraphs.

#### Scenario: Events content

- **GIVEN** the page is rendered
- **WHEN** the events section is displayed
- **THEN** it SHALL contain an eyebrow "Events" and a heading "Latest
  Fashion Shows"
- **AND** it SHALL show at least one descriptive paragraph and a "Join
  us" link to `#contact`

### Requirement: Blog section

The system SHALL render a blog section with at least three post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Case Study"
- **AND** it SHALL show at least three post cards with a date, author,
  and comment count

### Requirement: Footer

The system SHALL render a footer with link columns, contact details, and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns About Me, Popular Links, and Quick
  Links
- **AND** it SHALL show a "Have a Questions?" block with address, phone,
  and email
- **AND** it SHALL show a copyright line and four social links

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Catwalk page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Catwalk — Model Agency Template"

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
under `apps/catwalk/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit; where the source paints its own credit
line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/catwalk/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Responsive behavior

The system SHALL remain usable from 320px to 1440px: the hero text SHALL
scale down, grids SHALL collapse (services 4 → 2 → 1, models 3 → 2 → 1,
blog 3 → 1, stats 2 → 1, footer 4 → 2 → 1), the navbar links SHALL hide
below `sm`, and no section SHALL overflow horizontally.

#### Scenario: Narrow viewport

- **GIVEN** a 375px-wide viewport
- **WHEN** the page is rendered
- **THEN** the navbar links SHALL be hidden (only wordmark, Contact Us
  hidden too, and the toggle remain)
- **AND** every grid SHALL stack without horizontal overflow

### Requirement: Coverage of interactive code

All React island code and shared modules SHALL be covered 100% by tests;
`.astro` files (which the coverage provider cannot instrument) SHALL be
verified by `npx astro check` and by a build-output test asserting the
exported HTML.

#### Scenario: Measured coverage

- **GIVEN** `npx vitest run apps/catwalk/src --coverage.include='apps/catwalk/src/**'`
- **WHEN** the scoped run completes
- **THEN** statements, branches, functions and lines SHALL each report
  100% with no files missing coverage
- **AND** the build-output test SHALL assert the sections, copy, the four
  SSR-default islands and the Component Dock footer link in
  `dist/index.html`

## Verification checklist

- [x] Spec written and validated before any implementation
- [x] Tests written before implementation (one `describe` per island/unit)
- [x] 100% lines/functions/branches/statements for `apps/catwalk`
- [x] `npx astro check` 0 errors / 0 warnings / 0 hints and `npx eslint .`
      clean
- [x] Static build output carries all eleven sections in order and exactly
      four SSR-default islands
- [x] Footer links Component Dock, no source-site strings in the app
