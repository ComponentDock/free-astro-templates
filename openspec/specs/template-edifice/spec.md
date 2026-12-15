# Template: Edifice (Construction Template)

## Purpose

Edifice is a single-page construction/building landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Construction" website template design (see TEMPLATES.md), built under the
name **Edifice** — reused 1:1 from the React pipeline — with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with React
islands only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Construction" — construction website template
  (source: https://colorlib.com/wp/template/construction/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/edifice` (sections ported copy-for-copy —
  Navbar / Hero / Features / Projects / Facts / Services / Testimonials /
  Blog / Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/construction/ and the TEMPLATES.md
  screenshot (`construction-free-construction-website-template.jpg`) —
  full-width banner hero with dark photo overlay and yellow accents, light
  sections, stat counters band.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky white bar): site name "Edifice." (the dot in the
     brand yellow) linking to `#home`; six section links Home / Feature /
     Project / Service / Blog / Contact (hidden below `lg`); the phone
     link "+1 234 567 8910" (hidden below `lg`); the "Dark mode" ↔
     "Light mode" toggle; and a hamburger that opens a full-screen white
     mobile menu (same links, closes on link click) — React island.
  2. Hero (`#home`, `bg-gray-900`): the banner band — seeded photo at
     `opacity-40` behind the content, the "Discover the Colorful World"
     eyebrow, level-1 heading "Build Your Dream", the blurb and the
     yellow "Discover Now" button.
  3. Features (`#feature`, white): three "Building Drawings" cards, each
     with a lucide glyph (DraftingCompass / PencilRuler / Ruler) in
     `text-brand`.
  4. Projects (`#project`, `bg-paper`): the "Projects" eyebrow, heading
     "Alex Complex for residence" and the six-image gallery with gradient
     captions.
  5. Facts band (no id — the reference section has none, `bg-coal`):
     2536 Projects Completed / 6784 Happy Clients / 1059 Expert Workers /
     2239 Awards Won.
  6. Services (`#service`, white): the "Services" eyebrow, heading "Some
     Features that Made us Unique", the subline and three cards — Basic &
     Common Repairs / Brake Repairs & Services / Preventive Maintenance —
     each with a lucide glyph (Wrench / CarFront / ShieldCheck).
  7. Testimonials (no id — the reference section has none, `bg-paper`):
     the "Testimonials" eyebrow, heading "Why we are the best" and the
     quote slider (Alan Crew / Jean Doe / Jessica Smith) with prev/next
     circles and the "n / 3" counter — React island.
  8. Blog (`#blog`, white): the "Blog" eyebrow, heading "Latest From
     Blog" and three post cards with the lucide CalendarDays date row.
  9. Footer (`#contact`, `bg-gray-900`): About column with blurb and the
     newsletter form (React island: controlled input, submit clears it),
     Navigations / Resources link columns, "Connect with us" social
     circles (Facebook / X / LinkedIn / Instagram via `BrandIcon.astro`),
     `© 2026 Edifice. All rights reserved.` and the Component Dock
     credit.
- **Design tokens (carried over from the React port's `index.css`):**
  primary **yellow `#fab700`** (hover `#e6a500`), dark text **ink
  `#222222`**, **mist `#777777`** body text, light background **paper
  `#f9f9ff`**, dark band/footer base **coal `#1a1a1a`**, full yellow
  primary ramp `#fefce8` → `#755100`, font **Poppins** via Google Fonts,
  and class-based dark mode (`@custom-variant dark`, `.dark` on
  `<html>`, flipped by the Navbar island).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/edifice-<n>/<w>/<h>` — the seeds carry the
  recreation's own name, keeping the source slug out of the app); icons →
  lucide geometries inlined as SVG (`Icon.astro` for static bands,
  inline `<svg>` in the Navbar island) + inline SVG brand icons
  (`BrandIcon.astro`); forms prevent default (no backend); no assets
  copied.

Edifice lives in `apps/edifice`. Static `.astro` bands inline the
equivalent markup of the shared `packages/ui` components (Button,
ButtonLink) — the class sets were resolved with the real
`tailwind-merge`, exactly as React's `cn()` resolves them; the islands
use the shared `Button` where the React port does.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Edifice", anchor links to the page's sections, a phone number, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Edifice page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Edifice" and links to
  Home, Feature, Project, Service, Blog, and Contact
- **AND** the navbar SHALL show a phone number
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the hamburger button
- **THEN** a full-screen mobile menu SHALL open with the same six
  section links
- **AND** pressing a link or the close button SHALL close it

### Requirement: Hero section

The system SHALL render a full-width banner hero with an eyebrow label,
a headline, a blurb, and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the eyebrow "Discover the Colorful World"
- **AND** it SHALL contain a level-1 heading "Build Your Dream"
- **AND** it SHALL show a blurb
- **AND** it SHALL show a "Discover Now" primary button
- **AND** it SHALL show a decorative hero image

### Requirement: Features section

The system SHALL render a features section with three feature cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show at least three cards titled "Building Drawings"
  with blurbs
- **AND** each card SHALL show a brand-coloured lucide glyph

### Requirement: Projects section

The system SHALL render a projects section with a heading and a project
gallery.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain a heading "Alex Complex for residence"
- **AND** it SHALL show at least six project images with captions

### Requirement: Facts band

The system SHALL render a stats band with counters and labels.

#### Scenario: Facts content

- **GIVEN** the page is rendered
- **WHEN** the facts band is displayed
- **THEN** it SHALL show at least four stat counters (Projects
  Completed, Happy Clients, Expert Workers, Awards Won)

### Requirement: Services section

The system SHALL render a services section with a heading, a subline,
and service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Some Features that Made us
  Unique"
- **AND** it SHALL show the subline "Who are in extremely love with eco
  friendly system."
- **AND** it SHALL show three service cards (Basic & Common Repairs,
  Brake Repairs & Services, Preventive Maintenance)

### Requirement: Testimonials section

The system SHALL render a testimonials section with a quote slider.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Why we are the best"
- **AND** it SHALL show one quote at a time with an author name
- **AND** the user SHALL be able to move to the next and previous
  quotes (wrapping around)

### Requirement: Blog section

The system SHALL render a latest-blog section with post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Latest From Blog"
- **AND** it SHALL show at least three post cards with titles and dates

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns and a copyright line
- **AND** it SHALL show social links (Facebook, X, LinkedIn, Instagram)

#### Scenario: Newsletter form

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user submits an email address
- **THEN** the input SHALL be cleared without navigating

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Edifice app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Edifice — Construction Template"

### Requirement: Island budget

The page SHALL ship exactly three React islands — `Navbar` (dark flip +
mobile menu), `Testimonials` (prev/next quote slider) and
`SubscribeForm` (controlled newsletter input, clear on submit), all
`client:load`. Every other band SHALL be static `.astro` markup.

#### Scenario: Three islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** there SHALL be exactly three
- **AND** each SHALL carry `client="load"`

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
under `apps/edifice/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/edifice/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Edifice." + Home/Feature/Project/Service/Blog/Contact links + phone number + dark toggle + mobile menu (React island)
- [x] Hero — eyebrow "Discover the Colorful World", level-1 "Build Your Dream", blurb, "Discover Now" button, seeded banner photo
- [x] Features — three "Building Drawings" cards with lucide glyphs (DraftingCompass, PencilRuler, Ruler)
- [x] Projects — heading "Alex Complex for residence" + six seeded gallery images with captions
- [x] Facts band — 2536 / 6784 / 1059 / 2239 counters with labels
- [x] Services — heading "Some Features that Made us Unique" + subline + three cards (Basic & Common Repairs, Brake Repairs & Services, Preventive Maintenance)
- [x] Testimonials — heading "Why we are the best" + one-quote slider with prev/next and "n / 3" counter (React island)
- [x] Blog — heading "Latest From Blog" + three post cards with titles and dates
- [x] Footer — link columns (About / Navigations / Resources / Connect with us), island newsletter form, four social circles, `© 2026 Edifice. All rights reserved.`
- [x] Page composition — banner/main/contentinfo landmarks, title "Edifice — Construction Template", Poppins via Google Fonts
- [x] Island budget — exactly three `astro-island` (`client="load"`): Navbar, Testimonials, SubscribeForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
