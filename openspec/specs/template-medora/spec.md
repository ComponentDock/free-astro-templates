# Template: Medora (Medical Clinic Website Template)

## Purpose

Medora is a single-page medical clinic website template in the
free-astro-templates monorepo. It is an Astro recreation of the "Medical
Wordpress Themes" category design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with React islands only where the design needs
behaviour.

The original is a classic trustworthy medical-clinic corporate landing
page: a thin light-grey utility bar (FEES & INSURANCE / REQUEST AN
APPOINTMENT links, a decorative search input, an emergency phone line), a
white sticky header with a bold blue wordmark and a caps nav with an
active-link underline, a full-width doctor-photo hero with a dark
semi-transparent caption box ("QUALITY CARE" + "Your Health Is Our
Priority." + paragraph + blue LEARN MORE button), a blue gradient
quick-access band with four tiles (Departments / Medical Services / Find
a Doctor / Request an Appointment), a white "Welcome to Medora Clinic"
text+photo section, a six-card departments grid (Cardiology, Pediatrics,
Orthopedics, Neurology, Dental Care, Emergency), a four-card doctors
grid, a "Modern Medical Facilities" text+photo section, an appointment
section (validated request form + clinic information), and a dark navy
footer with wordmark, quick links, departments, contact columns, © bar
and a Component Dock credit. Medora recreates that structure
section-for-section with matching layout, colors, typography and content
types (no source assets copied).

## Design reference (replication findings)

- **Original:** the "Medical Wordpress Themes" category item
  (source: https://colorlib.com/wp/template/medical-wordpress-themes/).
  Recreated under the NEW name **Medora** (`apps/medora`, package
  `@free-astro-templates/medora`).
- **Primary reference:** the React pipeline's finished `apps/medora`
  (Vite + React 19) — ported section-for-section into `.astro`
  components, with the two behaviours (navbar drawer, appointment form)
  kept as React islands.
- **Source link behavior:** the category URL does NOT resolve to a demo —
  it 301-redirects twice to the roundup article "10 Best Free Medical
  WordPress Themes 2026". The `preview.colorlib.com/theme/medical-wordpress-themes/`
  preview returns HTTP 404 and the slug is absent from the preview map.
  This item is a category page, not a demo-hosting template — per the
  replication fallback rule the **screenshot is the primary visual
  reference** (`medical-website-templates.jpg`, the hero of the HealthFlex
  medical clinic demo) and the React recreation is the section-by-section
  source of truth.
- **Section order (1:1 with the React reference):**
  1. Utility bar: "Fees & Insurance" + "Request an Appointment" links,
     decorative search input, "Emergency Line (+1) 555-0199-005".
  2. Navbar (island): "Medora" wordmark → `#home`, six caps links
     (Home, About, Departments, Services, Doctors, Contact), active
     underline on Home, hamburger → full-screen drawer.
  3. Hero (`#home`): full-width seeded photo + dark overlay caption box on
     the right — "Quality Care", "Your Health Is Our Priority.",
     paragraph, blue "Learn More" pill → `#departments`.
  4. Feature bar (no id, `aria-label="Quick access"`): blue gradient
     `#0c65ae → #6cb4f2` band, four tiles with white lucide icons + caps
     labels + subtexts, each anchor-scrolling to its section.
  5. Welcome (`#about`): "Welcome to Medora Clinic" + two paragraphs left,
     seeded building photo right.
  6. Departments (`#departments`): "Our Departments" + blurb + six cards
     (icon roundel, title, one-line description).
  7. Doctors (`#doctors`): "Meet Our Doctors" + blurb + four cards
     (seeded portrait, name, specialty).
  8. Facilities (`#facilities`): "Modern Medical Facilities" + paragraph +
     "Schedule a Visit" pill → `#appointment`, seeded photo right.
  9. Appointment (`#appointment`): "Request an Appointment" + blurb, the
     five-field validated form (name, email, phone, department select,
     message) as a React island, and the "Clinic Information" column
     (address, phone, email, hours).
  10. Footer: dark navy — wordmark → `#home`, blurb, four social roundels,
      Quick Links / Departments / Contact columns, © bar + Component Dock
      credit.
- **Design tokens (from the reference's page CSS + screenshot):** brand
  blue `#1a73e8`, accent dark `#1464cc`, ink `#111827`, body `#374151`,
  mist `#4b5563`, paper `#f5f6f7`, charcoal (footer) `#0f1b2d`, quick-
  access gradient `#0c65ae → #3a9ef3 → #6cb4f2`; system sans-serif stack
  (no Google Font import); section rhythm 80–100px, max-width ~1200px.

## Recreation decisions

- The deliverable is a **single-page medical clinic website template** in
  the style of the screenshot — this is what the category image depicts
  and what "Medical Wordpress Themes" means as a template type.
- Brand name "Medora" replaces the demo's brand words; the source's brand
  words never appear as the brand.
- Photos → seeded picsum placeholders
  (`picsum.photos/seed/medora-<slug>/<w>/<h>`); the hero photo is
  darkened with a dark overlay; no assets copied.
- Icons → lucide geometries extracted from the reference repo's
  `lucide-react` v1.48.0 icon modules, rendered by the static
  `Icon.astro` (paths + circles + rects) in static bands and by the
  island's `Glyph.tsx` (paths — Menu / X); brand/social icons → inline
  SVG `BrandIcon` paths. No icon package ships.
- The hero carousel arrows from the screenshot are omitted — the React
  reference renders a single slide; the chat widget is blog/demo
  furniture and is not recreated.
- The utility-bar search input is decorative (a non-functional input with
  a search icon), as the reference renders it.
- Dark mode: the reference declares a class-based `dark` custom variant
  but ships NO toggle and no `dark:` classes in its markup — the port
  ships no head theme script and no storage reads; the exported HTML is
  the light default.
- Exactly TWO React islands ship: **Navbar** (mobile drawer) and
  **AppointmentForm** (zod-validated five-field form). Everything else —
  utility bar, hero, feature bar, welcome, departments, doctors,
  facilities, the appointment band chrome (heading, blurb, clinic info)
  and the footer — is static `.astro`: the reference wires no behaviour
  in them, so islanding them would ship JS the design does not need.

## Requirements

### Requirement: Utility bar

The system SHALL render a thin top utility bar above the header with
contact information and an appointment link.

#### Scenario: Utility bar content

- **GIVEN** the Medora page is rendered
- **WHEN** the page loads
- **THEN** a thin light-grey bar SHALL appear above the header (hidden
  below `sm`)
- **AND** it SHALL show a phone line ("Emergency Line (+1) 555-0199-005")
  and a "Request an Appointment" link
- **AND** the appointment link SHALL scroll to the appointment section
- **AND** it SHALL show a decorative search input with a search icon

### Requirement: Sticky white header

The system SHALL render a white sticky header with the "Medora" wordmark
and a caps navigation menu with an active-link underline.

#### Scenario: Header content

- **GIVEN** the Medora page is rendered
- **WHEN** the header is displayed
- **THEN** it SHALL show the wordmark "Medora" on the left in bold blue
- **AND** it SHALL show the uppercase links Home, About, Departments,
  Services, Doctors, and Contact on the right
- **AND** each link SHALL scroll to its section
- **AND** the header SHALL stay fixed at the top on scroll with a white
  background
- **AND** the Home link SHALL be marked as the current page

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** the menu SHALL list every nav link
- **AND** the user SHALL be able to close it
- **AND** choosing a link SHALL close the menu

### Requirement: Hero with overlay caption

The system SHALL render a full-width hero with a doctor photo, a dark
overlay caption box, and a blue CTA button.

#### Scenario: Hero content

- **GIVEN** the hero section is rendered
- **WHEN** it is displayed
- **THEN** it SHALL show a full-width background photo
- **AND** it SHALL show a dark semi-transparent caption box on the right
  with a large bold white heading ("Quality Care") and a sub-headline
  ("Your Health Is Our Priority.")
- **AND** it SHALL show a short supporting paragraph in white
- **AND** it SHALL show a solid blue "Learn More" button

#### Scenario: Hero CTA

- **GIVEN** the hero "Learn More" button is displayed
- **WHEN** the user clicks it
- **THEN** the page SHALL scroll to the departments section
- **AND** hovering the button SHALL darken it to the accent-alt `#1464cc`

### Requirement: Quick-access feature bar

The system SHALL render a row of four blue feature tiles with icons and
labels linking to their sections.

#### Scenario: Feature tiles

- **GIVEN** the feature bar is displayed
- **WHEN** the tiles are rendered
- **THEN** they SHALL appear as a four-column row of tiles on a blue
  gradient band (`#0c65ae` → `#6cb4f2`)
- **AND** each tile SHALL show a white line icon, a caps label
  (Departments, Medical Services, Find a Doctor, Request an Appointment),
  and a short subtext
- **AND** each tile SHALL anchor-scroll to its target section
- **AND** hovering a tile SHALL darken it slightly (black overlay)

### Requirement: Welcome section

The system SHALL render a white welcome/about section with text on the
left and a photo on the right.

#### Scenario: Welcome content

- **GIVEN** the welcome section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Welcome to Medora Clinic"
- **AND** it SHALL show two short paragraphs about the clinic's
  philosophy on the left
- **AND** it SHALL show a building photo on the right

### Requirement: Departments section

The system SHALL render a departments/services grid of six cards.

#### Scenario: Departments grid

- **GIVEN** the departments section is displayed
- **WHEN** the cards are rendered
- **THEN** they SHALL appear in a three-column grid
- **AND** each card SHALL show an icon, a title (Cardiology, Pediatrics,
  Orthopedics, Neurology, Dental Care, Emergency), and a one-line
  description
- **AND** the section SHALL carry the heading "Our Departments"

### Requirement: Doctors section

The system SHALL render a "find a doctor" grid of doctor cards.

#### Scenario: Doctor cards

- **GIVEN** the doctors section is displayed
- **WHEN** the cards are rendered
- **THEN** they SHALL appear in a grid of four cards
- **AND** each card SHALL show a photo, a doctor name, and a specialty
- **AND** the section SHALL carry the heading "Meet Our Doctors"

### Requirement: Facilities section

The system SHALL render a facilities section with text on one side and a
photo on the other.

#### Scenario: Facilities content

- **GIVEN** the facilities section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Modern Medical Facilities"
- **AND** it SHALL show a supporting paragraph, a "Schedule a Visit" CTA
  and a facility photo

### Requirement: Appointment form

The system SHALL render an appointment/contact section with a validated
request form and clinic details.

#### Scenario: Appointment form validation

- **GIVEN** the appointment section is displayed
- **WHEN** the user submits the form with a valid name, email, phone,
  department, and message
- **THEN** the form SHALL show a success state and reset
- **AND** submitting with an invalid email or empty required fields SHALL
  show per-field validation errors and block submission
- **AND** fixing a field SHALL clear that field's error

#### Scenario: Clinic details

- **GIVEN** the appointment section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Request an Appointment" and clinic
  details (address, phone, email, hours) next to the form
- **AND** the phone link SHALL use a `tel:` href and the email link a
  `mailto:` href

### Requirement: Footer

The system SHALL render a dark footer with a copyright line and a
Component Dock credit link.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Medora" wordmark, four social roundels,
  quick links, departments and contact columns
- **AND** it SHALL show a copyright line and a credit linking to
  `https://www.componentdock.com/` branded "Component Dock"

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/medora/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/medora/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npx astro check` clean for `apps/medora` (0 errors / 0 warnings /
      0 hints)
- [ ] `npx eslint .` exits 0 with no diagnostics
- [ ] `npx vitest run` passes with 100% statements/branches/functions/
      lines on `apps/medora/src/**` (island code instrumented; `.astro`
      files verified by `astro check` + the build-output test)
- [ ] `npm run build` succeeds (`apps/medora/dist/` produced) and the
      build-output test asserts the exported HTML: title, landmarks,
      section order, both islands' SSR default states, seeded photos,
      anchor map, tokens and the Component Dock footer credit
- [ ] `npx openspec validate --specs` passes
- [ ] Utility bar shows phone + appointment link + decorative search;
      header sticky white with all six links, active underline, mobile
      menu opens/closes and closes on link click
- [ ] Hero shows full-width photo, dark overlay caption ("Quality Care" /
      "Your Health Is Our Priority."), blue "Learn More" that scrolls to
      departments; hover → `#1464cc`
- [ ] Feature bar renders 4 tiles with icons and subtexts, anchor-scrolls
- [ ] Welcome text+photo, Departments 3-col grid (6 cards), Doctors grid
      (4 cards), Facilities text+photo + "Schedule a Visit"
- [ ] Appointment form validates (name/email/phone/department/message),
      success state resets the form, clinic details alongside
- [ ] Footer dark navy with wordmark, social roundels, three link
      columns, © bar and the Component Dock credit
- [ ] Fidelity: utility bar → header → hero overlay caption → feature bar
      → welcome → departments → doctors → facilities → appointment →
      footer matches the reference order; system sans-serif, `#1a73e8`
      accent, `#1464cc` hover, caps headings, picsum placeholders seeded
      `medora-<slug>`, no copied assets
- [ ] TEMPLATES.md: mark ALL THREE copies (lines 225, 1944, 2328 —
      Medical Wordpress Themes) `[x]`
- [ ] `npm install` at root before committing (lockfile registers
      `apps/medora`)
- [ ] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the PR
