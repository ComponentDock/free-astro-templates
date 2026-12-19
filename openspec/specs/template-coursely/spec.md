# Template: Coursely (E-Learning Platform Landing)

## Purpose

Coursely is a single-page online-learning platform landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Learnhub" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/coursely` recreates
https://colorlib.com/wp/template/learnhub/ (ColorLib "Learnhub" — e-learning
/ online courses platform template).

## Design reference (replication findings)

- **Original:** ColorLib "Learnhub" — e-learning / online courses platform
  template (source: https://colorlib.com/wp/template/learnhub/).
- **Preview URL:** https://preview.colorlib.com/theme/learnhub/ — the React
  prep re-probed it HTTP 200 (100,121 B); the port follows the React
  reference (`free-react-templates/apps/coursely`), section-for-section.
- **Screenshot:**
  https://colorlib.com/wp/wp-content/uploads/sites/2/learnhub-template-1770211181840.jpg
- **Section order (1:1, from the React reference):**
  1. Navbar (fixed, transparent → solid on scroll) — GraduationCap tile +
     "Coursely" wordmark → `#home`, five desktop links (Courses →
     `#courses`, Categories → `#categories`, Instructors → `#instructors`,
     Pricing → `#pricing`, About → `#why-us`), Moon/Sun dark-mode toggle,
     "Get Started" pill → `#pricing`, hamburger + `#mobile-menu` drawer
     closing on link / CTA click.
  2. Hero (`id="home"`, `from-primary-50 to-white` gradient): pill badge
     "Trusted by 50,000+ learners worldwide" with BadgeCheck, H1 "Learn
     Without Limits" ("Limits" in primary), subcopy, two CTAs ("Explore
     Courses" primary → `#courses`, "View Pricing" outline → `#pricing`),
     trust row (4.8 average rating / 30-day money-back guarantee / Lifetime
     access), 4-stat row (50K+ Active Students / 500+ Expert Instructors /
     2,500+ Quality Courses / 95% Success Rate), "Browse Categories" pill →
     `#categories`.
  3. Categories (`#categories`, bg-white): eyebrow "Explore Our Top
     Categories", H2 "Browse by category", 8 cards (icon tile + title +
     course count + arrow): Web Development 156, Data Science 98, UI/UX
     Design 124, Business 87, Digital Marketing 76, Mobile Development 64,
     Cloud & DevOps 112, Photography 43 — each → `#courses`.
  4. Courses (`#courses`, bg-gray-50): eyebrow "Most Popular Courses", H2
     "Courses for every skill level", 4 course cards (thumbnail + BESTSELLER
     / 55% OFF badges, category pill, title, rating + reviews, hours +
     lessons, instructor avatar + name, price / strikethrough old price):
     The Complete Web Development Bootcamp 2032, Machine Learning A-Z: AI,
     Python & R, UI/UX Design: The Complete Guide, AWS Certified Solutions
     Architect 2032.
  5. Why-us (`#why-us`, bg-white): eyebrow "Why Coursely", H2 "The Best
     Platform to Learn New Skills", 4 cards (icon tile + title + blurb):
     Learn at Your Pace, Expert Instructors, Hands-on Projects, Certificates.
  6. Instructors (`#instructors`, bg-gray-50): eyebrow "Our Instructors", H2
     "Learn From the Best", 4 avatar cards (photo, name, role at company):
     Sarah Johnson — Senior Engineer at Google, Michael Chen — ML Engineer
     at Netflix, Emily Rodriguez — Product Designer at Airbnb, David Kim —
     Cloud Architect at AWS.
  7. Testimonials (`#testimonials`, bg-white): eyebrow "Testimonials", H2
     "What Our Students Say", 3 figure cards (5 stars, `&ldquo;` quote,
     avatar, name + role): Alex Thompson — Software Engineer at Stripe,
     Sofia Martinez — Data Scientist at Meta, James Wright — Product
     Designer at Figma. Static — the reference has no carousel.
  8. Pricing (`#pricing`, bg-gray-50): eyebrow "Pricing", H2 "Choose Your
     Learning Path", Monthly/Yearly `role="switch"` with "Save 20%" badge,
     3 tiers — Free $0 ("Get started with free courses"), Pro $29/mo or
     $232/yr ("Perfect for serious learners", "Save $58/year", "Most
     Popular"), Team $49/mo or $392/yr ("For teams and organizations",
     "Save $118/year"); CTAs "Get Started Free" / "Start Learning" →
     `#courses`.
  9. CTA band (`from-primary-600 to-primary-800`): H2 "Ready to Start
     Learning?", subcopy, "Browse Courses" button with arrow → `#courses`,
     note "No credit card required. 7-day free Pro trial. Cancel anytime."
  10. Footer (bg-gray-900): GraduationCap tile + "Coursely" → `#home`,
      blurb, Categories / Company / Support link columns → `#home`, © line +
      cookie notice, Component Dock credit.
- **Visual design:** light page (white / gray-50 bands) with indigo brand
  accents, gradient hero, gradient CTA band, dark gray-900 footer;
  rounded-full pill buttons and badges, rounded-2xl cards, rounded-xl icon
  tiles; class-based dark mode (`.dark` toggled on `<html>` by the navbar
  island).
- **Island split (behaviour vs static):** TWO `client:load` React islands —
  Navbar (drawer + dark flip + scroll variant) and Pricing (billing switch).
  Static `.astro` bands: Hero, Categories, Courses, WhyUs, Instructors,
  Testimonials, CtaBand, Footer.

## Design tokens (from the React reference's `index.css`)

- **Primary (brand indigo):** `#eef2ff` (50) → `#e0e7ff` (100) →
  `#c7d2fe` (200) → `#a5b4fc` (300) → `#818cf8` (400) → `#6366f1` (500) →
  `#4f46e5` (600, button fill / accents) → `#4338ca` (700, hover) →
  `#3730a3` (800) → `#312e81` (900). The primary scale IS the brand color,
  matching the shared `packages/ui` primary scale for the first seven keys;
  the app re-declares the full scale (incl. 800/900) in its own
  `@theme static` so every token ships.
- **Accents:** emerald (`text-emerald-600 dark:text-emerald-400` trust +
  save lines), amber-400 (star fills), `bg-red-800` (BESTSELLER badge),
  `bg-rose-800` (55% OFF badge); Tailwind's gray scale drives the light /
  dark rhythm.
- **Fonts (one Google Fonts link):** "Plus Jakarta Sans" (display,
  `--font-display`) + "Inter" (body, `--font-sans`).
- **Buttons:** rounded-full — indigo primary filled white with
  `shadow-lg shadow-primary-600/25`, white/gray outlined secondary; eyebrow
  pills rounded-full (`bg-primary-100 px-3 py-1 text-sm text-primary-700`).
- **Cards:** rounded-2xl (`border border-gray-100 bg-white shadow-sm`),
  rounded-xl icon tiles.
- **Dark mode:** `@custom-variant dark` active — the navbar island toggles
  `.dark` on `<html>` and persists to `coursely-dark`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Coursely", anchor links to the page's sections, a "Get Started" CTA, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Coursely page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Coursely" and links to
  Courses, Categories, Instructors, Pricing, and About
- **AND** the navbar SHALL show a "Get Started" button and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the choice SHALL persist to `coursely-dark` and the toggle SHALL
  reflect the current mode

#### Scenario: Navbar ships as an island

- **GIVEN** the page is built to static HTML
- **WHEN** the exported document is inspected
- **THEN** the navbar SHALL ship as a single `client:load` React island
  (drawer + dark toggle + scroll variant are behaviour) and the page SHALL
  ship light (`class="dark"` absent) with `data-variant="transparent"`

#### Scenario: Mobile drawer

- **GIVEN** the navbar island is rendered
- **WHEN** the hamburger button is pressed
- **THEN** the `#mobile-menu` drawer SHALL open (aria-expanded true) and
  close again when a drawer link or the drawer CTA is clicked

### Requirement: Hero section

The system SHALL render a gradient hero with a badge, a headline, subcopy,
two CTAs, a trust row, and a stats row.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Learn Without Limits" and
  the badge "Trusted by 50,000+ learners worldwide"
- **AND** it SHALL show "Explore Courses" and "View Pricing" buttons
- **AND** it SHALL show the stats 50K+ Active Students, 500+ Expert
  Instructors, 2,500+ Quality Courses, and 95% Success Rate

#### Scenario: Hero trust row

- **GIVEN** the hero is displayed
- **WHEN** the trust row is inspected
- **THEN** it SHALL show "4.8 average rating", "30-day money-back
  guarantee", and "Lifetime access"

### Requirement: Categories section

The system SHALL render a categories section with eight category cards,
each with an icon, title, and course count.

#### Scenario: Categories content

- **GIVEN** the page is rendered
- **WHEN** the categories section is displayed
- **THEN** it SHALL contain the heading "Browse by category" under the
  eyebrow "Explore Our Top Categories"
- **AND** it SHALL show cards for Web Development (156 courses), Data
  Science, and UI/UX Design (124 courses) with their course counts

### Requirement: Courses section

The system SHALL render a popular courses section with four course cards.

#### Scenario: Courses content

- **GIVEN** the page is rendered
- **WHEN** the courses section is displayed
- **THEN** it SHALL contain the heading "Courses for every skill level"
  under the eyebrow "Most Popular Courses"
- **AND** it SHALL show the course "The Complete Web Development Bootcamp
  2032" with a BESTSELLER badge, rating, hours/lessons meta, instructor and
  price

### Requirement: Why-us section

The system SHALL render a value-proposition section with four cards.

#### Scenario: Why-us content

- **GIVEN** the page is rendered
- **WHEN** the why-us section is displayed
- **THEN** it SHALL contain the heading "The Best Platform to Learn New
  Skills"
- **AND** it SHALL show cards for Learn at Your Pace and Expert
  Instructors

### Requirement: Instructors section

The system SHALL render an instructors section with four instructor cards.

#### Scenario: Instructors content

- **GIVEN** the page is rendered
- **WHEN** the instructors section is displayed
- **THEN** it SHALL contain the heading "Learn From the Best"
- **AND** it SHALL show cards for Sarah Johnson and Michael Chen with
  their companies

### Requirement: Testimonials section

The system SHALL render a testimonials section with three static quote
figures.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the heading "What Our Students Say"
- **AND** it SHALL show three testimonial quotes with author names and
  roles, each rated five stars

### Requirement: Pricing section

The system SHALL render a pricing section with three tiers and a billing
toggle, shipping as a React island.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain the heading "Choose Your Learning Path"
- **AND** it SHALL show Free, Pro, and Team tiers with Pro highlighted
  "Most Popular"

#### Scenario: Billing toggle

- **GIVEN** the pricing section is displayed
- **WHEN** the user switches the billing toggle to yearly
- **THEN** the Pro and Team prices SHALL update to their annual amounts
  ($232 / $392) and the toggle SHALL expose `aria-checked` for its state

#### Scenario: Pricing ships as an island

- **GIVEN** the page is built to static HTML
- **WHEN** the exported document is inspected
- **THEN** the pricing section SHALL ship as a `client:load` island whose
  SSR state shows monthly prices (`$0`/`$29`/`$49`, `aria-checked="false"`)

### Requirement: Call to action

The system SHALL render a closing CTA on a brand gradient with a headline
and a browse button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain the heading "Ready to Start Learning?"
- **AND** it SHALL show a "Browse Courses" button and the note "No credit
  card required. 7-day free Pro trial. Cancel anytime."

### Requirement: Footer

The system SHALL render a footer with link columns and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Categories, Company, and Support link columns
- **AND** it SHALL show a copyright line and a cookie notice

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Coursely page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Coursely — Learning Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/coursely/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/coursely/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before implementation (this file)
- [ ] `npx astro check` clean for `apps/coursely` (0 errors / 0 warnings /
      0 hints)
- [ ] `npx eslint .` exit 0
- [ ] Island tests at 100% coverage (Navbar, Pricing, Glyph) —
      `npx vitest run` green with coverage thresholds
- [ ] Build-output test asserts the exported `dist/index.html` contains
      the required sections, the island SSR states and the Component Dock
      footer link
- [ ] `npm run build` succeeds (`apps/coursely` → `dist/index.html`)
- [ ] Navbar island: GraduationCap tile + "Coursely" wordmark, 5 anchor
      links, "Get Started" CTA, dark toggle, mobile drawer, transparent →
      solid scroll variant
- [ ] Hero: trusted badge, two-tone H1, subcopy, two CTAs, trust row,
      4-stat row, Browse Categories pill
- [ ] Categories: eyebrow + heading + 8 icon cards with course counts
- [ ] Courses: eyebrow + heading + 4 cards with badges, meta, instructor,
      price / old price
- [ ] Why-us: heading + 4 cards
- [ ] Instructors: heading + 4 avatar cards
- [ ] Testimonials: heading + 3 star-rated figure quotes
- [ ] Pricing island: Monthly/Yearly switch + Free/Pro/Team, Pro "Most
      Popular" card, SSR monthly prices
- [ ] CTA: "Ready to Start Learning?" gradient band + note
- [ ] Footer: brand, 3 link columns, © line + cookie notice, Component
      Dock credit
- [ ] Brand tokens in `@theme static`: indigo `#4f46e5` scale
      (#eef2ff…#312e81), Plus Jakarta Sans + Inter in one Google Fonts link
- [ ] Placeholder images via `picsum.photos/seed/coursely-<n>/<w>/<h>`;
      icons from lucide geometry (brand icons as inline SVG)
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
