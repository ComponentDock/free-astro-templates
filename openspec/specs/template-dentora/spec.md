# Template: Dentora (Dental Clinic Template)

## Purpose

Dentora is a single-page dental clinic landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/dentora` in
free-react-templates (the "Brightsmile" ColorLib free template — see
TEMPLATES.md), built under a different name with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript + React islands
only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Brightsmile" — dental clinic template
  (source: https://colorlib.com/wp/template/brightsmile/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/dentora`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` pages + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/brightsmile/ and the TEMPLATES.md
  screenshot (`brightsmile-template-1771943701965.jpg`).

✅ **Pointer status — live reference re-probed at Astro prep time
(2026-12-18):** `https://preview.colorlib.com/theme/brightsmile/`
answers **HTTP 200**, 98,660 B `text/html; charset=utf-8` (the React
prep's recorded size); its stylesheet
`https://preview.colorlib.com/theme/brightsmile/_astro/Base.C5WGEIoF.css`
is **62,334 B**, sha256
`eecacaeac5e95e168c1d5fc0a686cf12f2cb6890a9e427557579127179d42bfb`
— byte-identical to the hash the React prep recorded — and carries the
palette and typeface the React port implemented: `#0d9488` ×19,
`#14b8a6` ×6, `#0f766e` ×6, `#115e59` ×2, `#ccfbf1` ×2, `#f0fdfa` ×3,
`#030712` ×3, `#111827` ×14, `#1f2937` ×11, `Plus Jakarta Sans`. One
recorded token is absent from the live sheet (as the React prep noted):
the star-rating yellow `#facc15` — the port follows the React app 1:1
for it (the five-star ratings render Tailwind `yellow-400`).

- **Section order (1:1, from the React reference):** Navbar (sticky
  header: Smile tile + "Dentora" wordmark → `#home`, six desktop links
  Services / Team / Why Us / Testimonials / FAQ / Contact, "Book
  Appointment" CTA → `#contact`, dark-mode toggle) → Hero (`#home`,
  badge "Now Accepting New Patients", "Your Smile Deserves the Best
  Care", stats row, office photo) → Stats strip (aria-label "Clinic
  statistics", border-y) → Services (`#services`: six cards — General
  Dentistry, Cosmetic Dentistry, Dental Implants, Orthodontics, Teeth
  Whitening, Emergency Care) → Team (`#team`: three dentists) → Why Us
  (`#why-us`: four features) → Results (`#results`: two before/after
  pairs) → Testimonials (`#testimonials`: carousel, six reviews,
  five-star yellow ratings) → Insurance (`#insurance`: six plans) →
  Emergency CTA (teal gradient, aria-label "Dental emergency") → FAQ
  (`#faq`: five-item accordion) → Contact (`#contact`: "Schedule Your
  Visit" booking form + four info cards) → Footer (dark, four columns).
- **Design tokens (from the React port's `index.css`, re-probed live at
  prep time):** primary = Tailwind **teal** ramp `#f0fdfa 50 → #ccfbf1
100 → #99f6e4 200 → #5eead4 300 → #2dd4bf 400 → #14b8a6 500 →
#0d9488 600 → #0f766e 700 → #115e59 800 → #134e4a 900` (buttons
  `#0d9488`, accents `#14b8a6`, hover `#0f766e`, gradients `#115e59`,
  icon/avatar surfaces `#ccfbf1`, hero wash `#f0fdfa`), star ratings
  `yellow-400 #facc15`, light surfaces white/`#f9fafb`, dark surfaces
  `#030712`/`#111827`/`#1f2937`;
  `@custom-variant dark` (class toggle on `<html>` — the design ships
  **light**); **Plus Jakarta Sans** (300–800) in one Google Fonts
  `<link>`. The teal `primary` ramp is redeclared after the shared
  `tokens.css` so the shared `Button`/`ButtonLink` default variant
  paints the design's own button color (`bg-primary-600` → `#0d9488`,
  `hover:bg-primary-700` → `#0f766e`) — exactly what the React port's
  `index.css` does.
- **Recreation decisions:** no assets copied — the hero photo, three
  portraits and four before/after photos are seeded picsum placeholders
  (`picsum.photos/seed/dentora-1…8/…`); icons are lucide geometries
  inlined as SVG (Smile, Moon, Sun, CalendarCheck, Phone, Stethoscope,
  Sparkles, Bone, Sun, Siren, Cpu, HeartHandshake, CalendarClock,
  ShieldCheck, MapPin, Mail, Clock, Send, Star, ChevronLeft/Right/Down);
  brand icons (Facebook / Instagram / X) inline as filled paths; Google
  Fonts via `<link>`. The demo's separate pages (About, Pricing, Blog)
  become in-page anchors in the single-page recreation.
- **Interactivity (4 islands, everything else static `.astro`):**
  `Navbar` (`client:load` — Moon/Sun dark flip toggling `.dark` on
  `<html>`), `Testimonials` (`client:load` — six-review carousel with
  prev/next wrap-around and dots), `Faq` (`client:load` — five-question
  accordion, none open first) and `Contact` (`client:load` — six-field
  `noValidate` booking form with custom validation and the
  `role="status"` success panel). Hero / Stats / Services / Team / Why
  Us / Results / Insurance / Cta / Footer are static markup.

Dentora lives in `apps/dentora` and uses shared components from
`packages/ui` (Button, ButtonLink, cn) inside the islands; the static
bands mirror the shared components' resolved class sets as plain markup
(a `.astro` page cannot render React components) — the four static
ButtonLink class sets (hero primary, hero outline, CTA white, CTA
outline) were resolved with the real `tailwind-merge` via the repo's
`cn()` and are asserted verbatim in the build-output test.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Dentora", anchor links to the page's sections, a "Book Appointment"
button, and a dark-mode toggle button. The navbar SHALL ship as a React
island.

#### Scenario: Navbar content

- **GIVEN** the Dentora page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Dentora"
- **AND** the navbar SHALL show links to Services, Team, Why Us, Testimonials, and Contact
- **AND** the navbar SHALL show a "Book Appointment" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: No mobile menu

- **GIVEN** the page is rendered at any viewport width
- **WHEN** the navbar is inspected
- **THEN** the navbar SHALL contain only the desktop navigation — the
  reference ships no hamburger menu and this port SHALL NOT invent one

### Requirement: Hero section

The system SHALL render a full-width hero with an acceptance badge, a
level-1 headline, a blurb, two call-to-action links, a stats row, and an
office image.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the badge "Now Accepting New Patients"
- **AND** it SHALL contain a level-1 heading whose text mentions "Your Smile Deserves"
- **AND** it SHALL show a blurb paragraph about modern, gentle dental care
- **AND** it SHALL show "Book Appointment" and "Call (555) 234-5678" links
- **AND** it SHALL show the stats "15+ Years Experience" and "10,000+ Happy Patients"

### Requirement: Stats strip

The system SHALL render a stats strip with four labeled counts.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats strip is displayed
- **THEN** it SHALL show "Happy Patients", "Years Experience", "Expert Dentists", and "Satisfaction Rate" labels
- **AND** each label SHALL be paired with a numeric value

### Requirement: Services section

The system SHALL render a services section with a heading and six service
cards, each with a title and description.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Comprehensive Dental Care"
- **AND** it SHALL show General Dentistry, Cosmetic Dentistry, Dental Implants, Orthodontics, Teeth Whitening, and Emergency Care
- **AND** each service SHALL show a short description

### Requirement: Team section

The system SHALL render a team section with a heading and three dentist
cards, each with a photo, name, role, bio, and education.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL contain a heading "Meet Our Dentists"
- **AND** it SHALL show Dr. Sarah Mitchell, Dr. James Park, and Dr. Maria Santos
- **AND** each dentist SHALL show a role, a bio, and an education entry

### Requirement: Why Us section

The system SHALL render a "why us" section with a heading and four feature
cards.

#### Scenario: Why Us content

- **GIVEN** the page is rendered
- **WHEN** the why-us section is displayed
- **THEN** it SHALL contain a heading "Modern Care You Can Trust"
- **AND** it SHALL show Advanced Technology, Gentle Approach, Flexible Scheduling, and Insurance Friendly
- **AND** each feature SHALL show a short description

### Requirement: Results section

The system SHALL render a before/after results gallery with a heading and
two treatment pairs.

#### Scenario: Results content

- **GIVEN** the page is rendered
- **WHEN** the results section is displayed
- **THEN** it SHALL contain a heading "See the Difference"
- **AND** it SHALL show "Teeth Whitening" and "Cosmetic Veneers" treatments
- **AND** each treatment SHALL show "Before" and "After" labels

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with a heading, six
reviews, star ratings, and previous/next controls. The section SHALL
ship as a React island.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Patients Say"
- **AND** it SHALL show a review with a five-star rating and a reviewer name
- **AND** it SHALL show "Previous testimonial" and "Next testimonial" controls

#### Scenario: Navigating the carousel

- **GIVEN** the testimonials section is displayed
- **WHEN** the user presses the "Next testimonial" control
- **THEN** a different review SHALL be displayed
- **WHEN** the user presses the "Previous testimonial" control
- **THEN** the previous review SHALL be displayed again

### Requirement: Insurance section

The system SHALL render an insurance section with a heading and six
accepted plan cards.

#### Scenario: Insurance content

- **GIVEN** the page is rendered
- **WHEN** the insurance section is displayed
- **THEN** it SHALL contain a heading "We Accept Most Insurance Plans"
- **AND** it SHALL show Aetna, Cigna, Delta Dental, MetLife, United Healthcare, and Blue Cross Blue Shield
- **AND** each plan SHALL be labeled "In-network provider"

### Requirement: Emergency CTA section

The system SHALL render a teal gradient call-to-action section with a
heading, a blurb, and two links.

#### Scenario: Emergency CTA content

- **GIVEN** the page is rendered
- **WHEN** the emergency section is displayed
- **THEN** it SHALL contain a heading mentioning "Dental Emergency"
- **AND** it SHALL show a blurb about same-day emergency appointments
- **AND** it SHALL show "Call Now" and "Book Online" links

### Requirement: FAQ section

The system SHALL render an FAQ accordion with a heading and five
questions, each expandable to reveal an answer. The section SHALL ship
as a React island.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show the question "Do you accept dental insurance?"

#### Scenario: Expanding an FAQ item

- **GIVEN** the FAQ section is displayed
- **WHEN** the user presses an FAQ question
- **THEN** the answer for that question SHALL be revealed
- **AND** pressing it again SHALL hide the answer

### Requirement: Contact section

The system SHALL render a "Schedule Your Visit" section with a booking
form and four contact detail cards. The section SHALL ship as a React
island.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Schedule Your Visit"
- **AND** the form SHALL include Full Name, Email Address, Phone Number, Service Needed, Preferred Date, and Message fields
- **AND** it SHALL show Visit Us, Call Us, Email Us, and Office Hours details

#### Scenario: Submitting an incomplete form

- **GIVEN** the contact section is displayed
- **WHEN** the user submits the form without entering a name and a valid email
- **THEN** the form SHALL show validation errors
- **AND** no success message SHALL be shown

#### Scenario: Submitting a valid form

- **GIVEN** the contact section is displayed
- **WHEN** the user fills in a name, valid email, phone, service, and message and submits
- **THEN** a success message SHALL be displayed
- **AND** the form fields SHALL be replaced by the success message

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, four link
columns, contact details, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Dentora" and a brand blurb
- **AND** it SHALL show Services, Patient Info, Clinic, and Contact Us columns
- **AND** it SHALL show a copyright line mentioning Dentora

### Requirement: Page composition

The system SHALL compose all sections in a single static page with
header, main and footer landmarks, a document title, and exactly four
React islands.

#### Scenario: Full page render

- **GIVEN** the Dentora app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Dentora — Astro Template"
- **AND** the shipped HTML SHALL contain exactly four `client="load"`
  React islands (Navbar, Testimonials, Faq, Contact)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/dentora/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/dentora/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the site name "Dentora" (Smile tile), the six section links, the "Book Appointment" button and the dark-mode toggle (island, no mobile menu)
- [x] Hero section — the badge "Now Accepting New Patients", the level-1 heading "Your Smile Deserves the Best Care", both CTAs, the stats row and the seeded office photo
- [x] Stats strip — "Happy Patients", "Years Experience", "Expert Dentists" and "Satisfaction Rate" labels with values
- [x] Services section — the heading "Comprehensive Dental Care" and the six service cards with lucide icons
- [x] Team section — the heading "Meet Our Dentists" and the three dentist cards with portraits
- [x] Why Us section — the heading "Modern Care You Can Trust" and the four feature cards
- [x] Results section — the heading "See the Difference" and the two Before/After treatment pairs
- [x] Testimonials section — the heading "What Our Patients Say", six reviews, five-star ratings and the carousel controls (island)
- [x] Insurance section — the heading "We Accept Most Insurance Plans" and the six "In-network provider" cards
- [x] Emergency CTA section — the "Dental Emergency" heading, the blurb and both CTAs
- [x] FAQ section — the heading "Frequently Asked Questions", five questions and the accordion behaviour (island)
- [x] Contact section — the heading "Schedule Your Visit", the six form fields, the validation/success states and the four detail cards (island)
- [x] Footer — the site name "Dentora", the brand blurb, four columns, the socials and the copyright line
- [x] Page composition — header / main / footer landmarks, title "Dentora — Astro Template", exactly 4 islands
- [x] Tokens — the teal primary ramp ships (shared indigo scale absent); Plus Jakarta Sans ships; the class-based dark variant exists
