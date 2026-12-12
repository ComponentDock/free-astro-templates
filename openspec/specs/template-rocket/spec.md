# Template: Rocket (App Landing Page)

## Purpose

Rocket is a single-page app landing template in the free-astro-templates
monorepo. It is an Astro recreation of the free "Appru" design (see
TEMPLATES.md), built under a different name with the monorepo stack: Astro
(static output) + Tailwind CSS 4 + TypeScript, with React islands only where
the design genuinely has behaviour. The app ships as **Rocket**
(`apps/rocket`) — an original app-promo name; the source design's own name is
never reused as the app folder, package or brand (binding rule: new name per
template).

The original design is a cyan/blue app-marketing landing page: a photo hero
with store buttons and a phone mockup, a shadowed stats band with gradient
numerals, three feature tiles, two alternating about sections, a play-video
band, a testimonial, a screenshot grid, three pricing plans, and a dark
multi-column footer with a newsletter form. Rocket follows the same structure
and tokens and adds the repo's standard dark-mode toggle. All imagery is
recreated with seeded placeholder images (no assets copied).

## Design reference (replication findings)

- **Original:** free app landing / mobile app marketing template (source
  link kept in TEMPLATES.md).
- **Primary reference for this port:** the React pipeline's finished app
  (`free-react-templates/apps/rocket`), ported section-for-section into
  `.astro` components + React islands.
- **Secondary reference:** live preview
  `https://preview.colorlib.com/theme/appru/` + the screenshot in
  TEMPLATES.md.
- **Structure (1:1, section order, as implemented in the React reference):**
  1. Header — transparent nav over the dark hero: brand "Rocket" with a
     cyan left border, Home / About / Pricing / Features / Blog / Contact
     anchors, dark-mode toggle.
  2. Hero (`#home`) — photo background + dark gradient overlay: h1 "App That
     Suits You Better", blurb, dark "Available on App Store" / "Available on
     Play Store" boxes, phone mockup image.
  3. Stats band — shadowed white box, five figures with cyan→blue gradient
     numerals: 100K+ Total Downloads, 10K+ Positive Reviews, 50K+ Daily
     Visitors, 0.02% Uninstallation Rate, 15K+ Pro User.
  4. Features (`#features`, `#blog` anchor target) — "Unique Features" +
     3 white tiles (gradient icon square, title, blurb): Expert
     Technicians (BookOpen), Professional Service (Wrench), Great Support
     (Headphones).
  5. About one (`#about-1`) — image left, "We Believe that Interior
     beautifies the Total Architecture" + blurb + square gradient "Get
     Details" button.
  6. About two (`#about-2`, mist band, reversed) — same heading + blurb +
     store buttons, image right.
  7. Video band — full-bleed photo background + centered round gradient
     play button ("Play video").
  8. Testimonials (`#testimonials`) — Quote glyph, "Fanny Spencer", 5-star
     rating, blockquote, four avatar circles.
  9. Screenshots (`#screens`) — "Featured Screens" + 4 phone-screen
     placeholder images.
  10. Pricing (`#pricing`) — "Suitable Pricing Plans" + Standard £199 /
      Business £399 / Ultimate £499, each with audience line, 5 features,
      bordered light "Purchase Plan" button.
  11. Footer (`#contact`, dark #04091e) — Top Products / Quick Links /
      Features / Resources link columns + Newsletter email form + copyright
      bar + socials (GitHub, X, LinkedIn) + Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Primary gradient **`linear-gradient(0deg, #46dbf9 0%, #204be3 100%)`**
    (cyan → blue) — buttons, accents, stat numerals.
  - Cyan **#46dbf9**; deep blue **#204be3**; light section backgrounds
    **#f9f9ff**, **#fcfdff**, **#f8fcff**; muted text **#777777**.
  - Dark footer **#04091e** / near-black **#222222**.
  - Buttons: square corners (border-radius 0), 50px height, uppercase
    white text.
  - Fonts: **"Poppins"** (headings) + **"Roboto"** (body) via Google Fonts.
- **Recreation decisions:** repo-standard Navbar chrome (dark-mode toggle)
  sits over the dark hero; sections recreated with Tailwind tokens in
  `@theme` (blue primary scale keyed on #204be3, cyan accent, night/ink
  surfaces, Poppins/Roboto fonts); placeholder images via
  `https://picsum.photos/seed/rocket-<n>/<w>/<h>`; icons from lucide-react
  (Moon, Sun, Apple, Smartphone, BookOpen, Wrench, Headphones, Play, Quote,
  Star, Send) inlined as SVG geometries through the app's `Icon.astro`
  helper; brand social icons (GitHub, X, LinkedIn) as inline SVG paths; no
  assets copied.

Rocket lives in `apps/rocket`. All sections are static `.astro` markup; the
page ships exactly two React islands — the dark-mode toggle and the footer
newsletter form (its submit clears the input without navigating, which
static markup cannot do).

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar over the hero with the site name
"Rocket", anchor links to the page's sections (Home, About, Pricing,
Features, Blog, Contact), and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Rocket page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Rocket" with a cyan left border and links to Home, About, Pricing, Features, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width dark hero with a photo background and
overlay, a headline, a blurb, a phone mockup image, and two store buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "App That Suits You Better"
- **AND** it SHALL show a supporting blurb and a phone mockup image
- **AND** it SHALL show "Available on App Store" and "Available on Play Store" buttons

### Requirement: Stats band

The system SHALL render a shadowed stats band with five key figures.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the figures 100K+ Total Downloads, 10K+ Positive Reviews, 50K+ Daily Visitors, 0.02% Uninstallation Rate, and 15K+ Pro User

### Requirement: Features section

The system SHALL render a features section with a heading and three feature
tiles, each with a gradient icon square, a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Unique Features" and a blurb
- **AND** it SHALL show tiles titled "Expert Technicians", "Professional Service", and "Great Support"

### Requirement: About sections

The system SHALL render two about sections (image/text and text/image)
sharing the heading "We Believe that Interior beautifies the Total
Architecture", each with a blurb and a call to action.

#### Scenario: First about section

- **GIVEN** the page is rendered
- **WHEN** the first about section is displayed
- **THEN** it SHALL contain the heading "We Believe that Interior beautifies the Total Architecture"
- **AND** it SHALL show a blurb, an image, and a "Get Details" button

#### Scenario: Second about section

- **GIVEN** the page is rendered
- **WHEN** the second about section is displayed
- **THEN** it SHALL contain the same heading with copy on the left and the image on the right
- **AND** it SHALL show the store buttons

### Requirement: Video band

The system SHALL render a play-video band with a full-bleed photo background
and a centered round gradient play button.

#### Scenario: Video play button

- **GIVEN** the page is rendered
- **WHEN** the user scrolls to the video band
- **THEN** a play button with the accessible label "Play video" SHALL be visible

### Requirement: Testimonials section

The system SHALL render a testimonials section with a customer quote.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show a quote and the reviewer name "Fanny Spencer"
- **AND** it SHALL show a 5-star rating and four customer avatar images

### Requirement: Screenshots section

The system SHALL render a screenshots section with a heading and a row of
screenshot placeholder images.

#### Scenario: Screenshots content

- **GIVEN** the page is rendered
- **WHEN** the screenshots section is displayed
- **THEN** it SHALL contain a heading "Featured Screens"
- **AND** it SHALL show four screenshot placeholder images

### Requirement: Pricing section

The system SHALL render a pricing section with three plans, each with a
name, an audience line, a price, a feature list, and a purchase button.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Suitable Pricing Plans"
- **AND** it SHALL show plans "Standard" (£199), "Business" (£399), and "Ultimate" (£499), each with a feature list and a "Purchase Plan" button

### Requirement: Footer

The system SHALL render a dark footer with four link columns, a newsletter
email form, social links, a copyright line, and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** the footer SHALL show link columns "Top Products" and "Quick Links" with their links
- **AND** the footer SHALL show a newsletter form with an email input and a submit button
- **AND** the footer SHALL show social links (GitHub, X, LinkedIn) and a copyright line

#### Scenario: Newsletter submit resets the input

- **GIVEN** the newsletter form is filled in
- **WHEN** the user submits the form
- **THEN** the page SHALL NOT navigate away
- **AND** the email input SHALL be cleared

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Rocket page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Rocket — App Landing Template"

### Requirement: React islands budget

The page SHALL ship React islands only where behaviour is required: exactly
two islands — the dark-mode toggle and the newsletter form (clear-on-submit).
Every other section SHALL be static `.astro` markup emitting no client
JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** the `<astro-island>` elements are counted
- **THEN** there SHALL be exactly two, both hydrated with `client="load"`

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
under `apps/rocket/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/rocket/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Rocket" and links to Home, About, Pricing, Features, Blog, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "App That Suits You Better", store buttons and a phone mockup image
- [x] Stats band — it SHALL show the figures 100K+ Total Downloads, 10K+ Positive Reviews, 50K+ Daily Visitors, 0.02% Uninstallation Rate, and 15K+ Pro User
- [x] Features section — it SHALL contain a heading "Unique Features" and three tiles with icon, title and blurb
- [x] About sections — both SHALL contain the heading "We Believe that Interior beautifies the Total Architecture"
- [x] Video band — a play button with the accessible label "Play video" SHALL be visible
- [x] Testimonials section — it SHALL show a quote and the reviewer name "Fanny Spencer"
- [x] Screenshots section — it SHALL contain a heading "Featured Screens" and four screenshot images
- [x] Pricing section — it SHALL contain a heading "Suitable Pricing Plans" and plans Standard £199, Business £399, Ultimate £499
- [x] Footer — link columns "Top Products" and "Quick Links", newsletter form, socials (GitHub, X, LinkedIn) and copyright line
- [x] Page composition — Navbar in banner, sections in main, Footer in contentinfo; title "Rocket — App Landing Template"
- [x] React islands budget — exactly two `<astro-island>` elements (dark-mode toggle, newsletter form), `client="load"`
