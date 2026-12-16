# Template: Mint (Architecture & Interior Design Template)

## Purpose

Mint is a single-page interior design landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Interior Design" website template design (see TEMPLATES.md), built under
the name **Mint** — reused 1:1 from the React pipeline — with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with React
islands only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Interior Design" — free interior decorating
  website template for architects and interior designers
  (source: https://colorlib.com/wp/template/interior-design/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/mint` (sections ported copy-for-copy —
  Navbar / Hero / Services / WhyUs / Testimonials / Works / Blog /
  Footer / SubscribeForm / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/interiordesign/ and the TEMPLATES.md
  screenshot (`interiordesign-free-template.jpg`) — white sticky header
  with a teal-accented nav, full-bleed photo hero under a teal wash,
  light service / FAQ / works bands, white testimonial / blog bands and
  a dark footer with a newsletter form.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky, `bg-white/95 backdrop-blur`): the "Mint." wordmark
     linking to `#home`; the primary nav Home / About / Services /
     Projects / Blog / Contact (hidden below `lg`); the bordered teal
     "Dark mode" ↔ "Light mode" toggle; a hamburger that opens a
     full-screen mobile menu (closes on link click) — React island.
  2. Hero (`#home`, `bg-coal`): a seeded interior photograph at
     `opacity-80` under a `bg-brand/30 mix-blend-multiply` teal wash,
     the "Interior Design Studio" eyebrow, the single level-1 heading
     "Experience Interior Design", one supporting sentence and the
     "Get Started" link targeting `#service`.
  3. Services (`#service`, white): the "Our services" eyebrow, the
     "What we offer" heading and three cards — Interior Architecture /
     Interior Design / Furniture — each with a brand-teal lucide glyph
     (Ruler / Sofa / Armchair) rendered by `Icon.astro`.
  4. Why Us (`#why-us`, `bg-paper`): the "Why choose us" eyebrow, the
     "Why Us" heading and four numbered FAQ cards (CheckCircle2 glyph)
     — "1. What Should I Do If My Interior Broken?", "2. What Is Your
     Location?", "3. Robus Building", "4. What Is Your Main Services?".
  5. Testimonials (`#testimonials`, white): the "Happy clients"
     eyebrow, the "Testimonials" heading and four figure cards — quote
     text, a brand-teal initial avatar, and a name / role pair (Cloe
     Marena · Homeowner, Nathalie Channie · Interior Architect, Will
     Turner · Property Developer, Nicolas Stainer · Design Consultant).
  6. Works (`#works`, `bg-paper`): the "Portfolio" eyebrow, the "Our
     Works" heading and four article cards — Pool Decor / Seat Decor /
     Intuitive Idea / Decorations — each a seeded photo with a gradient
     caption overlay.
  7. Blog (`#blog`, white): the "Latest news" eyebrow, the "Our Blog
     Posts" heading and three cards, each a seeded cover, the "May 02
     2019" date line and the title "Architecture is ready to take the
     world to the next level".
  8. Footer (`#contact`, `bg-coal`): the About column with blurb and
     four social circles via `BrandIcon.astro`, the Navigation column
     (six section links), the Recent News column (three headlines), the
     Newsletter column with the controlled subscribe form (React
     island), then `© 2026 Mint. All rights reserved.` and the
     Component Dock credit.
- **Tokens (measured from the React port's `src/index.css`):** brand
  teal `#98ccd3` + `brand-dark #7dbfc8` + teal `--color-primary-50…900`
  ramp redeclared after the shared `tokens.css` (indigo `#4f46e5`/
  `#6366f1`/`#4338ca`/`#eef2ff` asserted absent), ink `#212529`, mist
  `#6c757d`, paper `#edf0f5`, coal `#212529`, `@theme static` +
  `@custom-variant dark`, Nunito Sans (300–900) via one Google Fonts
  link (shared Inter pruned).
- **Interactivity:** exactly two React islands — `Navbar` (dark-mode
  flip + mobile menu) and `SubscribeForm` (the footer's controlled
  newsletter input) — both `client:load`. Every other band is static
  `.astro` markup with zero client JS.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Mint",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Mint page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Mint" and links to Home,
  About, Services, Projects, Blog and Contact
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

The system SHALL render a full-width hero with a headline and a "Get
Started" call to action.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero (`#home`) is displayed
- **THEN** it SHALL contain the only level-1 heading on the page
  "Experience Interior Design" under the "Interior Design Studio"
  eyebrow
- **AND** it SHALL show a "Get Started" link targeting `#service`
- **AND** the backdrop photo SHALL carry descriptive alternative text
  while the teal wash is decorative

### Requirement: Services section

The system SHALL render a services section with a heading and three
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#service`) is displayed
- **THEN** it SHALL contain the eyebrow "Our services" and the heading
  "What we offer"
- **AND** it SHALL show three cards titled Interior Architecture,
  Interior Design and Furniture, each with a one-sentence blurb and a
  brand-teal lucide glyph

### Requirement: Why Us section

The system SHALL render a "Why Us" section with four numbered FAQ
items.

#### Scenario: Why Us content

- **GIVEN** the page is rendered
- **WHEN** the why-us section (`#why-us`) is displayed
- **THEN** it SHALL contain the eyebrow "Why choose us" and the
  heading "Why Us"
- **AND** it SHALL show four FAQ cards whose questions start "1." through
  "4.", each with a CheckCircle2 glyph, a heading and an answer

### Requirement: Testimonials section

The system SHALL render a testimonials section with four client quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section (`#testimonials`) is displayed
- **THEN** it SHALL contain the eyebrow "Happy clients" and the
  heading "Testimonials"
- **AND** each figure SHALL show the quoted text, a brand-teal initial
  avatar, a name and a role

### Requirement: Works section

The system SHALL render a works gallery with a heading and four project
cards.

#### Scenario: Works content

- **GIVEN** the page is rendered
- **WHEN** the works section (`#works`) is displayed
- **THEN** it SHALL contain the eyebrow "Portfolio" and the heading
  "Our Works"
- **AND** it SHALL show four cards titled Pool Decor, Seat Decor,
  Intuitive Idea and Decorations, each a seeded photo with a gradient
  caption overlay and descriptive alternative text

### Requirement: Blog section

The system SHALL render a blog section with a heading and three post
cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section (`#blog`) is displayed
- **THEN** it SHALL contain the eyebrow "Latest news" and the heading
  "Our Blog Posts"
- **AND** it SHALL show three post cards titled "Architecture is ready
  to take the world to the next level" with the date "May 02 2019",
  each with a seeded cover and alternative text

### Requirement: Footer

The system SHALL render a footer (`#contact`) with link columns, a
newsletter form, social links and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the columns About, Navigation, Recent News and
  Newsletter with their copy
- **AND** the newsletter form SHALL expose a labelled e-mail input and a
  Submit control
- **AND** four social links (Facebook, X, LinkedIn, Instagram) SHALL be
  present alongside the navigation list
- **AND** the copyright line SHALL read "© 2026 Mint. All rights
  reserved."

#### Scenario: Newsletter subscribe behaviour

- **GIVEN** the footer's subscribe form is rendered
- **WHEN** the visitor types an address and submits
- **THEN** the controlled input SHALL clear
- **AND** the page SHALL NOT navigate away

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the build has completed
- **WHEN** `dist/index.html` is inspected
- **THEN** the landmarks `header`, `main` and `footer` SHALL each appear
  once and the sections SHALL sit in the reference order Hero →
  Services → Why Us → Testimonials → Works → Blog
- **AND** the document title SHALL be "Mint — Architecture & Interior
  Design Template" and exactly one `h1`, five `h2` and twenty-two `h3`
  elements SHALL ship across six `section` elements

### Requirement: Island budget

Interactive behaviour SHALL live in exactly two React islands —
`Navbar` (dark-mode flip + mobile menu) and `SubscribeForm` (controlled
newsletter input) — both with `client:load`. Every other band SHALL be
static `.astro` markup with zero client JS.

#### Scenario: Two islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** exactly two ship, each with `client="load"`
- **AND** the static bands (hero, services, why us, testimonials,
  works, blog, footer columns) contain no island wrappers beyond the
  subscribe form

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), name every icon-only control with `aria-label`,
and mark decorative imagery `aria-hidden` with descriptive alternative
text on content images.

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is rendered
- **WHEN** a screen reader walks the landmarks
- **THEN** one `header`, one `main`, one `footer` and the named sections
  are announced
- **AND** every icon-only control exposes an accessible name and every
  photo ships alt text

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
under `apps/mint/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name used as an identifier — code,
comments, CSS, markup, metadata and filenames included. Provenance
lives only in this spec, `TEMPLATES.md` and the PR text; where the
source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead. The phrase
"Interior Design" occurs in the design's own copy (the hero headline,
service card titles) as ordinary content — never as provenance and
never as the app's name (the app is Mint).

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/mint/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Deliberate deviations from the reference

- **Placeholder imagery.** Every photograph is a deterministic
  `picsum.photos` seed (`mint-hero`, `mint-work-1…4`, `mint-blog-1…3`);
  no asset is downloaded.
- **Icons.** lucide geometries (Menu / X / Ruler / Sofa / Armchair /
  CheckCircle2) replace the reference's icon subset — inline SVG in the
  Navbar island, `Icon.astro` in static bands, `BrandIcon.astro` for
  the four social marks.
- **Newsletter form.** The React port's controlled input becomes the
  `SubscribeForm` island: clearing the field on submit is behaviour
  static markup cannot provide, so the footer pays for exactly one more
  `client:load` island; everything else in the footer is static.
- **Document title.** The React port sets `document.title` in a
  `useEffect`; the static page sets the same string in `<head>` — no JS
  needed.
- **Copy.** The React port's copy is ported 1:1 — lorem ipsum kept as
  content-type filler.
- **Naming and provenance.** "Interior Design" is never used as an
  identifier in `apps/mint` — no title, wordmark, heading, comment,
  filename or component name carries it (the app is Mint). The ColorLib
  provenance lives only here, in `TEMPLATES.md` and in the PR text.

## Verification checklist

- [x] Navbar — "Mint." wordmark, Home/About/Services/Projects/Blog/Contact links, dark-mode toggle, hamburger mobile menu (React island)
- [x] Hero — seeded photo under the teal wash, "Interior Design Studio" eyebrow, level-1 "Experience Interior Design", blurb, "Get Started" → `#service`
- [x] Services — "Our services" / "What we offer" on `#service`, three cards with Ruler/Sofa/Armchair glyphs
- [x] Why Us — "Why choose us" / "Why Us" on `#why-us`, four numbered FAQ cards with CheckCircle2 glyphs
- [x] Testimonials — "Happy clients" / "Testimonials" on `#testimonials`, four figures with initial avatars and name/role
- [x] Works — "Portfolio" / "Our Works" on `#works`, four seeded cards with gradient captions and alt text
- [x] Blog — "Latest news" / "Our Blog Posts" on `#blog`, three seeded covers with "May 02 2019" date lines
- [x] Footer — `id="contact"`, About / Navigation / Recent News / Newsletter columns, subscribe form island, four social circles, copyright + Component Dock credit
- [x] Page composition — header/main/footer landmarks, title "Mint — Architecture & Interior Design Template", Nunito Sans via Google Fonts, 1 h1 / 5 h2 / 22 h3 / 6 sections
- [x] Island budget — exactly two `astro-island` elements (`client="load"`): Navbar and SubscribeForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
