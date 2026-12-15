# Template: Terracotta (Architecture & Design Template)

## Purpose

Terracotta is a single-page architecture & design landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Heaven" website template design (see TEMPLATES.md), built under the
name **Terracotta** — reused 1:1 from the React pipeline — with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript,
with React islands only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Heaven" — architecture + interior design
  website template (source: https://colorlib.com/wp/template/heaven/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/terracotta` (sections ported copy-for-copy —
  Navbar / Hero / Innovative / About / Services / Projects / Blog /
  Contact / Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/heaven/ and the TEMPLATES.md
  screenshot (`heaven-free-template.jpg`) — white sticky header, dark
  photo hero, white/light sections, orange contact band, dark charcoal
  footer.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky, `bg-white/95 backdrop-blur`): the "Terracotta."
     wordmark linking to `#home`; the primary nav Home / About / Service /
     Project / Blog / Contact (hidden below `lg`); the bordered orange
     "Dark mode" ↔ "Light mode" toggle; a hamburger that opens a
     full-screen mobile menu (closes on link click) — React island.
  2. Hero (`#home`, `bg-coal`): a seeded building photograph at
     `opacity-70` under the left-to-right black gradient, the
     "Architecture + Design" eyebrow, the single level-1 heading
     "Terracotta Latest Project", one supporting sentence and the
     "Learn More" call to action → `#project`.
  3. Innovative strip (no id — the reference section has none): three
     feature cards — Innovative Design / Smart Planning / Creative
     Build — each a brand-orange lucide glyph (Lightbulb / PenTool /
     Layers) beside title and blurb.
  4. About (`#about`, `bg-paper`): the "About Us" heading, the
     reference's blurb and the "Learn More" call to action → `#project`.
  5. Services (`#service`, white): the giant faint "Our Service"
     watermark behind the centred heading, then six cards — Home Decor /
     Landscape Design / Interior Styling / Furniture Layout / Lighting
     Setup / Space Remodel — each with a brand-orange lucide glyph
     (Home / Ruler / Palette / Sofa / Lamp / Armchair) rendered by
     `Icon.astro`.
  6. Projects (`#project`, `bg-paper`): the centred "Our Project"
     heading, six project cards (seeded photo, "John Doe" author, title,
     a "Learn More" link with the ArrowRight glyph) and the "View All
     Projects" call to action → `#blog`.
  7. Blog (`#blog`, white): the centred "Blog Post" heading, six post
     cards (seeded photo, "John Deo" author, "May 02 2019" date,
     level-4 title, excerpt) and the "Next" call to action → `#blog`.
  8. Contact (`#contact`, `bg-brand`): the Melbourne block with email
     and phone, then Call Directly / Brand Office / Working Hours.
  9. Footer (`bg-coal`): the About Us blurb, the Projects link list
     (WHMCS-bridge / Search Domain / My Account / Shopping Cart / Our
     Shop), the Contact us details, the Newsletter column with the
     controlled newsletter form (React island), four social circles
     (BrandIcon), `© 2026 Terracotta. All rights reserved.` and the
     Component Dock credit.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Terracotta", anchor links to the page's sections, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Terracotta page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Terracotta" and links to
  Home, About, Service, Project, Blog and Contact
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

### Requirement: Hero section

The system SHALL render a full-width hero with a headline and a "learn
more" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the only level-1 heading on the page
- **AND** it SHALL show a "Learn More" link targeting `#project`
- **AND** the backdrop photo SHALL carry descriptive alternative text
  while the gradient overlay is decorative (`aria-hidden`)

### Requirement: Innovative strip

The system SHALL render three feature cards below the hero.

#### Scenario: Innovative cards

- **GIVEN** the page is rendered
- **WHEN** the innovative strip is displayed
- **THEN** it SHALL show three cards titled "Innovative Design", "Smart
  Planning" and "Creative Build", each with the same blurb
- **AND** each card SHALL carry one brand-orange lucide glyph

### Requirement: About section

The system SHALL render an about section with a heading and a blurb.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "About Us"
- **AND** it SHALL show a blurb and a "Learn More" button targeting
  `#project`

### Requirement: Services section

The system SHALL render a services section with a heading, the faint
watermark and six service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Our Service" plus the decorative
  watermark reading the same words
- **AND** it SHALL show six cards titled Home Decor, Landscape Design,
  Interior Styling, Furniture Layout, Lighting Setup and Space Remodel,
  each with a one-sentence blurb and an icon

### Requirement: Projects section

The system SHALL render a projects section with a heading and project
cards.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL show six project cards with images, "John Doe"
  authors, titles and "Learn More" links
- **AND** the "View All Projects" button SHALL target `#blog`

### Requirement: Blog section

The system SHALL render a blog section with a heading and blog post
cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show six blog cards with images, the "John Deo"
  author, the "May 02 2019" date and a title
- **AND** the "Next" button SHALL be present

### Requirement: Contact section

The system SHALL render a contact section with contact details on the
brand-orange band.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show the heading "Melbourne", an email address and
  a phone number
- **AND** it SHALL show the "Call Directly", "Brand Office" and
  "Working Hours" blocks

### Requirement: Footer

The system SHALL render a footer with link columns, social links, a
newsletter form and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the columns About Us, Projects, Contact us and
  Newsletter with their link lists
- **AND** the newsletter field SHALL be controlled: submitting clears
  the input without navigating
- **AND** four social links (Facebook, X, LinkedIn, Instagram) SHALL be
  present

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the build has completed
- **WHEN** `dist/index.html` is inspected
- **THEN** the landmarks `header`, `main` and `footer` SHALL each appear
  once and the sections SHALL sit in the reference order Hero →
  Innovative → About → Services → Projects → Blog → Contact
- **AND** the document title SHALL be "Terracotta — Architecture &
  Design Template" and exactly one `h1`, five `h2`, twenty-eight `h3`
  and six `h4` elements SHALL ship

### Requirement: Island budget

Interactive behaviour SHALL live in exactly two React islands —
`Navbar` (dark-mode flip + mobile menu) and `NewsletterForm`
(controlled newsletter input) — both `client:load`. Every other band
SHALL be static `.astro` markup with zero client JS.

#### Scenario: Two islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** exactly two ship, each with `client="load"`
- **AND** the static bands (hero, innovative, about, services,
  projects, blog, contact, footer columns) contain no island wrappers

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), label every form control, name every icon-only
control with `aria-label`, and mark decorative imagery `aria-hidden`
with descriptive alternative text on content images.

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is rendered
- **WHEN** a screen reader walks the landmarks
- **THEN** one `header`, one `main`, one `footer` and the named sections
  are announced
- **AND** every icon-only control exposes an accessible name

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
under `apps/terracotta/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name used as an identifier —
code, comments, CSS, markup, metadata and filenames included. The
exception is content, not provenance: the footer blurb reuses the
reference's lorem filler sentence verbatim (a common English word inside
it is design copy, kept for fidelity — same call as the React port).
Provenance lives only in this spec, `TEMPLATES.md` and the PR; where the
source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/terracotta/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Deliberate deviations from the reference

- **Placeholder imagery.** Every photograph is a deterministic
  `picsum.photos` seed (`terracotta-hero`, `terracotta-project-1…6`,
  `terracotta-blog-1…6`); no asset is downloaded.
- **Icons.** lucide geometries (Menu / X / Lightbulb / PenTool / Layers /
  Home / Ruler / Palette / Sofa / Lamp / Armchair / ArrowRight / MapPin /
  Phone / Clock) replace the reference's icon subset — inline SVG in the
  Navbar island, `Icon.astro` in static bands, `BrandIcon.astro` for the
  four social marks.
- **Carousels.** The source design's hero/service/project carousels are
  static grids in the React port; the Astro port keeps that decision
  (no vendor slider, zero client JS beyond the two islands).
- **Copy.** The React port's copy is ported 1:1 — lorem ipsum kept as
  content-type filler (the footer blurb is the reference's filler
  sentence verbatim; the common English word inside it is content, not
  provenance), the recreation's own contact details
  (`info@terracotta.example`, Melbourne address).
- **Naming and provenance.** "Heaven" never appears in
  `apps/terracotta` as a name — no title, wordmark, heading, comment,
  filename or identifier uses it (the app is Terracotta); the only
  occurrences of the word are the footer lorem filler noted above. The
  ColorLib provenance lives only here, in `TEMPLATES.md` and in the PR
  text.

## Verification checklist

- [x] Navbar — "Terracotta." wordmark, Home/About/Service/Project/Blog/Contact links, dark-mode toggle, hamburger mobile menu (React island)
- [x] Hero — seeded photo under the black gradient, "Architecture + Design" eyebrow, level-1 "Terracotta Latest Project", blurb, "Learn More" → `#project`
- [x] Innovative strip — three cards (Innovative Design / Smart Planning / Creative Build) with lucide glyphs and the shared blurb
- [x] About — "About Us" heading, blurb, "Learn More" → `#project`
- [x] Services — "Our Service" heading + watermark, six cards with lucide glyphs
- [x] Projects — "Our Project" heading, six cards with images/authors/"Learn More", "View All Projects" → `#blog`
- [x] Blog — "Blog Post" heading, six cards with author/date/title/excerpt, "Next" → `#blog`
- [x] Contact — orange band with Melbourne, email/phone, Call Directly, Brand Office, Working Hours
- [x] Footer — About Us / Projects / Contact us / Newsletter columns, island newsletter form (clears on submit), four social circles, copyright + Component Dock credit
- [x] Page composition — header/main/footer landmarks, title "Terracotta — Architecture & Design Template", Poppins via Google Fonts, 1 h1 / 5 h2 / 28 h3 / 6 h4
- [x] Island budget — exactly two `astro-island` (`client="load"`): Navbar, NewsletterForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
