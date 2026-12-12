# Template: Bundle (App Landing Page)

## Purpose

Bundle is a single-page app landing template in the **free-astro-templates**
monorepo. It is the Astro recreation of the same design the React pipeline
already shipped (`free-react-templates/apps/bundle`), under the same assigned
name `apps/bundle` so all three repos map to one template. The React app is
the primary reference: it is ported section-for-section into static `.astro`
components plus React islands only where the design genuinely has behaviour.

The page argues one thing about an app landing page — promise the best app
with a gradient hero, prove four unique features, explain the product in two
interior/about splits, price one Standard plan three times, show the screens,
let a customer praise it, push the store download, publish three news cards,
and close with a three-column footer carrying the newsletter.

- **Source slug:** `bulkapp` — provenance lives only in this spec,
  `TEMPLATES.md` and the commit text (binding rule: no source-site string
  anywhere under `apps/bundle/`).
- **New name:** `bundle` (apps/bundle, `@free-astro-templates/bundle`) —
  one lowercase word; never the source name.
- **Category:** App Landing Page — the TEMPLATES.md row is `[~]`/`[x]`
  under the same entry the React repo uses.
- **Stack:** Astro (current major, `output: 'static'`, no server adapter) +
  Tailwind CSS 4 via `@tailwindcss/vite` + TypeScript strict + React islands
  (`@astrojs/react`, all `client:load`).

## Design reference (replication findings)

- **Primary reference:** `/root/free-react-templates/apps/bundle` — source
  and tests, ported component-for-component.
- **Secondary reference:** the live preview linked from TEMPLATES.md and
  the preview screenshot in TEMPLATES.md.
- **Structure (1:1, reference order):**
  1. Navbar — absolute banner over the hero gradient: brand "Bundle"
     (white, `border-l-4 border-primary-400 pl-3`), four anchors (`Home`
     `#home`, `Features` `#features`, `Pricing` `#pricing`, `Screens`
     `#screens`) hidden below `lg`, dark-mode toggle disc.
  2. Hero (`#home`) — `from-brand-start to-brand-end` gradient, one `h1`
     "The Best App in the Universe", the blurb, white `Explore Now` button
     (`#features`, `text-primary-600`), phone mockup (seeded picsum,
     `rounded-[2.5rem] border-4 border-white/20`).
  3. Features (`#features`, `bg-paper`) — h2 "Unique Features", lede, four
     white tiles each titled "Maintenance" with a lucide icon
     (Wrench / ShieldCheck / Zap / Headphones) on a gradient disc and its
     own blurb.
  4. About — two splits sharing the heading "We Believe that Interior
     beautifies the Total Architecture" with `See Details` gradient
     buttons: first on `bg-paper` (image left), second on white (copy left,
     image right with a `Play the Bundle video` overlay).
  5. Pricing (`#pricing`, `bg-paper`) — h2 "Pricing Table", the same
     "Standard" card rendered three times (`For the individuals`, `£199`,
     five feature rows with lucide Check, `Purchase Plan` → `#screens`).
  6. Screenshots (`#screens`, white) — h2 "Unique Screenshots", four
     seeded screenshot placeholders.
  7. Testimonials (`bg-paper`) — h2 "Testimonials", one figure with
     quote, seeded avatar, `Mark Alviro Wiens` / `CEO at Google`.
  8. Download CTA — `from-brand-start to-brand-end` band, h2 "Download
     This App Today!", blurb, two white store buttons (`Available on App
Store` with lucide Download, `Available on Google Play` with lucide
     Play).
  9. News (`#news`, white) — h2 "Latest News", three article cards
     (seeded image, date in `primary-500`, title, blurb).
  10. Footer (`bg-night`) — three columns (`Top Products` links,
      `Newsletter` blurb + form island, `Instagram Feed` 3×2 seeded grid),
      social tiles (GitHub / X / LinkedIn inline SVG), copyright with the
      current year, `Terms & Conditions` / `Privacy Policy`, and the
      marketplace credit linking `https://www.componentdock.com/` labelled
      `Component Dock`.
- **Design tokens (from the React port's reference stylesheet):** the same
  tokens the React app declares in `src/index.css`, ported 1:1 into the
  app's `@theme` after the shared `tokens.css` import (later `@theme`
  wins) — the build test asserts the shared indigo `#4f46e5` is absent:
  - Brand `primary` purple ramp keyed on **`500 #7249fb`**, `600 #6247ea`
    (supporting), `400 #9e74f5`.
  - Gradient endpoints **`brand-start #bc2bff`** → **`brand-end #7249fb`**
    (hero + download CTA + buttons).
  - `paper #f9f9ff` (light bands), `night #222222` (footer),
    `muted #777777` (body copy).
  - Class-based dark mode (`@custom-variant dark`) — the toggle island
    owns the `.dark` flip; bands carry `dark:` variants exactly as the
    React reference does.
  - Fonts: **Roboto** (body) + **Open Sans** (display), Google Fonts
    `<link>` in `index.astro`.
- **Imagery:** seeded placeholders only —
  `https://picsum.photos/seed/bundle-<slot>/<w>/<h>` (phone mockup, two
  interior images, four screenshots, avatar, three news images, six
  Instagram tiles). Icons are lucide geometries (extracted from the
  reference repo's `lucide-react`) rendered inline through `Icon.astro`;
  no asset is copied.

## React islands budget (the interactivity policy)

The page SHALL ship static `.astro` markup for every band that is pure
content, and **exactly two React islands**, both hydrated with
`client="load"`:

| #   | island           | why behaviour is required                                      |
| --- | ---------------- | -------------------------------------------------------------- |
| 1   | `ThemeToggle`    | flips the `.dark` class on `<html>` and swaps Moon/Sun         |
| 2   | `NewsletterForm` | prevents the footer form from reloading the page and clears it |

Static-only (zero JS): header shell, hero, feature tiles, both about
splits, pricing cards, screenshots, testimonial, download CTA, news cards,
footer shell + Instagram grid + social tiles.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Bundle",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Bundle" and links to Home, Features, Pricing, and Screens
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, a phone
mockup illustration, and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "The Best App in the Universe"
- **AND** it SHALL show a supporting blurb and an "Explore Now" button

### Requirement: Features section

The system SHALL render a features section with a heading and four feature
tiles, each with an icon, a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Unique Features" and a blurb
- **AND** it SHALL show four tiles each titled "Maintenance" with its own blurb

### Requirement: About sections

The system SHALL render two about sections sharing the heading "We Believe
that Interior beautifies the Total Architecture", each with a blurb and a
"See Details" link. The second section SHALL embed a product tour video
thumbnail with a play button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** an about section is displayed
- **THEN** it SHALL contain the heading "We Believe that Interior beautifies the Total Architecture"
- **AND** it SHALL show a blurb and a "See Details" link

#### Scenario: Embedded video

- **GIVEN** the page is rendered
- **WHEN** the second about section is displayed
- **THEN** it SHALL show a video thumbnail image and a "Play the Bundle video" link

### Requirement: Pricing section

The system SHALL render a pricing section with a heading, a plan with a
name, an audience line, a price, a feature list, and a purchase button. The
original design renders the same "Standard" card three times in a
three-column row; the recreation keeps that 1:1.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Pricing Table"
- **AND** it SHALL show three "Standard" plan cards, each for "the individuals" at £199 with a five-item feature list and a "Purchase Plan" button

### Requirement: Screenshots section

The system SHALL render a screenshots section with a heading and a row of
screenshot placeholder images.

#### Scenario: Screenshots content

- **GIVEN** the page is rendered
- **WHEN** the screenshots section is displayed
- **THEN** it SHALL contain a heading "Unique Screenshots"
- **AND** it SHALL show four screenshot placeholder images

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading, a quote, and
a reviewer.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Testimonials"
- **AND** it SHALL show a quote from "Mark Alviro Wiens", CEO at Google

### Requirement: Download CTA

The system SHALL render a download call-to-action section with a heading, a
blurb, and two store links.

#### Scenario: Download content

- **GIVEN** the page is rendered
- **WHEN** the download section is displayed
- **THEN** it SHALL contain a heading "Download This App Today!"
- **AND** it SHALL show "Available on App Store" and "Available on Google Play" links

### Requirement: Latest news section

The system SHALL render a latest news section with a heading and three
article cards, each with a date, a title, and a blurb.

#### Scenario: News content

- **GIVEN** the page is rendered
- **WHEN** the news section is displayed
- **THEN** it SHALL contain a heading "Latest News"
- **AND** it SHALL show three article cards with dates, titles, and blurbs

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form, an
Instagram grid, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Top Products", "Newsletter", and "Instagram Feed" columns and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Newsletter submit does not navigate

- **GIVEN** the footer newsletter form is rendered
- **WHEN** the visitor submits the form
- **THEN** the page SHALL NOT reload or navigate
- **AND** the email input SHALL be cleared

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Bundle page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Bundle — App Landing Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/bundle/` may contain the source site's name, a source-site URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/bundle/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: React islands budget

The built page SHALL contain exactly two `<astro-island>` elements, all
with `client="load"` — `ThemeToggle` and `NewsletterForm`. Every other
section SHALL be static `.astro` markup emitting no client JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** `<astro-island>` elements are counted
- **THEN** there are exactly two and each carries `client="load"`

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
- [x] Tokens: purple `primary` (brand `#7249fb`), gradient endpoints
      `brand-start #bc2bff` / `brand-end #7249fb`, paper `#f9f9ff`, night
      `#222222`, muted `#777777`, Roboto + Open Sans, class-based dark
      variant — indigo `#4f46e5` absent from the built CSS
- [x] Navbar: absolute banner, brand + four anchors (Home, Features,
      Pricing, Screens) + toggle island; dark mode flips `.dark` on
      `<html>`
- [x] Hero: one `h1` "The Best App in the Universe", blurb, `Explore Now`
      → `#features`, seeded phone mockup
- [x] Features (`#features`): "Unique Features" + four "Maintenance"
      tiles with lucide geometry (Wrench, ShieldCheck, Zap, Headphones)
- [x] About: two splits sharing "We Believe that Interior beautifies the
      Total Architecture" + `See Details` ×2; second has the video
      thumbnail with `Play the Bundle video`
- [x] Pricing (`#pricing`): "Pricing Table" + three Standard £199 cards,
      five features each, `Purchase Plan` ×3
- [x] Screenshots (`#screens`): "Unique Screenshots" + four seeded images
- [x] Testimonials: "Testimonials", quote, `Mark Alviro Wiens` /
      `CEO at Google`, seeded avatar
- [x] Download CTA: "Download This App Today!" + App Store / Google Play
      links with lucide Download/Play geometry
- [x] News (`#news`): "Latest News" + three cards with dates, titles,
      blurbs
- [x] Footer: `Top Products` / `Newsletter` (island) / `Instagram Feed`
      (6 tiles), socials, copyright, Terms/Privacy, Component Dock credit
      linking `https://www.componentdock.com/`
- [x] Title "Bundle — App Landing Template"; banner/main/contentinfo
      landmarks; one `h1`
- [x] Exactly two `<astro-island>` elements, all `client="load"`
- [x] No source-site string in any file under `apps/bundle/`; no copied
      SVG/font/stylesheet; images from `picsum.photos/seed/bundle-…`
- [x] Gates green: `astro check`, `eslint .`, `vitest run` (100 % coverage
      on islands), `astro build`
