# Template: Snoutly (Pet Care Website — Hero, About, Services, Adoption, Testimonials, Newsletter Footer)

## Purpose

Snoutly is a single-page pet-care website template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Leopet" website design (see TEMPLATES.md), built under a different
name with the monorepo stack: Astro (static output) + Tailwind CSS 4 +
TypeScript, with React islands only where the design genuinely needs
behaviour (dark-mode toggle, newsletter form demo).

The original is a teal-and-purple pet-care landing: a header with a
phone number and a "Become a Volunteer" pill, a photo hero ("Give your
pet Best Care"), an about block, three pet services (Pet Surgeries,
Pet Adoption, Pet Care), an adoption appeal with stat counters, three
customer testimonials, and a footer with a newsletter signup plus
Menu / Contact / Address / Opening Hour columns. Snoutly recreates
that structure section-for-section with matching layout, colors,
typography, and content types (no source assets copied).

## Design reference (replication findings)

- **Original:** "Leopet" — pet care website template (source link
  recorded in TEMPLATES.md).
- **Primary reference:** the React pipeline's finished app
  `apps/snoutly` in the reference repo (section-for-section port);
  secondary: the live preview portal page (HTTP 200) plus the
  TEMPLATES.md screenshot (`leopet-free-template.jpg`).
- **Section order (1:1):**
  1. Navbar: brand "Snoutly" + phone `+02 213 - 256 (365)`
     (`tel:+02213256365`, hidden on small screens) + links Home,
     About, Services, Adopt, Reviews, Contact (hover = brand teal) +
     "Become a Volunteer" pill (hidden below `md`) + dark-mode toggle.
  2. Hero (`#top`, paper background + photo band): eyebrow "Welcome
     to Snoutly", h1 "Give your pet Best Care", lead copy, two pill
     CTAs — filled "Our Services" (`#services`) and outlined "Become
     a Volunteer" (`#adopt`).
  3. About (`#about`): rounded photo + h2 "We care your pet As you
     care", copy, filled "About Us" pill (`#services`).
  4. Services (`#services`, `#f2f8f8` band): h2 "We Provide Best
     Services" + subtitle; three white cards, each with a teal-tinted
     round icon (Stethoscope / PawPrint / HeartHandshake), title,
     copy, "Read More" link: Pet Surgeries, Pet Adoption, Pet Care.
  5. Adoption (`#adopt`, paper background): h2 "We need your help
     Adopt Us" + copy + two stat cards — "590+ Pets Available",
     "300+ Happy Clients" — and a red `#ff5b5b` "Browse Now" pill.
  6. Testimonials (`#testimonials`, night `#2c3563` band): h2 "What
     Pet Owners Say" + three quote cards (Jon Miller, Sarah Mitchell,
     David Chen), teal author line.
  7. Footer (`#contact`, night background): white "Subscribe
     Newsletter" card (copy "We strictly follow the State Board's
     sanitary and disinfection guidelines." + email input + "Free
     Trial" button), then columns Menu / Contact / Address / Opening
     Hour, social links (GitHub, X, LinkedIn), copyright line +
     Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Brand color: **#53C9BB** (teal) — primary buttons, icons,
    accents; hover tone **#3FB3A4**.
  - Secondary accent: **#FF5B5B** (red, "Browse Now" CTA).
  - Headings: **#415094** (purple); light section background
    **#f9f9ff**; services band **#f2f8f8**; night footer band
    **#2c3563** (derived from the heading purple).
  - Font: **"Quicksand"** (body + headings) via Google Fonts.
  - Buttons: pill radius (50px), white text, uppercase-ish weight 600.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/snoutly-<n>/<w>/<h>`); icons → inline SVG with
  lucide icon geometry (Phone, Mail, MapPin, Stethoscope, PawPrint,
  HeartHandshake) extracted from the reference repo's `lucide-react`
  package; stat counters as static accessible numbers (no JS
  animation); social icons inline SVG (GitHub / X / LinkedIn brand
  paths); the newsletter demo is a React island (controlled input,
  clears on submit — HTML5 `required`, no validation library); the
  dark-mode toggle is the second island; everything else ships as
  static `.astro` markup; no assets copied.

Snoutly lives in `apps/snoutly` and uses the shared `packages/ui`
tokens (`tokens.css`) plus its own `@theme` brand tokens; shared React
components (`Button`) are used only inside islands.

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar with the site name "Snoutly",
a phone link, links to the main sections, a "Become a Volunteer"
button, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Snoutly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Snoutly" and links to
  Home, About, Services, Adopt, Reviews, Contact
- **AND** the navbar SHALL show a "Become a Volunteer" button and a
  dark-mode toggle button
- **AND** the navbar SHALL show the phone number as a `tel:` link

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode
- **AND** the toggle SHALL be shipped as a React island (the header
  itself is static `.astro` markup)

### Requirement: Hero section

The system SHALL render a hero section with the eyebrow "Welcome to
Snoutly", the headline "Give your pet Best Care", and CTA buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL contain a level-1 heading matching "Give your pet
  Best Care"
- **AND** it SHALL show the eyebrow text, lead copy, and both CTA
  buttons ("Our Services", "Become a Volunteer")

### Requirement: About section

The system SHALL render an about section titled "We care your pet As
you care" with an image, descriptive copy, and an action button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "We care your pet As you care"
- **AND** it SHALL show an image with an accessible label, copy, and
  an "About Us" button

### Requirement: Services section

The system SHALL render a services section titled "We Provide Best
Services" with three cards: Pet Surgeries, Pet Adoption, and Pet Care.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "We Provide Best Services"
- **AND** it SHALL show the three service cards, each with an icon,
  title, copy, and a "Read More" link

### Requirement: Adoption/counters section

The system SHALL render an adoption section titled "We need your help
Adopt Us" with two stat counters and a "Browse Now" CTA.

#### Scenario: Adoption content

- **GIVEN** the page is rendered
- **WHEN** the adoption section is displayed
- **THEN** it SHALL show the heading "We need your help Adopt Us"
- **AND** it SHALL show the counters "590+ Pets Available" and
  "300+ Happy Clients"
- **AND** it SHALL show a "Browse Now" button

### Requirement: Testimonials section

The system SHALL render a testimonials section with three customer
quotes.

#### Scenario: Testimonial quotes

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "What Pet Owners Say"
- **AND** it SHALL show three testimonial quotes with authors

### Requirement: Footer

The system SHALL render a footer with a "Subscribe Newsletter" signup,
link columns (Menu, Contact, Address, Opening Hour), and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Snoutly" and a newsletter
  input labeled for screen readers
- **AND** it SHALL show the four link columns and the three social
  links

#### Scenario: Newsletter demo clears on submit

- **GIVEN** the footer newsletter form is rendered
- **WHEN** the user types an email and presses "Free Trial"
- **THEN** the input SHALL be cleared
- **AND** the form SHALL NOT navigate (client-side demo only)
- **AND** the form SHALL be shipped as a React island

### Requirement: Page composition

The system SHALL compose all sections in a single static page with
banner/main/contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the static build output is inspected
- **WHEN** `dist/index.html` is read
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  the sections in the main landmark, and the Footer in the
  contentinfo landmark
- **AND** the document title SHALL be "Snoutly — Pet Care Website
  Template"
- **AND** the exported HTML SHALL contain exactly the two React
  islands (dark-mode toggle, newsletter form)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (binding rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond
the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/snoutly/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/snoutly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Snoutly", phone `tel:` link, six section anchors, "Become a Volunteer" button, dark-mode toggle
- [x] Hero section — level-1 heading "Give your pet Best Care" with eyebrow, lead copy and both CTAs
- [x] About section — heading "We care your pet As you care" with image, copy and "About Us" button
- [x] Services section — heading "We Provide Best Services" with the three cards (Pet Surgeries, Pet Adoption, Pet Care)
- [x] Adoption section — heading "We need your help Adopt Us" with both counters and "Browse Now"
- [x] Testimonials section — heading "What Pet Owners Say" with three quotes
- [x] Footer — newsletter input + four link columns + three social links; newsletter island clears on submit
- [x] Page composition — exported HTML has banner/main/contentinfo landmarks, title "Snoutly — Pet Care Website Template", exactly two React islands
- [x] Coverage — 100% on the React islands (`ThemeToggle`, `NewsletterForm`); `.astro` files verified by `astro check` + the build-output test
