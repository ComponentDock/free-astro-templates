# Template: Facade (Architecture Template)

## Purpose

Facade is a single-page architecture landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Arclabs" website template design (see TEMPLATES.md), built under the
name **Facade** — reused 1:1 from the React pipeline — with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript,
with React islands only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Arclabs" — architecture template
  (source: https://colorlib.com/wp/template/arclabs/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/facade` (sections ported copy-for-copy —
  Navbar / Hero / Features / About / Projects / CallToAction /
  Testimonials / Brands / Footer).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/arclabs/ and the TEMPLATES.md
  screenshot (`arclabs-free-template.jpg`).
- **Section order (1:1, from the React port):**
  1. Navbar (sticky, `bg-white/95`): site name "Facade." (the dot in
     the brand tan) linking to `#home`; six section links Home / About /
     Services / Projects / Blog / Contact (hidden below `lg`); the
     "Dark mode" ↔ "Light mode" toggle; and a hamburger that opens a
     full-screen mobile menu (same links, closes on link click).
  2. Hero (`#home`): full-width seeded photo (`opacity-70`) under the
     `#050a34` navy overlay — kicker "Building for Society", level-1
     heading "Future Architechure" (the reference's spelling), a white
     ghost "View project" button → `#projects`, and Facebook / X /
     Instagram circles.
  3. Features (`#services`, white): four bordered paper tiles —
     Creative Design / Experienced Style / Product Research /
     Affordable Price — each with a lucide glyph (PenTool, Award,
     Search, BadgeDollarSign) in a brand-tinted circle.
  4. About (`#about`, `bg-paper`): seeded photo with the offset brand
     square, "About Us" kicker + rule, heading "We are world number
     one Company", blurb, outlined "Read More" button → `#projects`.
  5. Projects (`#projects`, white): "Recent Work" kicker → "View Our
     Project" heading, five filter buttons (All / Popular / Latest /
     Following / Upcoming) and four project cards (Dell Villa New York
     ×2, Eedn Park Singapore, Sky Build Paris) each with a seeded
     photo and the "Architecture, Modern Design" badge — filtering is
     client-side (React island).
  6. Call-to-action (no id, coal): seeded photo at `opacity-30` under
     the navy overlay — an outlined circular Play button, the heading
     "View Our Project", and the duration "05:35".
  7. Testimonials (`#testimonial`, `bg-paper`): "Testimonials" kicker
     → "Happy Clients", three bordered cards (Danyel Yarde, Manel
     djuice, Mark Alviro Wiens) with the lucide Quote glyph and the
     "CEO & Founder" role line.
  8. Brands (bordered strip): five seeded grayscale logo placeholders
     (Vertex Build, Structura, Apex Design, BluePlan, Nexus Arch).
  9. Footer (`#contact`, `bg-coal`): "Facade." wordmark + blurb, four
     link columns (Top Products / Quick Links / Features / Resources),
     the newsletter form (React island: controlled input, submit clears
     it), Facebook / X / LinkedIn circles, `© 2026 Facade. All rights
reserved.` and the Component Dock credit.
- **Design tokens (carried over from the React port's `index.css`):**
  primary **tan `#cea06c`** (hover `#b98a55`), navy **ink `#263a4e`**,
  **mist `#87898f`** body text, **paper `#f9f9ff`** section background,
  **coal `#0e1424`** footer/hero base, hero overlay `rgba(5,10,52,.6)`,
  full tan primary ramp `#faf3ea` → `#46311f`, fonts **Roboto**
  (body) + **Roboto Condensed** (headings) via Google Fonts, and
  class-based dark mode (`@custom-variant dark`, `.dark` on `<html>`,
  flipped by the Navbar island).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/facade-<section>/<w>/<h>`); icons → lucide
  geometries inlined as SVG (`Icon.astro` for static bands, inline
  `<svg>` in islands) + inline SVG brand icons (`BrandIcon.astro`);
  no assets copied.

Facade lives in `apps/facade` and uses shared components from
`packages/ui` — the islands use `Button`, `Badge`, `Card`, `cn`;
static `.astro` bands inline the equivalent markup.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Facade", anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Facade page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Facade" and links to
  Home, About, Services, Projects, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the hamburger button
- **THEN** a full-screen mobile menu SHALL open with the same six
  section links
- **AND** pressing a link or the close button SHALL close it

### Requirement: Hero section

The system SHALL render a full-width hero with a tagline, a headline,
a "View project" button, and social links.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the tagline "Building for Society"
- **AND** it SHALL contain a level-1 heading "Future Architechure"
- **AND** it SHALL show a "View project" button
- **AND** it SHALL show social links (Facebook, X, Instagram)

### Requirement: Feature tiles

The system SHALL render four feature tiles: "Creative Design",
"Experienced Style", "Product Research", and "Affordable Price".

#### Scenario: Feature tiles content

- **GIVEN** the page is rendered
- **WHEN** the feature tiles are displayed
- **THEN** it SHALL show tiles titled "Creative Design", "Experienced
  Style", "Product Research", and "Affordable Price"
- **AND** each tile SHALL show a lucide glyph in a brand-tinted circle

### Requirement: About section

The system SHALL render an about section with a heading "We are world
number one Company" and a "Read More" link.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain the heading "We are world number one
  Company"
- **AND** it SHALL show a blurb and a "Read More" link

### Requirement: Recent work section

The system SHALL render a recent work section with a heading, a filter
bar, and at least two project cards.

#### Scenario: Recent work content

- **GIVEN** the page is rendered
- **WHEN** the recent work section is displayed
- **THEN** it SHALL contain a heading "Recent Work" and a subheading
  "View Our Project"
- **AND** it SHALL show filter buttons "All", "Popular", "Latest",
  "Following", and "Upcoming"
- **AND** it SHALL show at least two project cards (e.g. "Dell Villa,
  New York" and "Eedn Park, Singapore")

#### Scenario: Project filtering

- **GIVEN** the recent work section is displayed
- **WHEN** the user presses a filter button (e.g. "Popular")
- **THEN** only the projects tagged with that filter SHALL remain
  visible

### Requirement: Call-to-action section

The system SHALL render a call-to-action section with a heading, a
video play button, and a duration label.

#### Scenario: Call-to-action content

- **GIVEN** the page is rendered
- **WHEN** the call-to-action section is displayed
- **THEN** it SHALL contain the heading "View Our Project"
- **AND** it SHALL show a play button and a duration label "05:35"

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and at
least three client quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the heading "Happy Clients"
- **AND** it SHALL show quotes from "Danyel Yarde", "Manel djuice",
  and "Mark Alviro Wiens"

### Requirement: Brand logos section

The system SHALL render a brand logos strip.

#### Scenario: Brand logos content

- **GIVEN** the page is rendered
- **WHEN** the brand logos section is displayed
- **THEN** it SHALL show at least three brand logo placeholders

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter
signup, a social links row, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns ("Top Products", "Quick Links",
  "Features", "Resources")
- **AND** it SHALL show a newsletter email input with a "Subscribe"
  button
- **AND** it SHALL show social links (Facebook, X, LinkedIn)
- **AND** it SHALL show the copyright line "© 2026 Facade. All rights
  reserved."

#### Scenario: Newsletter submit clears the input

- **GIVEN** the newsletter form is filled in
- **WHEN** the user presses "Subscribe"
- **THEN** the form SHALL NOT navigate (the submit is prevented)
- **AND** the email input SHALL be cleared

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
banner, main and contentinfo landmark and the document title
"Facade — Architecture Template".

#### Scenario: Full page render

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL sit in the banner landmark, all sections
  in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Facade — Architecture
  Template"
- **AND** the page SHALL load Roboto and Roboto Condensed from Google
  Fonts (the reference's typefaces)

### Requirement: Island budget

The page SHALL ship exactly three React islands — `Navbar` (dark flip

- mobile menu), `Projects` (filter bar) and `SubscribeForm`
  (controlled newsletter input). Every other band (hero, features,
  about, call-to-action, testimonials, brands, footer columns) SHALL be
  static `.astro` markup rendered with zero client JavaScript.

#### Scenario: Three islands

- **GIVEN** the built page is inspected
- **WHEN** the exported HTML is counted
- **THEN** it SHALL contain exactly three `astro-island` elements,
  all with `client="load"`
- **AND** they SHALL be the Navbar, Projects and SubscribeForm

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer (AGENTS.md rule
5). The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/facade/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the PR; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/facade/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Facade." + Home/About/Services/Projects/Blog/Contact links + dark toggle + mobile menu (React island)
- [x] Hero section — "Building for Society" kicker, level-1 "Future Architechure", "View project" ghost button, Facebook/X/Instagram circles
- [x] Feature tiles — Creative Design / Experienced Style / Product Research / Affordable Price with lucide glyphs
- [x] About section — "We are world number one Company" heading, blurb, "Read More" button, offset brand square on the photo
- [x] Recent work section — "Recent Work" / "View Our Project", five filter buttons, four project cards with photos and badge (React island)
- [x] Call-to-action section — circular Play button, "View Our Project" heading, "05:35" duration
- [x] Testimonials section — "Happy Clients" + Danyel Yarde / Manel djuice / Mark Alviro Wiens with Quote glyphs
- [x] Brand logos section — five seeded grayscale logo placeholders
- [x] Footer — Top Products / Quick Links / Features / Resources columns, newsletter form (island), Facebook/X/LinkedIn circles, `© 2026 Facade. All rights reserved.`
- [x] Newsletter submit clears the input without navigating
- [x] Page composition — banner/main/contentinfo landmarks, title "Facade — Architecture Template", Roboto + Roboto Condensed via Google Fonts
- [x] Island budget — exactly three `astro-island` (`client="load"`): Navbar, Projects, SubscribeForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
