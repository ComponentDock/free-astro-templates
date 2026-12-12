# Template: Knotly (App Landing Page)

## Purpose

Knotly is a single-page app landing template in the free-astro-templates
monorepo. It is an Astro recreation of the free "Appli" design (see
TEMPLATES.md), built under a different name with the monorepo stack: Astro
(static output) + Tailwind CSS 4 + TypeScript, with a React island only
where the design genuinely has behaviour. The app ships as **Knotly**
(`apps/knotly`) — an original app-promo name; the source design's own name
is never reused as the app folder, package or brand (binding rule: new name
per template).

The original design is a purple/indigo app-promo landing page: a full-bleed
purple→blue gradient hero ("Stay connected together in your own business
network"), an overlapping app-dashboard screenshot, a logo strip, six service
cards, two alternating about sections, a play-video band, customer
testimonials, a "Browse Job" CTA, and a dark multi-column footer. Knotly
follows the same structure and tokens and adds the repo's standard dark-mode
toggle and accessible patterns. All imagery is recreated with seeded
placeholder images (no assets copied).

## Design reference (replication findings)

- **Original:** "Appli" — free app landing page template (source link kept
  in TEMPLATES.md).
- **Primary reference for this port:** the React pipeline's finished app
  (`free-react-templates/apps/knotly`), ported section-for-section into
  `.astro` components + one React island.
- **Secondary reference:** live preview `https://preview.colorlib.com/theme/appli/`
  (HTTP 200) + the screenshot in TEMPLATES.md.
- **Structure (1:1, section order, as implemented in the React reference):**
  1. Header — transparent nav over the hero: Home, Features, About, FAQ,
     Blog, Contact + ghost pill "Log in" + dark-mode toggle.
  2. Hero (`#home`) — h1 "Stay connected together in your own business
     network", subcopy "Personalized experiences are proven to increase
     conversions…", pill CTA "Get Started Now" on the purple→blue gradient.
  3. Project screen — app dashboard mockup image overlapping the hero
     (negative top margin).
  4. Brands — bordered logo strip: Nexora, Vantum, Brightly, Orbitix,
     Lumina, Keystone.
  5. Services (`#features`) — "Finally focus on my marketing strategy and
     delegate" + 6 icon cards (icon in a soft-shadow circle + heading +
     blurb): Design & creatives (Palette), Telecommunication (Phone),
     Restaurant (UtensilsCrossed), Programing (Code2), Architecture
     (Building2), Photography (Camera).
  6. About one (`#about`, light band) — orchid Sparkles badge, "You have
     the power to personalize your website coding.", copy, underlined "See
     how it work" link, image.
  7. About two (`#convert`, white, reversed) — orchid Target badge,
     "Personalized experiences are proven to increase conversions" + same
     link + image (photo left, copy right).
  8. Video band — background image + centered round gradient play button
     (Play glyph, "Play video" label).
  9. Testimonials (`#testimonials`) — "Amazing customer review" + two quote
     cards (Robert Brown — Creative designer; Sarah Mitchell — Product lead).
  10. CTA (`#jobs`) — rounded gradient wrapper ("Start finding your dream
      job") + pink pill button "Browse Job".
  11. Footer (`#contact`) — navy; brand blurb + social circles (X, Facebook,
      Pinterest); "Our solutions" / "Company" / "Support" link columns;
      copyright bar; Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Brand primary: **#404DFF** (indigo — `.btn`, links, sticky header).
  - Hero/gradient band: **linear-gradient #c054ff → #5274ff** (purple →
    blue); CTA button **#F067FF** (pink); about icon badge **#CC51FF**.
  - Headings **#1D2547** (navy); muted body **#717b9b** / **#A5A7C5**;
    light sections **#f9f9ff** / **#f0e9ff**; footer **#1d2547**.
  - Fonts: **"Raleway"** (headings/buttons) + **"Muli"** (body) via Google
    Fonts.
- **Recreation decisions:** repo-standard Navbar chrome (dark-mode toggle)
  sits over the gradient hero; sections recreated with Tailwind tokens in
  `@theme` (indigo primary scale, purple/blue gradient stops, pink CTA,
  navy headings, Muli/Raleway fonts); placeholder images via
  `https://picsum.photos/seed/knotly-<n>/<w>/<h>`; icons from lucide-react
  (Palette, Phone, UtensilsCrossed, Code2, Building2, Camera, Sparkles,
  Target, Play, Quote) inlined as SVG geometries through the shared
  `Icon.astro` helper; brand social icons (X, Facebook, Pinterest) as inline
  SVG paths; no assets copied.

Knotly lives in `apps/knotly`. All sections are static `.astro` markup; the
page's only React island is the dark-mode toggle.

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar over the hero with the site name
"Knotly", links to the main sections (Home, Features, About, FAQ, Blog,
Contact), a "Log in" button, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Knotly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Knotly" and links to the main sections
- **AND** the navbar SHALL show a "Log in" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero

The system SHALL render a full-width purple-to-blue gradient hero with a
headline, supporting copy, and a "Get Started Now" call-to-action button,
followed by an overlapping app-dashboard placeholder image.

#### Scenario: Hero content

- **GIVEN** the Knotly page is rendered
- **WHEN** the user views the top of the page
- **THEN** the hero SHALL show the headline "Stay connected together in your own business network"
- **AND** the hero SHALL show supporting copy about personalized experiences
- **AND** the hero SHALL show a "Get Started Now" link styled as a rounded primary button
- **AND** the dashboard screenshot image SHALL render below the hero

### Requirement: Brand strip

The system SHALL render a bordered strip of client wordmarks below the hero.

#### Scenario: Brand strip content

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls past the hero
- **THEN** a strip of six client wordmarks SHALL be visible with a top border

### Requirement: Services

The system SHALL render a "Finally focus on my marketing strategy and
delegate" section with a 3×2 grid of six service cards, each with an icon,
title, and description.

#### Scenario: Services grid

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls to the services section
- **THEN** the section SHALL show the heading and its supporting paragraph
- **AND** the section SHALL show six cards, each with an icon, a title, and a description

### Requirement: About sections

The system SHALL render two alternating about sections, each with an icon
badge, a heading, copy, a "See how it work" link, and an image.

#### Scenario: First about section

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls to the first about section
- **THEN** the section SHALL show the heading "You have the power to personalize your website coding."
- **AND** the section SHALL show the "See how it work" link and an image

#### Scenario: Second about section

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls to the second about section
- **THEN** the section SHALL show the heading "Personalized experiences are proven to increase conversions"
- **AND** the layout SHALL alternate (image on the left, copy on the right)

### Requirement: Video band

The system SHALL render a play-video band with a centered round gradient
play button.

#### Scenario: Video play button

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls to the video band
- **THEN** a play button with the accessible label "Play video" SHALL be visible

### Requirement: Testimonials

The system SHALL render an "Amazing customer review" section with at least
two customer quotes, each with a founder name and role.

#### Scenario: Testimonial cards

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls to the testimonials section
- **THEN** the section SHALL show the heading and its supporting paragraph
- **AND** the section SHALL show two quotes, each with a name and a role

### Requirement: CTA band

The system SHALL render a rounded gradient CTA band with the heading
"Start finding your dream job", supporting copy, and a "Browse Job"
button.

#### Scenario: CTA content

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls to the CTA band
- **THEN** the band SHALL show the heading, copy, and a "Browse Job" button

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, social links (X,
Facebook, Pinterest), three link columns ("Our solutions", "Company",
"Support"), and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** the footer SHALL show the brand blurb and three social links
- **AND** the footer SHALL show the "Our solutions", "Company", and "Support" link columns
- **AND** the footer SHALL show the copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title "Knotly — App Landing Page Template".

#### Scenario: Full page render

- **GIVEN** the page is loaded
- **WHEN** the document renders
- **THEN** the navbar SHALL sit in the banner landmark, the sections in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Knotly — App Landing Page Template"

### Requirement: React islands budget

The page SHALL ship React islands only where behaviour is required: exactly
one island — the dark-mode toggle. Every other section SHALL be static
`.astro` markup emitting no client JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** the `<astro-island>` elements are counted
- **THEN** there SHALL be exactly one, hydrated with `client="load"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (repo rule 5). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/knotly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/knotly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Knotly" and links to the main sections
- [x] Hero — the hero SHALL show the headline "Stay connected together in your own business network"
- [x] Brand strip — a strip of six client wordmarks SHALL be visible with a top border
- [x] Services — the section SHALL show the heading and its supporting paragraph, six cards with icon, title and description
- [x] About sections — the section SHALL show the heading "You have the power to personalize your website coding."
- [x] Video band — a play button with the accessible label "Play video" SHALL be visible
- [x] Testimonials — the section SHALL show the heading and two quotes with a name and a role
- [x] CTA band — the band SHALL show the heading, copy, and a "Browse Job" button
- [x] Footer — the footer SHALL show the brand blurb and three social links, three link columns and the copyright line
- [x] Page composition — Navbar in banner, sections in main, Footer in contentinfo; title "Knotly — App Landing Page Template"
- [x] React islands budget — exactly one `<astro-island>` element (dark-mode toggle), `client="load"`
