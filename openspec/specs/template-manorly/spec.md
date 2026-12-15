# Template: Manorly (City Real Estate)

## Purpose

Manorly is a single-page city real-estate agency landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Dreamrs" website template design (see TEMPLATES.md), built under the
name **Manorly** — reused 1:1 from the React pipeline — with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with React
islands only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Dreamrs" — real-estate agency website template
  (source: https://colorlib.com/wp/template/dreamrs/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/manorly` (sections ported copy-for-copy —
  Header / Hero / About / Projects / Services / ServicesBanner / Gallery /
  Blog / Footer).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/dreamrs/ and the TEMPLATES.md
  screenshot (`dreamrs-free-template.jpg`) — translucent white header over
  a red-to-indigo washed aerial hero, white/light sections, near-black
  footer.
- **Section order (1:1, from the React port):**
  1. Header (absolute over the hero, `bg-white/90 backdrop-blur`): the
     hexagon-and-house mark + "Manorly" wordmark linking to `#home`; the
     primary nav Home / About / Services (hidden below `lg`); the `Blog`
     disclosure (Blog, Single Blog) and `Pages` disclosure (Project,
     Apartment, Elements); the "Contact Us" link; a hamburger that opens
     a mobile nav named "Mobile" with nine links (closes on link click)
     — React island.
  2. Hero (`#home`): a full-bleed seeded aerial photograph under the
     reference's `5deg #f73347 → rgba(18,1,248,.2)` gradient wash, the
     "Dream" eyebrow, the single level-1 heading "Properties Now In City"
     and one supporting sentence (no call to action).
  3. About (`#about`, white): photograph with the offset brand-red frame
     left; right — the "about us" label, heading "Hello City We are
     leader in properties." (the emphasised word in brand red), blurb,
     the "Learn More" call to action and the three counters 100 project /
     300 clients / 150 member.
  4. Projects (`#projects`, `bg-mist`): the "our project" label, heading
     "Hello City We are leader in Projects.", the four category filters
     Architecture / Interior / Exterior / Drafting Landing (active in
     brand red), the live "n projects in <category>" count and the ten
     project cards (4 in the default Architecture view) with
     `Exclusive Project` / `New Project` badges and the caption "Etiam
     tortor aliquet habitant" — React island.
  5. Services (`#services`, white): the "our services" label and four
     `#f4f4f4` cards — House Planning / House Build / Design & Build /
     Design & Build (the reference repeats the third card, kept for
     fidelity) — each with a brand-red lucide glyph (House / Hammer /
     PencilRuler / Building2) rendered by `Icon.astro`.
  6. Services call-out (no id — the reference section has none,
     `bg-brand`): heading "Hello City We are leader in Services.", blurb
     and the "Learn more" link back to `#services`.
  7. Gallery (`#gallery`, white): the "Luxuries Apartment" label and
     four apartment cards — Riverside Duplex / Old Town Loft / Garden
     Terrace Flat / Skyline Penthouse — each with a seeded photo, a
     heart control toggling Like/Liked, `Home Apartment · Detached House
For Sale`, and the stats 04 beds / 03 baths / 2400 sqft — React
     island.
  8. Blog (`#blog`, white): the "our blog" label and three teaser cards
     with the `Apartment` category, dates (March 20, 2019 / Mar 12),
     titles and the lucide MessageCircle / ThumbsUp count rows.
  9. Footer (`#contact`, `bg-ink` #030305): About Us / Contact Info /
     Important Link columns, the Newsletter column with the validated
     newsletter form (React island), the Manorly mark in the copyright
     bar, `Copyright © All rights reserved.` and the Component Dock
     credit.

## Requirements

### Requirement: Header

The application SHALL render an absolute header over the hero with the
Manorly mark and wordmark, the primary links Home / About / Services,
the `Blog` and `Pages` disclosures, the "Contact Us" link and a
hamburger that opens a mobile navigation landmark named "Mobile" listing
nine links.

#### Scenario: Visitor opens and closes a navigation disclosure

- **GIVEN** the header is rendered
- **WHEN** the visitor activates the `Pages` control
- **THEN** the control reports `aria-expanded="true"` and the three page
  links appear
- **AND** activating it a second time reports `aria-expanded="false"`
  and removes them

#### Scenario: Visitor follows a disclosure item

- **GIVEN** the `Blog` disclosure is open
- **WHEN** the visitor activates "Single Blog"
- **THEN** the disclosure closes and the item link is gone

#### Scenario: Visitor opens the mobile navigation

- **GIVEN** the header is rendered at any viewport
- **WHEN** the visitor activates the menu control
- **THEN** the control reports `aria-expanded="true"` and a navigation
  landmark named "Mobile" lists the same links
- **AND** following a link inside it closes the panel again

### Requirement: Hero

The application SHALL render a full-bleed hero at least 700px tall whose
aerial photograph sits under the reference's `5deg #f73347 →
rgba(18,1,248,.2)` gradient, with the eyebrow "Dream", a level-1
headline "Properties Now In City" and one supporting sentence.

#### Scenario: Visitor lands on the page

- **GIVEN** the page has loaded
- **WHEN** the hero is in view
- **THEN** the headline is the only `h1` on the page
- **AND** the backdrop image carries descriptive alternative text and the
  wash is decorative (`aria-hidden`)

### Requirement: About with counters

The application SHALL render a two-column about band — photograph with a
brand-red frame on the left; on the right the label "about us", the
heading "Hello City We are leader in properties.", a paragraph, a
"Learn More" call to action and three counters: 100 project, 300
clients, 150 member.

#### Scenario: Visitor reads the agency credentials

- **GIVEN** the about band is rendered
- **WHEN** the visitor scans it
- **THEN** a level-2 heading contains the word "leader" and the word
  "properties" is emphasised in the brand red
- **AND** exactly three counter values and their labels are present

#### Scenario: Visitor follows the call to action

- **GIVEN** the about band is rendered
- **WHEN** the visitor activates "Learn More"
- **THEN** the link targets the portfolio anchor `#projects`

### Requirement: Filterable project portfolio

The application SHALL render a portfolio band with four category
controls (`Architecture`, `Interior`, `Exterior`, `Drafting Landing`) and
ten project cards, each carrying an `Exclusive Project` or `New Project`
badge and the caption "Etiam tortor aliquet habitant".

#### Scenario: Visitor filters the portfolio

- **GIVEN** the portfolio shows the default Architecture projects
- **WHEN** the visitor activates the `Interior` filter
- **THEN** only the projects classified Interior remain visible, the
  control reports `aria-pressed="true"` and the visible count is
  announced

#### Scenario: Visitor returns to another category

- **GIVEN** the portfolio shows only the Interior projects
- **WHEN** the visitor activates the `Architecture` filter
- **THEN** the Interior projects are replaced by the Architecture ones
  and the previous control reports `aria-pressed="false"`

### Requirement: Services grid

The application SHALL render a services band with the label "our
services" and four cards on `#f4f4f4` — `House Planning`, `House
Build`, `Design & Build`, `Design & Build` (the reference repeats the
third card) — each with a brand-red lucide icon and a one-sentence
blurb.

#### Scenario: Visitor compares the four services

- **GIVEN** the services band is rendered
- **WHEN** the visitor counts the cards
- **THEN** four cards appear, two of them titled "Design & Build"

### Requirement: Services call-out

The application SHALL render a brand-red band with the heading "Hello
City We are leader in Services.", a supporting paragraph and a "Learn
more" call to action pointing at the services grid.

#### Scenario: Visitor follows the call-out

- **GIVEN** the call-out is rendered
- **WHEN** the visitor activates "Learn more"
- **THEN** the link targets the services band anchor `#services`

### Requirement: Property gallery

The application SHALL render a gallery titled "Luxuries Apartment"
holding four property cards, each with a placeholder photograph, "Home
Apartment" over "Detached House For Sale", the stats 04 beds, 03 baths,
2400 sqft, and a heart control that toggles between "Like" and "Liked".

#### Scenario: Visitor likes a property

- **GIVEN** a gallery card renders its heart in the resting state
- **WHEN** the visitor activates it
- **THEN** the control reports `aria-pressed="true"` and reads "Liked"
- **AND** activating it again returns it to "Like"

### Requirement: Blog teasers

The application SHALL render three blog teasers, each with the category
`Apartment`, a publication date, a level-3 title and its comment/like
counts, headed by the label "our blog".

#### Scenario: Visitor scans the news

- **GIVEN** the blog band is rendered
- **WHEN** the visitor reads it
- **THEN** exactly three level-3 titles are present and each teaser
  names the Apartment category

### Requirement: Footer and Component Dock credit

The application SHALL render a near-black (`#030305`) four-column
footer — About Us, Contact Info, Important Link, Newsletter — whose
newsletter field validates that an address was given before confirming
(an empty submit shows an `alert`, a filled submit shows a `status`
naming the address), and a copyright bar that links **Component Dock**
at `https://www.componentdock.com/`.

#### Scenario: Visitor subscribes with and without an address

- **GIVEN** the footer is rendered
- **WHEN** the visitor submits the newsletter form empty
- **THEN** an alert asks for an email address and no confirmation
  appears
- **AND** submitting a filled field replaces the alert with a
  confirmation naming that address

#### Scenario: Visitor follows the marketplace credit

- **GIVEN** the copyright bar is rendered
- **WHEN** the visitor reads it
- **THEN** a link labelled "Component Dock" points at
  `https://www.componentdock.com/`
- **AND** no attribution link to another site is present

### Requirement: Page composition

The application SHALL ship as one static page: landmarks `header`,
`main`, `footer`, the document title "Manorly — City Real Estate", a
meta description, the Poppins typeface via one Google Fonts link, and
sections in the reference order Hero → About → Projects → Services →
Services call-out → Gallery → Blog.

#### Scenario: Full page render

- **GIVEN** the build has completed
- **WHEN** `dist/index.html` is inspected
- **THEN** exactly one `h1`, three `h2` and nineteen `h3` elements ship
  (4 default project cards + 4 services + 4 apartments + 3 blog teasers
  - 4 footer columns)

### Requirement: Island budget

Interactive behaviour SHALL live in exactly four React islands —
`Header` (disclosures + mobile menu), `Projects` (category filter),
`Gallery` (per-card like toggle) and `NewsletterForm` (validated
newsletter input) — all `client:load`. Every other band SHALL be static
`.astro` markup with zero client JS.

#### Scenario: Four islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** exactly four ship, each with `client="load"`
- **AND** the static bands (hero, about, services, call-out, blog,
  footer columns) contain no island wrappers

### Requirement: Accessibility

The application SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), label every form control, expose toggle state with
`aria-expanded`/`aria-pressed`, name every icon-only control with
`aria-label`, and mark decorative imagery `aria-hidden` with an empty
`alt`.

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is rendered
- **WHEN** a screen reader walks the landmarks
- **THEN** one `header`, one `main`, one `footer` and the named sections
  are announced
- **AND** every icon-only control exposes an accessible name

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/manorly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/manorly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Deliberate deviations from the reference

- **Placeholder imagery.** Every photograph is a deterministic
  `picsum.photos` seed (`manorly-hero`, `manorly-about`,
  `manorly-project-1…10`, `manorly-gallery-1…4`, `manorly-blog-1…3`);
  no asset is downloaded.
- **Icons.** lucide geometries (Menu / X / ChevronDown / Heart / House /
  Hammer / PencilRuler / Building2 / BedDouble / Bath / Maximize /
  MessageCircle / ThumbsUp) replace the themify/flaticon/font-awesome
  subsets — inline SVG in islands, `Icon.astro` in static bands.
- **Logo.** The reference ships a raster logo; the recreation draws an
  inline hexagon-and-house SVG mark that inherits the brand colour.
- **Copy.** The reference's lorem ipsum is kept as content-type filler,
  and its typo "Proparties" is corrected to "Properties"; the section
  headings keep the reference's "Hello City We are leader in …" shape so
  the design reads the same.
- **Footer links.** The reference's shop widget list is replaced with
  the template's own site links; the contact details are the
  recreation's own.
- **Census.** The reference's four service cards repeat "Design &
  Build"; the recreation keeps the repeat deliberately (fidelity).
- **Naming and provenance.** "Dreamrs" never appears in `apps/manorly`
  — the app is Manorly, and the ColorLib provenance lives only here, in
  `TEMPLATES.md` and in the PR text.

## Verification checklist

- [x] Header — mark + "Manorly" wordmark, Home/About/Services links, Blog + Pages disclosures, Contact Us, hamburger mobile nav (React island)
- [x] Hero — seeded aerial photo under the 5deg red→indigo wash, "Dream" eyebrow, level-1 "Properties Now In City", blurb, no CTA
- [x] About — framed photo, "about us" label, heading with red "properties.", blurb, "Learn More" → `#projects`, counters 100 / 300 / 150
- [x] Projects — "our project" label, heading, four filters (Architecture pressed), "4 projects in Architecture" count, four default cards with badges + "Etiam tortor aliquet habitant" (React island)
- [x] Services — "our services" label, four `#f4f4f4` cards (Design & Build ×2) with lucide glyphs
- [x] Services call-out — red band, "Hello City We are leader in Services.", blurb, "Learn more" → `#services`
- [x] Gallery — "Luxuries Apartment" label, four cards with heart toggle, 04 beds / 03 baths / 2400 sqft (React island)
- [x] Blog — "our blog" label, three teasers with Apartment category, dates and MessageCircle/ThumbsUp counts
- [x] Footer — About Us / Contact Info / Important Link / Newsletter columns, island newsletter form, Manorly mark, Component Dock credit
- [x] Page composition — header/main/footer landmarks, title "Manorly — City Real Estate", Poppins via Google Fonts, 1 h1 / 3 h2 / 19 h3
- [x] Island budget — exactly four `astro-island` (`client="load"`): Header, Projects, Gallery, NewsletterForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
