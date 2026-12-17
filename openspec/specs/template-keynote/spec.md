# Template: Keynote (AI Conference)

## Purpose

Keynote is a single-page AI conference landing template in the
free-astro-templates monorepo. It is an Astro recreation of the free "Ai
Summit" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with React islands only where the design needs
behaviour.

## Design reference (replication findings)

- **Original:** free "Ai Summit" — AI conference template
  (source: https://colorlib.com/wp/template/ai-summit/).
- **Primary reference for this port:** the React recreation at
  `/root/free-react-templates/apps/keynote` — it already implemented the
  design faithfully, so this app ports it section-for-section (layout,
  copy, colours, fonts, responsive behaviour). The live preview
  (https://preview.colorlib.com/theme/aisummit/) and the TEMPLATES.md
  screenshot (`aisummit-template-1770211095695.jpg`) are secondary
  references.
- **Live preview re-probed at prep time (2026-12-17):** `GET
https://preview.colorlib.com/theme/aisummit/` → **HTTP 200**, 110,070 B
  `text/html`, sha256 `88ad882723a52b55a269527725d60473bcc668f84ccbf8470379c7ab3164a88b`
  (prefix `88ad882723a5…` — identical to the React prep's recorded hash);
  its stylesheet
  `https://preview.colorlib.com/theme/aisummit/_astro/index.Dbq_dtys.css`
  → **HTTP 200**, 44,737 B, sha256
  `ea44ccd13c7c872e1aa4d9d7b9885f72577bdce23552033e32ec5d5ca2fed22f`
  (prefix `ea44ccd13c7c…` — identical to the React prep's hash) carrying
  the green primary `oklch(60% .2 195)` ×5 (plus ×4 alpha `.3` / ×3
  `.5` variants) and `font-family:Space Grotesk` / `font-family:Outfit` /
  `font-family:JetBrains Mono`, so the live build still matches the
  design the React port follows. (The sibling slug `…/theme/ai-summit/`
  404s — the live slug is `aisummit`.)
- **Section order (1:1, from the React reference):**
  1. Navbar (React island): "K" round tile + "Keynote" wordmark →
     `#home`, five desktop links Speakers / Tracks / Schedule / Tickets /
     Venue, "Get Your Ticket" CTA → `#tickets`, Moon/Sun dark-mode
     toggle, hamburger menu.
  2. Hero (static, `#home`): date badge "September 18–20, 2026 · San
     Francisco, CA", h1 "The Future of AI is Here", blurb, "Get Your
     Ticket" + "View Schedule" CTAs, "Event starts in" + the countdown
     (React island), stats row (5,000+ Attendees, 80+ Speakers, 3 Days,
     30+ Workshops).
  3. Speakers (static, `#speakers`): "Learn from the Best" + eight
     speaker cards (Dr. Maya Patel, Andrej Kovalenko, Dr. Sophia Chen,
     Marcus Thompson, Dr. Yuki Tanaka, James Okonkwo, Dr. Elena Rossi,
     Kevin Park) with seeded photos and talk chips.
  4. Tracks (static, `#tracks`): "Three Distinct Paths" — Research /
     Industry / Hands-on Labs cards with lucide glyphs.
  5. Schedule (static, `#schedule`): "Three Days of Innovation" — three
     per-day session columns (Day 1 Fri Sep 18 / Day 2 Sat Sep 19 /
     Day 3 Sun Sep 20, seven sessions each).
  6. Tickets (static, `#tickets`): "Secure Your Spot" — Early Access
     (Sold Out), Builder (Popular), Researcher, Enterprise tiers.
  7. Sponsors (static, `#sponsors`): "Backed by Leaders" — Diamond /
     Platinum / Gold / Silver partner pills + the "Become a Sponsor"
     card.
  8. Venue (static, `#venue`): "The Armory" — description, address,
     "Get Directions" (external map link), six venue features, the
     "Nearby Hotels" card with four hotels.
  9. FAQ (React island, `#faq`): "Got Questions?" — six-question
     accordion (first question open).
  10. Footer (static): brand block + blurb + GitHub / X / LinkedIn
      socials, Event / Resources / Connect link columns, copyright bar +
      Privacy Policy / Terms of Service / Code of Conduct, Component
      Dock credit.
- **Design tokens extracted from the DOM + CSS (via the React port's
  `index.css`, values confirmed in the live sheet above):**
  - Primary **green `#22c55e`** (`--color-primary-500`; full Tailwind
    green scale `#f0fdf4` 50 → `#14532d` 900) — solid pill buttons,
    links, stat figures, chips.
  - Dark surfaces `gray-950 #030712` / `gray-900 #111827` / `gray-800
#1f2937`; light surfaces `white` / `gray-50 #f9fafb`.
  - Body text `gray-400/500/600/700`, headings `gray-900`, white on
    dark.
  - Fonts: **"Outfit"** (body, `--font-sans`) + **"Space Grotesk"**
    (display, `--font-display`) via one Google Fonts `<link>` — the
    reference sheet also declares JetBrains Mono for code snippets this
    design does not render.
  - Buttons: pill-shaped (`rounded-full`), solid green primary /
    bordered outline; `rounded-2xl` cards with subtle borders.
- **Recreation decisions:** speaker photos → seeded picsum placeholders
  (`picsum.photos/seed/keynote-<lastname>/<w>/<h>`); icons → lucide
  geometries inlined as SVG (static bands via `Icon.astro`, the footer's
  brand glyphs via `BrandIcon.astro`, island glyphs inline in the TSX);
  sponsor/attendee names rendered as styled text pills (no assets
  copied); countdown implemented as a live ticking timer; fonts via
  Google Fonts `<link>`; light-default + class-based dark mode matching
  the original's `dark:` classes; green primary ramp redeclared after the
  shared `tokens.css` so the shared indigo scale is replaced.

Keynote lives in `apps/keynote`. Interactive behaviour ships as exactly
**three React islands** (`Navbar` — dark flip + hamburger + mobile menu;
`Countdown` — live ticking timer; `Faq` — accordion; all `client:load`);
every other section is static `.astro` markup. Islands may use shared
React components from `packages/ui` (`ButtonLink`, `cn`); static pages
render the same class sets as plain anchors, resolved with the real
`tailwind-merge`.

## Design tokens

<!-- brand-claim:2026-12-17 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                                                                                 |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#22c55e` | live sheet paints the green primary `oklch(60% .2 195)` (= `#22c55e`) ×5 plus ×4 `.3` / ×3 `.5` alpha variants — `index.Dbq_dtys.css` (44,737 B, sha256 `ea44ccd13c7c…`) · <https://preview.colorlib.com/theme/aisummit/> |

Recorded so the palette is machine-readable: the prep already states
this colour in its design notes, and this row carries the same value
with the live-sheet evidence (re-probed 2026-12-17, hashes match the
React prep). The port's own `@theme static` scale uses the React port's
ramp (`primary-500 #22c55e`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Keynote", anchor links to the page's sections, a "Get Your Ticket"
call-to-action, and a dark-mode toggle button. The navbar ships as a
React island (`client:load`) because it owns state (dark-mode class +
menu open/close).

#### Scenario: Navbar content

- **GIVEN** the Keynote page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Keynote" and links to Speakers, Tracks, Schedule, Tickets, and Venue
- **AND** the navbar SHALL show a "Get Your Ticket" CTA link
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the menu button
- **THEN** a mobile menu SHALL open with the same section links plus the Get Your Ticket action
- **AND** the user SHALL be able to close it (close control, link click, or CTA click)

### Requirement: Hero section

The system SHALL render a hero with an event-date badge, a level-1
headline, a blurb, two CTA buttons, a countdown timer, and a statistics
row.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "The Future of AI is Here"
- **AND** it SHALL show the September 18–20, 2026 date badge, "Get Your Ticket" and "View Schedule" buttons
- **AND** it SHALL show countdown units for Days, Hours, Mins, and Secs
- **AND** it SHALL show statistics for attendees, speakers, days, and workshops

### Requirement: Countdown timer

The system SHALL render a live countdown to the fixed event date
(September 18, 2026, 9:00 AM PT) with Days, Hours, Mins and Secs units.
The countdown ships as a React island (`client:load`) because it owns a
ticking interval.

#### Scenario: Countdown units

- **GIVEN** the hero is displayed
- **WHEN** the countdown renders
- **THEN** it SHALL show four units labelled Days, Hours, Mins and Secs
- **AND** each unit SHALL show a zero-padded two-digit value

#### Scenario: Ticking

- **GIVEN** the countdown island is mounted in the browser
- **WHEN** one second elapses
- **THEN** the units SHALL recompute from the current time
- **AND** the interval SHALL be cleared when the island unmounts

### Requirement: Speakers section

The system SHALL render a speakers section with a heading and eight
speaker cards.

#### Scenario: Speakers content

- **GIVEN** the page is rendered
- **WHEN** the speakers section is displayed
- **THEN** it SHALL contain a heading "Learn from the Best"
- **AND** it SHALL show eight speaker cards with names, roles and talk chips
- **AND** each card SHALL show a seeded placeholder portrait with alt text

### Requirement: Tracks section

The system SHALL render a tracks section with a heading and three track
cards.

#### Scenario: Tracks content

- **GIVEN** the page is rendered
- **WHEN** the tracks section is displayed
- **THEN** it SHALL contain a heading "Three Distinct Paths"
- **AND** it SHALL show Research, Industry, and Hands-on Labs tracks

### Requirement: Schedule section

The system SHALL render a schedule section with a heading and three
day columns of sessions.

#### Scenario: Schedule content

- **GIVEN** the page is rendered
- **WHEN** the schedule section is displayed
- **THEN** it SHALL contain a heading "Three Days of Innovation"
- **AND** it SHALL show Day 1, Day 2 and Day 3 columns with seven sessions each

### Requirement: Tickets section

The system SHALL render a tickets section with a heading and four
pricing tiers.

#### Scenario: Tickets content

- **GIVEN** the page is rendered
- **WHEN** the tickets section is displayed
- **THEN** it SHALL contain a heading "Secure Your Spot"
- **AND** it SHALL show Early Access, Builder, Researcher, and Enterprise tiers with prices and features
- **AND** the Early Access tier SHALL render a Sold Out state and the Builder tier a Popular badge

### Requirement: Sponsors section

The system SHALL render a sponsors section with a heading, partner
tiers, and a sponsorship call-to-action.

#### Scenario: Sponsors content

- **GIVEN** the page is rendered
- **WHEN** the sponsors section is displayed
- **THEN** it SHALL contain a heading "Backed by Leaders"
- **AND** it SHALL show Diamond, Platinum, Gold and Silver tiers with at least four partner names
- **AND** it SHALL show a "Become a Sponsor" card with a "View Sponsorship Packages" link

### Requirement: Venue section

The system SHALL render a venue section with a heading, description,
address, directions link, feature list, and nearby-hotel card.

#### Scenario: Venue content

- **GIVEN** the page is rendered
- **WHEN** the venue section is displayed
- **THEN** it SHALL contain a heading "The Armory"
- **AND** it SHALL show a description, the 1800 Mission Street address, and a "Get Directions" link
- **AND** it SHALL show six venue features and four nearby hotels

### Requirement: FAQ section

The system SHALL render an FAQ section with a heading and an accordion
of six questions. The section ships as a React island (`client:load`)
because the accordion owns open/close state.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show a heading "Got Questions?"
- **AND** it SHALL show six questions with the first one open on load

#### Scenario: Expand and collapse

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question
- **THEN** the answer SHALL be revealed
- **AND** activating it again SHALL hide the answer

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Event, Resources, and Connect link columns and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Static-first page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title, shipping exactly three React
islands — the Navbar, the Countdown and the FAQ accordion
(`client:load`). Every other section SHALL be static `.astro` markup
that ships no client JavaScript.

#### Scenario: Full page render

- **GIVEN** the Keynote app is built
- **WHEN** the exported `dist/index.html` is inspected
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Keynote — AI Conference Template"
- **AND** the page SHALL contain exactly three `astro-island`s with `client="load"`

#### Scenario: Static sections ship as HTML

- **GIVEN** the built page
- **WHEN** the hero, speakers, tracks, schedule, tickets, sponsors, venue and footer sections are inspected
- **THEN** they SHALL be plain HTML elements (no island wrapper)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/keynote/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/keynote/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Keynote" and links to Speakers, Tracks, Schedule, Tickets, and Venue
- [x] Hero section — it SHALL contain a level-1 heading "The Future of AI is Here"
- [x] Countdown timer — Days/Hours/Mins/Secs units tick every second and clear on unmount
- [x] Speakers section — it SHALL contain a heading "Learn from the Best" and eight speaker cards
- [x] Tracks section — it SHALL contain a heading "Three Distinct Paths"
- [x] Schedule section — it SHALL contain a heading "Three Days of Innovation"
- [x] Tickets section — it SHALL contain a heading "Secure Your Spot"
- [x] Sponsors section — it SHALL contain a heading "Backed by Leaders"
- [x] Venue section — it SHALL contain a heading "The Armory"
- [x] FAQ section — it SHALL show a heading "Got Questions?" with six questions, first open
- [x] Footer — it SHALL show Event, Resources, and Connect link columns and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark, with exactly three client:load islands
- [x] FAQ accordion — activating a question reveals its answer and activating it again hides it
