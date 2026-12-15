# Template: Masonry (Architecture Template)

## Purpose

Masonry is a single-page architecture landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Astral" website template design (see TEMPLATES.md), built under the
name **Masonry** — reused 1:1 from the React pipeline — with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript,
with React islands only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Astral" — architecture template
  (source: https://colorlib.com/wp/template/astral/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/masonry` (sections ported copy-for-copy —
  Navbar / Hero / About / Services / Portfolio / Testimonials /
  Contact / Footer).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/astral/ and the TEMPLATES.md
  screenshot (`astral-free-template.jpg`).
- **Section order (1:1, from the React port):**
  1. Navbar (sticky, `bg-white/95`): site name "Masonry." (the dot in
     the brand yellow) linking to `#home`; five section links Home /
     About / Services / Portfolio / Contact (hidden below `lg`); the
     "Dark mode" ↔ "Light mode" toggle; and a hamburger that opens a
     full-screen mobile menu (same links, closes on link click) —
     React island.
  2. Hero (`#home`, `bg-paper`): kicker "Building for Society" +
     yellow rule, level-1 heading "Precise Created Only For You",
     blurb, square yellow "Get Started" button with the lucide
     ArrowRight glyph, and two seeded photos in a 2-column grid.
  3. About (`#about`, white): four `1990 / Projects done` fact boxes
     in `bg-paper` tiles, kicker "About Us" + rule, heading "We Are
     Creating Since 1990", blurb, and the outlined "View More"
     button (yellow border, fills on hover).
  4. Services (`#services`, `bg-paper`): centered kicker "What We Do"
     → heading "Our Service Offerings", three white cards (Total
     Architecture / Interior Solution / Construction Guideline) each
     with a lucide glyph (Building2, Home, HardHat) in a `bg-brand/10`
     circle, and the "View All Services" button.
  5. Portfolio (`#portfolio`, white): kicker "Recent Work" → heading
     "Our Portfolio Museum" + blurb, "Featured Projects" subheading,
     six project cards (Skyline House, Harbor Office, Atrium Museum,
     Riverside Loft, Pavilion Pavilion, Courtyard Villa) with seeded
     photos + tag, and the "View All Projects" button.
  6. Testimonials (`#testimonials`, `bg-paper`): kicker "Client Love"
     → heading "Testimonials", the single-quote figure (lucide Quote
     glyph, "Falcon Astle" / "Google Android") and prev/next controls
     with the live "n / 3" counter — React island.
  7. Contact (`#contact`, white): kicker "Get In Touch" → heading
     "Send Us Messages", the static contact-info column (address,
     phone, `info@masonry.templates` with MapPin / Phone / Mail
     glyphs + the "View Contact Info" button) and the message form
     (React island: controlled fields, client-side email validation,
     error line, fields cleared on a valid submit).
  8. Footer (`bg-coal`): "Masonry." wordmark + blurb, Recent Blog
     Posts (three dated links), link columns Company / Support /
     Legal, the newsletter form (React island: controlled input,
     submit clears it), Facebook / X / LinkedIn circles,
     `© 2026 Masonry. All rights reserved.` and the Component Dock
     credit.
- **Design tokens (carried over from the React port's `index.css`):**
  primary **yellow `#f9cc41`** (hover `#f8b600`), dark text **ink
  `#222222`**, **mist `#777777`** body text, **paper `#f9f9ff`**
  section background, **coal `#000410`** footer base, sparing accents
  **aqua `#4cd3e3`** and **sky-blue `#38a4ff`**, full yellow primary
  ramp `#fef9e8` → `#663714`, fonts **Oswald** (display) + **Roboto**
  (body) via Google Fonts, and class-based dark mode
  (`@custom-variant dark`, `.dark` on `<html>`, flipped by the Navbar
  island).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/masonry-<n>/<w>/<h>` — the seeds carry the
  recreation's own name, keeping the source slug out of the app);
  icons → lucide
  geometries inlined as SVG (`Icon.astro` for static bands, inline
  `<svg>` in islands) + inline SVG brand icons (`BrandIcon.astro`);
  no assets copied.

Masonry lives in `apps/masonry`. Static `.astro` bands inline the
equivalent markup of the shared `packages/ui` components (Button,
Card); the islands use their own inline classes.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Masonry", anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Masonry page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Masonry" and links to
  Home, About, Services, Portfolio, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the hamburger button
- **THEN** a full-screen mobile menu SHALL open with the same five
  section links
- **AND** pressing a link or the close button SHALL close it

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb,
and a "Get Started" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Precise Created Only
  For You"
- **AND** it SHALL show the kicker "Building for Society", a blurb
  and a "Get Started" button
- **AND** it SHALL show two seeded placeholder photos

### Requirement: About section

The system SHALL render an about section with a heading and fact
boxes.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "We Are Creating Since 1990"
- **AND** it SHALL show at least two fact boxes with a number and a
  label (the reference's four "1990 / Projects done" tiles)

### Requirement: Services section

The system SHALL render a services section with a heading and at
least three service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Our Service Offerings"
- **AND** it SHALL show at least three service cards with titles
  (Total Architecture, Interior Solution, Construction Guideline) and
  blurbs
- **AND** it SHALL show a "View All Services" button

### Requirement: Portfolio section

The system SHALL render a portfolio section with a heading and a
project gallery.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL contain a heading "Our Portfolio Museum"
- **AND** it SHALL show at least three project images with captions

### Requirement: Testimonials section

The system SHALL render a testimonials section with a quote slider.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show at least one quote with an author name

#### Scenario: Slider navigation

- **GIVEN** the testimonials section is displayed
- **WHEN** the user presses the next or previous control
- **THEN** the quote SHALL cycle to the adjacent testimonial
- **AND** the counter SHALL show the current position out of the
  total

### Requirement: Contact section

The system SHALL render a contact section with a heading, contact
info, and a message form.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Send Us Messages"
- **AND** it SHALL show contact details and a "View Contact Info"
  button

#### Scenario: Message form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits with an invalid email address
- **THEN** an error message SHALL be shown
- **AND** when the email is valid the fields SHALL be cleared and no
  error SHALL remain

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Company, Support, Legal), a
  Recent Blog Posts list and a copyright line
- **AND** it SHALL show social links (Facebook, X, LinkedIn)

#### Scenario: Newsletter form

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user submits an email address
- **THEN** the input SHALL be cleared without navigating

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Masonry app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the
  contentinfo landmark
- **AND** the document title SHALL be "Masonry — Architecture Template"

### Requirement: Island budget

The page SHALL ship exactly four React islands — `Navbar` (dark flip

- mobile menu), `Testimonials` (quote slider), `ContactForm`
  (validation + reset) and `SubscribeForm` (clear on submit), all
  `client:load`. Every other band SHALL be static `.astro` markup.

#### Scenario: Four islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** there SHALL be exactly four
- **AND** each SHALL carry `client="load"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not
source content: it SHALL NOT change the footer's own layout or copy
beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/masonry/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/masonry/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Masonry." + Home/About/Services/Portfolio/Contact links + dark toggle + mobile menu (React island)
- [x] Hero section — "Building for Society" kicker, level-1 "Precise Created Only For You", "Get Started" button, two seeded photos
- [x] About section — "We Are Creating Since 1990" heading, four "1990 / Projects done" fact boxes, "View More" button
- [x] Services section — "Our Service Offerings" + Total Architecture / Interior Solution / Construction Guideline with lucide glyphs
- [x] Portfolio section — "Our Portfolio Museum" + six project cards with seeded photos
- [x] Testimonials section — "Client Love" → "Testimonials", Falcon Astle quote with prev/next + counter (React island)
- [x] Contact section — "Send Us Messages" heading, info column with MapPin/Phone/Mail glyphs, "View Contact Info" button, validated message form (React island)
- [x] Footer — Company / Support / Legal columns, Recent Blog Posts, newsletter form (island), Facebook/X/LinkedIn circles, `© 2026 Masonry. All rights reserved.`
- [x] Page composition — banner/main/contentinfo landmarks, title "Masonry — Architecture Template", Oswald + Roboto via Google Fonts
- [x] Island budget — exactly four `astro-island` (`client="load"`): Navbar, Testimonials, ContactForm, SubscribeForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
