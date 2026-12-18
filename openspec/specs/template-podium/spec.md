# Template: Podium (Tech Conference Template)

## Purpose

Podium is a single-page tech conference landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/podium` in
free-react-templates (the "Eventor" ColorLib free template — see
TEMPLATES.md), built under a different name with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript + React islands
only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Eventor" — tech conference/event template
  (source: https://colorlib.com/wp/template/eventor/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/podium`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` pages + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/eventor/ and the TEMPLATES.md
  screenshot (`eventor-template-1770211156837.jpg`, 2400×1892).

**Pointer status — live reference re-probed at Astro prep time
(2026-12-18):** `https://preview.colorlib.com/theme/eventor/` answers
**HTTP 200**, 106,807 B `text/html`; its stylesheet
`https://preview.colorlib.com/theme/eventor/_astro/index.K91MFDzv.css`
is **42,072 B**, sha256
`32e32344af824c9d9301cb86c5a1434fac47b0c17fca79c09cf7969f5170682f`
— byte-identical to the hash the React prep recorded — and carries the
violet/rose tokens recorded below (`#8b5cf6` ×16, `#7c3aed` ×3,
`#2e1065` ×1, `#f43f5e` ×3, `#fb7185` ×3, `#4c0519` ×1) plus the
`Space Grotesk` family, so the live build matches the design the React
port implemented. The React app was built from the mirror's tokens
before that migration; this port follows the React app 1:1.

- **Section order (1:1, from the React reference):** skip link
  ("Skip to main content" → `#main`) → Navbar island (fixed
  transparent header over the dark hero: Presentation tile +
  "Podium" wordmark → `#home` (`aria-label="Podium home"`), five
  desktop links Speakers (`#speakers`) / Schedule (`#schedule`) /
  Tickets (`#tickets`) / Sponsors (`#sponsors`) / Venue (`#venue`)
  in `hidden lg:flex`, "Get Tickets" gradient pill → `#tickets`
  (`hidden lg:inline-flex`), Moon/Sun dark toggle, hamburger +
  always-present `#mobile-menu` dropdown with the same five links +
  CTA, closes on link/CTA click) → Hero (`section` (no id): aurora
  mesh — `bg-gradient-to-br from-primary-950 via-gray-950
to-accent-950` base, two 28rem blur orbs (`bg-primary-500/30
blur-[120px]` top-left, `bg-accent-500/30 blur-[120px]`
  bottom-right), a centered `bg-primary-600/20 blur-[100px]` orb, a
  1px white grid overlay `bg-[linear-gradient(rgba(255,255,255,0.02)
_1px,transparent_1px),…] bg-[size:80px_80px]`; date badge
  "March 15-17, 2032 • San Francisco, CA" with CalendarDays glyph;
  h1 "The Premier **Technology** Conference" with the
  `from-primary-400 to-accent-400` gradient span; sub-paragraph;
  **Countdown island** (`mt-12`, four glass boxes Days / Hours /
  Minutes / Seconds ticking every second toward
  2032-03-15T09:00:00-07:00); two CTAs — "Get Your Tickets" →
  `#tickets` (gradient pill + ArrowRight) and "View Speakers" →
  `#speakers` (`border-2 border-white/20 bg-white/5` ghost); 4-stat
  dl 3,000+ Attendees / 50+ Speakers / 3 Days / 20+ Workshops;
  SCROLL indicator with `animate-bounce` ChevronDown) → Speakers
  (`#speakers`: eyebrow "World-Class Speakers", h2 "Learn From the
  **Best**", six cards — Dr. Sarah Chen / Marcus Johnson / Elena
  Rodriguez / David Kim / Aisha Patel / James Wright, each with a
  seeded `podium-<n>/400/500` photo (`loading="lazy"`), gradient
  overlay, talk title in `text-primary-400`, name, role, X +
  LinkedIn links → `#speakers`) → **Schedule island**
  (`#schedule`: eyebrow "3-Day Event", h2 "Event **Schedule**",
  `role="tablist"` day tabs March 15 Day 1 / March 16 Day 2 /
  March 17 Day 3 (`role="tab"`, `aria-selected`, active
  `bg-gray-900 text-white dark:bg-white dark:text-gray-900`),
  `role="tabpanel"` timeline of the active day's events — time
  column, type chip (Break / Keynote / Talk / Workshop /
  Networking), title, speaker, MapPin location, "Add to Calendar"
  link on `cta` rows — plus the Legend chip row and the "Download
  Full Schedule (PDF)" link) → Tickets (`#tickets`: eyebrow
  "Limited Availability", h2 "Get Your **Tickets**", four tiers —
  Early Bird ($299, "Sold Out" badge, disabled button, `$499`
  strikethrough), Regular ($499, "Most Popular" gradient badge,
  `border-primary-500 bg-primary-50` card), VIP ($899), Team
  ($1899) — Check feature lists, then the trust strip: Secure
  checkout / 30-day refund policy / Instant confirmation with
  icon chips) → Sponsors (`#sponsors`: eyebrow "Our Partners", h2
  "Proudly **Sponsored By**", four tier groups — Platinum
  (TechCorp, CloudScale, `h-20`), Gold (DataFlow, SecureNet,
  DevTools Inc, `h-16`), Silver (StartupHub, CodeCraft, InnovateLab,
  `h-16`), Community Partners (TechMedia, DevCommunity, `h-12`,
  smaller link-style wordmarks), then the "Become a Sponsor" box
  with "Download Sponsorship Kit" (gradient) + "Contact
  Sponsorship Team" (outline)) → Venue (`#venue`: eyebrow "The
  Location", h2 "Event **Venue**", two cards — Moscone Center /
  747 Howard Street / Directions link with Navigation glyph, and
  the six-item Venue Features list with CheckCircle2 — then the
  Recommended Hotels box: Hotel glyph heading, "Use code
  TECHSUMMIT32 for exclusive rates.", "Get Directions" gradient
  ButtonLink + MapPin, three hotel cards with distances) → CTA
  banner (`section` (no id), aurora/grid overlay reuse: eyebrow
  "Limited tickets remaining", h2 "Don't Miss **Out**", sub, date
  line (CalendarDays) + venue line (MapPin), "Get Tickets Now"
  gradient ButtonLink → `#tickets`, trust row of three) → Footer
  (`footer.border-t…bg-gray-900`: brand block — Presentation tile +
  "Podium" wordmark → `#home`, blurb, four socials X / LinkedIn /
  GitHub / YouTube (`target="_blank" rel="noopener noreferrer"`,
  filled paths via `BrandIcon.astro`); **Event** nav (Speakers,
  Schedule, Tickets, Sponsors, Venue → `#<label lowercased>`);
  **Resources** nav (Code of Conduct, Press Kit, Become a Sponsor,
  Call for Speakers, FAQ → `#home`); **Contact** `<address>`
  (MapPin lines Moscone Center / 747 Howard Street / San Francisco,
  CA 94103 + CalendarDays `info@podium.example`); bottom bar
  "© 2026 Podium. All rights reserved." + Privacy Policy / Terms of
  Service → `#home`, then the `More templates at{' '}` Component
  Dock credit → `https://www.componentdock.com/`).

### Faithfulness notes (measured against the React reference)

- **Exactly THREE React island components ship as three
  `client:load` islands:** `Navbar` (mobile menu + dark flip),
  `Countdown` (per-second interval — the only behaviour inside the
  hero) and `Schedule` (three-day tab switching). Hero, Speakers,
  Tickets, Sponsors, Venue, CTA banner and Footer are static
  `.astro` markup; the shared `ButtonLink` renders as plain markup
  with its `tailwind-merge`-resolved class set in Hero / Venue /
  CtaBanner (sets computed with the repo's exact `cn` order via a
  scratch script before writing).
- The reference's Navbar does **not** persist the dark choice
  (`useState(false)` + `useEffect` toggling `.dark` on
  `<html>`, cleanup on unmount) — reproduced 1:1: no
  localStorage, ships light.
- The reference sets `document.title` from `useEffect`; the Astro
  page sets `<title>` in the head instead (same string).
- Dangling anchors are preserved: nothing defines `id="home"`
  although the navbar and footer wordmarks link `#home` —
  reproduced 1:1, no invented targets. Footer social links are
  real external URLs (`target="_blank"`), as in the reference.
- Photos → seeded picsum placeholders
  (`picsum.photos/seed/podium-<n>/400/500`, speakers only — the
  hero and CTA banner are pure gradients); sponsor logos are text
  wordmarks; no assets copied; speaker images carry
  `loading="lazy"` exactly as the reference sets it. Icons →
  lucide geometries extracted from the reference repo's
  `lucide-react` (v1.48.0) modules and inlined (no icon package):
  islands via `Glyph.tsx`, static bands via `Icon.astro`; brand
  socials are not in lucide, so they ship as the reference's
  filled `social-icons` paths via `BrandIcon.astro`.
- The countdown target is a fixed future date
  (`2032-03-15T09:00:00-07:00`); the exported HTML therefore
  carries build-time values that drift a day at a time — the
  build test asserts the four labels and the digit shape, never
  the exact remaining time.

## Design tokens (from the React port's `index.css`)

| Token                  | Value                                                                                                                                                              | Where                                                                  |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| Brand violet (primary) | 50 `#f5f3ff`, 100 `#ede9fe`, 200 `#ddd6fe`, 300 `#c4b5fd`, 400 `#a78bfa`, 500 `#8b5cf6`, 600 `#7c3aed`, 700 `#6d28d9`, 800 `#5b21b6`, 900 `#4c1d95`, 950 `#2e1065` | gradient CTAs, eyebrow/link text, badges, schedule chips, aurora start |
| Brand rose (accent)    | 50 `#fff1f2`, 100 `#ffe4e6`, 200 `#fecdd3`, 300 `#fda4af`, 400 `#fb7185`, 500 `#f43f5e`, 600 `#e11d48`, 700 `#be123c`, 800 `#9f1239`, 900 `#881337`, 950 `#4c0519` | gradient CTAs (end stop), aurora end, workshop chips                   |
| Section surfaces       | `gray-50 #f9fafb` alt sections / `gray-950 #030712` hero + dark sections / `gray-900 #111827` footer                                                               | section bands, schedule/ticket/sponsor cards, dark flips               |
| Font family            | `'Space Grotesk', ui-sans-serif, system-ui, sans-serif` (`--font-sans`) — one Google Fonts link, weights 400–700                                                   | everything (headings, body, buttons, countdown digits)                 |
| Dark mode              | `@custom-variant dark` (class toggled on `<html>` by the Navbar island, **not persisted**, ships light)                                                            | every `dark:` flip in the reference                                    |

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed transparent top navigation bar with
the brand wordmark, five anchor links, a gradient CTA, a dark-mode
toggle and a mobile menu. The bar SHALL ship as a React island.

#### Scenario: Navbar content

- **GIVEN** the Podium page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the Presentation tile + wordmark
  "Podium" linking to `#home` with `aria-label="Podium home"`
- **AND** SHALL show links for Speakers, Schedule, Tickets,
  Sponsors and Venue
- **AND** SHALL show a "Get Tickets" gradient button → `#tickets`
  (desktop-only, `hidden lg:inline-flex`)
- **AND** SHALL show a dark-mode toggle button

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a collapsible `#mobile-menu` panel SHALL show the same
  nav links and the "Get Tickets" CTA
- **AND** pressing a link or the CTA SHALL close the menu
- **AND** the toggle SHALL expose the state via `aria-expanded`
  and swap its accessible name between "Open menu" and "Close menu"

### Requirement: Hero section

The system SHALL render a full-height dark hero with an aurora
gradient background (violet → rose), a date badge, a headline with a
gradient accent word, a sub-paragraph, a live countdown, two CTAs, a
stats row and a SCROLL indicator. The hero SHALL be static `.astro`
markup hosting the Countdown island.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the badge "March 15-17, 2032 • San
  Francisco, CA"
- **AND** SHALL show the headline "The Premier Technology
  Conference" with "Technology" in the violet→rose gradient
- **AND** SHALL show the sub-paragraph about joining 3,000+ tech
  leaders
- **AND** the background SHALL use the aurora layers (gradient
  base, three blur orbs, 1px grid overlay) over `bg-gray-950`

#### Scenario: Hero CTAs and stats

- **GIVEN** the hero is displayed
- **WHEN** the CTA row and stats row are visible
- **THEN** it SHALL show a "Get Your Tickets" gradient button →
  `#tickets` and a "View Speakers" ghost button → `#speakers`
- **AND** SHALL show four statistics: 3,000+ Attendees, 50+
  Speakers, 3 Days and 20+ Workshops

### Requirement: Countdown

The system SHALL render a live countdown to a fixed event date with
four labelled units. It SHALL ship as a React island.

#### Scenario: Countdown units

- **GIVEN** the hero is displayed
- **WHEN** the countdown row is visible
- **THEN** it SHALL show four glass boxes labelled Days, Hours,
  Minutes and Seconds with zero-padded numeric values

#### Scenario: Ticking

- **GIVEN** the countdown island has mounted
- **WHEN** one second elapses
- **THEN** the displayed values SHALL recompute toward the fixed
  target date
- **AND** the interval SHALL be cleared when the island unmounts

### Requirement: Speakers section

The system SHALL render a "Learn From the Best" section with six
speaker cards, each with a photo, a talk title, a name, a role and
social links. The section SHALL be static `.astro` markup.

#### Scenario: Speakers content

- **GIVEN** the page is rendered
- **WHEN** the speakers section is displayed
- **THEN** it SHALL show the heading "Learn From the Best"
- **AND** SHALL show six speakers: Dr. Sarah Chen, Marcus Johnson,
  Elena Rodriguez, David Kim, Aisha Patel and James Wright
- **AND** each card SHALL show a talk title, the speaker name, the
  role and X/LinkedIn social icon links → `#speakers`

### Requirement: Schedule section

The system SHALL render a three-day event schedule with day tabs and
a timeline of events per day, each with a time, type chip, title,
speaker, location and an Add to Calendar action, plus a legend row
and a download link. The section SHALL ship as a React island.

#### Scenario: Schedule content

- **GIVEN** the page is rendered
- **WHEN** the schedule section is displayed
- **THEN** it SHALL show the heading "Event Schedule"
- **AND** SHALL show tabs for March 15 (Day 1), March 16 (Day 2)
  and March 17 (Day 3) in a `role="tablist"`
- **AND** the active day SHALL show its timeline of events with
  time, type chip (Break / Keynote / Talk / Workshop / Networking),
  title, speaker and location

#### Scenario: Switching schedule days

- **GIVEN** the schedule section is displayed
- **WHEN** the user activates a different day tab
- **THEN** the timeline SHALL switch to that day's events
- **AND** the active tab SHALL carry `aria-selected="true"`

#### Scenario: Legend and download

- **GIVEN** the schedule section is displayed
- **WHEN** the rows are visible
- **THEN** each `cta` row SHALL show an "Add to Calendar" link
- **AND** the legend SHALL show the five type chips and a
  "Download Full Schedule (PDF)" link

### Requirement: Tickets section

The system SHALL render a "Get Your Tickets" section with four
pricing tiers, each with a name, description, price, feature list
and a call to action. The section SHALL be static `.astro` markup.

#### Scenario: Tickets content

- **GIVEN** the page is rendered
- **WHEN** the tickets section is displayed
- **THEN** it SHALL show the heading "Get Your Tickets"
- **AND** SHALL show four tiers: Early Bird ($299, Sold Out,
  disabled), Regular ($499, Most Popular), VIP ($899) and Team
  ($1899)
- **AND** the Regular tier SHALL be visually highlighted with the
  violet border and background
- **AND** the Early Bird tier SHALL render a disabled "Sold Out"
  button with a `$499` strikethrough price

#### Scenario: Trust strip

- **GIVEN** the tickets section is displayed
- **WHEN** the strip below the pricing grid is visible
- **THEN** it SHALL show Secure checkout, 30-day refund policy and
  Instant confirmation items with icon chips

### Requirement: Sponsors section

The system SHALL render a "Proudly Sponsored By" section with four
sponsor tiers and a "Become a Sponsor" callout with two CTAs. The
section SHALL be static `.astro` markup.

#### Scenario: Sponsors content

- **GIVEN** the page is rendered
- **WHEN** the sponsors section is displayed
- **THEN** it SHALL show the heading "Proudly Sponsored By"
- **AND** SHALL show Platinum (TechCorp, CloudScale), Gold
  (DataFlow, SecureNet, DevTools Inc), Silver (StartupHub,
  CodeCraft, InnovateLab) and Community Partners (TechMedia,
  DevCommunity) as text wordmark cards
- **AND** SHALL show a "Become a Sponsor" callout with a "Download
  Sponsorship Kit" button and a "Contact Sponsorship Team" button

### Requirement: Venue section

The system SHALL render an "Event Venue" section with venue details,
a features list, recommended hotels and a directions action. The
section SHALL be static `.astro` markup.

#### Scenario: Venue content

- **GIVEN** the page is rendered
- **WHEN** the venue section is displayed
- **THEN** it SHALL show the heading "Event Venue"
- **AND** SHALL show the venue name (Moscone Center), the address
  (747 Howard Street / San Francisco, CA 94103) and a Directions
  link
- **AND** SHALL show six venue features
- **AND** SHALL show three recommended hotels with distances and
  the "Use code TECHSUMMIT32 for exclusive rates." note
- **AND** SHALL show a "Get Directions" button

### Requirement: CTA banner

The system SHALL render a dark "Don't Miss Out" banner with an
aurora overlay, an eyebrow, headline, date and venue lines, a
gradient CTA and a trust row. The banner SHALL be static `.astro`
markup.

#### Scenario: CTA banner content

- **GIVEN** the page is rendered
- **WHEN** the CTA banner is displayed
- **THEN** it SHALL show the headline "Don't Miss Out"
- **AND** SHALL show the event date ("March 15-17, 2032") and
  venue ("Moscone Center, San Francisco, CA") lines
- **AND** SHALL show a "Get Tickets Now" gradient button →
  `#tickets`
- **AND** SHALL show the trust items (Secure checkout, 30-day
  refund policy, Instant confirmation)

### Requirement: Footer

The system SHALL render a footer with brand info, social icon
links, event links, resource links, contact details and legal
links. The footer SHALL be static `.astro` markup.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand blurb and four social icon
  links (X, LinkedIn, GitHub, YouTube → external, `target="_blank"`)
- **AND** SHALL show Event links (Speakers, Schedule, Tickets,
  Sponsors, Venue → `#speakers` … `#venue`)
- **AND** SHALL show Resources links (Code of Conduct, Press Kit,
  Become a Sponsor, Call for Speakers, FAQ → `#home`)
- **AND** SHALL show the contact address and `info@podium.example`
  in an `address` element
- **AND** SHALL show "© 2026 Podium. All rights reserved." with
  Privacy Policy / Terms of Service → `#home`

### Requirement: Dark mode

The system SHALL support a class-based dark mode that toggles
`.dark` on the document root. The reference does not persist the
choice, so the port SHALL NOT persist it either: the page ships
light and toggling is session-only.

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element (and removed again on toggle-back or unmount)
- **AND** section backgrounds and cards SHALL switch to the dark
  variants

#### Scenario: Ships light

- **GIVEN** the page is built
- **WHEN** the exported HTML is inspected
- **THEN** `<html>` SHALL NOT carry the `dark` class

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
banner, a main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Podium page is built
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL start with a "Skip to main content" link →
  `#main`
- **AND** the header SHALL be in the banner landmark, the seven
  bands in `<main id="main">`, and the footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Podium — Tech Conference
  Template"
- **AND** exactly THREE React islands SHALL ship (`Navbar`,
  `Countdown`, `Schedule`), all `client:load`

### Requirement: Design tokens

The system SHALL ship the design's violet primary ramp, rose accent
ramp, Space Grotesk typeface and class-based dark variant in the
built stylesheet.

#### Scenario: Tokens ship

- **GIVEN** the app is built
- **WHEN** the emitted stylesheet is inspected
- **THEN** the full violet ramp (`#f5f3ff` … `#2e1065`) and rose
  ramp (`#fff1f2` … `#4c0519`) SHALL be present
- **AND** `--font-sans` SHALL resolve to Space Grotesk
- **AND** the shared indigo primary (`#6366f1` / `#4f46e5` /
  `#4338ca` / `#eef2ff`) SHALL be absent (the app `@theme`
  overrides every shared primary key)
- **AND** class-based `dark:` variants SHALL be generated

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer (AGENTS.md rule
5). The credit is chrome, not source content: it SHALL NOT change
the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/podium/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the commit text; where the source
paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/podium/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a
  URL pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text (provenance sweep: 0 hits / 0 files)
- [x] Page header — Presentation tile + "Podium" wordmark, five links, "Get Tickets" gradient CTA, working mobile menu and dark toggle (island)
- [x] Hero — aurora mesh (gradient + three blur orbs + grid overlay), date badge, h1 with gradient "Technology", sub-paragraph, 2 CTAs, 4-stat row, SCROLL indicator (static)
- [x] Countdown — four glass boxes (Days/Hours/Minutes/Seconds) ticking every second toward the fixed date, interval cleared on unmount (island, inside Hero)
- [x] Speakers — six cards with seeded photo, gradient overlay, talk title in primary-400, name, role, X/LinkedIn links (static)
- [x] Schedule — three day tabs switching timelines (aria-selected), rows with time, type chip, title, speaker, location, "Add to Calendar"; legend + "Download Full Schedule (PDF)" (island)
- [x] Tickets — four tiers (Early Bird sold out + strikethrough $499 + disabled button, Regular highlighted "Most Popular", VIP, Team); trust strip (static)
- [x] Sponsors — four tiers with text wordmark cards; "Become a Sponsor" callout with 2 CTAs (static)
- [x] Venue — venue card (Moscone Center, 747 Howard Street, Directions), 6 features, 3 hotels with distances, promo code note, "Get Directions" (static)
- [x] CTA banner — aurora overlay, "Don't Miss Out" headline, date + venue lines, "Get Tickets Now", trust row (static)
- [x] Footer — four columns (brand + external socials, Event, Resources, Contact address), copyright + legal links + Component Dock credit (static)
- [x] Dark mode toggles `.dark` on toggle, removes it on unmount, ships light (no persistence — matches the reference)
- [x] Placeholder images via seeded picsum (`seed/podium-…`), `loading="lazy"` where the reference sets it; sponsor logos as styled text wordmarks
- [x] Page composition — skip link, header/main/footer landmarks, title "Podium — Tech Conference Template", exactly 3 islands
- [x] Tokens — violet ramp, rose ramp, Space Grotesk, indigo absent, class-based dark variant ship in the built CSS
- [x] No copied assets; brand violet `#8b5cf6` → rose `#f43f5e` gradient in `@theme`
