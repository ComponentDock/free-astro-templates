# Template: Bastion (Architecture Template)

## Purpose

Bastion is a single-page architecture landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Tough" website template (see TEMPLATES.md), built under a different
name with the monorepo stack: Astro (static output) + Tailwind CSS 4 +
TypeScript, with React islands only where the design needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Tough" — architecture template
  (source: https://colorlib.com/wp/template/tough/).
- **Preview URL analyzed:** https://preview.colorlib.com/theme/tough/
  (HTTP 200, 36 KB rendered DOM + `css/style.css` extracted 2026-08-08).
  The TEMPLATES.md screenshot (`tough-free-template.jpg`, 1200×946) shows
  the older slider layout; the LIVE DOM is the authoritative reference
  (per docs/replication.md).
- **Primary reference for this port:** the React recreation at
  `/root/free-react-templates/apps/bastion` — it already implemented the
  design faithfully, so this app ports it section-for-section.
- **Section order (1:1):**
  1. Navbar (React island): "Bastion" wordmark (mint "B" tile) + numbered
     links (01 Home, 02 About, 03 Services, 04 Pricing, 05 Portfolio,
     06 Blog, 07 Contact) + Moon/Sun dark-mode toggle + hamburger menu.
  2. Hero (React island): `home-slider` carousel with FOUR slides —
     `#01 Exterior Building`, `#02 American Building`,
     `#03 Louie's Residences`, `#04 Business Building` — dark image
     backgrounds with light overlay text, dot indicators and
     prev/next controls.
  3. Counter band (static): 4 stats (Finished Projects, Happy Customers,
     Working Hours, Cups of Coffee) + "Explore Further" CTA over a photo.
  4. Services (static): heading "Services" + FOUR cards (Interior Design,
     Concept Design, Residential Design, Hospitality Design) with icon
     tiles and "Learn More" links.
  5. Quote CTA band (static): "Get started" heading + "Request a quote"
     button on a dark background.
  6. Portfolio (static): heading "Portfolio" + intro blurb + EIGHT work
     items (Residence Work 01–08) in a grid.
  7. Testimonials (static): "Clients Says" + testimonial cards (Dennis
     Green / Architect, Sarah Mitchell / Interior Designer, James Carter
     / Retail Owner) with quotes.
  8. Pricing (static): three plans (Basic Plan, Standard Plan, Premium
     Plan) each with "$29 per month" and a "Get started" CTA (Premium:
     "Request a quote"); the Standard plan is featured (mint ring).
  9. Footer (static): "Contact Us" + email link + Quick Links nav +
     copyright line + Component Dock credit.
- **Design tokens extracted from `css/style.css`:**
  - Primary **mint green `#53d397`** / `#79efb4` (buttons, accents, hover).
  - Dark **`#1b212c`** (hero/footer backgrounds); `#4a5562` secondary.
  - Light `#f8f9fa` (section backgrounds); white cards.
  - Font: **"Montserrat"** (Google Fonts, 22 refs in style.css).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/bastion-<n>/<w>/<h>`); icons → lucide geometries
  inlined as SVG (house-plans → DraftingCompass, ideas → Lightbulb,
  modern-house → Home, skyline → Building2); Montserrat via Google Fonts
  `<link>`; mint primary in `@theme static`; repo-standard dark-mode
  toggle + Footer chrome. No source assets copied.

Bastion lives in `apps/bastion`. Interactive behaviour ships as exactly
**two React islands** (`Navbar` — dark flip + hamburger + mobile menu;
`HeroSlider` — 4-slide carousel with dots and prev/next); every other
band is static `.astro` markup importing nothing but markup. Islands may
use shared React components from `packages/ui` (`ButtonLink`, `cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Bastion",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Bastion page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Bastion" and links to Home, About, Services, Pricing, Portfolio, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the menu button
- **THEN** a mobile menu SHALL open with the same section links
- **AND** the user SHALL be able to close it

### Requirement: Hero slider

The system SHALL render a hero carousel with four slides and navigation
controls.

#### Scenario: Hero slides

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show slide 1 with the label "#01 Exterior Building"
- **AND** the slides SHALL advance to "#02 American Building", "#03 Louie's Residences", and "#04 Business Building" via next/dot controls

#### Scenario: Hero controls

- **GIVEN** the hero slider is displayed
- **WHEN** the user presses the next button or a dot
- **THEN** the visible slide SHALL change to the selected one

### Requirement: Counter band

The system SHALL render a stats band with four counters and an "Explore
Further" call to action.

#### Scenario: Counter content

- **GIVEN** the page is rendered
- **WHEN** the counter section is displayed
- **THEN** it SHALL show the labels Finished Projects, Happy Customers, Working Hours, and Cups of Coffee
- **AND** it SHALL show an "Explore Further" button

### Requirement: Services section

The system SHALL render a services section with a heading and four service
cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Services"
- **AND** it SHALL show four service cards titled Interior Design, Concept Design, Residential Design, and Hospitality Design
- **AND** each card SHALL have a "Learn More" link

### Requirement: Quote call to action

The system SHALL render a quote band with a heading and a "Request a quote"
button.

#### Scenario: Quote content

- **GIVEN** the page is rendered
- **WHEN** the quote section is displayed
- **THEN** it SHALL show the heading "Get started"
- **AND** it SHALL show a "Request a quote" button

### Requirement: Portfolio section

The system SHALL render a portfolio section with a heading and eight work
items.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL contain a heading "Portfolio"
- **AND** it SHALL show eight work items (Residence Work 01–08)

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and client
quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Clients Says"
- **AND** it SHALL show at least one testimonial with an author name and role

### Requirement: Pricing section

The system SHALL render a pricing section with three plans.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show three plans: Basic Plan, Standard Plan, and Premium Plan
- **AND** each plan SHALL show a monthly price and a "Get started" button

### Requirement: Footer

The system SHALL render a footer with contact info, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a "Contact Us" heading, an email link, and a copyright line
- **AND** it SHALL show social links (X, Facebook, LinkedIn, Instagram)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Bastion page is built
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Bastion — Architecture Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/bastion/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/bastion/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Bastion" and links to Home, About, Services, Pricing, Portfolio, Blog, and Contact
- [x] Hero slider — it SHALL show slide 1 with the label "#01 Exterior Building"
- [x] Counter band — it SHALL show the labels Finished Projects, Happy Customers, Working Hours, and Cups of Coffee
- [x] Services section — it SHALL contain a heading "Services"
- [x] Quote call to action — it SHALL show the heading "Get started"
- [x] Portfolio section — it SHALL contain a heading "Portfolio"
- [x] Testimonials section — it SHALL contain a heading "Clients Says"
- [x] Pricing section — it SHALL show three plans: Basic Plan, Standard Plan, and Premium Plan
- [x] Footer — it SHALL show a "Contact Us" heading, an email link, and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- [x] Exactly two React islands ship (Navbar, HeroSlider); every other band is static `.astro` markup
