# Template: Nomad (Travel Blog Template)

## Purpose

Nomad is a single-page travel-blog template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "Explore" website
template (see TEMPLATES.md, Blog section, lines 260, 392 and 2475), built
under a different name with the monorepo stack: Astro (static output) +
Tailwind CSS 4 + TypeScript + React islands.

The reference is a clean, editorial travel blog: a transparent navbar over a
full-height hero slider (author avatar + "Written by Dave Lewis, October 04,
2018", a huge Abril Fatface watermark word, headline, excerpt and a coral
"Continue Reading" button over a full-bleed photo with a dark overlay), a
short centered intro line ("I'm Traveler & Blogger from Paris, Italy Who
Loves Documenting Adventures & Discoveries Around the World"), a blog
section with five large article cards (photo, watermark category word,
headline, excerpt, author row, heart/eye/comment counters, coral CTA) and a
right sidebar (search box, Destination list, Popular Articles, Tag Cloud,
coral newsletter signup, Archives, a filler Paragraph widget), and a
near-black footer with four widget columns (about + socials, Destination,
Archives, contact info).

Brand colors: coral `#ff895d` (primary accent — CTA buttons, newsletter
`subs-wrap` background, active nav link, hover states), light blue `#78d5ef`
(secondary, focus rings only), body text `#666666` on white, headings black
`#000000`, muted meta `#b3b3b3`, footer background `#141313`, search box bg
`#fafafa`, watermark words `#e6e6e6` (hero) / `#ebebeb` (blog cards). Body
font Poppins (weight 300, 16px, line-height 1.8); decorative watermark words
in Abril Fatface (100px) sitting absolutely behind headings.

## Design reference (replication findings)

- **Original:** ColorLib "Explore" — travel/personal blog template
  (source: https://colorlib.com/wp/template/explore/). Listed in TEMPLATES.md
  under Blog (lines 260, 392, 2475 — mark every copy). Screenshot:
  `explore-free-template.jpg` (1200×946).
- **Primary reference:** the React pipeline's finished app
  `free-react-templates/apps/nomad` — its source is ported section-for-
  section (layout, copy, colors, fonts, responsive behaviour) into Astro
  bands + React islands.
- **Live preview URL:** https://preview.colorlib.com/theme/explore/ —
  secondary reference for visual fidelity.
- **Fonts:** body `Poppins` (300, 16px, line-height 1.8, color `#666666`);
  decorative watermark words `Abril Fatface` (100px). Google Fonts via the
  page `<link>` (original font files are NOT copied).
- **Section order (1:1):** 1. Navbar (transparent → fixed white on scroll;
  logo "Nomad" + Home · Post · Archives · Pages · Contact, four dropdowns) ·
  2. Hero slider (two slides: watermark word "Europe"/"USA", headline,
  excerpt, author row, coral rounded CTA, full-bleed photo, black 0.3
  overlay, prev/next controls, bottom dots) · 3. Intro (centered 34px
  weight-300 statement with `<strong>` emphasis) · 4. Blog section (five
  article cards + right sidebar with seven widgets in order: search,
  Destination, Popular Articles, Tag Cloud, newsletter, Archives,
  Paragraph) · 5. Footer (four widget columns + copyright bar).
- **Buttons:** coral `#ff895d` "Continue Reading" (rounded ~30px in the
  hero, default radius on cards), transparent on hover with coral text;
  white "Subscribe" on the coral newsletter widget; bordered uppercase
  11px tags in the Tag Cloud (hover darkens the border).
- The template ships multiple inner pages (post/destination/tag/author
  pages, alternative home layouts) — NOT required; recreate the single page
  only.

## Requirements

### Requirement: Navbar with logo, dropdown menu and scroll state

The system SHALL render a transparent navbar over the hero with the site logo
and a multi-dropdown menu that turns solid white on scroll. The navbar ships
as a React island (`Navbar`, `client:load`) because scroll state, dropdown
toggles and the mobile menu are behaviour, not markup.

#### Scenario: Transparent navbar content

- **GIVEN** the Nomad page is rendered
- **WHEN** the page loads at the top
- **THEN** the navbar SHALL be transparent, absolutely positioned over the
  hero, with the logo "Nomad" on the left and white 14px nav links
- **AND** the menu SHALL list Home · Post · Archives · Pages · Contact in
  that order
- **AND** Home SHALL open a dropdown with "Home with slider", "Home with
  full slider" and "Home with parallax"
- **AND** Post SHALL open a dropdown with "Post with right sidebar", "Post
  with left sidebar" and "Post no sidebar"
- **AND** Archives SHALL open a dropdown with "Destination", "Tag" and
  "Authors Post"
- **AND** Pages SHALL open a dropdown with "Right Sidebar", "Left Sidebar"
  and "Authors Page"

#### Scenario: Scrolled navbar

- **WHEN** the user scrolls past 80px
- **THEN** the navbar SHALL become fixed with a white background, a subtle
  shadow and dark links
- **AND** the active/current link (Home) SHALL be marked `aria-current="page"`
  and turn coral `#ff895d` when its dropdown is open

#### Scenario: Mobile menu

- **GIVEN** a viewport narrower than the desktop breakpoint
- **WHEN** the menu is collapsed
- **THEN** a hamburger toggle labelled "Menu" SHALL be shown with
  `aria-expanded` reflecting the menu state
- **AND** activating it SHALL reveal the nav links and dropdowns stacked
  vertically in a `#mobile-menu` container
- **AND** activating a link inside it SHALL close the menu

### Requirement: Hero slider

The system SHALL render a full-height two-slide hero: a full-bleed
background photo with a black overlay at ~0.3 opacity, the text column over
it, prev/next controls and bottom dots. Ships as a React island (`Hero`,
`client:load`).

#### Scenario: Slide content

- **GIVEN** the hero section is rendered
- **WHEN** a slide is active
- **THEN** the text column SHALL show an 80px circular author avatar, the
  line "Written by Dave Lewis, October 04, 2018", a huge Abril Fatface
  watermark word ("Europe" / "USA", 100px, white/20, offset behind the
  headline), a 40px bold white headline ("Switzerland famous for chocolate
  making" / "Hawaii known as the Big Island"), an 18px excerpt, and a coral
  "Continue Reading" button (rounded ~30px)
- **AND** the background SHALL be a picsum placeholder photo with a black
  overlay at 0.3 opacity
- **AND** the section SHALL be 750px tall with `id="home"`

#### Scenario: Slide navigation

- **WHEN** the user activates the next/prev control or a bottom dot
- **THEN** the other slide SHALL become active with its own author/
  headline/watermark content
- **AND** the controls SHALL wrap around (next on the last slide returns to
  the first, prev on the first goes to the last)
- **AND** the bottom dots SHALL reflect the active slide (white active dot,
  translucent inactive dots, `aria-current` on the active one)

### Requirement: Intro statement

The system SHALL render a centered one-line introduction under the hero as
static `.astro` markup (no behaviour).

#### Scenario: Intro text

- **GIVEN** the intro section is rendered
- **WHEN** the section loads
- **THEN** it SHALL show the headline "I'm Traveler & Blogger from Paris,
  Italy Who Loves Documenting Adventures & Discoveries Around the World" at
  34px weight 300 with "Traveler & Blogger" bolded
- **AND** the section SHALL have generous vertical padding (4em top)

### Requirement: Blog section with article cards

The system SHALL render a main column of five large article cards as static
`.astro` markup.

#### Scenario: Article card

- **GIVEN** the blog section is rendered
- **WHEN** the main column loads
- **THEN** it SHALL contain five cards, each with: a 400px photo (picsum
  placeholder), a light-grey Abril Fatface watermark category word
  (South America / Europe / Asia / Africa / USA), a 32px bold black
  headline, an excerpt, an author row (80px avatar + "Written by Dave Lewis,
  October 04, 2018"), meta counters (heart 3 · eye 100 · comment 5 — inline
  SVG icons), and a coral "Continue Reading" button
- **AND** the cards SHALL stack single-column with large spacing between
  them (~4rem margin-bottom)

#### Scenario: Meta counters

- **WHEN** the card renders
- **THEN** the counters SHALL show heart/eye/comment icons with the numbers
  3, 100 and 5 respectively in muted `#b3b3b3`, each labelled ("3 likes",
  "100 views", "5 comments")

### Requirement: Sidebar widgets

The system SHALL render a right sidebar with search, Destination, Popular
Articles, Tag Cloud, newsletter, Archives and Paragraph widgets in order.
Six widgets are static `.astro` markup; only the newsletter signup is a
React island (`Newsletter`, `client:load`) because it validates the email.

#### Scenario: Search widget

- **GIVEN** the sidebar is rendered
- **WHEN** the first widget loads
- **THEN** it SHALL be a search box on a `#fafafa` background with an input
  placeholder "Type a keyword and hit enter" and a search icon button

#### Scenario: Destination widget

- **WHEN** the second widget loads
- **THEN** it SHALL be titled "Destination" and list Africa (6) · Asia (8) ·
  Australia (2) · Europe (2) · North America (7) · South America (5)

#### Scenario: Popular Articles widget

- **WHEN** the third widget loads
- **THEN** it SHALL be titled "Popular Articles" and list three items, each
  with an 80×80 thumbnail, a headline and meta "Oct. 04, 2018 Dave Lewis 19"

#### Scenario: Tag Cloud widget

- **WHEN** the fourth widget loads
- **THEN** it SHALL be titled "Tag Cloud" and show eight uppercase bordered
  tags: dish · menu · food · sweet · tasty · delicious · desserts · drinks
- **AND** hovering a tag SHALL darken its border

#### Scenario: Newsletter widget

- **WHEN** the fifth widget loads
- **THEN** it SHALL have the coral `#ff895d` background with the heading
  "Subscribe to our Newsletter", a short blurb, an email input and a
  full-width white "Subscribe" button
- **AND** submitting an invalid or empty email SHALL show a `role="alert"`
  validation error, mark the input `aria-invalid="true"` and NOT submit
- **AND** submitting a valid email SHALL replace the form with a
  `role="status"` success confirmation

#### Scenario: Archives and Paragraph widgets

- **WHEN** the remaining widgets load
- **THEN** the Archives widget SHALL list September 2018 (6) · August 2018
  (8) · July 2018 (2) · June 2018 (7) · May 2018 (5) · April 2018 (3)
- **AND** the last widget SHALL be titled "Paragraph" with filler text

### Requirement: Footer

The system SHALL render a near-black footer with four widget columns and a
copyright bar as static `.astro` markup.

#### Scenario: Footer content

- **GIVEN** the footer is rendered
- **WHEN** the footer loads
- **THEN** the footer SHALL have background `#141313` and four columns:
  "Nomad" (about text + circular social icon links), "Destination" (six
  links), "Archives" (six month links) and "Have a Questions?" (street
  address, phone `+2 392 3929 210`, email `info@yourdomain.com`)
- **AND** a copyright line SHALL read "© 2026 Nomad — Travel blog template"

### Requirement: Page composition

The system SHALL compose all sections on `src/pages/index.astro` with
proper landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Nomad page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in the banner landmark, all
  sections in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Nomad — Travel Blog Template"
- **AND** the page SHALL be fully responsive from 320px to 1920px (the
  hero text stacks above nothing — the photo is the background — and the
  blog/sidebar grid collapses to one column on mobile)

### Requirement: Island policy and JavaScript budget

The page SHALL ship exactly THREE React islands — `Navbar`, `Hero` and
`Newsletter` — all `client:load`, and zero JavaScript for every static band
(intro, blog cards, six sidebar widgets, footer). Static content SHALL be
`.astro` markup; island code SHALL be covered at 100% lines/functions/
branches/statements while `.astro` files are verified by `astro check` and
the build-output test.

#### Scenario: Island budget

- **GIVEN** the built `dist/index.html`
- **WHEN** the export is inspected
- **THEN** it SHALL contain exactly three `astro-island` elements, each
  with `client="load"`
- **AND** the island names SHALL be `Navbar`, `Hero` and `Newsletter`
- **AND** the intro, blog cards, sidebar widgets and footer SHALL ship as
  plain HTML with no hydration markup around them

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule 5). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/nomad/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/nomad/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npm run spec:validate` passes.
- [ ] `npx astro check` clean (0 errors) for `apps/nomad`.
- [ ] `npx eslint .` exits 0.
- [ ] `npx vitest run` all pass with 100% lines/functions/branches/
      statements coverage (islands + data instrumented; `.astro` excluded
      per docs/verification.md and verified by the build-output test).
- [ ] `npm run build` succeeds and emits `apps/nomad/dist/index.html`.
- [ ] Visual fidelity: transparent navbar (logo + 5-link menu with 4
      dropdowns, white→fixed-white scroll state), 2-slide hero (author row,
      Abril Fatface watermark, headline, excerpt, coral rounded CTA,
      full-bleed photo + 0.3 overlay, prev/next + dots), centered intro
      line, blog section (5 cards with photo / watermark word / title /
      author row / heart-eye-comment counters / coral CTA), sidebar
      (search, Destination, Popular Articles, Tag Cloud, coral newsletter,
      Archives, Paragraph), dark footer (4 columns + copyright) match the
      reference 1:1.
- [ ] Design tokens in `@theme`: coral `#ff895d`, light blue `#78d5ef`,
      body text `#666666`, headings `#000000`, muted `#b3b3b3`, footer
      `#141313`, search bg `#fafafa`, watermarks `#e6e6e6` / `#ebebeb`;
      Poppins + Abril Fatface via Google Fonts.
- [ ] Buttons: coral `#ff895d` "Continue Reading" (rounded in the hero,
      default radius on cards), white "Subscribe" on the coral newsletter
      widget; bordered uppercase tags in the Tag Cloud.
- [ ] Placeholder images use `picsum.photos/seed/nomad-<n>/<w>/<h>` (hero
      photos, blog photos, avatars, thumbs); icons are inline SVG (lucide
      geometry for static bands, lucide-react inside islands); no source
      assets copied.
- [ ] Exactly three islands (`Navbar`, `Hero`, `Newsletter`), all
      `client:load`; static bands ship no JS.
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
