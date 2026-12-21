# Template: Cura (Healthcare Template)

## Purpose

Cura is a single-page medical / healthcare clinic landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Vitality" website template design
(source: https://colorlib.com/wp/template/vitality/), built under a DIFFERENT
name (Cura — Latin for "care", evoking patient-centered medical care, fitting
the clinic's trust-first positioning) per the monorepo naming mandate (never
reuse the ColorLib source name), with the monorepo stack: Astro (static
output, no server adapter) + Tailwind CSS 4 + TypeScript (strict), with React
islands only where the design needs behaviour, 100% coverage on shared
packages and island code.

Source mapping: `apps/cura` recreates
https://colorlib.com/wp/template/vitality/ (ColorLib "Vitality" — medical /
healthcare clinic landing template). The primary implementation reference is
the finished React port `free-react-templates/apps/cura`, ported
section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Vitality" — medical / healthcare clinic landing
  template; the source demo's internal brand is "MediCare / HEALTHCARE
  CENTER"; the recreation brands itself **Cura** instead, keeping the same
  section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/cura`), section-for-section — that port
  already measured the design (the live preview
  `https://preview.colorlib.com/theme/vitality/` answered HTTP 200 on its
  2026-10-22 re-probe, blue build with `primary-600 #2563eb`, and the
  React spec records the palette evidence) and ships the working markup.
  The TEMPLATES.md screenshot (`vitality-template-1770211473540.jpg`) is
  the visual reference.
- **Section order (1:1, from the React reference):**
  1. Top info bar (static): dark blue strip — phone "(555) 123-4567" +
     hours "Mon-Fri: 8:00 AM - 6:00 PM" left, "Emergency: (555)
     911-0000" with warning icon right.
  2. Navbar (island): sticky white `header` (`top-0 z-40 border-b
     bg-white/90 backdrop-blur-lg`) — Cross tile + "Cura" wordmark with
     the "HEALTHCARE CENTER" tagline → `#home`; five desktop links
     (`lg:flex`): Home (`aria-current="page"`) / Services / Doctors /
     About / Contact; right cluster: dark-mode toggle
     (`aria-label="Toggle dark mode"`, LIGHT by default — the stored
     value `'1'` opts into dark mode), the blue "Book Appointment" pill
     (`hidden sm:inline-flex` → `#booking`), and the hamburger
     (`lg:hidden`) with the `#mobile-menu` drawer (the same five links +
     CTA, closing on link click or Escape, `aria-expanded` on the
     button).
  3. Hero (`#home`, static): near-white bg with the faint blue dot
     pattern, clock pill "Trusted by 100,000+ Patients", H1 "Your Health
     Is Our **Top Priority**" (second span in `text-primary-600`), the
     patient-centered blurb, the solid blue "Book Appointment" →
     `#booking` + the outlined rose "Emergency Line" → `tel:`, the trust
     row (3 seeded doctor avatars + "50+ Doctors Board Certified", five
     amber stars with "4.9 out of 5 stars" label, "4.9/5 Rating",
     "2,500+ Reviews"), and the doctor photo with the two floating cards
     (clock tile "24/7 / Emergency Care", green check tile "25+ / Years
     Experience").
  4. Slider strip (island): pale green band (`bg-green-50`) with one
     visible slide card (icon disc + title + text) and a row of four dot
     buttons (`aria-label="Show slide N"`, `aria-current` on the active
     one) — insurance / patient-love / same-day / emergency slides.
  5. Services (`#services`, static): pale-blue pill "Our Services", H2
     "Our Medical Services", description, six service cards (icon disc
     that fills blue on hover, title, text).
  6. Doctors (`#doctors`, static): pill "Our Team", H2 "Meet Our
     Doctors", description, four doctor cards (photo, name, specialty in
     rose, credentials pill).
  7. Booking (`#booking`, island): two-column layout — left rail (pill
     "Book Appointment", H2 "Book Your Appointment", blurb, three
     CheckCircle2 assurances, the HIPAA note card), right column the form
     (Full Name*, Email*, Phone, Department* select, Preferred Date,
     Message) with inline validation and the success panel that replaces
     the form.
  8. Emergency (static, `aria-label="Emergency care"`): `bg-primary-900`
     band — rose siren tile, H2 "24/7 Emergency Care", blurb, the hotline
     "(555) 911-0000" as a big link, rose "Call Emergency Line" → `tel:`.
  9. Testimonials (static, wrapped in `Reveal.astro`): pill
     "Testimonials", H2 "What Our Patients Say", three quote cards
     (Quote glyph, blockquote, five amber stars, name, green treatment
     pill).
  10. Insurance (static, `aria-label="Insurance and payments"`): pill +
      H2 "We Work With Your Insurance" + billing blurb left; six plan
      cards (Aetna, Blue Cross Blue Shield, Cigna, UnitedHealthcare,
      Medicare, Medicaid) and the payment strip (Credit & Debit Cards,
      HSA / FSA Accepted) right.
  11. About (`#about`, static): clinic photo with the floating blue
      "25+ Years / Of Trusted Care" award card, "About Cura" H2, two
      story paragraphs, four stat blocks (25+ Years Experience, 50+
      Doctors Board Certified, 100,000+ Patients Treated, 4.9/5 Patient
      Rating).
  12. Contact (`#contact`, island): pill "Contact", H2 "Contact Us",
      blurb; four detail cards (Call Us / Email Us / Visit Us / Opening
      Hours — phone and email as links) left; the form (Full Name*,
      Email*, Phone, Message*) with inline validation and the "Message
      Sent" success panel right.
  13. Footer (static): dark grey — brand column (Cross tile + "Cura" +
      "HEALTHCARE CENTER" + blurb), Quick Links (Services / Doctors /
      About / Contact), Contact (phone / address / hours), Emergency
      Hotline (rose CTA), bottom bar "© 2026 Cura. All rights reserved."
      + Privacy Policy / Terms of Service, then the Component Dock credit
      line.
  - Extras: skip-to-content link (first focusable element), back-to-top
    floating button (island), cookie banner (island, repo standard),
    class-based dark mode persisted to `cura-dark`, scroll-reveal of the
    testimonials band.
- **Design tokens (from the React reference's `@theme`, which recorded
  them from the live build):** brand **primary = blue** (Tailwind blue
  scale: 50 `#eff6ff` … 600 `#2563eb` buttons/logo, 500 `#3b82f6`
  headline accent, 700 `#1d4ed8` hover, 800 `#1e40af` / 900 `#1e3a8a`
  top bar + emergency band, 950 `#172554`); **accent = rose** (500
  `#f43f5e`, 600 `#e11d48` emergency CTAs); **success = green** (500
  `#10b981`, 600 `#059669` confirmations); rating stars amber `#fbbf24`
  family; neutrals white / gray-950 … gray-50; font **Inter** 400–800
  (one Google Fonts link); rounded shapes `rounded-lg`–`rounded-2xl`,
  section rhythm `py-16 lg:py-24`, content `max-w-7xl`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/cura-<n>/<w>/<h>`); icons → lucide geometry
  extracted from the reference's `lucide-react` modules into `glyphs.ts`,
  rendered by `Icon.astro` (static bands) and `Glyph.tsx` (islands) — no
  icon package ships; forms validate client-side with the reference's
  exact messages (the React port uses a zod schema, this port runs the
  same three rules imperatively so no schema library ships with the
  island); slider = index state + dot navigation; dark mode class-based
  on `document.documentElement`, persisted to `cura-dark`.

Cura lives in `apps/cura`; shared primitives come from
`packages/ui` (`Button`, `ButtonLink`, `cn`).

## Requirements

### Requirement: Top info bar

The system SHALL render a dark blue utility bar above the navbar with phone,
hours, and an emergency hotline.

#### Scenario: Info bar content

- **GIVEN** the Cura page is rendered
- **WHEN** the page loads
- **THEN** the top bar SHALL show the phone number "(555) 123-4567" with a
  phone icon and the hours "Mon-Fri: 8:00 AM - 6:00 PM" with a clock icon
  on the left
- **AND** the top bar SHALL show "Emergency: (555) 911-0000" with a
  warning icon on the right
- **AND** the top bar SHALL have a dark blue background

### Requirement: Navigation bar

The system SHALL render a sticky white navigation bar as a React island
with the site name "Cura", anchor links to the page's sections, a "Book
Appointment" CTA, a dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Cura page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Cura" with a medical-cross
  icon and the tagline "HEALTHCARE CENTER"
- **AND** the navbar SHALL show links to Home, Services, Doctors, About,
  and Contact
- **AND** the navbar SHALL show a blue "Book Appointment" button and a
  dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered (light is the default — the exported
  document ships no `dark` class)
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the choice SHALL persist across reloads (`cura-dark`), and a
  stored dark choice SHALL be restored after hydration without a
  hydration mismatch

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the mobile navigation menu SHALL expand and the button SHALL
  reflect the expanded state via `aria-expanded`
- **AND** pressing Escape SHALL close the menu

### Requirement: Hero section

The system SHALL render a light hero with a trust badge, a blue-accented
headline, a blurb, two CTA buttons, a trust row, and a doctor photo with two
floating cards.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a pill badge with a clock icon reading
  "Trusted by 100,000+ Patients"
- **AND** a level-1 heading "Your Health Is Our Top Priority" whose second
  line ("Top Priority") uses the blue accent treatment
- **AND** the blurb "Experience compassionate, patient-centered healthcare
  with our team of expert physicians and state-of-the-art facilities."

#### Scenario: Hero CTAs

- **GIVEN** the hero is displayed
- **WHEN** the user inspects the hero actions
- **THEN** it SHALL show a solid blue "Book Appointment" button and an
  outlined rose "Emergency Line" button with a phone icon

#### Scenario: Trust row

- **GIVEN** the hero is displayed
- **WHEN** the user inspects the trust indicators
- **THEN** it SHALL show three doctor avatars with "50+ Doctors Board
  Certified"
- **AND** five yellow stars with "4.9/5 Rating" and "2,500+ Reviews"

#### Scenario: Floating cards

- **GIVEN** the hero is displayed
- **WHEN** the user inspects the photo column
- **THEN** a floating card SHALL show a clock icon with "24/7" and
  "Emergency Care"
- **AND** a second floating card SHALL show a green checkmark circle with
  "25+" and "Years Experience"

### Requirement: Slider strip

The system SHALL render a pale green carousel strip as a React island with
dot navigation between the hero and the Services section.

#### Scenario: Carousel navigation

- **GIVEN** the slider strip is displayed
- **WHEN** the page loads
- **THEN** the strip SHALL show the first slide ("We Accept Most Major
  Insurance Plans") with a row of four dot indicators beneath it
- **WHEN** the user activates a dot indicator
- **THEN** the visible slide SHALL change to match the selected dot and
  the dot SHALL carry `aria-current`

### Requirement: Services section

The system SHALL render a Services section with a badge, heading,
description, and six service cards.

#### Scenario: Section header

- **GIVEN** the page is rendered
- **WHEN** the Services section is displayed
- **THEN** it SHALL contain a pale-blue pill badge "Our Services"
- **AND** a heading "Our Medical Services"
- **AND** a description "Comprehensive healthcare services delivered by
  expert physicians using the latest…"

#### Scenario: Service cards

- **GIVEN** the Services section is displayed
- **WHEN** the user inspects the card grid
- **THEN** it SHALL show six service cards, each with an icon, a title,
  and a short description
- **AND** the cards SHALL cover online appointment booking, doctor
  profiles, comprehensive medical services, the 24/7 emergency hotline,
  patient success stories, and insurance & payments

### Requirement: Doctors section

The system SHALL render a Doctors section with doctor profile cards.

#### Scenario: Doctor cards

- **GIVEN** the page is rendered
- **WHEN** the Doctors section is displayed
- **THEN** it SHALL contain a heading naming the section ("Meet Our
  Doctors")
- **AND** it SHALL show four doctor cards, each with a photo, a name, a
  specialty, and credentials (board certification line)

### Requirement: Appointment booking

The system SHALL render an appointment booking form as a React island with
department selection and inline validation.

#### Scenario: Booking form fields

- **GIVEN** the page is rendered
- **WHEN** the booking section is displayed
- **THEN** the form SHALL include fields for name, email, phone, a
  department select, a preferred date, and a message
- **AND** a "Book Appointment" submit button

#### Scenario: Booking validation

- **GIVEN** the booking form is displayed
- **WHEN** the user submits with an invalid or missing email, name, or
  department
- **THEN** the form SHALL show a per-field error with the reference's
  message and SHALL NOT submit

#### Scenario: Booking success

- **GIVEN** the booking form is displayed
- **WHEN** the user submits a valid booking
- **THEN** the form SHALL show the success panel "Appointment Request
  Received" with the personalized confirmation line

### Requirement: Emergency contact section

The system SHALL render an emergency contact band with a hotline.

#### Scenario: Emergency band content

- **GIVEN** the page is rendered
- **WHEN** the emergency section is displayed
- **THEN** it SHALL show "24/7 Emergency Care" messaging and the hotline
  number "(555) 911-0000"
- **AND** it SHALL include a call CTA button

### Requirement: Testimonials section

The system SHALL render a patient testimonials section with quote cards,
revealed on scroll.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the heading "What Our Patients Say"
- **AND** it SHALL show three testimonial cards, each with a quote, a
  patient name, a treatment pill, and a five-star rating
- **AND** the section SHALL fade up the first time it enters the viewport
  (static-band reveal, with an immediate reveal when IntersectionObserver
  is unavailable)

### Requirement: Insurance and payment section

The system SHALL render an insurance and payment information section.

#### Scenario: Insurance content

- **GIVEN** the page is rendered
- **WHEN** the insurance section is displayed
- **THEN** it SHALL show the six accepted plan names as cards plus the
  Credit & Debit Cards and HSA / FSA payment strip
- **AND** it SHALL include the billing/coverage explanatory line

### Requirement: About section

The system SHALL render an About section with a clinic story and a stats
row.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the About section is displayed
- **THEN** it SHALL contain the heading "About Cura"
- **AND** two clinic-story paragraphs
- **AND** a stats row with the metrics 25+ Years Experience, 50+ Doctors
  Board Certified, 100,000+ Patients Treated, and 4.9/5 Patient Rating
- **AND** the photo column SHALL carry the floating "25+ Years / Of
  Trusted Care" award card

### Requirement: Contact section

The system SHALL render a contact section as a React island with a message
form and contact details.

#### Scenario: Contact form

- **GIVEN** the page is rendered
- **WHEN** the Contact section is displayed
- **THEN** it SHALL show Name, Email, Phone, and Message fields with a
  "Send Message" button
- **AND** it SHALL show four contact detail cards including phone, hours,
  and address

#### Scenario: Form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits with an invalid or missing email, name, or a
  message under 10 characters
- **THEN** the form SHALL show a per-field error with the reference's
  message and SHALL NOT submit

#### Scenario: Contact success

- **GIVEN** the contact form is displayed
- **WHEN** the user submits a valid message
- **THEN** the form SHALL show the "Message Sent" success panel with the
  personalized confirmation line

### Requirement: Footer

The system SHALL render a footer with brand info, quick links, contact
columns, and a bottom bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Cura", a short blurb, and quick
  links to Services, Doctors, About, and Contact
- **AND** it SHALL show contact and hours columns plus the emergency
  hotline CTA
- **AND** the bottom bar SHALL show "© 2026 Cura. All rights reserved."
  plus Privacy Policy and Terms of Service links

### Requirement: Accessibility and extras

The system SHALL include a skip-to-content link, a back-to-top button, and
a cookie banner.

#### Scenario: Skip link

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** a "Skip to content" link SHALL be the first focusable element
  and target `#main`

#### Scenario: Back to top

- **GIVEN** the page is scrolled down past 300px
- **WHEN** the user presses the back-to-top button
- **THEN** the page SHALL scroll to the top

#### Scenario: Cookie banner

- **GIVEN** the page is rendered without a stored "accepted" choice
- **WHEN** the user presses "Accept All" or "Decline"
- **THEN** the banner SHALL dismiss and the choice SHALL be stored
- **AND** a stored "accepted" choice SHALL keep the banner hidden on the
  next load (a "declined" choice hides it for the session only)

### Requirement: Static bands verified through the build output

Because `.astro` files cannot be instrumented by the coverage tool, the
static bands SHALL be verified by `npx astro check` plus a build-output
test that asserts the exported `dist/index.html` contains the required
sections, their copy, the island inventory and the Component Dock footer
link (see `docs/verification.md`).

#### Scenario: Build output

- **GIVEN** `npm run build` has produced `apps/cura/dist/`
- **WHEN** `apps/cura/src/build-output.test.ts` runs against the exported
  HTML
- **THEN** it SHALL assert the section order, headings, island count,
  seeded photos, anchors, light-first document, tokens in the built
  stylesheet and the Component Dock credit

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule 5). The credit is chrome, not source content:
it SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/cura/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/cura/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npx openspec validate --specs` passes for `template-cura`
- [ ] Spec committed before the first test execution and the first build
      (section/island source was drafted in the same authoring pass —
      disclosed in the run report)
- [ ] TDD: island tests written per component, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [ ] `npx astro check` clean, `npx eslint .` 0 errors, `npx vitest run`
      green with 100% coverage thresholds, `npm run build` produces
      `apps/cura/dist/`
- [ ] Fidelity: section order 1:1 with the React reference; brand tokens
      (`primary` blue scale, `accent` rose scale, `success` green, Inter
      400–800, `rounded-lg`–`rounded-2xl` shapes) in `@theme static`
- [ ] Images are seeded picsum placeholders (never copied assets); icons
      are lucide geometry in `glyphs.ts` (no icon package ships)
- [ ] SIX `client:load` islands (Navbar, Slider, Booking, Contact,
      CookieConsent, BackToTop); TopBar, Hero, Services, Doctors,
      Emergency, Testimonials, Insurance, About and Footer are static
      `.astro`
- [ ] Light-first document (no `dark` class in the exported HTML) +
      class-based `dark:` variants + the prevent-flash inline script; the
      toggle persists `cura-dark`
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
