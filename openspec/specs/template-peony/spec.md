# Template: Peony (Beauty Salon Landing)

## Purpose

Peony is a single-page beauty-salon landing template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib free "Camille" design (see TEMPLATES.md), built under the
monorepo stack: Astro static output + Tailwind CSS 4 + TypeScript, with
React islands only where the design needs behaviour.

The original is a rose-pink beauty salon page: a full-screen hero ("Get
Pretty Look" / "Beauty Salon"), an about split ("A World Class Beauty
Salon Company") with four service icons (Makeup, Hair Styling, Nails,
Body Treatment), a numbered services row (01 Manicure & Pedicure, 02
Haircut & Coloring, 03 Professional Makeup, 04 Body Spa), a booking band
("Make an Appointment"), a stylist team (Danica Lewis, Nicole Simon,
Cloe Meyer, Rachel Clinton, Dave Buff), a "Working on a Salon" gallery,
an "Our Prices" pricing grid (Hair Style, Manicure Pedicure, Makeup,
Body Treatment), a Happy Customer testimony band, and a footer with
Information / Links / "Have a Questions?" contact columns. Peony
recreates that structure section-for-section with matching layout,
colors, typography, and content types (no source assets copied).

Exactly THREE React islands ship: `Navbar` (sticky bar with the
dark-mode toggle and the `lg:hidden` mobile drawer), `Hero` (the two-
slide carousel with prev/next controls, the "1 / 2" counter and the
6-second autoplay — genuine client behaviour) and `Booking` (the
appointment form whose submit swaps in the `role="status"`
confirmation). Everything else — About, Services, Team, Gallery,
Pricing, Testimony and the Footer chrome — is static `.astro`: the
reference wires no other behaviour (the card hovers are CSS), so
islanding those would ship JS the design does not need.

## Design reference (replication findings)

- **Original:** ColorLib "Camille" — free beauty salon website template
  (source link recorded in TEMPLATES.md only).
- **Primary reference:** the React recreation at
  `free-react-templates/apps/peony` — ported section-for-section (layout,
  copy, colors, fonts, responsive behaviour, anchor map).
- **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/camille/` + the TEMPLATES.md
  screenshot (`camille-free-template.jpg`).
- **Section order (1:1):**
  1. Navbar (island): "Peony." wordmark + nav (Home, About, Services,
     Gallery, Pricing, Contact) + "Book Now" pill → `#booking` (hidden
     below md) + dark-mode toggle + mobile drawer, sticky at the top.
  2. Hero (`#home`, island): slide 1 eyebrow "Peony Salon" / H1 "Get
     Pretty Look", slide 2 eyebrow "Natural Beauty" / H1 "Beauty Salon",
     shared copy, "Discover Now" CTA → `#about`, prev/next round buttons
     and the "n / 2" counter over a seeded 1600×900 photo at 40% opacity
     on the `bg-plum` band; autoplay every 6000 ms.
  3. About (`#about`): kicker "About Us", H2 "A World Class Beauty Salon
     Company", one paragraph, a gold rule, and four feature cards
     (Makeup / Hair Styling / Nails / Body Treatment — Brush, Scissors,
     Hand, Flower2 glyphs).
  4. Services (`#services`): kicker "Services", H2 "The beauty is not
     luxurious imagination", four numbered cards (01 Manicure &
     Pedicure, 02 Haircut & Coloring, 03 Professional Makeup, 04 Body
     Spa) on the `bg-paper` band, each with an "Explore" CTA → `#booking`.
  5. Booking (`#booking`, island): kicker "Booking", H2 "Make an
     Appointment" and the appointment form — Name (required), Email
     (required), Service select (Professional Makeup, Manicure
     Pedicure, Body Treatment, Haircut Coloring), Phone, Date, Time and
     a full-width submit; on submit the form is replaced by the
     confirmation in a `role="status"` region.
  6. Team (`#team`): kicker "Makeup Artist", H2 "Stylist", five member
     cards (Danica Lewis / Nicole Simon / Cloe Meyer / Rachel Clinton /
     Dave Buff) with initials avatars in rotating tints.
  7. Gallery (`#gallery`): kicker "Gallery", H2 "Working on a Salon",
     eight seeded 600×600 tiles labeled Makeup / Model with a CSS
     zoom-on-hover and a label bar.
  8. Pricing (`#pricing`): kicker "Pricing", H2 "Our Prices", four
     cards (Hair Style $50.00, Manicure Pedicure $34.50, Makeup $54.50,
     Body Treatment $89.50) with "/session", five feature rows each and
     a "Get Offer" CTA → `#booking`.
  9. Testimony (`#testimony`): kicker "Testimonial", H2 "Happy
     Customer", a Quote glyph, the blockquote and the figcaption "Jeff
     Nucci" on the `bg-paper` band.
  10. Footer (`#contact`): brand block ("Peony." wordmark → `#home` +
      blurb), "Information" (FAQs, Privacy, Terms Condition), "Links"
      (Home, About, Services, Work, Blog, Contact), "Have a
      Questions?" (203 Fake St. Mountain View, San Francisco, California,
      USA / +2 392 3929 210 / info@yourdomain.com) — then the © bar
      "© <year> Peony — Free React Template" (year resolved at build
      time) + the Component Dock credit.
- **Design tokens extracted from the React reference's `@theme` block**
  (which measured them from the reference stylesheet):
  - Brand color: **#f18c8e** (rose pink — buttons, accents) + hover
    **#d96a6c**.
  - Dark plum **#563b4c** (headings/text), light pink **#f7b9bb**
    (blush), section background **#f7f5f6** (paper), muted text
    **#6c757d** (mist).
  - Fonts: **"Pacifico"** for `--font-script` (wordmark, eyebrows,
    numerals), **"Playfair Display"** for `--font-display` (headings)
    and **"Work Sans"** for `--font-sans` (body), one Google Fonts link
    (`Pacifico` + `Playfair+Display:wght@400;500;600;700` +
    `Work+Sans:wght@300;400;500;600`).
  - Buttons: rose-pink filled, rounded-full, uppercase, letter-spaced.
- **Recreation decisions:** repo-standard Navbar island (site name
  "Peony", six section links, "Book Now" pill, TEXT `☾`/`☀` dark toggle
  with NO persistence, mobile drawer); two-slide Hero island carousel;
  about split with lucide geometries; numbered service cards; booking
  island form; team cards with initials avatars; gallery grid with
  seeded photo tiles; pricing cards; testimony band; footer with
  Information / Links / contact columns; all images picsum-seeded
  (`picsum.photos/seed/peony-N/w/h`); Google Fonts via `<link>`.

Peony lives in `apps/peony` and uses shared components from
`packages/ui` (cn()-resolved ButtonLink class sets for the static
"Explore" / "Get Offer" CTAs; the Navbar / Hero / Booking islands render
the real `ButtonLink` / `Button`).

## Design tokens

| Token       | Value            | Evidence in the reference                                            |
| ----------- | ---------------- | -------------------------------------------------------------------- |
| Brand       | `#f18c8e`        | rose-pink accents/buttons — React `@theme` (`--color-brand`)          |
| Brand dark  | `#d96a6c`        | button hover — React `@theme` (`--color-brand-dark`)                 |
| Plum        | `#563b4c`        | headings + dark bands + footer — React `@theme` (`--color-plum`)      |
| Blush       | `#f7b9bb`        | light pink accents — React `@theme` (`--color-blush`)                 |
| Paper       | `#f7f5f6`        | light section bands — React `@theme` (`--color-paper`)                |
| Mist        | `#6c757d`        | muted body text — React `@theme` (`--color-mist`)                     |

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar (React island, `client:load`)
with the site name "Peony", a "Home" link, section links, a "Book Now"
call to action, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Peony page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Peony" and a "Home" link
  pointing to the page root (`#home`)
- **AND** it SHALL show a "Book Now" link at `#booking` and a dark-mode
  toggle button
- **AND** it SHALL show the section links (Home, About, Services,
  Gallery, Pricing, Contact) in the desktop nav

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

The system SHALL render a full-width hero section (React island,
`client:load`) with a background photo, a level-1 headline, a
call-to-action, and a two-slide carousel with controls.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show the first slide's eyebrow "Peony Salon", the
  level-1 headline "Get Pretty Look" and the "Discover Now" link at
  `#about`
- **AND** it SHALL show prev / next buttons and the "1 / 2" counter

#### Scenario: Carousel controls

- **GIVEN** the hero is displayed
- **WHEN** the user presses the next button
- **THEN** the second slide SHALL show (eyebrow "Natural Beauty",
  headline "Beauty Salon") and the counter SHALL read "2 / 2"
- **AND** pressing next again SHALL wrap to the first slide, and the
  prev button SHALL move backwards

#### Scenario: Autoplay

- **GIVEN** the hero is mounted
- **WHEN** 6000 ms pass without interaction
- **THEN** the carousel SHALL advance one slide
- **AND** unmounting the hero SHALL clear the timer

### Requirement: About section

The system SHALL render an about section with a heading and four service
features.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the kicker "About Us" and the heading "A World
  Class Beauty Salon Company"
- **AND** it SHALL render four service features (Makeup, Hair Styling,
  Nails, Body Treatment) with icon glyphs and copy

### Requirement: Services section

The system SHALL render a services section with a heading and exactly
four numbered service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the kicker "Services" and the heading "The
  beauty is not luxurious imagination"
- **AND** it SHALL render four numbered service cards (01 Manicure &
  Pedicure, 02 Haircut & Coloring, 03 Professional Makeup, 04 Body Spa)
- **AND** each card SHALL show an "Explore" link at `#booking`

### Requirement: Booking band

The system SHALL render a booking band (React island, `client:load`)
with the heading "Make an Appointment" and a service selector form.

#### Scenario: Booking content

- **GIVEN** the page is rendered
- **WHEN** the booking band is displayed
- **THEN** it SHALL show the kicker "Booking" and the heading "Make an
  Appointment"
- **AND** it SHALL offer four selectable services (Professional Makeup,
  Manicure Pedicure, Body Treatment, Haircut Coloring)

#### Scenario: Form confirmation

- **GIVEN** the booking form is filled in
- **WHEN** the user submits the form
- **THEN** the form SHALL be replaced by a `role="status"` confirmation
  reading "Thank you — your appointment request has been received."

### Requirement: Stylist team

The system SHALL render a "Stylist" section with exactly five member
cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the stylist section is displayed
- **THEN** it SHALL show the kicker "Makeup Artist" and the heading
  "Stylist"
- **AND** it SHALL render five member cards (Danica Lewis, Nicole Simon,
  Cloe Meyer, Rachel Clinton, Dave Buff) with roles and initials
  avatars

### Requirement: Gallery

The system SHALL render a gallery section with the heading "Working on
a Salon" and exactly eight photo tiles.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the kicker "Gallery" and the heading "Working
  on a Salon"
- **AND** it SHALL render eight seeded photo tiles labeled Makeup /
  Model

### Requirement: Pricing

The system SHALL render an "Our Prices" section with exactly four
pricing cards, each with a price and a feature list.

#### Scenario: Pricing cards

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the kicker "Pricing" and the heading "Our
  Prices"
- **AND** it SHALL render four pricing cards (Hair Style $50.00,
  Manicure Pedicure $34.50, Makeup $54.50, Body Treatment $89.50) with
  "/session", five features each and a "Get Offer" link at `#booking`

### Requirement: Testimony band

The system SHALL render a "Happy Customer" testimony band.

#### Scenario: Testimony content

- **GIVEN** the page is rendered
- **WHEN** the testimony band is displayed
- **THEN** it SHALL show the kicker "Testimonial" and the heading
  "Happy Customer"
- **AND** it SHALL show a Quote glyph, the blockquote and the figcaption
  "Jeff Nucci"

### Requirement: Footer

The system SHALL render a footer with the site name, link columns, and
contact details.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show the site name "Peony" at `#home`
- **AND** it SHALL show the link columns (Information: FAQs, Privacy,
  Terms Condition; Links: Home, About, Services, Work, Blog, Contact)
- **AND** it SHALL show contact details ("203 Fake St. Mountain View,
  San Francisco, California, USA", "+2 392 3929 210",
  "info@yourdomain.com") and the © bar "© <year> Peony — Free React
  Template"

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main
and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Peony page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  the eight bands in the main landmark, and the Footer in the
  contentinfo landmark, in the reference's order
- **AND** the document title SHALL be "Peony — Beauty Salon Template"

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
under `apps/peony/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/peony/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — site name "Peony", Home link, section links, Book Now CTA, dark-mode toggle, mobile drawer (island)
- [x] Welcome hero — eyebrow "Peony Salon", h1 "Get Pretty Look", Discover Now CTA, prev/next controls, counter, 6 s autoplay (island)
- [x] About section — heading "A World Class Beauty Salon Company" with four service features
- [x] Services section — heading "The beauty is not luxurious imagination" with four numbered cards + Explore links
- [x] Booking band — heading "Make an Appointment" with the four-service select and the submit confirmation (island)
- [x] Stylist team — heading "Stylist" with five member cards
- [x] Gallery — heading "Working on a Salon" with eight photo tiles
- [x] Pricing — heading "Our Prices" with four pricing cards
- [x] Testimony band — heading "Happy Customer" with the Quote glyph and Jeff Nucci
- [x] Footer — site name "Peony", Information / Links columns, contact details, © bar
