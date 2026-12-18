# Template: Sanctuary (Church Template)

## Purpose

Sanctuary is a single-page church landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/sanctuary` in
free-react-templates (the "Faithcommunity" ColorLib free template — see
TEMPLATES.md, THREE copies: lines 144, 1375, 2996; mark ONLY the first
`[x]`, duplicates stay `[ ]`), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript +
a single React island only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Faithcommunity" — church/faith template
  (source: https://colorlib.com/wp/template/faithcommunity/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/sanctuary`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` components + one React island.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/faithcommunity/ and the TEMPLATES.md
  screenshot (`faithcommunity-template-1770211119687.jpg`, 2400×1892).

**Pointer status — live reference re-probed at Astro prep time
(2026-12-18):** `https://preview.colorlib.com/theme/faithcommunity/`
answers **HTTP 200**, 67,898 B `text/html`; its stylesheet
`https://preview.colorlib.com/theme/faithcommunity/_astro/Base.DMbVHkoj.css`
is **39,269 B**, sha256
`9be1764a71c2ea6db0533fc26fc29dda90918d42898a2cf07d2141c857f578f8`
— byte-identical to the hash the React prep recorded — and carries the
purple/gold tokens recorded below (`#9333ea` ×20, `#7e22ce` ×8,
`#facc15` ×3, `#faf5ff` ×2, `#f3e8ff` ×5, `#581c87` ×3) plus the
`Lora` and `Inter` families, so the live build matches the design the
React port implemented. This port follows the React app 1:1.

- **Section order (1:1, from the React reference):** Navbar island
  (fixed header, `data-variant` transparent over the dark hero → solid
  on scroll: Cross tile + "Sanctuary" wordmark → `#home`
  (`aria-label="Sanctuary home"`) with the "Love God. Love People."
  tagline, six desktop links About (`#about`) / Services (`#services`)
  / Events (`#events`) / Ministries (`#ministries`) / Sermons
  (`#sermons`) / Contact (`#contact`) in `hidden lg:flex`, "Give"
  outline pill → `#contact` + "Plan Your Visit" white pill →
  `#contact` (both `hidden lg:inline-flex`), Moon/Sun dark flip that
  toggles `.dark` on `<html>` AND persists to `sanctuary-dark`, the
  hamburger + always-present `#mobile-menu` drawer (white, closes on
  link/CTA click) with the same six links + "Plan Your Visit" and
  "Give" full-width CTAs) → Hero (`section` (no id): full-screen
  `bg-gray-900` with the congregation photo `object-cover opacity-40`
  `loading="eager"`, centered serif h1 "A Place to Belong", the
  welcoming sub-paragraph, two CTAs — "Plan Your Visit" white pill →
  `#contact` and "Watch Online" `border-2 border-white` ghost with the
  Play glyph → `#contact` — and the glass "Join Us This Week" card
  (`border border-white/20 bg-white/10 backdrop-blur-sm`, h2 + three
  service columns: Sunday Worship 9:00 AM & 11:00 AM / Wednesday
  Bible Study 7:00 PM / Youth Group 6:30 PM, times in the gold accent
  `text-gold`) → Services (`#services`: h2 "Service Times", three
  `rounded-2xl bg-gray-50` cards — day chip, name, gold time,
  description — and a "Plan Your Visit" primary pill → `#contact`) →
  About (`#about` on `bg-gray-50`: left column — eyebrow "Our Story",
  h2 "Who We Are", three paragraphs, "Learn More About Us" →
  `#services` with ChevronRight; right column — white "What We
  Believe" card with four Check-bulleted beliefs) → Events (`#events`:
  h2 "Upcoming Events", featured "Easter Sunday Celebration" card
  (seeded photo + `bg-primary-900/70` overlay, badge, date/time/place
  line, description, "Learn More" → `#contact` with ArrowRight), a
  divided list of three events (Community Service Day / Marriage
  Enrichment Workshop / Vacation Bible School) each with date + time,
  "View All Events" → `#events`) → Ministries (`#ministries`: h2
  "Get Connected", six cards — icon chip (Baby / Flame / Users /
  Music / Globe / Heart), name, description, optional Leader and When
  lines, "Learn More" → `#ministries` — plus "View All Ministries") →
  Sermons (`#sermons` on `bg-gray-50`: h2 "Recent Sermons", four
  cards — seeded `sanctuary-<n>/800/600` photo `loading="lazy"`,
  series chip, title, speaker, date — plus "View All Sermons") →
  Stories (`#stories` on `bg-primary-50`: h2 "Stories of Faith",
  three `figure` cards with `blockquote` quotes, round seeded
  `sanctuary-<n>/100/100` avatars, name + "Church Member") → CTA
  banner (`#contact` on `bg-primary-700`: h2 "You're Welcome Here",
  sub-paragraph, "Plan Your Visit" white pill + "Contact Us" ghost,
  both → `#contact`) → Footer (`bg-gray-900`: brand block — Cross
  tile + "Sanctuary" + blurb + three social circles (Facebook /
  Instagram / YouTube, inline filled SVG → `#home`); Connect / Grow /
  Resources link columns; Service Times + Contact (Mail / Phone /
  MapPin) blocks; copyright bar with Privacy Policy / Terms of
  Service → `#home`; and the Component Dock credit line).

**Island policy for this app:** exactly ONE React island ships —
`Navbar` (`client:load`): mobile drawer open state, the scroll-driven
`data-variant` flip and the persisted dark flip are genuine behaviour
that static markup cannot express. Every other band is static `.astro`
markup (the reference has no other stateful component: the sections
are pure render functions).

## Design tokens

<!-- brand-claim:2026-12-18 -->

| Token                       | Value                          | Evidence in the reference                                                                                                                                                      |
| --------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Brand (stated in this prep) | `#7e22ce`                      | live sheet paints it ×8 — `background-color` on `.btn-primary:hover`; Base.DMbVHkoj.css (39,269 B, sha256 9be1764a71c2) · <https://preview.colorlib.com/theme/faithcommunity/> |
| Purple ramp                 | `#faf5ff` → `#581c87` (50–900) | live sheet: `#9333ea` ×20, `#7e22ce` ×8, `#faf5ff` ×2, `#f3e8ff` ×5, `#581c87` ×3; React `apps/sanctuary/src/index.css` `@theme`                                               |
| Gold accent                 | `#facc15`                      | live sheet ×3; React `@theme` `--color-gold` — service times                                                                                                                   |
| Headings                    | `Lora` (serif)                 | live sheet `Lora` ×1; React `@theme` `--font-serif`                                                                                                                            |
| Body                        | `Inter` (sans)                 | live sheet `Inter` ×2; React `@theme` `--font-sans`                                                                                                                            |

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar as a React island
(`Navbar`, `client:load`) with the brand wordmark, section links, a
"Plan Your Visit" pill, a "Give" pill, a dark-mode toggle and a
mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Sanctuary page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the wordmark "Sanctuary" with the
  tagline "Love God. Love People." on the left
- **AND** SHALL show links for About, Services, Events, Ministries,
  Sermons and Contact (desktop row + mobile drawer copies)
- **AND** SHALL show a "Plan Your Visit" white pill button and a
  "Give" outline pill button on the right (desktop-only)

#### Scenario: Scroll variant

- **GIVEN** the page is rendered at the top
- **WHEN** the header is inspected
- **THEN** it SHALL carry `data-variant="transparent"` initially
- **AND** after a scroll past 10 px it SHALL flip to
  `data-variant="solid"` with the white/backdrop-blur bar, and back
  to `transparent` when scrolled to the top again
- **AND** the scroll listener SHALL be removed on unmount

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** the always-present `#mobile-menu` drawer SHALL become
  visible with the same nav links and the two CTAs
- **AND** the toggle SHALL expose the menu state via `aria-expanded`
  (`aria-controls="mobile-menu"`)
- **AND** clicking a drawer link or a drawer CTA SHALL close it

### Requirement: Hero section

The system SHALL render a full-screen dark hero with a congregation
photo background, a serif headline, a sub-paragraph, two CTAs and the
"Join Us This Week" glass card. The section SHALL be static `.astro`
markup.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the headline "A Place to Belong" in white
  serif text over the dark photo background (`opacity-40`,
  `loading="eager"`)
- **AND** SHALL show the sub-paragraph welcoming visitors to the
  community
- **AND** SHALL show a "Plan Your Visit" white pill button →
  `#contact` and a "Watch Online" outline button with the Play glyph
  → `#contact`

#### Scenario: Join Us This Week card

- **GIVEN** the hero is displayed
- **WHEN** the schedule card is visible
- **THEN** it SHALL show the title "Join Us This Week"
- **AND** SHALL show three services: Sunday Worship (9:00 AM &
  11:00 AM), Wednesday Bible Study (7:00 PM) and Youth Group
  (6:30 PM)
- **AND** the service times SHALL be highlighted in the gold accent
  color (`text-gold`)

### Requirement: Services section

The system SHALL render a "Service Times" section with three service
cards, each with a title and a description. The section SHALL be
static `.astro` markup.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Service Times"
- **AND** SHALL show three cards: Sunday Worship, Wednesday Bible
  Study and Youth Group, each with a day chip, gold time and a
  description
- **AND** SHALL show a "Plan Your Visit" button → `#contact`

### Requirement: About section

The system SHALL render a "Who We Are" section with an intro column
and a "What We Believe" card. The section SHALL be static `.astro`
markup.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the eyebrow "Our Story", the heading "Who
  We Are" and the three intro paragraphs
- **AND** SHALL show a "Learn More About Us" link → `#services` with
  the ChevronRight glyph
- **AND** SHALL show a "What We Believe" list of four belief items
  with Check glyphs

### Requirement: Events section

The system SHALL render an "Upcoming Events" section with a featured
event card and a list of additional events. The section SHALL be
static `.astro` markup.

#### Scenario: Events content

- **GIVEN** the page is rendered
- **WHEN** the events section is displayed
- **THEN** it SHALL show the heading "Upcoming Events"
- **AND** SHALL show the featured event "Easter Sunday Celebration"
  over a seeded photo with a `bg-primary-900/70` overlay, badge,
  date/time/place line and a "Learn More" link → `#contact`
- **AND** SHALL show three more events (Community Service Day,
  Marriage Enrichment Workshop, Vacation Bible School) with date and
  time
- **AND** SHALL show a "View All Events" link → `#events`

### Requirement: Ministries section

The system SHALL render a "Get Connected" section with six ministry
cards. The section SHALL be static `.astro` markup.

#### Scenario: Ministries content

- **GIVEN** the page is rendered
- **WHEN** the ministries section is displayed
- **THEN** it SHALL show the heading "Get Connected"
- **AND** SHALL show six ministries: Children's Ministry, Youth
  Ministry, Small Groups, Worship Team, Outreach & Missions and Care
  Ministry, each with its lucide icon chip (Baby / Flame / Users /
  Music / Globe / Heart)
- **AND** cards SHALL show the optional Leader and When lines
- **AND** SHALL show a "View All Ministries" link → `#ministries`

### Requirement: Sermons section

The system SHALL render a "Recent Sermons" section with four sermon
cards. The section SHALL be static `.astro` markup.

#### Scenario: Sermons content

- **GIVEN** the page is rendered
- **WHEN** the sermons section is displayed
- **THEN** it SHALL show the heading "Recent Sermons"
- **AND** SHALL show four sermons: Finding Peace in Uncertain Times,
  The Power of Community, Living with Purpose and Grace That Changes
  Everything, each with a seeded `sanctuary-<n>/800/600` photo
  (`loading="lazy"`), series chip, speaker and date
- **AND** SHALL show a "View All Sermons" link → `#sermons`

### Requirement: Stories of Faith section

The system SHALL render a "Stories of Faith" testimonial section with
round avatar images. The section SHALL be static `.astro` markup.

#### Scenario: Stories content

- **GIVEN** the page is rendered
- **WHEN** the stories section is displayed
- **THEN** it SHALL show the heading "Stories of Faith" on a
  `bg-primary-50` background
- **AND** SHALL show three testimonials (The Martinez Family,
  Michael Chen, Jennifer Wilson) as `figure`/`blockquote` cards with
  round seeded `sanctuary-<n>/100/100` avatars (`loading="lazy"`)

### Requirement: CTA banner

The system SHALL render a purple "You're Welcome Here" banner with a
"Plan Your Visit" action. The banner SHALL be static `.astro`
markup.

#### Scenario: CTA banner content

- **GIVEN** the page is rendered
- **WHEN** the CTA banner is displayed
- **THEN** it SHALL show the headline "You're Welcome Here" in white
  serif text on the `bg-primary-700` background
- **AND** SHALL show a "Plan Your Visit" white pill button and a
  "Contact Us" outline button, both → `#contact`

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, social
icon links, three link columns, contact details and a copyright bar.
The footer SHALL be static `.astro` markup.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand blurb and three social icon links
  (Facebook, Instagram, YouTube → `#home`, inline filled SVG)
- **AND** SHALL show Connect links (Plan Your Visit, Service Times,
  Small Groups, Contact Us)
- **AND** SHALL show Grow links (Sermons, Events, Ministries, Give
  Online)
- **AND** SHALL show Resources links (About Us, Our Beliefs,
  Leadership, Prayer Request)
- **AND** SHALL show the Service Times list and the contact email
  (info@gracecommunity.church), phone ((512) 555-1234) and address
  (1200 Faith Avenue, Austin, TX 78701) with Mail / Phone / MapPin
  glyphs
- **AND** SHALL show "© 2026 Sanctuary. All rights reserved." with
  Privacy Policy / Terms of Service links → `#home`

### Requirement: Dark mode

The system SHALL support a class-based dark mode that toggles
`.dark` on the document root and persists the choice to
`sanctuary-dark` — the reference persists it, so the port SHALL too.

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element (and removed again on toggle-back or unmount)
- **AND** the choice SHALL be written to `localStorage`
  (`sanctuary-dark` = `1`/`0`) and restored on the next load
- **AND** section backgrounds and cards SHALL switch to the dark
  variants

#### Scenario: Ships light

- **GIVEN** the page is built with no stored preference
- **WHEN** the exported HTML is inspected
- **THEN** `<html>` SHALL NOT carry the `dark` class (the island
  SSRs the light state; the browser-side initializer restores a
  persisted choice exactly like the reference)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
header, a main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Sanctuary page is built
- **WHEN** the exported HTML is inspected
- **THEN** the header SHALL be in the banner landmark, the eight
  bands in `<main>`, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Sanctuary — Church Template"
- **AND** exactly ONE React island SHALL ship (`Navbar`,
  `client:load`)

### Requirement: Design tokens

The system SHALL ship the design's purple primary ramp, gold accent,
Lora/Inter typefaces and class-based dark variant in the built
stylesheet.

#### Scenario: Tokens ship

- **GIVEN** the app is built
- **WHEN** the emitted stylesheet is inspected
- **THEN** the full purple ramp (`#faf5ff` … `#581c87`) and the gold
  accent `#facc15` SHALL be present
- **AND** `--font-serif` SHALL resolve to Lora and `--font-sans` to
  Inter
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
file under `apps/sanctuary/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the commit text; where the source
paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/sanctuary/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a
  URL pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before any implementation (this file)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navbar — Cross tile + "Sanctuary" wordmark + tagline, six links, "Give" outline + "Plan Your Visit" white pills, scroll `data-variant` flip, persisted dark toggle, mobile drawer with CTAs (island, `client:load`)
- [x] Hero — bg-gray-900 + congregation photo overlay (opacity-40, eager), serif "A Place to Belong" headline, sub-paragraph, "Plan Your Visit" pill + "Watch Online" ghost with Play glyph; "Join Us This Week" glass card with 3 services, gold (#facc15) times (static)
- [x] Services — "Service Times" + 3 cards (Sunday Worship, Wednesday Bible Study, Youth Group) with day chip, gold time, description; "Plan Your Visit" CTA (static)
- [x] About — "Our Story" eyebrow + "Who We Are" + 3 paragraphs + "Learn More About Us" link; "What We Believe" card with 4 Check-bulleted beliefs (static)
- [x] Events — "Upcoming Events" — featured Easter Sunday Celebration (photo + primary-900/70 overlay) + 3 list events with date/time + "View All Events" (static)
- [x] Ministries — "Get Connected" — 6 ministry cards with icon chips, Leader/When lines, "Learn More" + "View All Ministries" (static)
- [x] Sermons — "Recent Sermons" — 4 sermon cards with seeded lazy photos, series chip, speaker, date + "View All Sermons" (static)
- [x] Stories of Faith — bg-primary-50, 3 figure/blockquote testimonials with round seeded lazy avatars (static)
- [x] CTA banner — bg-primary-700, "You're Welcome Here" + "Plan Your Visit" + "Contact Us" (static)
- [x] Footer — bg-gray-900, brand blurb + 3 socials, Connect/Grow/Resources columns, Service Times + contact info with glyphs, copyright + legal links + Component Dock credit (static)
- [x] Dark mode toggles `.dark`, persists to `sanctuary-dark`, restores on load, ships light (no stored preference)
- [x] Placeholder images via seeded picsum (`seed/sanctuary-<n>/<w>/<h>`), `loading="eager"` on the hero photo and `loading="lazy"` on sermon/story photos
- [x] Page composition — header/main/footer landmarks, title "Sanctuary — Church Template", exactly 1 island (Navbar)
- [x] Tokens — purple ramp, gold, Lora + Inter, indigo absent, class-based dark variant ship in the built CSS
- [x] No copied assets; brand purple `#9333ea` → `#7e22ce` in `@theme`, gold `--color-gold: #facc15`
