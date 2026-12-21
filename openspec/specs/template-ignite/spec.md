# Template: Ignite (Youth Ministry Landing)

## Purpose

Ignite is a single-page youth ministry / church youth-group landing template
in the free-astro-templates monorepo. It is an Astro recreation of the
ColorLib free "Youthconnect" website template design
(source: https://colorlib.com/wp/template/youthconnect/), built under a
DIFFERENT name (Ignite — evokes the flame mark and the "Rise Higher" brand)
per the monorepo naming mandate (never reuse the ColorLib source name), with
the monorepo stack: Astro (static output, no server adapter) + Tailwind
CSS 4 + TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/ignite` recreates
https://colorlib.com/wp/template/youthconnect/ (ColorLib "Youthconnect" —
free youth ministry / church youth group website template). The primary
implementation reference is the finished React port
`free-react-templates/apps/ignite`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Youthconnect" — free youth ministry / church youth
  group website template; the source demo's internal brand is "Elevate
  Youth"; the recreation brands itself **Ignite Youth** (the React reference
  already made this rename and kept the demo's content — Wednesday gatherings,
  small groups, media, leaders), keeping the same section structure, content
  kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/ignite`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (cyan brand ramp extracted from
  the live demo's stylesheet: 500 `#06b6d4`, 600 `#0891b2`, 700 `#0e7490`,
  navy dark backgrounds `#080716`/`#0f0d24`/`#1e1b4b`, orange accent
  `#f97316`). The TEMPLATES.md screenshot (`youthconnect-template-…jpg`) is
  the visual reference.
- **Photography:** the reference DOES author seeded photos — the hero (1920×1080),
  two featured event cards (800×500), four group cards (600×400), four media
  cards (600×400), the featured message (1600×700) and four leader portraits
  (400×400) — 16 `picsum.photos` seeded URLs shipped as plain `<img>` (no
  local assets, no `astro:assets` pipeline).
- **Section order (1:1, from the React reference):**
  1. Header (island): fixed transparent `header` that gains a translucent
     blurred bar once scrolled (`scrollY > 8`) — Flame tile + "Ignite Youth"
     wordmark → `#home` (accessible name "Ignite Youth home"); five desktop
     links (`hidden lg:flex`): Events / Groups / Watch / About / Parents;
     right cluster: phone icon link (`tel:+155****0123`, accessible name
     "Call Ignite Youth"), dark-mode toggle (`aria-label="Toggle dark mode"`,
     LIGHT by default — the stored value `'dark'` opts in, persisted under
     the `theme` key), the orange "I'm New" pill → `#about`; mobile: the
     `lg:hidden` hamburger with the `#mobile-menu` drawer (the same five
     links + a full-width "I'm New" CTA, closing on link/CTA click or Escape,
     `aria-expanded`/`aria-controls` on the button).
  2. Hero (static): full-viewport `bg-navy-950` band — seeded 1920×1080
     photo at 40% opacity under a navy gradient scrim, badge pill "Wednesdays
     at 6:30 PM" with an orange dot, H1 "Rise Higher" (cyan→orange gradient
     span), the "You weren't made to do life alone…" blurb, two CTAs (cyan
     "Join Us Wednesday" → `#events`, white-outline "Watch Latest Message" →
     `#media`), and the translucent stats `dl` band (300+ Students Weekly /
     25 Small Groups / 12 Leaders).
  3. Events (`#events`, static): `bg-gray-50` band — eyebrow "What's
     Happening", H2 "Upcoming Events", "View All Events" link with
     ArrowRight; two featured photo cards (badge "Featured" orange / green,
     CalendarDays schedule line, H3 name, blurb, "Learn More"/"Register Now"
     link with ArrowRight): Elevate Night, Summer Camp 2025; three small
     cards (date, badge Service/Retreat/Worship, H3 name, Clock time line,
     primary "Register Now" pill): City Serve Day, Spring Retreat, Worship
     Night.
  4. Small groups (`#groups`, ISLAND): eyebrow "Find Your Crew", H2 "Small
     Groups", blurb; three filter chips (`aria-pressed`, single-select
     toggle — the ONLY state in this band, so the whole band ships as an
     island): Guys Groups / Girls Groups / Co-ed Groups; four group cards
     (seeded photo with hover zoom, spots pill, H3 name, blurb, Users
     schedule line): The Forge, Bloom, Foundation, Band of Brothers; accent
     "Find Your Group" pill → `#events`.
  5. Content (`#media`, static): `bg-navy-950` band — eyebrow "Watch &
     Listen", H2 "Latest Content", "View All" link; the featured message
     article (seeded 1600×700 photo, white "Featured Message" badge, H3
     "Who You Really Are", cyan Play disc, "Pastor Tyler · 32:15"); four
     media cards (type pill with Play/Mic/BookOpen icon, duration pill, H4
     title, blurb): Anxious for Nothing (Video 28:42), Dating,
     Relationships & Red Flags (Podcast 45:00), Morning Devotional
     (Devotional 5-Day), Made for More (Video 35:20).
  6. Leaders (`#leaders`, static): eyebrow "Meet the Team", H2 "Our
     Leaders", blurb; four profile cards (round photo, H3 name, role, blurb,
     inline Instagram glyph + handle link → `#leaders`): Tyler Reed
     (@pastortyler), Jessica Reed (@jessreed), Marcus Johnson (@marcusj),
     Sofia Martinez (@sofia.ignite); the volunteer CTA card (navy, H3 "Want
     to Make a Difference?", blurb, accent "Become a Volunteer" pill →
     `#about`).
  7. Testimonials (static): `bg-gray-50` band — eyebrow "Real Stories", H2
     "What Students Say"; three `figure` cards (Quote mark, a 5-star row
     labelled "5 out of 5 stars", blockquoted quote, `figcaption` name +
     grade): Emma T. (11th Grade), Jordan M. (10th Grade), Chris L. (12th
     Grade).
  8. CTA (static): `bg-navy-950` band with a cyan/orange gradient wash — H2
     "Don't Miss Out", blurb, two CTAs (cyan "Plan Your Visit" → `#events`,
     white-outline "Contact Us" → `#about`).
  9. Footer (`bg-navy-950`, static): brand block (Flame tile + "Ignite
     Youth" → `#home`, blurb), the service-times card (3 rows with Clock:
     Wednesdays Elevate Night 6:30 PM / Sundays MS Hangout 9:00 AM / Sundays
     HS Connect 11:00 AM), three `nav` columns (Get Involved / Resources /
     Connect — four `#home` links each), the Location address (MapPin,
     `mailto:youth@igniteyouth.church`, `tel:+155****0123`), the `©` line,
     and the Component Dock credit.
- **Design tokens (from the React reference's `@theme`:** cyan primary ramp
  50–950 (500 `#06b6d4` buttons/gradient start, 600 `#0891b2` hover, 700
  `#0e7490`), navy dark backgrounds (700 `#312e81`, 800 `#1e1b4b`, 900
  `#0f0d24`, 950 `#080716`), orange accent (400 `#fb923c`, 500 `#f97316`
  badges/pills, 600 `#ea580c` hover).
- **Type:** **Bebas Neue** (display headings) + **Plus Jakarta Sans** 400–800
  (body) in one Google Fonts link; `--font-display` = Bebas Neue,
  `--font-sans` = Plus Jakarta Sans.
- **Photography / assets:** 16 seeded picsum photos as plain `<img>`;
  lucide geometry (17 icons) extracted from the reference repo's
  `lucide-react` v1.48.0 modules into `glyphs.ts`; the Instagram mark is the
  reference's own inline SVG. No asset, icon or font package ships.
- **Dark mode:** class-based `.dark` variant on `<html>`; the exported
  document is LIGHT-first (no `dark` class) and an inline head script adds
  it when the persisted `theme` choice is `'dark'`; the Navbar island keeps
  class and stored value in sync.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Ignite Youth", anchor links to the page's sections, a phone link, an
"I'm New" button, a dark-mode toggle, and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Ignite page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Ignite Youth" with a Flame
  icon (accessible name "Ignite Youth home")
- **AND** the navbar SHALL show links labeled Events, Groups, Watch, About,
  and Parents
- **AND** the navbar SHALL show an "I'm New" button and a phone link

#### Scenario: Scrolled state

- **GIVEN** the page is rendered at the top
- **WHEN** the scroll position passes 8px
- **THEN** the header SHALL gain the translucent blurred bar styling
- **AND** it SHALL lose it again when scrolled back to the top

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the choice SHALL persist under the `theme` key as `'dark'` /
  `'light'`
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user presses the hamburger button
- **THEN** the navigation links SHALL become visible in a mobile menu
- **AND** pressing a link, the drawer CTA, or Escape SHALL close it

### Requirement: Hero section

The system SHALL render a full-screen hero with a badge line, a gradient
display headline, a blurb, two call-to-action buttons, and a stats band.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the badge "Wednesdays at 6:30 PM"
- **AND** it SHALL contain a level-1 heading "Rise Higher" with the
  cyan→orange gradient span
- **AND** it SHALL show the blurb about finding your people and growing
  your faith

#### Scenario: Hero call-to-action buttons

- **GIVEN** the hero is displayed
- **WHEN** the user views the hero actions
- **THEN** it SHALL show a "Join Us Wednesday" button → `#events`
- **AND** it SHALL show a "Watch Latest Message" button → `#media`

#### Scenario: Hero stats band

- **GIVEN** the hero is displayed
- **WHEN** the user views the bottom of the hero
- **THEN** it SHALL show the stats "300+ Students Weekly", "25 Small
  Groups", and "12 Leaders"

### Requirement: Events section

The system SHALL render an upcoming events section with featured event
cards and smaller event cards.

#### Scenario: Events content

- **GIVEN** the page is rendered
- **WHEN** the events section (`#events`) is displayed
- **THEN** it SHALL contain a heading "Upcoming Events"
- **AND** it SHALL show a "View All Events" link
- **AND** it SHALL show two featured cards with a "Featured" badge
- **AND** it SHALL show three smaller event cards with a date and a
  "Register Now" button

#### Scenario: Event details

- **GIVEN** the events section is displayed
- **WHEN** the user views the featured event card
- **THEN** it SHALL show the event name "Elevate Night"
- **AND** it SHALL show its schedule "Every Wednesday · 6:30 PM - 8:30 PM"
- **AND** it SHALL show a "Learn More" link

### Requirement: Small groups section

The system SHALL render a small groups section with filter chips and four
group cards, shipped as a React island because the chips filter the cards.

#### Scenario: Groups content

- **GIVEN** the page is rendered
- **WHEN** the groups section (`#groups`) is displayed
- **THEN** it SHALL contain a heading "Small Groups"
- **AND** it SHALL show filter chips for Guys Groups, Girls Groups, and
  Co-ed Groups (each with `aria-pressed`)
- **AND** it SHALL show cards for The Forge, Bloom, Foundation, and Band of
  Brothers
- **AND** it SHALL show a "Find Your Group" button

#### Scenario: Chip filtering

- **GIVEN** the groups section is displayed
- **WHEN** the user presses a chip
- **THEN** only the cards of that category SHALL remain visible
- **AND** the pressed chip SHALL report `aria-pressed="true"`
- **AND** pressing the same chip again SHALL restore all four cards

### Requirement: Content section

The system SHALL render a latest content section with a featured message
and media cards showing a media type and duration.

#### Scenario: Content display

- **GIVEN** the page is rendered
- **WHEN** the content section (`#media`) is displayed
- **THEN** it SHALL contain a heading "Latest Content"
- **AND** it SHALL show the featured message "Who You Really Are"
- **AND** it SHALL show four media cards with titles
- **AND** each media card SHALL show its type (Video / Podcast /
  Devotional) and duration

### Requirement: Leaders section

The system SHALL render a leaders section with four profile cards and a
volunteer call-to-action.

#### Scenario: Leaders content

- **GIVEN** the page is rendered
- **WHEN** the leaders section (`#leaders`) is displayed
- **THEN** it SHALL contain a heading "Our Leaders"
- **AND** it SHALL show four leader cards with name and role
- **AND** each leader card SHALL show a photo, blurb, and Instagram handle

#### Scenario: Volunteer call-to-action

- **GIVEN** the leaders section is displayed
- **WHEN** the user views the end of the section
- **THEN** it SHALL show a "Want to Make a Difference?" call-to-action
- **AND** it SHALL show a "Become a Volunteer" button

### Requirement: Testimonials section

The system SHALL render a testimonials section with student quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Students Say"
- **AND** it SHALL show three quote cards, each with a 5-star row labelled
  "5 out of 5 stars", a quote, a name, and a grade

### Requirement: Final call-to-action

The system SHALL render a closing call-to-action band with two buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain the heading "Don't Miss Out"
- **AND** it SHALL show a "Plan Your Visit" button → `#events`
- **AND** it SHALL show a "Contact Us" button → `#about`

### Requirement: Footer

The system SHALL render a footer with service times, a ministry blurb, link
columns, and contact details.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show service times (Elevate Night 6:30 PM Wednesdays,
  MS Hangout 9:00 AM Sundays, HS Connect 11:00 AM Sundays)
- **AND** it SHALL show columns for Get Involved, Resources, and Connect
- **AND** it SHALL show the contact email and phone number

### Requirement: Interactivity split

The system SHALL ship EXACTLY TWO `client:load` React islands — Navbar
(drawer + scrolled state + dark flip) and Groups (filter chips) — because
those are the only parts of the reference with behaviour. Hero, Events,
Content, Leaders, Testimonials, CtaSection and Footer SHALL be static
`.astro` components shipping no framework JS.

#### Scenario: Island budget

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** exactly two `astro-island` elements SHALL ship, both
  `client="load"` with no props
- **AND** every other section SHALL render as plain static markup

### Requirement: Design tokens and type

The system SHALL re-declare the reference's brand tokens `@theme static`:
the cyan primary ramp 50–950, the navy dark backgrounds and the orange
accent, plus `--font-sans` = Plus Jakarta Sans and `--font-display` = Bebas
Neue, loaded through a single Google Fonts link.

#### Scenario: Tokens in the built stylesheet

- **GIVEN** the built page
- **WHEN** the emitted stylesheet is inspected
- **THEN** it SHALL contain `#06b6d4`, `#0891b2`, `#0e7490`, `#080716`,
  `#0f0d24`, `#1e1b4b`, `#f97316`, `#fb923c`, `#ea580c`
- **AND** the class-based `dark` variant SHALL be compiled
- **AND** both font families SHALL be referenced

### Requirement: Light-first dark mode

The exported document SHALL ship LIGHT by default (no `dark` class on
`<html>`); an inline head script SHALL add the class when the persisted
`theme` choice is `'dark'`, and the Navbar island SHALL keep the class and
the stored value in sync after hydration.

#### Scenario: Document default

- **GIVEN** no stored preference exists
- **WHEN** the exported HTML is inspected
- **THEN** `<html>` SHALL carry no `dark` class
- **AND** the head script SHALL reference `localStorage.getItem('theme')`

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
`apps/ignite/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/ignite/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-ignite` (148
      passed, 0 failed)
- [x] Spec committed before the first test execution and the first build
      (strict spec-first HELD: `e009f44` has no app source; the island
      tests were authored in the same pass as their components after that
      commit, disclosed per precedent)
- [x] TDD: island tests written per component, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [x] `npx astro check` clean (20 files, 0/0/0), `npx eslint .` 0 errors,
      `npx vitest run` green with 100% coverage thresholds, `npm run build`
      produces `apps/ignite/dist/`
- [x] Fidelity: section order 1:1 with the React reference; brand tokens
      (cyan 50–950, navy 700–950, orange accent 400–600, Bebas Neue as
      display) in `@theme static`
- [x] Photography: the 16 seeded picsum photos the reference authors ship
      as plain `<img>`; icons are lucide geometry in `glyphs.ts` (no icon
      package ships) plus the reference's inline Instagram SVG
- [x] TWO `client:load` islands (Navbar, Groups); Hero, Events, Content,
      Leaders, Testimonials, CtaSection and Footer are static `.astro`
- [x] Light-first document (no `dark` class in the exported HTML) +
      class-based `dark:` variants + the prevent-flash inline script; the
      toggle persists the `theme` key as `'dark'`/`'light'`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
