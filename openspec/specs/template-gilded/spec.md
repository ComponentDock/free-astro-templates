# Template: Gilded (Hair Salon Landing)

## Purpose

Gilded is a single-page hair-salon landing template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Akame" design (see TEMPLATES.md), built under the monorepo stack: Astro
static output + Tailwind CSS 4 + TypeScript, with React islands only where
the design needs behaviour.

The original is a light salon page with gold accents: a welcome hero ("We
Care About Your Hair" / "Beautiful Hair Comes From A Legendary."), an
about split, an "Our Services" row (Coloring, Haircut, Hairstyle), a
"Why Choose Us" band, an "Our Work" portfolio grid, an "Our Experts" team
(Mila Hartley, Teigan Duran, Tanya Ramsay, Donna Carr), a certificate
strip inside the experts band, a "Latest News" blog row, a CTA band, and a
footer with opening times and contact details. Gilded recreates that
structure section-for-section with matching layout, colors, typography,
and content types (no source assets copied).

Exactly ONE React island ships: `Navbar` (sticky bar with the dark-mode
toggle and the `lg:hidden` mobile drawer — genuine client behaviour).
Everything else — Hero, About, Services, WhyChooseUs, Work, Experts,
Blog, CtaBand and the Footer chrome — is static `.astro`: the reference
wires no other behaviour (the portfolio zoom and the card hovers are
CSS), so islanding those would ship JS the design does not need.

## Design reference (replication findings)

- **Original:** free "Akame" design — hair salon website template
  (source link recorded in TEMPLATES.md only).
- **Primary reference:** the React recreation at
  `free-react-templates/apps/gilded` — ported section-for-section (layout,
  copy, colors, fonts, responsive behaviour, anchor map).
- **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/akame/` + the TEMPLATES.md
  screenshot (`akame-free-template.jpg`).
- **Section order (1:1):**
  1. Header (island): "Gilded." wordmark + nav (Home, About Us, Services,
     Portfolio, Blog, Contact) + "Book Now" pill → `#contact` (hidden
     below md) + dark-mode toggle + mobile drawer, sticky over the hero.
  2. Welcome hero (`#home`): kicker "We Care About Your Hair", H1
     "Beautiful Hair Comes From A Legendary.", the "Hair Salon" line, a
     "Book An Appointment" CTA → `#contact`, a seeded 1600×900 photo at
     40% opacity behind the `bg-ink` band.
  3. About (`#about`): seeded 800×600 salon photo beside the kicker
     "About Us", H2 "The House of Hair Salon & Spa" and two paragraphs.
  4. Services (`#services`): kicker "What we do", H2 "Our Services", three
     icon cards (Coloring / Haircut / Hairstyle — Palette / Scissors /
     Sparkles glyphs) that fill gold on hover.
  5. Why choose us (`aria-label="Why choose us"`): kicker "Our promise",
     H2 "Why Choose Us", a four-item checklist (CheckCircle2 glyphs) and
     a seeded 800×600 photo.
  6. Work (`#portfolio`): kicker "Portfolio", H2 "Our Work", six seeded
     600×600 tiles with a CSS zoom + gradient overlay on hover.
  7. Experts (`#experts`): kicker "Meet the team", H2 "Our Experts", four
     member cards (Mila Hartley, Teigan Duran, Tanya Ramsay, Donna Carr —
     seeded 400×400 portraits) and the `bg-ink` certificate strip (Award
     glyph + copy).
  8. Blog (`#blog`): kicker "From the journal", H2 "Latest News", three
     post cards (seeded 600×400 photos, User + CalendarDays meta glyphs).
  9. CTA band (`aria-label="Book now"`): H2 "Make Gilded Your Number One
     Choice" + copy + "Book Now" CTA → `#contact`.
  10. Footer (`#contact`): three columns — "Gilded." wordmark → `#home`
      - blurb + three aria-labelled social marks (GitHub, X, LinkedIn);
        "Opening times" (Monday: Friday: 10.00 - 23.00, Saturday: 10.00 -
        19.00); "Contact Us" (MapPin / Phone / Mail rows) — then the © bar
        "© <year> Gilded Hair Salon. All rights reserved." (year resolved
        at build time) + the Component Dock credit.
- **Design tokens extracted from the React reference's `@theme` block**
  (which measured them from the reference stylesheet):
  - Brand color: **#bca858** (gold — accents, buttons, headings) + hover
    **#a08f3d**.
  - Brown **#785028** (secondary), dark bands **#252525** (ink) /
    **#000000** (ink-dark), light section bg **#f6f9f9** (paper), muted
    text **#6e6e6e** (mist).
  - Fonts: **"Playfair Display"** for `--font-display` (headings) and
    **"Open Sans"** for `--font-sans` (body), one Google Fonts link
    (`Playfair+Display:wght@400;500;600;700` +
    `Open+Sans:wght@300;400;500;600`).
  - Buttons: gold filled, rounded-full, uppercase, letter-spaced.
- **Recreation decisions:** repo-standard Navbar island (site name
  "Gilded", six section links, "Book Now" pill, TEXT `☾`/`☀` dark toggle
  with NO persistence, mobile drawer); welcome = seeded picsum photo with
  the headline; about split; services with lucide geometries; why-us
  checklist + photo; portfolio grid with seeded photo tiles; expert cards
  with seeded portraits + certificate strip; blog cards with seeded
  photos; CTA band; footer with opening times and brand social marks; all
  images picsum-seeded (`picsum.photos/seed/gilded-N/w/h`); Google Fonts
  via `<link>`.

Gilded lives in `apps/gilded` and uses shared components from
`packages/ui` (cn()-resolved ButtonLink class sets for the static pill
CTAs; the Navbar island renders the real `ButtonLink`).

## Design tokens

| Token      | Value                 | Evidence in the reference                                                 |
| ---------- | --------------------- | ------------------------------------------------------------------------- |
| Brand      | `#bca858`             | accents/buttons — React `@theme` (`--color-brand`)                        |
| Brand dark | `#a08f3d`             | button hover — React `@theme` (`--color-brand-dark`)                      |
| Brown      | `#785028`             | secondary — React `@theme` (`--color-brown`)                              |
| Ink        | `#252525` / `#000000` | dark bands + footer — React `@theme` (`--color-ink` / `--color-ink-dark`) |
| Paper      | `#f6f9f9`             | light section bands — React `@theme` (`--color-paper`)                    |
| Mist       | `#6e6e6e`             | muted body text — React `@theme` (`--color-mist`)                         |

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar (React island, `client:load`)
with the site name "Gilded", the section links, a "Book Now" call to
action, a dark-mode toggle button, and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Gilded page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Gilded" pointing at
  `#home` and links Home / About Us / Services / Portfolio / Blog /
  Contact at their section anchors
- **AND** it SHALL show a "Book Now" link at `#contact` and a dark-mode
  toggle button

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

### Requirement: Welcome hero

The system SHALL render a full-width welcome section with a background
photo, a level-1 headline, and a call-to-action.

#### Scenario: Welcome content

- **GIVEN** the page is rendered
- **WHEN** the welcome section is displayed
- **THEN** it SHALL show the kicker "We Care About Your Hair", the
  level-1 headline "Beautiful Hair Comes From A Legendary." and the
  "Hair Salon" line
- **AND** it SHALL show a "Book An Appointment" link at `#contact` and a
  seeded photo behind the band

### Requirement: About

The system SHALL render an about split section with a heading and
introductory copy.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the kicker "About Us", the heading "The House of
  Hair Salon & Spa" and two paragraphs of introductory copy
- **AND** it SHALL show a seeded salon photo beside the copy

### Requirement: Services

The system SHALL render an "Our Services" section with exactly three
service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the kicker "What we do" and the heading "Our
  Services"
- **AND** it SHALL render three service cards (Coloring, Haircut,
  Hairstyle) with icon glyphs and copy

### Requirement: Why Choose Us

The system SHALL render a "Why Choose Us" band with exactly four feature
items.

#### Scenario: Why-choose-us content

- **GIVEN** the page is rendered
- **WHEN** the why-choose-us band is displayed
- **THEN** it SHALL show the kicker "Our promise", the heading "Why
  Choose Us" and four checklist items with CheckCircle glyphs
- **AND** it SHALL show a seeded photo beside the list

### Requirement: Our Work portfolio

The system SHALL render an "Our Work" section with exactly six portfolio
tiles.

#### Scenario: Work content

- **GIVEN** the page is rendered
- **WHEN** the work section is displayed
- **THEN** it SHALL show the kicker "Portfolio" and the heading "Our Work"
- **AND** it SHALL render six seeded photo tiles with a hover overlay

### Requirement: Experts team

The system SHALL render an "Our Experts" section with exactly four
member cards and a certificate strip.

#### Scenario: Expert cards

- **GIVEN** the page is rendered
- **WHEN** the experts section is displayed
- **THEN** it SHALL show the kicker "Meet the team" and the heading "Our
  Experts"
- **AND** it SHALL render four member cards (Mila Hartley, Teigan Duran,
  Tanya Ramsay, Donna Carr) with roles and seeded portraits
- **AND** it SHALL show the certificate strip with an Award glyph and
  the National Hairdressing Association copy

### Requirement: Blog

The system SHALL render a "Latest News" section with exactly three post
cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the kicker "From the journal" and the heading
  "Latest News"
- **AND** it SHALL render three post cards with a title, the "Gilded
  Salon" author line and a date, each with seeded photos and meta glyphs

### Requirement: CTA band

The system SHALL render a call-to-action band with a headline and a
button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL show the headline "Make Gilded Your Number One
  Choice" and a "Book Now" link at `#contact`

### Requirement: Footer

The system SHALL render a footer with the site name, opening times,
contact details and social links.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show the site name "Gilded" at `#home` and the
  headings "Opening times" and "Contact Us"
- **AND** it SHALL show the opening hours (10.00 - 23.00 and 10.00 -
  19.00), the address "123 Elegance Avenue, Salon District", the phone
  "(+12) 345 678 910" and "hello@componentdock.com"
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and the © bar
  "© <year> Gilded Hair Salon. All rights reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main
and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Gilded page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the
  eight bands in the main landmark, and the Footer in the contentinfo
  landmark, in the reference's order
- **AND** the document title SHALL be "Gilded — Hair Salon Template"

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
under `apps/gilded/` may contain the source site's name, its domain, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/gilded/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — site name "Gilded", six section links, Book Now CTA, dark-mode toggle, mobile drawer (island)
- [x] Welcome hero — kicker "We Care About Your Hair", h1 "Beautiful Hair Comes From A Legendary.", Book An Appointment CTA, seeded photo
- [x] About — kicker "About Us" + h2 "The House of Hair Salon & Spa" + two paragraphs + seeded photo
- [x] Services — kicker "What we do" + h2 "Our Services" + three icon cards (Coloring, Haircut, Hairstyle)
- [x] Why Choose Us — kicker "Our promise" + h2 "Why Choose Us" + four checklist items + seeded photo
- [x] Our Work — kicker "Portfolio" + h2 "Our Work" + six seeded tiles with hover overlay
- [x] Experts — kicker "Meet the team" + h2 "Our Experts" + four member cards + certificate strip
- [x] Blog — kicker "From the journal" + h2 "Latest News" + three post cards with meta glyphs
- [x] CTA band — h2 "Make Gilded Your Number One Choice" + Book Now CTA
- [x] Footer — wordmark, Opening times, Contact Us, three socials, © bar
- [x] Page composition — banner / main / contentinfo landmarks in reference order, title "Gilded — Hair Salon Template"
