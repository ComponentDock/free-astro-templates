# Template: Vetora (Pet Care & Veterinary Website)

## Purpose

Vetora is a multi-section pet-care/veterinary website template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Petvet" design (see TEMPLATES.md), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with
React islands only where the design genuinely has behaviour. The app ships as
**Vetora** (`apps/vetora`) — an original pet-care name; the source
design's own name is never reused as the app folder, package or brand
(binding rule: new name per template).

The original design is a pink pet-care landing page: hero with a "The Kind
of Care Your Pets Deserve" headline, three intro services, a services/stats
block, a groomers team, testimonials, affordable pricing packages, blog
updates, and a multi-column footer. Vetora follows the same structure and
adds the repo's standard dark-mode toggle and accessible patterns. All
imagery is recreated with seeded placeholder images (no assets copied).

## Design reference (replication findings)

- **Original:** "Petvet" — free pet care/veterinary website template
  (source link kept in TEMPLATES.md).
- **Primary reference for this port:** the React pipeline's finished app
  (`free-react-templates/apps/vetora`), ported section-for-section into
  `.astro` components + a React island.
- **Secondary reference:** live preview `https://preview.colorlib.com/theme/petvet/`
  (HTTP 200) + the screenshot in TEMPLATES.md.
- **Structure (1:1, section order, as implemented in the React reference):**
  1. Navbar — Home, About, Groomers, Services, Blog, Pricing, Contact +
     "Free Consultation" button + dark-mode toggle.
  2. Hero (`#top`) — brand eyebrow "Vetora Pet Care", h1 "The Kind of Care
     Your Pets Deserve", "Make An Appointment" button, phone
     11-234-5678-9102, seeded background photo.
  3. Intro (`#about`, paper band) — three service blocks: Veterinary
     Service, Pet Grooming, Pet Setting (icon + title + copy + "Read more").
  4. Services (`#services`) — eyebrow "Welcome to Vetora", h2 "We Are Best
     Agency For Your Pets", four stat cards (500+ Qualified Groomer, 20+
     Years of Experienced, 850+ Animal Lover, 1200+ Best Pet Care), "Make
     An Appointment" CTA + offered-services checklist (Pet Adoption, Pet
     Grooming, Vaccination).
  5. Groomers (`#groomers`, paper band) — h2 "Our Groomers"; four team
     cards: Lloyd Wilson (CEO, Founder), Rachel Parker (Trainer), Ian Smith
     (Groomer), Alicia Henderson (Groomer).
  6. Testimonials (`#testimonials`) — h2 "happy Customers Says"; three
     quote cards (Lloyd Gomez, Emily Carter, Marcus Reed).
  7. Pricing (`#pricing`, paper band) — h2 "Affordable Packages"; plans:
     Basic $49/mos, Personal $79/mos, Business $109/mos (5 Dog Walk, 3 Vet
     Visit, 3 Pet Spa, Free Supports + "Get Started").
  8. Blog (`#blog`) — h2 "Latest Blog Updates"; three posts (image, meta,
     title, excerpt, "Read more").
  9. Footer (`#contact`, night surface) — brand "Vetora Pet Care" + blurb,
     Services / Menu / "Have a Questions?" columns, copyright bar, social
     links, Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Brand color: **#fd4c82** (pink/rose — primary buttons, heading
    accents) with hover tone **#e0356b** (`--color-brand-strong`).
  - Accent green **#91c235** (secondary highlights, `--color-accent`).
  - Text/background: **#212529** (dark text), **#f8f9fa** (paper
    `bg-light` sections), night footer **#1a1a2e** (`--color-night`).
  - Fonts: **"Roboto"** (body + headings, 400/500/700/900) via Google
    Fonts.
  - Buttons: filled pink pills (rounded).
- **Confirmed copy (from the React reference, itself verified against the
  live preview DOM):** nav links Home / About / Groomers / Services / Blog /
  Pricing / Contact; hero h1 "The Kind of Care Your Pets Deserve"; intro
  blocks Veterinary Service / Pet Grooming / Pet Setting; services heading
  "We Are Best Agency For Your Pets" with stats 500+/20+/850+/1200+;
  groomers Lloyd Wilson, Rachel Parker, Ian Smith, Alicia Henderson;
  testimonials heading "happy Customers Says"; pricing Basic $49 / Personal
  $79 / Business $109 per month; blog heading "Latest Blog Updates" with
  three posts (Shelter and Feed Animals that Are in Need, Signs Your Pet
  Needs a Vet Visit Soon, Grooming Tips for a Shiny, Healthy Coat).
- **Recreation decisions:** sections recreated as static `.astro`
  components with Tailwind tokens (`--color-brand` = `#fd4c82`,
  `--color-brand-strong` = `#e0356b`, accent `#91c235`, paper `#f8f9fa`,
  night `#1a1a2e` in the app's `@theme` after the shared `tokens.css`
  import); placeholder images via
  `https://picsum.photos/seed/vetora-<n>/<w>/<h>`; icons as inline SVG
  (lucide geometries: Phone, HeartPulse, Scissors, Sofa, CircleCheck),
  extracted from the reference repo's `lucide-react/dist/esm/icons/*.mjs`
  (`__iconData.node`); social icons inline SVG; no assets copied.
- **Interactivity policy (1 island, `client:load`):**
  1. `ThemeToggle` — dark-mode flip on `<html>` (repo standard); the
     header itself is static `.astro` markup.
     Everything else is zero-JS `.astro` markup — the design has no menu
     toggle, carousel, tabs or form.

Vetora lives in `apps/vetora`. Shared tokens come from
`packages/ui/src/tokens.css`; app-local brand tokens are declared in the
app's own `@theme` block after that import.

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar with the site name "Vetora", links
to the main sections, a "Free Consultation" button, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Vetora page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Vetora" and links to the main sections
- **AND** the navbar SHALL show a "Free Consultation" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a hero section with the headline "The Kind of Care
Your Pets Deserve", an appointment CTA, and a phone number.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL contain a level-1 heading matching "The Kind of Care Your Pets Deserve"
- **AND** it SHALL show an appointment button and a phone number

### Requirement: Intro services section

The system SHALL render an intro services section with three blocks:
Veterinary Service, Pet Grooming, and Pet Setting.

#### Scenario: Intro service blocks

- **GIVEN** the page is rendered
- **WHEN** the intro services section is displayed
- **THEN** it SHALL show the three service blocks, each with an icon, title, and copy

### Requirement: Services section

The system SHALL render a services section titled "We Are Best Agency For
Your Pets" with a "Make An Appointment" call-to-action and at least four
statistics.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "We Are Best Agency For Your Pets"
- **AND** it SHALL show a "Make An Appointment" button
- **AND** it SHALL show at least four stat values with labels

### Requirement: Groomers section

The system SHALL render an "Our Groomers" section with at least four team
cards, each with a photo, name, and role.

#### Scenario: Groomer cards

- **GIVEN** the page is rendered
- **WHEN** the groomers section is displayed
- **THEN** it SHALL show the heading "Our Groomers"
- **AND** it SHALL show at least four team member cards with names

### Requirement: Testimonials section

The system SHALL render a "happy Customers Says" section with at least two
testimonial cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "happy Customers Says"
- **AND** it SHALL show at least two testimonial cards with quotes and names

### Requirement: Pricing section

The system SHALL render an "Affordable Packages" section with three plans
(Basic, Personal, Business), each with a price and a feature list.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Affordable Packages"
- **AND** it SHALL show the Basic, Personal, and Business plans with prices and feature lists

### Requirement: Blog section

The system SHALL render a blog section titled "Latest Blog Updates" with at
least three posts, each with a title and an excerpt.

#### Scenario: Blog posts

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Latest Blog Updates"
- **AND** it SHALL show at least three blog posts with titles

### Requirement: Footer

The system SHALL render a footer with the site name "Vetora", an about
blurb, link columns (Services, Menu, Have a Questions?), and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Vetora" and an about blurb
- **AND** it SHALL show link columns and social links

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Vetora page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Vetora — Pet Care & Veterinary Website Template"

### Requirement: React islands budget

The page SHALL ship exactly one React island (`client:load`): the
dark-mode toggle. Every other section SHALL be static `.astro` markup that
ships zero client JavaScript.

#### Scenario: Island budget

- **GIVEN** the built page is inspected
- **WHEN** the exported HTML is counted for hydrated islands
- **THEN** exactly one `<astro-island>` element SHALL be present
- **AND** it SHALL be the dark-mode toggle

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (binding rule). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/vetora/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/vetora/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Vetora" and links to the main sections
- [x] Hero section — it SHALL contain a level-1 heading matching "The Kind of Care Your Pets Deserve"
- [x] Intro services section — it SHALL show the three service blocks (Veterinary Service, Pet Grooming, Pet Setting)
- [x] Services section — it SHALL show the heading "We Are Best Agency For Your Pets", a CTA and four stats
- [x] Groomers section — it SHALL show the heading "Our Groomers" with four team cards
- [x] Testimonials section — it SHALL show the heading "happy Customers Says"
- [x] Pricing section — it SHALL show the heading "Affordable Packages" with three plans
- [x] Blog section — it SHALL show the heading "Latest Blog Updates"
- [x] Footer — it SHALL show the site name "Vetora" and an about blurb
- [x] Page composition — Navbar in banner, sections in main, Footer in contentinfo; title "Vetora — Pet Care & Veterinary Website Template"
- [x] React islands budget — exactly one `<astro-island>` element (the dark-mode toggle)
