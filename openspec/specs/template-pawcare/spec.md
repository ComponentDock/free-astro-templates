# Template: Pawcare (Pet Care Landing — Services, Team, CTA)

## Purpose

Pawcare is a single-page pet-care landing template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Anipat" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with a React island only for the dark-mode toggle.

The original is a warm pet-care landing: a full-screen slider hero ("We
Care Your Pets"), a three-card services row, an about block with adoption
stats, a testimonial, a team row, a support CTA band, and a dark footer.
Pawcare recreates that structure section-for-section with matching layout,
colors, typography, and content types (no source assets copied).

## Design reference (replication findings)

- **Original:** "Anipat" — pet care website template (source link recorded
  in TEMPLATES.md).
- **Live demo DOM analyzed:** the preview portal's rendered page (HTTP 200)
  + its main stylesheet; the TEMPLATES.md screenshot
  (`anipat-free-template.jpg`) is the visual reference; the design below is
  reconstructed from the DOM structure and CSS tokens.
- **Section order (1:1):**
  1. Header: site name + nav (About, Contact anchors) + dark-mode toggle.
  2. Slider hero (image bg): h1 "We Care Your Pets" (large, bold, dark
     text), paragraph, outlined "Contact Us" button.
  3. Services (bg **#f9f9ff**): "Services for every dog" + 3 cards — Pet
     Boarding, Healthy Meals, Pet Spa (icon on **#f0e9ff** circle, title,
     blurb).
  4. About (`#about`): "We care your pet / As you care" + blurb + "About
     Us" button; stats row: "452 Pets Available", "52 +" (volunteers).
  5. Testimonials: quote card — "Jhon Walker", "Head of web design"
     (avatar, quote, name, role).
  6. Team: "Our Team" + members — "Rala Emaia" / "Senior Director",
     "jhon Smith" / "Head of Care".
  7. CTA band (dark): "Why go with Pawcare?" + "Because we know that even
     the best care is only as good as the people behind it. 24/7 support."
     + phone "+555 0000 565".
  8. Footer (dark, id `contact`): contact widget (Demomail@gmail.Com, 700
     Green Lane New York USA), Our Services (Pet Insurance, Pet surgeries,
     Pet Adoption, Dog Insurance), Quick Link (Privacy Policy, Terms of
     Service, Login info, Knowledge Base), address "239 E 5th St, New York
     NY 10003, USA", copyright + social icons.
- **Design tokens extracted from the reference stylesheet:**
  - Brand color: **#ff3500** (red-orange) — `.boxed-btn` outline, hover
    fill, carousel arrows, accents.
  - Light section background: **#f9f9ff**; icon chip background
    **#f0e9ff**.
  - Text: headings **#222222**, body gray **#999999**; footer dark.
  - Font: **"Poppins"** via Google Fonts.
  - Buttons: square outlined uppercase CTA — white bg, `1px solid
    #ff3500`, `#ff3500` text, uppercase, `letter-spacing: 3px`, padding
    18px 44px; hover → solid `#ff3500` bg, white text.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/pawcare-<n>/<w>/<h>`); icons → inline SVG (lucide
  icon geometry: Home, UtensilsCrossed, Sparkles, Phone, Mail, MapPin) —
  no icon package needed in a static page; brand social icons
  (facebook/twitter/dribbble/behance) → inline SVG; Poppins via `<link>`
  in `index.astro`; repo-standard header chrome (site name, section
  anchors, dark-mode toggle) + footer with the Component Dock credit.
  Non-functional CTAs stay plain `<button type="button">` (the original's
  buttons do not navigate either).

Pawcare lives in `apps/pawcare`. Pages are `.astro` files (zero JS by
default); the only React island is `ThemeToggle` (dark-mode behaviour) —
every section is static markup, so the sections are `.astro` components
mirroring the React reference's component tree. The red-orange/paper/
lavender/ink/mist tokens and the Poppins stack live in the app's `@theme`
(app-local tokens); the shared indigo primary scale from
`packages/ui/tokens.css` remains untouched.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Pawcare",
links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Pawcare page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Pawcare" and links to About and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero slider

The system SHALL render a full-width hero with a headline, a short
subheading, and an outlined call-to-action button over a lightened image
background.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "We Care Your Pets"
- **AND** it SHALL show a "Contact Us" button with the outlined brand style

### Requirement: Services section

The system SHALL render a services section with a heading and three
service cards with icons.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Services for every dog"
- **AND** it SHALL show the services Pet Boarding, Healthy Meals, and Pet Spa

### Requirement: About section

The system SHALL render an about section with a heading, a blurb, an about
button, and adoption stats.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "We care your pet" and an "About Us" button
- **AND** it SHALL show a "452 Pets Available" stat

### Requirement: Testimonials section

The system SHALL render a testimonials section with at least one quote
card.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain at least one testimonial card with a name ("Jhon Walker") and role ("Head of web design")

### Requirement: Team section

The system SHALL render a team section with member cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL contain a heading "Our Team"
- **AND** it SHALL show the members "Rala Emaia" and "jhon Smith"

### Requirement: Call-to-action band

The system SHALL render a CTA band with a heading, a support blurb, and a
phone number.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Why go with Pawcare?"
- **AND** it SHALL show the phone number "+555 0000 565"

### Requirement: Footer

The system SHALL render a footer with contact details, service links,
quick links, social icons, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show contact details, an "Our Services" column, and a "Quick Link" column
- **AND** it SHALL show a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Pawcare page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the navbar in the banner landmark, all sections in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Pawcare — Pet Care Template"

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
under `apps/pawcare/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/pawcare/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build-output verification

Because `.astro` page files cannot be instrumented by the coverage tool,
the static page SHALL be verified through its exported output: a
build-output test SHALL assert that `dist/index.html` contains the
required sections, landmarks, island and footer credit, and that the app's
fonts and tokens are present in the exported stylesheet.

#### Scenario: Exported HTML assertions

- **GIVEN** `apps/pawcare` has been built
- **WHEN** `dist/index.html` and the exported CSS are inspected
- **THEN** the page SHALL contain the title, landmarks, every section
  heading and CTA label, the stats, the footer columns and the footer
  credit
- **AND** the exported CSS SHALL contain the Poppins font stack, the
  brand/paper/lavender/ink/mist tokens and the shared `packages/ui` token
  scale

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — the navbar shows the site name "Pawcare", About/Contact links, plus a dark-mode toggle island
- [ ] Hero slider — level-1 "We Care Your Pets" with the outlined "Contact Us" button
- [ ] Services — "Services for every dog" + Pet Boarding / Healthy Meals / Pet Spa cards
- [ ] About — "We care your pet" + "About Us" button + "452 Pets Available" stat
- [ ] Testimonials — quote card with "Jhon Walker" / "Head of web design"
- [ ] Team — "Our Team" + "Rala Emaia" and "jhon Smith"
- [ ] CTA band — "Why go with Pawcare?" + "+555 0000 565"
- [ ] Footer — contact details / Our Services / Quick Link columns, copyright, social icons
- [ ] Page composition — navbar in banner, sections in main, footer in contentinfo, title "Pawcare — Pet Care Template"
- [ ] Build-output test passes against `dist/index.html` and the exported CSS
