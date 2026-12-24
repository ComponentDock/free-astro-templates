# Template: Vitalis (Medical & Cosmetic Surgery Landing)

## Purpose

Vitalis is a single-page medical / cosmetic surgery landing template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Aesthetic" design (see TEMPLATES.md), built under the monorepo stack:
Astro static output + Tailwind CSS 4 + TypeScript, with React islands only
where the design needs behaviour.

The original is a clinic page with teal accents over a mostly light canvas
with near-black bands: a photo hero ("Take the world's best quality
Treatment" + "Contact us" CTA over a dark photo), a "Consultation" split
band (welcome copy + inert circular play button on the left, a white
appointment card with a four-field form on the right), an "Offer for you"
choose-us row (Advanced equipment, Qualified doctors, Certified services,
Emergency care), a dark photo "Offer for you" services band (four
procedure cards with photos), an "Our Expert Doctors" team row (Caroline
Grant, Dr. Maria Angel, Nathan Mullins), a "Skin care tips" blog row (three
posts) and a dark footer with Subscribe / Company / Quick links / Contact
Us widgets. Vitalis recreates that structure section-for-section with
matching layout, colors, typography, and content types (no source assets
copied).

Exactly THREE React islands ship: `Navbar` (sticky bar with the dark-mode
toggle and the `lg:hidden` mobile drawer — genuine client behaviour),
`ConsultationForm` (the appointment form's submit → success swap) and
`NewsletterForm` (the footer subscribe form's submit → confirmation swap).
Everything else — Hero, Consultation shell, ChooseUs, Services, Team, Blog
and the Footer chrome — is static `.astro`: the reference wires no other
behaviour (the play button is inert, the card hovers and photo zooms are
CSS), so islanding those would ship JS the design does not need.

## Design reference (replication findings)

- **Original:** free "Aesthetic" design — medical & cosmetic surgery
  website template (source link recorded in TEMPLATES.md only).
- **Primary reference:** the React recreation at
  `free-react-templates/apps/vitalis` — ported section-for-section (layout,
  copy, colors, fonts, responsive behaviour, anchor map).
- **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/aesthetic/` + the TEMPLATES.md
  screenshot (`aesthetic-free-template.jpg`).
- **Section order (1:1):**
  1. Header (island): "Vitalis." wordmark + nav (Home, About, Services,
     Doctors, Blog, Contact) + "Appointment" pill → `#contact` (hidden
     below md) + dark-mode toggle + mobile drawer, sticky over the hero.
  2. Hero (`#home`): kicker "Medical & Cosmetic Surgery", H1 "Take the
     world's best quality Treatment", "Contact us" CTA → `#contact`, a
     seeded 1600×900 photo at 50% opacity behind the band.
  3. Consultation (`#about`, `aria-label="Consultation"`): left column —
     kicker "Welcome to Vitalis", H2 "Consultation", "Find Best Doctors
     With VITALIS", copy, an inert circular "Play video" button (Play
     glyph) + "Watch how we work — a tour of our clinic"; right column —
     a white card wrapping the appointment-form island (Name / Phone /
     Email / Service select with a Calendar glyph, "Book appointment"
     submit → `role="status"` "Thank you!" success swap).
  4. Choose us (`aria-label="Why choose us"`): kicker "Why choose us", H2
     "Offer for you", four feature roundels (Stethoscope / Award /
     ShieldCheck / HeartPulse): Advanced equipment, Qualified doctors,
     Certified services, Emergency care.
  5. Services (`#services`): dark band over a seeded 1600×700 photo at 20%
     opacity — kicker "Our services", H2 "Offer for you", blurb, four
     procedure cards with seeded 600×400 photos (Body procedures, Facial
     Procedures, Breast procedures, Skin care & Beauty) with CSS zoom.
  6. Team (`#doctors`): kicker "Our Team", H2 "Our Expert Doctors", three
     doctor cards (Caroline Grant, Dr. Maria Angel, Nathan Mullins —
     "Plastic surgeon") with seeded 400×400 portraits.
  7. Blog (`#blog`): kicker "From the blog", H2 "Skin care tips", three
     post cards (seeded 600×400 photos, User + CalendarDays meta glyphs,
     "John Doe" / "Dec 06, 2030") + "View all news" CTA → `#blog`.
  8. Footer (`#contact`): four columns — "Vitalis." wordmark → `#home` +
     Subscribe heading + blurb + the newsletter island; Company ×5 →
     `#home`; Quick links ×5 → `#services`; Contact Us (MapPin / Phone /
     Mail rows) + three social marks (GitHub, X, LinkedIn) → `#home`; ©
     bar "© <year> Vitalis Clinic. All rights reserved." (year resolved
     at build time) + the Component Dock credit.
- **Design tokens extracted from the React reference's `@theme` block**
  (which measured them from the reference stylesheet):
  - Brand color: **#13a2b7** (teal — accents, buttons) + hover
    **#0d7f91**.
  - Brown **#785028** (secondary), dark bands **#111111** (ink) /
    **#000000** (ink-dark), light section bg **#f8f9fa** (paper), muted
    text **#666666** (mist).
  - Fonts: **"Poppins"** for both `--font-sans` and `--font-display`
    (body + headings) via one Google Fonts link
    (`Poppins:wght@300;400;500;600;700`).
  - Buttons: teal filled, rounded, uppercase, letter-spaced.
- **Recreation decisions:** repo-standard Navbar island (site name
  "Vitalis", six section links, TEXT `☾`/`☀` dark toggle with NO
  persistence, mobile drawer); hero = seeded picsum photo with headline +
  CTA; consultation split band with an inert play button and the
  appointment-form island; choose-us roundels with lucide geometries;
  dark photo services band with photo cards; doctor cards with seeded
  portraits; blog cards with seeded photos and meta glyphs; footer widget
  columns with the newsletter island and brand social marks; all images
  picsum-seeded (`picsum.photos/seed/vitalis-N/w/h`); Google Fonts via
  `<link>`.

Vitalis lives in `apps/vitalis` and uses shared components from
`packages/ui` (cn()-resolved ButtonLink class sets for the static pill
CTAs; the islands render the real `Button`/`ButtonLink`).

## Design tokens

| Token      | Value                 | Evidence in the reference                                                 |
| ---------- | --------------------- | ------------------------------------------------------------------------- |
| Brand      | `#13a2b7`             | accents/buttons — React `@theme` (`--color-brand`)                        |
| Brand dark | `#0d7f91`             | button hover — React `@theme` (`--color-brand-dark`)                      |
| Brown      | `#785028`             | secondary — React `@theme` (`--color-brown`)                              |
| Ink        | `#111111` / `#000000` | dark bands + footer — React `@theme` (`--color-ink` / `--color-ink-dark`) |
| Paper      | `#f8f9fa`             | light section bands — React `@theme` (`--color-paper`)                    |
| Mist       | `#666666`             | muted body text — React `@theme` (`--color-mist`)                         |

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar (React island, `client:load`)
with the site name "Vitalis", the section links, an "Appointment" call to
action, a dark-mode toggle button, and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Vitalis page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Vitalis" pointing at
  `#home` and links Home / About / Services / Doctors / Blog / Contact at
  their section anchors
- **AND** it SHALL show an "Appointment" link at `#contact` and a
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
level-1 headline and a call-to-action.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the kicker "Medical & Cosmetic Surgery", the
  level-1 headline "Take the world's best quality Treatment" and a
  "Contact us" link at `#contact`
- **AND** it SHALL show a seeded photo behind the band

### Requirement: Consultation

The system SHALL render a "Consultation" split band with welcome copy, an
inert play button and an appointment form.

#### Scenario: Consultation copy

- **GIVEN** the page is rendered
- **WHEN** the consultation band is displayed
- **THEN** it SHALL show the kicker "Welcome to Vitalis", the heading
  "Consultation", the line "Find Best Doctors With VITALIS" and the
  "30 Years of experience in Cosmetic Surgery" copy
- **AND** it SHALL show a circular play button labelled "Play video"
  (inert — the reference wires no handler)

#### Scenario: Appointment form

- **GIVEN** the consultation band is displayed
- **WHEN** the form is rendered
- **THEN** it SHALL be a form labelled "Appointment form" with Name,
  Phone, Email and Service fields and a "Book appointment" submit
- **WHEN** the form is submitted
- **THEN** it SHALL be replaced by a `role="status"` confirmation reading
  "Thank you!"

### Requirement: Choose us

The system SHALL render an "Offer for you" choose-us row with exactly four
feature roundels.

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the choose-us band is displayed
- **THEN** it SHALL show the kicker "Why choose us", the heading "Offer
  for you" and four features (Advanced equipment, Qualified doctors,
  Certified services, Emergency care) with icons and copy

### Requirement: Services

The system SHALL render a dark photo services band with exactly four
procedure cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services band is displayed
- **THEN** it SHALL show the kicker "Our services", the heading "Offer
  for you" and the blurb
- **AND** it SHALL render four procedure cards (Body procedures, Facial
  Procedures, Breast procedures, Skin care & Beauty) with seeded photos

### Requirement: Doctors

The system SHALL render an "Our Expert Doctors" section with exactly
three doctor cards.

#### Scenario: Doctor cards

- **GIVEN** the page is rendered
- **WHEN** the doctors section is displayed
- **THEN** it SHALL show the heading "Our Expert Doctors" and three
  doctors (Caroline Grant, Dr. Maria Angel, Nathan Mullins) with the role
  "Plastic surgeon" and seeded portraits

### Requirement: Blog

The system SHALL render a "Skin care tips" section with exactly three
post cards and a call to action.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the kicker "From the blog", the heading "Skin
  care tips" and three post cards with photos, "John Doe" and "Dec 06,
  2030" meta lines
- **AND** it SHALL show a "View all news" link at `#blog`

### Requirement: Footer

The system SHALL render a footer with widget columns, a newsletter form
and social links.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show the "Vitalis." wordmark at `#home` and the
  columns (Subscribe, Company, Quick links, Contact Us)
- **AND** the Subscribe column SHALL show a form whose submit swaps it
  for a `role="status"` confirmation "Thank you for subscribing!"
- **AND** it SHALL show the contact rows (Los Angeles Gournadi, 1230
  Bariasl / 1-677-124-44227 / Support@gmail.com), three social links
  (GitHub, X, LinkedIn) and the © bar "© <year> Vitalis Clinic. All
  rights reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main
and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Vitalis page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the
  six bands in the main landmark, and the Footer in the contentinfo
  landmark, in the reference's order
- **AND** the document title SHALL be "Vitalis — Medical & Cosmetic
  Surgery Template"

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
under `apps/vitalis/` may contain the source site's name, its domain, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/vitalis/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — site name "Vitalis", six section links, Appointment CTA, dark-mode toggle, mobile drawer (island)
- [x] Hero — kicker "Medical & Cosmetic Surgery", h1 "Take the world's best quality Treatment", Contact us CTA, seeded photo
- [x] Consultation — welcome copy, inert "Play video" button, appointment-form island with Name / Phone / Email / Service
- [x] Choose us — kicker "Why choose us" + h2 "Offer for you" + four feature roundels
- [x] Services — dark photo band + h2 "Offer for you" + four procedure cards with seeded photos
- [x] Doctors — h2 "Our Expert Doctors" + three doctor cards with seeded portraits
- [x] Blog — h2 "Skin care tips" + three post cards + View all news CTA
- [x] Footer — wordmark, Subscribe (island) / Company / Quick links / Contact Us columns, three socials, © bar
- [x] Page composition — banner / main / contentinfo landmarks in reference order, title "Vitalis — Medical & Cosmetic Surgery Template"
