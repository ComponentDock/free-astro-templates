# Template: Facet (Architecture Template)

## Purpose

Facet is a single-page architecture landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Square" website template design (see TEMPLATES.md), built under the name
**Facet** — reused 1:1 from the React pipeline — with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript, with React islands only
where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Square" — architecture template
  (source: https://colorlib.com/wp/template/square/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/facet` (sections ported copy-for-copy —
  Navbar / Hero / Services / Cta / Stats / Projects / Team / Blog /
  Contact / Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/square/ and the TEMPLATES.md screenshot
  (`square-free-template.jpg`) — a light architecture landing page with a
  photo hero, three service cards, a green CTA band, a stats row, a
  two-column project grid, a five-person team row, a three-post blog grid,
  contact cards and a dark footer.
- **Section order (1:1, from the React port):**
  1. Navbar (`header`, `absolute inset-x-0 top-0 z-50` over the hero): the
     "Facet." wordmark (green dot) → `#home`, six desktop links Home /
     About / Projects / Team / Blog / Contact (desktop, `hidden lg:flex`),
     the green "Request a quote" link → `#contact` — static `.astro`
     (`Navbar.astro`) — plus the interactive subtree as an island
     (`NavControls.tsx`, `client:load`): the bordered "Dark mode" ↔
     "Light mode" toggle flipping `.dark` on `<html>` (this design **starts
     in light mode** — `<html lang="en">`, matching the React port's
     `useState(false)`), the hamburger (`aria-label="Open menu"`), and the
     full-screen mobile menu (`id="mobile-menu"`: the wordmark, the six
     links and the "Request a quote" link, closing on the close control or
     on a link click).
  2. Hero (`section#home`, static `.astro`): the seeded photo
     (`facet-hero/1600/900`, eager, `opacity-40` over `bg-charcoal`), the
     accent eyebrow, the h1 "We have a passion in creating new and unique
     spaces", the subtext "Travel to the any corner of the world, without
     going around in circles", the green "Request a quote" button →
     `#contact` and the glass "Watch Video" link → `#projects` with the
     lucide Play glyph — no behaviour, so the band ships as `.astro`.
  3. Services (`section#about`, static `.astro`): three feature cards —
     Perfectly Design (PencilRuler), Carefully Planned (DraftingCompass),
     Smartly Execute (Ruler) — each with blurb and a "Read more" link;
     lucide geometry via `Icon.astro`, the icon chip fills green on
     `group-hover`.
  4. CTA (`section[aria-label="Call to action"]`, `bg-brand`, static
     `.astro`): h2 "Be Part of our Business", the service paragraph and
     the white "Request A Quote" button → `#contact`.
  5. Stats (`section[aria-label="Company stats"]`, `bg-paper`, static
     `.astro`): the "Accomplishments" eyebrow, h2 "Since we started work
     in 1980" and four counters (42 Years of experience, 740 Project Done,
     86 Our Architect, 1200 Happy Customers).
  6. Projects (`section#projects`, static `.astro`): the "Portfolio"
     eyebrow, h2 "Our Projects" and four cards (`facet-project-1…4`,
     category + title, hover zoom) — no reveal control in this design.
  7. Team (`section#team`, `bg-paper`, static `.astro`): the "Our Team"
     eyebrow, h2 "Behind those Beautiful Works" and five members
     (Lloyd Wilson, Rachel Parker, Ian Smith, Alicia Henderson, Jacob
     Bolton) with round `facet-team-1…5` photos.
  8. Blog (`section#blog`, static `.astro`): the "Blog" eyebrow, h2 "Read
     Our Stories", the studio line and three posts (`facet-blog-1…3`,
     date + Admin, title, "Read More").
  9. Contact (`section#contact`, `bg-paper`, static `.astro`): the "Get in
     touch" eyebrow, h2 "Contact Us" and three cards — Address (MapPin),
     Contact Number (Phone, `tel:`), Email Address (Mail, `mailto:`) —
     lucide geometry via `Icon.astro` on green circles.

10. Footer (`footer`, `bg-charcoal`, static `.astro`): the wordmark
    column with the intro line, "Connect" and four brand circles
    (Facebook / X / Instagram / LinkedIn via `BrandIcon.astro`), the
    "Links" nav, the "Services" nav, the "Have a Questions?" column, then
    the `bg-black` bar with `© 2026 Facet. All rights reserved.` and
    "More templates at Component Dock" → `https://www.componentdock.com/`.

- **Tokens (measured from the React port's `src/index.css`):** brand green
  `#2e9e5b` + `brand-dark #268a4f` (hover) + accent yellow `#fdb72c` +
  the green `--color-primary-50…900` ramp (`#eef8f1`→`#114125`,
  primary-500 = `#2e9e5b`, primary-600 = `#268a4f`, primary-700 =
  `#1f7042`) redeclared after the shared `tokens.css` (indigo
  `#4f46e5`/`#6366f1`/`#4338ca`/`#eef2ff` asserted absent), ink `#000000`,
  mist `#6c757d`, paper `#f8f9fa`, charcoal `#212529`, `@theme static` +
  `@custom-variant dark`, **Rubik 300–900 in one Google Fonts link**
  (the original's own typeface on both axes, replacing the shared Inter
  stack).
- **Interactivity:** exactly one React island — `NavControls` (dark flip +
  hamburger + mobile menu), `client:load`. Everything else (hero, services,
  CTA, stats, projects, team, blog, contact, footer columns, copyright bar)
  is static `.astro` markup with zero client JS.

Facet lives in `apps/facet` and renders shared button styling as plain
`.astro` markup (static pages do not ship React components).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Facet"
(plus a green dot), anchor links to the page's sections, a "Request a
quote" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Facet page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Facet" and links to
  Home, About, Projects, Team, Blog, and Contact
- **AND** the navbar SHALL show a "Request a quote" link and a
  dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle label SHALL read "Dark mode" while light and "Light
  mode" while dark

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** the menu SHALL list all six section links plus a "Request a
  quote" link
- **AND** the user SHALL be able to close the menu with the close control
  or by following a link inside it

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, subtext, and
action buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "We have a passion in
  creating new and unique spaces"
- **AND** it SHALL show a "Request a quote" button and a "Watch Video"
  link

### Requirement: Services section

The system SHALL render a services section with at least three feature
cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show at least three feature cards (Perfectly Design,
  Carefully Planned, Smartly Execute) with blurbs
- **AND** each card SHALL show an inline SVG icon chip and a "Read more"
  link

### Requirement: Call to action

The system SHALL render a call-to-action band with a "Request A Quote"
button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the call-to-action section is displayed
- **THEN** it SHALL show a "Be Part of our Business" heading
- **AND** it SHALL show a "Request A Quote" button

### Requirement: Stats section

The system SHALL render a stats section with a heading and counters.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats section is displayed
- **THEN** it SHALL show a heading "Since we started work in 1980"
- **AND** it SHALL show at least four stat counters (Years of experience,
  Project Done, Our Architect, Happy Customers)

### Requirement: Projects section

The system SHALL render a projects section with a heading and a project
gallery.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain a heading "Our Projects"
- **AND** it SHALL show at least three project images with captions

### Requirement: Team section

The system SHALL render a team section with a heading and member cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show a heading "Behind those Beautiful Works"
- **AND** it SHALL show at least three team members with names (Lloyd
  Wilson, Rachel Parker, Ian Smith)

### Requirement: Blog section

The system SHALL render a blog section with a heading and blog post
cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show a heading "Read Our Stories"
- **AND** it SHALL show at least three blog posts with titles

### Requirement: Contact section

The system SHALL render a contact section with a heading and contact
details.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show a heading "Contact Us"
- **AND** it SHALL show contact details (address, phone, email)

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns and a copyright line
- **AND** it SHALL show social links (Facebook, X, Instagram, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Facet page is exported
- **WHEN** the build output is inspected
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  eight sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Facet — Architecture Template"

#### Scenario: Single island

- **GIVEN** the build output
- **WHEN** the exported HTML is counted
- **THEN** exactly one React island SHALL ship (`NavControls`,
  `client:load`) and every other band SHALL be static markup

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
under `apps/facet/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name as an identifier — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/facet/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Facet" and links to Home, About, Projects, Team, Blog, and Contact, plus a "Request a quote" link and a dark-mode toggle
- [x] Hero section — it SHALL contain a level-1 heading "We have a passion in creating new and unique spaces" with "Request a quote" and "Watch Video" actions
- [x] Services section — it SHALL show at least three feature cards (Perfectly Design, Carefully Planned, Smartly Execute) with blurbs
- [x] Call to action — it SHALL show a "Be Part of our Business" heading and a "Request A Quote" button
- [x] Stats section — it SHALL show a heading "Since we started work in 1980" with four counters
- [x] Projects section — it SHALL contain a heading "Our Projects" and a project gallery
- [x] Team section — it SHALL show a heading "Behind those Beautiful Works" with named members
- [x] Blog section — it SHALL show a heading "Read Our Stories" and three posts
- [x] Contact section — it SHALL show a heading "Contact Us" with address, phone and email
- [x] Footer — it SHALL show link columns, social links and a copyright line
- [x] Page composition — banner / main / contentinfo landmarks, title "Facet — Architecture Template", exactly one React island
