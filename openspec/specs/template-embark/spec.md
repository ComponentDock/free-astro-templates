# Template: Embark (App Landing Page)

## Purpose

Embark is a single-page product landing template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib "Launch" entry in
TEMPLATES.md (App Landing Page category), built under a different name with
the monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript,
with React used only for interactive islands.

## Design reference (replication findings)

- **Original:** ColorLib "Launch" — product landing page template
  (source: https://colorlib.com/wp/template/launch/).
- **Live preview:** https://preview.colorlib.com/theme/launch/ (checked in
  the React pipeline run; the TEMPLATES.md screenshot
  `launch-free-template.jpeg` is the visual reference).
- **Primary port reference:** `/root/free-react-templates/apps/embark` —
  the finished React recreation of this same design (section-for-section
  copy, colors, fonts, responsive behavior) plus its spec under
  `openspec/specs/`. The Astro port mirrors that React app's rendered HTML;
  the headline carries the marketplace credit ("Promote Your Products with
  Component Dock") exactly as the React recreation ships it.
- **Section order (1:1 with the React reference):** Header island (sticky
  navbar "Embark." + Home / Features / Pricing / Testimonials / About /
  Contact + Sign in + dark toggle, with the auth modal owned by the same
  island) → Hero ("Promote Your Products with Component Dock" + blurb +
  See Features / Pricing buttons on a blue gradient) → Pricing (eyebrow
  "Digital Services", "Simple, Transparent Pricing", Monthly/Yearly toggle
  with "Save 20%", Starter $0 / Pro $29 "Most Popular" / Enterprise $99) →
  Features ("Advantage of using our products" + 4 cards: Grow Your
  Business, Build Products, Success Every Day, Bring Ideas to Life) →
  Testimonials ("Our Customers Feedback" + 3 quote cards) → About ("About
  Us" + "Our News" cards) → Contact ("Let's Start a Conversation" +
  First/Last name / Email / Message form + Visit Us / Call Us / Email Us /
  Follow Us cards) → Footer (About Embark. / Projects / Services / Contact
  columns + copyright).
- **Design tokens (measured from the reference stylesheet in the React
  run):** primary blue `#407BFF` (gradients to `#0d58ff`), dark navy
  `#16213e` (footer), text `#212529`, light bg `#f8f9fa`, font **Nunito**
  (Google Fonts 400/600/700/800).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/embark-<n>/<w>/<h>`); icons → lucide geometry
  (static bands through `Icon.astro`, islands inline the SVG paths); forms
  prevent default (no backend); no assets copied.

Embark lives in `apps/embark` and reuses the shared design tokens from
`packages/ui` (`tokens.css`) with the app's own blue `@theme` declared
afterwards (later `@theme` wins, so the shared indigo never leaks in — the
build test asserts that), plus the shared React `Button` / `ButtonLink` /
`cn` for the islands.

## Design tokens

The app's `@theme` (declared after the shared `tokens.css` import,
`static` so declared-but-unused steps ship):

| Token                    | Value                                                      | Role                                                                                   |
| ------------------------ | ---------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `--color-primary-50…900` | blue ramp (`500 #407bff`, `600 #1a60ff`, `700 #004af0`, …) | brand color — redeclared AFTER `tokens.css` so the shared indigo `#4f46e5` never ships |
| `--color-ink`            | `#212529`                                                  | body text on light surfaces                                                            |
| `--color-paper`          | `#f8f9fa`                                                  | light section background (Features, About, cards)                                      |
| `--color-navy`           | `#16213e`                                                  | footer background                                                                      |
| `--font-sans`            | `'Nunito', …`                                              | display/body font (Google Fonts `<link>` in `index.astro`)                             |

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Embark.",
anchor links to the page's sections, a "Sign in" button, and a dark-mode
toggle button. The "Sign in" button SHALL open the auth modal.

#### Scenario: Navbar content

- **GIVEN** the Embark page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Embark." and links to Home, Features, Pricing, Testimonials, About, and Contact
- **AND** the navbar SHALL show a "Sign in" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Opening the auth modal

- **GIVEN** the page is rendered
- **WHEN** the user presses "Sign in"
- **THEN** the auth modal SHALL open with a "Welcome Back" sign-in form

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and two
call-to-action buttons on a blue gradient background.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Promote Your Products with Component Dock"
- **AND** it SHALL show a supporting blurb, a "See Features" button linking to `#features`, and a "Pricing" button linking to `#pricing`

### Requirement: Pricing section

The system SHALL render a pricing section with a heading, a billing toggle,
and three plans.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Simple, Transparent Pricing"
- **AND** it SHALL show three plans (Starter, Pro, Enterprise) each with a price and a purchase button
- **AND** the Pro plan SHALL be marked "Most Popular"

#### Scenario: Billing toggle

- **GIVEN** the pricing section is displayed
- **WHEN** the user switches from Monthly to Yearly billing
- **THEN** the yearly prices SHALL be shown for each plan ($0 / $23 / $79)

### Requirement: Features section

The system SHALL render a features section with a heading and four feature
cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Advantage of using our products"
- **AND** it SHALL show four feature cards with titles such as "Grow Your Business" and "Build Products"

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and quote
cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Our Customers Feedback"
- **AND** it SHALL show quotes with author names and roles (e.g. James Anderson — Facebook, Product Lead)

### Requirement: About and news section

The system SHALL render an about section with an "About Us" heading and an
"Our News" list of news cards.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "About Us" and a heading "Our News"
- **AND** it SHALL show at least one news card with a title and a "Read more" link

### Requirement: Contact section

The system SHALL render a contact section with a message form and contact
info cards.

#### Scenario: Contact form

- **GIVEN** the page is rendered
- **WHEN** the user fills the contact form and presses "Send Message"
- **THEN** the form SHALL submit without navigating
- **AND** the contact info SHALL show Visit Us / Call Us / Email Us / Follow Us cards

### Requirement: Auth modal

The system SHALL render a sign-in/sign-up modal opened from the navbar.

#### Scenario: Sign-in form

- **GIVEN** the page is rendered
- **WHEN** the user opens the sign-in modal
- **THEN** it SHALL show a "Welcome Back" form with email and password fields, Continue with Google / GitHub buttons, and a submit button that does not navigate

#### Scenario: Sign-up form

- **GIVEN** the sign-in modal is open
- **WHEN** the user switches to the sign-up tab
- **THEN** it SHALL show a "Create Account" form with name, email, password, and confirm-password fields

#### Scenario: Closing the modal

- **GIVEN** the auth modal is open
- **WHEN** the user presses the close button or the backdrop
- **THEN** the modal SHALL close

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (About Embark., Projects, Services, Contact) and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Embark app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header island in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Embark — App Landing Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (README binding rules). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/embark/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/embark/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Island budget

Interactive behavior SHALL be shipped as React islands; everything else
SHALL be static `.astro` markup. The design has exactly three genuine
behaviors — the navbar/auth-modal pairing (the modal's open state lives
with the "Sign in" button that opens it, so both live in ONE island), the
pricing billing toggle, and the contact form submit — so the app SHALL
ship **exactly three** React islands (`Header`, `Pricing`, `ContactForm`),
all `client="load"`. Static bands (Hero, Features, Testimonials, About,
Contact shell, Footer, SocialLinks, Icon) SHALL ship zero client JS.

#### Scenario: Island count in the built output

- **GIVEN** `apps/embark` has been built
- **WHEN** `dist/index.html` is inspected
- **THEN** it SHALL contain exactly three `<astro-island` elements
- **AND** each SHALL be `client="load"`

### Requirement: Static page verification (Astro coverage exclusion)

`.astro` files cannot be instrumented by the coverage provider (documented
exclusion in README/docs). They SHALL instead be verified by (a) `astro
check` clean and (b) a build-output test asserting the exported HTML
contains the required sections, copy, seeded images, tokens, and the
Component Dock footer link. React island code SHALL still meet the 100 %
coverage thresholds.

#### Scenario: Build-output assertions

- **GIVEN** the app has been built
- **WHEN** `src/build-output.test.ts` runs against `dist/index.html`
- **THEN** it SHALL assert the title, landmarks, every section's heading and copy, the seeded placeholder images, the blue tokens in the built stylesheet, the absence of the shared indigo, the island count, and the footer credit

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Embark." and links to Home, Features, Pricing, Testimonials, About, and Contact, plus Sign in and the dark toggle
- [x] Hero section — level-1 heading "Promote Your Products with Component Dock" with See Features / Pricing buttons
- [x] Pricing section — heading "Simple, Transparent Pricing", three plans, Most Popular badge, Monthly/Yearly toggle with yearly prices
- [x] Features section — heading "Advantage of using our products" and four feature cards
- [x] Testimonials section — heading "Our Customers Feedback" and quote cards with authors
- [x] About and news section — "About Us" + "Our News" cards
- [x] Contact section — the form SHALL submit without navigating; info cards present
- [x] Auth modal — "Welcome Back" sign-in (Google/GitHub + email/password, no navigation) and "Create Account" sign-up tabs; closes via button and backdrop
- [x] Footer — link columns (Projects, Services, Contact) and a copyright line
- [x] Page composition — header island in banner, sections in main, footer in contentinfo; title "Embark — App Landing Template"
- [x] Island budget — exactly three React islands (`client="load"`), asserted in the build-output test
- [x] Static verification — `astro check` clean + build-output test covers the `.astro` bands; island code covered by unit tests at 100 %
