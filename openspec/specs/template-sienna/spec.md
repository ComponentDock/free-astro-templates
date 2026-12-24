# Template: Sienna (Barber Shop Landing)

## Purpose

Sienna is a single-page barber-shop landing template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Remake" design (see TEMPLATES.md), built under the monorepo stack:
Astro static output + Tailwind CSS 4 + TypeScript, with React islands only
where the design needs behaviour.

The original is a light, warm barber page with rust-brown accents: a hero
("We Specialize In All Phase Of Hair"), an about split ("We Are Artist,
Hair Is My Canvas"), an advance-feature row (Best Place, Best Equipment,
Modern Style, Expert Staff), a video band ("View Our Work"), an "Our
Services" row (Stylish Hair Cut, Cut & Hair Style, Color & Hair Wash), an
"Our Team" (Daniel Mateno, Julian Parsian), a three-tier "Pricing Plan"
(Basic $79.00 / Standard $89.00 / Ultimate $99.00), testimonials (Nihare
Edersen, Marco Bentley), an "Our Blog" row, and a footer with quick links,
contact details and a newsletter form. Remake recreates that structure
section-for-section with matching layout, colors, typography, and content
types (no source assets copied).

Exactly TWO React islands ship: `Navbar` (sticky bar with the dark-mode
toggle and the `lg:hidden` mobile drawer — genuine client behaviour) and
`Newsletter` (the footer's validated email form — a form-validation demo).
Everything else — Hero, About, Features, Video, Services, Team, Pricing,
Testimonials, Blog and the Footer chrome — is static `.astro`: the
reference wires no behaviour to those bands (the card hovers and play
button are CSS/anchors), so islanding them would ship JS the design does
not need.

## Design reference (replication findings)

- **Original:** free "Remake" design — barber shop website template
  (source link recorded in TEMPLATES.md only).
- **Primary reference:** the React recreation at
  `free-react-templates/apps/sienna` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour, anchor map).
- **Secondary reference:** the live preview `https://preview.colorlib.com/theme/remake/`
  + the TEMPLATES.md screenshot (`remake-free-template.jpg`).
- **Section order (1:1):**
  1. Header (island): logo + nav (Home, About, Services, Pricing, Team,
     Contact) + "Book Now" pill + dark-mode toggle + mobile drawer.
  2. Hero (`#home`): "We Specialize In All Phase Of Hair" + two CTAs.
  3. About (`#about`): "About Us" / "We Are Artist, Hair Is My Canvas".
  4. Advance features (`#features`): "Our Strength Is Your Smart Beauty"
     + 4 icon cards (Best Place, Best Equipment, Modern Style, Expert
     Staff).
  5. Video band (`aria-label="Video"`): "Intro Video" / "View Our Work"
     with a play anchor pointing at `#video` (the reference's own
     no-target quirk — kept byte-identical).
  6. Services (`#services`): "Our Services" + 3 icon cards.
  7. Team (`#team`): "Experience Staff Change Your Look" + 2 members.
  8. Pricing (`#pricing`): "Pricing Plan" + 3 tiers (middle highlighted).
  9. Testimonials (no id): 2 quote figures.
  10. Blog (`#blog`): "Our Blog" + 3 post cards.
  11. Footer (`#contact`): brand block + blurb + 3 socials, Quick Links,
      Contact Us rows, Newsletter form (island), © bar + Component Dock
      credit.
- **Design tokens extracted from the React reference's `@theme` block**
  (which measured them from the reference stylesheet):
  - Brand color: **#99513a** (rust brown — accents, buttons) + hover
    **#7e4230**.
  - Dark slate **#3a414e** (headings) / **#2b313c** (dark footer).
  - Light warm section bg **#fff9f7** (paper), muted text **#999999**
    (mist).
  - Font: **"Josefin Sans"** (headings, `--font-display`) + **"Roboto
    Condensed"** (body, `--font-sans`) via one Google Fonts link
    (`Josefin+Sans:wght@400;600;700&family=Roboto+Condensed:wght@300;400;500;700`).
  - Buttons: rust-brown filled, uppercase, letter-spaced.
- **Recreation decisions:** repo-standard chrome; hero = seeded picsum
  photo with the headline; about split; feature/service cards with lucide
  icons; video band with a play button; team cards with seeded portraits;
  pricing tiers with highlighted middle card; testimonial figures with
  initials avatars; blog cards with seeded photos; footer newsletter form
  with EMAIL_PATTERN validation → success state; all images
  picsum-seeded (`picsum.photos/seed/sienna-N/w/h`); Google Fonts via
  `<link>`.

Sienna lives in `apps/sienna` and uses shared components from
`packages/ui` (ButtonLink in the islands; `cn()`-resolved class sets for
the static anchors).

## Design tokens

<!-- token-extra:2026-10-23 -->

| Token | Value | Evidence in the reference |
| --- | --- | --- |
| Surface (measured) | `#09152b` | paints it ×1 — `background` on `.footer-area`; style.css (33,715 B, sha256 2283a32711dc) · <https://preview.colorlib.com/theme/remake/> |

Measured from the live theme stylesheet (not sampled from the screenshot): the leading chromatic colour that paints a surface, kept as a surface token so the palette record is complete. It is not a brand claim — the prep's own brand row above still governs the brand axis.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar (React island, `client:load`)
with the site name "Sienna", the section links, a "Book Now" pill, a
dark-mode toggle button, and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Sienna page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Sienna" pointing at `#home`
  and links Home / About / Services / Pricing / Team / Contact at their
  section anchors
- **AND** it SHALL show a "Book Now" link at `#pricing` and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode and persist NOTHING
  (no localStorage, no head script)

#### Scenario: Mobile drawer

- **GIVEN** the navbar is rendered below the `lg` breakpoint
- **WHEN** the user presses the menu button
- **THEN** a `Mobile` navigation SHALL open (aria-expanded true) and close
  again on the button or when one of its links is chosen

### Requirement: Hero

The system SHALL render a full-width hero with a background image, a
level-1 headline, and two call-to-action links.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the kicker "Welcome to Sienna" and a level-1
  headline "We Specialize In All Phase Of Hair"
- **AND** it SHALL show a "Book Now" link at `#pricing` and a "Learn More"
  link at `#about`
- **AND** it SHALL show a seeded photo

### Requirement: About section

The system SHALL render an about section with a heading and supporting
copy.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "We Are Artist, Hair Is My Canvas"
- **AND** it SHALL show at least two lead paragraphs and a "Learn More"
  link at `#services`

### Requirement: Advance features

The system SHALL render an "Advance Feature" section with exactly four
icon cards.

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show the heading "Our Strength Is Your Smart Beauty"
- **AND** it SHALL render four feature cards (Best Place, Best Equipment,
  Modern Style, Expert Staff), each with an inline lucide icon

### Requirement: Video band

The system SHALL render a dark video band with a headline and a play
anchor.

#### Scenario: Video band content

- **GIVEN** the page is rendered
- **WHEN** the video band is displayed
- **THEN** it SHALL show the kicker "Intro Video" and the headline "View
  Our Work"
- **AND** it SHALL show a play anchor labelled "Play the shop tour video"
  pointing at `#video` (kept byte-identical to the reference)

### Requirement: Services grid

The system SHALL render an "Our Services" section with exactly three
service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL render three service cards (Stylish Hair Cut, Cut &
  Hair Style, Color & Hair Wash) each with an icon and a "Book Now" link
  at `#pricing`

### Requirement: Team

The system SHALL render an "Our Team" section with exactly two member
cards.

#### Scenario: Team cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Experience Staff Change Your Look"
- **AND** it SHALL render two member cards (Daniel Mateno, Julian
  Parsian) with seeded portraits

### Requirement: Pricing plan

The system SHALL render a "Pricing Plan" section with exactly three
priced tiers, the middle one highlighted.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Pricing Plan"
- **AND** it SHALL render three tiers (Basic Hair Cut $79.00, Standard
  Hair Cut $89.00, Ultimate Hair Cut $99.00), each with an "Order Now"
  link at `#contact`

### Requirement: Testimonials

The system SHALL render a testimonials section with exactly two quote
figures.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Testimonials"
- **AND** it SHALL render two figures with blockquotes attributed to
  Nihare Edersen and Marco Bentley

### Requirement: Blog

The system SHALL render an "Our Blog" section with exactly three post
cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Our Blog"
- **AND** it SHALL render three cards (Make The Most Of Your Locks, Chic
  They Work Any Occassion, Easy Hairstyles For GirlHair) with seeded
  photos and a "Read More" link at `#blog`

### Requirement: Footer

The system SHALL render a footer with the site name, quick links, contact
details, social links, and a newsletter form (React island, `client:load`).

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show the "Sienna." wordmark at `#home`, a blurb, three
  social links (GitHub, X, LinkedIn), "Quick Links" (About, Services,
  Pricing, Team, Blog) and "Contact Us" rows (address, phone, email)
- **AND** the © bar SHALL read "Copyright © <year> All rights reserved |
  Sienna"

#### Scenario: Newsletter validation

- **GIVEN** the newsletter form is rendered
- **WHEN** the user subscribes with an invalid (or empty) email
- **THEN** the form SHALL show "A valid email address is required." with
  `role="alert"` and mark the input `aria-invalid`
- **WHEN** the user subscribes with a valid email
- **THEN** the form SHALL be replaced by "Thanks for subscribing!"
- **AND** the exported HTML SHALL ship the initial (form) state only

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner,
main and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Sienna page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  nine sections in the main landmark, and the Footer in the contentinfo
  landmark, in the reference's order
- **AND** the document title SHALL be "Sienna — Barber Shop Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/sienna/` may contain the source site's name, its domain, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/sienna/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — site name "Sienna", six section links, Book Now pill, dark-mode toggle, mobile drawer (island)
- [x] Hero — kicker "Welcome to Sienna", h1 "We Specialize In All Phase Of Hair", two CTAs, seeded photo
- [x] About section — heading "We Are Artist, Hair Is My Canvas" + two paragraphs + Learn More
- [x] Advance features — heading "Our Strength Is Your Smart Beauty" + four cards
- [x] Video band — "Intro Video" / "View Our Work" + play anchor at `#video`
- [x] Services grid — heading "Our Services" + three cards
- [x] Team — heading "Experience Staff Change Your Look" + two members
- [x] Pricing plan — heading "Pricing Plan" + three tiers ($79.00 / $89.00 / $99.00)
- [x] Testimonials — heading + two attributed quotes
- [x] Blog — heading "Our Blog" + three cards
- [x] Footer — wordmark, quick links, contact rows, socials, © bar (static); newsletter form (island) with validation → success
- [x] Page composition — banner / main / contentinfo landmarks, nine sections in order, title "Sienna — Barber Shop Template"
