# Template: Shanti (Yoga & Wellness)

## Purpose

Shanti is a single-page yoga & wellness template in the free-astro-templates
monorepo. It is the Astro recreation of the React `apps/shanti` port of the
free "Yogalax" design (see TEMPLATES.md — lines 238, 1819, 1974, Beauty /
Photography / Yoga sections; first unchecked item), built under the
monorepo stack: Astro (static output) + React islands + Tailwind CSS 4 +
TypeScript.

The original is a soft, airy wellness landing page: a transparent navbar over
a split hero (light mauve gradient left, photo right) with a rotating
typewriter headline and a pill CTA, an image-backed intro section with a
5-item benefit checklist, a light services row of four 100px circular mauve
icons, a 6-card program grid whose photos tint mauve and reveal white text on
hover, a 3-column membership pricing row, a testimonial carousel with circular
quote badges, a dark counter band with count-up statistics, a 3-post blog row
with overlapping white date cards, an Instagram-style gallery strip with hover
circles, and a **signature mauve footer** (the footer background is the brand
color). Shanti recreates that structure section-for-section with matching
layout, colors, typography, and content types (no source-site assets copied).

## Design reference (replication findings)

- **Primary reference:** the React repo's `free-react-templates/apps/shanti`
  — it already implemented this design faithfully (section order, copy,
  colors, fonts, responsive behaviour), ported here section-for-section into
  `.astro` bands + four React islands.
- **Original:** the free "Yogalax" Bootstrap 4 yoga / wellness template
  (source: https://colorlib.com/wp/template/yogalax/). New name:
  **shanti** (Sanskrit for "peace", a common yoga/wellness term; assigned
  name reused 1:1 from the React pipeline). The React repo's spec
  (`openspec/specs/template-shanti/spec.md`) records the original's analyzed
  DOM and stylesheet in detail; this spec inherits those findings.
- **Live preview / screenshot:** `https://preview.colorlib.com/theme/yogalax/`
  and the TEMPLATES.md screenshot (`yogalax-free-template.jpg`, 1200×946)
  confirm the visual design: soft mauve/dusty-rose palette, split hero with
  pale pink gradient fading to white on the left and a lotus-position photo
  on the right, huge thin (weight 200) dark headline with typewriter caret,
  pill CTA in deeper mauve, uppercase spaced nav links.
- **Section order (1:1):** navbar → hero → intro → services → programs →
  pricing → testimonials → counter → blog → gallery → footer.
- **Island split (this Astro port):** four `client:load` islands — Navbar
  (scroll-reactive header + mobile drawer), Typewriter (rotating headline),
  Carousel (active-slide state), CounterStats (viewport-triggered count-up).
  Everything else is static `.astro` (hover states are pure CSS; the
  reference wires no JS to those bands). The static export ships the
  reference's default state: transparent header with the drawer closed, the
  first phrase fully typed, testimonial slide one, final counter values.
- **Assets:** `picsum.photos/seed/shanti-N/w/h` placeholders, ONE Google
  Fonts link (Work Sans 200–600), icon geometry from lucide-react v1.48.0
  extracted into `glyphs.ts` (no icon package ships) plus the reference's
  inline Twitter/Facebook/Instagram brand marks.
- **CTA class merges:** the shared ButtonLink's `cn()` merge (hero "15 Day
  Free Trial", pricing "Get Started") was resolved with the real
  tailwind-merge and ships as plain markup in the static bands.

## Design tokens

| Token              | Value                             | Evidence in the reference                                                                                                                                                          |
| ------------------ | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand mauve        | `#d291bc`                         | links, buttons, active nav underline, service icon circles, checkmarks, blog day, price `$`, quote badge, carousel dot, gallery hover circle, gradient overlays, footer background |
| Light mauve circle | `#f7ebf3`                         | 100px service icon circle backgrounds                                                                                                                                              |
| Dark band          | `#090808`                         | counter band base                                                                                                                                                                  |
| Light section      | `#f8f9fa`                         | services / pricing / blog section alternation                                                                                                                                      |
| Body grey          | `#b3b3b3` / `#4d4d4d`             | body copy / pricing feature list                                                                                                                                                   |
| Headings           | `#000`                            | headings, weight 200/300 thin display                                                                                                                                              |
| Font               | `Work Sans` (200/300/400/500/600) | body + headings, Google Fonts `<link>`                                                                                                                                             |

## Requirements

### Requirement: Transparent navigation bar

The system SHALL render a transparent navbar over the hero with the site
brand, primary links, and a scroll state that turns it into a fixed white bar.

#### Scenario: Navbar content

- **GIVEN** the Shanti page is rendered
- **WHEN** the navbar is displayed at the top of the page
- **THEN** it SHALL be transparent over the hero
- **AND** it SHALL show the brand "Shanti" with a flower icon on the left
- **AND** it SHALL show the links Home (active), Classes, Schedule, About,
  Blog, and Contact
- **AND** the active link SHALL be in the brand mauve (#d291bc) color

#### Scenario: Scrolled navbar

- **GIVEN** the navbar is displayed
- **WHEN** the user scrolls down the page
- **THEN** the navbar SHALL become a fixed bar with a white background and a
  soft shadow
- **AND** its links SHALL remain readable with the active link in mauve

#### Scenario: Mobile navigation

- **GIVEN** the navbar is displayed on a narrow viewport
- **WHEN** the user activates the toggler
- **THEN** the navigation links SHALL be revealed/collapsed with the
  appropriate aria-expanded state
- **AND** the collapsed bar SHALL use a dark background with white links
- **AND** pressing Escape SHALL close the drawer

#### Scenario: Closed in the static export

- **GIVEN** the built `dist/index.html` is inspected
- **WHEN** the navbar island's server-rendered markup is read
- **THEN** the header SHALL ship transparent with `aria-expanded="false"`
- **AND** no mobile drawer SHALL exist in the export

### Requirement: Full-viewport typewriter hero

The system SHALL render a full-height hero with a photographic background,
mauve gradient overlay, rotating typewriter headline, subheading, and a pill
CTA button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL be full-viewport height with a cover background image and
  a 45-degree mauve (#d291bc) gradient overlay on the left 68%
- **AND** it SHALL show a large thin headline (weight 200) that types out and
  rotates between the phrases "Inspiration For Joyful Living.", "Effective
  Therapy Against Stress.", and "Flexibility is A Second Power."
- **AND** it SHALL show the subheading "Do Yoga today for a better tomorrow"
- **AND** it SHALL show a pill-shaped "15 Day Free Trial" button in the brand
  mauve color
- **AND** the static export SHALL ship the first phrase fully typed with an
  aria-hidden caret

### Requirement: Intro section with checklist

The system SHALL render an image-backed intro section with a right-aligned
heading, paragraph, and a five-item benefit checklist.

#### Scenario: Intro content

- **GIVEN** the intro section is displayed
- **WHEN** the section renders
- **THEN** it SHALL use a full-width cover background image
- **AND** it SHALL show the heading "Why You Should Go To Yoga"
- **AND** it SHALL show five checklist items with mauve check icons: "Yoga
  boosts brain power", "Yoga helps you to breathe better", "Yoga improves
  your strength", "Yoga helps you to focus", and "Yoga helps give meaning to
  your day"

### Requirement: Services row

The system SHALL render a light-background services row of four cards with
circular mauve icons.

#### Scenario: Service cards

- **GIVEN** the services section is displayed
- **WHEN** the four cards render
- **THEN** each card SHALL show a 100px circular icon background (#f7ebf3)
  with a mauve (#d291bc) icon, a heading, and a short description
- **AND** the headings SHALL be Healthy Lifestyle, Body & Mind Balance,
  Meditation Practice, and Edeology

### Requirement: Program grid with hover reveal

The system SHALL render a "Choose Your Level & Focus" grid of six photo cards
that reveal a mauve tint and white text on hover.

#### Scenario: Section header

- **GIVEN** the programs section is displayed
- **WHEN** its heading area renders
- **THEN** it SHALL show the small uppercase subheading "Yoga Classes" and the
  heading "Choose Your Level & Focus"

#### Scenario: Program cards

- **GIVEN** the programs grid is displayed
- **WHEN** the six cards render
- **THEN** each card SHALL be a tall photo (400px) with a title: Group
  Lessons, Yoga For Beginners, Yoga For Pregnant, Yoga For Couples, Bikram
  Yoga, and Yoga Barre

#### Scenario: Hover reveal

- **GIVEN** a program card is displayed
- **WHEN** the user hovers or focuses it
- **THEN** a semi-transparent mauve overlay SHALL cover the photo
- **AND** the white centered title and description SHALL fade in

### Requirement: Membership pricing cards

The system SHALL render a "Membership Cards" section with three white pricing
cards.

#### Scenario: Pricing cards content

- **GIVEN** the pricing section is displayed
- **WHEN** the three cards render
- **THEN** each card SHALL show an uppercase title (Year Card / Monthly Card /
  Weekly Card), a price with a mauve dollar sign (449 / 200 / 85), a "For 1
  Year" / "For 1 Month" / "For 1 Week" excerpt, the label "Enjoy All The
  Features", a four-item feature list, and a full-width pill "Get Started"
  button

#### Scenario: Feature lists

- **GIVEN** a pricing card is displayed
- **WHEN** its feature list renders
- **THEN** the Year Card SHALL list Onetime Access To All Club, Group
  Trainer, Book A Group Class, and Fitness Orientation
- **AND** the Monthly and Weekly cards SHALL list Group Classes, Discuss
  Fitness Goals, Group Trainer, and Fitness Orientation

### Requirement: Testimonial carousel

The system SHALL render a "Successful Stories" carousel of testimonial cards
with circular quote badges and avatars.

#### Scenario: Testimonial content

- **GIVEN** the testimonial section is displayed
- **WHEN** the carousel renders
- **THEN** it SHALL show the small uppercase subheading "Testimony" and the
  heading "Successful Stories"
- **AND** each slide SHALL show a quote with a 40px mauve circular quote
  badge, a circular avatar photo, a name, and a "Customer" label
- **AND** the carousel SHALL advance between slides with accessible
  navigation (dots and arrows with aria-labels)

#### Scenario: Static in this design

- **GIVEN** the built `dist/index.html` is inspected
- **WHEN** the testimonial island's server-rendered markup is read
- **THEN** it SHALL ship slide one (Sarah Mitchell) with the dots present
- **AND** no auto-advance timer SHALL run without user interaction

### Requirement: Dark counter band

The system SHALL render a dark counter band with four animated statistics.

#### Scenario: Counter content

- **GIVEN** the counter section is displayed
- **WHEN** the band renders
- **THEN** it SHALL have a near-black (#090808) background with a cover photo
  and a mauve gradient overlay
- **AND** it SHALL show four stats: 5000 Happy Customers, 4560 Yoga
  Workshops, 570 Years of Experience, and 900 Lesson Conducted
- **AND** the numbers SHALL count up when they enter the viewport
- **AND** the static export SHALL ship the final values

### Requirement: Blog posts row

The system SHALL render a "Recent Posts" row of three blog cards with an
overlapping date card.

#### Scenario: Blog card content

- **GIVEN** the blog section is displayed
- **WHEN** the three cards render
- **THEN** each card SHALL show a 270px cover photo with a white text card
  overlapping it
- **AND** the date SHALL show a large mauve day number (58px), the year, and
  the month
- **AND** each card SHALL show the title "Young Women Doing Yoga" and a short
  description

### Requirement: Photo gallery strip

The system SHALL render a "See the latest photos" gallery of four photo tiles
with hover-revealed Instagram icons.

#### Scenario: Gallery tiles

- **GIVEN** the gallery section is displayed
- **WHEN** the four tiles render
- **THEN** each tile SHALL be a cover photo (270px tall)
- **AND** hovering or focusing a tile SHALL reveal a 60px mauve circle with a
  white Instagram icon

### Requirement: Mauve footer

The system SHALL render the signature mauve footer with logo, address, social
links, and the bottom credit bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL have the brand mauve (#d291bc) background with white text
- **AND** it SHALL show the brand name "Shanti" (30px, weight 300)
- **AND** it SHALL show the address line "203 Fake St. Mountain View, San
  Francisco, California, USA"
- **AND** it SHALL show three circular social icon links (Twitter, Facebook,
  Instagram)
- **AND** the bottom bar SHALL carry the repo-standard footer credit

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Shanti app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose navbar, hero, intro, services, programs,
  pricing, testimonial, counter, blog, gallery, and footer in the original's
  order
- **AND** the document title SHALL be "Shanti — Yoga & Wellness"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (binding rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/shanti/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/shanti/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec.
- [x] `npx astro check` reports 0 errors / 0 warnings / 0 hints for
      `apps/shanti`.
- [x] `npx eslint .` exits 0 with no diagnostics.
- [x] 100% Vitest coverage on `apps/shanti` island/unit code
      (lines/functions/branches/statements); `.astro` files excluded by the
      coverage tool and verified by `astro check` + the build-output test.
- [x] `npm run build` succeeds and `dist/index.html` carries the required
      sections, copy and footer credit (build-output test).
- [x] App renders all sections 1:1 in the order above (navbar → hero →
      intro → services → programs → pricing → testimonials → counter →
      blog → gallery → footer).
- [x] Design tokens match the reference: mauve `#d291bc` brand, circle
      `#f7ebf3`, dark `#090808`, light `#f8f9fa`, Work Sans 200–600.
- [x] Exactly four `client:load` islands (Navbar, Typewriter, Carousel,
      CounterStats); everything else static.
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
- [x] Commit text records: source template (Yogalax), preview URL, design
      tokens used, what differs (renames, placeholder images, island split).
