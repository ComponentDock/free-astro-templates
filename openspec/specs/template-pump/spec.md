# Template: Pump (Gym Fitness Landing)

## Purpose

Pump is a single-page gym/fitness template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib "Muscle" design (see
TEMPLATES.md, lines 228/461/1948), built under the monorepo stack: Astro
(static output) + Tailwind CSS 4 + TypeScript, with React islands only
where the design needs behaviour.

The original is a hot-pink-and-orange gym page: a full-height slider hero
("Fuel Your Body Fitness" / "Be One Of Us" / "Challenge Yourself" / "Get
Your Body Fit"), a "What We Do?" services row (Analyze Your Goal, Work
Hard On It, Improve Your Performance, Achieve Your Perfect Body), a
counter band, a "Welcome To Our Gym" about split, an "Our Coaches" team
(Mark Brook, Sarah Henderson, George Hump, Victor Hump), a "Workout
Classes" grid (Body Building, Aerobic Classes, Weight Lifting, Yoga
Classes), a "Membership Plans" pricing section (One Day Training, Pay
Every Month, 1 Year Membership), a "Successful Stories" testimony band, a
"Recent Blog" row, a "Book an Appointment" band, an Instagram gallery,
and a footer with About Us / Recent Blog / Services / "Have a
Questions?". Pump recreates that structure section-for-section with
matching layout, colors, typography, and content types (no source assets
copied).

## Design reference (replication findings)

- **Original:** ColorLib "Muscle" — free gym website template
  (source: https://colorlib.com/wp/template/muscle/). New name:
  **pump** (gym/fitness motif; single word, no collision with `ls apps/`
  or existing spec folders).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/pump` — ported section-for-section (layout,
  copy, colors, fonts, responsive behaviour); its tests document the
  expected behaviour and were ported with the components.
- **Secondary reference:** live preview
  `https://preview.colorlib.com/theme/muscle/` (DOM analyzed in the
  React pipeline) + the TEMPLATES.md screenshot
  (`muscle-free-template.jpg`): dark hero, pink + orange accents.
- **Section order (1:1 with the React reference):**
  1. Navbar (`header`, sticky, ink #212529): "P" gradient roundel +
     "Pump" wordmark, desktop nav Home / Program / Coaches / Schedule /
     About / Blog / Contact (Home in brand pink), a Search button, a
     Moon/Sun dark-mode toggle (flips `.dark` on `<html>`, persisted as
     `pump-dark`) and an `lg:hidden` hamburger → drawer (`#mobile-menu`,
     block/hidden toggle, links close it).
  2. Hero (`#home`, full-height dark band): four seeded 1600×900 slides
     (background-image layers, only the active at opacity 100, inactive
     `aria-hidden`), a `bg-ink/70` scrim, an eyebrow sub + h1 headline
     per slide ("Fuel Your Body Fitness" / "Be One Of Us" / "Challenge
     Yourself" / "Get Your Body Fit"), a "Get Started" gradient CTA,
     prev/next chevron buttons (`hidden sm:flex`, wrapping) and a dot
     row; auto-advances every 6000 ms.
  3. Services (`#program`, white): image + "Shape Your Body" eyebrow +
     "What We Do?" + four icon-roundel items (Target Analyze Your Goal,
     Dumbbell Work Hard On It, TrendingUp Improve Your Performance,
     Trophy Achieve Your Perfect Body).
  4. Counter (photo band, `bg-ink/80` overlay): 800 Happy Customers /
     350 Perfect Bodies / 2,500 Working Hours / 500 Success Stories
     (Users / HeartPulse / Clock / Award icons).
  5. About (`#about`, light #f8f9fa): "About Pump" eyebrow + "Welcome
     To Our Gym" + copy + three Check highlights + photo.
  6. Coaches (`#coaches`, light): "Shape Your Body" eyebrow + "Our
     Coaches" + four cards (photo, name, role, copy, three brand-social
     links).
  7. Classes (`#schedule`, white): "Gym Classes" eyebrow + "Workout
     Classes" + four cards (photo, icon badge, copy, "Learn More").
  8. Pricing (light): "Pricing Tables" eyebrow + "Membership Plans" +
     three cards (One Day Training $7/Day, Pay Every Month $65/Month —
     featured gradient, 1 Year Membership $125/Year) with Check feature
     lists and "Get Started" buttons.
  9. Testimony (photo band, `bg-ink/85` overlay): "Testimony" eyebrow +
     "Successful Stories" + three glass quote cards (5 stars, blockquote,
     name/role: Gabby Smith Customer, John Carter Gym Member, Mia Turner
     CrossFit Athlete).
  10. Blog (`#blog`, light): "Articles" eyebrow + "Recent Blog" + three
      cards (photo, "date · Admin · N Comments" meta, title, copy, "Read
      More").
  11. Appointment (`#contact`, pink→orange gradient): "Schedule Now"
      eyebrow + "Book a Appointment" + form (First Name, Last Name,
      Date, Time, Phone, Message — required on first/last/phone) →
      success swap ("Thanks, {firstName}! We'll confirm your
      appointment shortly.").
  12. Gallery (white): "Gallery Photo" eyebrow + "Instagram" + six
      seeded tiles with an Instagram hover overlay.
  13. Footer (night #1a1d21): About Us (wordmark + blurb + three
      brand-social links) / Recent Blog / Services / "Have a Questions?"
      (MapPin / Phone / Mail rows) + copyright + Component Dock credit.
- **Design tokens (measured from the reference's `css/style.css` via
  the React recreation):** brand hot pink **#fd0054** with orange
  **#fd6b00** (gradient roundels, icon badges, featured pricing, the
  appointment band), ink **#212529** text/bands, body gray **#999999**,
  light **#f8f9fa** section bands, night **#1a1d21** footer; pink
  `--color-primary-50…900` scale so the shared ui Button/ButtonLink
  `primary` variants resolve to the brand pink.
- **Fonts:** "Barlow Semi Condensed" (one Google Fonts link, weights
  400–900) fills `--font-sans` AND `--font-display` — the reference
  ships a single family and the React recreation's `font-display`
  utility resolves to it.
- **Recreation decisions:** static `.astro` for every band the
  reference wires no behaviour to (Services, Stats, About, Coaches,
  Classes, Pricing, Testimony, Blog, Gallery, Footer); React islands
  only where behaviour exists — **Navbar** (dark toggle + mobile
  drawer), **Hero** (4-slide auto-advancing slider) and **Appointment**
  (submit → success form); all images picsum-seeded
  (`picsum.photos/seed/pump-N/w/h`); icons are inline lucide geometry
  (island glyphs in `Glyph`, static band icons in `Icon.astro`, brand
  glyphs in `BrandIcon`) — no icon package ships. The dark preference
  persists as `pump-dark` (mount-only read so the exported HTML always
  ships the light default, plus a prevent-flash head script).

Pump lives in `apps/pump` and uses shared utilities/components from
`packages/ui` (cn, Button, ButtonLink, Card, Badge).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Pump",
seven section links, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Pump page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Pump" and links Home,
  Program, Coaches, Schedule, About, Blog and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode
- **AND** the choice SHALL be persisted (`pump-dark`) and restored on
  the next load

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile width
- **WHEN** the user presses the hamburger button
- **THEN** the `#mobile-menu` drawer SHALL open with the same seven
  links
- **AND** pressing a link or the button again SHALL close it

### Requirement: Welcome hero

The system SHALL render a full-width hero slider with four slides.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero slider is displayed
- **THEN** it SHALL show a level-1 headline ("Fuel Your Body Fitness",
  "Be One Of Us", "Challenge Yourself", "Get Your Body Fit")
- **AND** it SHALL show the per-slide eyebrow text and a "Get Started"
  call to action

#### Scenario: Slider controls

- **GIVEN** the hero slider is displayed
- **WHEN** the user presses the previous/next buttons or a dot
- **THEN** the slider SHALL move to the adjacent slide, wrapping at the
  ends, or jump to the selected slide

#### Scenario: Auto-advance

- **GIVEN** the hero slider is displayed
- **WHEN** 6000 ms pass without interaction
- **THEN** the slider SHALL advance to the next slide
- **AND** the timer SHALL be cleared when the component unmounts

### Requirement: What We Do

The system SHALL render a "What We Do?" section with at least four
cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "What We Do?"
- **AND** it SHALL render four cards (Analyze Your Goal, Work Hard On
  It, Improve Your Performance, Achieve Your Perfect Body) with inline
  SVG icons

### Requirement: Counter band

The system SHALL render a photo counter band with four statistics.

#### Scenario: Counter content

- **GIVEN** the page is rendered
- **WHEN** the counter band is displayed
- **THEN** it SHALL show 800 Happy Customers, 350 Perfect Bodies, 2,500
  Working Hours and 500 Success Stories

### Requirement: Welcome To Our Gym

The system SHALL render an about split with a highlight list.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "Welcome To Our Gym"
- **AND** it SHALL list the three highlights (Certified personal
  trainers, Modern strength & cardio equipment, Flexible membership
  options)

### Requirement: Our Coaches

The system SHALL render an "Our Coaches" section with at least four
member cards.

#### Scenario: Coach cards

- **GIVEN** the page is rendered
- **WHEN** the coaches section is displayed
- **THEN** it SHALL show the heading "Our Coaches"
- **AND** it SHALL render four member cards (Mark Brook, Sarah
  Henderson, George Hump, Victor Hump)

### Requirement: Workout Classes

The system SHALL render a "Workout Classes" section with at least four
class cards.

#### Scenario: Class cards

- **GIVEN** the page is rendered
- **WHEN** the classes section is displayed
- **THEN** it SHALL show the heading "Workout Classes"
- **AND** it SHALL render four class cards (Body Building, Aerobic
  Classes, Weight Lifting, Yoga Classes)

### Requirement: Membership Plans

The system SHALL render a "Membership Plans" section with at least
three pricing cards.

#### Scenario: Pricing cards

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Membership Plans"
- **AND** it SHALL render three pricing cards (One Day Training, Pay
  Every Month, 1 Year Membership)
- **AND** the middle plan SHALL render in its featured (gradient) state

### Requirement: Testimony band

The system SHALL render a "Successful Stories" testimony band.

#### Scenario: Testimony content

- **GIVEN** the page is rendered
- **WHEN** the testimony band is displayed
- **THEN** it SHALL show the heading "Successful Stories"
- **AND** it SHALL render three quotes with five-star ratings

### Requirement: Recent Blog

The system SHALL render a "Recent Blog" section with at least three
post cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Recent Blog"
- **AND** it SHALL render at least three post cards

### Requirement: Appointment band

The system SHALL render a "Book an Appointment" band with a working
form.

#### Scenario: Appointment content

- **GIVEN** the page is rendered
- **WHEN** the appointment band is displayed
- **THEN** it SHALL show the heading "Book a Appointment"
- **AND** it SHALL show First Name, Last Name, Date, Time, Phone and
  Message fields and an "Appointment" submit button

#### Scenario: Appointment success

- **GIVEN** the user fills in the required fields
- **WHEN** the user submits the appointment form
- **THEN** the form SHALL swap to a confirmation naming the first name

### Requirement: Instagram gallery

The system SHALL render an Instagram gallery with six photo tiles.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery is displayed
- **THEN** it SHALL show the heading "Instagram"
- **AND** it SHALL render six seeded photo tiles with Instagram labels

### Requirement: Footer

The system SHALL render a footer with the site name and link columns.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Pump"
- **AND** it SHALL show link columns (About Us, Recent Blog, Services)
  and the "Have a Questions?" contact list

### Requirement: Static build output

The page SHALL ship as a static export: `astro build` SHALL emit
`dist/index.html` whose HTML contains every band above in section order,
the default (light) document state, and exactly the Navbar, Hero and
Appointment islands in their SSR defaults (drawer closed, first slide
active, form shown). `.astro` files cannot be instrumented by the
coverage provider, so this requirement is verified by the build-output
test against `dist/` (see docs/verification.md) plus a clean
`npx astro check`.

#### Scenario: Exported document

- **GIVEN** `npm run build` has run for `apps/pump`
- **WHEN** `dist/index.html` is inspected
- **THEN** it SHALL contain one header, one main, one footer and the
  section ids `home`, `program`, `about`, `coaches`, `schedule`, `blog`,
  `contact` in document order
- **AND** it SHALL ship exactly three `client="load"` islands with the
  SSR defaults (no `dark` class in the document)

#### Scenario: Type and lint cleanliness

- **GIVEN** the implementation is complete
- **WHEN** `npx astro check` and `npx eslint .` run
- **THEN** both SHALL report zero errors, zero warnings and zero hints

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
under `apps/pump/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/pump/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — site name "Pump", seven section links and a dark-mode toggle persisted as `pump-dark`
- [x] Mobile menu — opens with the seven links and closes on link or toggle
- [x] Welcome hero — four-slide slider with h1 headlines, eyebrows, Get Started CTA, arrows, dots and 6000 ms auto-advance
- [x] What We Do — heading "What We Do?" and four icon cards
- [x] Counter band — 800 / 350 / 2,500 / 500 with their labels
- [x] Welcome To Our Gym — heading and the three Check highlights
- [x] Our Coaches — heading and four coach cards
- [x] Workout Classes — heading and four class cards
- [x] Membership Plans — heading, three cards, featured middle plan
- [x] Successful Stories — heading and three five-star quotes
- [x] Recent Blog — heading and three post cards
- [x] Appointment band — heading, six fields, submit → confirmation
- [x] Instagram gallery — heading and six tiles
- [x] Footer — "Pump", About Us / Recent Blog / Services columns, "Have a Questions?" list
- [x] Static build output — dist/index.html carries every band in order and exactly three SSR-default islands
- [x] `npx astro check` 0 errors / 0 warnings / 0 hints and `npx eslint .` clean
