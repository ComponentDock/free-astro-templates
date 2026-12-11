# Template: Wagly (Dog Breed Landing — Hero Slider, Team, Breed Collections, Blog)

## Purpose

Wagly is a single-page dog-breed landing template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Breed" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with React islands only for the dark-mode toggle and
the hero slider.

The original is a clean, warm dog-care landing: a full-height hero slider
("We Love Pets" / "Care for dogs"), an about block ("It's a Dog Life"),
a team row ("Every Dog Needs A Good Owner"), a dog-breed collection
grid, a blog section, and a dark footer. Wagly recreates that structure
section-for-section with matching layout, colors, typography, and
content types (no source assets copied).

## Design reference (replication findings)

- **Original:** "Breed" — dog website template (source link recorded in
  TEMPLATES.md).
- **Live demo DOM analyzed:** the preview portal's rendered page (HTTP
  200; full rendered DOM + main stylesheet extracted). The TEMPLATES.md
  screenshot (`breed-free-template.jpg`) is the visual reference; the
  design below is reconstructed from the DOM structure and CSS tokens.
- **Section order (1:1):**
  1. Dark navbar: brand "wagly" (uppercase, letter-spacing .2em, amber
     `<span>` accent) + links About, Breeds, Blog, Contact + dark-mode
     toggle.
  2. Hero slider (2 slides, full-height min 700px, bg image +
     `rgba(0,0,0,.2)` overlay):
     - Slide 1: h1 "We Love Pets" + paragraph + "Get Started"
       (outlined white) + "Download" (link, white, amber underline).
     - Slide 2: h1 "Care for dogs" + paragraph + same CTAs.
     Prev/next round controls + dot indicators.
  3. About (`#about`): "It's a Dog Life" (h2) + small sub heading
     "Curious story of Dogs" (amber, uppercase, tracked) + two
     paragraphs; image column + text column (1/3 + 2/3 grid).
  4. Team (`bg-light`): h2 "Every Dog Needs A Good Owner" + lead
     paragraph + 4 member cards (photo + name): Mellisa Howard, Mike
     Richardson, Charles White, Laura Smith.
  5. Breed collections (`border-t`): h2 "Dog Breed Collections" + lead
     paragraph + 6 cards (photo + name): German Shepherd, Labrador,
     Bulldog, Rottweiler, Beagle, Golden Retriever.
  6. Blog: h2 "Recent Blog Post" + lead + 3 post cards (date "Feb
     26th, 2018" in post-meta style, h3 title, excerpt, "Read more"
     amber button): "How to Train Your Dog", "Find The Right Food For
     Your Dogs", "Dog's Affections To Owner".
  7. Footer (dark, id `contact`): "About Wagly" blurb column, "Contact
     Info" (Address: 34 Street Name, City Name Here, United States;
     Telephone: +1 242 4942 290; Email: info@yourdomain.com), "Quick
     Links" (About, Terms of Use, Disclaimers, Contact), copyright line
     + social icons.
- **Design tokens extracted from the reference stylesheet:**
  - Brand color: **#ffc107** (amber) — small sub heading, footer links,
    navbar brand span; hover **#ffce3a**.
  - Light section background: **#f8f9fa** (`bg-light`, team band).
  - Footer: **#262626** dark background, white/50 body text, white bold
    h3.
  - Text: headings dark, body gray; section h2 large (~50px).
  - Font: **"Open Sans"** via Google Fonts.
  - Buttons: `.btn-primary` — white text, 2px border, amber bg, hover →
    solid `#ffce3a`; `.btn-outline-white` — 2px white border, white
    text, transparent bg; `.btn-sm` 12px.
  - Section padding ~`7em 0`; post-meta: 14px, `letter-spacing: .2em`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/wagly-<n>/<w>/<h>`); icons → inline SVG (lucide
  icon geometry: ChevronLeft, ChevronRight, Mail, MapPin, Phone) — no
  icon package needed in a static page; brand social icons
  (facebook/twitter/dribbble/behance) → inline SVG; Open Sans via
  `<link>` in `index.astro`; repo-standard header chrome (site name,
  section anchors, dark-mode toggle) + footer with the Component Dock
  credit. Footer credit paraphrased (no source attribution copied).

Wagly lives in `apps/wagly`. Pages are `.astro` files (zero JS by
default). Two React islands ship because the design genuinely needs
behaviour: `ThemeToggle` (dark-mode class flip on `<html>`) and
`HeroSlider` (two-slide carousel with prev/next controls and dots —
static markup cannot remember slide state). Every other section is
static markup rendered as `.astro` components mirroring the React
reference's component tree. The amber/paper/night tokens and the Open
Sans stack live in the app's `@theme` (app-local tokens); the shared
indigo primary scale from `packages/ui/tokens.css` remains untouched.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "wagly",
links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Wagly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "wagly" and links to About,
  Breeds, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero slider

The system SHALL render a full-height hero slider with two slides, each
with a headline, a short subheading, and two call-to-action buttons,
plus prev/next controls.

#### Scenario: First slide content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** the first slide SHALL contain a level-1 heading "We Love Pets"
- **AND** it SHALL show "Get Started" and "Download" buttons

#### Scenario: Slide navigation

- **GIVEN** the first slide is displayed
- **WHEN** the user activates the next control
- **THEN** the second slide SHALL be displayed with the heading "Care for dogs"

### Requirement: About section

The system SHALL render an about section with a heading, a small sub
heading, and two paragraphs of copy.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "It's a Dog Life" and a sub heading
  "Curious story of Dogs"
- **AND** it SHALL show an image beside the text

### Requirement: Team section

The system SHALL render a team section with a heading and four member
cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL contain a heading "Every Dog Needs A Good Owner"
- **AND** it SHALL show the members "Mellisa Howard" and "Mike Richardson"

### Requirement: Breed collections section

The system SHALL render a breed collections section with a heading and
six breed cards.

#### Scenario: Breed collections content

- **GIVEN** the page is rendered
- **WHEN** the breed collections section is displayed
- **THEN** it SHALL contain a heading "Dog Breed Collections"
- **AND** it SHALL show the breeds "German Shepherd", "Labrador", and
  "Bulldog"

### Requirement: Blog section

The system SHALL render a blog section with a heading and three post
cards, each with a date, title, excerpt, and a "Read more" button.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Recent Blog Post"
- **AND** it SHALL show the post "How to Train Your Dog" with a "Read
  more" button

### Requirement: Footer

The system SHALL render a footer with an about blurb, contact info,
quick links, social icons, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "About Wagly" blurb, "Contact Info" with a
  telephone number, and a "Quick Links" column
- **AND** it SHALL show a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Wagly page is built
- **WHEN** the exported HTML is inspected
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Wagly — Dog Breed Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (binding rule 5). The credit is chrome, not source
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
under `apps/wagly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/wagly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [ ] Navigation bar — the navbar SHALL show the site name "wagly" and links to About, Breeds, Blog, Contact, plus a dark-mode toggle
- [ ] Hero slider — the first slide SHALL contain a level-1 heading "We Love Pets"; the next control SHALL show "Care for dogs"
- [ ] About section — it SHALL contain a heading "It's a Dog Life" and a sub heading "Curious story of Dogs"
- [ ] Team section — it SHALL contain a heading "Every Dog Needs A Good Owner" and members "Mellisa Howard", "Mike Richardson"
- [ ] Breed collections section — it SHALL contain a heading "Dog Breed Collections" and breeds "German Shepherd", "Labrador", "Bulldog"
- [ ] Blog section — it SHALL contain a heading "Recent Blog Post" and the post "How to Train Your Dog" with a "Read more" button
- [ ] Footer — it SHALL show the "About Wagly" blurb, "Contact Info" with a telephone number, and a "Quick Links" column
- [ ] Page composition — the exported HTML SHALL compose banner/main/contentinfo landmarks with the title "Wagly — Dog Breed Template"
