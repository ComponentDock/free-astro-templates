# Template: Beamline (Architecture Template)

## Purpose

Beamline is a single-page architecture landing template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Archlab" website template design (see TEMPLATES.md), built
under the new name **Beamline** with the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript, with React islands only where
the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Archlab" — Free Bootstrap 4 architecture
  template (source: https://colorlib.com/wp/template/archlab/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/beamline` (sections ported copy-for-copy —
  Navbar / Hero / Process / Quote / Stats / Projects / Testimonials /
  Pricing / Blog / Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/archlab/ and the TEMPLATES.md
  screenshot (`archlab-free-template.jpg`).
- **Section order (1:1, from the React port):**
  1. Navbar (a React island — it owns the dark flip and the mobile
     menu): the sticky `bg-coal` bar with the wordmark "Beamline**.**"
     (brand-coloured dot) → `#home`, seven links Home / About / Team /
     Services / Project / Blog / Contact hidden below `lg`, the
     "Dark mode" ↔ "Light mode" toggle, and a hamburger that opens a
     full-screen `bg-coal` mobile menu (same seven links, each closes
     the menu on click).
  2. Hero (`#home`, `bg-coal`, `min-h-[620px]`): the seeded photo
     (`beamline-hero/1600/900`, `opacity-70`) under the
     `from-coal/80 via-coal/50 to-coal/30` gradient, level-1 "Modern
     Innovative Architecture" (`font-extralight`), the blurb ("From as
     low as $20…"), the green pill "Explore Projects" → `#projects`
     and the white pill "Watch our video" with the brand Play glyph in
     a circle.
  3. Process band (`#services`, `bg-brand`): four white cards in a
     4-column grid — **Design Process / Supervision / Budget
     Planning** (DraftingCompass / ShieldCheck / Calculator glyphs in
     bordered circles, same blurb) and the **Build a Home For You**
     CTA card (Home glyph + white pill "Request A Quote" → `#quote`).
  4. Quote (`#quote`, `bg-white`, a React island): a two-column
     split — the seeded photo (`beamline-quote/900/700`) under the
     `bg-brand/50` overlay with the floating white form card (kicker
     "Be Part of our Business", h3 "Request A Quote", First Name /
     Last Name inputs, "Select Your Services" selector
     [Construction, Renovation, Interior Design, Exterior Design,
     Painting], Phone, Message, green pill submit that prevents
     navigation) and the `#about` column (h2 "Beamline" + two
     blurbs).
  5. Stats band (`bg-coal`, no id in the reference): the
     `beamline-stats/1600/400` photo at `opacity-25`, four stats
     **25 Years of Experienced / 120 Project Done / 35 Licensed
     Architect / 800 Happy Customers** (brand numbers over white
     labels).
  6. Projects (`#projects`, `bg-white`): kicker "Projects", h2
     "Our Unique Latest Projects", six cards — **Geometric Building
     / Twin Office / Cultural Complex Centre / Riverside Pavilion /
     Skyline Loft / Harbour View House** (`beamline-project-1..6/600/450`,
     category badge, date, blurb, outlined pill "View Portfolio" →
     `#quote`).
  7. Testimonials (`#team`, `bg-paper`): centred kicker
     "Testimonial" + h2 "Happy Clients", three figure cards with the
     brand Quote glyph — Roger Scott · Marketing Manager / Lara
     Jimenez · Property Developer / Michael Chen · Interior Designer.
  8. Pricing (`#pricing`, `bg-white`): centred kicker "Pricing" +
     h2 "Price & Plans", three plan cards **$78 / $88 (featured,
     `bg-brand`) / $98** per month with the three features and the
     pill "Get Started" button.
  9. Blog (`#blog`, `bg-white`): centred kicker "Blog" + h2
     "Recent Blog", four post cards (`beamline-blog-1..4/500/350`,
     `alt=""`) with the "June 01, 2020 · Admin · N Comments" meta,
     the "Make Peace With Your Broken Pieces" title and the "Read
     More" link with the ArrowRight glyph.
  10. Footer (`#contact`, `bg-coal`): brand block (wordmark → `#home`,
      blurb, three social circles Facebook / X / LinkedIn →
      `https://<name>.com` with the three brand SVG paths), the
      Community / About Us / Company link columns, the contact row
      (MapPin / Phone / Mail rows), the `© 2026 Beamline. All rights
reserved.` line and the `More templates at` + Component Dock
      credit.
- **Design tokens extracted from the React port's `index.css`:**
  - Primary **green `#96bb7c`** (buttons, accents, process band,
    quote overlay), hover **`#7da363`**.
  - Ink `#212529`; muted `#6c757d`; paper `#f8f9fa`; footer coal
    `#0f101c`; green primary ramp `#f2f7ee` → `#35472c` so shared
    ui `primary` variants resolve green.
  - Font: **"Nunito Sans"** (Google Fonts, weights 300–800).
  - Class-based dark mode (`@custom-variant dark`, `.dark` toggled on
    `<html>` by the Navbar island).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/beamline-<n>/<w>/<h>`); icons → inline lucide
  geometries (flaticon glyphs recreated as lucide equivalents); quote
  form prevents default (no backend); no assets copied.

Beamline lives in `apps/beamline`. Two React islands ship —
**Navbar** (dark flip + mobile menu) and **Quote** (controlled form);
every other band is static `.astro` markup.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Beamline", anchor links to the page's sections, and a dark-mode
toggle button. The navbar SHALL be a React island (it owns state).

#### Scenario: Navbar content

- **GIVEN** the Beamline page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Beamline" and links to Home, About, Team, Services, Project, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the hamburger button
- **THEN** a full-screen mobile menu SHALL open with the same seven links
- **AND** pressing a link or the close button SHALL close the menu

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and two
buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Modern Innovative Architecture"
- **AND** it SHALL show "Explore Projects" and "Watch our video" buttons

### Requirement: Process band

The system SHALL render a green band with three process cards and a CTA card:
"Design Process", "Supervision", "Budget Planning", and "Build a Home For
You".

#### Scenario: Process band content

- **GIVEN** the page is rendered
- **WHEN** the process band is displayed
- **THEN** it SHALL show cards titled "Design Process", "Supervision", and "Budget Planning" each with a blurb
- **AND** it SHALL show a "Build a Home For You" call-to-action

### Requirement: Quote form

The system SHALL render a quote form with a "Select Your Services" selector
and a "Request A Quote" button. The form SHALL be a React island (it owns
controlled input state).

#### Scenario: Quote form content

- **GIVEN** the page is rendered
- **WHEN** the quote form is displayed
- **THEN** it SHALL show a service selector with options including "Construction", "Renovation", and "Interior Design"
- **AND** it SHALL show a "Request A Quote" button that does not navigate on submit

#### Scenario: Controlled inputs

- **GIVEN** the quote form is displayed
- **WHEN** the user types into the First Name, Last Name, Phone, or Message fields
- **THEN** each field SHALL reflect the typed value

### Requirement: Stats band

The system SHALL render a stats band with four counters: "Years of
Experienced", "Project Done", "Licensed Architect", and "Happy Customers".

#### Scenario: Stats band content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the four stat labels "Years of Experienced", "Project Done", "Licensed Architect", and "Happy Customers"

### Requirement: Projects section

The system SHALL render a projects section titled "Our Unique Latest Projects"
with project cards and "View Portfolio" buttons.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL show a level-2 heading "Our Unique Latest Projects"
- **AND** it SHALL show project cards such as "Geometric Building", "Twin Office", and "Cultural Complex Centre"
- **AND** each card SHALL show a "View Portfolio" button

### Requirement: Testimonials section

The system SHALL render a testimonials section titled "Happy Clients" with
client quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show a level-2 heading "Happy Clients"
- **AND** it SHALL show at least one testimonial with an author name

### Requirement: Pricing section

The system SHALL render a pricing section titled "Price & Plans" with three
plans and "Get Started" buttons.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show a level-2 heading "Price & Plans"
- **AND** it SHALL show three plans with monthly prices and a "Get Started" button each

### Requirement: Blog section

The system SHALL render a blog section titled "Recent Blog" with post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show a level-2 heading "Recent Blog"
- **AND** it SHALL show at least two post cards with titles

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns and a copyright line
- **AND** it SHALL show social links (Facebook, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Beamline app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Beamline — Architecture Template"

### Requirement: Island budget

The static page SHALL ship exactly two React islands — Navbar and Quote —
both `client:load`. Everything else SHALL be zero-JS `.astro` markup.

#### Scenario: Two islands

- **GIVEN** the built `dist/index.html`
- **WHEN** the `astro-island` elements are counted
- **THEN** there SHALL be exactly two islands (Navbar and Quote)
- **AND** both SHALL be `client="load"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/beamline/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/beamline/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx astro check` clean in `apps/beamline`
- [x] `npx eslint .` passes (0 errors)
- [x] `npx vitest run` passes with 100% coverage on instrumented files
- [x] `npm run build` succeeds (`dist/` produced)
- [x] `npx openspec validate --specs` passes
- [x] Replication fidelity: section order, green `#96bb7c` brand, Nunito Sans, coal `#0f101c` footer, dark-mode flip — matches the React port of the ColorLib "archlab" preview layout and tokens
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Beamline" and links to Home, About, Team, Services, Project, Blog, and Contact (React island)
- [x] Hero section — level-1 "Modern Innovative Architecture" + "Explore Projects" / "Watch our video"
- [x] Process band — "Design Process" / "Supervision" / "Budget Planning" + "Build a Home For You"
- [x] Quote form — service selector + submit that does not navigate (React island)
- [x] Stats band — 25 / 120 / 35 / 800 over the seeded photo
- [x] Projects section — heading "Our Unique Latest Projects" + six cards with "View Portfolio"
- [x] Testimonials section — heading "Happy Clients" + three authors
- [x] Pricing section — heading "Price & Plans" + $78 / $88 / $98
- [x] Blog section — heading "Recent Blog" + four post cards
- [x] Footer — link columns, Facebook / X / LinkedIn socials and a copyright line
- [x] Page composition — `lang="en"`, `<title>Beamline — Architecture Template</title>`, header/main/footer landmarks, Nunito Sans via Google Fonts, Astro-named meta description
- [x] Island budget — exactly two `<astro-island>`, both `client="load"` (Navbar, Quote)
