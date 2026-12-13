# Template: Appmint (App Landing Page)

## Purpose

Appmint is a single-page app landing template in the free-astro-templates
monorepo. It is an Astro recreation of the React pipeline's `apps/appmint`
(their recreation of the ColorLib free "Massive" design — see
TEMPLATES.md), built under a different name with the monorepo stack:
Astro (static output) + React islands + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Primary reference:** `/root/free-react-templates/apps/appmint` —
  section-for-section React source (already a faithful recreation of the
  original design) plus its spec under
  `free-react-templates/openspec/specs/template-appmint/spec.md`.
- **Secondary references:** live preview
  <https://preview.colorlib.com/theme/massive/> and the TEMPLATES.md
  screenshot (`massive-free-template.jpg`).
- **Section order (1:1):** Navbar (Appmint, Home, Features, App, Video,
  Screenshot, Team, Pricing, Contact + dark-mode toggle) → Hero
  ("Welcome To Appmint App Store." + Get App Now / Discover More) →
  Features ("Welcome to app features" + "App Features" + 4 tiles +
  Learn More) → App split ("What's inside" + "All you want from app" +
  Awesome Beauty Camera / Live Chat Support / Retina Ready) → Video
  ("Description With Video" + Play The Video) → Work ("Process" + "How
  it work" + 4 steps) → Screenshots ("Gallery" + "Awesome Screenshot" +
  4 shots) → Testimonials ("Testimonials" + "What's say our Clients" +
  2 quotes) → Download ("Get Download Appmint app !" + Google Play /
  App Store buttons) → Team ("People" + "Our Expert Team" + 4 members)
  → Pricing ("Plans" + "Pricing Table" + Basic/Premium/Standard/Business)
  → Blog ("News" + "From Blog" + 3 cards) → Contact ("Contact Us" +
  "Get In Touch" + form + Visit/Call/Email/Follow cards) → Footer
  (About/Explore/Resources/Contact columns + legal bar + Component Dock
  credit).
- **Design tokens (from the React reference's `index.css`):** teal/cyan
  gradient palette — `teal #00e2d9`, `ocean #1193d4`, `aqua #81ee8e`,
  `mint #2deab6`, `cyan #00d7f2`, `sky #00c9fd`, accent red `#ef494d`,
  dark navy `#1a264a`, ink `#292929`. Fonts: **Open Sans** (body) +
  **Libre Baskerville** (display serif) via Google Fonts.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/appmint-<n>/<w>/<h>`); icons → lucide geometry
  rendered by `Icon.astro` (static) or inlined SVG in islands; video
  button → styled play button (no handler in the reference); no assets
  copied.

Appmint lives in `apps/appmint` and uses shared components from
`packages/ui` (Button in the islands; Button/ButtonLink class sets
hand-merged into static markup with the real `tailwind-merge`).

**Naming (rule 5).** The app, package and demo host carry the original
name **Appmint**; the source design name appears only in this spec,
`TEMPLATES.md` and the commit text.

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token            | Value     | Evidence in the reference                                                                                                                                              |
| ---------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (measured) | `#00e2d9` | live sheet paints it ×63 — `background` on `.home-three .scrolltotop:hover`; style.css (61,367 B, sha256 dae5e47ef90a) · <https://preview.colorlib.com/theme/massive/> |

Measured from the live theme stylesheet in the React pipeline run (most
painted colour that paints a surface). The Astro port inherits the React
reference's token block verbatim.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Appmint", anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Appmint page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Appmint" and links to
  Home, Features, App, Video, Screenshot, Team, Pricing, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and
two buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Welcome To Appmint App
  Store."
- **AND** it SHALL show "Get App Now" and "Discover More" buttons

### Requirement: Features section

The system SHALL render a features section with a heading and four
feature tiles, each with an icon, a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "App Features"
- **AND** it SHALL show tiles titled "Premium Quality", "Chat with
  love", "3d Display", and "Rapidiously Monetize"
- **AND** it SHALL show a "Learn More" call to action

### Requirement: App split section

The system SHALL render an app split section with a heading and at
least three feature items beside a seeded preview image.

#### Scenario: App split content

- **GIVEN** the page is rendered
- **WHEN** the app split section is displayed
- **THEN** it SHALL contain a heading "All you want from app"
- **AND** it SHALL show items titled "Awesome Beauty Camera", "Live
  Chat Support", and "Retina Ready"

### Requirement: Video section

The system SHALL render a video section with a heading and a play
button.

#### Scenario: Video content

- **GIVEN** the page is rendered
- **WHEN** the video section is displayed
- **THEN** it SHALL contain a heading "Description With Video"
- **AND** it SHALL show a "Play The Video" control

### Requirement: Work section

The system SHALL render a how-it-works section with a heading and four
steps.

#### Scenario: Work content

- **GIVEN** the page is rendered
- **WHEN** the work section is displayed
- **THEN** it SHALL contain a heading "How it work"
- **AND** it SHALL show steps titled "Unique Design", "Data Analysis",
  "Temparature Test", and "Show Progress" with Step 1–4 badges

### Requirement: Screenshots section

The system SHALL render a screenshots section with a heading and a row
of app screenshots.

#### Scenario: Screenshots content

- **GIVEN** the page is rendered
- **WHEN** the screenshots section is displayed
- **THEN** it SHALL contain a heading "Awesome Screenshot"
- **AND** it SHALL show four screenshot images

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and
client quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What's say our Clients"
- **AND** it SHALL show quotes from "Sofiya Rahman" and "Jason Doe"

### Requirement: Download section

The system SHALL render a download section with a heading and app store
buttons.

#### Scenario: Download content

- **GIVEN** the page is rendered
- **WHEN** the download section is displayed
- **THEN** it SHALL contain a heading "Get Download Appmint app !"
- **AND** it SHALL show "Download From Google Play" and "Download On
  The App Store" buttons

### Requirement: Team section

The system SHALL render a team section with a heading and team member
cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL contain a heading "Our Expert Team"
- **AND** it SHALL show four team member cards with names and roles

### Requirement: Pricing section

The system SHALL render a pricing section with a heading and four
pricing plans.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Pricing Table"
- **AND** it SHALL show plans titled "Basic", "Premium", "Standard",
  and "Business" with prices $9 / $19 / $14 / $49 per month
- **AND** the Premium plan SHALL carry the "Most Popular" badge

### Requirement: Blog section

The system SHALL render a blog section with a heading and three post
cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "From Blog"
- **AND** it SHALL show three post cards with titles

### Requirement: Contact section

The system SHALL render a contact section with a heading, a contact
form island, and info cards.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Get In Touch"
- **AND** the form SHALL have name, email, and message fields
- **AND** it SHALL show Visit Us / Call Us / Email Us / Follow Us cards

#### Scenario: Form submit does not navigate

- **GIVEN** the contact form island is mounted
- **WHEN** the user fills every required field and submits
- **THEN** the submit SHALL be prevented (no navigation — the demo has
  no backend)
- **AND** the entered values SHALL remain in the fields

### Requirement: Footer

The system SHALL render a footer with link columns, social links, a
copyright line, and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show About / Explore / Resources / Contact columns
- **AND** it SHALL show a `Copyright © <year> Appmint. All rights
reserved.` line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner,
main, and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Appmint page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be in the banner landmark, all sections in
  the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Appmint — App Landing Template"

### Requirement: Island budget

Interactive behaviour SHALL ship as React islands only where the design
genuinely needs it; everything else SHALL be static `.astro` markup.
This app's budget is **exactly two islands**:

1. `Navbar` (`client:load`) — the dark-mode flip (`.dark` on `<html>`),
   which needs client state.
2. `ContactForm` (`client:load`) — submit prevented so the demo never
   navigates.

#### Scenario: Island count

- **GIVEN** `dist/index.html` is built
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly two `<astro-island` elements, both
  `client="load"`
- **AND** every other section SHALL ship as static markup

### Requirement: Static verification strategy

`.astro` files cannot be instrumented by the coverage provider, so
page-level correctness SHALL be verified by (a) `astro check` clean and
(b) a build-output test asserting the exported `dist/index.html`
contains the required sections, tokens, fonts, and the Component Dock
footer link. Island `.tsx` files are covered at 100 % by their unit
tests.

#### Scenario: Build-output assertions

- **GIVEN** `npm run build` has produced `dist/`
- **WHEN** `src/build-output.test.ts` runs
- **THEN** it SHALL assert the title, landmarks, every section heading,
  the seeded image URLs, the teal/navy/ink tokens in the built CSS, and
  exactly two islands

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

### Requirement: No source-site references in the application

The application SHALL NOT carry the source design's provenance: no file
under `apps/appmint/` may contain the source site's name (in any
casing), its domain/URL, or the source template's original name — code,
comments, CSS, markup, metadata and filenames included. Provenance
lives only in this spec, `TEMPLATES.md` and the commit text; where the
source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/appmint/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Appmint" + Home / Features / App / Video / Screenshot / Team / Pricing / Contact + dark-mode toggle
- [x] Hero section — level-1 heading "Welcome To Appmint App Store." + Get App Now / Discover More
- [x] Features section — heading "App Features", four tiles, Learn More
- [x] App split section — heading "All you want from app" + three items
- [x] Video section — heading "Description With Video" + Play The Video
- [x] Work section — heading "How it work" + four steps with Step badges
- [x] Screenshots section — heading "Awesome Screenshot" + four shots
- [x] Testimonials section — heading "What's say our Clients" + two quotes
- [x] Download section — heading "Get Download Appmint app !" + both store buttons
- [x] Team section — heading "Our Expert Team" + four members
- [x] Pricing section — heading "Pricing Table" + four plans + Most Popular badge
- [x] Blog section — heading "From Blog" + three cards
- [x] Contact section — heading "Get In Touch" + form island + four info cards
- [x] Footer — link columns, socials, copyright line, Component Dock credit
- [x] Page composition — banner/main/contentinfo landmarks + title "Appmint — App Landing Template"
- [x] Island budget — exactly two `client:load` islands (Navbar, ContactForm); everything else static `.astro`
