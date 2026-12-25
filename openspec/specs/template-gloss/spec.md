# Template: Gloss (Makeup Artist Portfolio)

## Purpose

Gloss is a single-page makeup-artist portfolio template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Makeup Artist" design (see TEMPLATES.md), built under the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript, with React islands only
where the design needs behaviour.

The original is a dark maroon makeup-artist page: a header with logo + nav
(Home, About, Services, Shop, Blog, Contact) + social icons + "Get a Quote",
a hero ("Make your face the center of attention."), a "Professional makeup"
about section with four service types and prices (Daily makeup From $20.0,
Wedding makeup From $50.0, Event makeup From $30.0, Creative Makeup From
$70.0), a dark testimonials band with two client cards (Danielle Benton,
Dani Alves — Blogger/Client), a "Latest projects" gallery of "Brown hair
wave" tiles, a "Makeup artist tips" blog row (3 posts by Rosie Chapman, Jun
15 2020), a "Beauty products" shop grid ("Palettes" category, Leather
shopper bag $49.00, Add to Cart / Keep an eye / Love this actions), a "Book
online for 20% discount" CTA with a "Get a quote" booking form (Name,
Number phone, Email, Choose services, Your message, Book services), and a
footer with Address / Phone / Email and "Follow us on @gloss". Gloss
recreates that structure section-for-section with matching layout, colors,
typography, and content types (no source assets copied).

## Design reference (replication findings)

- **Original:** free makeup artist website template "Makeup Artist"
  (source: https://colorlib.com/wp/template/makeupartist/). Recreated under
  the NEW name **Gloss** (`apps/gloss`, package
  `@free-astro-templates/gloss`).
- **Primary reference:** the React pipeline's finished `apps/gloss`
  (Vite + React 19) — ported section-for-section into `.astro` components,
  with the two behaviours (navbar chrome, booking form) kept as React
  islands.
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/makeupartist/`
  - stylesheet `css/style.css`; the TEMPLATES.md screenshot
    (`makeupartist-colorlib-template.jpg`) confirms the visual design (dark
    maroon + pink accents).
- **Section order (1:1):**
  1. Navbar: logo + nav (Home, About, Services, Shop, Blog, Contact) +
     three social marks + dark-mode toggle + hamburger drawer.
  2. Hero (`#home`): "Make your face the center of attention." + intro +
     "Contact us" pill + seeded 560×640 photo.
  3. About (`#about`): "Best makeup services" / "Professional makeup" + 4
     service cards with prices.
  4. Services (`#services`): "Client love" / "What clients say about my
     work" + 2 client cards on the dark ink band.
  5. Projects: "Portfolio" / "Latest projects" + 7 "Brown hair wave" photo
     tiles (the seventh spans two columns on sm).
  6. Blog (`#blog`): "From the blog" / "Makeup artist tips" + 3 post cards
     (Rosie Chapman, Jun 15, 2020).
  7. Shop (`#shop`): "Shop the collection" / "Beauty products" + 4 product
     tiles with hover actions (Add to Cart / Keep an eye / Love this) +
     "View all products" pill.
  8. CTA (`#contact`): "Limited time offer" / "Book online for 20% discount"
     + the "Get a quote" booking form.
  9. Footer: brand + blurb + social marks / Contact rows / "Follow us on
     @gloss" + © bar + Component Dock credit.
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#e65783** (pink — accents, buttons, headings) on dark
    maroon **#200204** / **#111111** backgrounds; light **#f8f2f2**
    sections; muted **#888888**; soft pink **#fceef3**; deep pink
    **#cf3f6d**.
  - Font: **"Spartan"** (sans — headings/body) + **"Playfair Display"**
    (display, standing in for the reference's non-Google display face) via
    Google Fonts.
  - Buttons: pink filled primary, pill (`rounded-full`), uppercase with
    letter-spacing; outline variant for "View all products".
- **Astro split (islands policy):** exactly TWO React islands ship —
  `Navbar` (dark-mode toggle + mobile drawer, `client:load`) and
  `BookingForm` (the booking form's submit → success swap, `client:load`).
  Hero, About, Services, Projects, Blog, Shop, the CTA shell and the Footer
  are static `.astro` components: the reference wires no behaviour in them,
  so islanding them would ship JS the design does not need.

Gloss lives in `apps/gloss` and uses shared code from `packages/ui` (cn for
the island class merges, shared `tokens.css` imported by the app's
`global.css`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Gloss", the
original nav links, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Gloss page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Gloss" and a "Home" link
- **AND** the navbar SHALL show the nav links "About", "Services", "Shop",
  "Blog" and "Contact"
- **AND** the navbar SHALL show three social marks (Twitter, Facebook,
  Instagram) and a dark-mode toggle button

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
- **THEN** it SHALL show the headline "Make your face the center of
  attention."
- **AND** it SHALL show a "Contact us" button

### Requirement: Professional makeup

The system SHALL render a "Professional makeup" section with four service
types and their prices.

#### Scenario: Service types

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "Professional makeup"
- **AND** it SHALL render four service types (Daily makeup, Wedding makeup,
  Event makeup, Creative Makeup) with their "From $" prices

### Requirement: Client cards

The system SHALL render a services band with at least two client cards.

#### Scenario: Client content

- **GIVEN** the page is rendered
- **WHEN** the services band is displayed
- **THEN** it SHALL show the heading "What clients say about my work"
- **AND** it SHALL render at least two client cards (Danielle Benton, Dani
  Alves)

### Requirement: Latest projects

The system SHALL render a "Latest projects" gallery with at least six photo
tiles.

#### Scenario: Projects gallery

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL show the heading "Latest projects"
- **AND** it SHALL render at least six "Brown hair wave" project tiles

### Requirement: Makeup artist tips

The system SHALL render a "Makeup artist tips" section with at least three
post cards.

#### Scenario: Tips content

- **GIVEN** the page is rendered
- **WHEN** the tips section is displayed
- **THEN** it SHALL show the heading "Makeup artist tips"
- **AND** it SHALL render at least three post cards (Rosie Chapman, Jun 15,
  2020)

### Requirement: Beauty products

The system SHALL render a "Beauty products" section with at least four
product tiles and a "View all products" button.

#### Scenario: Product grid

- **GIVEN** the page is rendered
- **WHEN** the beauty products section is displayed
- **THEN** it SHALL show the heading "Beauty products"
- **AND** it SHALL render at least four product tiles (Leather shopper bag
  $49.00, Palettes category) with the three hover action buttons
- **AND** it SHALL show a "View all products" button

### Requirement: Discount CTA

The system SHALL render a discount CTA band with a booking form.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL show the discount offer "Book online for 20% discount"
- **AND** it SHALL show a "Get a quote" heading
- **AND** it SHALL show a form with Name, Number phone, Email, Choose
  services and Your message fields and a "Book services" submit button

#### Scenario: Form submission

- **GIVEN** the booking form is filled in
- **WHEN** the user submits the form
- **THEN** the form SHALL be replaced by a `role="status"` thank-you message

### Requirement: Footer

The system SHALL render a footer with contact details and a social handle.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show contact details (Address, Phone, Email)
- **AND** it SHALL show a social handle ("Follow us on @gloss")

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (README rule 5). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/gloss/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/gloss/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Gloss", a "Home" link, the nav links and a dark-mode toggle
- [x] Welcome hero — it SHALL show the headline "Make your face the center of attention."
- [x] Professional makeup — it SHALL show the heading "Professional makeup" and four service types
- [x] Client cards — it SHALL render at least two client cards (Danielle Benton, Dani Alves)
- [x] Latest projects — it SHALL show the heading "Latest projects"
- [x] Makeup artist tips — it SHALL show the heading "Makeup artist tips"
- [x] Beauty products — it SHALL show the heading "Beauty products" and a "View all products" button
- [x] Discount CTA — it SHALL show "Book online for 20% discount", a "Get a quote" form and a "Book services" button
- [x] Footer — it SHALL show contact details (Address, Phone, Email) and "Follow us on @gloss"
