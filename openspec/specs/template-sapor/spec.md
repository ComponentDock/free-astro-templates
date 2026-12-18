# Template: Sapor (Restaurant Template)

## Purpose

Sapor is a single-page restaurant landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/sapor` in
free-react-templates (the "Flavor 6" ColorLib free template — see
TEMPLATES.md, THREE copies: lines 146, 1863, 2998; mark ONLY the first
`[x]`, duplicates stay `[ ]`), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript +
React islands only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Flavor 6" — restaurant template
  (source: https://colorlib.com/wp/template/flavor-6/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/sapor`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` components + three React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/flavor/ and the TEMPLATES.md
  screenshot (`flavor-template-1770211372273.jpg`).

**Pointer status — live reference re-probed at Astro prep time
(2026-12-18):** `https://preview.colorlib.com/theme/flavor/` answers
**HTTP 200**, 59,552 B `text/html` — byte-for-byte the size the React
prep recorded; its stylesheet
`https://preview.colorlib.com/theme/flavor/_astro/Base.Cdu-mown.css` is
**45,097 B**, sha256
`07d43ef09429e448df6b29894ed45723cf2d6822081a93fb0dd98eae6640d2b7`
— identical to the hash the React prep recorded — carrying the red
brand scale (`#dc2626` ×10, `#b91c1c` ×5, `#f87171` ×5, `#ef4444` ×5,
`#fee2e2` ×2, `#fca5a5` ×3) plus `Playfair Display` and `Inter`
(`--font-serif` present); `#7f1d1d` (primary-900) is absent from the
live sheet exactly as the React prep recorded, and the shared indigo
(`#6366f1` / `#4f46e5` / `#eef2ff`) is absent (this design's brand IS
red). The React app was built from the Cloudflare Pages mirror's tokens
before that mirror went away, so this port follows the React app 1:1
(as the React spec instructs).

- **Section order (1:1, from the React reference):** Navbar island
  (client:load) — a fixed `<header data-variant>` band outside
  `<main>`: `UtensilsCrossed` tile + "Sapor" wordmark → `#home`, five
  desktop links Home/Menu/About/Gallery/Contact → section anchors
  (`#reservations` for Contact), a desktop-only "Reserve a Table"
  ButtonLink → `#reservations`, the hamburger toggle and the
  always-present `#mobile-menu` drawer (hidden until opened, closes on
  link/CTA click) — transparent over the hero, `bg-white/95
shadow-sm backdrop-blur-sm` once `window.scrollY > 10` (the scroll
  state is mirrored on `data-variant="transparent|solid"`) → main =
  Hero (`section#home`: `min-h-[90vh]` dark band — seeded
  `sapor-1/1920/1080` photo at `opacity-60` under a `bg-black/50`
  overlay, centered uppercase red eyebrow "Welcome to Sapor", white
  serif h1 "Authentic Italian Cuisine", sub about Italian traditions
  since 1985, "Reserve a Table" primary ButtonLink + "View Our Menu"
  outline ButtonLink → `#menu`, the ArrowDown scroll link → `#about`)
  → About (`#about`: "A Family Tradition of Excellence" + two history
  paragraphs (Rossi family, 1985) + the 3-stat row 40+ / 50K+ / 4.9 in
  serif red) → Menu (`#menu`: eyebrow "Our Menu" + "Chef's Selections"
  - sub; 4 dish cards — Burrata $18 ("Chef's Pick" Badge), Spaghetti
    alla Carbonara $24, Branzino al Forno $38, Tiramisu $12 — seeded
    `sapor-2…5/800/600` lazy photos) → Testimonials (2
    `figure`/`blockquote` cards, 5 Stars each, seeded
    `sapor-6|7/100/100` lazy avatars — Sarah M., Michael R.) →
    Reservation island (client:load, `#reservations`: the ONLY dark band
    — `bg-gray-900`, white serif h2 "Make a Reservation" + sub, the
    seven-field `noValidate` form name/email/date/time/guests/phone/notes
    with zod validation — six field errors on invalid submit,
    `role="status"` confirmation naming the visitor on valid submit, form
    replaced by the confirmation) → Gallery (`#gallery`: "A Glimpse of
    Sapor" + the 8-tile seeded `sapor-10…17/800/600` lazy grid,
    2/3/4 columns) → Footer (`bg-gray-900`: brand block —
    `UtensilsCrossed` tile + "Sapor" wordmark → `#home` + blurb +
    phone/mail/address rows + 3 socials → `#home` via
    `BrandIcon.astro`, Quick Links column → section anchors, Hours
    column (7 weekday rows), the Newsletter column (the subscribe form is
    a React island), the copyright bar "© 2026 Sapor. All rights
    reserved." + Privacy Policy / Terms of Service → `#home`, and the
    `More templates at{' '}` Component Dock credit →
    `https://www.componentdock.com/`).
- **Recreation decisions (carried from the React spec):** brand
  wordmark "Sapor" (lucide `UtensilsCrossed`) instead of the demo's own
  brand; copy keeps the same _kind_ of content. Photos → seeded picsum
  (`picsum.photos/seed/sapor-<n>/<w>/<h>`: hero 1920×1080, dishes and
  gallery 800×600, avatars 100×100). Icons → lucide v1.48.0
  geometries inlined (islands via `Glyph.tsx`, static bands via
  `Icon.astro`), brand socials (Facebook / Instagram / YouTube) via
  `BrandIcon.astro` filled paths. The demo's multi-page routes collapse
  to single-page anchors. **Light theme only** — no dark toggle, no
  `.dark` class (only the reservation and footer bands are dark
  surfaces).
- **Design tokens (from the React port's `index.css`, re-probed live
  above):** red primary `--color-primary-50 #fef2f2` →
  `--color-primary-900 #7f1d1d` (500 `#ef4444`, 600 `#dc2626` brand /
  button fill, 700 `#b91c1c` hover, 400 `#f87171` eyebrow);
  `@theme static` so the full ramp ships (the shared indigo keys are
  overridden, asserted absent); **Playfair Display** (`--font-serif`)
  - **Inter** (`--font-sans`) in ONE Google Fonts link
    (`family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@
400;500;600;700&display=swap`, raw `&`) + 2 preconnects; smooth
    scrolling via `<html class="scroll-smooth">`.
- **Shared components:** `packages/ui` ButtonLink/Button/Badge/Card/cn
  are React-only helpers — the islands import them, static `.astro`
  anchors and the "Chef's Pick" badge ship the identical class sets
  resolved with the repo's real `tailwind-merge` (computed before
  authoring, asserted verbatim in the build test).

Sapor lives in `apps/sapor`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar (React island,
`client:load`) with the brand wordmark, section links, a "Reserve a
Table" button and a mobile menu, switching from transparent to solid on
scroll.

#### Scenario: Navbar content

- **GIVEN** the Sapor page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the wordmark "Sapor" with a utensils
  icon on the left
- **AND** SHALL show links for Home, Menu, About, Gallery and Contact
- **AND** SHALL show a "Reserve a Table" button on the right

#### Scenario: Scroll state

- **GIVEN** the page is at the top
- **WHEN** the user scrolls down past 10px
- **THEN** the header SHALL transition from transparent to a solid
  background
- **AND** the state SHALL be mirrored on `data-variant`

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a collapsible drawer SHALL show the same nav links and the
  CTA
- **AND** the toggle SHALL expose the menu state via aria-expanded
- **AND** clicking a drawer link or the drawer CTA SHALL close it

### Requirement: Hero section

The system SHALL render a full-viewport dark hero with a photo
background, a serif headline, a tagline, a sub-paragraph, two CTAs and
a scroll arrow.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the uppercase red tagline "Welcome to Sapor"
- **AND** SHALL show the headline "Authentic Italian Cuisine" in white
  serif text over the dark photo background
- **AND** SHALL show the sub-paragraph about Italian traditions since
  1985
- **AND** SHALL show a red "Reserve a Table" button and an outlined
  "View Our Menu" button
- **AND** SHALL show a scroll-down arrow at the bottom

### Requirement: About section

The system SHALL render an "A Family Tradition of Excellence" section
with history paragraphs and three statistics.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "A Family Tradition of Excellence"
- **AND** SHALL show the history paragraphs (founded 1985, Rossi family)
- **AND** SHALL show three stats: "40+ Years of Excellence", "50K+
  Happy Guests" and "4.9 Star Rating"

### Requirement: Menu section

The system SHALL render a "Chef's Selections" section with four dish
cards, each showing a name, description, price and one featured badge.

#### Scenario: Menu content

- **GIVEN** the page is rendered
- **WHEN** the menu section is displayed
- **THEN** it SHALL show the eyebrow "Our Menu" and the heading
  "Chef's Selections"
- **AND** SHALL show four dishes: Burrata ($18), Spaghetti alla
  Carbonara ($24), Branzino al Forno ($38) and Tiramisu ($12)
- **AND** each card SHALL show a description and the price in the red
  accent
- **AND** the Burrata card SHALL show a "Chef's Pick" badge

### Requirement: Testimonials section

The system SHALL render a "Reviews & Testimonials" section with at
least two testimonial cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Reviews & Testimonials"
- **AND** SHALL show at least two testimonials with quotes, star
  ratings and author names (Sarah M., Michael R.)

### Requirement: Reservation section

The system SHALL render a dark "Make a Reservation" section (React
island, `client:load`) with a zod-validated reservation form.

#### Scenario: Reservation content

- **GIVEN** the page is rendered
- **WHEN** the reservation section is displayed
- **THEN** it SHALL show the heading "Make a Reservation" in white
  serif on the gray-900 background
- **AND** SHALL show a form with name, email, date, time, guests, phone
  and notes fields
- **AND** SHALL show a "Request Reservation" submit button

#### Scenario: Invalid submission

- **GIVEN** the reservation form is empty
- **WHEN** the user submits the form
- **THEN** per-field validation errors SHALL be shown (name, email,
  date, time, guests, phone)
- **AND** no confirmation SHALL appear

#### Scenario: Valid submission

- **GIVEN** all required fields are filled correctly
- **WHEN** the user submits the form
- **THEN** a `role="status"` confirmation SHALL thank the visitor by
  name
- **AND** the form SHALL be replaced by the confirmation

### Requirement: Gallery section

The system SHALL render an "A Glimpse of Sapor" image gallery grid.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the heading "A Glimpse of Sapor"
- **AND** SHALL show a responsive grid (2/3/4 columns) of eight image
  tiles with alt text

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, contact
details, Quick Links, opening Hours and a Newsletter signup (the
subscribe form is a React island, `client:load`).

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand blurb, phone, email and address
- **AND** SHALL show a Quick Links column
- **AND** SHALL show an Hours column with the weekly schedule (weekday
  labels gray, times white)
- **AND** SHALL show a Newsletter input with a "Subscribe" red button
- **AND** SHALL show a copyright bar with Privacy Policy and Terms of
  Service links

#### Scenario: Newsletter subscribe

- **GIVEN** the newsletter form is empty
- **WHEN** the user submits it
- **THEN** no confirmation SHALL appear
- **AND** when an email is present the form SHALL show
  "Thanks for subscribing!" via `role="status"`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner, a
main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Sapor page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Sapor — Restaurant Template"
- **AND** exactly three React islands SHALL ship (Navbar, Reservation,
  NewsletterForm), all `client:load`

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
under `apps/sapor/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/sapor/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before any implementation (this file)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navbar — UtensilsCrossed tile + "Sapor" wordmark, 5 links, red "Reserve a Table", transparent→solid scroll flip (`data-variant`), mobile drawer with aria-expanded (island, `client:load`)
- [x] Hero — `min-h-[90vh]` photo band with dark overlay, red uppercase eyebrow, serif "Authentic Italian Cuisine", sub, primary + outline CTAs, ArrowDown scroll link (static)
- [x] About — "A Family Tradition of Excellence" + two history paragraphs + 3 serif red stats 40+/50K+/4.9 (static)
- [x] Menu — "Chef's Selections" — 4 dish cards with seeded lazy photos, price in red, "Chef's Pick" badge on Burrata (static)
- [x] Testimonials — "Reviews & Testimonials" — 2 figure/blockquote cards with 5 stars and seeded lazy avatars (static)
- [x] Reservation — `bg-gray-900`, "Make a Reservation", 7-field form with zod validation, error alerts, `role="status"` confirmation (island, `client:load`)
- [x] Gallery — "A Glimpse of Sapor" — 8 alt-tagged seeded lazy tiles in a 2/3/4-col grid (static)
- [x] Footer — `bg-gray-900` blurb + contact, Quick Links, Hours (7 weekday rows), Newsletter island, copyright bar + legal links, Component Dock credit (static + island)
- [x] Newsletter island — empty submit shows nothing, email submit shows "Thanks for subscribing!" (island, `client:load`)
- [x] NO dark mode (light theme only; only reservation/footer are dark bands) — no dark toggle ships
- [x] Placeholder images via seeded picsum (`seed/sapor-<n>/<w>/<h>`), `loading="lazy"` on every non-hero photo
- [x] Tokens — full red primary ramp, Playfair Display + Inter, `@theme static`, shared indigo absent, `scroll-smooth` html class ship in the built CSS
- [x] Page composition — banner/main/contentinfo landmarks, title "Sapor — Restaurant Template", exactly 3 islands (Navbar, Reservation, NewsletterForm)
- [x] No copied assets; brand red `#dc2626` in `@theme`
