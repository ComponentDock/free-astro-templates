# Template: Locks (Hair Salon Landing)

## Purpose

Locks is a single-page hair-salon landing template in the
free-astro-templates monorepo. It is an Astro recreation of the free "Trim"
design (see TEMPLATES.md), built under the monorepo stack: Astro static
output + Tailwind CSS 4 + TypeScript, with React islands only where the
design needs behaviour.

The original is a salon page with tan/gold accents over a mostly light
canvas with black bands: a full-screen photo hero ("We will make you
stylish" + "Book an Appointment" pill button + circular video play
button), a black contact info bar (phone / address / opening hours) with a
tan social strip, a "Welcome to Locks A Hair Salon" intro, an "Our
Services" 4-icon row (Haircuts & Styling, Beard Treatment, Coloring
Services, Beard Waxing), a black "What We Do" band (Hair Style, Trimming,
Traditional Haircuts Mens, Hair Style for Womens), a "Plan & Pricing"
priced-row list (Men's Haircut $20, Children Haircut $29, Beard Cut $20,
Women's Haircut $49.91), a photo discount band ("Save up to 25% Off" /
"All Services Discount"), an "Our Hair Stylist" team row (Tom Smith, Mark
Wilson, Patrick Jacobson, Ivan Dorchsner), a black "Our Shop" band (Shaves
01, $150, Add to cart), an "Our Gallery" grid, a dark photo stats band
(Creative Makeup, Number of Awards, Happy Clients, Piercing Done), a
"Recent from blog" row, and a black footer with About Us / Recent Blog /
Services / "Have a Questions?" widgets. Locks recreates that structure
section-for-section with matching layout, colors, typography, and content
types (no source assets copied).

Exactly ONE React island ships: `Navbar` (sticky bar with the dark-mode
toggle and the `lg:hidden` mobile drawer — genuine client behaviour).
Everything else — Hero, InfoBar, Welcome, Services, WhatWeDo, Pricing,
Discount, Team, Shop, Gallery, Counter, Blog and the Footer chrome — is
static `.astro`: the reference wires no behaviour to those bands (the card
hovers, the play button and the price rows are CSS/inert buttons), so
islanding them would ship JS the design does not need.

## Design reference (replication findings)

- **Original:** free "Trim" design — hair salon website template (source
  link recorded in TEMPLATES.md only).
- **Primary reference:** the React recreation at
  `free-react-templates/apps/locks` — ported section-for-section (layout,
  copy, colors, fonts, responsive behaviour, anchor map).
- **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/trim/` + the TEMPLATES.md screenshot
  (`trim-free-template.jpg`).
- **Section order (1:1):**
  1. Header (island): "Locks." script wordmark + nav (Home, About,
     Services & Pricing, Gallery, Blog, Contact) + dark-mode toggle +
     mobile drawer, sticky over the hero.
  2. Hero (`#home`): kicker "Premium Hair Salon", H1 "We will make you
     stylish", pill "Book an Appointment" → `#contact`, circular
     "Play video" button (inert — no handler in the reference), seeded
     photo.
  3. Info bar (`aria-label="Contact info"`): black strip — phone "000
     (123) 456 7890", address "198 West 21th Street, Suite 721 New York
     NY 10016", "Open Monday-Friday 8:00am - 9:00pm" — plus a tan strip
     with white social marks (X, Facebook, Instagram); the strip
     overlaps the hero bottom (`-mt-16 lg:-mt-20`).
  4. Welcome (`#about`): "Welcome to Locks A Hair Salon" + Gem divider +
     blind-text copy.
  5. Services (`#services`): "Our Services" + 4 icon cards (Haircuts &
     Styling, Beard Treatment, Coloring Services, Beard Waxing).
  6. What We Do (no id, black band): "What We Do" + 4 cards (Hair Style,
     Trimming, Traditional Haircuts Mens, Hair Style for Womens).
  7. Pricing (`#pricing`): "Plan & Pricing" + 4 priced rows (Men's
     Haircut $20.00, Children Haircut $29.00, Beard Cut $20.00, Women's
     Haircut $49.91) on dashed dividers.
  8. Discount band (`aria-label="Discount"`, photo bg): "Save up to 25%
     Off" / "All Services Discount" + copy + "Make an Appointment" pill
     → `#contact`.
  9. Team (`#team`): "Our Hair Stylist" + 4 member cards (Tom Smith —
     Hair Specialist, Mark Wilson — Beard Specialist, Patrick Jacobson —
     Hair Stylist, Ivan Dorchsner — Barber) with initials roundels.
  10. Shop (no id, black band): "Our Shop" + 4 photo tiles (Shaves
      01–04, $150, "Add to cart" → `#contact`).
  11. Gallery (`#gallery`): "Our Gallery" + six lazy seeded square tiles.
  12. Counter band (`aria-label="Salon statistics"`, photo bg): 4 stats
      (705 Creative Makeup, 1000 Number of Awards, 3000 Happy Clients,
      900 Piercing Done).
  13. Blog (`#blog`): "Recent from blog" + 3 post cards ("Men's
      hairstyle for all face shapes", Sept 10 2018, Admin).
  14. Footer (`#contact`): "Locks." wordmark + About Us blurb + 3 socials
      (GitHub, X, LinkedIn) + Recent Blog + Services (Haircut, Hairstyle,
      Trimming, Shaving, Skin Care) + "Have a Questions?" (address, phone,
      email) + © bar + Component Dock credit.
- **Design tokens extracted from the React reference's `@theme` block**
  (which measured them from the reference stylesheet):
  - Brand color: **#ce9c6b** (tan/gold — accents, pill buttons) + hover
    **#b07d46**.
  - Brown **#785028** (secondary accents), dark bands **#101010** (ink)
    / **#000000** (ink-dark), light section bg **#f8f9fa** (paper),
    muted text **#999999** (mist).
  - Fonts: **"Cookie"** (script display — wordmark, prices, stats,
    `--font-display`) + **"Poppins"** (body, `--font-sans`) via one
    Google Fonts link
    (`Cookie&family=Poppins:wght@300;400;500;600;700`).
  - Buttons: tan filled, pill shape, uppercase, letter-spaced.
- **Recreation decisions:** repo-standard Navbar island (site name
  "Locks", six section links, TEXT `☾`/`☀` dark toggle with NO
  persistence, mobile drawer); hero = seeded picsum photo with the
  headline, pill CTA and an inert circular play button; black info bar
  with phone/address/hours + tan social strip (inline SVG brand marks);
  black "What We Do" band; pricing as priced rows; photo discount band;
  team cards with initials roundels; black shop band with photo tiles;
  gallery photo grid; dark photo stats band; blog cards with seeded
  photos; footer with widget columns and social marks; all images
  picsum-seeded (`picsum.photos/seed/locks-N/w/h`); Google Fonts via
  `<link>`.

Locks lives in `apps/locks` and uses shared components from
`packages/ui` (cn()-resolved ButtonLink class sets for the static pill
CTAs; the Navbar island renders plain anchors as the reference does).

## Design tokens

| Token      | Value                 | Evidence in the reference                                                 |
| ---------- | --------------------- | ------------------------------------------------------------------------- |
| Brand      | `#ce9c6b`             | accents/pill buttons — React `@theme` (`--color-brand`)                   |
| Brand dark | `#b07d46`             | button hover — React `@theme` (`--color-brand-dark`)                      |
| Brown      | `#785028`             | secondary accents — React `@theme` (`--color-brown`)                      |
| Ink        | `#101010` / `#000000` | dark bands + footer — React `@theme` (`--color-ink` / `--color-ink-dark`) |
| Paper      | `#f8f9fa`             | light section bands — React `@theme` (`--color-paper`)                    |
| Mist       | `#999999`             | muted body text — React `@theme` (`--color-mist`)                         |

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar (React island, `client:load`)
with the site name "Locks", the section links, a dark-mode toggle button,
and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Locks page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Locks" pointing at `#home`
  and links Home / About / Services & Pricing / Gallery / Blog / Contact
  at their section anchors
- **AND** it SHALL show a dark-mode toggle button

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
level-1 headline, a call-to-action and a video play button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the kicker "Premium Hair Salon", the level-1
  headline "We will make you stylish" and a "Book an Appointment" link at
  `#contact`
- **AND** it SHALL show a circular play button labelled "Play video"
  (inert — the reference wires no handler)
- **AND** it SHALL show a seeded photo behind the band

### Requirement: Info bar

The system SHALL render a contact info bar with phone, address and
opening hours, plus social links.

#### Scenario: Info bar content

- **GIVEN** the page is rendered
- **WHEN** the info bar is displayed
- **THEN** it SHALL show the phone "000 (123) 456 7890", the address "198
  West 21th Street, Suite 721 New York NY 10016" and the hours "Open
  Monday-Friday 8:00am - 9:00pm"
- **AND** it SHALL show three social links (X, Facebook, Instagram) on
  the tan strip

### Requirement: Welcome

The system SHALL render a "Welcome to Locks A Hair Salon" section with
introductory copy.

#### Scenario: Welcome content

- **GIVEN** the page is rendered
- **WHEN** the welcome section is displayed
- **THEN** it SHALL show the heading "Welcome to Locks A Hair Salon"
- **AND** it SHALL show a Gem divider and a paragraph of introductory
  copy

### Requirement: Services

The system SHALL render an "Our Services" section with exactly four
service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL render four service cards (Haircuts & Styling, Beard
  Treatment, Coloring Services, Beard Waxing) with icons and copy

### Requirement: What We Do

The system SHALL render a dark "What We Do" section with exactly four
cards.

#### Scenario: What We Do content

- **GIVEN** the page is rendered
- **WHEN** the What We Do section is displayed
- **THEN** it SHALL show the heading "What We Do"
- **AND** it SHALL render four cards (Hair Style, Trimming, Traditional
  Haircuts Mens, Hair Style for Womens)

### Requirement: Plan & Pricing

The system SHALL render a "Plan & Pricing" section with four priced
rows.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Plan & Pricing"
- **AND** it SHALL render four rows (Men's Haircut $20.00, Children
  Haircut $29.00, Beard Cut $20.00, Women's Haircut $49.91) with copy

### Requirement: Discount band

The system SHALL render a photo discount band with a headline,
sub-heading and a call to action.

#### Scenario: Discount content

- **GIVEN** the page is rendered
- **WHEN** the discount band is displayed
- **THEN** it SHALL show the headline "Save up to 25% Off" and the
  sub-heading "All Services Discount"
- **AND** it SHALL show a "Make an Appointment" link at `#contact` over a
  seeded photo

### Requirement: Hair stylist team

The system SHALL render an "Our Hair Stylist" section with exactly four
member cards.

#### Scenario: Team cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Our Hair Stylist"
- **AND** it SHALL render four members (Tom Smith, Mark Wilson, Patrick
  Jacobson, Ivan Dorchsner) with roles and initials roundels

### Requirement: Shop

The system SHALL render a dark "Our Shop" section with exactly four
photo tiles.

#### Scenario: Shop content

- **GIVEN** the page is rendered
- **WHEN** the shop section is displayed
- **THEN** it SHALL show the heading "Our Shop"
- **AND** it SHALL render four tiles (Shaves 01–04) each with a $150
  price and an "Add to cart" link at `#contact`

### Requirement: Gallery

The system SHALL render an "Our Gallery" section with exactly six photo
tiles.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the heading "Our Gallery"
- **AND** it SHALL render six lazy seeded square photos with authored alt
  text

### Requirement: Stats counter band

The system SHALL render a dark photo stats band with exactly four
statistics.

#### Scenario: Counter content

- **GIVEN** the page is rendered
- **WHEN** the counter band is displayed
- **THEN** it SHALL render four statistics (705 Creative Makeup, 1000
  Number of Awards, 3000 Happy Clients, 900 Piercing Done)

### Requirement: Blog

The system SHALL render a "Recent from blog" section with exactly three
post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Recent from blog"
- **AND** it SHALL render three post cards with a photo, a date line, the
  title "Men's hairstyle for all face shapes" and copy

### Requirement: Footer

The system SHALL render a footer with the site name, widget columns and
social links.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show the "Locks." wordmark at `#home` and the widget
  columns (About Us, Recent Blog, Services, "Have a Questions?")
- **AND** it SHALL show three social links (GitHub, X, LinkedIn) and the
  © bar "© <year> Locks Hair Salon. All rights reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main
and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Locks page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  twelve bands in the main landmark, and the Footer in the contentinfo
  landmark, in the reference's order
- **AND** the document title SHALL be "Locks — Hair Salon Template"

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
under `apps/locks/` may contain the source site's name, its domain, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/locks/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — site name "Locks", six section links, dark-mode toggle, mobile drawer (island)
- [x] Hero — kicker "Premium Hair Salon", h1 "We will make you stylish", Book an Appointment pill, inert play button, seeded photo
- [x] Info bar — phone, address, opening hours + X / Facebook / Instagram social strip
- [x] Welcome — heading "Welcome to Locks A Hair Salon" + Gem divider + copy
- [x] Services — heading "Our Services" + four icon cards
- [x] What We Do — heading "What We Do" + four cards on the black band
- [x] Plan & Pricing — heading "Plan & Pricing" + four priced rows
- [x] Discount band — "Save up to 25% Off" / "All Services Discount" + Make an Appointment pill over a seeded photo
- [x] Hair stylist team — heading "Our Hair Stylist" + four members with initials roundels
- [x] Shop — heading "Our Shop" + four photo tiles with $150 and Add to cart
- [x] Gallery — heading "Our Gallery" + six lazy seeded tiles
- [x] Stats counter band — 705 / 1000 / 3000 / 900 with their labels
- [x] Blog — heading "Recent from blog" + three post cards
- [x] Footer — wordmark, About Us / Recent Blog / Services / Have a Questions? columns, three socials, © bar
- [x] Page composition — banner / main / contentinfo landmarks, twelve bands in order, title "Locks — Hair Salon Template"
