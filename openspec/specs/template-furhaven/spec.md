# Template: Furhaven (Pet Adoption Landing)

## Purpose

Furhaven is a single-page pet-adoption landing template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Animal Shelter" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with a React island only for the dark-mode toggle.

The original is a warm, adoption-focused landing page: a full-screen banner
("Adopt Us. We need your help.") with a gold CTA, an overlapping pet-photo
strip, an adoption-process explainer (4 steps), testimonials from
"guardians", a volunteer call-to-action, and a dark footer. Furhaven
recreates that structure section-for-section with matching layout, colors,
typography, and content types (no source assets copied).

## Design reference (replication findings)

- **Original:** "Animal Shelter" — pet adoption website template (source
  link recorded in TEMPLATES.md).
- **Demo DOM analyzed:** the preview portal's rendered page (HTTP 200) +
  its main stylesheet; the TEMPLATES.md screenshot
  (`animalshelter-free-template-1.jpg`) is the visual reference; the design
  below is reconstructed from the DOM structure and CSS tokens.
- **Section order (1:1):**
  1. Header: site name + nav (About, Contact anchors) + dark-mode toggle.
  2. Banner (image bg + `rgba(0,0,0,0.4)` overlay): h1 "Adopt Us. We need
     your help." (white, uppercase), sub-head paragraph, button "Find a pet
     to adopt" (gold).
  3. Pet image strip overlapping the banner (`-mt-24`): 4 pet photos on
     white.
  4. Select-pet band (bg **#f9f9ff**): h2 "Please select your favourite
     pet" + button "Fill Adoption Form".
  5. About (2 cols): image left; right h2 "Globally Connected by Large
     Network", h3 "We are here to listen from you deliver excellence",
     paragraph, button "get details".
  6. Video (image bg + overlay): round gold play button, h2 "Watch this
     video how they live here" + paragraph.
  7. Process (bg **#f9f9ff**): h2 "Process to adopt a pet" + intro "Who are
     in extremely love with eco friendly system." + 4 cards — Pet
     Selection, Meeting Authority, Adoption Form Filling, Bring to new
     family (icons: thumbs-up, user, clipboard-list, wand-sparkles).
  8. Testimonials: h2 "Testimonials from our guardians" + intro + one quote
     card (avatar, quote, "Mark Alviro Wiens", "CEO at Google").
  9. Volunteer CTA (image bg + overlay): h2 "Want to help? Become a
     Volunteer" + paragraph + buttons "View pdf details" / "Register now"
     (white bg, **#222** text).
  10. Footer (bg **#1e1c27**, id `contact`): About Us blurb, Useful Links
      (Home, Service, About, Case Study, Pricing, Team), Contact Us (icon
      rows: address, phone, email), bottom bar: copyright + social icons
      (facebook, twitter, dribbble, behance).
- **Design tokens extracted from the CSS:**
  - Brand color: **gold #fab700** (primary button background).
  - Light section background **#f9f9ff**; button text **#222222**; body
    text **#777777**; footer **#1e1c27**.
  - Font: **"Poppins"** (weights 300/400/500/600) via Google Fonts.
  - Buttons: gold bg, white text, weight 500, line-height 42px, padding
    0 30px (`px-8`), uppercase, square corners (no radius).
  - Image backgrounds use seeded picsum placeholders
    (`picsum.photos/seed/furhaven-<n>/<w>/<h>`) with a `rgba(0,0,0,0.4)`
    overlay.
- **Recreation decisions:** photos → seeded picsum placeholders; icons →
  inline SVG (lucide icon geometry: Play, ThumbsUp, User, ClipboardList,
  WandSparkles, MapPin, Phone, Mail) — no icon package needed in a static
  page; brand social icons (facebook/twitter/dribbble/behance) → inline
  SVG; Poppins via `<link>` in `index.astro`; repo-standard header chrome
  (site name, section anchors, dark-mode toggle) + footer with the
  Component Dock credit. Non-functional CTAs stay plain `<button
  type="button">` (the original's buttons do not navigate either).

Furhaven lives in `apps/furhaven`. Pages are `.astro` files (zero JS by
default); the only React island is `ThemeToggle` (dark-mode behaviour) —
every section is static markup, so the sections are `.astro` components
mirroring the React reference's component tree. The dark gold/paper/ink/
mist/night tokens and the Poppins stack live in the app's `@theme`
(app-local tokens); the shared indigo primary scale from
`packages/ui/tokens.css` remains untouched.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Furhaven",
links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Furhaven page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Furhaven" and links to About and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero banner

The system SHALL render a full-width banner with a headline, a short
subheading, and a primary call-to-action button over a darkened image
background.

#### Scenario: Banner content

- **GIVEN** the page is rendered
- **WHEN** the banner is displayed
- **THEN** it SHALL contain a level-1 heading "Adopt Us. We need your help."
- **AND** it SHALL show a "Find a pet to adopt" button

### Requirement: Pet photo strip

The system SHALL render a strip of pet photos that overlaps the bottom of
the banner.

#### Scenario: Pet strip content

- **GIVEN** the page is rendered
- **WHEN** the photo strip is displayed
- **THEN** it SHALL show at least four pet photos

### Requirement: Select-pet band

The system SHALL render a light band prompting visitors to pick a pet with
an adoption-form button.

#### Scenario: Band content

- **GIVEN** the page is rendered
- **WHEN** the select-pet band is displayed
- **THEN** it SHALL contain a heading "Please select your favourite pet"
- **AND** it SHALL show a "Fill Adoption Form" button

### Requirement: About section

The system SHALL render a two-column about section with an image, a
heading, a tagline, and a details button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "Globally Connected by Large Network"
- **AND** it SHALL show a "get details" button

### Requirement: Video section

The system SHALL render a video teaser with a play button and a caption.

#### Scenario: Video content

- **GIVEN** the page is rendered
- **WHEN** the video section is displayed
- **THEN** it SHALL contain a heading "Watch this video how they live here"
- **AND** it SHALL show a play button

### Requirement: Adoption process section

The system SHALL render the adoption process as four step cards with
icons.

#### Scenario: Process content

- **GIVEN** the page is rendered
- **WHEN** the process section is displayed
- **THEN** it SHALL contain a heading "Process to adopt a pet"
- **AND** it SHALL show the steps Pet Selection, Meeting Authority, Adoption Form Filling, and Bring to new family

### Requirement: Testimonials section

The system SHALL render a testimonials section with at least one guardian
quote card.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Testimonials from our guardians"
- **AND** it SHALL show at least one testimonial card with a name and role

### Requirement: Volunteer call-to-action

The system SHALL render a volunteer CTA band with two buttons over a
darkened image background.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Want to help? Become a Volunteer"
- **AND** it SHALL show "View pdf details" and "Register now" buttons

### Requirement: Footer

The system SHALL render a footer with about text, a useful-links column,
contact details, social icons, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show an "About Us" widget, a "Useful Links" column, and a "Contact Us" column with address, phone, and email
- **AND** it SHALL show a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Furhaven page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the navbar in the banner landmark, all sections in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Furhaven — Pet Adoption Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (README binding rule). The credit is chrome, not source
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
under `apps/furhaven/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/furhaven/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build-output verification

Because `.astro` page files cannot be instrumented by the coverage tool,
the static page SHALL be verified through its exported output: a
build-output test SHALL assert that `dist/index.html` contains the
required sections, landmarks, island and footer credit, and that the app's
fonts and tokens are present in the exported stylesheet.

#### Scenario: Exported HTML assertions

- **GIVEN** `apps/furhaven` has been built
- **WHEN** `dist/index.html` and the exported CSS are inspected
- **THEN** the page SHALL contain the title, landmarks, every section
  heading and CTA label, the pet strip, the footer columns and the footer
  credit
- **AND** the exported CSS SHALL contain the Poppins font stack, the
  brand/paper/ink/mist/night tokens and the shared `packages/ui` token
  scale

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — the navbar shows the site name "Furhaven", About/Contact links, plus a dark-mode toggle island
- [ ] Hero banner — level-1 "Adopt Us. We need your help." with the "Find a pet to adopt" button over a darkened image
- [ ] Pet photo strip — four pet photos overlapping the banner
- [ ] Select-pet band — "Please select your favourite pet" + "Fill Adoption Form"
- [ ] About — "Globally Connected by Large Network" + "get details"
- [ ] Video — "Watch this video how they live here" + play button
- [ ] Process — "Process to adopt a pet" + 4 step cards
- [ ] Testimonials — "Testimonials from our guardians" + quote card
- [ ] Volunteer CTA — "Want to help? Become a Volunteer" + two white buttons
- [ ] Footer — About Us / Useful Links / Contact Us columns, copyright, social icons
- [ ] Page composition — navbar in banner, sections in main, footer in contentinfo, title "Furhaven — Pet Adoption Template"
- [ ] Build-output test passes against `dist/index.html` and the exported CSS
