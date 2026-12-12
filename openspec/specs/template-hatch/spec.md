# Template: Hatch (App Landing Page)

## Purpose

Hatch is a single-page app landing template in the free-astro-templates
monorepo. It is an Astro recreation of the free "Apps" design (see
TEMPLATES.md), built under a different name with the monorepo stack: Astro
(static output) + Tailwind CSS 4 + TypeScript, with React islands only where
the design genuinely has behaviour. The app ships as **Hatch**
(`apps/hatch`) — an original app-promo name; the source design's own name is
never reused as the app folder, package or brand (binding rule: new name per
template).

The original design is a blue/cyan app-marketing landing page: a dark photo
hero with a pill CTA, a three-card category grid, an about split, three
service tiles, a play-video band, three feature tiles, three pricing plans,
an FAQ accordion with a stats row, a gradient download CTA with store
buttons, and a dark multi-column footer with a newsletter form. Hatch
follows the same structure and tokens and adds the repo's standard
dark-mode toggle. All imagery is recreated with seeded placeholder images
(no assets copied).

## Design reference (replication findings)

- **Original:** free app landing / software showcase template (source link
  kept in TEMPLATES.md).
- **Primary reference for this port:** the React pipeline's finished app
  (`free-react-templates/apps/hatch`), ported section-for-section into
  `.astro` components + React islands.
- **Secondary reference:** live preview
  `https://preview.colorlib.com/theme/apps/` + the screenshot in
  TEMPLATES.md.
- **Structure (1:1, section order, as implemented in the React reference):**
  1. Header — transparent nav (`bg-night/60`) over the dark hero: brand
     "Hatch" with a cyan left border, Home / Service / Features / Pricing /
     FAQ anchors, dark-mode toggle.
  2. Hero (`#home`) — photo background + dark gradient overlay: h1 "The
     Best App in the Universe", blurb, pill "Load More Item" button
     (gradient blue→cyan).
  3. Categories (`#categories`, paper band) — "Latest News from all
     categories" + 3 white shadowed cards with gradient circular icons:
     Maintenance (Wrench), Residental Service (House), Commercial Service
     (Briefcase).
  4. About (`#about`, white) — "We Believe that Interior beautifies the
     Total Architecture" + blurb + pill outline "see details" button,
     rounded photo on the right.
  5. Services (`#service`, paper band) — "Some Features that Made us
     Unique" + 3 white shadowed tiles with gradient circular icons
     (Expert Technicians / Professional Service / Great Support) that
     flip to the gradient on hover.
  6. Video band — full-bleed photo background + dark overlay + centered
     heading "Being unique is the preference" and round gradient play
     button ("Play video" → YouTube).
  7. Features (`#features`, white) — same heading + 3 tiles with pale
     rounded-square icons (Cpu, ShieldCheck, Zap).
  8. Pricing (`#pricing`, paper band) — "Choose the Perfect Plan for you"
     - Standard £199 / Business £399 / Ultimate £499, each with an
       audience line, 5 shared features, pill "Purchase Plan" button.
  9. FAQ (`#faq`, white) — "Frequently Asked Questions" + 3-question
     disclosure accordion + stats row: 5962 Projects Completed, 2394 New
     Projects, 1439 Tickets Submitted, 933 Cups of Coffee (gradient
     numerals).
  10. CTA — full-width blue→cyan gradient band: "Download This App
      Today!" + blurb + App Store / Play Store pill buttons.
  11. Footer (night #222222) — Top Products / Newsletter / Instagram Feed
      columns + copyright bar + socials (GitHub, X, LinkedIn) + Component
      Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Primary gradient **`linear-gradient(0deg, #3ea7ff 0%, #42d1ff 100%)`**
    (blue → cyan) — buttons, icon circles, stat numerals.
  - Cyan **#42d1ff**; light section backgrounds **#f9f9ff**, **#f1f1f1**;
    muted text **#777777**; dark surface **#222222**.
  - Buttons: pill shape (border-radius 25px), line-height 42px, white
    text.
  - Font: **"Poppins"** (Google Fonts, display + body).
- **Recreation decisions:** repo-standard Navbar chrome (dark-mode toggle)
  sits over the dark hero; sections recreated with Tailwind tokens in
  `@theme` (blue primary scale keyed on #3ea7ff, cyan accent, night/paper
  surfaces, Poppins); placeholder images via
  `https://picsum.photos/seed/hatch-<n>/<w>/<h>`; icons from lucide-react
  (Wrench, House, Briefcase, Headphones, LifeBuoy, Cpu, ShieldCheck, Zap,
  Play, Apple, Smartphone, Moon, Sun, ChevronDown, Send) inlined as SVG
  geometries through the app's `Icon.astro` helper (or directly in the
  islands); brand social icons (GitHub, X, LinkedIn) as inline SVG paths;
  no assets copied.

Hatch lives in `apps/hatch`. Most sections are static `.astro` markup; the
page ships exactly three React islands — the dark-mode toggle, the FAQ
accordion (single-open expand/collapse with `aria-expanded`), and the
footer newsletter form (its submit clears the input without navigating,
which static markup cannot do).

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar over the hero with the site name
"Hatch", anchor links to the page's sections (Home, Service, Features,
Pricing, FAQ), and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Hatch page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Hatch" with a cyan left border and links to Home, Service, Features, Pricing, and FAQ
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width dark hero with a photo background and
overlay, a headline, a blurb, and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "The Best App in the Universe"
- **AND** it SHALL show a supporting blurb and a "Load More Item" button

### Requirement: Categories section

The system SHALL render a categories section with a heading and three
category cards, each with an icon, a title, and a blurb.

#### Scenario: Categories content

- **GIVEN** the page is rendered
- **WHEN** the categories section is displayed
- **THEN** it SHALL contain a heading "Latest News from all categories"
- **AND** it SHALL show cards titled "Maintenance", "Residental Service", and "Commercial Service"

### Requirement: About section

The system SHALL render an about section with the heading "We Believe that
Interior beautifies the Total Architecture", a blurb, and a details link.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain the heading "We Believe that Interior beautifies the Total Architecture"
- **AND** it SHALL show a blurb and a "see details" link

### Requirement: Services section

The system SHALL render a services section with a heading and three service
tiles, each with an icon, a title, and a blurb.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Some Features that Made us Unique"
- **AND** it SHALL show tiles titled "Expert Technicians", "Professional Service", and "Great Support"

### Requirement: Video band

The system SHALL render a video band with a heading "Being unique is the
preference" and a play button.

#### Scenario: Video band content

- **GIVEN** the page is rendered
- **WHEN** the video band is displayed
- **THEN** it SHALL contain the heading "Being unique is the preference"
- **AND** it SHALL show a play button with an accessible label

### Requirement: Features section

The system SHALL render a features section with a heading and three
feature tiles, each with an icon, a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Some Features that Made us Unique"
- **AND** it SHALL show tiles titled "Expert Technicians", "Professional Service", and "Great Support"

### Requirement: Pricing section

The system SHALL render a pricing section with three plans, each with a
name, an audience line, a price, a feature list, and a purchase button.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Choose the Perfect Plan for you"
- **AND** it SHALL show plans "Standard" (£199), "Business" (£399), and "Ultimate" (£499), each with a feature list and a "Purchase Plan" button

### Requirement: FAQ and stats section

The system SHALL render a FAQ section with a heading, three questions, and
a stats row with four figures.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions" with three expandable questions ("Are your Templates responsive?", "Does it have all the plugin as mentioned?", "Can i use the these theme for my client?")
- **AND** it SHALL show stats for 5962 Projects Completed, 2394 New Projects, 1439 Tickets Submitted, and 933 Cups of Coffee

#### Scenario: FAQ toggle

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question
- **THEN** the answer SHALL expand and the question SHALL be marked expanded
- **AND** activating it again SHALL collapse it

### Requirement: Call-to-action band

The system SHALL render a download CTA with a heading, a blurb, and two
store buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Download This App Today!" and a blurb
- **AND** it SHALL show "App Store" and "Play Store" buttons

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** the footer SHALL show a "Top Products" link column, a "Newsletter" form, and an "Instagram Feed" image grid
- **AND** the footer SHALL show social links (GitHub, X, LinkedIn) and a copyright line

#### Scenario: Newsletter submit resets the input

- **GIVEN** the newsletter form is filled in
- **WHEN** the user submits the form
- **THEN** the page SHALL NOT navigate away
- **AND** the email input SHALL be cleared

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Hatch page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Hatch — App Landing Template"

### Requirement: React islands budget

The page SHALL ship React islands only where behaviour is required: exactly
three islands — the dark-mode toggle, the FAQ accordion, and the newsletter
form (clear-on-submit). Every other section SHALL be static `.astro`
markup emitting no client JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** the `<astro-island>` elements are counted
- **THEN** there SHALL be exactly three, all hydrated with `client="load"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (repo rule 5). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/hatch/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/hatch/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Hatch" and links to Home, Service, Features, Pricing, and FAQ
- [x] Hero section — it SHALL contain a level-1 heading "The Best App in the Universe" and a "Load More Item" button
- [x] Categories section — it SHALL contain a heading "Latest News from all categories" and cards Maintenance, Residental Service, Commercial Service
- [x] About section — it SHALL contain the heading "We Believe that Interior beautifies the Total Architecture" and a "see details" link
- [x] Services section — it SHALL contain a heading "Some Features that Made us Unique" and three service tiles
- [x] Video band — it SHALL contain the heading "Being unique is the preference" and a play button with an accessible label
- [x] Features section — it SHALL contain a heading "Some Features that Made us Unique" and three feature tiles
- [x] Pricing section — it SHALL contain a heading "Choose the Perfect Plan for you" and plans Standard £199, Business £399, Ultimate £499
- [x] FAQ and stats section — it SHALL contain a heading "Frequently Asked Questions" with three expandable questions and the four stats
- [x] Call-to-action band — it SHALL contain a heading "Download This App Today!" and App Store / Play Store buttons
- [x] Footer — Top Products column, Newsletter form, Instagram Feed grid, socials (GitHub, X, LinkedIn) and copyright line
- [x] Page composition — Navbar in banner, sections in main, Footer in contentinfo; title "Hatch — App Landing Template"
- [x] React islands budget — exactly three `<astro-island>` elements (dark-mode toggle, FAQ accordion, newsletter form), `client="load"`
