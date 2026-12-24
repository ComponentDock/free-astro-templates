# Template: Amber (Barber Shop Landing)

## Purpose

Amber is a single-page barber-shop landing template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"The Barber" design (see TEMPLATES.md), built under the monorepo stack:
Astro static output + Tailwind CSS 4 + TypeScript, with React islands only
where the design needs behaviour.

The original is a dark-brown / orange-accent barbershop page: a hero with
a full-bleed photo, the kicker "Barber Shop" and the headline "Best
Barber in your Town" plus a floating "Opening Hour" card; an about split
("Experienced and Traditional Stylish Barber Shop"); a ten-row price
list ("our service", every row $15); a six-photo "Our Gallery"; a dark
video band ("Watch the Video How we Work?") with a play button; four
"Our Cutter Masters" team cards; four "How to Find Us" contact cards
(Location / Call Us / Mail Us / Join With Us); and a dark footer with a
brand block, navigation links, a validated newsletter form and contact
rows. Amber recreates that structure section-for-section with matching
layout, colors, typography, and content types (no source assets copied).

Exactly TWO React islands ship: `Navbar` (sticky bar with the dark-mode
toggle and the `lg:hidden` mobile drawer — genuine client behaviour) and
`Newsletter` (the footer's validated email form — a form-validation
demo). Everything else — Hero, About, Services, Gallery, Video, Team,
FindUs and the Footer chrome — is static `.astro`: the reference wires no
behaviour to those bands (the card hovers, the play button and the price
list are CSS/anchors), so islanding them would ship JS the design does
not need.

## Design reference (replication findings)

- **Original:** free "The Barber" design — barber shop website template
  (source link recorded in TEMPLATES.md only).
- **Primary reference:** the React recreation at
  `free-react-templates/apps/amber` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour, anchor map).
- **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/the-barber/` + the TEMPLATES.md
  screenshot (`thebarber-free-template.jpg`).
- **Section order (1:1):**
  1. Header (island): logo + nav (Home, About, Services, Gallery, Team,
     Contact) + "Make an Appointment" pill + dark-mode toggle + mobile
     drawer.
  2. Hero (`#home`): "Best Barber in your Town" over a seeded photo, the
     "Professional Care" rule line and the floating "Opening Hour" card
     (Mon-Fri / Sat rows).
  3. About (`#about`): "About Us" / "Experienced and Traditional Stylish
     Barber Shop" split with a seeded photo + "Learn More" → `#services`.
  4. Services (`#services`): "Price List" / "our service" — a divided
     ten-row list ($15 each) with Scissors roundels + "Make an
     Appointment" → `#contact`.
  5. Gallery (`#gallery`): "Work Showcase" / "Our Gallery" — six lazy
     seeded 700×500 tiles.
  6. Video band (`aria-label="Video"`): "How we Work" / "Watch the Video
     How we Work?" with a play anchor pointing at `#video` (the
     reference's own no-target quirk — kept byte-identical) + "book now"
     → `#contact`.
  7. Team (`#team`): "Our Team" / "Our Cutter Masters" — four members
     with lazy seeded portraits.
  8. Find Us (`#contact`): "Contact" / "How to Find Us" — four cards
     (Location, Call Us, Mail Us, Join With Us) + "Make Appointment"
     → `#contact`.
  9. Footer (no id): brand block + blurb + 3 socials → `#home`,
     "Navigation" quick links, "Newsletter" form (island) + phone /
     address rows, © bar + Component Dock credit.
- **Design tokens extracted from the React reference's `@theme` block**
  (which measured them from the reference stylesheet):
  - Brand color: **#ff5e13** (orange — accents, buttons) + hover
    **#e04e0a**.
  - Gold **#bc9321** (hero kickers), dark brown **#4a3600** (ink —
    headings/footer) / **#382a03** (ink-dark).
  - Light section bg **#f9f9ff** (paper), secondary **#f0e9ff**
    (lavender), muted text **#999999** (mist).
  - Font: **"Playfair Display"** (headings, `--font-display`) + "Roboto"
    (body, `--font-sans`) via one Google Fonts link
    (`Playfair+Display:wght@400;600;700;800&family=Roboto:wght@300;400;500;700`).
  - Buttons: orange filled, uppercase, letter-spaced.
- **Recreation decisions:** repo-standard chrome; hero = seeded picsum
  photo with the headline and the opening-hours card; about split;
  ten-row price list with lucide Scissors roundels; gallery grid; video
  band with a play button; team cards with seeded portraits; four
  contact cards; footer newsletter form with EMAIL_PATTERN validation →
  success state; all images picsum-seeded (`picsum.photos/seed/amber-N/w/h`);
  Google Fonts via `<link>`.

Amber lives in `apps/amber` and uses shared components from
`packages/ui` (ButtonLink in the islands; `cn()`-resolved class sets for
the static anchors).

## Design tokens

| Token      | Value                 | Evidence in the reference                                            |
| ---------- | --------------------- | -------------------------------------------------------------------- |
| Brand      | `#ff5e13`             | accents/buttons across every band — React `@theme` (`--color-brand`) |
| Brand dark | `#e04e0a`             | button hover — React `@theme` (`--color-brand-dark`)                 |
| Gold       | `#bc9321`             | hero kicker + video kicker — React `@theme` (`--color-gold`)         |
| Ink        | `#4a3600` / `#382a03` | headings + dark hero/footer — React `@theme`                         |
| Paper      | `#f9f9ff`             | light section bands — React `@theme`                                 |
| Lavender   | `#f0e9ff`             | team band — React `@theme`                                           |
| Mist       | `#999999`             | muted body text — React `@theme`                                     |

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar (React island, `client:load`)
with the site name "Amber", the section links, a "Make an Appointment"
pill, a dark-mode toggle button, and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Amber page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Amber" pointing at
  `#home` and links Home / About / Services / Gallery / Team / Contact
  at their section anchors
- **AND** it SHALL show a "Make an Appointment" link at `#contact` and a
  dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode and persist NOTHING
  (no localStorage, no head script)

#### Scenario: Mobile drawer

- **GIVEN** the navbar is rendered below the `lg` breakpoint
- **WHEN** the user presses the menu button
- **THEN** a `Mobile` navigation SHALL open (aria-expanded true) and
  close again on the button or when one of its links is chosen

### Requirement: Hero

The system SHALL render a full-width hero with a background photo, a
level-1 headline and an opening-hours card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the kicker "Barber Shop", the level-1 headline
  "Best Barber in your Town" and the "Professional Care" rule line
- **AND** it SHALL show the "Opening Hour" card with the Mon-Fri and Sat
  rows
- **AND** it SHALL show a seeded photo behind the band

### Requirement: About section

The system SHALL render an about section with a heading, supporting copy
and one call-to-action.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the kicker "About Us" and the heading
  "Experienced and Traditional Stylish Barber Shop"
- **AND** it SHALL show two paragraphs and a "Learn More" link at
  `#services`
- **AND** it SHALL show a seeded photo

### Requirement: Services price list

The system SHALL render a "Price List" section with exactly ten priced
service rows.

#### Scenario: Price list rows

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the kicker "Price List" and the heading "our
  service"
- **AND** it SHALL render ten rows (Men's Facial, Clean Cut, Close
  Shave, Razor Cut, Face Massage, Classic haircut, Haircut and shampoo,
  Hair treatment, Beard trimming, Beard and moustache), each $15 with a
  Scissors roundel
- **AND** it SHALL show a "Make an Appointment" link at `#contact`

### Requirement: Gallery

The system SHALL render a gallery section with exactly six seeded photo
tiles.

#### Scenario: Gallery tiles

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the kicker "Work Showcase" and the heading "Our
  Gallery"
- **AND** it SHALL render six lazy seeded 700×500 photos with authored
  alt text

### Requirement: Video band

The system SHALL render a dark video band with a headline, a play anchor
and a call-to-action.

#### Scenario: Video band content

- **GIVEN** the page is rendered
- **WHEN** the video band is displayed
- **THEN** it SHALL show the kicker "How we Work" and the headline
  "Watch the Video How we Work?"
- **AND** it SHALL show a play anchor labelled "Play the shop tour
  video" pointing at `#video` (kept byte-identical to the reference)
- **AND** it SHALL show a "book now" link at `#contact`

### Requirement: Team

The system SHALL render a team section with exactly four member cards.

#### Scenario: Team cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the kicker "Our Team" and the heading "Our
  Cutter Masters"
- **AND** it SHALL render four members (Macau Wilium, Dan Jacky, Luka
  Luka, Rona Dana) with roles and lazy seeded portraits

### Requirement: Find Us contact cards

The system SHALL render a contact section with exactly four cards and
one call-to-action.

#### Scenario: Contact cards

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show the kicker "Contact" and the heading "How to
  Find Us"
- **AND** it SHALL render four cards (Location, Call Us, Mail Us, Join
  With Us) with lucide icons and their lines
- **AND** it SHALL show a "Make Appointment" link at `#contact`

### Requirement: Footer

The system SHALL render a footer with the site name, blurb, social
links, navigation links, contact rows and a newsletter form (React
island, `client:load`).

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show the "Amber." wordmark at `#home`, the address
  blurb, three social links (GitHub, X, LinkedIn), "Navigation" (Home,
  About, Services, Gallery, Team) and the phone/address rows
- **AND** the © bar SHALL read "© <year> Amber Barber Shop. All rights
  reserved."

#### Scenario: Newsletter validation

- **GIVEN** the newsletter form is rendered
- **WHEN** the user subscribes with an invalid (or empty) email
- **THEN** the form SHALL show "A valid email address is required." with
  `role="alert"` and mark the input `aria-invalid`
- **WHEN** the user subscribes with a valid email
- **THEN** the form SHALL be replaced by "Thanks for subscribing!"
- **AND** the exported HTML SHALL ship the initial (form) state only

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main
and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Amber page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  seven bands in the main landmark, and the Footer in the contentinfo
  landmark, in the reference's order
- **AND** the document title SHALL be "Amber — Barber Shop Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/amber/` may contain the source site's name, its domain, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/amber/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — site name "Amber", six section links, Make an Appointment pill, dark-mode toggle, mobile drawer (island)
- [x] Hero — kicker "Barber Shop", h1 "Best Barber in your Town", Professional Care rule, Opening Hour card, seeded photo
- [x] About section — kicker "About Us" + heading "Experienced and Traditional Stylish Barber Shop" + two paragraphs + Learn More
- [x] Services price list — kicker "Price List" + heading "our service" + ten $15 rows with Scissors roundels + Make an Appointment
- [x] Gallery — heading "Our Gallery" + six lazy seeded tiles
- [x] Video band — "How we Work" / "Watch the Video How we Work?" + play anchor at `#video` + "book now"
- [x] Team — heading "Our Cutter Masters" + four members with lazy portraits
- [x] Find Us — heading "How to Find Us" + four contact cards + Make Appointment
- [x] Footer — wordmark, blurb, socials, Navigation links, contact rows, © bar (static); newsletter form (island) with validation → success
- [x] Page composition — banner / main / contentinfo landmarks, seven bands in order, title "Amber — Barber Shop Template"
