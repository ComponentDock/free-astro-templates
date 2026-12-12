# Template: Flowly (App Landing Page)

## Purpose

Flowly is a multi-section app landing page template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Appco" design (see TEMPLATES.md), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with
React islands only where the design genuinely has behaviour. The app ships
as **Flowly** (`apps/flowly`) — an original app-landing name; the source
design's own name is never reused as the app folder, package or brand
(binding rule: new name per template).

The original design is a purple app-promo landing page: hero with a "Get
things done with Flowly" headline, four feature cards, three service
blocks, a video/demo strip, a three-tier pricing table, testimonials, an
FAQ, a download CTA, an integrations strip, metrics, and a multi-column
footer. Flowly follows the same structure and adds the repo's standard
dark-mode toggle and accessible patterns. All imagery is recreated with
seeded placeholder images (no assets copied).

## Design reference (replication findings)

- **Original:** "Appco" — free app landing page template (source link kept
  in TEMPLATES.md).
- **Primary reference for this port:** the React pipeline's finished app
  (`free-react-templates/apps/flowly`), ported section-for-section into
  `.astro` components + React islands.
- **Secondary reference:** live preview
  `https://preview.colorlib.com/theme/appco/` + the screenshot in
  TEMPLATES.md.
- **Structure (1:1, section order, as implemented in the React reference):**
  1. Navbar — brand "Flowly", links Features / Services / Pricing / FAQ /
     Contact, "Download" button + dark-mode toggle.
  2. Hero (`#home`) — eyebrow "Powerful app for better productivity", h1
     "Get things done with Flowly", supporting copy, "Download" +
     "Watch Demo" buttons, seeded app photo with an "App Store & Google
     Play" badge (Apple glyph).
  3. Features (`#features`, paper band) — h2 "Some of the best features Of
     Our App!"; four cards: Easy to Costomize (Sliders), Extreme Security
     (ShieldCheck), Customer Support (Headset), Creative Design (Palette).
  4. Services (`#services`, lavender band) — h2 "How Can We Help Your with
     Flowly!"; three blocks: Easily Manage (Workflow), Get Payments Easily
     (CreditCard), Quick Messaging (MessageSquare) — purple icon circles.
  5. Video demo (`#video`) — h2 "See Flowly in Action", labelled play
     button, three seeded screenshots.
  6. Pricing (`#pricing`, paper band) — h2 "Choose Your Very Best Pricing
     Plan."; three plans $9 / $29 / $99 per month with "Get Started"
     buttons (Pro featured on purple).
  7. Testimonials (`#testimonials`) — h2 "What Our Customers Have to
     Say"; Sarah Johnson, Michael Chen, Emily Rodriguez, David Kim with
     Quote glyph + 5 stars each.
  8. FAQ (`#faq`, paper band) — h2 "Frequently Asked Questions"; six
     questions (How do I get started with Flowly?, Is there a free trial
     available?, Can I switch between plans?, Is my data secure?, What
     payment methods do you accept?, How can I contact support?).
  9. Download CTA (`#download`, purple→pink gradient) — h2 "Our App
     Available For Any Device Download now" + Download App / Watch Demo
     buttons.
  10. Integrations (`#integrations`) — h2 "Integrates With Your Favorite
      Tools"; tool chips Slack / Trello / Dropbox / GitHub / Figma /
      Notion.
  11. Metrics (`#metrics`, lavender band) — h2 "Say Hello To The
      Collaboration Hub."; stats 50K+ / 250K+ / 4.9 / 120+.
  12. Footer (`#contact`, gray-950) — brand "Flowly" + blurb, Quick Links
      / Support columns, Newsletter form, copyright bar, social links
      (GitHub / X / LinkedIn inline SVG), Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Brand: **#8f1bdc** purple — the app redeclares the whole
    `--color-primary-50…900` scale in its `@theme` AFTER the shared
    `tokens.css` import (same names, later definition wins; the shared
    Button/ButtonLink primary variant is recolored purple).
  - Pink accent **#f9218d** (`--color-accent` — secondary highlights,
    gradient end, stars).
  - Headings **#222222** (`--color-ink`), **#415094** (`--color-navy`);
    muted **#999999** (`--color-muted`), **#828bb2** (`--color-mist`);
    light bands **#f9f9ff** (`--color-paper`) and **#f0e9ff**
    (`--color-lavender`).
  - Fonts: **"Poppins"** (body) + **"Nunito"** (display) via Google
    Fonts.
  - Buttons: filled purple `btn` (rounded-full pills).
- **Recreation decisions:** sections recreated as static `.astro`
  components with Tailwind tokens; placeholder images via
  `https://picsum.photos/seed/flowly-<n>/<w>/<h>`; icons as inline SVG
  geometries extracted from the reference repo's lucide-react icon modules
  (Apple, Play, Sliders, ShieldCheck, Headset, Palette, Workflow,
  CreditCard, MessageSquare, Quote, Star, ChevronDown, Send) — no icon
  package dependency; social icons inline SVG; **exactly three React
  islands** (`client:load`): `ThemeToggle` (the repo-standard dark-mode
  toggle in the navbar), `FaqAccordion` (single-open expand/collapse state
  across six questions) and `NewsletterForm` (the footer's controlled
  newsletter signup); the Video section's play button has no behaviour in
  the design, so it stays static; everything else ships zero JS.

Flowly lives in `apps/flowly` and uses shared components from
`packages/ui` (Button, cn) plus the shared `tokens.css`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar with the site name "Flowly",
links to the main sections, a "Download" button, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Flowly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Flowly" and links to the main sections
- **AND** the navbar SHALL show a "Download" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a hero section with the headline "Get things done
with Flowly", supporting copy, and download CTA buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL contain a level-1 heading matching "Get things done with Flowly"
- **AND** it SHALL show a supporting paragraph and download CTA buttons

### Requirement: Features section

The system SHALL render a features section titled "Some of the best
features Of Our App!" with four cards: Easy to Costomize, Extreme
Security, Customer Support, and Creative Design.

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show the heading "Some of the best features Of Our App!"
- **AND** it SHALL show the four feature cards, each with an icon, title, and copy

### Requirement: Services section

The system SHALL render a services section titled "How Can We Help Your
with Flowly!" with three blocks: Easily Manage, Get Payments Easily, and
Quick Messaging.

#### Scenario: Service blocks

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "How Can We Help Your with Flowly!"
- **AND** it SHALL show the three service blocks with titles

### Requirement: Video/demo section

The system SHALL render a video demo section titled "See Flowly in
Action" with a play button and a screenshot gallery.

#### Scenario: Demo content

- **GIVEN** the page is rendered
- **WHEN** the video demo section is displayed
- **THEN** it SHALL show the heading "See Flowly in Action"
- **AND** it SHALL show a play button and app screenshots

### Requirement: Pricing section

The system SHALL render a pricing section titled "Choose Your Very Best
Pricing Plan." with three plans at $9/month, $29/month, and $99/month.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Choose Your Very Best Pricing Plan."
- **AND** it SHALL show the three plans with their prices and "Get Started" buttons

### Requirement: Testimonials section

The system SHALL render a "What Our Customers Have to Say" section with at
least two testimonial cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "What Our Customers Have to Say"
- **AND** it SHALL show at least two testimonial cards with quotes and names

### Requirement: FAQ section

The system SHALL render a "Frequently Asked Questions" section with six
question items in a single-open accordion.

#### Scenario: FAQ items

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show the heading "Frequently Asked Questions"
- **AND** it SHALL show six question items with answers

#### Scenario: Accordion behaviour

- **GIVEN** the FAQ accordion is displayed
- **WHEN** the visitor activates a question
- **THEN** that question SHALL expand (`aria-expanded="true"`) and reveal its answer
- **AND** opening another question SHALL collapse the previously open one (single-open)
- **AND** re-activating the open question SHALL collapse it

### Requirement: Download CTA section

The system SHALL render a download CTA section with the heading "Our App
Available For Any Device Download now" and download buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the download CTA section is displayed
- **THEN** it SHALL show the heading "Our App Available For Any Device Download now"
- **AND** it SHALL show a "Download App" button

### Requirement: Integrations section

The system SHALL render an integrations section titled "Integrates With
Your Favorite Tools" with a grid of tool chips.

#### Scenario: Integration chips

- **GIVEN** the page is rendered
- **WHEN** the integrations section is displayed
- **THEN** it SHALL show the heading "Integrates With Your Favorite Tools"
- **AND** it SHALL show chips for Slack, Trello, Dropbox, GitHub, Figma, and Notion

### Requirement: Metrics section

The system SHALL render a metrics section titled "Say Hello To The
Collaboration Hub." with at least four stats.

#### Scenario: Metric stats

- **GIVEN** the page is rendered
- **WHEN** the metrics section is displayed
- **THEN** it SHALL show the heading "Say Hello To The Collaboration Hub."
- **AND** it SHALL show at least four stat counters

### Requirement: Footer

The system SHALL render a footer with an about blurb, link columns (Quick
Links, Support), a Newsletter signup, and social links.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show the site name "Flowly" and an about blurb
- **AND** it SHALL show link columns, a newsletter input, and social links

#### Scenario: Newsletter signup behaviour

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the visitor types an email and submits the form
- **THEN** the form SHALL prevent the default submission and clear the input
- **AND** the browser's native email validation SHALL apply (`type="email"`, `required`)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the page is loaded
- **WHEN** the document renders
- **THEN** the navbar SHALL sit in the banner landmark, the sections in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Flowly — App Landing Page Template"

### Requirement: React islands budget

The page SHALL ship React islands only where behaviour is required: exactly
three islands — the dark-mode toggle, the FAQ accordion, and the newsletter
form. Every other section SHALL be static `.astro` markup emitting no
client JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** the `<astro-island>` elements are counted
- **THEN** there SHALL be exactly three, all hydrated with `client="load"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (repo rule 5). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/flowly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/flowly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Flowly" and links to the main sections
- [x] Hero section — it SHALL contain a level-1 heading matching "Get things done with Flowly"
- [x] Features section — it SHALL show the heading "Some of the best features Of Our App!" with four cards
- [x] Services section — it SHALL show the heading "How Can We Help Your with Flowly!" with three blocks
- [x] Video/demo section — it SHALL show the heading "See Flowly in Action" with a play button and screenshots
- [x] Pricing section — it SHALL show the heading "Choose Your Very Best Pricing Plan." with $9/$29/$99 plans
- [x] Testimonials section — it SHALL show the heading "What Our Customers Have to Say"
- [x] FAQ section — six questions in a single-open accordion under "Frequently Asked Questions"
- [x] Download CTA section — it SHALL show the heading "Our App Available For Any Device Download now"
- [x] Integrations section — it SHALL show the heading "Integrates With Your Favorite Tools" with six tool chips
- [x] Metrics section — it SHALL show the heading "Say Hello To The Collaboration Hub." with four stats
- [x] Footer — it SHALL show the site name "Flowly", an about blurb, link columns, a newsletter signup and social links
- [x] Page composition — Navbar in banner, sections in main, Footer in contentinfo; title "Flowly — App Landing Page Template"
- [x] React islands budget — exactly three `<astro-island>` elements (dark-mode toggle + FAQ accordion + newsletter form), all `client="load"`
