# Template: Violet (Startup Landing Page)

## Purpose

Violet is a single-page startup landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Sierra" website template design (see TEMPLATES.md), built under a
DIFFERENT name ("Violet") with the monorepo stack: Astro (static output)

- Tailwind CSS 4 + TypeScript, with exactly one React island for
  behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Sierra" — startup / business landing template
  (source: https://colorlib.com/wp/template/sierra/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/violet` (sections ported copy-for-copy).
  The live preview `https://preview.colorlib.com/theme/sierra/` and the
  TEMPLATES.md screenshot (`sierra-free-template.jpg`) are the secondary
  visual references.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky): logo "Violet" + Home, Features, Testimonials,
     Team, Contact links + dark-mode toggle (the original's multi-page
     menu collapsed to the page's real sections).
  2. Hero (`#home`): h1 "Choose a powerful design for your Start-up" +
     "Get your freebie template now!" + **Discover** pill (white on the
     blue→purple gradient band, Rocket icon).
  3. Features (`#features`): h2 "Discover the features" — "We are young
     but bold" + 3 cards (**Brand Identity**, **Online Marketing**,
     **Social Media** — Palette / Megaphone / Share2 icon in a
     gradient circle + blurb + **Read More** link).
  4. Testimonials (`#testimonials`): h2 "They are the best" + white
     quote card (Quote icon) + **Chriss Turner — CEO Enterprise**.
  5. Team (`#team`): h2 "We build a strong team of great people" + 3
     member cards (`violet-team-1..3` seeded avatar + name + role:
     Maya Chen / Creative Director, Jonas Weber / Lead Developer, Ava
     Patel / Marketing Lead).
  6. Contact (`#contact`): h2 "Get in touch, send us an e-mail or call
     us" + mail/phone rows (`hello@violet.app`, `+1 (555) 013-2026`) +
     **"Used worldwide"** map card — dotted `radial-gradient(circle,
#9b8aff 1.5px, transparent 1.5px)` + 4 MapPin markers New York /
     London / Dubai / Singapore.
  7. Footer: brand + blurb + SocialLinks (GitHub / X / LinkedIn) + 3
     widget columns (Product / Company / Support) + copyright +
     Component Dock credit.
- **Design tokens (carried over from the React port's `index.css`):**
  - Primary **purple `#9b8aff`** (ramp 50–600) with a **blue accent
    `#6ebdfe`** — the hero and buttons are a blue→purple gradient
    (`from-accent-400 via-primary-400 to-primary-600`); dark navy ink
    `#0b1033`; muted text `smoke #7c8d93`.
  - Fonts: **"Open Sans"** (body) + **"Roboto"** (display) via Google
    Fonts `<link>`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/violet-<n>/<w>/<h>`); icons → lucide geometry
  inlined as SVG (`Icon.astro`); the world map recreated as a stylized
  dotted band with MapPin markers (no copyrighted map asset); the hero
  slider recreated as a static gradient hero; no assets copied; the
  footer blurb's stack mention is paraphrased to "crafted with Astro
  and Tailwind CSS" (the copy names the stack it is built with).
- **Astro port:** the React pipeline's `apps/violet` is the primary
  reference. Exactly **one** React island ships — `Navbar` (the
  dark-mode flip owns state; it is genuine behaviour static markup
  cannot provide). Every other band is static `.astro` markup, rendered
  with zero client JS.

Violet lives in `apps/violet` and imports shared design tokens from
`packages/ui` (`tokens.css`); its Navbar island is the only client
component on the page.

## Design tokens

<!-- brand-claim:2026-12-14 -->

| Token                       | Value     | Evidence in the reference                                                                                                                   |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#9b8aff` | React port `index.css` `@theme` (`--color-primary-400`), measured from the reference stylesheet's blue→purple gradient (`#6ebdfe, #9b8aff`) |

Recorded so the palette is machine-readable: the prep already states this colour in its design notes, and this row carries the same value with the reference stylesheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Violet",
anchor links to the page's sections, and a dark-mode toggle button. The
navbar SHALL be a React island (it owns state).

#### Scenario: Navbar content

- **GIVEN** the Violet page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Violet" and links to Home, Features, Testimonials, Team, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a freebie
subheading, and a "Discover" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Choose a powerful design for your Start-up"
- **AND** it SHALL show a "Discover" button

### Requirement: Features section

The system SHALL render a features section with a heading and three feature
cards, each with a title, a blurb, and a "Read More" link.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Discover the features"
- **AND** it SHALL show cards titled "Brand Identity", "Online Marketing", and "Social Media" with "Read More" links

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading, a quote, and
a reviewer.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show a quote "They are the best" attributed to "Chriss Turner", CEO Enterprise

### Requirement: Team section

The system SHALL render a team section with a heading and three member cards,
each with a name and a role.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL contain a heading "We build a strong team of great people"
- **AND** it SHALL show three team member cards with names and roles

### Requirement: Contact section

The system SHALL render a contact section with a heading, contact details,
and a "used worldwide" map band.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Get in touch, send us an e-mail or call us"
- **AND** it SHALL show contact details (e-mail and phone)
- **AND** it SHALL show a "Used worldwide" band with New York, London, Dubai and Singapore markers

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Violet page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Violet — Startup Landing Template"

### Requirement: Single React island

The page SHALL ship exactly one React island — the Navbar (`client:load`).
All other bands SHALL be static `.astro` markup with no client-side
hydration, since none of them owns state.

#### Scenario: Island budget

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly one `<astro-island>` element
- **AND** that island SHALL be the Navbar with `client="load"`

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
`apps/violet/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/violet/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes
- [x] Gates: `npx astro check` clean · `npx eslint .` 0 errors · `npx vitest run` all pass with 100% coverage · `npm run build` emits `dist/`
- [x] Lockfile registers `@free-astro-templates/violet` (`grep -c "free-astro-templates/violet" package-lock.json` >= 1)
- [x] Commit message records: recreation of ColorLib Sierra (https://colorlib.com/wp/template/sierra/), preview URL, tokens
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Violet" and links to Home, Features, Testimonials, Team, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Choose a powerful design for your Start-up"
- [x] Features section — it SHALL contain a heading "Discover the features"
- [x] Testimonials section — it SHALL show a quote "They are the best" attributed to "Chriss Turner", CEO Enterprise
- [x] Team section — it SHALL contain a heading "We build a strong team of great people"
- [x] Contact section — it SHALL contain a heading "Get in touch, send us an e-mail or call us"
- [x] Footer — it SHALL show link columns and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- [x] Single React island — exactly one `<astro-island>` (Navbar, client:load) in the built HTML
