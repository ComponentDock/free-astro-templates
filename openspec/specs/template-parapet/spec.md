# Template: Parapet (Construction Company Template)

## Purpose

Parapet is a single-page construction company landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/parapet` in
free-react-templates (the "Buildcraft" ColorLib free template — see
TEMPLATES.md), built under a different name with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript + React islands
only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Buildcraft" — construction company template
  (source: https://colorlib.com/wp/template/buildcraft/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/parapet`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` pages + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/buildcraft/ and the TEMPLATES.md
  screenshot (`buildcraft-template-1771943678540.jpg`).

✅ **Pointer status — live reference re-probed at Astro prep time
(2026-12-18):** `https://preview.colorlib.com/theme/buildcraft/`
answers **HTTP 200**, 90,728 B `text/html; charset=utf-8` (the size
the React prep recorded); its stylesheet
`https://preview.colorlib.com/theme/buildcraft/_astro/Base.BXLcODiI.css`
is **61,883 B**, sha256
`ed1a848cf75ca8f5b823b92e7f220b21c0c3e52a956fb5daa66d20b95ad5634c`
— identical to the hash the React prep recorded — and carries the
palette and typeface the React port implemented: `#d97706` ×19,
`#f59e0b` ×6, `#b45309` ×6, `#fbbf24` ×12, `#fef3c7` ×2, `#fffbeb` ×1,
`#78350f` ×2, `#0f172a` ×1, **Outfit**. The React prep's note stands:
`apps/parapet` was built from the Cloudflare Pages mirror's tokens
before the migration, and the live preview host's sheet matches those
tokens exactly.

- **Section order (1:1, from the React reference):** Navbar (sticky
  header island: HardHat tile + "Parapet" wordmark → `#home`, five
  desktop links Services / Projects / Process / About / Contact, "Get
  a Quote" CTA → `#contact`, Moon/Sun dark toggle) → Hero (`#home`,
  dark construction photo under a `gray-900/80` navy overlay, badge
  "Trusted by 500+ clients since 1998", H1 "Building Tomorrow's
  Landmarks", blurb, "Get Free Estimate" + "View Our Projects" CTAs,
  four-stat dl) → Stats strip (aria-label "Company statistics",
  border-y: Projects Completed / Years Experience / On-Time Delivery /
  Team Members) → Services (`#services`: "What We Build", six cards —
  Residential Construction, Commercial Buildings, Renovation &
  Remodeling, Interior Design, Project Management, Green Building) →
  Projects (`#projects`: "Our Recent Projects" portfolio — Skyline
  Tower Complex, Riverside Luxury Estates, Metro Innovation Hub,
  Lakeside Residence) → Results (`#results`: "Project Transformations"
  before/after — Home Renovation, Kitchen Remodel) → Process
  (`#process`: "How We Build", four steps — Consultation, Planning,
  Construction, Handover) → About (`#about`: "Building Excellence
  Since 1998" + four-stat grid) → Testimonials (`#testimonials`:
  "What Our Clients Say" carousel, six reviews, five-star ratings) →
  Contact (`#contact`: "Request a Free Quote" form + Phone / Email /
  Address / Office Hours cards) → FAQ (`#faq`: "Frequently Asked
  Questions", five-item accordion) → CTA (aria-label "Start your
  project", amber gradient, "Ready to Start Your Project?") → Footer
  (dark: HardHat brand block, LinkedIn / X / Facebook socials,
  Services / Company / Support columns, contact line, copyright).
- **Design tokens (from the React port's `index.css`, re-probed live at
  prep time):** primary = **amber** ramp `#fffbeb 50 → #fef3c7 100 →
#fde68a 200 → #fcd34d 300 → #fbbf24 400 → #f59e0b 500 → #d97706 600
→ #b45309 700 → #92400e 800 → #78350f 900` (buttons `#d97706`,
  accents `#f59e0b`, hover `#b45309`, highlights `#fbbf24`, icon /
  avatar surfaces `#fef3c7`, washes `#fffbeb`, dark accents
  `#78350f`), hero overlay navy `#0f172a` (slate-900) at 80%, star
  ratings `yellow-400`, light surfaces white/`#f9fafb`, dark surfaces
  `#030712`/`#111827`/`#1f2937`;
  `@custom-variant dark` (class toggle on `<html>` — the design ships
  **light**); **Outfit** (300–800) in one Google Fonts `<link>`. The
  amber `primary` ramp is redeclared after the shared `tokens.css` so
  the shared `Button`/`ButtonLink` default variant paints the design's
  own button color (`bg-primary-600` → `#d97706`, `hover:bg-primary-700`
  → `#b45309`) — exactly what the React port's `index.css` does.
- **Recreation decisions:** no assets copied — the hero photo, four
  project photos and four before/after photos are seeded picsum
  placeholders (`picsum.photos/seed/parapet-1…9/…`); icons are lucide
  geometries inlined as SVG (HardHat, Moon, Sun, ArrowRight, Home,
  Building2, Hammer, Paintbrush, Settings, Leaf, ClipboardList,
  MessagesSquare, KeyRound, Star, ChevronLeft/Right/Down, Phone, Mail,
  MapPin, Clock, Send); brand icons (LinkedIn / X / Facebook) inline
  as filled paths; Google Fonts via `<link>`. The demo's separate pages
  (About, Pricing, Blog, Contact) become in-page anchors in the
  single-page recreation.
- **Interactivity (4 islands, everything else static `.astro`):**
  `Navbar` (`client:load` — Moon/Sun dark flip toggling `.dark` on
  `<html>`), `Testimonials` (`client:load` — six-review carousel with
  prev/next wrap-around and dots), `Faq` (`client:load` — five-question
  accordion, none open first) and `Contact` (`client:load` — five-field
  `noValidate` quote form with custom validation and the
  `role="status"` success panel). Hero / Stats / Services / Projects /
  Results / Process / About / Cta / Footer are static markup.

Parapet lives in `apps/parapet` and uses shared components from
`packages/ui` (Button, ButtonLink, cn) inside the islands; the static
bands mirror the shared components' resolved class sets as plain markup
(a `.astro` page cannot render React components) — the five static
anchor class sets (navbar CTA is the island's own, hero primary, hero
secondary, CTA white, CTA outline) were resolved with the real
`tailwind-merge` via the repo's `cn()` and are asserted verbatim in the
build-output test.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Parapet", anchor links to the page's sections, a "Get a Quote"
button, and a dark-mode toggle button. The navbar SHALL ship as a
React island.

#### Scenario: Navbar content

- **GIVEN** the Parapet page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Parapet" and links to Services, Projects, Process, About, and Contact
- **AND** the navbar SHALL show a "Get a Quote" button and a dark-mode toggle button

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

The system SHALL render a full-width hero with a dark construction
photo background, an acceptance badge, a level-1 headline, a blurb, two
call-to-action links, and a stats row.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the badge "Trusted by 500+ clients since 1998"
- **AND** it SHALL contain a level-1 heading whose text mentions "Building Tomorrow's"
- **AND** it SHALL show a blurb about quality construction for residential and commercial projects
- **AND** it SHALL show "Get Free Estimate" and "View Our Projects" links
- **AND** it SHALL show the stats "500+ Projects Completed" and "25+ Years Experience"

### Requirement: Stats strip

The system SHALL render a stats strip with four labeled counts.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats strip is displayed
- **THEN** it SHALL show "Projects Completed", "Years Experience", "On-Time Delivery", and "Team Members" labels
- **AND** each label SHALL be paired with a numeric value

### Requirement: Services section

The system SHALL render a services section with a heading and six
service cards, each with a title and description.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "What We Build"
- **AND** it SHALL show Residential Construction, Commercial Buildings, Renovation & Remodeling, Interior Design, Project Management, and Green Building
- **AND** each service SHALL show a short description

### Requirement: Projects section

The system SHALL render a projects section with a heading and four
project cards, each with a year, location, title, and description.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain a heading "Our Recent Projects"
- **AND** it SHALL show Skyline Tower Complex, Riverside Luxury Estates, Metro Innovation Hub, and Lakeside Residence
- **AND** each project SHALL show a year and a location

### Requirement: Results section

The system SHALL render a before/after results gallery with a heading
and two renovation pairs.

#### Scenario: Results content

- **GIVEN** the page is rendered
- **WHEN** the results section is displayed
- **THEN** it SHALL contain a heading "Project Transformations"
- **AND** it SHALL show "Home Renovation" and "Kitchen Remodel" treatments
- **AND** each treatment SHALL show "Before" and "After" labels

### Requirement: Process section

The system SHALL render a four-step process section with a heading.

#### Scenario: Process content

- **GIVEN** the page is rendered
- **WHEN** the process section is displayed
- **THEN** it SHALL contain a heading "How We Build"
- **AND** it SHALL show Consultation, Planning, Construction, and Handover steps
- **AND** each step SHALL show a short description

### Requirement: About section

The system SHALL render an about section with a heading, a blurb, and
a stats row.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "Building Excellence Since 1998"
- **AND** it SHALL show a blurb about the company's experience
- **AND** it SHALL show "500+ Projects Completed" and "150+ Team Members" stats

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with a heading,
reviews, star ratings, and previous/next controls. The section SHALL
ship as a React island.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Clients Say"
- **AND** it SHALL show a review with a five-star rating and a reviewer name
- **AND** it SHALL show "Previous testimonial" and "Next testimonial" controls

#### Scenario: Navigating the carousel

- **GIVEN** the testimonials section is displayed
- **WHEN** the user presses the "Next testimonial" control
- **THEN** a different review SHALL be displayed
- **WHEN** the user presses the "Previous testimonial" control
- **THEN** the previous review SHALL be displayed again

### Requirement: Contact section

The system SHALL render a "Request a Free Quote" section with a form
and four contact detail cards. The section SHALL ship as a React
island.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Request a Free Quote"
- **AND** the form SHALL include Full Name, Email Address, Phone Number, Project Type, and Project Details fields
- **AND** it SHALL show Phone, Email, Address, and Office Hours details

#### Scenario: Submitting an incomplete form

- **GIVEN** the contact section is displayed
- **WHEN** the user submits the form without entering a name and a valid email
- **THEN** the form SHALL show validation errors
- **AND** no success message SHALL be shown

#### Scenario: Submitting a valid form

- **GIVEN** the contact section is displayed
- **WHEN** the user fills in a name, valid email, phone, project type, and details and submits
- **THEN** a success message SHALL be displayed
- **AND** the form fields SHALL be replaced by the success message

### Requirement: FAQ section

The system SHALL render an FAQ accordion with a heading and five
questions, each expandable to reveal an answer. The section SHALL ship
as a React island.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show the question "How long does a typical construction project take?"

#### Scenario: Expanding an FAQ item

- **GIVEN** the FAQ section is displayed
- **WHEN** the user presses an FAQ question
- **THEN** the answer for that question SHALL be revealed
- **AND** pressing it again SHALL hide the answer

### Requirement: Emergency CTA section

The system SHALL render an amber gradient call-to-action section with
a heading, a blurb, and two links.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Ready to Start Your Project?"
- **AND** it SHALL show a blurb about a free estimate
- **AND** it SHALL show "Get Free Estimate" and "Call Us Now" links

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, three link
columns, contact details, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Parapet" and a brand blurb
- **AND** it SHALL show Services, Company, and Support columns
- **AND** it SHALL show a copyright line mentioning Parapet

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Parapet app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Parapet — Astro Template"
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
`apps/parapet/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/parapet/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the site name "Parapet" (HardHat tile), the five section links, the "Get a Quote" button and the dark-mode toggle (island, no mobile menu)
- [x] Hero section — the badge "Trusted by 500+ clients since 1998", the level-1 heading "Building Tomorrow's Landmarks", both CTAs, the stats row and the seeded construction photo
- [x] Stats strip — "Projects Completed", "Years Experience", "On-Time Delivery" and "Team Members" labels with values
- [x] Services section — the heading "What We Build" and the six service cards with lucide icons
- [x] Projects section — the heading "Our Recent Projects" and the four project cards with year and location
- [x] Results section — the heading "Project Transformations" and the two Before/After treatment pairs
- [x] Process section — the heading "How We Build" and the four process steps
- [x] About section — the heading "Building Excellence Since 1998", the blurb and the four-stat grid
- [x] Testimonials section — the heading "What Our Clients Say", six reviews, five-star ratings and the carousel controls (island)
- [x] Contact section — the heading "Request a Free Quote", the five form fields, the validation/success states and the four detail cards (island)
- [x] FAQ section — the heading "Frequently Asked Questions", five questions and the accordion behaviour (island)
- [x] Emergency CTA section — the "Ready to Start Your Project?" heading, the blurb and both CTAs
- [x] Footer — the site name "Parapet", the brand blurb, three columns, the socials and the copyright line
- [x] Page composition — header / main / footer landmarks, title "Parapet — Astro Template", exactly 4 islands
- [x] Tokens — the amber primary ramp ships (shared indigo scale absent); Outfit ships; the class-based dark variant exists
