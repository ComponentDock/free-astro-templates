# Template: Roam (Travel Blog Template)

## Purpose

Roam is a single-page travel-blog template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "Fantasy" website
template (see TEMPLATES.md, Blog section line 261 and Travel section line
3066), built under a different name with the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript + React islands.

The reference is a light editorial travel blog: a sticky white navbar
(Roam wordmark + TRAVEL BLOG tagline, seven centered links, search and
hamburger buttons), a photo hero with a soft white wash on the text side
(date + comment meta, Playfair Display headline, "Read More", a bottom-right
photo cutout, prev/next controls and three dots), a horizontally scrolling
row of six category cards, a four-card "Latest Blog Posts" grid with a Load
More link, a staggered six-card "places" grid with hover-reveal titles, a
seven-row "Popular Posts" list on pale-blue tiles, and a pale-blue footer
with the newsletter signup, four social marks, a copyright bar and the
Component Dock credit.

Brand colors: primary yellow `#f8b600` (buttons, link hovers, active dot),
ink `#081113` (headings, dark text), body `#777777` on white, section
surface `#f9f9ff`, footer surface `#f1f9ff`, aqua `#4cd3e3` (calendar meta),
azure `#38a4ff` (popular-post calendar meta), sky `#52c5fd` (comment meta),
muted `#cccccc` (borders, placeholder), line `#dddddd` (hairlines). Body
font Roboto (400, 16px); headlines Playfair Display (700).

## Design reference (replication findings)

- **Original:** ColorLib "Fantasy" — travel blog template (source:
  https://colorlib.com/wp/template/fantasy/). Listed in TEMPLATES.md under
  Blog (line 261) and Travel (line 3066) — both rows carry the same demo
  URL and are marked together (ROW-MULTI). Screenshot:
  `fantasy-free-template.jpg`.
- **Primary reference:** the React pipeline's finished app
  `free-react-templates/apps/roam` — its source is ported section-for-
  section (layout, copy, colors, fonts, responsive behaviour) into Astro
  bands + React islands.
- **Live preview URL:** https://preview.colorlib.com/theme/fantasy/ —
  secondary reference for visual fidelity.
- **Fonts:** body `Roboto` (400); headlines `Playfair Display` (700).
  Google Fonts via the page `<link>` (original font files are NOT copied).
- **Section order (1:1):** 1. Navbar (sticky white bar: Roam + TRAVEL
  BLOG, Home · Category · Archive · Pages · Elements · Post Details ·
  Contact, search button, hamburger → mobile menu) · 2. Hero slider (three
  slides: date + comment meta, Playfair headline, Read More, background
  photo + white left-wash gradient, bottom-right photo cutout, prev/next,
  three dots, 5 s auto-advance) · 3. Category row ("Best Travel Experience
  Within the Universe." + six horizontally scrolling cards) · 4. Latest
  Blog Posts (four overlay cards + Load More Posts link) · 5. Places grid
  ("Let Us Find Your Places Within a Sec." + six cards with staggered
  `md:mt-*` offsets and hover-reveal titles) · 6. Popular Posts ("Popular
  Posts to Remember" + seven pale-blue rows with 80px thumbs) · 7. Footer
  (newsletter signup, four social marks, copyright + tagline bar, Component
  Dock credit) · 8. Back-to-top button (appears past 400px).
- **Buttons/links:** yellow `#f8b600` hovers everywhere; the newsletter
  submit is a yellow square with a right arrow; cards lift their photo
  (`group-hover:scale-105`) and lighten the scrim on hover.
- The template ships multiple inner pages (single post, pages, contact) —
  NOT required; recreate the single page only.

## Requirements

### Requirement: Navbar with brand, seven links and mobile menu

The system SHALL render a sticky white navbar with the Roam wordmark and
TRAVEL BLOG tagline, a centered seven-link desktop menu, a search button
and a hamburger that toggles a mobile menu. The navbar ships as a React
island (`Navbar`, `client:load`) because the mobile menu toggle is
behaviour, not markup.

#### Scenario: Navbar content

- **GIVEN** the Roam page is rendered
- **WHEN** the navbar loads
- **THEN** it SHALL be a sticky `border-b border-line bg-white` bar with
  the brand link "Roam" (Playfair Display, 30px, ink) above the tagline
  "TRAVEL BLOG" (10px, letter-spacing 0.35em, uppercase, muted)
- **AND** the brand link SHALL point at `#home`
- **AND** the desktop navigation (`aria-label="Primary"`) SHALL list Home ·
  Category · Archive · Pages · Elements · Post Details · Contact in that
  order, hidden below the `lg` breakpoint
- **AND** a search button labelled "Search" SHALL sit on the right

#### Scenario: Mobile menu

- **GIVEN** a viewport narrower than `lg`
- **WHEN** the menu is collapsed
- **THEN** a hamburger toggle labelled "Toggle menu" SHALL be shown with
  `aria-expanded="false"` and `aria-controls="mobile-menu"`
- **AND** activating it SHALL flip `aria-expanded` to `true` and reveal the
  seven links stacked in a `nav#mobile-menu[aria-label="Mobile"]`
- **AND** the toggle SHALL swap the Menu icon for the X icon while open
- **AND** activating any link inside the menu SHALL close it again

### Requirement: Hero slider

The system SHALL render a three-slide hero: a full-bleed background photo,
a white left-wash gradient over it, the text column on the right, a
bottom-right photo cutout, prev/next controls and three dots. Ships as a
React island (`Hero`, `client:load`) because the carousel is behaviour.

#### Scenario: Slide content

- **GIVEN** the hero section is rendered
- **WHEN** a slide is active
- **THEN** the text column SHALL show the meta row (aqua calendar icon +
  date, sky message icon + comment count), a Playfair Display headline
  (48px, 60px at `lg`) linking to `#home`, and a "Read More" link
- **AND** the background SHALL be a picsum placeholder photo with
  `bg-gradient-to-l from-white/85 via-white/40 to-transparent` wash
- **AND** a second picsum "cutout" photo SHALL sit bottom-right
  (`mix-blend-multiply`, `lg:` only)
- **AND** the section SHALL be 618px tall (752px at `sm:`) with
  `id="home"` and `aria-label="Featured posts"`

#### Scenario: Slide navigation

- **WHEN** the user activates the next/prev control or a bottom dot
- **THEN** the other slide SHALL become active with its own date, comment
  count and headline
- **AND** the controls SHALL wrap around (next on slide 3 returns to slide
  1, prev on slide 1 goes to slide 3)
- **AND** the dots SHALL reflect the active slide (`bg-primary` active,
  `bg-gray-500/60` inactive, `aria-current="true"` on the active one)
- **AND** the carousel SHALL auto-advance every 5000 ms and clean up its
  interval on unmount

### Requirement: Category card row

The system SHALL render the "Best Travel Experience Within the Universe."
heading and a horizontally scrolling row of six category cards as static
`.astro` markup (scroll behaviour is native CSS, no JS).

#### Scenario: Category cards

- **GIVEN** the category section is rendered (`id="categories"`,
  `aria-label="Travel categories"`)
- **WHEN** the section loads
- **THEN** it SHALL show the 48px Playfair heading and six `w-72` cards in
  an `overflow-x-auto` row
- **AND** each card SHALL have a 256px picsum photo, a black/40 scrim that
  lightens to black/20 on hover, the card title (Playfair 24px, links to
  `#home`), a meta row (aqua calendar + date, sky message + comments) and
  a "Read More" link
- **AND** the six titles SHALL be Waterfall Travel · Mountain Escape ·
  Coastal Getaway · Desert Journey · Forest Trails · Island Hopping

### Requirement: Latest posts grid

The system SHALL render the "Latest Blog Posts." heading, a four-column
card grid and a Load More link as static `.astro` markup.

#### Scenario: Latest cards

- **GIVEN** the latest-posts section is rendered (`id="latest"`,
  `aria-label="Latest blog posts"`)
- **WHEN** the section loads
- **THEN** it SHALL contain four overlay cards (photo, black/40 scrim,
  20px Playfair title linking to `#home`, meta row, "Read More") in a
  `md:grid-cols-2 lg:grid-cols-4` grid
- **AND** a right-aligned "Load More Posts" link SHALL close the section

### Requirement: Staggered places grid

The system SHALL render the "Let Us Find Your Places Within a Sec."
heading and six place cards with staggered vertical offsets as static
`.astro` markup.

#### Scenario: Place cards

- **GIVEN** the places section is rendered (`id="places"`,
  `aria-label="Different places"`)
- **WHEN** the section loads
- **THEN** the six cards SHALL carry the reference offsets: card 1
  `md:mt-[480px]`, card 2 `md:mt-[240px]`, cards 3–5 `md:mt-0`, card 6
  `md:mt-[240px]`
- **AND** each card SHALL show the photo with a hover-only overlay title
  (scrim `bg-black/0` → `group-hover:bg-black/40`, title `opacity-0` →
  `group-hover:opacity-100`), then a linked 20px Playfair title, an
  excerpt and a "Read More" link below

### Requirement: Popular posts list

The system SHALL render the "Popular Posts to Remember" heading and seven
popular-post rows as static `.astro` markup.

#### Scenario: Popular rows

- **GIVEN** the popular section is rendered (`id="popular"`,
  `aria-label="Popular posts"`)
- **WHEN** the section loads
- **THEN** it SHALL contain seven rows in a `md:grid-cols-2 lg:grid-cols-3`
  grid, each row a `bg-footer p-5` tile that turns `bg-section` on hover
- **AND** each row SHALL have an 80×80 picsum thumb, a linked 18px
  Playfair title and a meta row (azure calendar + date, sky message +
  comments)

### Requirement: Newsletter signup

The system SHALL render the newsletter signup inside the footer as a React
island (`Newsletter`, `client:load`) because it validates the email
address.

#### Scenario: Newsletter form

- **GIVEN** the footer is rendered
- **WHEN** the signup loads
- **THEN** it SHALL show the heading "Stay updated with our latest trends"
  (Playfair 30px), a labelled email input (`id="newsletter-email"`,
  placeholder "Enter Email") and a yellow submit button labelled
  "Subscribe" with a right-arrow icon
- **AND** the form SHALL be `noValidate`

#### Scenario: Validation

- **WHEN** the user submits an empty or malformed address
- **THEN** an inline `role="alert"` line SHALL show "Please enter a valid
  email address."
- **AND** the input SHALL be marked `aria-invalid="true"` and described by
  the error (`aria-describedby`)
- **AND** the form SHALL stay mounted (no success message)

#### Scenario: Success

- **WHEN** the user submits a valid address
- **THEN** the error SHALL clear, a `role="status"` line SHALL show "Thanks
  for subscribing!"
- **AND** the input SHALL be cleared while the form stays mounted

### Requirement: Footer

The system SHALL render a pale-blue footer with the newsletter island, the
social row, a copyright bar and the Component Dock credit as static
`.astro` markup.

#### Scenario: Footer content

- **GIVEN** the footer is rendered (`id="footer"`)
- **WHEN** the footer loads
- **THEN** it SHALL have background `#f1f9ff`, mount the newsletter, then a
  centered row of four social links (Facebook · Twitter · Dribbble ·
  Behance, each `aria-label`ed, gray → yellow on hover)
- **AND** a bordered bar SHALL show "© 2026 Roam. All rights reserved." on
  the left and "Crafted for wanderers, near and far." on the right
- **AND** below it SHALL sit "More templates at Component Dock" with the
  Component Dock link

### Requirement: Back-to-top button

The system SHALL render a back-to-top control as a React island
(`BackToTop`, `client:load`) because scroll state is behaviour.

#### Scenario: Visibility

- **GIVEN** the page is at the top
- **WHEN** the page loads
- **THEN** no back-to-top button SHALL be in the document
- **AND** once `window.scrollY` passes 400 a fixed bottom-right round
  button labelled "Back to top" SHALL appear
- **AND** scrolling back above the threshold SHALL hide it again

#### Scenario: Scroll action

- **WHEN** the button is activated
- **THEN** it SHALL call `window.scrollTo({ top: 0, behavior: 'smooth' })`

### Requirement: Page composition

The system SHALL compose all sections on `src/pages/index.astro` with
proper landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Roam page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL sit in the banner landmark, all sections in
  the main landmark and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Roam — Travel Blog Template"
- **AND** the meta description SHALL name the Astro stack
- **AND** the page SHALL be responsive from 320px to 1920px (grids collapse
  to one/two columns, the hero text stacks over the photo, the category row
  scrolls horizontally)

### Requirement: Island policy and JavaScript budget

The page SHALL ship exactly FOUR React islands — `Navbar`, `Hero`,
`Newsletter` and `BackToTop` — all `client:load`, and zero JavaScript for
every static band (category row, latest posts, places grid, popular posts,
footer chrome). Static content SHALL be `.astro` markup; island code SHALL
be covered at 100% lines/functions/branches/statements while `.astro`
files are verified by `astro check` and the build-output test.

#### Scenario: Island budget

- **GIVEN** the built `dist/index.html`
- **WHEN** the export is inspected
- **THEN** it SHALL contain exactly four `astro-island` elements, each with
  `client="load"`
- **AND** the island names SHALL be `Navbar`, `Hero`, `Newsletter` and
  `BackToTop`
- **AND** the category row, latest posts, places grid, popular posts and
  footer chrome SHALL ship as plain HTML with no hydration markup around
  them

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/roam/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/roam/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npm run spec:validate` passes.
- [ ] `npx astro check` clean (0 errors) for `apps/roam`.
- [ ] `npx eslint .` exits 0.
- [ ] `npx vitest run` all pass with 100% lines/functions/branches/
      statements coverage (islands + data instrumented; `.astro` excluded
      per docs/verification.md and verified by the build-output test).
- [ ] `npm run build` succeeds and emits `apps/roam/dist/index.html`.
- [ ] Visual fidelity: sticky white navbar (Roam + TRAVEL BLOG, 7 links,
      search + hamburger), 3-slide hero (meta row, Playfair headline, white
      wash, photo cutout, prev/next + dots), six-card scrolling category
      row, four-card latest grid + Load More, staggered places grid with
      hover titles, seven pale-blue popular rows, pale-blue footer
      (newsletter, 4 socials, copyright bar, Component Dock credit) match
      the reference 1:1.
- [ ] Design tokens in `@theme`: primary `#f8b600`, ink `#081113`, body
      `#777777`, section `#f9f9ff`, footer `#f1f9ff`, aqua `#4cd3e3`,
      azure `#38a4ff`, sky `#52c5fd`, muted `#cccccc`, line `#dddddd`;
      Playfair Display + Roboto via Google Fonts.
- [ ] Placeholder images use `picsum.photos/seed/roam-*` (backgrounds,
      cutout, cards, thumbs); icons are inline SVG (lucide geometry for
      static bands, lucide-react inside islands); no source assets copied.
- [ ] Exactly four islands (`Navbar`, `Hero`, `Newsletter`, `BackToTop`),
      all `client:load`; static bands ship no JS.
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
