# Template: Soar (Domain & Hosting Landing Page)

## Purpose

Soar is a single-page domain/hosting landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Raptor" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with exactly four React islands for behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Raptor" — Free Bootstrap 4 domain & hosting
  template (source: https://colorlib.com/wp/template/raptor/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/soar` (sections ported copy-for-copy).
  The live preview `https://preview.colorlib.com/theme/raptor/` and the
  TEMPLATES.md screenshot (`raptor-free-template.jpg`) are the secondary
  visual references.
- **Section order (1:1):** Navbar (Home, Domain, Pricing, Contact +
  "Get started") → Hero ("Design. Development. Hosting." + blurb +
  Get started / Get domain on a teal→green diagonal gradient) → Domain
  search ("Domains — Get A Domain Name — With FREE Email, DNS, Theft
  Protection, and other features" + search form + TLD prices **.com
  $9.75, .net $9.90, .biz $8.95, .me $7.95**) → Services ("Why choose
  us" — 100% Uptime Guarantee, Safe and Secured, Our Dedicated Support)
  → Pricing ("Our Best Pricing" — Free $0, Startup $19, Premium $49
  featured, Pro $99) → Fun facts ("Some fun facts" — 10,000+ CMS
  Installation, 200+ Awards Won, 75,000+ Registered Domains, 100,000+
  Satisfied Customers) → Testimonials ("Our satisfied customer says" +
  Dennis Green, Marketing Manager) → How it works (tabs: Next gen VPS /
  Performance / Effectiveness + panel copy) → Newsletter ("Subscribe to
  our Newsletter" + email form) → Blog (3 cards, "August 12, 2018 ·
  Admin · 3") → Footer (brand + socials / Quick Links / Useful Links /
  Contact Information + copyright).
- **Design tokens extracted from the reference stylesheet (carried over
  from the React port):**
  - Primary **teal `#2ebdc4`** with **green `#68e5b2`** accent; hero and
    fun-facts bands use `linear-gradient(135deg, #2ebdc4, #68e5b2)`.
  - Light-blue `#78d5ef` buttons; green `#22d47b` domain-search CTA;
    dark text `#3a4348`.
  - Service icon tints: `bg-primary-50 text-primary-400`,
    `#e1faee`/accent-600, `#e8f8fb`/skyblue.
  - Fonts: **"Poppins"** (body) + **"Work Sans"** (display), Google
    Fonts.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/soar-<n>/<w>/<h>`); icons → lucide geometry
  inlined as SVG; forms prevent default (no backend); no assets copied.
- **Astro port:** the React pipeline's `apps/soar` is the primary
  reference. Four React islands ship — `Navbar` (dark-mode flip),
  `DomainSearchForm` (controlled input cleared on submit),
  `HowItWorksTabs` (tablist + tabpanel state), `NewsletterForm`
  (controlled email cleared on submit) — each a genuine behaviour static
  markup cannot provide. Every other band is static `.astro` markup with
  the shared `ButtonLink`/`Card` class sets hand-merged with the real
  `tailwind-merge`.

Soar lives in `apps/soar` and imports shared design tokens from
`packages/ui` (`tokens.css`); its Navbar island uses the shared
`ButtonLink`, the other islands render plain markup.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Soar",
anchor links to the page's sections, a "Get started" button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Soar page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Soar" and links to Home, Domain, Pricing, and Contact
- **AND** the navbar SHALL show a "Get started" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline and two
buttons over the teal→green gradient.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Design. Development. Hosting."
- **AND** it SHALL show "Get started" and "Get domain" buttons

### Requirement: Domain search section

The system SHALL render a domain search section with a heading, a search
form, and a list of domain extensions with prices.

#### Scenario: Domain search content

- **GIVEN** the page is rendered
- **WHEN** the domain search section is displayed
- **THEN** it SHALL contain a heading "Get A Domain Name"
- **AND** it SHALL show a search form and prices for .com, .net, .biz, and .me extensions

#### Scenario: Domain search submit

- **GIVEN** the domain search form is displayed
- **WHEN** the user submits a domain query
- **THEN** the form SHALL prevent the default submission (no backend) and clear the input

### Requirement: Services section

The system SHALL render a services section with a heading and three
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Why choose us"
- **AND** it SHALL show cards titled "100% Uptime Guarantee", "Safe and Secured", and "Our Dedicated Support"

### Requirement: Pricing section

The system SHALL render a pricing section with a heading and four plans,
each with a price and a "Get Started" button.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Our Best Pricing"
- **AND** it SHALL show plans "Free" ($0), "Startup" ($19), "Premium" ($49), and "Pro" ($99)
- **AND** each plan SHALL have a "Get Started" button

### Requirement: Fun facts section

The system SHALL render a fun facts section with a heading and four
counter stats.

#### Scenario: Fun facts content

- **GIVEN** the page is rendered
- **WHEN** the fun facts section is displayed
- **THEN** it SHALL contain a heading "Some fun facts"
- **AND** it SHALL show stats for "CMS Installation", "Awards Won", "Registered Domains", and "Satisfied Customers"

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading, a quote,
and an author.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Our satisfied customer says"
- **AND** it SHALL show a quote and the author "Dennis Green" with role "Marketing Manager"

### Requirement: How it works section

The system SHALL render a "How it works" section with a tab list and a
feature description.

#### Scenario: How it works content

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL contain a heading "How it works"
- **AND** it SHALL show tabs "Next gen VPS", "Performance", and "Effectiveness"

#### Scenario: Tab switching

- **GIVEN** the how-it-works tabs are displayed
- **WHEN** the user activates the "Performance" tab
- **THEN** the active tab SHALL change and the description SHALL update

### Requirement: Newsletter section

The system SHALL render a newsletter section with a heading, a blurb,
and an email form.

#### Scenario: Newsletter content

- **GIVEN** the page is rendered
- **WHEN** the newsletter section is displayed
- **THEN** it SHALL contain a heading "Subscribe to our Newsletter"
- **AND** it SHALL show an email input and a subscribe button

#### Scenario: Newsletter submit

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an email address
- **THEN** the form SHALL prevent the default submission and clear the input

### Requirement: Blog section

The system SHALL render a blog section with a heading and three blog
cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Recent Blog"
- **AND** it SHALL show three cards, each with a date, author, comments count, and a title

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Soar page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Soar — Domain & Hosting Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (README binding rule 5). The credit is chrome, not
source content: it SHALL NOT change the footer's own layout or copy
beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/soar/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/soar/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Soar", links Home / Domain / Pricing / Contact, "Get started" button, dark-mode toggle (island test)
- [x] Dark mode toggle — the `.dark` class toggles on the document root (island test)
- [x] Hero section — level-1 heading "Design. Development. Hosting." with "Get started" and "Get domain" buttons (build-output test)
- [x] Domain search section — heading "Get A Domain Name", form, TLD prices .com / .net / .biz / .me (build-output test)
- [x] Domain search submit — prevents default and clears the input (island test)
- [x] Services section — heading "Why choose us" and three titled cards with tinted icons (build-output test)
- [x] Pricing section — heading "Our Best Pricing" and four plans with "Get Started" buttons (build-output test)
- [x] Fun facts section — heading "Some fun facts" and four stats (build-output test)
- [x] Testimonials section — heading "Our satisfied customer says", quote, Dennis Green / Marketing Manager (build-output test)
- [x] How it works section — heading "How it works" and three tabs (build-output test)
- [x] Tab switching — activating "Performance" changes the active tab and the panel copy (island test)
- [x] Newsletter section — heading "Subscribe to our Newsletter", email input and subscribe button (build-output test)
- [x] Newsletter submit — prevents default and clears the input (island test)
- [x] Blog section — heading "Recent Blog" and three cards with date / author / comments (build-output test)
- [x] Footer — link columns, socials (GitHub / X / LinkedIn) and copyright line (build-output test)
- [x] Page islands — `dist/index.html` ships exactly four `<astro-island client="load">` (Navbar, DomainSearchForm, HowItWorksTabs, NewsletterForm) (build-output test)
- [x] Page composition — banner / main / contentinfo landmarks and the document title "Soar — Domain & Hosting Template" (build-output test)
