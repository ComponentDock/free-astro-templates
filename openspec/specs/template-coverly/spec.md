# Template: Coverly (Insurance Template)

## Purpose

Coverly is a single-page insurance company landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Shieldguard" website template design (see TEMPLATES.md), built
under a different name (Coverly — coverage, made personal) with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript
(strict), with React islands only where the design needs behaviour,
100% coverage on shared packages and island code.

Source mapping: `apps/coverly` recreates
https://colorlib.com/wp/template/shieldguard/ (ColorLib "Shieldguard" —
insurance company website template).

## Design reference (replication findings)

- **Original:** ColorLib "Shieldguard" — insurance company landing
  template (source: https://colorlib.com/wp/template/shieldguard/).
- **Pointer status:** the TEMPLATES.md screenshot
  (`shieldguard-template-1771943902281.jpg`) is the visual reference —
  airy white-to-ice-blue hero, corporate blue (#2563eb) primary +
  vibrant green (#16a34a) accent, no photography (typography +
  icons/badges), dark gray footer. This Astro port follows the React
  reference (`free-react-templates/apps/coverly`), section-for-section
  — that port already measured the design and recorded every token
  below.
- **Section order (1:1, from the React reference):**
  1. Navbar (`sticky` header island): Shield tile + "ShieldGuard"
     wordmark → `#home`, ten desktop links (`xl:flex`) — About →
     `#home`, Coverage → `#coverage`, Why Us → `#why-us`, Process →
     `#process`, Testimonials → `#testimonials`, Pricing →
     `#calculator`, Blog → `#faq`, FAQ → `#faq`, Services →
     `#coverage`, Contact → `#contact` — the Moon/Sun dark toggle
     persisting `coverly-theme` (`'dark'`/`'light'` string,
     SSR-guarded so light ships), the blue "Get a Quote" pill
     (`sm:inline-flex`) → `#contact`, the hamburger (`xl:hidden`) +
     conditional drawer (`xl:hidden`) closing on link / CTA click.
  2. Hero (`id="home"`, static band with an embedded Typewriter
     island): `bg-gradient-to-b from-primary-50 to-white`, pill badge
     "Trusted by 50,000+ Families", H1 "Protection You Can [typewriter
     tail]" where the tail cycles [Count On, Depend On, Trust In, Rely
     On] character-by-character with a gradient span and a caret, the
     blurb, "Get Free Quote" (`rounded-lg`,
     `shadow-lg shadow-primary-600/25`) → `#contact` + "Call (555)
     567-8901" (`tel:+155****8901`), a 4-stat `dl` (50,000+ Clients
     Protected / 98% Claim Approval / A+ AM Best Rating / 24/7 Support
     Available, labels `sr-only`) and 3 green trust badges (BBB
     Accredited, AM Best Rated, Licensed in 50 States) with BadgeCheck.
  3. Stats band (`aria-label="Key numbers"`, no section id, island):
     `border-y border-gray-200 bg-gray-50`, 4 animated counters —
     Claims Paid $2.5M+ (1 decimal), Active Policies 50K+, Claims
     Approval 99%, Years Trusted 30+ — each in a `counter-<label>`
     wrapper, counting up over 1200ms when they intersect the viewport,
     shipping the final figures when IntersectionObserver is unavailable.
  4. Coverage (`id="coverage"`, static): kicker pill "Coverage Options",
     h2 "Insurance for Every Need", blurb, 6 cards — Auto Insurance
     (Car), Home Insurance (Home), Life Insurance (HeartPulse), Health
     Insurance (Shield), Business Insurance (Briefcase), Umbrella
     Insurance (Umbrella) — each with an icon tile, blurb and "Learn
     More" → `#contact`.
  5. Why Us (`id="why-us"`, static): kicker "Why ShieldGuard", h2 "The
     Smart Choice for Coverage", blurb, 4 cards with green icon tiles —
     Save Up to 35% (PiggyBank), Claims in 24 Hours (Timer), Personal
     Advisors (UserCheck), Digital First (Smartphone).
  6. Process (`id="process"`, static): kicker "How It Works", h2
     "Getting Covered is Easy", blurb, 3 numbered steps (`01` Get a
     Quote, `02` Choose Your Plan, `03` You're Covered).
  7. Calculator (`id="calculator"`, island): GREEN accent kicker pill
     "Savings" (unlike the blue kickers elsewhere), h2 "See How Much
     You Could Save", blurb, form (`noValidate`) with Coverage Type
     select (Auto / Home / Life / Health, Auto preselected, options
     labelled "<type> Insurance"), Current Monthly Premium ($) number
     input (placeholder "e.g., 150"), Age Range select (18-25 / 26-35 /
     36-50 / 51-65 / 65+, 26-35 preselected), a `role="alert"` error
     ("Please enter your current monthly premium.") for an empty or
     non-positive premium, and the green `accent-600` "Calculate
     Savings" button; a valid submit reveals a `role="status"` panel —
     CheckCircle2, "Estimated Annual Savings", "Up to $N/year" where
     `N = round(premium × 12 × 0.2 / 10) × 10`, and the illustration
     disclaimer.
  8. Testimonials (`id="testimonials"`, island): kicker
     "Testimonials", h2 "What Our Clients Say", blurb, 6 quote cards
     paged 3 at a time (4 pages, wrap-around prev/next round buttons,
     "{page+1} / {pageCount}" indicator), each a `figure` with an
     authored `&ldquo;…&rdquo;` blockquote, an initials avatar (first
     letter of each name word, sliced to 2), name and role.
  9. FAQ (`id="faq"`, island): kicker "FAQ", h2 "Common Questions",
     blurb, 6 accordion items, single-open with the FIRST answer open
     on load, `aria-expanded` + rotating ChevronDown, answer revealed
     as a `border-t` paragraph while open, clicking the open item
     collapses it.
  10. Contact (`id="contact"`, island): kicker "Get Started", h2
      "Request Your Free Quote", blurb, `lg:grid-cols-5` split — the
      form card (`lg:col-span-3`: Full Name / Email Address / Phone
      Number / Coverage Type select with "" placeholder "Select a
      coverage type" + 7 types / Message textarea rows=4, per-field
      `role="alert"` validation — name required, regex email, message
      required — then a `role="status"` "Request received!" panel
      naming the visitor; `bg-accent-600` "Request Free Quote" submit)
      and the Contact Information card (`lg:col-span-2`: Phone (555)
      567-8901 `tel:`, Mail info@shieldguard.com `mailto:`, Clock
      Mon-Fri 8am-6pm / Sat 9am-1pm, and the green "Licensed in All 50
      States" note with ShieldCheck).
  11. Footer (static, `bg-gray-900`): brand Shield tile + "ShieldGuard"
      → `#home`, blurb, Coverage / Resources / Company columns (all →
      `#coverage` / `#faq` / `#home`) + Contact Us (tel + mailto), the
      `© 2026 ShieldGuard. All rights reserved.` bar with Privacy
      Policy / Terms of Service / Style Guide → `#home`, and the
      `More templates at{' '}` Component Dock credit →
      `https://www.componentdock.com/`.
- **Design tokens (from the React reference's `index.css`):**
  - Brand primary = the Tailwind blue scale: `#eff6ff` (50) →
    `#172554` (950), 600 `#2563eb` button fill, 700 `#1d4ed8` hover,
    400 `#60a5fa` dark accent.
  - Accent = the green scale: `#f0fdf4` (50) → `#052e16` (950), 600
    `#16a34a` (calculator submit / trust badges / license note), 700
    `#15803d` hover.
  - Neutrals = Tailwind gray (`#f9fafb` … `#030712`), footer
    `bg-gray-900`.
  - Font: **Manrope** (400–800) via one Google Fonts link.
  - `.text-gradient` utility: `linear-gradient(to right,
    var(--color-primary-600), var(--color-accent-600))` for the
    typewriter tail.
  - Shapes: CTAs `rounded-lg` (NOT pill) with `shadow-lg
    shadow-primary-600/25`; nav CTA pill; cards `rounded-2xl`; kickers
    `rounded-full bg-primary-100 px-3 py-1 text-sm` (green
    `bg-accent-100` for the calculator).
- **Recreation decisions:** no photography in the reference — the icon
  /badge-driven aesthetic ships as-is (no `<img>`, no picsum); icons →
  lucide geometry inlined via `Glyph` (islands) / `Icon.astro`
  (static), no icon package; Manrope via Google Fonts; the page ships
  LIGHT by default (no `dark` class) — the Navbar island restores a
  persisted `coverly-theme`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name, anchor
links to the page's sections, a "Get a Quote" button, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Coverly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "ShieldGuard" and links
  to Coverage, Why Us, Process, Testimonials, FAQ, and Contact
- **AND** the navbar SHALL show a "Get a Quote" button and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode
- **AND** the choice SHALL persist in `localStorage` under
  `coverly-theme` while the server render ships light

#### Scenario: Mobile navigation

- **GIVEN** the page is rendered at a mobile viewport
- **WHEN** the user presses the hamburger toggle
- **THEN** a navigation drawer SHALL open with the same links and a
  "Get a Quote" button
- **AND** following a link or the CTA SHALL close the drawer again

### Requirement: Hero section

The system SHALL render a hero with a trust badge, a headline whose tail
types through a word list, a blurb, two call-to-action buttons, a stats
row, and trust badges.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a badge "Trusted by 50,000+ Families"
- **AND** it SHALL contain a level-1 heading "Protection You Can Count
  On" whose tail cycles [Count On, Depend On, Trust In, Rely On]
- **AND** it SHALL show a "Get Free Quote" button and a "Call (555)
  567-8901" link

#### Scenario: Hero stats and trust badges

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the stats "50,000+ Clients Protected", "98%
  Claim Approval", "A+ AM Best Rating", and "24/7 Support Available"
- **AND** it SHALL show the badges "BBB Accredited", "AM Best Rated",
  and "Licensed in 50 States"

### Requirement: Stats band

The system SHALL render a stats band with four counters that animate
when they scroll into view.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the labels Claims Paid, Active Policies,
  Claims Approval, and Years Trusted

#### Scenario: Counter animation

- **GIVEN** the stats band is rendered in a browser
- **WHEN** a counter intersects the viewport
- **THEN** it SHALL count up from 0 to its final figure over ~1200ms
- **AND** without `IntersectionObserver` it SHALL render its final
  figure directly

### Requirement: Coverage section

The system SHALL render a coverage section with six insurance cards.

#### Scenario: Coverage content

- **GIVEN** the page is rendered
- **WHEN** the coverage section is displayed
- **THEN** it SHALL contain a heading "Insurance for Every Need"
- **AND** it SHALL show cards for Auto, Home, Life, Health, Business,
  and Umbrella insurance, each with a "Learn More" link

### Requirement: Why us section

The system SHALL render a why-us section with four value cards.

#### Scenario: Why us content

- **GIVEN** the page is rendered
- **WHEN** the why-us section is displayed
- **THEN** it SHALL contain a heading "The Smart Choice for Coverage"
- **AND** it SHALL show cards for "Save Up to 35%", "Claims in 24
  Hours", "Personal Advisors", and "Digital First"

### Requirement: Process section

The system SHALL render a process section with three steps.

#### Scenario: Process content

- **GIVEN** the page is rendered
- **WHEN** the process section is displayed
- **THEN** it SHALL contain a heading "Getting Covered is Easy"
- **AND** it SHALL show the steps Get a Quote, Choose Your Plan, and
  You're Covered

### Requirement: Savings calculator

The system SHALL render a savings calculator that reveals an estimate
when activated.

#### Scenario: Calculator content

- **GIVEN** the page is rendered
- **WHEN** the calculator section is displayed
- **THEN** it SHALL contain a heading "See How Much You Could Save"
- **AND** it SHALL show a Coverage Type select, a premium input, age
  range options, and a "Calculate Savings" button

#### Scenario: Calculate savings

- **GIVEN** the calculator is displayed
- **WHEN** the user presses "Calculate Savings" with a positive premium
- **THEN** the section SHALL reveal an estimated annual savings value
  of `round(premium × 12 × 0.2 / 10) × 10` dollars

#### Scenario: Empty premium error

- **GIVEN** the calculator is displayed
- **WHEN** the user presses "Calculate Savings" without a valid premium
- **THEN** a `role="alert"` error SHALL appear and no estimate SHALL
  be revealed

### Requirement: Testimonials section

The system SHALL render a testimonials section with six quotes paged
three at a time.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Clients Say"
- **AND** it SHALL show three testimonial quotes with author names on
  the first page

#### Scenario: Paging

- **GIVEN** the testimonials section is displayed
- **WHEN** the user presses the next / previous buttons
- **THEN** the visible quote page SHALL advance / retreat with
  wrap-around
- **AND** the page indicator SHALL read "{n} / 4"

### Requirement: FAQ section

The system SHALL render an FAQ section with accordion items that expand
on activation.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Common Questions"
- **AND** it SHALL show six question items with the first answer open

#### Scenario: Expand answer

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question item
- **THEN** the item's answer SHALL be revealed
- **AND** any other open item SHALL collapse; activating the open item
  SHALL collapse it

### Requirement: Contact section

The system SHALL render a contact section with a quote form and contact
information.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Request Your Free Quote"
- **AND** it SHALL show a form with name, email, phone, coverage type,
  and message fields and a "Request Free Quote" submit button
- **AND** it SHALL show the phone number (555) 567-8901 and the email
  info@shieldguard.com

#### Scenario: Form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits it empty
- **THEN** per-field `role="alert"` errors SHALL appear for name,
  email, and message
- **AND** filling them validly SHALL swap the form for a
  `role="status"` "Request received!" panel naming the visitor

### Requirement: Footer

The system SHALL render a dark footer with link columns, contact
details, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Coverage, Resources, and Company link columns
  and a copyright line
- **AND** it SHALL show a phone number and an email address

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Coverly app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Coverly — Insurance Template"
- **AND** the page SHALL ship light (no `dark` class in the static
  HTML)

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
under `apps/coverly/` may contain "ColorLib"/"Colorlib" or a
colorlib.com URL — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the
commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead. (The visible site brand
"ShieldGuard" is the React reference's own choice of wordmark and is
not provenance.)

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/coverly/` is inspected
- **THEN** none SHALL contain the source site's domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before implementation (this file)
- [x] Island tests at 100% coverage (Glyph, Navbar, Typewriter,
      StatsBand, Calculator, Testimonials, Faq, Contact)
- [x] Build-output test asserts the exported `dist/index.html` contains
      the required sections and the Component Dock footer link
- [x] Section order matches the reference 1:1 (navbar → hero → stats
      band → coverage → why us → process → calculator → testimonials →
      faq → contact → footer)
- [x] Brand tokens in `@theme static`: blue primary `#eff6ff` →
      `#172554` (600 `#2563eb`, 700 `#1d4ed8`), green accent `#f0fdf4`
      → `#052e16` (600 `#16a34a`), Manrope font, `rounded-lg` CTAs
- [x] Hero gradient + typewriter tail (Count On / Depend On / Trust In
      / Rely On); stats band animated counters; green savings
      calculator; paged testimonials; single-open FAQ with the first
      answer open; validating contact form
- [x] Exactly SEVEN `client:load` islands (Navbar, Typewriter,
      StatsBand, Calculator, Testimonials, Faq, Contact); Hero,
      Coverage, Why Us, Process and Footer are static `.astro`
- [x] No photographs (the reference is icon/badge-driven — no `<img>`,
      no picsum); icons inlined as lucide geometry, no icon package
- [x] Dark-mode toggle + `dark:` variants; light ships by default
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] `npx openspec validate --specs` passes for `template-coverly`
