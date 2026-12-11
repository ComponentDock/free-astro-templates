# Template: Groomly (Pet Grooming & Boarding — Hero, Services, Why Us, Gallery, Testimonials, Booking CTA, Footer)

## Purpose

Groomly is a single-page pet-grooming website template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Pawpal" website design (see TEMPLATES.md), built under a different
name with the monorepo stack: Astro (static output) + Tailwind CSS 4 +
TypeScript, with React islands only where the design genuinely needs
behaviour (dark-mode toggle).

The original is a pink-and-white pet-grooming landing: a sticky header
with a "Book Now" pill, a two-column photo hero ("Where Every Pet Gets
the Royal Treatment") with booking stats, six service cards, a "Why
choose us" feature grid, a photo gallery, four customer testimonials,
a gradient booking CTA, and a dark footer with contact details, link
columns, opening hours, and social links. Groomly recreates that
structure section-for-section with matching layout, colors,
typography, and content types (no source assets copied).

## Design reference (replication findings)

- **Original:** "Pawpal" — pet grooming & boarding website template
  (source link recorded in TEMPLATES.md).
- **Primary reference:** the React pipeline's finished app
  `apps/groomly` in the reference repo (section-for-section port);
  secondary: the live preview portal page plus the TEMPLATES.md
  screenshot (`pawpal-template-1770211334322.jpg`).
- **Section order (1:1):**
  1. Navbar (sticky, `#home` brand "Groomly") + links Services,
     About, Gallery, Contact (hidden below `lg`) + "Book Now" pill
     (`#book`) + dark-mode toggle button.
  2. Hero (`#home`, primary-50 → white → primary-100 gradient):
     eyebrow "Welcome to Groomly", h1 "Where Every Pet Gets the Royal
     Treatment", lead copy, two pill CTAs — filled "Book an
     Appointment" (`#book`) and outlined "View Services"
     (`#services`) — plus a 3-stat row (10K+ Happy Pets, 8+ Years
     Experience, 4.9 Rating) and a rounded photo.
  3. Services (`#services`): eyebrow "What we offer", h2 "Our
     Services", subtitle, six cards — Full Grooming (2-3 hours),
     Bath & Brush (1 hour), Daycare (Full day), Overnight Boarding
     (Per night), Nail Trim (15 minutes), Puppy Package (45
     minutes) — each with a pink-tinted round lucide-style icon,
     title, copy and a duration line — then an outlined "View All
     Services" CTA (`#contact`).
  4. Why Us (`#about`, primary-50 band): eyebrow "Why choose us",
     h2 "A Place Where Pets Come First", copy, rounded photo, and
     four feature cards — Certified Staff, Fear-Free Certified,
     Premium Products, Climate Controlled.
  5. Gallery (`#gallery`): eyebrow "Our happy clients", h2 "Happy
     Pets Gallery", six lazy-loaded rounded photos.
  6. Testimonials (primary-50 band): eyebrow "Testimonials", h2
     "What Pet Parents Say", four quote figures — Sarah Mitchell
     (Golden retriever mom), Jessica Thompson (Daycare regular),
     Michael Park (Boarding client), David Martinez (Full grooming
     client) — each with a Quote glyph and an initial avatar.
  7. CTA (`#book`, primary-600 → primary-400 gradient): h2 "Ready to
     Pamper Your Pet?", copy, white "Book an Appointment" button
     (`#contact`).
  8. Footer (`#contact`, gray-950): brand "Groomly" + blurb + address
     (Austin, TX 78701), phone ((512) 555-0147), email
     (hello@groomly.com); link columns Services / Company /
     Support; opening-hours list; copyright line + social links
     (GitHub / X / LinkedIn) + Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Brand color: **pink primary scale** — 50 `#fdf2f8`, 100
    `#fce7f3`, 200 `#fbcfe8`, 300 `#f9a8d4`, 400 `#f472b6`, 500
    `#ec4899`, 600 `#db2777` (buttons/accents), 700 `#be185d`
    (hover), 800 `#9d174d`, 900 `#831843` (dark-mode tints). The
    app's `@theme` redeclares `--color-primary-*` after the shared
    `tokens.css` import, so the shared `Button`/`ButtonLink` primary
    variant and every `primary-*` utility resolve to pink (same
    approach as the React port).
  - Fonts: **"Poppins"** (body sans) + **"Lora"** (serif headings)
    via Google Fonts, both declared in the app's `@theme`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/groomly-<n>/<w>/<h>`); icons → inline SVG with
  lucide icon geometry (Scissors, Bath, Dog, Moon, Hand, Baby,
  BadgeCheck, Heart, Sparkles, Snowflake, Quote, MapPin, Phone, Mail,
  Sun) extracted from the reference repo's `lucide-react` package;
  the dark-mode toggle (Moon/Sun icon button) is the only React
  island — the sticky header itself is static `.astro` markup; all
  other sections ship as static markup; no assets copied.

Groomly lives in `apps/groomly` and uses the shared `packages/ui`
tokens (`tokens.css`) plus its own `@theme` primary scale + fonts.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name
"Groomly", links to the main sections, a "Book Now" button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Groomly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Groomly" linking to
  `#home` and links to Services, About, Gallery, Contact
- **AND** the navbar SHALL show a "Book Now" button pointing at
  `#book`
- **AND** the navbar SHALL show a dark-mode toggle button with an
  accessible label

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode in its
  accessible label (Moon icon in light mode, Sun icon in dark mode)
- **AND** the toggle SHALL be shipped as a React island (the header
  itself is static `.astro` markup)

### Requirement: Hero section

The system SHALL render a hero section with the eyebrow "Welcome to
Groomly", the headline "Where Every Pet Gets the Royal Treatment",
CTA buttons, and three booking stats.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL contain a level-1 heading matching "Where Every
  Pet Gets the Royal Treatment"
- **AND** it SHALL show the eyebrow text, lead copy, and both CTA
  buttons ("Book an Appointment", "View Services")
- **AND** it SHALL show the stats 10K+ Happy Pets, 8+ Years
  Experience, and 4.9 Rating

### Requirement: Services section

The system SHALL render a services section titled "Our Services"
with six cards: Full Grooming, Bath & Brush, Daycare, Overnight
Boarding, Nail Trim, and Puppy Package.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services" with the eyebrow
  "What we offer"
- **AND** it SHALL show the six service cards, each with an icon,
  title, copy, and a duration line
- **AND** it SHALL show an outlined "View All Services" link

### Requirement: Why-us section

The system SHALL render a why-us section titled "A Place Where Pets
Come First" with an image and four feature cards.

#### Scenario: Why-us content

- **GIVEN** the page is rendered
- **WHEN** the why-us section (`#about`) is displayed
- **THEN** it SHALL show the heading "A Place Where Pets Come First"
- **AND** it SHALL show the four feature cards — Certified Staff,
  Fear-Free Certified, Premium Products, Climate Controlled — each
  with an icon, title, and copy
- **AND** it SHALL show an image with an accessible label

### Requirement: Gallery section

The system SHALL render a gallery section titled "Happy Pets Gallery"
with six photos.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section (`#gallery`) is displayed
- **THEN** it SHALL show the heading "Happy Pets Gallery" with the
  eyebrow "Our happy clients"
- **AND** it SHALL show six images with alt text, lazy-loaded

### Requirement: Testimonials section

The system SHALL render a testimonials section titled "What Pet
Parents Say" with four customer quotes.

#### Scenario: Testimonial quotes

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "What Pet Parents Say" with the
  eyebrow "Testimonials"
- **AND** it SHALL show four testimonial figures with quotes and
  authors (Sarah Mitchell, Jessica Thompson, Michael Park, David
  Martinez)

### Requirement: Booking CTA section

The system SHALL render a booking CTA section titled "Ready to
Pamper Your Pet?" with a call-to-action button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section (`#book`) is displayed
- **THEN** it SHALL show the heading "Ready to Pamper Your Pet?"
- **AND** it SHALL show the copy about booking an appointment and a
  "Book an Appointment" button pointing at `#contact`

### Requirement: Footer

The system SHALL render a footer with the brand blurb, contact
details, three link columns (Services, Company, Support), opening
hours, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer (`#contact`) is displayed
- **THEN** it SHALL show the site name "Groomly", the Austin address
  as text, the phone number, and the email as a `mailto:` link
- **AND** it SHALL show the three link columns and the three-hour
  opening-hours list
- **AND** it SHALL show the copyright line with a build-time year
  and the three social links

### Requirement: Page composition

The system SHALL compose all sections in a single static page with
banner/main/contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the static build output is inspected
- **WHEN** `dist/index.html` is read
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  the sections in the main landmark, and the Footer in the
  contentinfo landmark
- **AND** the document title SHALL be "Groomly — Pet Grooming &
  Boarding Website Template"
- **AND** the exported HTML SHALL contain exactly one React island
  (the dark-mode toggle)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (binding rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond
the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/groomly/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/groomly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — sticky header, site name "Groomly", four section anchors, "Book Now" button, dark-mode toggle island
- [x] Hero section — level-1 heading "Where Every Pet Gets the Royal Treatment" with eyebrow, lead, both CTAs and the three stats
- [x] Services section — heading "Our Services" with the six cards and their durations
- [x] Why-us section — heading "A Place Where Pets Come First" with the four feature cards and image
- [x] Gallery section — heading "Happy Pets Gallery" with six lazy-loaded images
- [x] Testimonials section — heading "What Pet Parents Say" with four quotes
- [x] Booking CTA — heading "Ready to Pamper Your Pet?" with its button
- [x] Footer — brand blurb, contact details, three link columns, hours, socials, copyright
- [x] Page composition — exported HTML has banner/main/contentinfo landmarks, title "Groomly — Pet Grooming & Boarding Website Template", exactly one React island
- [x] Coverage — 100% on the React island (`ThemeToggle`); `.astro` files verified by `astro check` + the build-output test
