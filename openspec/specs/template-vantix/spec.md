# Template: Vantix (App Landing Page)

## Purpose

Vantix is a single-page IT-services landing template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib free "Itkol" (marketing title "IT-Solution") website template
design (see TEMPLATES.md), built under a different name with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript + React islands
only where behaviour demands it.

## Design reference (replication findings)

- **Original:** ColorLib "Itkol" (marketing title "IT-Solution") — IT
  services / tech solutions site
  (source: https://colorlib.com/wp/template/itkol/).
- **Primary reference:** the finished React recreation at
  `free-react-templates/apps/vantix` (components ported section-for-section)
  plus its spec `free-react-templates/openspec/specs/template-vantix/spec.md`.
- **Secondary reference:** live preview
  `https://preview.colorlib.com/theme/itkol/` and the TEMPLATES.md
  screenshot (`itkol-free-template.jpg`).
- **Section order (1:1):**
  1. Navbar: brand "Vantix" + Home, Services, About, Contact anchors +
     "Get Free Quote" pill → `#contact` + dark-mode toggle.
  2. Hero (`#home`): "We provide best IT solution" + Naxly blurb + "Get
     Free Quote" → `#contact` + dashboard photo
     (`vantix-hero/640/560`).
  3. Services (`#services`): "IT solutions for startup and enterprises" +
     three cards — Managed IT services (ServerCog), Backup and recovery
     (DatabaseBackup), Cyber security (ShieldCheck).
  4. Features: eyebrow "New Features" + "Grow your business fast." + two
     tiles — Engage Teammates (Users), Level Up Productivity (Rocket) —
     each with "Learn More" → `#about`.
  5. Industries: "IT services customized for your industry" + four cards —
     Industries & Manufacturing (Factory), Education & Health
     (GraduationCap), Retail & Ecommerce (ShoppingBag), Travel &
     Hospitality (Plane).
  6. CTA band: `bg-primary-500` "Innovative IT Solution for your Business
     & Startup" + white "Get Started Now" pill → `#contact`.
  7. About (`#about`): photo (`vantix-about/640/520`) + "Vantix - Partner
     for Your Business" + blurb + "Request a Quote" → `#contact` + stats
     2500+ / 350+ / 20+ in a `dl`.
  8. Case studies: "Some of Our Great Stuffs" + three cards — all titled
     "Inspire Design Studio" with distinct blurbs and photos
     (`vantix-case-1..3/640/420`).
  9. Footer (`#contact`): `bg-violet` four columns — About Us blurb +
     inverted socials (GitHub, X, LinkedIn) / Contact Info
     (MapPin/Phone/Mail) / Important Link / Newsletter form island —
     bottom bar `Copyright © <year> Vantix.` + "Made with ♥ by Vantix",
     then the Component Dock credit line.
- **Design tokens extracted from the reference stylesheet:**
  - Primary **pink `#ff4495`** (full 50–900 scale redeclared in the app's
    `@theme` after the shared `tokens.css` import so the shared indigo
    never leaks — the build test asserts that).
  - Dark sections **navy `#232f55`** and **dark violet `#140c40`**.
  - Light section backgrounds **`#f9f9ff`** (`paper`) / `#f0e9ff`
    (`mist`); muted body text **`#999999`** (`body`); cyan **`#4cd3e3`**
    (`aqua`) accent — `mist`/`aqua` declared `@theme static` so they ship
    even though no class references them.
  - Fonts: **"Josefin Sans"** (display/headings) + **"Mulish"** (body),
    both via Google Fonts `<link>` in `index.astro`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/vantix-<n>/<w>/<h>`); lucide icons inlined as SVG
  geometry (static `Icon.astro` with paths/circles/ellipses/rects, inline
  paths inside islands); forms prevent default (no backend); no assets
  copied.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Vantix",
anchor links to the page's sections, a "Get Free Quote" button, and a
dark-mode toggle button. The navbar SHALL be a React island
(`client:load`) because it owns the dark-mode flip.

#### Scenario: Navbar content

- **GIVEN** the Vantix page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Vantix" and links to Home, Services, About, and Contact
- **AND** the navbar SHALL show a "Get Free Quote" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, a
call-to-action button and a photo.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "We provide best IT solution"
- **AND** it SHALL show a supporting blurb and a "Get Free Quote" link to `#contact`
- **AND** it SHALL show a seeded hero photo

### Requirement: Services section

The system SHALL render a services section with a heading and three
service cards: "Managed IT services", "Backup and recovery", and "Cyber
security".

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "IT solutions for startup and enterprises"
- **AND** it SHALL show cards titled "Managed IT services", "Backup and recovery", and "Cyber security"

### Requirement: Features section

The system SHALL render a features section with an eyebrow label, a
heading and two feature tiles: "Engage Teammates" and "Level Up
Productivity", each with a "Learn More" link.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain the label "New Features" and the heading "Grow your business fast."
- **AND** it SHALL show tiles titled "Engage Teammates" and "Level Up Productivity" with "Learn More" links

### Requirement: Industries section

The system SHALL render an industries section with a heading and four
industry cards.

#### Scenario: Industries content

- **GIVEN** the page is rendered
- **WHEN** the industries section is displayed
- **THEN** it SHALL contain a heading "IT services customized for your industry"
- **AND** it SHALL show cards for "Industries & Manufacturing", "Education & Health", "Retail & Ecommerce", and "Travel & Hospitality"

### Requirement: CTA band

The system SHALL render a full-width call-to-action band with the heading
"Innovative IT Solution for your Business & Startup" and a "Get Started
Now" button.

#### Scenario: CTA band content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain the heading "Innovative IT Solution for your Business & Startup"
- **AND** it SHALL show a "Get Started Now" link to `#contact`

### Requirement: About section

The system SHALL render an about section with a photo, a heading, a
"Request a Quote" button, and stats.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "Vantix - Partner for Your Business"
- **AND** it SHALL show a "Request a Quote" link and at least three stats (2500+, 350+, 20+)

### Requirement: Case studies

The system SHALL render a case-studies section with the heading "Some of
Our Great Stuffs" and three case-study cards.

#### Scenario: Case studies content

- **GIVEN** the page is rendered
- **WHEN** the case-studies section is displayed
- **THEN** it SHALL contain the heading "Some of Our Great Stuffs"
- **AND** it SHALL show three case-study cards titled "Inspire Design Studio" with seeded photos

### Requirement: Footer

The system SHALL render a footer with link columns, contact info, social
links, a newsletter form and a copyright line. The newsletter form SHALL
be a React island (`client:load`) because it holds a controlled input.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show the columns About Us, Contact Info, Important Link and Newsletter
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a copyright line naming Vantix

#### Scenario: Newsletter island behaviour

- **GIVEN** the newsletter form is rendered
- **WHEN** the user types an email and presses Subscribe
- **THEN** the typed value SHALL be kept (submit prevented, no navigation)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark, banner/contentinfo landmarks, and a document title.

#### Scenario: Full page render

- **GIVEN** the Vantix page is built
- **WHEN** the page loads
- **THEN** the navbar SHALL sit in a `header`, all sections SHALL sit in `main`, and the footer SHALL be a `footer`
- **AND** the document title SHALL be "Vantix — App Landing Template"
- **AND** the page SHALL show the hero heading and the "Some of Our Great Stuffs" heading

### Requirement: Island budget

The system SHALL ship exactly two React islands — Navbar (dark flip) and
Newsletter (controlled form) — all `client:load`; every other band SHALL
be static `.astro` markup.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly two `<astro-island>` elements, all `client="load"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer. The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/vantix/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit; where the source paints its own credit
line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/vantix/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification strategy

- **Island tests (Vitest + Testing Library, jsdom):**
  - `src/components/Navbar.test.tsx` — brand, four anchors, Get Free
    Quote, dark toggle flips `.dark` on `<html>` and removes it on
    unmount.
  - `src/components/NewsletterForm.test.tsx` — required email field,
    controlled value, submit prevented (no reload).
- **Build-output test (`src/build-output.test.ts`):** asserts the
  exported `dist/index.html` — title, landmarks, every section's copy,
  seeded picsum URLs, lucide geometry, the footer credit, exactly 2
  `client="load"` islands, and the app's tokens/fonts in the built
  stylesheet (indigo `#4f46e5` absent, pink `#ff4495` present,
  `@theme static` accents present).
- `.astro` files are excluded from coverage (the provider cannot
  instrument them) and are verified by `npx astro check` plus the
  build-output test — see `docs/verification.md`.

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Vantix" and links to Home, Services, About, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "We provide best IT solution"
- [x] Services section — it SHALL contain a heading "IT solutions for startup and enterprises"
- [x] Features section — it SHALL contain a heading "Grow your business fast."
- [x] Industries section — it SHALL contain a heading "IT services customized for your industry"
- [x] CTA band — it SHALL contain the heading "Innovative IT Solution for your Business & Startup"
- [x] About section — it SHALL contain a heading "Vantix - Partner for Your Business"
- [x] Case studies — it SHALL contain the heading "Some of Our Great Stuffs"
- [x] Footer — it SHALL show four columns, socials and a copyright line
- [x] Page composition — header / main / footer landmarks and the document title
- [x] Island budget — exactly two `client="load"` islands in the built HTML
