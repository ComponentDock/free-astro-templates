# Template: Hush (Contemplative Retreat Landing)

## Purpose

Hush is a single-page contemplative retreat & sanctuary landing template
in the free-astro-templates monorepo. It is an Astro recreation of the
ColorLib free "Serenity" website template design (see TEMPLATES.md),
built under a different name (Hush — "A Sanctuary for the Soul", the
quiet the template sells) with the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript (strict), with React islands only
where the design needs behaviour, 100% coverage on shared packages and
island code.

Source mapping: `apps/hush` recreates
https://colorlib.com/wp/template/serenity/ (ColorLib "Serenity" —
contemplative / church retreat website template).

## Design reference (replication findings)

- **Original:** ColorLib "Serenity" — contemplative Christian retreat &
  spiritual-direction website template (source:
  https://colorlib.com/wp/template/serenity/).
- **Pointer status:** the TEMPLATES.md screenshot
  (`serenity-template-1770211390595.jpg`) was reviewed as the visual
  reference. This Astro port follows the React reference
  (`free-react-templates/apps/hush`), section-for-section — that port
  already measured the live design and recorded every token below.
- **Section order (1:1, from the React reference):**
  1. Navbar (`fixed` header island): Mountain tile + "Hush" wordmark →
     `#home` with the "A Sanctuary for the Soul" tagline, five desktop
     links (Retreats → `#retreats`, Spiritual Direction → `#directors`,
     Sacred Spaces → `#spaces`, Resources → `#resources`, Connect →
     `#connect`), the Moon/Sun dark toggle persisting `hush-theme`
     (`'dark'`/`'light'` string, SSR-guarded so light ships), the sage
     "Book a Retreat" pill (`sm:inline-flex`) → `#retreats`, the
     hamburger + conditional drawer closing on link / CTA click, and the
     reference's scroll-driven chrome flip past `scrollY > 24`
     (transparent over the hero → white/solid with `shadow-sm`).
  2. Hero (`id="home"`, static): full-bleed seeded photo
     (`picsum.photos/seed/hush-hero/1920/1080`, "Misty mountains at
     dusk") under a `from-black/50 via-black/30 to-black/60` overlay,
     the `&ldquo;Be still, and know that I am God.&rdquo;` quote with
     "— Psalm 46:10", H1 "Find Rest for Your Soul", the blurb, "Explore
     Retreats" (sage pill + ArrowRight) → `#retreats`, "Begin Spiritual
     Direction" (white outline pill) → `#directors`, and the
     "Enter the Stillness" scroll cue → `#rhythm` with an
     `animate-bounce` ChevronDown.
  3. Daily Office (`id="rhythm"`, static): `bg-primary-900` dark band,
     eyebrow "Daily Office", H2 "A Rhythm of Prayer", blurb, 4 glass
     cards (Sunrise / Sun / Sunset / Moon tiles) — Lauds 6:30 AM,
     Midday Prayer 12:00 PM, Vespers 5:30 PM, Compline 8:30 PM — each
     with time and blurb.
  4. About (`id="about"`, static): 4 stat cards (35+ Years of Ministry,
     12,000+ Retreat Guests, 80 Acres of Silence, 4 Daily Prayer
     Offices), then "Our Story" / "A Place Set Apart" (founded 1987,
     two paragraphs) beside the seeded chapel photo
     (`hush-about/1200/900`, `shadow-soft-lg`).
  5. Practices (`id="practices"`, static): eyebrow "Contemplative
     Practices", H2 "Ancient Paths to the Present", 6 cards
     (Compass / BookOpen / Footprints / CircleDot / Eye / Pause tiles)
     — Centering Prayer, Lectio Divina, Walking Meditation, Labyrinth
     Walk, Examen, Silent Sitting.
  6. Retreats (`id="retreats"`, static): eyebrow "Upcoming Retreats",
     H2 "Step Away. Go Deeper.", 3 cards — Spring Silence Retreat
     ($795, featured `bg-primary-900` card with the "4 spots left"
     badge), Introduction to Contemplative Prayer ($495), Day of Rest
     ($95) — each with Calendar dates, duration, blurb, User leader and
     a "Book This Retreat" pill → `#connect`.
  7. Sacred Spaces (`id="spaces"`, static): eyebrow "Sacred Spaces",
     H2 "80 Acres of Sanctuary", 4 cards (Building2 / CircleDot /
     Flower2 / Trees tiles) — The Chapel, The Labyrinth, Prayer
     Garden, Forest Trails.
  8. Directors (`id="directors"`, static): eyebrow "Spiritual
     Direction", H2 "Companions for the Journey", 4 cards with seeded
     lazy portraits (`hush-director-1…4/400/400`), name, role,
     specialties and CalendarCheck availability — Sr. Margaret Anne
     OSB, Fr. David Brennan, Dr. Sarah Chen, Brother Thomas.
  9. Testimonials (static, no section id): eyebrow "Stories", H2
     "Transformed by Stillness", 3 cards with the Quote glyph, an
     authored `&ldquo;…&rdquo;` blockquote, name and context (Michael
     Torres, Jennifer Walsh, Ruth Alvarado) — the reference has no
     carousel, so no island.
  10. Closing CTA (static, no section id): full-bleed seeded photo
      (`hush-cta/1920/800`, `alt=""` + `aria-hidden`) under a
      `bg-primary-950/70` scrim, H2 "Begin Your Journey Inward",
      "you&rsquo;re" copy, "Book a Retreat" (sage pill) → `#retreats`
      and "Contact Us" (white outline) → `#connect`.
  11. Footer (static, `bg-stone-900`): the "Join Us in Prayer" strip
      (Lauds / Midday Prayer / Vespers / Compline times), brand column
      (Mountain tile + "Hush" → `#home`, blurb, contact list —
      welcome@hushretreat.org, (555) 234-5678, 1247 Monastery Road),
      the EXPERIENCE (4 links → `#retreats`), EXPLORE (4 links →
      `#spaces`) and CONNECT (4 links → `#connect`) columns, the Daily
      Office schedule column, the bottom bar with the italic
      `&ldquo;Come to me…&rdquo;` verse, "© 2026 Hush Retreat. All
      rights reserved." and the Component Dock credit line.
  - Extras: skip-to-content link (`#main`), scroll-reveal fade-in-up.
- **Islands (exactly ONE `client:load`):** Navbar (drawer + dark flip +
  scrolled chrome). Every other band is static `.astro` markup — the
  reference's only interactive surfaces are the navbar; Testimonials
  is a static grid, so no island. Seeded picsum placeholders ship for
  the hero, story and CTA photos plus the four portraits (no copied
  assets); lucide geometry is inlined via `Glyph` (the navbar island) /
  `Icon.astro` (static), no icon package ships.
- **Scroll reveal:** every static band wraps its blocks in
  `Reveal.astro` (`data-reveal`, initial `translate-y-6 opacity-0`,
  authored `transition-delay`) driven by one bundled page script
  (IntersectionObserver; everything reveals immediately when the API is
  unavailable) — exactly like the reference's `Reveal` behaviour (the
  React reference's Reveal is used only by static sections here, so no
  island copy of it ships).
- **Tokens (from the React reference's `index.css`):** sage/forest
  primary `#e3e7e2` → `#1d211c` (600 `#4d5b4a` brand/button fill, 700
  `#3f4a3d` hover, 900 `#2d332c` the daily-office band, 950 `#1d211c`
  the CTA scrim) + warm stone neutrals re-declared 1:1 over the shared
  `packages/ui` scale in the app's `@theme static` block,
  `--shadow-soft` / `--shadow-soft-lg`, `@custom-variant dark` active,
  **Inter** (body, `--font-sans`) + **Cormorant Garamond** (headings,
  `--font-heading`) in one Google Fonts link.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Hush", anchor links to the page's sections, a "Book a Retreat" CTA, a
dark-mode toggle and a scrolled chrome state.

#### Scenario: Navbar content

- **GIVEN** the Hush page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Hush" (aria-label
  "Hush home") with the "A Sanctuary for the Soul" tagline and links to
  Retreats, Spiritual Direction, Sacred Spaces, Resources and Connect
- **AND** the navbar SHALL show a "Book a Retreat" button → `#retreats`
  and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the visitor presses the dark-mode toggle
- **THEN** the `dark` class SHALL be toggled on the document root
- **AND** the choice SHALL be persisted to `hush-theme` in localStorage
  (`dark` / `light`)
- **AND** a persisted `dark` choice SHALL restore on the next visit

#### Scenario: Scrolled chrome

- **GIVEN** the page is rendered over the hero
- **WHEN** the visitor scrolls past `scrollY > 24`
- **THEN** the header SHALL switch to the solid style (white/95
  background, border, `shadow-sm`, backdrop blur) with dark-on-light
  link colors
- **AND** at the top of the page the header SHALL be transparent with
  white links

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the visitor presses the mobile menu button
- **THEN** the mobile navigation panel SHALL expand and the button SHALL
  reflect `aria-expanded="true"`
- **AND** activating a drawer link or the drawer "Book a Retreat" CTA
  SHALL close it again

### Requirement: Hero section

The system SHALL render a full-screen hero with a photographic
backdrop, a scripture quote, a headline, copy, two CTAs and a scroll
cue.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the page's only level-1 heading "Find Rest
  for Your Soul"
- **AND** it SHALL show the quoted verse `&ldquo;Be still, and know
  that I am God.&rdquo;` attributed to "— Psalm 46:10"
- **AND** it SHALL show links "Explore Retreats" → `#retreats` and
  "Begin Spiritual Direction" → `#directors`

#### Scenario: Scroll cue

- **GIVEN** the hero is displayed
- **WHEN** the visitor follows the "Enter the Stillness" cue
- **THEN** the anchor SHALL target `#rhythm` and SHALL carry a bouncing
  chevron icon

### Requirement: Daily office section

The system SHALL render a dark prayer-times band with four offices.

#### Scenario: Daily office content

- **GIVEN** the page is rendered
- **WHEN** the daily office band is displayed
- **THEN** it SHALL contain a heading "A Rhythm of Prayer" under the
  eyebrow "Daily Office"
- **AND** it SHALL show Lauds (6:30 AM), Midday Prayer (12:00 PM),
  Vespers (5:30 PM) and Compline (8:30 PM) cards, each with an icon,
  time and blurb

### Requirement: About section

The system SHALL render a stats row and the community story.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the four stats 35+ Years of Ministry,
  12,000+ Retreat Guests, 80 Acres of Silence and 4 Daily Prayer
  Offices
- **AND** it SHALL contain a heading "A Place Set Apart" under the
  eyebrow "Our Story" with the founding story and a seeded chapel
  photograph

### Requirement: Practices section

The system SHALL render a six-card contemplative practices grid.

#### Scenario: Practices content

- **GIVEN** the page is rendered
- **WHEN** the practices section is displayed
- **THEN** it SHALL contain a heading "Ancient Paths to the Present"
- **AND** it SHALL show Centering Prayer, Lectio Divina, Walking
  Meditation, Labyrinth Walk, Examen and Silent Sitting cards, each
  with an icon tile, title and blurb

### Requirement: Retreats section

The system SHALL render the upcoming retreats grid with a featured
card and prices.

#### Scenario: Retreats content

- **GIVEN** the page is rendered
- **WHEN** the retreats section is displayed
- **THEN** it SHALL contain a heading "Step Away. Go Deeper."
- **AND** it SHALL show Spring Silence Retreat ($795), Introduction to
  Contemplative Prayer ($495) and Day of Rest ($95) cards
- **AND** the first card SHALL be the featured dark card carrying the
  "4 spots left" badge, and each card SHALL link "Book This Retreat" →
  `#connect`

### Requirement: Sacred spaces section

The system SHALL render a four-card grounds grid.

#### Scenario: Sacred spaces content

- **GIVEN** the page is rendered
- **WHEN** the sacred spaces section is displayed
- **THEN** it SHALL contain a heading "80 Acres of Sanctuary"
- **AND** it SHALL show The Chapel, The Labyrinth, Prayer Garden and
  Forest Trails cards, each with an icon tile, title and blurb

### Requirement: Directors section

The system SHALL render four spiritual-director cards with portraits.

#### Scenario: Directors content

- **GIVEN** the page is rendered
- **WHEN** the directors section is displayed
- **THEN** it SHALL contain a heading "Companions for the Journey"
- **AND** it SHALL show Sr. Margaret Anne OSB, Fr. David Brennan, Dr.
  Sarah Chen and Brother Thomas with a seeded portrait, role,
  specialties and availability

### Requirement: Testimonials section

The system SHALL render three static testimonial quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Transformed by Stillness" under
  the eyebrow "Stories"
- **AND** it SHALL show three cards, each with a quote glyph, an
  `&ldquo;…&rdquo;` blockquote, a name and a context line
- **AND** no carousel behaviour SHALL ship (the reference is static)

### Requirement: Closing CTA

The system SHALL render a photographic closing band with a headline
and two CTAs.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the closing CTA is displayed
- **THEN** it SHALL contain the heading "Begin Your Journey Inward"
  over a scrimmed seeded photograph
- **AND** it SHALL show "Book a Retreat" → `#retreats` and "Contact Us"
  → `#connect`

### Requirement: Footer

The system SHALL render a footer with a prayer strip, link columns, a
prayer schedule and a bottom bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Join Us in Prayer" strip with the four
  prayer times, the brand "Hush" → `#home` and the contact list
- **AND** it SHALL show the EXPERIENCE, EXPLORE and CONNECT columns
  plus the Daily Office schedule
- **AND** it SHALL show a bottom bar with the italic verse and
  "© 2026 Hush Retreat. All rights reserved."

### Requirement: Scroll reveal

The system SHALL fade content up the first time it enters the viewport,
with an immediate reveal fallback when IntersectionObserver is
unavailable.

#### Scenario: Static bands reveal

- **GIVEN** the page loads with an IntersectionObserver
- **WHEN** a `[data-reveal]` block enters the viewport
- **THEN** its `translate-y-6 opacity-0` initial state SHALL swap to
  `translate-y-0 opacity-100`
- **AND** before intersection the block SHALL ship hidden in the SSR
  HTML

#### Scenario: Fallback without IntersectionObserver

- **GIVEN** the environment has no IntersectionObserver
- **WHEN** the page script runs
- **THEN** every `[data-reveal]` block SHALL be revealed immediately

### Requirement: Page composition

The system SHALL compose the bands in reference order inside one page
with a banner, a main and a contentinfo landmark, and SHALL set the
document title.

#### Scenario: Full page render

- **GIVEN** the Hush page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be in the banner landmark, all sections
  SHALL be in the main landmark, and the footer SHALL be in the
  contentinfo landmark
- **AND** the bands SHALL appear in the order navbar, hero, daily
  office, about, practices, retreats, sacred spaces, directors,
  testimonials, closing cta, footer
- **AND** the document title SHALL be "Hush — Retreat Template"
- **AND** the page SHALL ship a skip link → `#main`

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
under `apps/hush/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
TEMPLATES.md and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/hush/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before implementation (this file)
- [x] Island tests at 100% coverage (Glyph, Navbar)
- [x] Build-output test asserts the exported `dist/index.html` contains
      the required sections and the Component Dock footer link
- [x] Section order matches the reference 1:1 (navbar → hero → daily
      office → about → practices → retreats → sacred spaces →
      directors → testimonials → closing cta → footer)
- [x] Brand tokens in `@theme static`: sage primary `#e3e7e2` →
      `#1d211c` (600 `#4d5b4a`, 700 `#3f4a3d`, 900 `#2d332c`), warm
      stone neutrals, `shadow-soft` / `shadow-soft-lg`
- [x] Hero photographic backdrop + scroll cue; daily office dark band;
      CTA scrim; footer `bg-stone-900` with the prayer strip
- [x] Exactly ONE `client:load` island (Navbar: drawer + dark flip +
      scrolled chrome); every other band static `.astro`
- [x] Seeded placeholder images (`picsum.photos/seed/hush-…`); no
      copied assets
- [x] Dark-mode toggle + `dark:` variants; light ships by default
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] `npx openspec validate --specs` passes for `template-hush`
