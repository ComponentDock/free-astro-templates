# Template: Pawstay (Pet Sitting Services Website)

## Purpose

Pawstay is a multi-section pet-sitting services website template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Petsitting" design (see TEMPLATES.md), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with
React islands only where the design genuinely has behaviour. The app ships as
**Pawstay** (`apps/pawstay`) — an original pet-sitting name; the source
design's own name is never reused as the app folder, package or brand
(binding rule: new name per template).

The original design is a green pet-care landing page: hero with a "Highest
Quality Care For Pets You'll Love" headline, three intro services, a "Why
Choose Us" strip, counters, an FAQ accordion, testimonials, a pricing table
with a monthly/yearly toggle, a pet gallery, blog posts, a free consultation
form band, and a multi-column footer. Pawstay follows the same structure and
adds the repo's standard dark-mode toggle and accessible patterns. All
imagery is recreated with seeded placeholder images (no assets copied).

## Design reference (replication findings)

- **Original:** "Petsitting" — free pet sitting services website template
  (source link kept in TEMPLATES.md).
- **Primary reference for this port:** the React pipeline's finished app
  (`free-react-templates/apps/pawstay`), ported section-for-section into
  `.astro` components + React islands.
- **Secondary reference:** live preview `https://preview.colorlib.com/theme/petsitting/`
  (HTTP 200) + the screenshot in TEMPLATES.md.
- **Structure (1:1, section order, as implemented in the React reference):**
  1. Navbar — Home, About, Services, Gallery, Pricing, Blog, Contact +
     "Get Started" pill + dark-mode toggle.
  2. Hero — h1 "Highest Quality Care For Pets You'll Love", copy, "Learn
     More" + "Get Started" buttons, photo.
  3. Intro (`paper` band) — three service blocks: Dog Walking, Pet Daycare,
     Pet Grooming (icon + title + copy).
  4. Why Choose Us — four features: Care Advices, Customer Supports,
     Emergency Services, Veterinary Help.
  5. Counters — night strip: 354+ Happy Clients, 120+ Team Members, 980+
     Pets Cared For, 15+ Years Experience.
  6. FAQ (`paper` band) — h2 "Frequently Asks Questions"; single-open
     accordion: How to train your pet dog?, How to manage your pets?, What
     is the best grooming for your pets?, What are those requirements for
     sitting pets?
  7. Testimonials — h2 "Happy Clients & Feedbacks"; two quote cards (Sofia
     Martinez, James Wilson).
  8. Pricing — h2 "Choose Your Plan"; Monthly/Yearly toggle (Save 20%);
     plans: Starter ($29/month), Professional ($59), Premium ($99).
  9. Gallery — h2 "Pets Gallery"; six images labelled by breed: Persian
     Cat, Pomeranian, Sphynx Cat, British Shorthair, Beagle, Pug.
  10. Blog — h2 "Latest news from our blog"; three posts (title, meta,
      excerpt).
  11. Appointment — h2 "Free Consultation"; booking form band (name, email,
      pet type, message + validation + success state).
  12. Footer — brand "Pawstay" + blurb, Latest News / Quick Links / "Have a
      Questions?" columns, copyright, Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Brand color: **#00bd56** (green — primary buttons/accents) with hover
    tone **#00a34a** (`--color-brand-strong`).
  - Accent blue **#207dff** (secondary links/highlights, `--color-accent`).
  - Text/background: **#212529** (dark text / night footer), **#f8f9fa**
    (paper `bg-light` sections), white sections.
  - Fonts: **"Montserrat"** (body + headings) via Google Fonts.
  - Buttons: filled green pills (rounded, bold).
- **Confirmed copy (from the React reference, itself verified against the
  live preview DOM):** nav links Home / About / Services / Gallery / Pricing
  / Blog / Contact; hero h1 "Highest Quality Care For Pets You'll Love";
  intro blocks Dog Walking, Pet Daycare, Pet Grooming; four "Why Choose Us?"
  features (Care Advices, Customer Supports, Emergency Services, Veterinary
  Help); FAQ questions "How to train your pet dog?", "How to manage your
  pets?", "What is the best grooming for your pets?", "What are those
  requirements for sitting pets?"; pricing plans Starter / Professional /
  Premium with monthly prices 29/59/99 (yearly = 20% off, rounded: 23/47/79);
  gallery breeds Persian Cat, Pomeranian, Sphynx Cat, British Shorthair,
  Beagle, Pug; three blog posts (senior dog diet, introducing a kitten,
  indoor cats); consultation heading "Free Consultation".
- **Recreation decisions:** sections recreated as static `.astro` components
  with Tailwind tokens (`--color-brand` = `#00bd56`, accent `#207dff`, paper
  `#f8f9fa`, night `#212529` in the app's `@theme` after the shared
  `tokens.css` import); placeholder images via
  `https://picsum.photos/seed/pawstay-<n>/<w>/<h>`; icons as inline SVG
  (lucide geometries: Footprints, PawPrint, Scissors, HeartHandshake,
  Headphones, Siren, Stethoscope, Quote, Check, ChevronDown, CalendarCheck),
  extracted from the reference repo's `lucide-react/dist/esm/icons/*.mjs`
  (`__iconData.node`); social icons inline SVG; no assets copied.
- **Interactivity policy (4 islands, all `client:load`):**
  1. `ThemeToggle` — dark-mode flip on `<html>` (repo standard).
  2. `FaqAccordion` — single-open expand/collapse state (aria-expanded +
     answer visibility cannot be static markup).
  3. `PricingPlans` — Monthly/Yearly billing toggle that rewrites displayed
     prices.
  4. `AppointmentForm` — controlled fields, client-side validation, success
     state that must not navigate.
     Everything else is zero-JS `.astro` markup.

Pawstay lives in `apps/pawstay`. Shared tokens come from
`packages/ui/src/tokens.css`; app-local brand tokens are declared in the
app's own `@theme` block after that import.

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar with the site name "Pawstay",
links to the main sections, a "Get Started" button, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Pawstay page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Pawstay" and links to the main sections
- **AND** the navbar SHALL show a "Get Started" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a hero section with the headline "Highest Quality
Care For Pets You'll Love", supporting copy, and CTA buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL contain a level-1 heading matching "Highest Quality Care For Pets You'll Love"
- **AND** it SHALL show a supporting paragraph and CTA buttons

### Requirement: Intro services section

The system SHALL render an intro services section with three blocks: Dog
Walking, Pet Daycare, and Pet Grooming.

#### Scenario: Intro service blocks

- **GIVEN** the page is rendered
- **WHEN** the intro services section is displayed
- **THEN** it SHALL show the three service blocks, each with an icon, title, and copy

### Requirement: Why-choose-us section

The system SHALL render a "Why Choose Us?" section with four features: Care
Advices, Customer Supports, Emergency Services, and Veterinary Help.

#### Scenario: Feature items

- **GIVEN** the page is rendered
- **WHEN** the why-choose-us section is displayed
- **THEN** it SHALL show the heading "Why Choose Us?"
- **AND** it SHALL show the four features with titles

### Requirement: Counters section

The system SHALL render a counter strip with at least four statistics
(Happy Clients, Team Members, Pets Cared For, Years Experience).

#### Scenario: Counter strip

- **GIVEN** the page is rendered
- **WHEN** the counters section is displayed
- **THEN** it SHALL show at least four stat values with labels

### Requirement: FAQ section

The system SHALL render a "Frequently Asks Questions" section with at least
three expandable question items in a single-open accordion.

#### Scenario: FAQ items

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show the heading "Frequently Asks Questions"
- **AND** it SHALL show at least three question items with answers

#### Scenario: Single-open accordion behaviour

- **GIVEN** the FAQ accordion is displayed
- **WHEN** the user activates a question
- **THEN** its answer SHALL become visible and `aria-expanded` SHALL become `true`
- **AND** activating another question SHALL collapse the previously open one

### Requirement: Testimonials section

The system SHALL render a "Happy Clients & Feedbacks" section with at least
two testimonial cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Happy Clients & Feedbacks"
- **AND** it SHALL show at least two testimonial cards with quotes and names

### Requirement: Pricing section

The system SHALL render a "Choose Your Plan" section with three plans
(Starter, Professional, Premium), each with a price and a feature list.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Choose Your Plan"
- **AND** it SHALL show the Starter, Professional, and Premium plans with prices and feature lists

#### Scenario: Billing toggle

- **GIVEN** the pricing section is displayed
- **WHEN** the user switches between monthly and yearly billing
- **THEN** the displayed plan prices SHALL update accordingly (yearly = 20% off, rounded)

### Requirement: Gallery section

The system SHALL render a "Pets Gallery" section with at least six images
labelled by breed (Persian Cat, Pomeranian, Sphynx Cat, British Shorthair,
Beagle, Pug).

#### Scenario: Gallery grid

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the heading "Pets Gallery"
- **AND** it SHALL show at least six gallery images with breed labels

### Requirement: Blog section

The system SHALL render a blog section titled "Latest news from our blog"
with at least three posts, each with a title and an excerpt.

#### Scenario: Blog posts

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Latest news from our blog"
- **AND** it SHALL show at least three blog posts with titles

### Requirement: Consultation section

The system SHALL render a "Free Consultation" section with a booking form
and a submit button.

#### Scenario: Consultation form

- **GIVEN** the page is rendered
- **WHEN** the consultation section is displayed
- **THEN** it SHALL show the heading "Free Consultation"
- **AND** it SHALL show a booking form with a submit button

#### Scenario: Form validation

- **GIVEN** the booking form is displayed
- **WHEN** the user submits it with missing or invalid fields
- **THEN** field-level error messages SHALL appear and no success message SHALL be shown
- **AND** with valid details the form SHALL show a success status message instead

### Requirement: Footer

The system SHALL render a footer with the site name "Pawstay", an about
blurb, link columns, and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Pawstay" and an about blurb
- **AND** it SHALL show link columns and social links

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Pawstay app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Pawstay — Pet Sitting Services Website Template"

### Requirement: React islands budget

The page SHALL ship exactly four React islands (`client:load`): the
dark-mode toggle, the FAQ accordion, the pricing billing/plans control, and
the consultation form. Every other section SHALL be static `.astro` markup
that ships zero client JavaScript.

#### Scenario: Island budget

- **GIVEN** the built page is inspected
- **WHEN** the exported HTML is counted for hydrated islands
- **THEN** exactly four `<astro-island>` elements SHALL be present
- **AND** they SHALL be the toggle, accordion, pricing, and consultation form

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
`apps/pawstay/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/pawstay/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Pawstay" and links to the main sections
- [x] Hero section — it SHALL contain a level-1 heading matching "Highest Quality Care For Pets You'll Love"
- [x] Intro services section — it SHALL show the three service blocks (Dog Walking, Pet Daycare, Pet Grooming)
- [x] Why-choose-us section — it SHALL show the heading "Why Choose Us?" and four features
- [x] Counters section — it SHALL show at least four stat counters
- [x] FAQ section — it SHALL show the heading "Frequently Asks Questions" and a single-open accordion
- [x] Testimonials section — it SHALL show the heading "Happy Clients & Feedbacks"
- [x] Pricing section — it SHALL show the heading "Choose Your Plan" with the billing toggle
- [x] Gallery section — it SHALL show the heading "Pets Gallery" with six breeds
- [x] Blog section — it SHALL show the heading "Latest news from our blog"
- [x] Consultation section — it SHALL show the heading "Free Consultation" with a validating form
- [x] Footer — it SHALL show the site name "Pawstay" and an about blurb
- [x] Page composition — Navbar in banner, sections in main, Footer in contentinfo; title "Pawstay — Pet Sitting Services Website Template"
- [x] React islands budget — exactly four `<astro-island>` elements
