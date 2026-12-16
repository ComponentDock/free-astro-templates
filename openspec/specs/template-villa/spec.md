# Template: Villa (Interior Design Template)

## Purpose

Villa is a single-page interior design landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Layal" website template design (see TEMPLATES.md), built under the name
**Villa** — reused 1:1 from the React pipeline — with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript, with React islands
only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Layal" — free interior design website template
  (source: https://colorlib.com/wp/template/layal/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/villa` (sections ported copy-for-copy —
  Navbar / Hero / Features / Services / Projects / Newsletter /
  Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/layal/ and the TEMPLATES.md
  screenshot (`layal-free-interior-design-wwebsite-template.jpg`) —
  white sticky header with a sky-blue-accented wordmark, a two-column
  photo hero, a black numbered-steps band with a gradient lightbulb
  panel, a two-card services grid on a light band, a photo-backed
  dark projects gallery, a centred newsletter form, and a light
  four-column footer with four social marks.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky, `bg-white/95 backdrop-blur`): the uppercase
     "Villa." wordmark linking to `#home`; the primary nav Home /
     About / Services / Projects / Contact (hidden below `lg`); the
     bordered `brand-dark` "Dark mode" ↔ "Light mode" toggle; a
     hamburger that opens a full-screen mobile menu (closes on link
     click) — React island.
  2. Hero (`#home`, `bg-white`): a 9:8 rounded seeded photo
     (`villa-1/720/640`, alt "Villa featured design", eager) in the
     left grid column, and the right column with the "Villa Interior
     Studio" eyebrow, the level-1 heading "Design with **love**"
     (love in `text-brand`), the "Inappropriate behavior is often
     laughed off…" paragraph and a static "Get Started" button with
     the ArrowRight glyph (no handler in the reference).
  3. Features (`#about`, `bg-coal` / `dark:bg-black`): three numbered
     articles — 01 / 02 / 03, each "Becoming A Dvd Repair Expert
     Online" (number in `text-brand`) with the shared lorem paragraph,
     and the right column's `from-brand/40 to-pink-500/40` rounded
     panel holding a 112px Lightbulb glyph.
  4. Services (`#services`, `bg-paper`): the centred heading "Our
     **Offred** Services" and two rounded white cards, each with the
     h3 "Reasons To **Choose Notebook**", the card body (the first
     ends "…ut labore et dolore magna aliqua.", the second
     "…Dolor sit amet, consectetur.") and a "Learn More" link
     targeting `#contact`.
  5. Projects (`#projects`, `bg-coal`): a `villa-bg/1600/900` CSS
     background at `opacity-40` under `bg-black/80`, the heading "Our
     latest **Projects**" and three `bg-black/40 backdrop-blur` cards
     — each a seeded photo (`villa-2…4/480/320`, alt
     "<title> preview") over the title "Download Free Song For Ipod"
     and the "LCD screens are uniquely modern…" blurb.
  6. Newsletter (`#contact`, `bg-white`): the heading "Subscribe
     **Us**", the "We won't send any kind of spam" line, a labelled
     email field (`sr-only` label "Email address", placeholder "Email
     address") and a "Get Started" submit button with ArrowRight —
     invalid input shows `role="alert"` "Please enter a valid email
     address.", a valid submit replaces the form with
     `role="status"` "Thanks for subscribing — see you in your
     inbox!" — React island.
  7. Footer (`bg-paper`): three link columns — Top Products (Managed
     Website / Manage Reputation / Power Tools / Marketing Service),
     Company (Home / Main Feature / Offered Services / Latest
     Portfolio), Support (Works & Builders / Works & Wordpress /
     Works & Templates) — all → `#home`, then the Quick Contact
     column (blurb, "+00 012 6325 98 6542", `hello@componentdock.com`
     in `text-brand-dark`) with four social circles (Facebook / X /
     LinkedIn / Instagram) via `BrandIcon.astro`, then
     `© 2026 Villa. All rights reserved.` and the Component Dock
     credit.
- **Tokens (measured from the React port's `src/index.css`):** brand
  sky blue `#77d5f7` + `brand-dark #3c50ca` + sky-blue
  `--color-primary-50…900` ramp (`#f0faff`→`#1a5776`) redeclared
  after the shared `tokens.css` (indigo `#4f46e5`/`#6366f1`/`#4338ca`/
  `#eef2ff` asserted absent), ink `#222222`, mist `#777777`,
  paper `#f9f9ff`, coal `#000000`, `@theme static` +
  `@custom-variant dark`, Poppins (300–700) via one Google Fonts
  link — `--font-sans` and `--font-display` both `'Poppins'` (this
  design's own typeface replaces the shared Inter stack).
- **Interactivity:** exactly two React islands — `Navbar`
  (dark-mode flip + mobile menu) and `Newsletter` (email validation +
  success state) — both `client:load`. Every other band is static
  `.astro` markup with zero client JS; the hero "Get Started" control
  is a static `<button>` because the reference gives it no handler.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Villa",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Villa page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Villa" and links to
  Home, About, Services, Projects and Contact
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
static call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero (`#home`) is displayed
- **THEN** it SHALL show the seeded photo `villa-1/720/640` with the
  alternative text "Villa featured design"
- **AND** it SHALL contain the only level-1 heading on the page
  "Design with love" (love brand-coloured), the "Villa Interior
  Studio" eyebrow and the "Inappropriate behavior is often laughed
  off…" paragraph
- **AND** the "Get Started" button SHALL carry the ArrowRight glyph
  and no navigation target, as in the reference

### Requirement: Features section

The system SHALL render a dark numbered-steps band with a gradient
lightbulb panel.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features band (`#about`) is displayed
- **THEN** three articles SHALL show the numbers 01, 02 and 03 beside
  the heading "Becoming A Dvd Repair Expert Online"
- **AND** each article SHALL carry the shared lorem paragraph
- **AND** the right panel SHALL hold the Lightbulb glyph on the
  `from-brand/40 to-pink-500/40` gradient

### Requirement: Services section

The system SHALL render a services section with two cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain the heading "Our Offred Services"
- **AND** two cards SHALL show the heading "Reasons To Choose
  Notebook", their own body copy and a "Learn More" link targeting
  `#contact`

### Requirement: Projects section

The system SHALL render a projects section over a photo backdrop with
three cards.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section (`#projects`) is displayed
- **THEN** it SHALL contain the heading "Our latest Projects"
- **AND** three cards SHALL show the title "Download Free Song For
  Ipod" over the "LCD screens are uniquely modern…" blurb, each with a
  seeded photo `villa-2…4/480/320` whose alternative text is
  "<title> preview"
- **AND** the band SHALL layer the `villa-bg/1600/900` CSS background
  at `opacity-40` beneath `bg-black/80`

### Requirement: Newsletter subscription

The system SHALL render a newsletter form (`#contact`) with client-side
email validation and a success state.

#### Scenario: Newsletter form renders

- **GIVEN** the page is rendered
- **WHEN** the newsletter band is displayed
- **THEN** it SHALL show the heading "Subscribe Us", the line "We
  won't send any kind of spam", a labelled email input (label "Email
  address") and a "Get Started" submit button with the ArrowRight
  glyph
- **AND** neither the alert nor the status message SHALL be present
  while the form is idle

#### Scenario: Visitor submits an invalid address

- **GIVEN** the newsletter form is idle
- **WHEN** the visitor submits "not-an-email" or an empty address
- **THEN** a `role="alert"` message SHALL state "Please enter a valid
  email address."
- **AND** no success message SHALL appear

#### Scenario: Visitor subscribes with a valid address

- **GIVEN** the newsletter form is idle
- **WHEN** the visitor submits "ada@example.com"
- **THEN** a `role="status"` message SHALL thank the visitor for
  subscribing
- **AND** the form (including the input) SHALL be replaced by the
  success message

### Requirement: Footer

The system SHALL render a footer with link columns, social links and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the headings "Top Products", "Company",
  "Support" and "Quick Contact" with their copy
- **AND** four social links (Facebook, X, LinkedIn, Instagram) SHALL be
  present
- **AND** the Quick Contact column SHALL show "+00 012 6325 98 6542"
  and `hello@componentdock.com`
- **AND** the copyright line SHALL read "© 2026 Villa. All rights
  reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the build has completed
- **WHEN** `dist/index.html` is inspected
- **THEN** the landmarks `header`, `main` and `footer` SHALL each
  appear once and the bands SHALL sit in the reference order Hero →
  Features → Services → Projects → Newsletter → Footer
- **AND** the document title SHALL be "Villa — Interior Design
  Template" and exactly one `h1`, six `h2` and nine `h3` elements SHALL
  ship across five `section` elements
- **AND** the page description SHALL be the reference's
  interior-design description with this stack named

### Requirement: Island budget

Interactive behaviour SHALL live in exactly two React islands —
`Navbar` (dark-mode flip + mobile menu) and `Newsletter` (email
validation + success state) — both with `client:load`. Every other band
SHALL be static `.astro` markup with zero client JS.

#### Scenario: Two islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** exactly two ship, each with `client="load"`
- **AND** the static bands (hero, features, services, projects, footer
  columns) contain no island wrappers

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), name every icon-only control with `aria-label`,
and mark decorative imagery `aria-hidden` with descriptive alternative
text on content images (the hero photo and the three project covers
carry descriptive alts as in the React port).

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
under `apps/villa/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name used as an identifier — code,
comments, CSS, markup, metadata and filenames included. Provenance
lives only in this spec, `TEMPLATES.md` and the PR text; where the
source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead. The words
"Interior Design" and "Villa" occur in the design's own copy (document
title, eyebrow, wordmark, alt text) as ordinary content — never as
provenance and never as the source name (the app is Villa).

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/villa/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Deliberate deviations from the reference

- **Placeholder imagery.** Every photograph is a deterministic
  `picsum.photos` seed (`villa-1…4` + the `villa-bg` backdrop); no
  asset is downloaded.
- **Icons.** lucide geometries (Menu / X / ArrowRight / Lightbulb)
  replace the reference's icon subset — inline SVG in the Navbar
  island, `Icon.astro` in static bands, `BrandIcon.astro` for the
  four social marks.
- **Hero CTA.** The reference's `Button` has no click handler, so the
  static page ships a plain `<button>` with the class set resolved by
  the real `tailwind-merge` (exactly what React's `cn()` renders) —
  no island for a dead button.
- **Newsletter island.** The reference's validation + success state is
  behaviour static markup cannot provide, so the band pays for exactly
  one `client:load` island; everything else on the page is static.
- **Document title.** The React port sets `document.title` in a
  `useEffect`; the static page sets the same string in `<head>` — no
  JS needed.
- **Copy.** The React port's copy is ported 1:1 — lorem ipsum and the
  design's own wording (including "Offred" and "Becoming A Dvd Repair
  Expert Online") kept as content.
- **Naming and provenance.** The source template's name is never used
  as an identifier in `apps/villa` — no title, wordmark, heading,
  comment, filename or component name carries it (the app is Villa).
  The ColorLib provenance lives only here, in `TEMPLATES.md` and in
  the PR text.

## Verification checklist

- [x] Navbar — "Villa." wordmark, Home/About/Services/Projects/Contact links, dark-mode toggle, hamburger mobile menu (React island)
- [x] Hero — seeded `villa-1` photo with descriptive alt, level-1 "Design with love", eyebrow + paragraph, static "Get Started" button with ArrowRight
- [x] Features — `#about` black band, 01/02/03 numbered articles with the shared lorem, gradient panel with the Lightbulb glyph
- [x] Services — "Our Offred Services" on `#services`, two cards "Reasons To Choose Notebook" with body copy and "Learn More" → `#contact`
- [x] Projects — "Our latest Projects" on `#projects`, `villa-bg` backdrop + `bg-black/80` overlay, three seeded cards with "<title> preview" alts
- [x] Newsletter — "Subscribe Us" form island: labelled input, invalid → `role="alert"`, valid → `role="status"` replacing the form (React island)
- [x] Footer — Top Products / Company / Support / Quick Contact columns, four social circles, phone + email, copyright + Component Dock credit
- [x] Page composition — header/main/footer landmarks, title "Villa — Interior Design Template", Poppins via Google Fonts, 1 h1 / 6 h2 / 9 h3 / 5 sections
- [x] Island budget — exactly two `astro-island` elements (`client="load"`): Navbar and Newsletter
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
