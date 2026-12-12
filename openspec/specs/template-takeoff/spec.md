# Template: Takeoff (App Landing Page)

## Purpose

Takeoff is a single-page app landing template in the **free-astro-templates**
monorepo. It is the Astro recreation of the same design the React pipeline
already shipped (`free-react-templates/apps/takeoff`), under the same
assigned name `apps/takeoff` so all three repos map to one template. The
React app is the primary reference: it is ported section-for-section into
static `.astro` components plus React islands only where the design
genuinely has behaviour.

The page argues one thing about a mobile app — it lands well, works the way
you live, has six headline features, four screens to look at, is downloadable
from both stores, costs $50/$150/$250 a month, is built by four people, is
praised by one customer, publishes three posts and answers questions at the
bottom of the page.

- **Source slug:** `appson` — provenance lives only in this spec,
  `TEMPLATES.md` and the commit text (binding rule: no source-site string
  anywhere under `apps/takeoff/`).
- **New name:** `takeoff` (apps/takeoff, `@free-astro-templates/takeoff`) —
  one lowercase word, a flight deck for an app that is about to launch.
- **Category:** App Landing Page — the TEMPLATES.md row is `[~]`/`[x]` under
  the same entry the React repo uses.
- **Stack:** Astro (current major, `output: 'static'`, no server adapter) +
  Tailwind CSS 4 via `@tailwindcss/vite` + TypeScript strict + React islands
  (`@astrojs/react`, all `client:load`).

## Design reference (replication findings)

- **Primary reference:** `/root/free-react-templates/apps/takeoff` — source
  - tests, ported component-for-component.
- **Secondary reference:** the live preview linked from TEMPLATES.md and the
  preview screenshot in TEMPLATES.md.
- **Structure (1:1, reference order):**
  1. Header — absolutely positioned over the hero
     (`bg-gradient-to-r from-primary-500/70 to-primary-600/70`): brand
     "Takeoff" (white, `border-l-4 border-white`), seven anchors
     (`Home` `#home`, `About` `#about`, `Features` `#features`,
     `Screenshot` `#screenshot`, `Pricing` `#pricing`, `Review` `#review`,
     `Contact` `#contact`) hidden below `lg`, dark-mode toggle disc.
  2. Hero (`#home`) — `primary-400 → primary-600` diagonal gradient, one `h1`
     "Perfect Landing Page", the mobile-app blurb, a dark pill `Download Now`
     (`#download`), phone mockup (seeded picsum, `rounded-[2.5rem]`).
  3. About (`#about`, white) — screen image left, h2 "Work the way you live",
     two blurbs, a three-item feature list with brand check discs
     (`Fully Responsive Design`, `Android Platform`, `Strategy Solutions`),
     pill `Download Now` (`#download`).
  4. Features (`#features`, `bg-primary-600` orange band) — h2 "Best
     Features", lede, six `bg-white/10` tiles with lucide icons:
     `Unlimited Features`, `Cloud Storage`, `Modern Design`,
     `Android Platform`, `Strategy Solutions`, `Fully Responsive Design`.
  5. Screenshots (`#screenshot`, `bg-paper`) — h2 "Screenshots", lede, four
     phone screens (`grid-cols-2 lg:grid-cols-4`, seeded picsum, labelled
     `Takeoff screen N`).
  6. Download (`#download`, `bg-primary-600`) — h2 "Download Takeoff",
     lede, two store buttons (`Available on App Store`,
     `Available on Play Store`; dark tile, hover flips to
     `from-azure to-primary-600`).
  7. Pricing (`#pricing`, white) — h2 "Pricing Plan", three cards
     `Basic $50/m`, `Premium $150/m` (featured: `Popular` ribbon +
     brand border/ring), `Unlimited $250/m`; each lists `10 User`,
     `50 Email Accounts`, `100 MB Disk Space`, `2 Subdomains`,
     `Free Updates`, `Support 24/7` and a full-width pill `Purchase`
     (`#contact`).
  8. Team (`#team`, `bg-paper`) — h2 "Meet my team", four member cards
     (John Deo — front-end developer, Sarah Kim — back-end developer,
     Alex Chen — UI/UX designer, Maria Garcia — project manager), then the
     stats row `20K` Happy Clients / `5K` Projects Done / `30K` Cups of
     Coffee / `50` Team Members.
  9. Testimonial (`#review`, white) — brand quote glyph, h2 "Testimonial",
     one blockquote, avatar, `John Deo` / `CEO Of iphone`.
  10. Blog (`#blog`, `bg-paper`) — h2 "Our Latest Blog", three cards titled
      `Work For Success` with excerpt and `Read More`.
  11. Contact (`#contact`, white) — h2 "Contact US"; left: message form
      (`Your Name`, `Your Email address`, `Your Subject`, `Your Message`,
      non-submitting `Send Message` button — same as the reference, whose
      button carries no handler); right: `bg-primary-600` newsletter card
      (`Subscribe to our Newsletter`, email input, `Sign Up`).
  12. Footer (`bg-night`) — brand "Takeoff", blurb, three social tiles
      (GitHub / X / LinkedIn), copyright line, and the marketplace credit
      linking `https://www.componentdock.com/` labelled `Component Dock`.
- **Design tokens (from the React port's reference stylesheet):**
  - Brand `primary` = orange ramp, **`600 #ff6818`** (`.bg-theme` band
    backgrounds, buttons, prices, stats) — `50 #fff4ec` … `400 #ff8340`
    (hero gradient start), `500 #ff6f26`, `700 #e0550c` (hovers). Redeclared
    in the app's `@theme` **after** the shared `tokens.css` import (later
    `@theme` wins) — the build test asserts the shared indigo `#4f46e5` is
    absent.
  - Accent `azure #00b0ff` (store-button hover gradient end).
  - Ink `#272727` (headings), `night #1a1a1a` (dark surfaces, dark pill
    buttons), `paper #f3f3f3` (light bands), `muted #666666` (body text).
  - Class-based dark mode (`@custom-variant dark`) — the toggle island owns
    the `.dark` flip; bands carry `dark:` variants exactly as the React
    reference does.
  - Font: **Montserrat** 300–800 via Google Fonts `<link>` (display + body).
- **Imagery:** seeded placeholders only —
  `https://picsum.photos/seed/takeoff-<slot>/<w>/<h>` (phone mockup, about
  screen, four screenshots, four team portraits, customer avatar, three blog
  images). Icons are lucide geometries (extracted from the reference repo's
  `lucide-react`) rendered inline through `Icon.astro`; no asset is copied.

## React islands budget (the interactivity policy)

The page SHALL ship static `.astro` markup for every band that is pure
content, and **exactly two React islands**, both hydrated with
`client="load"`:

| #   | island           | why behaviour is required                                |
| --- | ---------------- | -------------------------------------------------------- |
| 1   | `ThemeToggle`    | flips the `.dark` class on `<html>` and swaps Moon/Sun   |
| 2   | `NewsletterForm` | clears the email field on submit without navigating away |

Static-only (zero JS): header shell, hero, about, features, screenshots,
download band, pricing, team, testimonial, blog, contact form, footer shell.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Takeoff",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Takeoff page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Takeoff" and links to Home, About, Features, Screenshot, Pricing, Review, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a hero with a headline, a blurb, a phone mockup,
and a download button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Perfect Landing Page"
- **AND** it SHALL show a blurb mentioning the mobile app template
- **AND** it SHALL show a "Download Now" button

### Requirement: About section

The system SHALL render an about section with a heading, blurbs, a feature
list, and a screen image.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a level-2 heading "Work the way you live"
- **AND** it SHALL list the features "Fully Responsive Design", "Android Platform", and "Strategy Solutions"

### Requirement: Features section

The system SHALL render a features band on the brand background with a
heading and six feature tiles.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Best Features"
- **AND** it SHALL show tiles "Unlimited Features", "Cloud Storage", "Modern Design", "Android Platform", "Strategy Solutions", and "Fully Responsive Design"

### Requirement: Screenshots section

The system SHALL render a screenshots section with a heading and four phone
screens.

#### Scenario: Screenshots content

- **GIVEN** the page is rendered
- **WHEN** the screenshots section is displayed
- **THEN** it SHALL contain a heading "Screenshots"
- **AND** it SHALL show four screen images with accessible labels

### Requirement: Download band

The system SHALL render a download band on the brand background with a
heading and store buttons.

#### Scenario: Download content

- **GIVEN** the page is rendered
- **WHEN** the download band is displayed
- **THEN** it SHALL contain a heading "Download Takeoff"
- **AND** it SHALL show "App Store" and "Google Play" buttons

### Requirement: Pricing section

The system SHALL render three pricing plans, each with a name, a price, a
feature list, and a purchase button.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Pricing Plan"
- **AND** it SHALL show plans "Basic" ($50/m), "Premium" ($150/m), and "Unlimited" ($250/m), each with a feature list and a "Purchase" button

### Requirement: Team and stats section

The system SHALL render a team section with four members and a stats row.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL contain a heading "Meet my team"
- **AND** it SHALL show four team members with names and roles
- **AND** it SHALL show stats for 20K, 5K, 30K, and 50

### Requirement: Testimonial section

The system SHALL render a testimonial with a quote and an author.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonial section is displayed
- **THEN** it SHALL contain a heading "Testimonial" and a quote
- **AND** it SHALL show the author "John Deo" with the role "CEO Of iphone"

### Requirement: Blog section

The system SHALL render a blog section with a heading and three posts.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Our Latest Blog"
- **AND** it SHALL show three posts titled "Work For Success" with "Read More" links

### Requirement: Contact section

The system SHALL render a contact section with a heading, a form, and a
newsletter signup.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Contact US" with fields for Name, Email address, Subject, and Message
- **AND** it SHALL show a newsletter heading "Subscribe to our Newsletter" with a "Sign Up" button

#### Scenario: Newsletter signup

- **GIVEN** the contact section is displayed
- **WHEN** the user submits the newsletter form with an email
- **THEN** the form SHALL submit and clear the input

### Requirement: Footer

The system SHALL render a footer with a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Takeoff page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Takeoff — App Landing Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (binding rule, README). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/takeoff/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/takeoff/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: React islands budget

The built page SHALL contain exactly two `<astro-island>` elements, both with
`client="load"` — `ThemeToggle` and `NewsletterForm`. Every other section
SHALL be static `.astro` markup emitting no client JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** `<astro-island>` elements are counted
- **THEN** there are exactly two and each carries `client="load"`

### Requirement: Verification strategy

`.astro` files cannot be instrumented by the coverage provider, so the static
page SHALL be verified by `npx astro check` clean plus a build-output test
asserting the exported `dist/index.html` contains the required sections and
the Component Dock footer link. The React islands and shared TypeScript SHALL
hold 100 % lines/functions/branches/statements coverage.

#### Scenario: Gates

- **GIVEN** the gates run
- **WHEN** `npm run check`, `npx eslint .`, `npx vitest run`, `npm run build`
  complete
- **THEN** all four pass with 100 % coverage thresholds met

## Verification checklist

- [x] Spec validates: `npx openspec validate --specs` passes
- [x] Tokens: orange `primary` redeclared after shared `tokens.css` (brand
      `#ff6818`), azure `#00b0ff`, ink `#272727`, night `#1a1a1a`,
      paper `#f3f3f3`, muted `#666666`, Montserrat 300–800, class-based
      dark variant
- [x] Header: absolute gradient banner, brand + seven anchors (real ids) +
      toggle island; dark mode flips `.dark` on `<html>`
- [x] Hero: one `h1` "Perfect Landing Page", blurb, dark pill
      `Download Now` → `#download`, seeded phone mockup
- [x] About: h2 "Work the way you live", two blurbs, three check-disc
      features, screen image, pill `Download Now`
- [x] Features: `bg-primary-600` band, "Best Features", six icon tiles in
      reference order
- [x] Screenshots: "Screenshots" + four labelled phone screens
- [x] Download: "Download Takeoff" + App Store / Play Store buttons
- [x] Pricing: "Pricing Plan", `$50/m`/`$150/m`/`$250/m`, six features each,
      three `Purchase` links, `Popular` ribbon on Premium
- [x] Team: "Meet my team", four members with roles, stats
      `20K`/`5K`/`30K`/`50`
- [x] Testimonial: "Testimonial", quote, `John Deo` / `CEO Of iphone`
- [x] Blog: "Our Latest Blog", three `Work For Success` cards + `Read More`
- [x] Contact: "Contact US" with four fields + non-submitting
      `Send Message`; newsletter card with heading and `Sign Up`
- [x] Newsletter island clears the input on submit without navigating
- [x] Footer: brand, blurb, three social tiles, copyright line, Component
      Dock credit linking `https://www.componentdock.com/`
- [x] Title "Takeoff — App Landing Template"; banner/main/contentinfo
      landmarks; one `h1`
- [x] Exactly two `<astro-island>` elements, both `client="load"`
- [x] No source-site string in any file under `apps/takeoff/`; no copied
      SVG/font/stylesheet; images from `picsum.photos/seed/takeoff-…`
- [x] Gates green: `astro check`, `eslint .`, `vitest run` (100 % coverage on
      island + shared TS), `astro build`
