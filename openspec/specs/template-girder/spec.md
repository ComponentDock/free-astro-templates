# Template: Girder (Architecture Template)

## Purpose

Girder is a single-page architecture/construction landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Constructed" website template design (see TEMPLATES.md), built under the
name **Girder** — reused 1:1 from the React pipeline — with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with React
islands only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Constructed" — architecture template
  (source: https://colorlib.com/wp/template/constructed/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/girder` (sections ported copy-for-copy —
  Navbar / Hero / Services / Projects / Testimonials / CallToAction /
  Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/constructed/ and the TEMPLATES.md
  screenshot (`constructed-free-template.jpg`) — split hero (photo left,
  text right), red accents, white/light-gray backgrounds.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky white bar): site name "Girder." (the dot in the
     brand red) linking to `#home`; five section links Home / Projects /
     Services / About / Contact (hidden below `lg`); the phone link
     "+ 2 292 4392 327" (hidden below `lg`); the "Dark mode" ↔ "Light
     mode" toggle; and a hamburger that opens a full-screen white mobile
     menu (same links, closes on link click) — React island.
  2. Hero (`#home`, `bg-paper`): the split grid — seeded photo on the
     left, white content panel on the right with the "Welcome" eyebrow,
     level-1 heading "We Are Girder", the blurb, the red "See our
     projects" button and the outlined "Watch our video" button with
     the lucide Play glyph.
  3. Services (`#services`, white): the "Services" eyebrow, heading
     "Our Services" and six cards — Pre-Construction Services /
     General Construction / Expert Engineer / Design Build / Modeling /
     Industrial — each with a lucide glyph (Compass / Building2 /
     HardHat / DraftingCompass / Ruler / Factory) in `text-brand`, a
     blurb and a "Learn more" link with the ArrowRight glyph.
  4. Projects (`#projects`, `bg-paper`): the "Projects" eyebrow,
     heading "Recent Projects", the six-image gallery (gradient
     captions) and the red "See all portfolio" button.
  5. Testimonials (`#about`, white): the "Testimonials" eyebrow,
     heading "People Says" and four quote cards (Alan Crew / Jean Doe /
     Jessica Smith / Ben Miller) with the lucide Quote glyph.
  6. CTA banner (`bg-coal`): heading "The road of success is always
     under construction", blurb and the red "Get a free quote" button.
  7. Footer (`#contact`, `bg-gray-900`): About column with blurb and
     the newsletter form (React island: controlled input, submit clears
     it), Navigations / Resources link columns, "Connect with us"
     social circles (Facebook / X / LinkedIn / Instagram via
     `BrandIcon.astro`), `© 2026 Girder. All rights reserved.` and the
     Component Dock credit.
- **Design tokens (carried over from the React port's `index.css`):**
  primary **red `#eb1c24`** (hover `#ee3e45`), dark text **ink
  `#212529`**, **mist `#6c757d`** body text, light background **paper
  `#f8f9fa`**, CTA/footer base **coal `#252837`**, full red primary
  ramp `#fef2f2` → `#7a151a`, fonts **Roboto** (body) +
  **Montserrat** (display) via Google Fonts, and class-based dark mode
  (`@custom-variant dark`, `.dark` on `<html>`, flipped by the Navbar
  island).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/girder-<n>/<w>/<h>` — the seeds carry the
  recreation's own name, keeping the source slug out of the app);
  icons → lucide geometries inlined as SVG (`Icon.astro` for static
  bands, inline `<svg>` in the Navbar island) + inline SVG brand icons
  (`BrandIcon.astro`); forms prevent default (no backend); no assets
  copied.

Girder lives in `apps/girder`. Static `.astro` bands inline the
equivalent markup of the shared `packages/ui` components (Button,
ButtonLink) — the class sets were resolved with the real
`tailwind-merge`, exactly as React's `cn()` resolves them; the islands
use the shared `Button` where the React port does.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Girder", anchor links to the page's sections, a phone number, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Girder page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Girder" and links to
  Home, Projects, Services, About, and Contact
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
- **THEN** a full-screen mobile menu SHALL open with the same five
  section links
- **AND** pressing a link or the close button SHALL close it

### Requirement: Hero section

The system SHALL render a full-width split hero with an image, a
headline, a blurb, and two call-to-action buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "We Are Girder"
- **AND** it SHALL show a blurb
- **AND** it SHALL show a "See our projects" primary button
- **AND** it SHALL show a "Watch our video" secondary button
- **AND** it SHALL show a decorative hero image

### Requirement: Services section

The system SHALL render a services section with a heading and at least
six service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Our Services"
- **AND** it SHALL show at least six service cards with titles
  (Pre-Construction Services, General Construction, Expert Engineer,
  Design Build, Modeling, Industrial), blurbs, and "Learn more" links

### Requirement: Projects section

The system SHALL render a projects section with a heading and a
project gallery.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain a heading "Recent Projects"
- **AND** it SHALL show at least six project images with captions
- **AND** it SHALL show a "See all portfolio" link

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and
quote cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "People Says"
- **AND** it SHALL show at least four quotes with attributed names

### Requirement: CTA banner

The system SHALL render a call-to-action banner between the
testimonials and the footer.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA banner is displayed
- **THEN** it SHALL contain the heading "The road of success is always
  under construction"
- **AND** it SHALL show a call-to-action button

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form,
social links, and a copyright line.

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

- **GIVEN** the Girder app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Girder — Architecture Template"

### Requirement: Island budget

The page SHALL ship exactly two React islands — `Navbar` (dark flip +
mobile menu) and `SubscribeForm` (controlled newsletter input, clear
on submit), both `client:load`. Every other band SHALL be static
`.astro` markup.

#### Scenario: Two islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** there SHALL be exactly two
- **AND** each SHALL carry `client="load"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer (AGENTS.md rule
5). The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/girder/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the PR; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/girder/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Girder." + Home/Projects/Services/About/Contact links + phone number + dark toggle + mobile menu (React island)
- [x] Hero — level-1 "We Are Girder", blurb, "See our projects" + "Watch our video" buttons, seeded split photo
- [x] Services — heading "Our Services" + six cards (Pre-Construction Services, General Construction, Expert Engineer, Design Build, Modeling, Industrial) with lucide glyphs + "Learn more" links
- [x] Projects — heading "Recent Projects" + six seeded gallery images with captions + "See all portfolio"
- [x] Testimonials — heading "People Says" + four attributed quote cards (Alan Crew, Jean Doe, Jessica Smith, Ben Miller)
- [x] CTA banner — heading "The road of success is always under construction" + "Get a free quote" button
- [x] Footer — link columns (About / Navigations / Resources / Connect with us), island newsletter form, four social circles, `© 2026 Girder. All rights reserved.`
- [x] Page composition — banner/main/contentinfo landmarks, title "Girder — Architecture Template", Roboto + Montserrat via Google Fonts
- [x] Island budget — exactly two `astro-island` (`client="load"`): Navbar, SubscribeForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
