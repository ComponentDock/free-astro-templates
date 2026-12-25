# Template: Terra (Beauty & Spa Wellness Landing)

## Purpose

Terra is a single-page beauty & spa wellness template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Kayelux" design (see TEMPLATES.md), built under the monorepo stack: Astro
(static output) + Tailwind CSS 4 + TypeScript, with React islands only where
the design needs behaviour.

The original is a terracotta-accented spa page: a hero ("Beauty & Spa
Wellness"), a "Beauty Anywhere Anytime" intro, a services grid (Beauty
Massage, Facial Therapy, Skin Care, Parlor & Beauty, Eye Shadow, Relaxation
Room, MakeUp, Aroma Therapy), a featured-services band (Massage, Tea
Therapy, Hand & Foot Spa, Body Treatments, Facials, Waxing), a stats band,
an expert team (Kaye Bruce, Lanie William, Catherine Smith, Sonya Lopez), a
pricing section ("Get Our Package Pricing"), an appointment band ("Make An
Appointment"), a testimony band ("What Customers Saying"), a blog row
("Recent From Blog": Tips for Perfect Makeup), and a footer with Services /
Recent Posts / "Have a Questions?". Terra recreates that structure
section-for-section with matching layout, colors, typography, and content
types (no source assets copied).

## Design reference (replication findings)

- **Original:** free beauty & spa website template "Kayelux"
  (source: https://colorlib.com/wp/template/kayelux/). Recreated under the
  NEW name **Terra** (`apps/terra`, package `@free-astro-templates/terra`).
- **Primary reference:** the React pipeline's finished `apps/terra`
  (Vite + React 19) — ported section-for-section into `.astro` components,
  with the three behaviours (navbar chrome, appointment form, testimony
  slider) kept as React islands.
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/kayelux/`
  - stylesheet `css/style.css` (Bootstrap 5 base + custom theme); the
    TEMPLATES.md screenshot (`kayelux-colorlib-template.jpg`) confirms the
    visual design (light sections, terracotta accents).
- **Section order (1:1):**
  1. Navbar: logo + nav (Home, About, Gallery, Services, Pricing, Blog,
     Contact) + three social marks + dark-mode toggle.
  2. Hero (`#home`): "Beauty & Spa Wellness" + seeded photo +
     "Make An Appointment" button.
  3. Intro (`#about`): "Beauty Anywhere Anytime" + two CTAs.
  4. Services (`#services`): "Our Beauty & Spa Services" + 8 icon cards.
  5. Featured (`#featured`): "Discover the Best Beauty Salon Center" + 6
     featured services on the dark ink band.
  6. Stats (`aria-label="Our numbers"`): 60 / 9,200 / 5,800 / 100.
  7. Team (`#team`): "Our Expert Makeup & Beautician Artist" + 4 members.
  8. Gallery (`#gallery`): four "Beauty & Massage" photo tiles.
  9. Pricing (`#pricing`): "Get Our Package Pricing" + 3 "Get Started"
     cards (Basic $49 / Standard $79 / Premium $109).
  10. Appointment (`#contact`): "Make An Appointment" + booking form.
  11. Testimony (`aria-label="What Customers Saying"`): 3-testimonial
      slider with prev/next wrap.
  12. Blog (`#blog`): "Recent From Blog" + 3 post cards.
  13. Footer: brand + Services / Recent Posts / "Have a Questions?" +
      © bar + Component Dock credit.
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#e95b3a** (terracotta — accents, buttons, headings) with
    deep **#d14a2c**, dark text **#212529** / **#111111**, light blush
    **#f8ebe6** section backgrounds, muted **#6c757d**.
  - Font: **"Prata"** (serif — headings) + **"Poppins"** (sans — body) via
    Google Fonts.
  - Buttons: terracotta filled primary + outline variant.
- **Astro split (islands policy):** exactly THREE React islands ship —
  `Navbar` (dark-mode toggle + mobile drawer, `client:load`),
  `Appointment` (the booking form's submit → success swap, `client:load`)
  and `Testimony` (the 3-slide prev/next slider, `client:load`). Hero,
  Intro, Services, Featured, Stats, Team, Gallery, Pricing, Blog and the
  Footer are static `.astro` components: the reference wires no behaviour in
  them, so islanding them would ship JS the design does not need.

Terra lives in `apps/terra` and uses shared code from `packages/ui` (cn for
the island class merges, shared `tokens.css` imported by the app's
`global.css`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Terra", the
original nav links, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Terra page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Terra" and a "Home" link
- **AND** the navbar SHALL show the nav links "About", "Gallery", "Services", "Pricing", "Blog" and "Contact"
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user presses the mobile menu button
- **THEN** the nav links SHALL be reachable in the mobile menu
- **AND** pressing a menu link SHALL close the menu

### Requirement: Welcome hero

The system SHALL render a hero section with a level-1 headline and a
call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show a level-1 headline "Beauty & Spa Wellness"
- **AND** it SHALL show a "Make An Appointment" button

### Requirement: Intro

The system SHALL render an intro section titled "Beauty Anywhere Anytime".

#### Scenario: Intro content

- **GIVEN** the page is rendered
- **WHEN** the intro section is displayed
- **THEN** it SHALL show the heading "Beauty Anywhere Anytime"
- **AND** it SHALL show "Our Services" and "Make An Appointment" buttons

### Requirement: Services

The system SHALL render an "Our Beauty & Spa Services" section with at least
eight icon cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Beauty & Spa Services"
- **AND** it SHALL render eight icon cards (Beauty Massage, Facial Therapy, Skin Care, Parlor & Beauty, Eye Shadow, Relaxation Room, MakeUp, Aroma Therapy)

### Requirement: Featured services

The system SHALL render a featured services band with at least six items.

#### Scenario: Featured band

- **GIVEN** the page is rendered
- **WHEN** the featured services band is displayed
- **THEN** it SHALL show the heading "Discover the Best Beauty Salon Center"
- **AND** it SHALL render six featured services (Massage, Tea Therapy, Hand & Foot Spa, Body Treatments, Facials, Waxing)

### Requirement: Stats band

The system SHALL render a statistics band with four figures.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the values 60, 9,200, 5,800 and 100
- **AND** it SHALL label them Beauticians, Happy Customers, Treatments Done and Awards Won

### Requirement: Expert team

The system SHALL render an "Our Expert Makeup & Beautician Artist" section
with at least four member cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Our Expert Makeup & Beautician Artist"
- **AND** it SHALL render at least four member cards (Kaye Bruce, Lanie William, Catherine Smith, Sonya Lopez)

### Requirement: Gallery

The system SHALL render a gallery section with photo tiles.

#### Scenario: Gallery tiles

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the heading "Beauty & Massage"
- **AND** it SHALL render at least four photo tiles

### Requirement: Pricing

The system SHALL render a "Get Our Package Pricing" section with pricing
cards.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Get Our Package Pricing"
- **AND** it SHALL render pricing cards with "Get Started" buttons

### Requirement: Appointment band

The system SHALL render a "Make An Appointment" band with a booking form.

#### Scenario: Appointment content

- **GIVEN** the page is rendered
- **WHEN** the appointment band is displayed
- **THEN** it SHALL show the heading "Make An Appointment"
- **AND** it SHALL show a form with name, email, subject and message fields

#### Scenario: Form submission

- **GIVEN** the appointment form is filled in
- **WHEN** the user submits the form
- **THEN** the form SHALL be replaced by a success message

### Requirement: Testimony band

The system SHALL render a "What Customers Saying" testimony band with a
slider.

#### Scenario: Testimony content

- **GIVEN** the page is rendered
- **WHEN** the testimony band is displayed
- **THEN** it SHALL show the heading "What Customers Saying"
- **AND** it SHALL show the first testimonial (Elizabeth Anderson)

#### Scenario: Testimony slider

- **GIVEN** the testimony band is rendered
- **WHEN** the user presses the previous / next control
- **THEN** the visible testimonial SHALL change, wrapping around the set

### Requirement: Blog posts

The system SHALL render a "Recent From Blog" section with at least three post
cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Recent From Blog"
- **AND** it SHALL render at least three post cards ("Tips for Perfect Makeup")

### Requirement: Footer

The system SHALL render a footer with the site name and link columns.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Terra"
- **AND** it SHALL show link columns (Services, Recent Posts, Have a Questions?)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (README rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/terra/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/terra/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Terra", a "Home" link and a dark-mode toggle
- [x] Welcome hero — it SHALL show a level-1 headline "Beauty & Spa Wellness"
- [x] Intro — it SHALL show the heading "Beauty Anywhere Anytime"
- [x] Services — it SHALL show the heading "Our Beauty & Spa Services"
- [x] Featured services — it SHALL show the heading "Discover the Best Beauty Salon Center"
- [x] Stats band — it SHALL show the values 60, 9,200, 5,800 and 100
- [x] Expert team — it SHALL show the heading "Our Expert Makeup & Beautician Artist"
- [x] Gallery — it SHALL show the heading "Beauty & Massage"
- [x] Pricing — it SHALL show the heading "Get Our Package Pricing"
- [x] Appointment band — it SHALL show the heading "Make An Appointment"
- [x] Testimony band — it SHALL show the heading "What Customers Saying"
- [x] Blog posts — it SHALL show the heading "Recent From Blog"
- [x] Footer — it SHALL show the site name "Terra"
