# Template: Vetly (Animal Care & Donation Website)

## Purpose

Vetly is a multi-section animal-care website template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Thepetcare" design (see TEMPLATES.md), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with
React islands only where the design genuinely has behaviour. The app ships as
**Vetly** (`apps/vetly`) — an original animal-care name; the source design's
own name is never reused as the app folder, package or brand (binding rule:
new name per template).

The original design is a pink-and-navy animal-care landing page: hero with a
"Saving Animals Changing Live" headline, an about block, three pet care
services, a video block, an emergency call band, a volunteer/donation CTA,
and a footer with a newsletter signup. Vetly follows the same structure and
adds the repo's standard dark-mode toggle and accessible patterns. All
imagery is recreated with seeded placeholder images (no assets copied).

## Design reference (replication findings)

- **Original:** "Thepetcare" — free animal care website template (source
  link kept in TEMPLATES.md).
- **Primary reference for this port:** the React pipeline's finished app
  (`free-react-templates/apps/vetly`), ported section-for-section into
  `.astro` components + React islands.
- **Secondary reference:** live preview `https://preview.colorlib.com/theme/thepetcare/`
  (HTTP 200) + the screenshot in TEMPLATES.md.
- **Structure (1:1, section order, as implemented in the React reference):**
  1. Navbar — brand "Vetly", links Home / Services / About / Blog /
     Contact, "Get Quote" button + dark-mode toggle.
  2. Hero (`#home`) — h1 "Saving Animals Changing Live", supporting copy,
     "Our Services" button, seeded background photo (navy3 `#023c5a`).
  3. About (`#about`) — h2 "The Kind of Care Your Pets Deserve", copy,
     "Learn More" button, seeded photo.
  4. Services (`#services`, paper band) — h2 "Our Pet Care Services"; three
     cards: Pet Traning (GraduationCap), Hygienic Care (Droplets), Pet
     Treatment (Stethoscope) — icon chip on lavender `#f0e9ff`.
  5. Video block — "Play the video to see more" + play button with an
     accessible label over a seeded photo (navy3).
  6. Quote (paper band) — h2 "Animals has come to mean so much in t live",
     copy + seeded photo.
  7. Emergency (lavender band) — "For Emergency care Just Call Us", phone
     +10 (89) 837 3678, "Learn More" button.
  8. Volunteer (navy `#140c40`) — h2 "We looking for helping hand", copy,
     "Learn More" + "Make a Donation" CTAs.
  9. Footer (`#contact`, navy2 `#232f55`) — brand "Vetly" + blurb,
     Navigation / Services columns, "Subscribe newsletter" form, copyright
     bar, social links (inline SVG), Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Brand color: **#ff3e7e** (pink — primary buttons/accents, hover tone
    navy3 **#023c5a**).
  - Dark navy scale: **#140c40** (`--color-navy`), **#232f55**
    (`--color-navy2`), **#023c5a** (`--color-navy3`).
  - Heading **#415094** (`--color-heading`); light section background
    **#f9f9ff** (`--color-paper`); icon chip lavender **#f0e9ff**
    (`--color-lavender`); accent teal **#4cd3e3** (`--color-sky`);
    muted body **#999999** (`--color-mist`).
  - Fonts: **"Fredoka One"** (display) + **"DM Sans"** (body) via Google
    Fonts.
  - Buttons: filled pink pills (rounded, uppercase).
- **Confirmed copy (from the React reference, itself verified against the
  live preview DOM):** nav links Home / Services / About / Blog / Contact;
  hero h1 "Saving Animals Changing Live"; about heading "The Kind of Care
  Your Pets Deserve"; services heading "Our Pet Care Services" with cards
  Pet Traning / Hygienic Care / Pet Treatment; video text "Play the video
  to see more"; quote heading "Animals has come to mean so much in t live";
  emergency "For Emergency care Just Call Us" + "+10 (89) 837 3678";
  volunteer heading "We looking for helping hand"; footer newsletter
  "Subscribe our newsletter to get updates about our services and offers."
- **Recreation decisions:** sections recreated as static `.astro`
  components with Tailwind tokens (the tokens above in the app's `@theme`
  after the shared `tokens.css` import); placeholder images via
  `https://picsum.photos/seed/vetly-<n>/<w>/<h>`; icons as inline SVG
  geometries extracted from the reference repo's lucide-react icon modules
  (GraduationCap, Droplets, Stethoscope, Play, Send) — no icon package
  dependency; social icons inline SVG; **exactly two React islands**
  (`client:load`): `ThemeToggle` (the repo-standard dark-mode toggle in the
  navbar) and `NewsletterForm` (the footer's controlled newsletter signup —
  a genuine form-behaviour demo); everything else ships zero JS.

Vetly lives in `apps/vetly` and uses shared components from
`packages/ui` (Button, cn) plus the shared `tokens.css`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar with the site name "Vetly",
links to the main sections, a "Get Quote" button, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Vetly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Vetly" and links to the main sections
- **AND** the navbar SHALL show a "Get Quote" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a hero section with the headline "Saving Animals
Changing Live", supporting copy, and an "Our Services" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL contain a level-1 heading matching "Saving Animals Changing Live"
- **AND** it SHALL show a supporting paragraph and an "Our Services" button

### Requirement: About section

The system SHALL render an about section titled "The Kind of Care Your Pets
Deserve" with descriptive copy and a "Learn More" button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "The Kind of Care Your Pets Deserve"
- **AND** it SHALL show descriptive copy and a "Learn More" button

### Requirement: Services section

The system SHALL render a services section titled "Our Pet Care Services"
with three cards: Pet Traning, Hygienic Care, and Pet Treatment.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Pet Care Services"
- **AND** it SHALL show the three service cards, each with an icon, title, and copy

### Requirement: Video block

The system SHALL render a video block with "Play the video to see more" text
and a play button with an accessible label.

#### Scenario: Video block content

- **GIVEN** the page is rendered
- **WHEN** the video block is displayed
- **THEN** it SHALL show the video text and a play button with an accessible label

### Requirement: Quote section

The system SHALL render a quote section with the heading "Animals has come
to mean so much in t live" and an image with copy.

#### Scenario: Quote content

- **GIVEN** the page is rendered
- **WHEN** the quote section is displayed
- **THEN** it SHALL show the heading "Animals has come to mean so much in t live"
- **AND** it SHALL show an image with an accessible label and descriptive copy

### Requirement: Emergency section

The system SHALL render an emergency band with "For Emergency care Just Call
Us", a phone number, and a "Learn More" button.

#### Scenario: Emergency content

- **GIVEN** the page is rendered
- **WHEN** the emergency section is displayed
- **THEN** it SHALL show the emergency text and a phone number
- **AND** it SHALL show a "Learn More" button

### Requirement: Volunteer section

The system SHALL render a volunteer section titled "We looking for helping
hand" with a "Make a Donation" call-to-action.

#### Scenario: Volunteer content

- **GIVEN** the page is rendered
- **WHEN** the volunteer section is displayed
- **THEN** it SHALL show the heading "We looking for helping hand"
- **AND** it SHALL show a "Make a Donation" button

### Requirement: Footer

The system SHALL render a footer with an about blurb, link columns
(Navigation, Services), a "Subscribe newsletter" signup, and social links.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show the site name "Vetly" and an about blurb
- **AND** it SHALL show link columns, a newsletter input, and social links

#### Scenario: Newsletter signup behaviour

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the visitor types an email and submits the form
- **THEN** the form SHALL prevent the default submission and clear the input
- **AND** the browser's native email validation SHALL apply (`type="email"`, `required`)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the page is loaded
- **WHEN** the document renders
- **THEN** the navbar SHALL sit in the banner landmark, the sections in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Vetly — Animal Care & Donation Website Template"

### Requirement: React islands budget

The page SHALL ship React islands only where behaviour is required: exactly
two islands — the dark-mode toggle and the newsletter form. Every other
section SHALL be static `.astro` markup emitting no client JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** the `<astro-island>` elements are counted
- **THEN** there SHALL be exactly two, both hydrated with `client="load"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (repo rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/vetly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/vetly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Vetly" and links to the main sections
- [x] Hero section — it SHALL contain a level-1 heading matching "Saving Animals Changing Live"
- [x] About section — it SHALL show the heading "The Kind of Care Your Pets Deserve"
- [x] Services section — it SHALL show the heading "Our Pet Care Services" with three cards (Pet Traning, Hygienic Care, Pet Treatment)
- [x] Video block — it SHALL show the video text and a play button with an accessible label
- [x] Quote section — it SHALL show the heading "Animals has come to mean so much in t live"
- [x] Emergency section — it SHALL show the emergency text and a phone number
- [x] Volunteer section — it SHALL show the heading "We looking for helping hand"
- [x] Footer — it SHALL show the site name "Vetly", an about blurb, link columns, a newsletter signup and social links
- [x] Page composition — Navbar in banner, sections in main, Footer in contentinfo; title "Vetly — Animal Care & Donation Website Template"
- [x] React islands budget — exactly two `<astro-island>` elements (dark-mode toggle + newsletter form), both `client="load"`
