# Template: Mocha (Coffee Shop Template)

## Purpose

Mocha is a single-page coffee shop landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/mocha` in
free-react-templates (the "Brewhouse" ColorLib free template — see
TEMPLATES.md), built under a different name with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript + React islands
only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Brewhouse" — coffee shop template
  (source: https://colorlib.com/wp/template/brewhouse/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/mocha`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` pages + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/brewhouse/ and the TEMPLATES.md
  screenshot (`brewhouse-template-1770211139958.jpg`).

✅ **Pointer status — live reference re-probed at Astro prep time
(2026-12-17):** `https://preview.colorlib.com/theme/brewhouse/` answers
**HTTP 200**, 53,735 B `text/html; charset=utf-8`; its stylesheet
`https://preview.colorlib.com/theme/brewhouse/_astro/Base.umyEL11O.css`
is **32,739 B**, sha256
`a44422f20817a09378b798dc36ac148be497a4e16f246d53244f05affb319fa3`
— byte-identical to the hash the React prep recorded — and carries the
palette and typefaces the React port implemented: `#846358` ×14,
`#6f574d` ×7, `#a18072` ×9, `#fdf8f6`, `#d2bab0` ×8, `#030712` ×2,
`font-family:DM Sans`, `font-family:Playfair Display`. Two of the
recorded tokens are absent from the live sheet (as the React prep
noted): `#4a3b34` and `#facc15` — the port follows the React app 1:1
for those (deep-brown `primary-900` and the amber `Bestseller` pill are
still shipped by the React reference).

- **Section order (1:1, from the React reference):** Navbar (sticky
  header: Coffee tile + "Mocha" wordmark → `#menu`, four desktop links
  Menu / Our Story / Process / Shop, "Order Online" CTA → `#join`,
  dark-mode toggle) → Hero (no section id, "Crafted with Passion &
  Precision") → Menu (`#menu`, "Our Menu": Espresso Drinks, Pour Overs,
  Cold Drinks) → Story (`#story`, "From Portland, With Love" + stats)
  → Process (`#process`, "From Origin to Cup": Sourcing, Roasting,
  Cupping, Serving) → Shop (`#shop`, "Take It Home": House Blend,
  Single Origin - Ethiopia, Decaf Blend) → Testimonials (no section id,
  "What People Are Saying") → Newsletter (`#join`, "Join the Club") →
  Footer. The reference's "Locations" is a separate demo page; the
  single-page recreation keeps the four in-page anchors.
- **Design tokens (from the React port's `index.css`, re-probed live at
  prep time):** primary = warm brown ramp `#fdf8f6 50 → #f2e8e5 100 →
#eaddd7 200 → #e0cec7 300 → #d2bab0 400 → #a18072 500 → #846358 600
→ #6f574d 700 → #5c4a41 800 → #4a3b34 900 → #362b26 950`
  (buttons/accents `#846358`, hover `#6f574d`), amber
  `#eab308`/`#facc15` (Popular/Bestseller pills, star ratings), dark
  surfaces `#030712`/`#111827`/`#1f2937`;
  `@custom-variant dark` (class toggle on `<html>` — the design ships
  **light**); **Playfair Display** (`--font-display`) + **DM Sans**
  (`--font-sans`) in one Google Fonts `<link>`.
- **Recreation decisions:** no assets copied — the hero photo and the
  three shop photos are seeded picsum placeholders
  (`picsum.photos/seed/mocha-hero/640/640`,
  `picsum.photos/seed/mocha-shop-1|2|3/400/300`); icons are lucide
  geometries inlined as SVG (Coffee, ArrowDown, Sprout, Flame,
  HeartHandshake, Star, ArrowRight, Mail, Moon, Sun); brand icons
  (GitHub / X / LinkedIn) inline as filled paths; Google Fonts via
  `<link>`; the brown `primary` ramp is redeclared after the shared
  `tokens.css` so the shared `Button`/`ButtonLink` default variant
  paints the design's own button color (`bg-primary-600` → `#846358`,
  `hover:bg-primary-700` → `#6f574d`) — exactly what the React port's
  `index.css` does.
- **Interactivity (2 islands, everything else static `.astro`):**
  `Navbar` (`client:load` — Moon/Sun dark flip toggling `.dark` on
  `<html>`) and `Newsletter` (`client:load` — subscribe form with the
  `submitted` confirmation state). Hero / Menu / Story / Process /
  Shop / Testimonials / Footer are static markup; the Shop "Add to
  Cart" buttons are inert (as in the reference — no cart handler).

Mocha lives in `apps/mocha` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, cn) inside the islands; the
static bands mirror the shared components' resolved class sets as plain
markup (a `.astro` page cannot render React components).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Mocha",
anchor links to the page's sections, an "Order Online" button, and a
dark-mode toggle button. The navbar SHALL ship as a React island.

#### Scenario: Navbar content

- **GIVEN** the Mocha page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Mocha"
- **AND** the navbar SHALL show links to Menu, Our Story, Process, and Shop
- **AND** the navbar SHALL show an "Order Online" link and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: No mobile menu

- **GIVEN** the page is rendered at any viewport width
- **WHEN** the navbar is inspected
- **THEN** the navbar SHALL contain only the desktop navigation — the
  reference ships no hamburger menu and this port SHALL NOT invent one

### Requirement: Hero section

The system SHALL render a full-width hero with an eyebrow, a level-1
headline, a blurb, two call-to-action links, a circular photo and a
scroll indicator.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the eyebrow "Specialty Coffee Roasters"
- **AND** it SHALL contain a level-1 heading whose text mentions "Crafted with Passion"
- **AND** it SHALL show a blurb paragraph
- **AND** it SHALL show "View Our Menu" and "Order Online" links
- **AND** it SHALL show the circular seeded hero photo and the "Scroll" indicator

### Requirement: Menu section

The system SHALL render a menu section with a heading and three drink
categories, each with priced items.

#### Scenario: Menu content

- **GIVEN** the page is rendered
- **WHEN** the menu section is displayed
- **THEN** it SHALL contain a heading "Our Menu"
- **AND** it SHALL show the categories Espresso Drinks, Pour Overs, and Cold Drinks
- **AND** it SHALL show nine drink items with prices (e.g. Espresso $3.50, Ethiopian Yirgacheffe $6.00)
- **AND** the popular drinks SHALL carry the "Popular" badge

### Requirement: Story section

The system SHALL render a story section with a stats row, a heading, a
blurb, and a link.

#### Scenario: Story content

- **GIVEN** the page is rendered
- **WHEN** the story section is displayed
- **THEN** it SHALL contain a heading "From Portland, With Love"
- **AND** it SHALL show a stats row (e.g. "15+ Years Roasting")
- **AND** it SHALL show a blurb and a "Learn More About Us" link

### Requirement: Process section

The system SHALL render a process section with a heading and four
numbered steps.

#### Scenario: Process content

- **GIVEN** the page is rendered
- **WHEN** the process section is displayed
- **THEN** it SHALL contain a heading "From Origin to Cup"
- **AND** it SHALL show the four steps Sourcing, Roasting, Cupping, and Serving
- **AND** each step SHALL show its lucide icon (Sprout, Flame, Coffee, HeartHandshake)

### Requirement: Shop section

The system SHALL render a shop section with a heading and three
products, each with a price and an "Add to Cart" button.

#### Scenario: Shop content

- **GIVEN** the page is rendered
- **WHEN** the shop section is displayed
- **THEN** it SHALL contain a heading "Take It Home"
- **AND** it SHALL show the products House Blend, Single Origin - Ethiopia, and Decaf Blend with prices
- **AND** each product SHALL have an "Add to Cart" button

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and three
quotes with attributed names.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What People Are Saying"
- **AND** it SHALL show three testimonials with names (Michael Chen, Sarah Williams, David Park)
- **AND** each quote SHALL show a five-star rating

### Requirement: Newsletter section

The system SHALL render a newsletter section with a heading, an email
input, and a subscribe button that confirms a successful subscription.
The section SHALL ship as a React island.

#### Scenario: Newsletter content

- **GIVEN** the page is rendered
- **WHEN** the newsletter section is displayed
- **THEN** it SHALL contain a heading "Join the Club"
- **AND** it SHALL show an email input and a "Subscribe" button

#### Scenario: Newsletter submit

- **GIVEN** the newsletter section is displayed
- **WHEN** the user types an email and presses Subscribe
- **THEN** the form SHALL show a confirmation message
- **AND** the email input SHALL no longer be present

#### Scenario: Newsletter empty submit

- **GIVEN** the newsletter section is displayed
- **WHEN** the user submits the form with an empty email
- **THEN** the form SHALL remain (no confirmation message ships)

### Requirement: Footer

The system SHALL render a footer with link columns, hours, contact
details, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Menu, Shop, Company)
- **AND** it SHALL show Hours, Contact, and Flagship Location details
- **AND** it SHALL show social links (GitHub, X, LinkedIn)
- **AND** it SHALL show a copyright line mentioning "Mocha"

### Requirement: Page composition

The system SHALL compose all sections in a single static page with
header, main and footer landmarks, a document title, and exactly two
React islands.

#### Scenario: Full page render

- **GIVEN** the Mocha app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Mocha — Astro Template"
- **AND** the shipped HTML SHALL contain exactly two `client="load"`
  React islands (Navbar and Newsletter)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/mocha/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/mocha/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the site name "Mocha" (Coffee tile), the four section links, the "Order Online" button and the dark-mode toggle (island, no mobile menu)
- [x] Hero section — the eyebrow "Specialty Coffee Roasters", the level-1 heading "Crafted with Passion & Precision", both CTAs, the circular seeded photo and the Scroll indicator
- [x] Menu section — the heading "Our Menu", the three categories and all nine priced drinks with the "Popular" badges
- [x] Story section — the heading "From Portland, With Love", the four stats and the "Learn More About Us" link
- [x] Process section — the heading "From Origin to Cup" and the four steps with their lucide icons
- [x] Shop section — the heading "Take It Home", the three products and their "Add to Cart" buttons
- [x] Testimonials section — the heading "What People Are Saying", three quotes with names and five-star ratings (static)
- [x] Newsletter section — the heading "Join the Club", the email input, the "Subscribe" button and the confirmation state (island)
- [x] Footer — three link columns, Hours/Contact/Flagship Location, three socials and the copyright line
- [x] Page composition — header / main / footer landmarks, title "Mocha — Astro Template", exactly 2 islands
- [x] Tokens — the brown primary ramp ships (shared indigo scale absent); Playfair Display + DM Sans ship; the class-based dark variant exists
