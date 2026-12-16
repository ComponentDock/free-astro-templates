# Template: Maison (Architecture Template)

## Purpose

Maison is a single-page architecture landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Loaft" website template design (see TEMPLATES.md), built under the name
**Maison** — reused 1:1 from the React pipeline — with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with React
islands only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Loaft" — free architecture website template
  (source: https://colorlib.com/wp/template/loaft/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/maison` (sections ported copy-for-copy —
  Navbar / Hero / Divider / Projects / Services / Testimonials /
  Counters / Blog / Cta / Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/loaft/ and the TEMPLATES.md
  screenshot (`loaft-free-template.jpg`) — a white sticky header with a
  gold-accented wordmark, a two-column photo hero, a thin gold divider
  band, white project/service/testimonial bands on light paper, a
  bordered counter strip, a blog grid, a gold call-to-action band and a
  dark three-column footer with a newsletter form and four social marks.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky, `bg-white/95 backdrop-blur`): the uppercase
     "Maison." wordmark linking to `#home`; the primary nav Home /
     Projects / Services / Blog / Contact (hidden below `lg`); the
     bordered `brand-dark` "Dark mode" ↔ "Light mode" toggle; a
     hamburger that opens a full-screen mobile menu (closes on link
     click) — React island.
  2. Hero (`#home`, `bg-white`): a 9:8 seeded photo
     (`maison-hero/720/640`, alt "Maison featured design", eager) in
     the left grid column, and the right column with the "Precise
     Concept design" eyebrow, the level-1 heading "Precise Concept
     design for **Posh living**" (Posh living in `text-brand`), the
     "If you are looking at blank cassettes on the web…" paragraph and
     a static "Learn More About Precise Design" ButtonLink with the
     ArrowRight glyph targeting `#projects`.
  3. Divider: a solid gold band — `<div aria-hidden="true" class="h-3
w-full bg-brand">` — no heading, no id (the reference's band).
  4. Projects (`#projects`, `bg-white`): the "We are Maison" eyebrow,
     the heading "Here are some of Our Latest Works", the "If you are
     looking at blank cassettes…" paragraph and three cards — seeded
     photos `maison-proj-1…3/640/480` (alt = card title), h3 title and
     blurb, then a "View Details" ButtonLink → `#projects` with the
     ArrowRight glyph.
  5. Services (`#services`, `bg-paper`): the "We are Maison" eyebrow,
     the heading "Top Services That We Offers" and three white cards —
     Smart Kitchen Setup / Space Planning / Lighting Design — each with
     the UtensilsCrossed / Ruler / Lightbulb glyph in `text-brand-dark`,
     its own blurb and a "View Details" ButtonLink → `#services`.
  6. Testimonials (`#testimonials`, `bg-white`): the "We are Maison"
     eyebrow, the heading "What Our Priority Client's Say" and a single
     centred `bg-paper` figure — the curly-quoted "Maison translated our
     brief…" blockquote and the "Olivia Carter — Homeowner" caption.
  7. Counters (`aria-label="Project counters"`, `bg-paper`): three
     bordered white tiles — 1990 / Projects done, 50+ / Expert Members,
     25+ / Achievements — values in `text-brand-dark`.
  8. Blog (`#blog`, `bg-white`): the "We are Maison" eyebrow, the
     heading "A Glimpse from Our Latest Blog" and three cards — seeded
     photos `maison-blog-1…3/640/400` (alt = post title) over a meta row
     (CalendarDays "Maison Studio on 29th Oct, 2018", Heart "121
     Likes", MessageCircle "05 Comments"), h3 title and blurb.
  9. Cta (`#contact`, `bg-brand`): the heading "Join us today without
     any hesitation" and a dark "Learn More" ButtonLink → `#home` with
     the ArrowRight glyph.
  10. Footer (`bg-coal`, `text-white`): three columns — About Me
      (blurb + four social circles), Newsletter (blurb + the subscribe
      form — React island), Follow Me (blurb + a 2×2 grid of four
      icon-and-label links) — then `© 2026 Maison. All rights
reserved.` and the Component Dock credit.
- **Tokens (measured from the React port's `src/index.css`):** brand
  gold `#f5ca56` + `brand-dark #f8b600` + gold
  `--color-primary-50…900` ramp (`#fdf8e8`→`#684118`, primary-300 =
  `#f5ca56`) redeclared after the shared `tokens.css` (indigo
  `#4f46e5`/`#6366f1`/`#4338ca`/`#eef2ff` asserted absent), ink
  `#222222`, mist `#777777`, paper `#f9f9ff`, coal `#000410`,
  `@theme static` + `@custom-variant dark`, **Roboto (300–700, body)
  - Rajdhani (500–700, display) in one Google Fonts link** — this
    design's own typefaces replace the shared Inter stack on both axes.
- **Interactivity:** exactly two React islands — `Navbar`
  (dark-mode flip + mobile menu) and `SubscribeForm` (controlled footer
  input, submit prevented + cleared) — both `client:load`. Every other
  band is static `.astro` markup with zero client JS; the hero, service,
  project and cta ButtonLinks are static anchors because the reference
  gives them no handler.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Maison", anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Maison page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Maison" and links to
  Home, Projects, Services, Blog and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the visitor presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL read "Light mode" while dark and "Dark mode"
  while light

#### Scenario: Visitor opens and closes the mobile menu

- **GIVEN** the navbar is rendered at any viewport
- **WHEN** the visitor activates the menu control
- **THEN** a mobile navigation panel named "Mobile menu" lists the same
  five links
- **AND** activating the close control or following a link inside it
  removes the panel again

### Requirement: Hero section

The system SHALL render a hero with a feature photo, a headline and a
static call-to-action link.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero (`#home`) is displayed
- **THEN** it SHALL show the seeded photo `maison-hero/720/640` with
  the alternative text "Maison featured design" and `loading="eager"`
- **AND** it SHALL contain the only level-1 heading on the page
  "Precise Concept design for Posh living" (Posh living brand-coloured),
  the "Precise Concept design" eyebrow and the "If you are looking at
  blank cassettes on the web…" paragraph
- **AND** the "Learn More About Precise Design" link SHALL carry the
  ArrowRight glyph and target `#projects`, as a static anchor

### Requirement: Divider band

The system SHALL render the reference's solid gold divider band between
the hero and the projects section.

#### Scenario: Divider content

- **GIVEN** the page is rendered
- **WHEN** the band between `#home` and `#projects` is displayed
- **THEN** it SHALL be an `aria-hidden` `h-3 w-full bg-brand` div with
  no heading and no id

### Requirement: Projects section

The system SHALL render a projects section with three cards.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section (`#projects`) is displayed
- **THEN** it SHALL contain the "We are Maison" eyebrow, the heading
  "Here are some of Our Latest Works" and the "If you are looking at
  blank cassettes…" paragraph
- **AND** three cards SHALL show the seeded photos
  `maison-proj-1…3/640/480` whose alternative text equals the card
  title, the title and its own blurb, and a "View Details" link
  targeting `#projects`

### Requirement: Services section

The system SHALL render a services section with three cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain the heading "Top Services That We Offers"
- **AND** three cards SHALL show "Smart Kitchen Setup", "Space
  Planning" and "Lighting Design" with their own blurbs, the
  UtensilsCrossed / Ruler / Lightbulb glyphs and a "View Details" link
  targeting `#services`

### Requirement: Testimonials section

The system SHALL render a testimonials section with a single quote.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section (`#testimonials`) is displayed
- **THEN** it SHALL contain the heading "What Our Priority Client's
  Say"
- **AND** the figure SHALL quote "Maison translated our brief…" and
  caption "Olivia Carter — Homeowner"

### Requirement: Counters section

The system SHALL render a three-tile counter strip.

#### Scenario: Counters content

- **GIVEN** the page is rendered
- **WHEN** the counters band is displayed
- **THEN** it SHALL be labelled "Project counters" and show the tiles
  1990 / Projects done, 50+ / Expert Members and 25+ / Achievements

### Requirement: Blog section

The system SHALL render a blog section with three posts.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section (`#blog`) is displayed
- **THEN** it SHALL contain the heading "A Glimpse from Our Latest Blog"
- **AND** three cards SHALL show the seeded photos
  `maison-blog-1…3/640/400` whose alternative text equals the post
  title, the meta row (CalendarDays "Maison Studio on 29th Oct, 2018",
  Heart "121 Likes", MessageCircle "05 Comments"), the title and blurb
- **AND** the posts SHALL be "Kitchen of the Future", "Lighting a Loft,
  Room by Room" and "Materials That Age Beautifully"

### Requirement: Call-to-action section

The system SHALL render the gold call-to-action band (`#contact`).

#### Scenario: Cta content

- **GIVEN** the page is rendered
- **WHEN** the cta band is displayed
- **THEN** it SHALL show the heading "Join us today without any
  hesitation" and a dark "Learn More" link targeting `#home` with the
  ArrowRight glyph

### Requirement: Footer and newsletter form

The system SHALL render a dark footer with three columns, a newsletter
form with client-side behaviour, social links and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the headings "About Me", "Newsletter" and
  "Follow Me" with their copy
- **AND** eight social anchors SHALL carry the four brand marks (four
  circles in About Me with `aria-label`, four icon-and-label links in
  Follow Me)
- **AND** the copyright line SHALL read "© 2026 Maison. All rights
  reserved."

#### Scenario: Newsletter form renders

- **GIVEN** the page is rendered
- **WHEN** the footer's newsletter column is displayed
- **THEN** it SHALL show the blurb "Stay updated with our latest
  projects and design notes.", a labelled email input (label "Email
  address", placeholder "Your email address", `required`) and a
  "Subscribe" submit button

#### Scenario: Visitor subscribes and the field clears

- **GIVEN** the newsletter form is idle
- **WHEN** the visitor types "ada@example.com" and presses Subscribe
- **THEN** the form SHALL NOT navigate (the submit is prevented)
- **AND** the input SHALL be cleared

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the build has completed
- **WHEN** `dist/index.html` is inspected
- **THEN** the landmarks `header`, `main` and `footer` SHALL each
  appear once and the bands SHALL sit in the reference order Hero →
  Divider → Projects → Services → Testimonials → Counters → Blog →
  Cta → Footer
- **AND** the document title SHALL be "Maison — Architecture Template"
  and exactly one `h1`, five `h2` and twelve `h3` elements SHALL ship
  across seven `section` elements
- **AND** the page description SHALL be the reference's architecture
  description with this stack named

### Requirement: Island budget

Interactive behaviour SHALL live in exactly two React islands —
`Navbar` (dark-mode flip + mobile menu) and `SubscribeForm` (controlled
input, submit prevented + cleared) — both with `client:load`. Every
other band SHALL be static `.astro` markup with zero client JS.

#### Scenario: Two islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** exactly two ship, each with `client="load"`
- **AND** the static bands (hero, divider, projects, services,
  testimonials, counters, blog, cta, footer columns) contain no island
  wrappers

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), name every icon-only control with `aria-label`,
and mark decorative imagery `aria-hidden` with descriptive alternative
text on content images (the hero photo, the three project covers and
the three blog covers carry descriptive alts as in the React port; the
divider band is `aria-hidden`).

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is rendered
- **WHEN** a screen reader walks the landmarks
- **THEN** one `header`, one `main`, one `footer` and the named sections
  are announced
- **AND** every icon-only control exposes an accessible name and every
  decorative glyph is `aria-hidden`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (binding rule 5). The credit is chrome, not source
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
under `apps/maison/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name used as an identifier — code,
comments, CSS, markup, metadata and filenames included. Provenance
lives only in this spec, `TEMPLATES.md` and the PR text; where the
source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead. The words
"Maison", "Architecture" and "Interior"-style design copy occur in the
design's own copy (document title, eyebrows, wordmark, card titles) as
ordinary content — never as provenance and never as the source name
(the app is Maison).

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/maison/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Deliberate deviations from the reference

- **Placeholder imagery.** Every photograph is a deterministic
  `picsum.photos` seed (`maison-hero`, `maison-proj-1…3`,
  `maison-blog-1…3`); no asset is downloaded.
- **Icons.** lucide geometries (Menu / X / ArrowRight / UtensilsCrossed
  / Ruler / Lightbulb / CalendarDays / Heart / MessageCircle) replace
  the reference's icon subset — inline SVG in the Navbar island,
  `Icon.astro` in static bands, `BrandIcon.astro` for the four social
  marks.
- **Static ButtonLinks.** The reference's hero / services / projects /
  cta ButtonLinks have no click handler, so the static page ships plain
  `<a>` elements with the class sets resolved by the real
  `tailwind-merge` (exactly what React's `cn()` renders) — no islands
  for dead links.
- **Newsletter island.** The reference footer's controlled input +
  prevented submit + cleared field is behaviour static markup cannot
  provide, so the footer pays for exactly one `client:load` island;
  everything else on the page is static.
- **Document title.** The React port sets `document.title` in a
  `useEffect`; the static page sets the same string in `<head>` — no JS
  needed.
- **Copy.** The React port's copy is ported 1:1 — the design's own
  wording (including "Client's" and "29th Oct, 2018") kept as content.
- **Naming and provenance.** The source template's name is never used
  as an identifier in `apps/maison` — no title, wordmark, heading,
  comment, filename or component name carries it (the app is Maison).
  The ColorLib provenance lives only here, in `TEMPLATES.md` and in the
  PR text.

## Verification checklist

- [x] Navbar — "Maison." wordmark, Home/Projects/Services/Blog/Contact links, dark-mode toggle, hamburger mobile menu (React island)
- [x] Hero — seeded `maison-hero` photo with descriptive alt, level-1 "Precise Concept design for Posh living", eyebrow + paragraph, static "Learn More About Precise Design" link with ArrowRight → `#projects`
- [x] Divider — `aria-hidden` gold `h-3 w-full bg-brand` band between hero and projects
- [x] Projects — "Here are some of Our Latest Works" on `#projects`, three seeded cards with title-as-alt photos, blurbs and "View Details" → `#projects`
- [x] Services — "Top Services That We Offers" on `#services`, three cards (Smart Kitchen Setup / Space Planning / Lighting Design) with glyphs and "View Details" → `#services`
- [x] Testimonials — "What Our Priority Client's Say" on `#testimonials`, the Olivia Carter figure
- [x] Counters — "Project counters" strip: 1990 / 50+ / 25+ tiles
- [x] Blog — "A Glimpse from Our Latest Blog" on `#blog`, three seeded cards with meta rows (121 Likes / 05 Comments)
- [x] Cta — "Join us today without any hesitation" on `#contact`, dark "Learn More" → `#home` with ArrowRight
- [x] Footer — About Me / Newsletter / Follow Me columns, eight social anchors (four brand marks), newsletter form island, copyright + Component Dock credit
- [x] Page composition — header/main/footer landmarks, title "Maison — Architecture Template", Roboto + Rajdhani via Google Fonts, 1 h1 / 5 h2 / 12 h3 / 7 sections
- [x] Island budget — exactly two `astro-island` elements (`client="load"`): Navbar and SubscribeForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
