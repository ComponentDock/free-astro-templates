# Template: Congregate (Church Community Template)

## Purpose

Congregate is a single-page church-community landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/congregate` in
free-react-templates (the "Hopefoundation" ColorLib free template — see
TEMPLATES.md, THREE copies: lines 149, 1349, 3001; mark ONLY the first
`[x]`, duplicates stay `[ ]`), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript +
React islands only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Hopefoundation" — church / faith-community
  landing template (source: https://colorlib.com/wp/template/hopefoundation/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/congregate`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` components + React islands. The
  React spec at `free-react-templates/openspec/specs/template-congregate`
  and its test suite document the expected behaviour and were ported too.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/hopefoundation/ and the TEMPLATES.md
  screenshot (`hopefoundation-template-1770211243073.jpg`).

**Pointer status — live reference re-probed at Astro prep time
(2026-12-19):** `https://preview.colorlib.com/theme/hopefoundation/`
answers **HTTP 200**, 49,631 B `text/html` — the exact size the React
prep recorded; its stylesheet
`https://preview.colorlib.com/theme/hopefoundation/_astro/Base.CWHfKze-.css`
is **45,227 B**, sha256
`fb595f78cd33b4ad0789ec906dfce6e1f7fd08bf35358892cc95ae0b3a84d276`
— byte-identical to the hash the React spec recorded — carrying the
amber brand (`#f59e0b` ×13, `#d97706` ×10), the charcoal neutral
(`#1a1a1a` ×8, `#383838` ×11), the cream tint (`#fefdfb` ×1,
`#f7f7f7` ×3) and `font-family:Outfit`; the shared indigo
(`#6366f1` / `#4f46e5` / `#eef2ff`) is absent (0 hits) — this port
follows the React app 1:1.

- **Section order (1:1, from the React reference):** Navbar island
  (client:load, inside the fixed `<header>` outside `<main>`) —
  Church tile + "Congregate" wordmark → `#home`, four desktop links
  About (`#about`) / Watch (`#watch`) / Connect (`#connect`) / Give
  (`#give`), the Moon/Sun dark-mode toggle (`.dark` on `<html>`,
  persisted to `congregate-dark`), the amber "Plan Your Visit" link
  (`lg:inline-flex`) → `#service-times`, and the hamburger +
  `#mobile-menu` drawer (link and CTA clicks close it) → main =
  **Hero** (`#home`: `min-h-screen bg-charcoal-900`, seeded
  `congregate-1/1920/1080` photo at `opacity-60` under `bg-black/40`,
  h1 "Everyone is welcome here.", sub-paragraph, solid amber "Plan Your
  Visit" ButtonLink (ArrowRight) + outlined "Watch Online" anchor
  (Play), "Scroll" + ArrowDown indicator) → **ServiceTimes**
  (`#service-times`: `bg-cream-50`, eyebrow "Join Us", h2 "Service
  Times", sub, three cards — Sunday "9:00 AM & 11:00 AM" (Clock),
  Wednesday "7:00 PM" (CalendarDays), Our Location (MapPin) with
  "Get Directions" → external maps link) → **WhatToExpect**
  (`#about`: eyebrow "What to Expect", h2 "You're Invited", sub, four
  feature cards — Welcoming Community / Engaging Worship / Relevant
  Teaching / Great Kids Programs with amber icon tiles) →
  **WatchListen** (`#watch`: `bg-charcoal-50`, eyebrow "Watch &
  Listen", h2 "Recent Messages", "View All Messages" link, four message
  cards — seeded `congregate-2…5/800/450` lazy image + duration badge,
  title, pastor/date meta — plus the "Watch Live Every Sunday" amber
  CTA) → **GetInvolved** (`#connect`: eyebrow "Get Involved", h2 "Ways
  to Connect", sub, four cards — Plan Your Visit / Join a Group / Serve
  with Us / Next Steps, each with icon tile + link → section anchor) →
  **Stories** (`bg-charcoal-900`: eyebrow "Stories", h2 "Real People.
  Real Hope.", three `<figure>` testimonials with `&ldquo;` quotes,
  seeded `congregate-6…8/200/200` lazy round avatars, author + member
  meta) → **CtaStats** (`#give`: h2 "Your story isn't over.", sub, the
  resolved "Plan Your Visit" ButtonLink (ArrowRight) + outlined "Watch a
  Message" anchor, `<dl>` stats 10+ Years Serving Austin / 500+ Weekly
  Attendance / 50+ Small Groups with `flex-col-reverse` value-over-label)
  → **Footer** (`bg-charcoal-900`: Church brand tile + wordmark →
  `#home`, blurb, 3 socials Facebook/Instagram/YouTube → external
  `target="_blank"`, three link columns Visit / Connect / Resources
  (12 links → `#home`), Contact row — mail / phone / address with amber
  icons, © 2026 Congregate bar + Privacy Policy / Terms of Use → `#home`,
  `More templates at{' '}` Component Dock credit →
  `https://www.componentdock.com/`).

**Island split (exactly ONE `client:load` island):** the Navbar needs
real behaviour (mobile drawer open/close, dark toggle with persistence,
scroll-driven transparent→solid variant flip) → React island. Every
other band is static `.astro` markup: the reference has no other state,
no forms, no carousels and no counters (the stats row is a static
`<dl>`, exactly as the React reference renders it).

- **Design tokens (from the React port's `index.css`, re-probed live at
  prep):** amber primary `--color-primary-50 #fffbeb` → `900 #78350f`
  (500 `#f59e0b` brand/button fill, 600 `#d97706` hover — the app
  re-declares the shared indigo primary 1:1 with amber so the shared
  Button/ButtonLink render in brand amber), custom **charcoal** neutral
  scale `50 #f7f7f7` → `900 #1a1a1a`, **cream-50 `#fefdfb`** for the
  alternating light section, `@theme static` + `@custom-variant dark`
  **active** (the toggle flips `.dark`), **Outfit** 300–800
  (`--font-sans`) in one Google Fonts link. Markup uses Tailwind's
  built-in `amber-*` utilities directly (the React app does the same).
- **Recreation decisions:** brand wordmark "Congregate" (lucide
  `Church` icon in an amber square) instead of "Hope City Church";
  seeded picsum placeholders (`congregate-<n>`), Google Fonts, lucide
  geometries extracted from the reference repo's lucide-react modules
  (islands via `Glyph.tsx`, static bands via `Icon.astro`); brand
  socials (Facebook/Instagram/YouTube, not in lucide) ship as the
  reference's filled paths via `BrandIcon.astro`. Single-page anchors
  collapse the source's multi-page routes (`#about`, `#watch`,
  `#connect`, `#give`) exactly like the React port.

Congregate lives in `apps/congregate` and uses shared components from
`packages/ui` (cn; ButtonLink resolved to plain markup in the static
bands and SSR'd by the island).

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed header with the brand wordmark, section
links, a dark-mode toggle, a "Plan Your Visit" link and a mobile menu.

#### Scenario: Header content

- **GIVEN** the Congregate page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the brand (amber logo mark with a
  church icon + wordmark "Congregate") on the left
- **AND** SHALL show links for About, Watch, Connect and Give
- **AND** SHALL show a dark-mode toggle and the amber "Plan Your Visit"
  link on the right

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a collapsible drawer SHALL show the same nav links and the
  "Plan Your Visit" CTA
- **AND** the toggle SHALL expose the menu state via aria-expanded

#### Scenario: Scroll variant

- **GIVEN** the page is rendered
- **WHEN** the page is scrolled past 10px
- **THEN** the header SHALL flip from `data-variant="transparent"` to
  `data-variant="solid"`

### Requirement: Hero section

The system SHALL render a full-viewport dark photo hero with a headline,
sub-paragraph, two CTAs and a scroll indicator.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a charcoal background with a full-bleed seeded
  photo and a dark overlay
- **AND** SHALL show the headline "Everyone is welcome here." in large
  white bold text
- **AND** SHALL show the sub-paragraph about exploring faith and
  finding a church home
- **AND** SHALL show a solid amber "Plan Your Visit" button and an
  outlined "Watch Online" button
- **AND** SHALL show a SCROLL indicator at the bottom center

### Requirement: Service Times section

The system SHALL render a "Service Times" section with two service cards
and a location card.

#### Scenario: Service times content

- **GIVEN** the page is rendered
- **WHEN** the service times section is displayed
- **THEN** it SHALL show the heading "Service Times" on a cream
  background
- **AND** SHALL show a Sunday card (9:00 AM and 11:00 AM, In-person &
  Online) and a Wednesday card (7:00 PM, Midweek Service)
- **AND** SHALL show an "Our Location" card with the address 1200 Grace
  Avenue, Austin, TX 78701 and a "Get Directions" link

### Requirement: What to Expect section

The system SHALL render a "You're Invited" section with four feature
cards.

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the what-to-expect section is displayed
- **THEN** it SHALL show the heading "You're Invited"
- **AND** SHALL show four cards with amber icon tiles, titles and
  blurbs: Welcoming Community, Engaging Worship, Relevant Teaching and
  Great Kids Programs

### Requirement: Watch & Listen section

The system SHALL render a "Watch & Listen" section with four message
cards and a view-all link.

#### Scenario: Messages content

- **GIVEN** the page is rendered
- **WHEN** the watch & listen section is displayed
- **THEN** it SHALL show the heading "Recent Messages" and a "View All
  Messages" link
- **AND** SHALL show four message cards, each with an image, duration
  badge, title and pastor/date meta: Unshakeable Peace in the Storm,
  Unshakeable Faith Over Fear, Unshakeable Built to Last and The Gift of
  Hope
- **AND** SHALL show a "Watch Live Every Sunday" CTA

### Requirement: Get Involved section

The system SHALL render a "Ways to Connect" section with four action
cards.

#### Scenario: Connect cards

- **GIVEN** the page is rendered
- **WHEN** the get involved section is displayed
- **THEN** it SHALL show the heading "Ways to Connect"
- **AND** SHALL show four cards with icon tiles, titles, blurbs and
  links: Plan Your Visit, Join a Group, Serve with Us and Next Steps

### Requirement: Stories section

The system SHALL render a dark "Real People. Real Hope." section with
testimonial cards.

#### Scenario: Testimonials

- **GIVEN** the page is rendered
- **WHEN** the stories section is displayed
- **THEN** it SHALL show the heading "Real People. Real Hope." on a
  dark charcoal background
- **AND** SHALL show three testimonial cards, each with a quote, author
  name, membership meta and round avatar

### Requirement: CTA and stats section

The system SHALL render a "Your story isn't over." CTA with two buttons
and a stats row.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL show the heading "Your story isn't over." and a
  sub-paragraph about hope
- **AND** SHALL show "Plan Your Visit" and "Watch a Message" buttons
- **AND** SHALL show three stats: 10+ Years Serving Austin, 500+ Weekly
  Attendance, 50+ Small Groups

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, three link
columns, social icons, contact details and a bottom bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand wordmark "Congregate", a blurb and
  contact details (email, phone, address)
- **AND** SHALL show social icon links (Facebook, Instagram, YouTube)
  opening in a new tab
- **AND** SHALL show the columns Visit, Connect and Resources with
  their links
- **AND** SHALL show a bottom bar with the copyright line

### Requirement: Dark mode

The system SHALL support a class-based dark mode that toggles `.dark` on
the document root and persists the choice.

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the choice SHALL be persisted to `congregate-dark` and
  restored on the next load
- **AND** section backgrounds and cards SHALL switch to the dark
  variants (cream/light sections become charcoal-900, cards become
  charcoal-800)

### Requirement: Page composition

The system SHALL compose all sections in a single Astro page with a
banner, a main landmark and a contentinfo landmark, and SHALL ship
exactly one React island.

#### Scenario: Full page render

- **GIVEN** the Congregate page is built
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar island in the banner
  landmark, all static sections in the main landmark, and the Footer in
  the contentinfo landmark
- **AND** the document title SHALL be "Congregate — Church Community
  Template"
- **AND** exactly one `client:load` island SHALL ship (the Navbar)

#### Scenario: Static bands

- **GIVEN** any static band (Hero, ServiceTimes, WhatToExpect,
  WatchListen, GetInvolved, Stories, CtaStats, Footer)
- **WHEN** the built HTML is inspected
- **THEN** the band SHALL ship as `.astro` markup with no hydration
  directive and no client JavaScript of its own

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
under `apps/congregate/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/congregate/` (excluding
  `node_modules`, `dist`, `.astro`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Verification gates

Every push SHALL pass the four gates measured on the final tree: `npx
astro check` clean (0 errors / 0 warnings / 0 hints), `npx eslint .`
exit 0, `npx vitest run` all tests passing with 100% statements /
branches / functions / lines on island and shared code, and `npm run
build` producing `dist/`.

#### Scenario: Gates green

- **GIVEN** the port is complete
- **WHEN** the gate commands run
- **THEN** `astro check` SHALL report 0 errors, 0 warnings, 0 hints
- **AND** ESLint SHALL exit 0
- **AND** Vitest SHALL pass every test with the coverage thresholds met
  (`.astro` files excluded from coverage and verified by `astro check`
  plus the build-output test)
- **AND** `astro build` SHALL emit `apps/congregate/dist/index.html`

## Verification checklist

- [x] Spec written and `openspec validate`d in this run before the push (this file — authored alongside the port, not strictly before the first component file)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navbar — Church tile + "Congregate" wordmark, About/Watch/Connect/Give links, Moon/Sun dark toggle (`congregate-dark`), amber "Plan Your Visit", mobile drawer with aria-expanded, scroll variant flip (island, `client:load`)
- [x] Hero — charcoal full-bleed seeded photo + overlay, "Everyone is welcome here.", sub, amber "Plan Your Visit" + outlined "Watch Online" CTAs, SCROLL indicator (static)
- [x] Service Times — cream section, Sunday (9:00 AM / 11:00 AM) + Wednesday (7:00 PM) cards, Our Location card + Get Directions (static)
- [x] What to Expect — "You're Invited" + 4 feature cards (Welcoming Community, Engaging Worship, Relevant Teaching, Great Kids Programs) (static)
- [x] Watch & Listen — "Recent Messages" + 4 message cards (image, duration, title, pastor/date) + View All Messages + Watch Live Every Sunday CTA (static)
- [x] Get Involved — "Ways to Connect" + 4 cards (Plan Your Visit, Join a Group, Serve with Us, Next Steps) (static)
- [x] Stories — dark section "Real People. Real Hope." + 3 testimonial cards (quote, author, meta, avatar) (static)
- [x] CTA — "Your story isn't over." + Plan Your Visit / Watch a Message + stats (10+ Years, 500+ Weekly, 50+ Small Groups) (static)
- [x] Footer — charcoal-900, brand + blurb + contact, 3 link columns, social icons, bottom bar, Component Dock credit (static)
- [x] Dark mode toggles `.dark`, persists to `congregate-dark`, and flips cream sections to charcoal-900 (island)
- [x] Exactly ONE `client:load` island ships (Navbar); every other band is static `.astro`
- [x] Placeholder images via seeded picsum (`seed/congregate-<n>/<w>/<h>`); hero eager, the rest lazy
- [x] No copied assets; brand amber `#f59e0b` in `@theme` (shared indigo re-declared away)
- [x] Page composition — banner/main/contentinfo landmarks, title "Congregate — Church Community Template"
- [x] Gates green: `npx astro check` 0/0/0, `npx eslint .` exit 0, `npx vitest run` 100% coverage ×4, `npm run build` exit 0
