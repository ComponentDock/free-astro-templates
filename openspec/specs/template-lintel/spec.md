# Template: Lintel (Architecture Template)

## Purpose

Lintel is a single-page architecture/interior-design landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Marga" website template design (see TEMPLATES.md), built under the name
**Lintel** — reused 1:1 from the React pipeline — with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript, with React islands only
where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Marga" — architecture template
  (source: https://colorlib.com/wp/template/marga/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/lintel` (sections ported copy-for-copy —
  Navbar / Hero / About / Services / Projects / Testimonials / Blog /
  Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/marga/ and the TEMPLATES.md
  screenshot (`marga-free-template.jpg`) — a white sticky header with a
  split left/right nav around a centred wordmark, a 3-slide photo hero
  with a white text card, a light-gray about band with a text card +
  photo carousel, a six-icon services grid, a 2×2 projects gallery, a
  centred quote carousel, a four-post blog grid, and a light four-column
  footer with a newsletter form and four social marks.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky, `bg-white/95 backdrop-blur`): links split left
     (Home, Projects, Services) and right (About, Blog, Contact) around
     the centred uppercase "Lintel." wordmark → `#home` (React island —
     the reference keeps the logo centred with a 3-column grid at `lg`);
     the bordered teal "Dark mode" ↔ "Light mode" toggle flips `.dark`
     on `<html>`; a hamburger opens the full-screen mobile menu
     (`id="mobile-menu"`, six links closing on link click).
  2. Hero (`#home`, `bg-slate`, `min-h-[560px]`): a 3-slide carousel of
     seeded `lintel-hero-1…3/1600/900` photos (alt = slide headline,
     inactive slides `opacity-0` + `aria-hidden`); each slide shows a
     centred white card (`shadow-xl`) with an uppercase h1 ("We Are
     Specialist In The Field of Architect", "Design That Makes You Feel
     At Home", "Ready To Start Your Home"), a subtext and the teal
     "Contact Us" ButtonLink → `#contact`; below the card, prev/next
     chevron circles and three slide dots — React island.
  3. About (`#about`, `bg-paper`): a white text card ("Welcome To /
     Our Company" h2, two lorem paragraphs, the "Bruce Smith / Founder,
     CEO" signature block) beside a 16:10 photo carousel of seeded
     `lintel-about-1…3/960/600` (alt "Architectural interior view
     one/two/three") with prev/next chevrons and three dots — the card
     is static `.astro`, the photo carousel is a React island.
  4. Services (`#services`, `bg-white`): h2 "What We Do" + six icon
     cards — Creative Stairs / Kitchen Design / Lamp Decoration /
     Interior Blueprint / Dinning Table / Modern Design — each a
     `bg-brand/10` circle with the Layers / ChefHat / Lamp /
     PencilRuler / UtensilsCrossed / Palette glyph, an h3 title link →
     `#services` and a byte-identical blurb.
  5. Projects (`#projects`, `bg-white`): h2 "Our Projects" + the
     "View All Projects" link with the ArrowRight glyph → `#projects`,
     then four cards `lintel-proj-1…4/640/480` (alt "Downside Up House
     project photo"; cards 1 and 4 `aspect-[4/5]`, cards 2 and 3
     `aspect-[4/3]`) each with the h3 "Downside Up House" and the
     "Melbourne, Australia" location.
  6. Testimonials (`#testimonials`, `bg-paper`): the centred
     `bg-brand` circle with the Quote glyph, then a carousel of three
     blockquotes — lorem text + "Mike Dorney" / "James Smith" /
     "Mike Dorney" each captioned "CEO and Co-Founder" — with
     prev/next chevrons and three dots — React island.
  7. Blog (`#blog`, `bg-white`): h2 "Blog and Updates", the "Iusto
     quos veniam magni totam, architecto earum dolor id obcaecati!"
     subtext, then four `border-t-2 border-slate/10` post cards — all
     "September 30, 2019" / "Iusto quos veniam magni totam" — each
     with a "Read More" link + ArrowRight → `#blog`.
  8. Footer (`#contact`, `bg-coal`): four columns — About Us (the
     "Far far away, behind the word mountains…" blurb), Features (five
     links → `#home`), Subscribe to Newsletter (blurb + the labelled
     email form — React island), Follow Us (blurb + four social
     circles Facebook / X / Instagram / LinkedIn via
     `BrandIcon.astro`) — then `© 2026 Lintel. All rights reserved.`
     and the Component Dock credit.
- **Tokens (measured from the React port's `src/index.css`):** brand
  teal `#43ab92` + `brand-dark #36907b` + teal
  `--color-primary-50…900` ramp (`#effaf7`→`#234d45`, primary-500 =
  `#43ab92`, primary-600 = `#36907b`) redeclared after the shared
  `tokens.css` (indigo `#4f46e5`/`#6366f1`/`#4338ca`/`#eef2ff`
  asserted absent), ink `#212529`, mist `#666666`, paper `#f8f9fa`,
  coal `#c9ccd4`, slate `#364d59`, `@theme static` +
  `@custom-variant dark`, **DM Sans (300–700, both `--font-sans` and
  `--font-display`) in one Google Fonts link** — this design's own
  typeface replaces the shared Inter stack on both axes.
- **Interactivity:** exactly five React islands — `Navbar`
  (dark-mode flip + mobile menu), `Hero` (3-slide carousel with
  prev/next + dots), `AboutGallery` (3-photo carousel with prev/next +
  dots), `Testimonials` (3-quote carousel) and `SubscribeForm`
  (controlled footer input, submit prevented + cleared) — all
  `client:load`. Every other band is static `.astro` markup with zero
  client JS; the services, projects and blog links are static anchors
  because the reference gives them no handler.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Lintel", anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Lintel page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Lintel" and links to
  Home, Projects, Services, About, Blog and Contact (split left/right
  around the centred wordmark at `lg`)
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
  six links
- **AND** activating the close control or following a link inside it
  removes the panel again

### Requirement: Hero carousel

The system SHALL render a full-width hero carousel with three slides,
each with a headline, subtext and a "Contact Us" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero (`#home`) is displayed
- **THEN** it SHALL contain the only level-1 heading on the page — the
  active slide's headline — over the seeded `lintel-hero-1…3/1600/900`
  photos (alt = slide headline, inactive slides `aria-hidden`)
- **AND** it SHALL show the "Contact Us" ButtonLink → `#contact` plus
  carousel controls (previous/next) and three slide dots

#### Scenario: Slide navigation

- **GIVEN** the hero carousel is displayed
- **WHEN** the visitor activates the next control
- **THEN** the carousel SHALL advance to the following slide headline
- **AND** wrapping from the last slide SHALL return to the first, and
  a dot SHALL jump directly to its slide

### Requirement: About section

The system SHALL render an about section with a text card and a photo
carousel.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section (`#about`) is displayed
- **THEN** it SHALL contain the heading "Welcome To Our Company", two
  paragraphs and the "Bruce Smith / Founder, CEO" signature block
- **AND** the photo carousel SHALL show the seeded
  `lintel-about-1…3/960/600` photos (alt "Architectural interior view
  one/two/three") with prev/next controls and three dots

#### Scenario: Photo carousel navigation

- **GIVEN** the about photo carousel is displayed
- **WHEN** the visitor activates the next control
- **THEN** the next photo SHALL become visible and wrapping from the
  last SHALL return to the first

### Requirement: Services section

The system SHALL render a services section with a heading and six
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain the heading "What We Do"
- **AND** six cards SHALL show "Creative Stairs", "Kitchen Design",
  "Lamp Decoration", "Interior Blueprint", "Dinning Table" and "Modern
  Design" with the byte-identical blurb, the Layers / ChefHat / Lamp /
  PencilRuler / UtensilsCrossed / Palette glyphs and an h3 title link
  targeting `#services`

### Requirement: Projects section

The system SHALL render a projects section with a heading and a project
gallery.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section (`#projects`) is displayed
- **THEN** it SHALL contain the heading "Our Projects" and the "View
  All Projects" link with the ArrowRight glyph targeting `#projects`
- **AND** four cards SHALL show the seeded
  `lintel-proj-1…4/640/480` photos (alt "Downside Up House project
  photo"), the h3 "Downside Up House" and the "Melbourne, Australia"
  location; cards 1 and 4 use `aspect-[4/5]`, cards 2 and 3
  `aspect-[4/3]`

### Requirement: Testimonials section

The system SHALL render a testimonials section with a quote carousel.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section (`#testimonials`) is displayed
- **THEN** the Quote glyph circle SHALL sit above a carousel of three
  blockquotes, each with an attribution ("Mike Dorney" / "James Smith"
  / "Mike Dorney", all "CEO and Co-Founder")
- **AND** prev/next controls and three dots SHALL move between quotes,
  wrapping both directions

### Requirement: Blog section

The system SHALL render a blog section with a heading and post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section (`#blog`) is displayed
- **THEN** it SHALL contain the heading "Blog and Updates" and the
  "Iusto quos veniam magni totam, architecto earum dolor id
  obcaecati!" subtext
- **AND** four cards SHALL show the date "September 30, 2019", the
  title "Iusto quos veniam magni totam" and a "Read More" link with
  the ArrowRight glyph targeting `#blog`

### Requirement: Footer and newsletter form

The system SHALL render a light footer with four columns, a newsletter
form with client-side behaviour, social links and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer (`#contact`) is displayed
- **THEN** it SHALL show the headings "About Us", "Features",
  "Subscribe to Newsletter" and "Follow Us" with their copy
- **AND** four social anchors SHALL carry `aria-label` Facebook, X,
  Instagram and LinkedIn with the `BrandIcon.astro` marks
- **AND** the copyright line SHALL read "© 2026 Lintel. All rights
  reserved."

#### Scenario: Newsletter form renders

- **GIVEN** the page is rendered
- **WHEN** the newsletter column is displayed
- **THEN** it SHALL show a labelled email input (label "Email
  address", placeholder "Enter Email", `required`) and a "Subscribe"
  submit button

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
  About → Services → Projects → Testimonials → Blog → Footer
- **AND** the document title SHALL be "Lintel — Architecture Template"
  and exactly one `h1`, four `h2` and eighteen `h3` elements SHALL
  ship across six `section` elements
- **AND** the page description SHALL be the reference's architecture
  description with this stack named

### Requirement: Island budget

Interactive behaviour SHALL live in exactly five React islands —
`Navbar` (dark-mode flip + mobile menu), `Hero` (3-slide carousel),
`AboutGallery` (3-photo carousel), `Testimonials` (3-quote carousel)
and `SubscribeForm` (controlled input, submit prevented + cleared) —
all with `client:load`. Every other band SHALL be static `.astro`
markup with zero client JS.

#### Scenario: Five islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** exactly five ship, each with `client="load"`
- **AND** the static bands (about text card, services, projects, blog,
  footer columns) contain no island wrappers

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), name every icon-only control with `aria-label`,
mark decorative glyphs `aria-hidden`, and carry descriptive alternative
text on content images (hero slide headlines, the three about photos,
the four project covers).

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is rendered
- **WHEN** a screen reader walks the landmarks
- **THEN** one `header`, one `main`, one `footer` and the named
  sections are announced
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
under `apps/lintel/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name used as an identifier — code,
comments, CSS, markup, metadata and filenames included. Provenance
lives only in this spec, `TEMPLATES.md` and the PR text; where the
source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead. The words
"Lintel", "Architecture" and "Downside Up House"-style design copy
occur in the design's own copy (document title, wordmark, card titles)
as ordinary content — never as provenance and never as the source name
(the app is Lintel).

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/lintel/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Deliberate deviations from the reference

- **Placeholder imagery.** Every photograph is a deterministic
  `picsum.photos` seed (`lintel-hero-1…3`, `lintel-about-1…3`,
  `lintel-proj-1…4`); no asset is downloaded.
- **Icons.** lucide geometries (Menu / X / ChevronLeft / ChevronRight /
  Quote / ArrowRight / Layers / ChefHat / Lamp / PencilRuler /
  UtensilsCrossed / Palette) replace the reference's icon subset —
  inline SVG in the React islands, `Icon.astro` in static bands,
  `BrandIcon.astro` for the four social marks.
- **Islands where behaviour lives.** The hero, about and testimonial
  carousels and the navbar's dark flip/mobile menu cannot exist as
  static markup, so those five components ship as `client:load`
  islands; the about text card and every other band stay static.
- **Document title.** The React port sets `document.title` in a
  `useEffect`; the static page sets the same string in `<head>` — no JS
  needed.
- **Copy.** The React port's copy is ported 1:1 — the design's own
  wording (including the lorem blurbs and "Dinning Table") kept as
  content.
- **Naming and provenance.** The source template's name is never used
  as an identifier in `apps/lintel` — no title, wordmark, heading,
  comment, filename or component name carries it (the app is Lintel).
  The ColorLib provenance lives only here, in `TEMPLATES.md` and in the
  PR text.

## Verification checklist

- [x] Navbar — split left/right links around the "Lintel." wordmark, dark-mode toggle, hamburger mobile menu with six links (React island)
- [x] Hero — 3-slide carousel on `#home` with seeded `lintel-hero-1…3` photos, active h1 headline, "Contact Us" ButtonLink → `#contact`, prev/next + dots (React island)
- [x] About — "Welcome To Our Company" text card with Bruce Smith signature on `#about`, plus the 3-photo `lintel-about-1…3` carousel with prev/next + dots (React island)
- [x] Services — "What We Do" on `#services`, six cards (Creative Stairs / Kitchen Design / Lamp Decoration / Interior Blueprint / Dinning Table / Modern Design) with glyphs and `#services` title links
- [x] Projects — "Our Projects" + "View All Projects" ArrowRight on `#projects`, four seeded `lintel-proj-1…4` cards with title/location and 4:5 / 4:3 aspects
- [x] Testimonials — Quote circle + three-quote carousel on `#testimonials` with attributions and prev/next + dots (React island)
- [x] Blog — "Blog and Updates" on `#blog`, four date/title cards with "Read More" ArrowRight → `#blog`
- [x] Footer — About Us / Features / Subscribe to Newsletter / Follow Us columns on `#contact`, four labelled social circles, newsletter form island, copyright + Component Dock credit
- [x] Page composition — header/main/footer landmarks, title "Lintel — Architecture Template", DM Sans via Google Fonts, 1 h1 / 4 h2 / 18 h3 / 6 sections
- [x] Island budget — exactly five `astro-island` elements (`client="load"`): Navbar, Hero, AboutGallery, Testimonials, SubscribeForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
