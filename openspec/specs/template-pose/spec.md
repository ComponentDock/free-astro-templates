# Template: Pose (Model Agency)

## Purpose

Pose is a single-page model-agency template in the `free-astro-templates`
monorepo. It is an Astro recreation of the ColorLib "Stylistic" design (see
TEMPLATES.md, lines 233/1266/1812), built under the monorepo stack: Astro
(static output) + Tailwind CSS 4 + TypeScript, with React islands only where
the design needs behaviour.

The original is a dark, cinematic model-agency page: black sticky navbar with
a sparkles wordmark and a dark-mode toggle, a full-bleed hero over a photo,
a four-card featured-models grid with measurement tables, an about split, a
dark services band with circular icons, a ten-tile top-models grid, a light
journal band, a photo-backed testimonial, a dark contact band, a quote band
and a four-column footer. Pose recreates that structure section-for-section
with matching layout, copy, colors, typography, and responsive behaviour (no
source assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Stylistic" — free model agency website template
  (source: https://colorlib.com/wp/template/stylistic/). New name:
  **pose** (the model-agency pose — the assigned name in the React
  pipeline), per the monorepo naming mandate (never reuse the ColorLib
  source name).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/pose` — ported section-for-section (layout,
  copy, colors, fonts, responsive behaviour); its tests document the
  expected behaviour and were ported to the island/static split below.
- **Secondary reference:** live preview
  `https://preview.colorlib.com/theme/stylistic/` + the TEMPLATES.md
  screenshot (`stylistic-free-template.jpg`): dark header with a round pink
  sparkles mark, centered uppercase hero over a photo, pink circular service
  icons, card grids on light bands.
- **Section order (1:1 with the React reference):**
  1. Navbar (island, `client:load`, sticky `#212529` bar): sparkles roundel
     - "Pose" wordmark over the "MODEL AGENCY" kicker → `#home`, five
       uppercase links (Home active in `#f34573`), a Moon/Sun dark-mode
       toggle persisting `pose-dark`, and an `lg:hidden` hamburger →
       `#pose-mobile-menu` drawer that closes on link click and Escape.
  2. Hero (`#home`): full-bleed seeded photo under a `#212529`/70 overlay,
     centered eyebrow "Welcome to", h1 "Pose", kicker "A Professional Model
     Agency", pink pill CTA "Become A Model" → `#appointment`.
  3. Featured Models (`#models`, white band): centered h2 "A Professional
     Model Agency" over a 4-card grid — each card a seeded portrait, the
     model name and a 2-column measurement table (Height/Bust/Waist/Hips/Shoe).
  4. About (`#about`, white band): split — seeded portrait left, "Hello!
     Pose" h2, pink kicker and two blind-text paragraphs right.
  5. Services (`#services`, `#343a40` band): "What We Do" eyebrow + "Services"
     h2 over four centered cards, each a `#f34573` circle icon
     (Clapperboard / Landmark / Camera / Users), title and copy.
  6. Top Models (`#top-models`, white band): "Our Talents" eyebrow + "Our
     Tops Model's" h2 over a 5-column grid of ten seeded portraits with
     name captions.
  7. Blog (`#blog`, `#f8f9fa` band): "Journal" eyebrow + "Recent Blog" h2
     over three cards — seeded photo, "date · Admin · 3" meta, title, copy
     and a pink "Read More" link → `#blog`.
  8. Testimony (`#testimony`, `#212529` band): photo background at 30%
     opacity under a centered blockquote, "Mike Lewis" / "Architect".
  9. Appointment (`#appointment`, `#191919` band): "Get In Touch" eyebrow +
     "Contact Us" h2 over three columns — Agency Details (MapPin / Phone /
     Mail / Globe rows), "Become A Model?" and "Model Courses" blocks with
     UserPlus / GraduationCap glyphs.
  10. Quote (`#quote`, `#343a40` band): split — "Request a Quote" h2 +
      copy left; "Model Courses" note and pink pill "Know more" →
      `#appointment` right.
  11. Footer (`#212529`): brand column (Pose, copy, three fill brand marks
      facebook / twitter / instagram → `#home`), Recent Blog nav, Site Links
      nav, "Have a Questions?" contact rows, the parity line
      "Pose — a free model agency template, built with Astro, Tailwind CSS,
      and TypeScript." (the reference's React credit line adapted to this
      repo's stack, per the allure precedent), then the Component Dock
      credit.
- **Anchor quirk kept:** the nav/footer "Contact" links point at `#contact`
  but no element carries that id — the reference's own shape, kept
  byte-identical (same class of quirk as allure's `#news`).

### Tokens (measured from the reference stylesheet)

| token | value     | used for                                       |
| ----- | --------- | ---------------------------------------------- |
| brand | `#f34573` | links, kickers, icon circles, CTAs, active nav |
| ink   | `#212529` | header, hero overlay, testimony, footer        |
| night | `#191919` | appointment band                               |
| dark  | `#343a40` | services + quote bands                         |
| mist  | `#6c757d` | body copy                                      |
| cloud | `#f8f9fa` | blog band + top-model tiles                    |

Primary scale `#fef2f5…#7f1939` (500 = `#f34573`) so shared ui Button
`primary` variants resolve to the hot pink. Type: **Vidaloka** (display —
headings, wordmark) + **Poppins** (body — 300;400;500;600;700) via ONE
Google Fonts link. Shapes: sticky 80px header; uppercase eyebrows with
.35em tracking; display headings bold; pill CTAs (radius 9999px, 40px
padding, uppercase bold 14px) that flip to transparent/brand on hover;
`h-25 w-25` round service icons.

### Architecture (Astro-specific)

- Static `.astro` sections (zero JS): Hero, FeaturedModels, About,
  Services, TopModels, Blog, Testimony, Appointment, Quote, Footer — the
  reference wires no behaviour to any of them (hovers, the photo overlay
  and the testimonial backdrop are CSS).
- React island (1): **Navbar** (`client:load` — mobile drawer + persisted
  dark toggle), mounted from `.astro` markup; the page shell stays static.
  The island reads `pose-dark` guarded with `typeof window !== 'undefined'`
  so the SSR export ships the light default; there is NO head theme script
  (the reference ships none).
- Icon geometry lives in `glyphs.ts` (extracted from the reference repo's
  lucide-react v1.48.0 modules — sparkles, moon, sun, menu, x for the
  island; clapperboard, landmark, camera, users, map-pin, phone, mail,
  globe, user-plus, graduation-cap for the static bands), rendered by
  `Glyph.tsx` in the island and `Icon.astro` in static sections (paths,
  circles and rects; lucide `line` nodes ship as their equivalent paths).
  Brand marks are fill paths in `BrandIcon.astro`. No icon package ships.
- Photos are seeded `picsum.photos` placeholders (`pose-*` seeds) — never a
  copied asset.

## Requirements

### Requirement: Navbar

The system SHALL render a sticky `#212529` navbar with a pink sparkles
roundel + "Pose" wordmark, five uppercase desktop links, a dark-mode toggle
and an `lg:hidden` mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Pose page is rendered
- **WHEN** the page loads
- **THEN** the wordmark SHALL link to `#home` with the accessible name
  "Pose" and show the kicker "MODEL AGENCY"
- **AND** the `Primary` nav SHALL list Home, Models, Services, Blog,
  Contact in order, Home rendered in `#f34573`
- **AND** every link SHALL be uppercase and turn `#f34573` on hover

#### Scenario: Dark mode toggle

- **GIVEN** the navbar is rendered
- **WHEN** the "Toggle dark mode" button is activated
- **THEN** the `dark` class SHALL be toggled on `<html>` and the choice
  SHALL persist to `localStorage` under `pose-dark`
- **AND** a persisted preference SHALL be restored on load
- **AND** unmounting the island SHALL remove the `dark` class
- **AND** the exported HTML SHALL contain no head theme script (the
  reference ships none, so the static export is the light default)

#### Scenario: Mobile drawer

- **GIVEN** the navbar is rendered
- **WHEN** the menu button is activated
- **THEN** the drawer SHALL open with `aria-expanded="true"` and render the
  five links under a `Mobile` nav
- **AND** activating it again, following a drawer link, or pressing Escape
  SHALL close it; any other key SHALL leave it open

### Requirement: Hero

The system SHALL render a full-bleed hero under id `home`: a seeded photo
with a `#212529`/70 overlay, a centered "Welcome to" eyebrow, the h1
"Pose", the kicker "A Professional Model Agency" and a pink pill CTA.

#### Scenario: Hero content

- **GIVEN** the Pose page is rendered
- **WHEN** the hero is shown
- **THEN** the h1 SHALL read "Pose" in the display face, uppercase,
  white, 60px (72px at ≥640px)
- **AND** the CTA "Become A Model" SHALL be a `#f34573` pill that flips to
  transparent with `#f34573` text on hover and link to `#appointment`
- **AND** the photo SHALL be a seeded placeholder rendered as a CSS
  background under an `aria-hidden` overlay

### Requirement: Featured models

The system SHALL render the featured-models grid under id `models`: four
cards, each with a seeded portrait, the model name and a measurement table.

#### Scenario: Four model cards

- **GIVEN** the page is rendered
- **WHEN** the section is shown
- **THEN** four cards SHALL be listed in reference order (Andrea Smith,
  Nicole Wall, Cindy Smith, Jannah Doe)
- **AND** each card SHALL show a five-row table — Height 185, Bust 79,
  Waist 40, Hips 87, Shoe 40
- **AND** the band heading SHALL be "A Professional Model Agency"

### Requirement: About

The system SHALL render the about split under id `about`: a seeded portrait
and a text column with the "Hello! Pose" heading, a pink kicker and two
blind-text paragraphs.

#### Scenario: About copy

- **GIVEN** the page is rendered
- **WHEN** the section is shown
- **THEN** the h2 SHALL read "Hello! Pose"
- **AND** the kicker SHALL read "A Professional Model Agency" in
  uppercase `#f34573`
- **AND** both reference paragraphs SHALL be present verbatim

### Requirement: Services

The system SHALL render the services band under id `services` on `#343a40`
with a "What We Do" eyebrow, the "Services" heading and four centered cards
whose icons sit in `#f34573` circles.

#### Scenario: Four services

- **GIVEN** the page is rendered
- **WHEN** the band is shown
- **THEN** the four services SHALL appear in reference order — Fashion
  Shows (Clapperboard), Corporate Events (Landmark), Commercial Photo
  Shots (Camera), Exhibitions/Trade Shows (Users)
- **AND** each icon SHALL render its lucide geometry (stroke, `currentColor`)
  inside an `h-25 w-25` brand circle

### Requirement: Top models

The system SHALL render the top-models grid under id `top-models`: ten
seeded portraits in a responsive grid with name captions.

#### Scenario: Ten talents

- **GIVEN** the page is rendered
- **WHEN** the section is shown
- **THEN** the heading SHALL read "Our Tops Model's" under the "Our
  Talents" eyebrow
- **AND** ten figures SHALL be listed in reference order (Andrea, Cassy,
  Angela, May, Nicole, Jannah, Mariel, Maria, Ozawa, Maine)
- **AND** each SHALL carry a seeded `pose-top-N` portrait and the name as
  its caption

### Requirement: Blog

The system SHALL render the journal band under id `blog` on `#f8f9fa` with
three post cards.

#### Scenario: Three posts

- **GIVEN** the page is rendered
- **WHEN** the band is shown
- **THEN** the three posts SHALL appear in reference order (Asia's Next
  Top Model, Backstage Moments, Runway Trends 2019) with their dates
  (May 17 / May 12 / May 8, 2019) and the "Admin · 3" meta
- **AND** each card SHALL offer a "Read More" link to `#blog`

### Requirement: Testimony

The system SHALL render the testimonial band under id `testimony` on
`#212529`: a seeded photo backdrop at 30% opacity under a centered
blockquote attributed to Mike Lewis, Architect.

#### Scenario: Testimonial

- **GIVEN** the page is rendered
- **WHEN** the band is shown
- **THEN** the blockquote SHALL carry the reference quote with its typographic quotes
- **AND** the attribution SHALL show "Mike Lewis" and the role "Architect"

### Requirement: Appointment

The system SHALL render the contact band under id `appointment` on
`#191919` with a "Get In Touch" eyebrow, the "Contact Us" heading and three
columns: Agency Details rows (MapPin / Phone / Mail / Globe), the "Become
A Model?" block and the "Model Courses" block (UserPlus / GraduationCap).

#### Scenario: Contact columns

- **GIVEN** the page is rendered
- **WHEN** the band is shown
- **THEN** the four agency rows SHALL show the reference address, phone,
  email and website in that order with their brand-colored glyphs
- **AND** the two blocks SHALL show their reference titles and copy with
  an `h-8 w-8` brand glyph below each

### Requirement: Quote

The system SHALL render the quote band under id `quote` on `#343a40`: a
"Request a Quote" heading with copy, and a right-aligned "Model Courses"
note above a pink pill CTA.

#### Scenario: Quote CTA

- **GIVEN** the page is rendered
- **WHEN** the band is shown
- **THEN** the h2 SHALL read "Request a Quote"
- **AND** the "Know more" pill SHALL link to `#appointment` and flip to
  transparent/brand on hover

### Requirement: Footer and attribution

The system SHALL render a four-column footer (brand + three fill brand
marks, Recent Blog nav, Site Links nav, "Have a Questions?" contact rows)
above the React-parity line and a centered Component Dock credit.

#### Scenario: Footer columns

- **GIVEN** the page is rendered
- **WHEN** the footer is shown
- **THEN** the brand column SHALL show "Pose" and the reference blurb with
  facebook / twitter / instagram marks linking to `#home`
- **AND** the Recent Blog nav SHALL list the three post titles
- **AND** the Site Links nav SHALL list Home, Models, Services, Blog,
  Contact (Contact → `#contact`, the reference's own no-target quirk)
- **AND** the contact rows SHALL show the reference address, phone and
  email with their glyphs

#### Scenario: Component Dock attribution

- **GIVEN** the footer is rendered
- **WHEN** the credit line is read
- **THEN** it SHALL contain a link to `https://www.componentdock.com/`
  labelled "Component Dock", preceded by "More templates at " with its
  space intact
- **AND** no external attribution link SHALL be rendered

### Requirement: Source hygiene

The app SHALL NOT reference the source site anywhere in its code.

#### Scenario: No provenance strings in app source

- **GIVEN** the app source tree `apps/pose`
- **WHEN** it is searched for the source site's name or domain
- **THEN** no match SHALL be found (provenance lives in this spec,
  `TEMPLATES.md` and the commit message only)

### Requirement: Responsive behavior

The system SHALL remain usable from 320px to 1440px: the hero text SHALL
scale down, grids SHALL collapse (featured 4 → 2 → 1, top models 5 → 3 →
2, blog 3 → 1, appointment 3 → 1, footer 4 → 1), and the mobile drawer
SHALL replace the desktop nav below the `lg` breakpoint.

#### Scenario: Narrow viewport

- **GIVEN** a 375px-wide viewport
- **WHEN** the page is rendered
- **THEN** the desktop nav SHALL be hidden in favour of the menu button
- **AND** every grid SHALL stack without horizontal overflow

### Requirement: Coverage of interactive code

All React island code and shared modules SHALL be covered 100% by tests;
`.astro` files (which the coverage provider cannot instrument) SHALL be
verified by `npx astro check` and by a build-output test asserting the
exported HTML.

#### Scenario: Measured coverage

- **GIVEN** `npx vitest run apps/pose/src --coverage.include='apps/pose/src/**'`
- **WHEN** the scoped run completes
- **THEN** statements, branches, functions and lines SHALL each report 100%
  with no files missing coverage
- **AND** the build-output test SHALL assert the sections, copy, the single
  SSR-default island and the Component Dock footer link in `dist/index.html`

## Verification checklist

- [ ] Spec written and validated before any implementation
- [ ] Tests written before implementation (one `describe` per island/unit)
- [ ] 100% lines/functions/branches/statements for `apps/pose`
- [ ] `npx astro check` 0 errors / 0 warnings / 0 hints and `npx eslint .` clean
- [ ] Static build output carries all nine bands in order and exactly one SSR-default island
- [ ] Footer links Component Dock, no source-site strings in the app
