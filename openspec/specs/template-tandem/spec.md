# Template: Tandem (App Landing Page)

## Purpose

Tandem is a single-page app landing template in the **free-astro-templates**
monorepo. It is the Astro recreation of the same design the React pipeline
already shipped (`free-react-templates/apps/tandem`), under the same
assigned name `apps/tandem` so all three repos map to one template. The
React app is the primary reference: it is ported section-for-section into
static `.astro` components plus React islands only where the design
genuinely has behaviour.

The page argues one thing about a mobile app landing page — start your
amazing stuff, introduce the product with progress bars, show it twice as a
"Great Application Ever" split, list six features, let one customer praise
it, show three screenshots, explain the design approach, put it on both
stores, price it $0/$49/$99, answer three questions, and subscribe.

- **Source slug:** `appy` — provenance lives only in this spec,
  `TEMPLATES.md` and the commit text (binding rule: no source-site string
  anywhere under `apps/tandem/`).
- **New name:** `tandem` (apps/tandem, `@free-astro-templates/tandem`) —
  one lowercase word; two things working together, never the source name.
- **Category:** App Landing Page — the TEMPLATES.md row is `[~]`/`[x]`
  under the same entry the React repo uses.
- **Stack:** Astro (current major, `output: 'static'`, no server adapter) +
  Tailwind CSS 4 via `@tailwindcss/vite` + TypeScript strict + React islands
  (`@astrojs/react`, all `client:load`).

## Design reference (replication findings)

- **Primary reference:** `/root/free-react-templates/apps/tandem` — source
  and tests, ported component-for-component.
- **Secondary reference:** the live preview linked from TEMPLATES.md and
  the preview screenshot in TEMPLATES.md.
- **Structure (1:1, reference order):**
  1. Header — absolutely positioned over the hero gradient
     (`absolute inset-x-0 top-0 z-50`): brand "Tandem" (white,
     `border-l-4 border-white`), six anchors (`Home` `#home`, `About`
     `#about`, `Features` `#features`, `Pricing` `#pricing`, `FAQ` `#faq`,
     `Contact` `#contact`) hidden below `lg`, white pill `Sign Up`
     (`#contact`, `hidden lg:inline-flex`), dark-mode toggle disc.
  2. Hero (`#home`) — `primary-400 → primary-600` diagonal gradient, one
     `h1` "Start your amazing stuff through tandem.", the app blurb, a
     white pill `Download App` (`#download`), phone mockup (seeded picsum,
     `rounded-[2.5rem]`).
  3. About (`#about`, white) — h2 "About Tandem", blurb, and the
     `Our Progress` card with three static progress bars (`UI Design` 90 %,
     `Development` 80 %, `Marketing` 70 %; `role="progressbar"` with
     aria-valuemin/max/now).
  4. Split one (`bg-mist`) — seeded illustration left, h2 "Great
     Application Ever", blurb, primary pill `Learn More` (`#features`).
  5. Split two (`bg-night`) — h2 "Great Application Ever" (second
     occurrence), blurb, white pill `Learn More`, and a decorative play
     disc (`aria-label="Play the Tandem video"` — the reference's button
     carries no handler either, so it ships as static markup).
  6. Features (`#features`, `bg-primary-600` band) — kicker "Features",
     h2 "Powerful Features As Always", lede, six `bg-white/10` tiles with
     lucide icons: `Fast & Powerful` (Zap), `Easily Editable` (PenLine),
     `Cloud Storage` (Cloud), `Easy Notifications` (Bell),
     `Fully Responsive` (MonitorSmartphone), `Editable Layout` (Layout).
  7. Testimonials (`#review`, white) — kicker "Testimonials", lucide
     Quote glyph, h2 "Our Clients Love Us", blockquote, avatar (seeded
     picsum), `Ashekur Rahman` / `Art Director`.
  8. Screenshots (`#screenshot`, `from-[#482cbf] to-[#6ac6f0]` gradient) —
     kicker "Screenshots", h2 "Screenshot 01", three seeded phone screens
     (`grid-cols-2 lg:grid-cols-3`), white pill `Learn More`.
  9. Approach (`OurFeatures`, white) — kicker "Our Features", h2 "Our
     Approach to Design is Pretty Simple and Clear", three centred cards:
     `Easy Notifications`, `Fully Responsive`, `Editable Layout`.
  10. Download (`#download`, `bg-night`) — h2 "Download The App", blurb,
      two store buttons (`Available on App Store`, `Available on Play
Store`; dark tile, hover flips to `from-azure to-primary-600`).
  11. Pricing (`#pricing`, `bg-paper`) — kicker "Pricing Plan", h2 "Our
      Awesome Pricing Plan", three cards `Free $0`, `Medium $49`,
      `Business $99`; Free lists `Easy Installations`/`Unlimited
support`/`Free Forever`, the paid plans list `Unique Elements`
      instead; each ends in a full-width pill `Purchase` (`#contact`).
  12. FAQ (`#faq`, `bg-paper`) — kicker "FAQ", h2 "Frequently Asked
      Questions", then the accordion island (three questions, one open at
      a time, chevron rotates).
  13. Footer (`#contact`, `bg-night`) — link columns `About` (Manage
      Team, Digital Agency, Creative Agency), `Solutions` (Marketing,
      Analytics, Commerce), `Company` (Careers, Press, Contact), the
      `Subscribe for More Features` column (subscribe island + GitHub /
      X / LinkedIn social tiles), the copyright line, and the marketplace
      credit linking `https://www.componentdock.com/` labelled
      `Component Dock`.
- **Design tokens (from the React port's reference stylesheet):**
  - Brand `primary` = blue ramp, **`600 #5e88fc`** (buttons, headings,
    prices, accents) — `50 #eef2ff` … `400 #7a99fa` (hero gradient start),
    `700 #4a6de8` (hovers). Redeclared in the app's `@theme` **after** the
    shared `tokens.css` import (later `@theme` wins) — the build test
    asserts the shared indigo `#4f46e5` is absent.
  - Accent `azure #768ede` (store-button hover gradient start, social
    hover), `ink #434345` (headings), `night #2b2b3d` (dark bands),
    `paper #f5f6ff`, `mist #f2f3fc`, `muted #8790af`.
  - Class-based dark mode (`@custom-variant dark`) — the toggle island
    owns the `.dark` flip; bands carry `dark:` variants exactly as the
    React reference does.
  - Font: **Open Sans** 400–800 via Google Fonts `<link>` (display +
    body).
- **Imagery:** seeded placeholders only —
  `https://picsum.photos/seed/tandem-<slot>/<w>/<h>` (phone mockup, split
  illustration, three screenshots, customer avatar). Icons are lucide
  geometries (extracted from the reference repo's `lucide-react`)
  rendered inline through `Icon.astro`; no asset is copied.

## React islands budget (the interactivity policy)

The page SHALL ship static `.astro` markup for every band that is pure
content, and **exactly three React islands**, both hydrated with
`client="load"`:

| #   | island          | why behaviour is required                                |
| --- | --------------- | -------------------------------------------------------- |
| 1   | `ThemeToggle`   | flips the `.dark` class on `<html>` and swaps Moon/Sun   |
| 2   | `FaqAccordion`  | expand/collapse + one-open-at-a-time state per question  |
| 3   | `SubscribeForm` | clears the email field on submit without navigating away |

Static-only (zero JS): header shell, hero, about + progress bars, both
split sections, features band, testimonial, screenshots, approach cards,
download band + store tiles, pricing cards, FAQ heading, footer shell +
social tiles.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Tandem",
anchor links to the page's sections, a "Sign Up" button, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Tandem page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Tandem" and links to Home, About, Features, Pricing, FAQ, and Contact
- **AND** the navbar SHALL show a "Sign Up" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, a
phone mockup illustration, and a download button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Start your amazing stuff through tandem."
- **AND** it SHALL show a supporting blurb and a "Download App" button

### Requirement: About section

The system SHALL render an about section with the heading "About Tandem",
a blurb, and progress indicators.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "About Tandem" and a blurb
- **AND** it SHALL show progress indicators labeled "Our Progress"

### Requirement: Split sections

The system SHALL render two split sections with the heading "Great
Application Ever", each with a blurb and a "Learn More" button.

#### Scenario: Split content

- **GIVEN** the page is rendered
- **WHEN** a split section is displayed
- **THEN** it SHALL contain a heading "Great Application Ever"
- **AND** it SHALL show a blurb and a "Learn More" button

### Requirement: Features section

The system SHALL render a features section with a heading and six feature
tiles, each with an icon, a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Powerful Features As Always"
- **AND** it SHALL show tiles titled "Fast & Powerful", "Easily Editable", "Cloud Storage", "Easy Notifications", "Fully Responsive", and "Editable Layout"

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading, a quote, and
a reviewer.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Our Clients Love Us"
- **AND** it SHALL show a quote from "Ashekur Rahman", Art Director

### Requirement: Screenshots section

The system SHALL render a screenshots section with a heading and a row of
screenshot placeholder images.

#### Scenario: Screenshots content

- **GIVEN** the page is rendered
- **WHEN** the screenshots section is displayed
- **THEN** it SHALL contain a heading "Screenshot 01"
- **AND** it SHALL show at least three screenshot placeholder images and a "Learn More" button

### Requirement: Download section

The system SHALL render a download section with a heading, a blurb, and two
store buttons.

#### Scenario: Download content

- **GIVEN** the page is rendered
- **WHEN** the download section is displayed
- **THEN** it SHALL contain a heading "Download The App" and a blurb
- **AND** it SHALL show "Apple Store" and "Play Store" buttons

### Requirement: Pricing section

The system SHALL render a pricing section with three plans, each with a
name, a price, a feature list, and a purchase button.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Our Awesome Pricing Plan"
- **AND** it SHALL show plans "Free" ($0), "Medium" ($49), and "Business" ($99), each with a feature list and a "Purchase" button

### Requirement: FAQ section

The system SHALL render an FAQ section with a heading and at least three
questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show at least three expandable questions with answers

#### Scenario: FAQ accordion toggling

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question
- **THEN** the question SHALL expand and reveal its answer
- **AND** when the user activates the same question again, it SHALL collapse and hide the answer
- **AND** only one question SHALL be open at a time

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns for about, solutions, and company
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a copyright line

#### Scenario: Subscribe form

- **GIVEN** the footer is displayed
- **WHEN** the user submits the subscribe form with an email
- **THEN** the form SHALL submit and clear the input without navigating away

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Tandem app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Tandem — App Landing Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (binding rule, README). The credit is chrome, not source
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
under `apps/tandem/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/tandem/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: React islands budget

The built page SHALL contain exactly three `<astro-island>` elements, all
with `client="load"` — `ThemeToggle`, `FaqAccordion` and `SubscribeForm`.
Every other section SHALL be static `.astro` markup emitting no client
JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** `<astro-island>` elements are counted
- **THEN** there are exactly three and each carries `client="load"`

### Requirement: Verification strategy

`.astro` files cannot be instrumented by the coverage provider, so the
static page SHALL be verified by `npx astro check` clean plus a
build-output test asserting the exported `dist/index.html` contains the
required sections and the Component Dock footer link. The React islands
and shared TypeScript SHALL hold 100 % lines/functions/branches/statements
coverage.

#### Scenario: Gates

- **GIVEN** the gates run
- **WHEN** `npm run check`, `npx eslint .`, `npx vitest run`, `npm run build`
  complete
- **THEN** all four pass with 100 % coverage thresholds met

## Verification checklist

- [x] Spec validates: `npx openspec validate --specs` passes
- [x] Tokens: blue `primary` redeclared after shared `tokens.css` (brand
      `#5e88fc`), azure `#768ede`, ink `#434345`, night `#2b2b3d`,
      paper `#f5f6ff`, mist `#f2f3fc`, muted `#8790af`, Open Sans 400–800,
      class-based dark variant
- [x] Header: absolute banner, brand + six anchors (real ids) + Sign Up
      pill + toggle island; dark mode flips `.dark` on `<html>`
- [x] Hero: one `h1` "Start your amazing stuff through tandem.", blurb,
      white pill `Download App` → `#download`, seeded phone mockup
- [x] About: h2 "About Tandem", blurb, "Our Progress" card with three
      labelled progressbars (90/80/70)
- [x] Both splits: "Great Application Ever" twice, blurbs, `Learn More`
      CTAs, seeded illustration, play disc with accessible label
- [x] Features: `bg-primary-600` band, "Powerful Features As Always", six
      icon tiles in reference order
- [x] Testimonials: "Our Clients Love Us", quote glyph, `Ashekur Rahman` /
      `Art Director`, seeded avatar
- [x] Screenshots: "Screenshot 01" + three seeded screens + `Learn More`
- [x] Approach cards: "Our Approach to Design is Pretty Simple and Clear" + three centred cards
- [x] Download: "Download The App" + App Store / Play Store buttons
- [x] Pricing: "Our Awesome Pricing Plan", `$0`/`$49`/`$99`, feature lists,
      three `Purchase` links
- [x] FAQ: "Frequently Asked Questions" + three-question single-open
      accordion island
- [x] Subscribe island clears the input on submit without navigating
- [x] Footer: three link columns, subscribe column, social tiles,
      copyright line, Component Dock credit linking
      `https://www.componentdock.com/`
- [x] Title "Tandem — App Landing Template"; banner/main/contentinfo
      landmarks; one `h1`
- [x] Exactly three `<astro-island>` elements, all `client="load"`
- [x] No source-site string in any file under `apps/tandem/`; no copied
      SVG/font/stylesheet; images from `picsum.photos/seed/tandem-…`
- [x] Gates green: `astro check`, `eslint .`, `vitest run` (100 % coverage
      on islands + shared TS), `astro build`
