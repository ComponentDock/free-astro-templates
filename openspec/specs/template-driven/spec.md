# Template: Driven (App Landing Page)

## Purpose

Driven is a single-page app/digital-marketing landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Sasu" website template design (see TEMPLATES.md), built under a
DIFFERENT name ("Driven") with the monorepo stack: Astro (static output) +
Tailwind CSS 4 + TypeScript, with exactly two React islands for behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Sasu" — app / digital marketing landing page
  (source: https://colorlib.com/wp/template/sasu/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/driven` (sections ported copy-for-copy).
  The live preview `https://preview.colorlib.com/theme/sasu/` and the
  TEMPLATES.md screenshot (`sasu-free-template.jpg`) are the secondary
  visual references.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky): logo "Driven" + Home, Features, Pricing, Contact
     links, "Get started" pill → `#pricing`, dark-mode toggle.
  2. Hero (`#home`): h1 "Drive More Customers Through Digital" — blurb +
     **Get Started / Sign up for free** + banner image (right, seeded
     placeholder).
  3. Feature tiles (`#features`): left — **A Volunteer** ×3 (HeartHandshake
     icon + title + blurb); right — "Featured" heading + blurb + **50k
     Total Volunteers / 100k Successful Missions** stats + **Learn More**
     link.
  4. About split: h2 "Right people at the Right time." — blurb + **Get
     Started / Sign Up Free** + about image (right).
  5. Who can use: h2 "Who can use Driven?" + blurb + **A Volunteer** ×3
     cards (Users / Briefcase / GraduationCap icons).
  6. Mobile split: h2 "Easy to Use Mobile Application" — blurb + **Get
     Started / Sign Up Free** + phone image (left, ordered first on
     mobile).
  7. Pricing (`#pricing`): h2 "Simple Pricing" + blurb + three **Business**
     plans ($50.00 / $60.00 / $80.00 per mo; 2GB Bandwidth, Two Account,
     15GB Storage, Sale After Service, 3 Host Domain, 24/7 Support) +
     **Choose Plan** buttons.
  8. CTA: h2 "Very Useful & Friendly" — blurb + **Get Started / Sign up
     for free** on the lavender band.
  9. Footer (`#contact`): About Us blurb + socials (GitHub / X /
     LinkedIn); Contact Info (Address / Phone / Email); Important Link
     (Search Domain, My Account, Shopping Cart, Our Shop, Support);
     Newsletter (blurb + email input + Subscribe button); copyright line;
     Component Dock credit.
- **Design tokens (carried over from the React port's `index.css`):**
  - Primary **blue `#0ab6ff`** (accents, links, focus rings) with a full
    50–900 ramp; accent `#57ddff` for the button gradient
    (`from-primary-500 to-accent-400`).
  - Light section backgrounds `mist #f9f9ff` (features / who-can-use /
    pricing) and `lavender #f0e9ff` (CTA); muted text `smoke #7f7f7f`;
    dark ink `#1a1a1a`.
  - Fonts: **"Poppins"** (headings/display) + **"Roboto"** (body) via
    Google Fonts `<link>`.
- **Copy fixes (paraphrase allowed):** "100k Successed Mission" →
  "100k Successful Missions"; "Choose Plane" → "Choose Plan"; "sing up
  free" → "Sign Up Free"; "Very useful Friendly" → "Very Useful &
  Friendly"; "Bsngladesh" → "Bangladesh"; product name in copy ("Who can
  use Sasu?") → "Who can use Driven?".
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/driven-<n>/<w>/<h>`); icons → lucide geometry
  inlined as SVG; forms prevent default (no backend); footer email →
  `info@driven.dev`; no assets copied.
- **Astro port:** the React pipeline's `apps/driven` is the primary
  reference. Two React islands ship — `Navbar` (dark-mode flip) and
  `NewsletterForm` (controlled email cleared on submit) — each a genuine
  behaviour static markup cannot provide. Every other band is static
  `.astro` markup; the static button class sets are the shared
  `ButtonLink` classes resolved with the real `tailwind-merge` (exactly
  what the React `cn()` produces), and the Navbar island imports the
  shared `ButtonLink` so its pill merges at runtime like the reference.

Driven lives in `apps/driven` and imports shared design tokens from
`packages/ui` (`tokens.css`); its Navbar island uses the shared
`ButtonLink`, the other island renders plain markup.

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                      |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#0ab6ff` | live sheet paints it ×60 — `border` on `.btn_2:hover`; style.css (151,019 B, sha256 d1073e3132a6) · <https://preview.colorlib.com/theme/sasu/> |

Recorded so the palette is machine-readable: the prep already states this colour in its design notes, and this row carries the same value with the live-sheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Driven",
anchor links to the page's sections, and a dark-mode toggle button. The
navbar SHALL be a React island (it owns state).

#### Scenario: Navbar content

- **GIVEN** the Driven page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Driven" and links to Home, Features, Pricing, and Contact
- **AND** the navbar SHALL show a "Get started" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, two
buttons, and a placeholder banner image.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Drive More Customers Through Digital"
- **AND** it SHALL show "Get Started" and "Sign up for free" buttons
- **AND** it SHALL show a seeded placeholder banner image

### Requirement: Feature tiles section

The system SHALL render a feature tiles section with three "A Volunteer"
tiles, a featured split with two stats, and a "Learn More" link.

#### Scenario: Feature tiles content

- **GIVEN** the page is rendered
- **WHEN** the feature tiles section is displayed
- **THEN** it SHALL show three "A Volunteer" tiles with titles and blurbs

#### Scenario: Featured split content

- **GIVEN** the featured split is displayed
- **WHEN** the section is inspected
- **THEN** it SHALL show the stats "50k Total Volunteers" and "100k Successful Missions"
- **AND** it SHALL show a "Learn More" link

### Requirement: About split section

The system SHALL render a split section with the heading "Right people at
the Right time." and two buttons.

#### Scenario: About split content

- **GIVEN** the page is rendered
- **WHEN** the about split is displayed
- **THEN** it SHALL contain the heading "Right people at the Right time."
- **AND** it SHALL show "Get Started" and "Sign Up Free" buttons

### Requirement: Who can use section

The system SHALL render a "Who can use Driven?" section with three cards.

#### Scenario: Who can use content

- **GIVEN** the page is rendered
- **WHEN** the who-can-use section is displayed
- **THEN** it SHALL contain the heading "Who can use Driven?"
- **AND** it SHALL show three cards with titles and blurbs

### Requirement: Mobile split section

The system SHALL render a split section with the heading "Easy to Use
Mobile Application" and two buttons.

#### Scenario: Mobile split content

- **GIVEN** the page is rendered
- **WHEN** the mobile split is displayed
- **THEN** it SHALL contain the heading "Easy to Use Mobile Application"
- **AND** it SHALL show "Get Started" and "Sign Up Free" buttons

### Requirement: Pricing section

The system SHALL render a pricing section with a heading, a blurb, and
three plans with prices and purchase buttons.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show three plans priced $50.00, $60.00, and $80.00 per month
- **AND** each plan SHALL list its six features and show a "Choose Plan" button

### Requirement: CTA section

The system SHALL render a call-to-action section with a heading, a
blurb, and two buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain the heading "Very Useful & Friendly"
- **AND** it SHALL show "Get Started" and "Sign up for free" buttons

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form
island, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show "About Us", "Contact Info", "Important Link", and "Newsletter" columns
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a copyright line

#### Scenario: Newsletter submit

- **GIVEN** the newsletter form island is displayed
- **WHEN** the user submits an email address
- **THEN** the form SHALL prevent the default submission (no backend), clear the input, and not navigate

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Driven page is built
- **WHEN** the build completes
- **THEN** the exported HTML SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Driven — App Landing Template"

### Requirement: Island budget

The system SHALL ship exactly two React islands — `Navbar` and
`NewsletterForm`, both `client:load` — and SHALL render every other band
as static `.astro` markup. `.astro` files are excluded from coverage (the
provider cannot instrument them) and are verified instead by
`npx astro check` and by the build-output test asserting the exported
HTML.

#### Scenario: Island count

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** there SHALL be exactly two, both with `client="load"`
- **AND** the static sections SHALL ship as plain HTML

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/driven/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/driven/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Driven" and links to Home, Features, Pricing, and Contact
- [x] Dark mode toggle — the `.dark` class SHALL toggle on the document root
- [x] Hero section — it SHALL contain a level-1 heading "Drive More Customers Through Digital"
- [x] Feature tiles section — it SHALL show three "A Volunteer" tiles with titles and blurbs
- [x] About split section — it SHALL contain the heading "Right people at the Right time."
- [x] Who can use section — it SHALL contain the heading "Who can use Driven?"
- [x] Mobile split section — it SHALL contain the heading "Easy to Use Mobile Application"
- [x] Pricing section — it SHALL show three plans priced $50.00, $60.00, and $80.00 per month
- [x] CTA section — it SHALL contain the heading "Very Useful & Friendly"
- [x] Footer — it SHALL show "About Us", "Contact Info", "Important Link", and "Newsletter" columns
- [x] Newsletter submit — the island SHALL clear the input without navigating
- [x] Page composition — Navbar in banner, sections in main, footer in contentinfo, title "Driven — App Landing Template"
- [x] Island budget — exactly two `client="load"` islands; static sections ship as plain HTML
