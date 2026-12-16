# Template: Foyer (Interior Design Template)

## Purpose

Foyer is a single-page interior design landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Interior" website template design (see TEMPLATES.md), built under the
name **Foyer** — reused 1:1 from the React pipeline — with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with React
islands only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Interior" — interior design website template
  (source: https://colorlib.com/wp/template/interior/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/foyer` (sections ported copy-for-copy —
  Navbar / Hero / Services / Gallery / Features / Testimonials / Cta /
  Blog / Footer / SubscribeForm / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/interior/ and the TEMPLATES.md
  screenshot (`interior-free-template-1.jpg`) — white sticky header with
  a contact top strip, dark photo hero, light paper service/gallery/
  feature bands, dark call-to-action band and dark footer with a
  newsletter form.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky, `bg-white/95 backdrop-blur`): the contact top strip
     (Phone `+953 012 3654 896` / Mail `hello@componentdock.com`, hidden
     below `sm`); the "Foyer." wordmark linking to `#home`; the primary
     nav Home / About / Services / Projects / Blog / Contact (hidden
     below `lg`); the bordered gold "Dark mode" ↔ "Light mode" toggle; a
     hamburger that opens a full-screen mobile menu (closes on link
     click) — React island.
  2. Hero (`#home`, `bg-coal`): a seeded interior photograph at
     `opacity-60` under a `bg-black/60` overlay, the "Foyer / Interior
     Design" eyebrow, the single level-1 heading "Precise concept design
     for stylish living", one supporting sentence and the "Get Started"
     link targeting `#services`.
  3. Services (`#services`, `bg-paper`): the "Our services" eyebrow, the
     "What we offer to our clients" heading and three cards — Interior
     Design / Architecture Design / Concept Design — each with a
     brand-gold lucide glyph (House / Compass / PenTool) rendered by
     `Icon.astro`.
  4. Gallery (`#projects`, white): the "Our works" eyebrow, the "Our
     Recent Works may impress you" heading and three figures — Lavendar
     ambient interior / Ambient interior / Modern living room — each a
     seeded photo whose alt text matches the caption, plus a "More
     Details" link with the ArrowRight glyph.
  5. Features (`#about`, `bg-paper`): the "Why choose us" eyebrow, the
     "Some Features that Made us Unique" heading and six cards — Expert
     Technicians / Professional Service / Great Support / Technical
     Skills / Highly Recomended / Positive Reviews — each with a
     brand-gold lucide glyph (Users / Wrench / Headset / Star /
     ThumbsUp / Award).
  6. Testimonials (white): the "Reviews" eyebrow, the "Testimonial from
     our Clients" heading and two figures — Quote glyph, quote text,
     seeded avatar, "Mark Alviro Wiens" / "CEO, Interior Co." and "Lina
     Harrington" / "Client, Dream Home".
  7. Call to action (`bg-coal`): the "Looking for a quality and
     affordable interior design?" heading, one supporting sentence and
     the "Request quote now" link targeting `#contact`.
  8. Blog (`#blog`, `bg-paper`): the "Our blog" eyebrow, the "Ongoing
     Exhibitions from the scratch" heading and two posts — Low Cost
     Advertising (Travel / Life Style) and Creative Outdoor Ads
     (Interior) — each a seeded cover with alt text, category, blurb and
     a Calendar-glyph date line.
  9. Footer (`#contact`, `bg-coal`): the About Us column, the Newsletter
     column with the controlled subscribe form (React island), the
     Follow Us column with four social circles via `BrandIcon.astro` and
     the quick-link list, then `Copyright © 2026 Foyer. All rights
reserved.` and the Component Dock credit.
- **Tokens (measured from the React port's `src/index.css`):** brand
  gold `#c6b069` + `brand-dark #a8914f` + gold `--color-primary-50…900`
  ramp redeclared after the shared `tokens.css` (indigo `#4f46e5`/
  `#6366f1`/`#4338ca`/`#eef2ff` asserted absent), ink `#222222`, mist
  `#6c757d`, paper `#f9f9ff`, coal `#04091e`, `@theme static` +
  `@custom-variant dark`, Poppins (300–700) via one Google Fonts link
  (shared Inter pruned).
- **Interactivity:** exactly two React islands — `Navbar` (contact
  strip + dark-mode flip + mobile menu) and `SubscribeForm` (the
  footer's controlled newsletter input) — both `client:load`. Every
  other band is static `.astro` markup with zero client JS.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with a contact strip, the
site name "Foyer", anchor links to the page's sections, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Foyer page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the phone link `+953 012 3654 896` and
  the mail link `hello@componentdock.com` in the contact strip
- **AND** it SHALL show the site name "Foyer" and links to Home, About,
  Services, Projects, Blog and Contact
- **AND** it SHALL show a dark-mode toggle button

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
  "Precise concept design for stylish living" under the "Foyer /
  Interior Design" eyebrow
- **AND** it SHALL show a "Get Started" link targeting `#services`
- **AND** the backdrop photo SHALL carry descriptive alternative text
  while the dark overlay is decorative

### Requirement: Services section

The system SHALL render a services section with a heading and three
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain the eyebrow "Our services" and the heading
  "What we offer to our clients"
- **AND** it SHALL show three cards titled Interior Design,
  Architecture Design and Concept Design, each with a one-sentence
  blurb and a brand-gold lucide glyph

### Requirement: Gallery section

The system SHALL render a gallery section with a heading and three
project figures.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section (`#projects`) is displayed
- **THEN** it SHALL contain the eyebrow "Our works" and the heading
  "Our Recent Works may impress you"
- **AND** it SHALL show three figures whose caption text matches the
  seeded image's alternative text, each with a "More Details" link
  carrying the ArrowRight glyph

### Requirement: Features section

The system SHALL render a features section with a heading and six
feature cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section (`#about`) is displayed
- **THEN** it SHALL contain the eyebrow "Why choose us" and the heading
  "Some Features that Made us Unique"
- **AND** it SHALL show six cards — Expert Technicians, Professional
  Service, Great Support, Technical Skills, Highly Recomended and
  Positive Reviews — each with a title, blurb and brand-gold glyph

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and two
testimonial figures.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the eyebrow "Reviews" and the heading
  "Testimonial from our Clients"
- **AND** each figure SHALL show the Quote glyph, the quote text, a
  seeded avatar with alt text, a name and a role

### Requirement: Call to action

The system SHALL render a dark call-to-action band with a "Request
quote now" button link.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the call-to-action band is displayed
- **THEN** it SHALL show the heading "Looking for a quality and
  affordable interior design?" and a "Request quote now" link targeting
  `#contact`

### Requirement: Blog section

The system SHALL render a blog section with a heading and two post
cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section (`#blog`) is displayed
- **THEN** it SHALL contain the eyebrow "Our blog" and the heading
  "Ongoing Exhibitions from the scratch"
- **AND** it SHALL show the posts "Low Cost Advertising" (Travel / Life
  Style) and "Creative Outdoor Ads" (Interior), each with a seeded
  cover, blurb and a Calendar-glyph date line

### Requirement: Footer

The system SHALL render a footer (`#contact`) with link columns, a
newsletter form, social links and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the columns About Us, Newsletter and Follow Us
  with their copy
- **AND** the newsletter form SHALL expose a labelled e-mail input and a
  Submit control
- **AND** four social links (Facebook, X, LinkedIn, Instagram) SHALL be
  present alongside the quick-link list
- **AND** the copyright line SHALL read "Copyright © 2026 Foyer. All
  rights reserved."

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
  Services → Gallery → Features → Testimonials → Call to action → Blog
- **AND** the document title SHALL be "Foyer — Interior Design
  Template" and exactly one `h1`, six `h2` and fourteen `h3` elements
  SHALL ship across seven `section` elements

### Requirement: Island budget

Interactive behaviour SHALL live in exactly two React islands —
`Navbar` (contact strip + dark-mode flip + mobile menu) and
`SubscribeForm` (controlled newsletter input) — both with
`client:load`. Every other band SHALL be static `.astro` markup with
zero client JS.

#### Scenario: Two islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** exactly two ship, each with `client="load"`
- **AND** the static bands (hero, services, gallery, features,
  testimonials, call to action, blog, footer columns) contain no island
  wrappers beyond the subscribe form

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
under `apps/foyer/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name used as an identifier — code,
comments, CSS, markup, metadata and filenames included. Provenance
lives only in this spec, `TEMPLATES.md` and the PR text; where the
source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead. The word
"Interior" occurs in the design's own copy (service titles, a blog
category, a testimonial role) as ordinary content — never as
provenance or as the app's name.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/foyer/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Deliberate deviations from the reference

- **Placeholder imagery.** Every photograph is a deterministic
  `picsum.photos` seed (`foyer-hero`, `foyer-g1…g3`, `foyer-b1`,
  `foyer-b2`, `foyer-mark-alviro-wiens`, `foyer-lina-harrington`); no
  asset is downloaded.
- **Icons.** lucide geometries (Mail / Phone / Menu / X / House /
  Compass / PenTool / Users / Wrench / Headset / Star / ThumbsUp /
  Award / Quote / Calendar / ArrowRight) replace the reference's icon
  subset — inline SVG in the Navbar island, `Icon.astro` in static
  bands, `BrandIcon.astro` for the four social marks.
- **Newsletter form.** The React port's controlled input becomes the
  `SubscribeForm` island: clearing the field on submit is behaviour
  static markup cannot provide, so the footer pays for exactly one more
  `client:load` island; everything else in the footer is static.
- **Document title.** The React port sets `document.title` in a
  `useEffect`; the static page sets the same string in `<head>` — no JS
  needed.
- **Copy.** The React port's copy is ported 1:1 — lorem ipsum kept as
  content-type filler, the recreation's own contact details.
- **Naming and provenance.** "Interior" is never used as an identifier
  in `apps/foyer` — no title, wordmark, heading, comment, filename or
  component name carries it (the app is Foyer). The ColorLib
  provenance lives only here, in `TEMPLATES.md` and in the PR text.

## Verification checklist

- [x] Navbar — contact strip (Phone / Mail), "Foyer." wordmark, Home/About/Services/Projects/Blog/Contact links, dark-mode toggle, hamburger mobile menu (React island)
- [x] Hero — seeded photo under the black overlay, "Foyer / Interior Design" eyebrow, level-1 "Precise concept design for stylish living", blurb, "Get Started" → `#services`
- [x] Services — "Our services" / "What we offer to our clients" on `#services`, three cards with House/Compass/PenTool glyphs
- [x] Gallery — "Our works" / "Our Recent Works may impress you" on `#projects`, three figures with matching alt/caption text and "More Details" → `#projects`
- [x] Features — "Why choose us" / "Some Features that Made us Unique" on `#about`, six cards with brand-gold glyphs
- [x] Testimonials — "Reviews" / "Testimonial from our Clients", two figures with Quote glyph, seeded avatars and name/role
- [x] Call to action — "Looking for a quality and affordable interior design?" + "Request quote now" → `#contact`
- [x] Blog — "Our blog" / "Ongoing Exhibitions from the scratch" on `#blog`, two posts with seeded covers and Calendar date lines
- [x] Footer — `id="contact"`, About Us / Newsletter / Follow Us columns, subscribe form island, four social circles, quick links, copyright + Component Dock credit
- [x] Page composition — header/main/footer landmarks, title "Foyer — Interior Design Template", Poppins via Google Fonts, 1 h1 / 6 h2 / 14 h3 / 7 sections
- [x] Island budget — exactly two `astro-island` elements (`client="load"`): Navbar and SubscribeForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
