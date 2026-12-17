# Template: Schola (Education Landing)

## Purpose

Schola is a single-page education/e-learning landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Academix" website template (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with React islands only where the design needs
behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Academix" — education template
  (source: https://colorlib.com/wp/template/academix/).
- **Primary reference for this port:** the React recreation at
  `/root/free-react-templates/apps/schola` — it already implemented the
  design faithfully, so this app ports it section-for-section (layout,
  copy, colours, fonts, responsive behaviour). The live preview
  (https://preview.colorlib.com/theme/academix/) and the TEMPLATES.md
  screenshot (`academix-template-1770211029932.jpg`) are secondary
  references.
- **Live preview re-probed at prep time:** `GET
https://preview.colorlib.com/theme/academix/` → **HTTP 200**, 124,316 B
  `text/html`; its single stylesheet
  `https://preview.colorlib.com/theme/academix/_astro/Base.C0cRSdWV.css`
  → **HTTP 200**, 60,932 B, sha256 prefix `d689871f317901` — the same
  sheet the React prep recorded, so the live build still matches the
  design the React port follows.
- **Section order (1:1):**
  1. Navbar (React island): geometric gradient logo tile + "Schola"
     wordmark → `#home`, five desktop links (Courses, Categories,
     Instructors, Pricing, About), "Sign in" → `#login`, "Get Started"
     → `#signup`, Moon/Sun dark-mode toggle, hamburger menu.
  2. Hero (static, `#home`): "New: AI & Machine Learning Track" badge,
     h1 "Forge Your Future with Expert-Led Courses", blurb, "Browse
     Courses" (gradient, `btn-glow`) + "View Pricing" (outline) CTAs;
     right-side course-card visual (bestseller/hours chips, instructor
     row, rating, skill-progress bar); stats strip 100K+ / 500+ / 95% /
     4.9.
  3. Categories (static, `#categories`): "Browse by Category" + 8
     coloured icon tiles (Software Engineering, Creative Design,
     Digital Marketing, Data & Analytics, Cloud & DevOps, Leadership &
     Management, Cybersecurity, Product Management) → `#courses`.
  4. Featured Courses (static, `#courses`): "Featured Courses" + "View
     All Courses" + 5 course cards (image, Bestseller/Sale badges, level
     chip, category, title, instructor, rating, price, "Enroll Now").
  5. Features (static): "Everything You Need to Succeed" + 6 tiles
     (Expert-Led Content, Hands-On Projects, Learn at Your Pace,
     Career Support, Community Access, Certificates) with teal icon
     chips.
  6. Instructors (static, `#instructors`): "Learn from Industry
     Leaders" + 5 profile cards (Dr. Maya Chen, Marcus Thompson, Elena
     Rodriguez, James Okonkwo, Priya Sharma) with role, rating and
     course count.
  7. Testimonials (static): "What Our Learners Say" + 4 quote figures
     (David Park/Spotify, Sophie Williams/Airbnb, Ahmed Hassan/Tesla,
     Rachel Kim/Notion) with five-star rows.
  8. Pricing (React island, `#pricing`): "Choose Your Learning Path" +
     Monthly/Yearly billing switch (Save 25%) + 3 plans — Explorer
     ($0), Professional ($39/mo, Most Popular), Enterprise ($79/mo) —
     and the 30-day money-back note.
  9. CTA band (static): "Ready to Start Your Learning Journey?" +
     "Get Started Free" / "Browse Courses" + three trust bullets.
  10. Footer (static): brand block + blurb + 4 socials (X, LinkedIn,
      YouTube, Instagram), four link-column navs (Categories, Company,
      Support, Legal), copyright line + Component Dock credit.
- **Design tokens extracted from the live sheet (via the React port's
  `index.css`, values confirmed in the preview stylesheet above):**
  - Primary **teal `#008574`** (`--color-primary-500: oklch(55% .14
180)` in the live sheet) with the full 50–900 ramp; used for the
    logo gradient, gradient CTAs, links and active states.
  - Accent **orange `#e65f2a`** (50/100/300/400/500/600/700/900); used
    on the logo gradient, "Bestseller" badge and the "Save 25%" pill.
  - Ink `#111827` (headings); Tailwind `gray` neutrals; light bands
    `bg-gray-100/50` alternate with white; class-based dark mode with
    `gray-950` dark surfaces.
  - Fonts: **"DM Sans"** (body) + **"Space Grotesk"** (display) via one
    Google Fonts `<link>` — the same axes the live sheet declares
    (`--font-sans: "DM Sans"`, `--font-display: "Space Grotesk"`).
  - Rounded-2xl cards with `card-hover` lift, rounded-xl pill buttons,
    gradient CTA with blurred glow (`btn-glow`).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/schola-<n>/<w>/<h>`, 16 images, none lazy — the
  React port ships no `loading` attributes); icons → lucide geometries
  inlined as SVG (static bands via `Icon.astro`, island glyphs inline
  in the TSX); teal primary ramp redeclared after the shared
  `tokens.css` so the shared indigo scale is replaced; Google Fonts
  `<link>`; repo-standard dark-mode toggle + Component Dock footer
  chrome. No source assets copied.

Schola lives in `apps/schola`. Interactive behaviour ships as exactly
**two React islands** (`Navbar` — dark flip + hamburger + mobile menu;
`Pricing` — monthly/yearly billing switch; both `client:load`); every
other section is static `.astro` markup. Islands may use shared React
components from `packages/ui`; static pages render the same class sets
as plain anchors.

**Fidelity note (dangling anchors kept 1:1):** the reference navbar also
links `#about`, `#login` and `#signup`, but the design ships no about
section and no auth pages — the React port leaves those anchors
unresolved and this port does the same (no ids are invented, no layout
changes). The real section anchors are `#home`, `#categories`,
`#courses`, `#instructors` and `#pricing`.

## Design tokens

<!-- brand-claim:2026-12-17 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                                                                                     |
| --------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#008574` | live sheet declares `--color-primary-500: oklch(55% .14 180)` and paints `#008574` (e.g. `.from-primary-500\/10`) — `Base.C0cRSdWV.css` (60,932 B, sha256 `d689871f317901…`) · <https://preview.colorlib.com/theme/academix/> |
| Accent (measured)           | `#e65f2a` | live sheet paints it ×N (e.g. `.bg-accent-500\/20{background-color:#e65f2a33}`) — same stylesheet · <https://preview.colorlib.com/theme/academix/>                                                                            |

Recorded so the palette is machine-readable: the React port's
`index.css` states the same two values, and this row carries them with
the live-sheet evidence. The port's own `@theme static` scale uses the
React port's ramp (`primary-500 #008574`, `accent-500 #e65f2a`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Schola", anchor links to the page's sections, a "Get Started" CTA, and
a dark-mode toggle button. The navbar ships as a React island
(`client:load`) because it owns state (dark-mode class + menu
open/close).

#### Scenario: Navbar content

- **GIVEN** the Schola page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Schola" and links to Courses, Categories, Instructors, Pricing, and About
- **AND** the navbar SHALL show a "Get Started" CTA and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the menu button
- **THEN** a mobile menu SHALL open with the same section links plus the Sign in / Get Started actions
- **AND** the user SHALL be able to close it (close control or link click)

### Requirement: Hero section

The system SHALL render a full-width hero with a badge, a headline, a
blurb, two CTA buttons, a course-card visual, and a stats strip.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Forge Your Future with Expert-Led Courses"
- **AND** it SHALL show a blurb, a "Browse Courses" CTA, and a "View Pricing" CTA
- **AND** it SHALL show a stats strip with "100K+" learners and "500+" expert courses

### Requirement: Categories section

The system SHALL render a categories section with a heading and at
least six category cards.

#### Scenario: Categories content

- **GIVEN** the page is rendered
- **WHEN** the categories section is displayed
- **THEN** it SHALL contain a heading "Browse by Category"
- **AND** it SHALL show at least six category cards including Software Engineering, Creative Design, Digital Marketing, Data & Analytics, Cloud & DevOps, and Cybersecurity

### Requirement: Featured courses

The system SHALL render a featured-courses section with at least three
course cards, each showing a title, category, instructor, rating, and
price.

#### Scenario: Course cards content

- **GIVEN** the page is rendered
- **WHEN** the courses section is displayed
- **THEN** it SHALL contain a heading "Featured Courses"
- **AND** it SHALL show at least three course cards with titles, instructor names, ratings, and prices

### Requirement: Features section

The system SHALL render a features section with a heading and at least
six feature tiles.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything You Need to Succeed"
- **AND** it SHALL show at least six tiles including Expert-Led Content, Hands-On Projects, and Learn at Your Pace

### Requirement: Instructors section

The system SHALL render an instructors section with a heading and at
least four instructor profile cards.

#### Scenario: Instructors content

- **GIVEN** the page is rendered
- **WHEN** the instructors section is displayed
- **THEN** it SHALL contain a heading "Learn from Industry Leaders"
- **AND** it SHALL show at least four instructor cards with names and roles

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and at
least three learner quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Learners Say"
- **AND** it SHALL show at least three quotes attributed to named learners

### Requirement: Pricing section

The system SHALL render a pricing section with a billing-period toggle
and three plans. The section ships as a React island (`client:load`)
because the billing switch changes the rendered prices.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Choose Your Learning Path"
- **AND** it SHALL show three plans: Explorer, Professional, and Enterprise

#### Scenario: Billing toggle

- **GIVEN** the pricing section is displayed
- **WHEN** the user switches the billing period to Yearly
- **THEN** the Professional plan SHALL show its yearly price

### Requirement: CTA band

The system SHALL render a call-to-action band with a headline and two
CTA buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Ready to Start Your Learning Journey?"
- **AND** it SHALL show "Get Started Free" and "Browse Courses" buttons

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Categories, Company, Support, Legal) and a copyright line
- **AND** it SHALL show social links (X, LinkedIn, YouTube, Instagram)

### Requirement: Static-first page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title, shipping exactly two React islands
— the Navbar and the Pricing switch (`client:load`). Every other
section SHALL be static `.astro` markup that ships no client
JavaScript.

#### Scenario: Full page render

- **GIVEN** the Schola app is built
- **WHEN** the exported `dist/index.html` is inspected
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Schola — Education Landing Template"
- **AND** the page SHALL contain exactly two `astro-island`s with `client="load"`

#### Scenario: Static sections ship as HTML

- **GIVEN** the built page
- **WHEN** the hero, categories, courses, features, instructors, testimonials and CTA sections are inspected
- **THEN** they SHALL be plain HTML elements (no island wrapper) with their seeded photos inlined

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/schola/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/schola/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Schola" and links to Courses, Categories, Instructors, Pricing, and About, plus the dark-mode toggle and mobile menu (island test)
- [x] Hero section — it SHALL contain a level-1 heading "Forge Your Future with Expert-Led Courses", both CTAs and the stats strip
- [x] Categories section — it SHALL contain a heading "Browse by Category" and eight category cards
- [x] Featured courses — it SHALL contain a heading "Featured Courses" and five course cards with titles, instructors, ratings and prices
- [x] Features section — it SHALL contain a heading "Everything You Need to Succeed" and six feature tiles
- [x] Instructors section — it SHALL contain a heading "Learn from Industry Leaders" and five instructor cards with names and roles
- [x] Testimonials section — it SHALL contain a heading "What Our Learners Say" and four attributed quotes
- [x] Pricing section — it SHALL contain a heading "Choose Your Learning Path", three plans and the billing switch (island test)
- [x] CTA band — it SHALL contain a heading "Ready to Start Your Learning Journey?" and both buttons
- [x] Footer — it SHALL show link columns (Categories, Company, Support, Legal) and a copyright line with four socials
- [x] Static-first page composition — two islands (`Navbar`, `Pricing`, both `client:load`), all other sections static HTML, title "Schola — Education Landing Template" (build-output test)
- [x] Design tokens — teal `#008574` primary ramp + orange `#e65f2a` accent + the DM Sans / Space Grotesk axes ship in the built stylesheet, shared indigo scale replaced (build-output test)
