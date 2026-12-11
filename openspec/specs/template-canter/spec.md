# Template: Canter (Equestrian Club Website)

## Purpose

Canter is a multi-section equestrian-club website template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Horse Club" design (see TEMPLATES.md), built under a different name
with the monorepo stack: Astro (static output) + Tailwind CSS 4 +
TypeScript, with React islands only where the design genuinely needs
behaviour (dark-mode toggle, video play toggle, appointment form
validation, newsletter form reset).

The original design is a pink-red equestrian landing page: hero with
an "Inter relation Between Horse & Rider" headline, an about/video
band, six feature cards, a second about block, a four-tier pricing
table, an appointment booking form with testimonials, a blog list, a
gallery, and a multi-column footer. Canter follows the same structure
and adds the repo's standard dark-mode toggle and accessible
patterns. All imagery is recreated with seeded placeholder images (no
assets copied).

## Design reference (replication findings)

- **Original:** free "Horse Club" — equestrian club website template
  (source link recorded in TEMPLATES.md).
- **Live preview DOM analyzed:** the preview portal's rendered page
  (`horseclub` slug) plus its `css/main.css` stylesheet; the
  TEMPLATES.md screenshot (`horseclub-free-template.jpg`) is the
  visual reference.
- **Structure (1:1, section order):**
  1. Header — top bar (email `info@canter.com`, phone `+880 123 12
658 439`) + nav: Home, About, Service, Training, Events, Pricing,
     Blog, Contact.
  2. Banner (`banner-area`) — h6 "Introducing Canter", h1 "Inter
     relation Between Horse & Rider", "Book Consultancy" CTA.
  3. About/Video (`about-video-area`) — about copy with a video/play
     block (play button reveals a one-line description).
  4. Features (`feature-area`) — six cards: Expert Technicians,
     Professional Service, Great Support, Technical Skills, Highly
     Recomended, Positive Reviews (multi-color icons + copy).
  5. Home About (`home-about-area`) — second image + copy block.
  6. Pricing (`price-area`) — h1 "Choose the best plan that suits
     you"; four plans: 01 Basic £199.00, 02 Economy £299.00, 03
     Premium £399.00, 04 Enterprise £499.00.
  7. Booking (`booking-area`) — "Appointment Form" + testimonial
     list (Fannie Rowe, Hulda Sutton).
  8. Latest Blog (`latest-blog-area`) — h1 "Latest News from our
     Blog"; blog cards (image, meta, title, excerpt).
  9. Gallery (`gallery-area`) — responsive image grid.
  10. Footer (`footer-area`) — About Us, Contact Us, Newsletter
      (email input), social links, bottom bar.
- **Design tokens extracted from the stylesheet (`css/main.css`):**
  - Brand color: **#f6214b** (pink-red — primary buttons, links,
    accents).
  - Feature-icon palette: **#4cd3e3** (cyan), **#f4e700** (yellow),
    **#38a4ff** (blue), **#f45622** (orange), **#f44a40** (red).
  - Text/background: **#222222** (headings), **#777777** (muted),
    **#f9f9ff** (light sections), white sections.
  - Fonts: **"Poppins"** (body + headings) via Google Fonts.
  - Buttons: filled pink-red pill (rounded, uppercase).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/canter-<n>/<w>/<h>`); icons → inline SVG
  (lucide icon geometry: Mail, Phone, Play, Send, Wrench, Users,
  LifeBuoy, Award, ThumbsUp, HeartHandshake) — no icon package in
  static markup; brand social icons → inline SVG; Poppins via Google
  Fonts in `index.astro`; appointment form validated client-side
  (zod) with per-field errors and a confirmation message; gallery as
  an accessible image grid; footer credit = Component Dock (source
  attribution not copied).

Canter lives in `apps/canter`. Pages are `.astro` files (zero JS by
default). Four React islands ship because the design genuinely needs
behaviour: `ThemeToggle` (dark-mode class flip on `<html>`),
`VideoPlay` (play button that reveals a description),
`AppointmentForm` (four controlled fields with zod validation,
per-field errors, and a confirmation that resets the form), and
`NewsletterForm` (email input that clears on submit without
navigating). Every other section is static markup rendered as
`.astro` components mirroring the reference's section tree. The
pink-red/paper/ink tokens and the Poppins stack live in the app's
`@theme` (app-local tokens); the shared indigo primary scale from
`packages/ui/tokens.css` remains untouched.

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar with the site name "Canter",
contact details (email, phone), links to the main sections, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Canter page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Canter", an email, and
  a phone number
- **AND** the navbar SHALL show links to the main sections and a
  dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a hero section with the eyebrow "Introducing
Canter", the headline "Inter relation Between Horse & Rider", and a
"Book Consultancy" CTA button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL contain a level-1 heading matching "Inter
  relation Between Horse & Rider"
- **AND** it SHALL show the eyebrow text and a "Book Consultancy"
  button

### Requirement: About/video section

The system SHALL render an about section with descriptive copy and a
video play block.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show descriptive copy and a play button with an
  accessible label

#### Scenario: Video island behaviour

- **GIVEN** the play island is hydrated
- **WHEN** the user presses the play button
- **THEN** the page SHALL NOT navigate away
- **AND** the one-line video description SHALL become visible

### Requirement: Features section

The system SHALL render a features section with six cards: Expert
Technicians, Professional Service, Great Support, Technical Skills,
Highly Recomended, and Positive Reviews.

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show the six feature cards, each with an icon,
  title, and copy

### Requirement: Home about section

The system SHALL render a second about block with an image and
descriptive copy.

#### Scenario: Home about content

- **GIVEN** the page is rendered
- **WHEN** the home about section is displayed
- **THEN** it SHALL show an image with an accessible label and
  descriptive copy

### Requirement: Pricing section

The system SHALL render a pricing section titled "Choose the best
plan that suits you" with four plans: Basic, Economy, Premium, and
Enterprise, each with a price.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Choose the best plan that
  suits you"
- **AND** it SHALL show the Basic, Economy, Premium, and Enterprise
  plans with their prices

### Requirement: Booking section

The system SHALL render a booking section with an "Appointment Form"
and at least two testimonials.

#### Scenario: Appointment form

- **GIVEN** the page is rendered
- **WHEN** the booking section is displayed
- **THEN** it SHALL show the heading "Appointment Form" with form
  fields and a submit button

#### Scenario: Appointment island behaviour

- **GIVEN** the appointment island is hydrated
- **WHEN** the user submits an invalid appointment
- **THEN** per-field error messages SHALL appear and no confirmation
  SHALL be shown
- **WHEN** the user submits a valid appointment
- **THEN** a confirmation naming the visitor SHALL appear and the
  fields SHALL be cleared

#### Scenario: Testimonials

- **GIVEN** the page is rendered
- **WHEN** the booking section is displayed
- **THEN** it SHALL show at least two testimonials with customer
  names

### Requirement: Blog section

The system SHALL render a blog section titled "Latest News from our
Blog" with at least three posts, each with a title and an excerpt.

#### Scenario: Blog posts

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Latest News from our Blog"
- **AND** it SHALL show at least three blog posts with titles

### Requirement: Gallery section

The system SHALL render a gallery section with a grid of at least
six images.

#### Scenario: Gallery grid

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show at least six gallery images with accessible
  labels

### Requirement: Footer

The system SHALL render a footer with an "About Us" blurb, "Contact
Us" details, a "Newsletter" signup, and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Canter" and an about blurb
- **AND** it SHALL show contact details, a newsletter input, and
  social links

#### Scenario: Newsletter island behaviour

- **GIVEN** the newsletter island is hydrated
- **WHEN** the user submits the form with an email
- **THEN** the page SHALL NOT navigate away
- **AND** the email input SHALL be cleared

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner,
main, and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Canter app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  the sections in the main landmark, and the Footer in the
  contentinfo landmark
- **AND** the document title SHALL be "Canter — Equestrian Club
  Website Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer (AGENTS.md rule
5). The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/canter/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the commit/PR text; where the source
paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/canter/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit/PR text
- [x] Navigation bar — the navbar SHALL show the site name "Canter", an email, and a phone number
- [x] Hero section — it SHALL contain a level-1 heading matching "Inter relation Between Horse & Rider"
- [x] About/video section — it SHALL show descriptive copy and a play button with an accessible label
- [x] Features section — it SHALL show the six feature cards, each with an icon, title, and copy
- [x] Home about section — it SHALL show an image with an accessible label and descriptive copy
- [x] Pricing section — it SHALL show the heading "Choose the best plan that suits you"
- [x] Booking section — it SHALL show the heading "Appointment Form" with form fields and a submit button
- [x] Blog section — it SHALL show the heading "Latest News from our Blog"
- [x] Gallery section — it SHALL show at least six gallery images with accessible labels
- [x] Footer — it SHALL show the site name "Canter" and an about blurb
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, the sections in the main landmark, and the Footer in the contentinfo landmark
