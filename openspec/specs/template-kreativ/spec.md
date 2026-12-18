# Template: Kreativ (Creative Agency)

## Purpose

Kreativ is a single-page creative-agency landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/kreativ` in
free-react-templates (the "Creativex 3" ColorLib free template — see
TEMPLATES.md), built under a different name with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript + React islands
only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Creativex 3" — modern creative-agency landing
  page (source: https://colorlib.com/wp/template/creativex-3/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/kreativ`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` pages + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/creativex/ and the TEMPLATES.md
  screenshot (`creativex-template-1770211073725.jpg`).

✅ **Pointer status — live reference re-probed at Astro prep time
(2026-12-18):** `https://preview.colorlib.com/theme/creativex/`
answers **HTTP 200**, 67,351 B `text/html; charset=utf-8`; its
stylesheet `https://preview.colorlib.com/theme/creativex/_astro/Base.D2FQB9Bi.css`
is **40,578 B**, sha256
`6c3bf736cb4657adcc00b7d20aa269bff14f6e31067a0d5d4055f488de8bf374`
— byte-identical to the hash the React prep recorded — and carries the
palette and typeface the React port implemented: `#d946ef` ×20,
`#c026d3` ×5, `#f97316` ×3, `#fdf4ff` ×1, `#fae8ff` ×2, `#f0abfc` ×4,
`#e879f9` ×5, `#a21caf` ×3, `#f9fafb` ×3, `#030712` ×2, `#111827` ×9
and `font-family:Inter`. The live build still paints the palette and
typeface the React port implemented; this port follows the React app
1:1. (The usual `preview.colorlib.com/theme/creativex-3/` slug 404s —
the preview host serves this design at `creativex`, exactly as the
React prep recorded.)

- **Section order (1:1, from the React reference):** skip link
  ("Skip to main content" → `#main`) → Navbar island (fixed
  white/95 blurred header: Sparkles fuchsia-gradient tile + "Kreativ"
  wordmark → `#home`, four desktop links Work (`#work`) / Services
  (`#services`) / About (`#about` — dangling, as in the reference) /
  Contact (`#contact`) in `hidden lg:flex`, "Start a Project" pill CTA
  → `#contact`, Moon/Sun dark toggle, hamburger + `#mobile-menu`
  dropdown with the same four links + CTA, closes on click) → Hero
  (`bg-gray-50`, two `blur-[128px]` glow blobs — fuchsia left, orange
  right —, pulsing-dot badge "Award-Winning Creative Agency", h1 "We
  Create **Bold Digital** Experiences" with the `text-gradient`
  fuchsia→orange fill, subtext, "View Our Work" → `#work` + "Start a
  Project" → `#contact` CTAs, 4-stat row 150+ / 50+ / 12 / 8, "Scroll"
  indicator with animated ChevronDown) → Awards strip (border-y:
  Awwwards Site of the Day 2024, CSS Design Awards 2024, FWA of the
  Month 2023, Webby Awards Honoree 2023) → Services (`#services`:
  "What We Do" + 4 cards — Web Design / Mobile Apps / Brand Identity /
  Digital Marketing — each with a gradient icon tile (Palette /
  Smartphone / Sparkles / Megaphone), blurb, 4-item Check list and a
  "Learn More" → `#contact`) → Work (`#work`: "Selected Work" + "View
  All Projects" link, 3 project cards `kreativ-1|2|3/800/600` with
  hover overlay + always-visible label) → Testimonials ("What Clients
  Say", 3 quote figures with `kreativ-avatar-1|2|3/100/100` avatars) →
  Contact island (`#contact`: "Let's Work Together", left column —
  Email Us / Call Us / Visit Us / Follow Us blocks with lucide
  Mail/Phone/MapPin/Users geometry + 4 external social links —, right
  column — the six-field `noValidate` project form with custom
  validation and a `role="status"` success panel) → Footer
  (border-t `bg-gray-50`: Sparkles tile brand → `#home`, blurb, 4
  socials, Navigation / Services / Contact columns, `© 2026 Kreativ.
All rights reserved.` + Privacy Policy / Terms of Service → `#home`,
  `More templates at{' '}` Component Dock credit →
  `https://www.componentdock.com/`).

### Faithfulness notes (measured against the React reference)

- **Exactly two React islands ship:** `Navbar` (`client:load` — the
  mobile menu toggle and the Moon/Sun dark flip) and `Contact`
  (`client:load` — the form's custom validation + success panel).
  Hero / Awards / Services / Work / Testimonials / Footer are static
  `.astro` markup. The reference's other components are pure render,
  so they need no JS.
- **Dangling anchors are preserved:** the reference links `#home`
  (navbar + footer wordmarks, Privacy/Terms) and `#about` (navbar +
  footer) although no element carries those ids — the port reproduces
  the hrefs 1:1 and does not invent targets.
- The reference sets `document.title` from `useEffect`; the Astro page
  sets `<title>` in the head instead (same string).
- Brand socials are not in lucide — inline filled SVGs (the React
  `social-icons.tsx` paths), rendered statically via
  `BrandIcon.astro` in the footer and as React components inside the
  Contact island.
- Photos → seeded picsum placeholders (`picsum.photos/seed/kreativ-<n>/…`):
  projects 800×600, avatars 100×100, all `loading="lazy"`; no assets
  copied. Icons → lucide geometries extracted from the reference
  repo's `lucide-react` modules and inlined (no icon package).

## Design tokens (from the React port's `index.css`, re-probed live at prep time)

| Token         | Value                                                                                                                 | Where                                                                    |
| ------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Brand fuchsia | `#d946ef` (`primary-500`); hover `#c026d3` (`primary-600`)                                                            | primary CTA + header CTA + icon tiles + links; hero gradient + glow blob |
| Primary scale | 50 `#fdf4ff`, 100 `#fae8ff`, 200 `#f5d0fe`, 300 `#f0abfc`, 400 `#e879f9`, 700 `#a21caf`, 800 `#86198f`, 900 `#701a75` | badge bg/border/text, card hover borders, link hover                     |
| Accent orange | 500 `#f97316` (+ full 50–900 ramp)                                                                                    | hero gradient ("Bold Digital"), icon-tile gradient end, right glow blob  |
| Gradient fill | `.text-gradient` = `linear-gradient(to right, #d946ef, #f97316)` with `background-clip: text`                         | hero headline span                                                       |
| Section grey  | `#f9fafb` (`gray-50`)                                                                                                 | hero, Work, Testimonials, footer backgrounds                             |
| Font family   | `'Inter', ui-sans-serif, system-ui, sans-serif` — one Google Fonts link, weights 400–800                              | whole template                                                           |
| Dark mode     | `@custom-variant dark` (class toggled on `<html>`), ships light                                                       | every `dark:` flip in the reference                                      |

## Requirements

### Requirement: Page header

The system SHALL render a fixed page header with the brand, navigation
links, a call-to-action button, a dark-mode toggle, and a mobile menu.
The header SHALL ship as a React island.

#### Scenario: Header content

- **GIVEN** the Kreativ page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL be fixed to the top with a white/95
  blurred background
- **AND** it SHALL show the Sparkles tile + wordmark "Kreativ" linking
  to `#home`
- **AND** it SHALL show desktop links Work, Services, About, and
  Contact
- **AND** it SHALL show a "Start a Project" pill button linking to
  `#contact`

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user presses the hamburger button
- **THEN** the `#mobile-menu` panel SHALL open with the four links and
  the "Start a Project" button
- **AND** pressing a link or the CTA SHALL close the menu again

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
- **AND** the toggle SHALL reflect the current mode
  (`aria-label="Toggle dark mode"` while light, `Switch to light mode`
  while dark)

### Requirement: Hero

The system SHALL render a hero with two glow blobs, a badge, a
level-1 headline with a gradient span, two call-to-action links, a
four-item stats row, and a scroll indicator.

#### Scenario: Hero content

- **GIVEN** the hero is displayed
- **WHEN** the page loads
- **THEN** it SHALL show the badge "Award-Winning Creative Agency"
  with a pulsing dot
- **AND** the level-1 heading SHALL read "We Create Bold Digital
  Experiences" with "Bold Digital" carrying the fuchsia→orange
  gradient class
- **AND** it SHALL show the subtext "We craft bold digital experiences
  that captivate audiences and drive results."
- **AND** it SHALL show "View Our Work" → `#work` and "Start a
  Project" → `#contact` links
- **AND** the background SHALL carry a fuchsia glow blob (top left)
  and an orange glow blob (bottom right)

#### Scenario: Stats row and scroll indicator

- **GIVEN** the hero is displayed
- **WHEN** the stats row renders
- **THEN** it SHALL show four stats: 150+ Projects Delivered, 50+
  Happy Clients, 12 Team Members, 8 Years Experience
- **AND** it SHALL show a "Scroll" label with an animated chevron

### Requirement: Awards strip

The system SHALL render a bordered strip listing four industry awards.

#### Scenario: Award items

- **GIVEN** the awards strip is displayed
- **WHEN** the page scrolls to it
- **THEN** it SHALL show "Awwwards Site of the Day" (2024), "CSS
  Design Awards" (2024), "FWA of the Month" (2023), and "Webby Awards
  Honoree" (2023)

### Requirement: Services

The system SHALL render a section with a heading and four service
cards, each with an icon, a feature list, and a Learn More link.

#### Scenario: Service cards

- **GIVEN** the services section is displayed
- **WHEN** the cards render
- **THEN** the section SHALL carry the id `services` and the heading
  "What We Do"
- **AND** there SHALL be four cards: Web Design, Mobile Apps, Brand
  Identity, Digital Marketing
- **AND** each card SHALL show a fuchsia→orange gradient icon tile, a
  title, a blurb, a four-item feature list with Check glyphs, and a
  "Learn More" link → `#contact`

### Requirement: Selected work

The system SHALL render a showcase of three project cards with a
heading and a View All link.

#### Scenario: Project cards

- **GIVEN** the selected-work section is displayed
- **WHEN** the cards render
- **THEN** the section SHALL carry the id `work`, the heading
  "Selected Work", and a "View All Projects" link
- **AND** there SHALL be three cards: Nova Fintech Rebrand (Branding),
  Mindful Wellness App (Mobile App), Urban Eats Platform (Web Design)
- **AND** each card SHALL show a seeded picsum image, a category tag,
  a title, and a short description in the hover overlay

### Requirement: Testimonials

The system SHALL render a section with three client testimonial cards.

#### Scenario: Testimonial cards

- **GIVEN** the testimonials section is displayed
- **WHEN** the cards render
- **THEN** the section SHALL carry the heading "What Clients Say"
- **AND** there SHALL be three figures, each with a quote, a round
  avatar, a name, and a role (David Kim / CEO Nova Financial; Lisa
  Thompson / Founder Mindful Inc.; Michael Torres / Marketing
  Director Urban Eats)

### Requirement: Contact section

The system SHALL render a contact section with contact info blocks and
a project-quote form with validation. The section SHALL ship as a
React island.

#### Scenario: Contact info

- **GIVEN** the contact section is displayed
- **WHEN** the left column renders
- **THEN** it SHALL carry the heading "Let's Work Together" and the
  intro line "Have a project in mind? We'd love to hear about it."
- **AND** it SHALL show four blocks: Email Us
  (hello@kreativ.studio), Call Us ((555) 987-6543), Visit Us (456
  Creative Ave, Suite 200, Los Angeles, CA 90028), and Follow Us
  (four external social links with `target="_blank"`)

#### Scenario: Project form

- **GIVEN** the contact section is displayed
- **WHEN** the form renders (server-rendered initial state)
- **THEN** it SHALL show fields for Name, Email, Company (optional),
  Service Interested In (select: Web Design / Mobile Apps / Brand
  Identity / Digital Marketing / Other), Budget Range (select:
  $5,000 - $10,000 / $10,000 - $25,000 / $25,000 - $50,000 / $50,000+),
  and Project Details
- **AND** it SHALL show a "Send Message" submit button
- **AND** submitting with an empty required field or an invalid email
  SHALL show validation error alerts and block submission
- **AND** submitting a valid form SHALL replace the form with a
  `role="status"` success panel

### Requirement: Footer

The system SHALL render a footer with a brand blurb, three link
columns, socials, and a bottom bar.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page scrolls to it
- **THEN** it SHALL show the Sparkles tile + "Kreativ" wordmark →
  `#home`, the brand blurb, four social links, a Navigation column
  (Work, Services, About, Contact), a Services column (Web Design,
  Mobile Apps, Brand Identity, Digital Marketing), and a Contact
  column (email, phone, address)
- **AND** the bottom bar SHALL show "© 2026 Kreativ. All rights
  reserved." plus Privacy Policy and Terms of Service links → `#home`

#### Scenario: Component Dock credit

- **GIVEN** the footer is displayed
- **WHEN** the credit line renders
- **THEN** it SHALL read "More templates at Component Dock" where
  "Component Dock" links to `https://www.componentdock.com/`

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
skip link, a main landmark, and a document title.

#### Scenario: Full page render

- **GIVEN** the Kreativ page is built
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL start with a "Skip to main content" link → `#main`
- **AND** the header SHALL be in the banner landmark, the sections in
  `<main id="main">`, and the footer in the contentinfo landmark
- **AND** the title SHALL be "Kreativ — Creative Agency Template"
- **AND** exactly TWO React islands SHALL ship (Navbar, Contact), both
  `client:load`

### Requirement: Design tokens

The system SHALL ship the design's fuchsia primary ramp, orange
accent ramp, gradient-text utility, Inter typeface and class-based
dark variant in the built stylesheet.

#### Scenario: Tokens ship

- **GIVEN** the app is built
- **WHEN** the emitted stylesheet is inspected
- **THEN** the full fuchsia ramp (`#fdf4ff` … `#701a75`) and the
  orange accent ramp (`#fff7ed` … `#7c2d12`) SHALL be present
- **AND** `--font-sans` SHALL resolve to Inter and the `.text-gradient`
  utility SHALL be present
- **AND** class-based `dark:` variants SHALL be generated

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/kreativ/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the commit text; where the source
paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/kreativ/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Page header — Sparkles tile + "Kreativ" wordmark, Work/Services/About/Contact links, "Start a Project" pill, working mobile menu and dark toggle (island)
- [x] Hero — pulsing badge, gradient headline "We Create Bold Digital Experiences", subtext, both CTAs, glow blobs, stats row (150+/50+/12/8) and the Scroll indicator
- [x] Awards strip — the four awards with years on `border-y`
- [x] Services — "What We Do" + four cards (gradient icon tile, title, blurb, four features, Learn More link)
- [x] Selected work — three project cards (seeded image, category, title, hover blurb) + "View All Projects"
- [x] Testimonials — "What Clients Say" + three quote figures (quote, avatar, name, role)
- [x] Contact — "Let's Work Together", four info blocks, six-field form with validation and success state (island)
- [x] Footer — wordmark, blurb, four socials, Navigation/Services/Contact columns, copyright + Privacy/Terms, Component Dock credit
- [x] Page composition — skip link, header/main/footer landmarks, title "Kreativ — Creative Agency Template", exactly 2 islands
- [x] Tokens — fuchsia + orange ramps, `.text-gradient`, Inter, class-based dark variant ship in the built CSS
