# Template: Craftora (Web Agency Landing)

## Purpose

Craftora is a single-page web-agency landing template in the
**free-astro-templates** monorepo. It is the Astro recreation of the same
design the React pipeline already shipped (`free-react-templates/apps/craftora`),
under the same assigned name `apps/craftora` so all three repos map to one
template. The React app is the primary reference: it is ported
section-for-section into static `.astro` components plus React islands only
where the design genuinely has behaviour.

The page argues one thing about a web agency — show the contact bar and the
nav, open with a photo hero whose headline rotates the agency's expertises,
pitch four services on a black band, state values/mission/philosophy, prove
the work with three hover-reveal project cards, let four clients praise it,
publish three blog cards, push the "Hire Us" band, and close with a
four-column footer carrying the newsletter.

- **Source slug:** `chimper` — provenance lives only in this spec,
  `TEMPLATES.md` and the commit text (binding rule: no source-site string
  anywhere under `apps/craftora/`).
- **New name:** `craftora` (apps/craftora, `@free-astro-templates/craftora`) —
  one lowercase word; never the source name.
- **Category:** App Landing Page — the TEMPLATES.md row is `[~]`/`[x]`
  under the same entry the React repo uses.
- **Stack:** Astro (current major, `output: 'static'`, no server adapter) +
  Tailwind CSS 4 via `@tailwindcss/vite` + TypeScript strict + React islands
  (`@astrojs/react`, all `client:load`).

## Design reference (replication findings)

- **Primary reference:** `/root/free-react-templates/apps/craftora` — source
  and tests, ported component-for-component.
- **Secondary reference:** the live preview linked from TEMPLATES.md and
  the preview screenshot in TEMPLATES.md.
- **Structure (1:1, reference order):**
  1. Top bar — bottom-bordered contact row: `Phone: +1 292 3293 4238`,
     `Email: info@yourdomain.com`, four plain social icons (Facebook, X,
     Instagram, LinkedIn).
  2. Navbar (sticky, `z-50`) — brand "Craftora" (`font-display text-2xl
font-bold`), anchors Home `#home` / Work `#work` / About `#about` /
     Blog `#blog` / Contact `#contact` (hidden below `lg`), a `Services`
     dropdown (Web Applications, WordPress Dev, Mobile Applications,
     eCommerce → `#services`) and the dark-mode toggle disc.
  3. Hero (`#home`, `min-h-screen`) — seeded full-bleed photo with a
     `bg-black/40` overlay, one `h1` "We Are Expert in" + a rotating word
     (`Web Apps` → `WordPress` → `Mobile Apps`, 2 s interval, `text-primary-400`),
     blurb "We Make Beautiful Things", pill `Hire Us` button → `#contact`.
  4. Welcome (`#services`, `bg-band` black) — circular `Play` button
     (`bg-primary-600`, vimeo link) beside "Welcome To Craftora An Awward
     Winning Web Agency", a seeded feature photo, and four service items
     (Web Design / Branding &amp; Identity / Art Direction / Copywriting)
     with lucide Smartphone / Puzzle / Paintbrush / MessageCircle geometry,
     a blurb and a `Read More` link each.
  5. Values (`#about`) — three numbered cards `01. Our Values`,
     `02. Our Mission`, `03. Our Philosophy`, each with a huge ghost number
     (`text-8xl font-black text-ghost`) behind the heading.
  6. Featured Projects (`#work`) — heading with a 100 px brand underline,
     three hover-reveal media cards (seeded image, `bg-black/80` overlay +
     title/category fade in on hover), `Show All Works` pill button.
  7. Testimonials — centered carousel of 4 quotes (John Smith, Christine
     Aguilar, Robert Spears, Bruce Rogers) with seeded circular avatars;
     prev/next chevron buttons + dots, wrapping both ways.
  8. Blog (`#blog`, `bg-paper`) — three cards (seeded image, title "Create
     Beautiful Website In Less Than An Hour", meta `Author • Jan 18, 2019 •
News`, blurb, `Continue Reading...`).
  9. CTA band (`#contact`) — full-width `bg-primary-600` link band with
     `Hire Us &amp; Let's Get Started`.
  10. Footer (`bg-night`, `dark:bg-black`) — four columns (About Us blurb
      spanning two, Features links, Follow Us social circles), a
      `Subscribe Newsletter` form island, copyright with the current year,
      and the marketplace credit linking `https://www.componentdock.com/`
      labelled `Component Dock`.
- **Design tokens (from the React port's reference stylesheet):** the same
  tokens the React app declares in `src/index.css`, ported 1:1 into the
  app's `@theme` after the shared `tokens.css` import (later `@theme`
  wins) — the build test asserts the shared indigo `#4f46e5` is absent:
  - Brand `primary` indigo/navy ramp keyed on **`500 #0d0cb5`**,
    `600 #0b0a9c`, `400 #4d4bcf`.
  - Section backgrounds: `paper #cccccc` (blog band), `band #000000`
    (welcome), `night #333333` (footer), `ghost #f2f4f5` (numbers),
    `ink #4d4d4d` (body copy), `muted #737373` (footer copy).
  - Class-based dark mode (`@custom-variant dark`) — the toggle island
    owns the `.dark` flip; bands carry `dark:` variants exactly as the
    React reference does.
  - Font: **Quicksand** (300–900), Google Fonts `<link>` in `index.astro`,
    used for both `--font-sans` and `--font-display`.
- **Imagery:** seeded placeholders only —
  `https://picsum.photos/seed/craftora-<slot>/<w>/<h>` (hero, about photo,
  three projects, four avatars, three blog images). Icons are lucide
  geometries (extracted from the reference repo's `lucide-react`) rendered
  inline through `Icon.astro` (static) or as inlined SVG paths inside the
  islands; brand social SVG paths copied 1:1 from the React
  `SocialLinks`. No asset is copied.

## React islands budget (the interactivity policy)

The page SHALL ship static `.astro` markup for every band that is pure
content, and **exactly four React islands**, all hydrated with
`client="load"`:

| #   | island           | why behaviour is required                                                                        |
| --- | ---------------- | ------------------------------------------------------------------------------------------------ |
| 1   | `Navbar`         | sticky header with the dark-mode flip (`.dark` on `<html>`) and the Services dropdown open/close |
| 2   | `ExpertWords`    | the hero headline's typed-word rotation (2 s interval)                                           |
| 3   | `Testimonials`   | prev/next + dots carousel with state (4 quotes, wraps)                                           |
| 4   | `NewsletterForm` | prevents the footer form from reloading the page                                                 |

Static-only (zero JS): top bar + socials, hero photo/overlay/blurb/CTA,
welcome band (play button, photo, four service items), values cards,
project cards (CSS `group-hover` reveal), blog cards, CTA band, footer
shell + link columns + social circles.

## Requirements

### Requirement: Top bar

The system SHALL render a contact top bar with a phone link, an email
link, and plain social icon links.

#### Scenario: Top bar content

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** the top bar SHALL show the phone number `+1 292 3293 4238` as a `tel:` link and `info@yourdomain.com` as a `mailto:` link
- **AND** it SHALL show Facebook, X, Instagram, and LinkedIn icon links

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name
"Craftora", anchor links to the page's sections, a Services dropdown, and
a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Craftora" and links to Home, Work, About, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Services dropdown

- **GIVEN** the navbar is rendered
- **WHEN** the visitor presses the `Services` button
- **THEN** a dropdown SHALL open listing Web Applications, WordPress Dev, Mobile Applications, and eCommerce
- **AND** pressing the button again SHALL close it

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-height hero with a photo background and
dark overlay, a level-1 headline whose trailing word rotates through the
agency's expertises, a blurb, and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain one level-1 heading starting "We Are Expert in" with `Web Apps` shown initially
- **AND** it SHALL show the blurb "We Make Beautiful Things" and a "Hire Us" button linking to `#contact`

#### Scenario: Rotating expertise

- **GIVEN** the hero headline is displayed
- **WHEN** 2 seconds elapse
- **THEN** the rotating word SHALL advance `Web Apps` → `WordPress` → `Mobile Apps` and wrap around
- **AND** the interval SHALL be cleared when the component unmounts

### Requirement: Welcome section

The system SHALL render a welcome band with a play button, a heading, a
feature photo, and four service items each with an icon, title, blurb, and
"Read More" link.

#### Scenario: Welcome content

- **GIVEN** the page is rendered
- **WHEN** the welcome band is displayed
- **THEN** it SHALL contain the heading "Welcome To Craftora An Awward Winning Web Agency" and a play link
- **AND** it SHALL show four services: Web Design, Branding &amp; Identity, Art Direction, and Copywriting, each with a blurb and a "Read More" link

### Requirement: Values section

The system SHALL render a values section with three numbered cards.

#### Scenario: Values content

- **GIVEN** the page is rendered
- **WHEN** the values section is displayed
- **THEN** it SHALL contain the cards `01. Our Values`, `02. Our Mission`, and `03. Our Philosophy`
- **AND** each card SHALL render its ghost number behind the heading

### Requirement: Featured projects section

The system SHALL render a featured projects section with a heading, three
hover-reveal project cards, and a "Show All Works" button.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain the heading "Featured Projects"
- **AND** it SHALL show three cards (Project Name 1/Web Application, Project Name 2/Branding, Project Name 3/Website) whose title and category are revealed on hover, plus a "Show All Works" button

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with four quotes, prev/next
controls, and dots.

#### Scenario: Carousel navigation

- **GIVEN** the testimonials carousel is rendered
- **WHEN** the visitor presses the next or previous control
- **THEN** the visible quote SHALL advance (wrapping at both ends) and the dots SHALL reflect the active slide
- **AND** pressing a dot SHALL jump to that testimonial

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the heading "Testimonials" and show John Smith's quote initially
- **AND** the four names John Smith, Christine Aguilar, Robert Spears, and Bruce Rogers SHALL exist in the carousel

### Requirement: Blog section

The system SHALL render a blog section with three article cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain the heading "Blog" and three cards titled "Create Beautiful Website In Less Than An Hour"
- **AND** each card SHALL show its author, the date `Jan 18, 2019`, the `News` category link, a blurb, and a "Continue Reading..." link

### Requirement: Call-to-action band

The system SHALL render a full-width call-to-action band linking to
itself (`#contact`) with the heading "Hire Us &amp; Let's Get Started".

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain the heading "Hire Us &amp; Let's Get Started" on the brand background

### Requirement: Footer

The system SHALL render a footer with an About Us blurb, feature links,
social circles, a newsletter form, a copyright line, and the marketplace
credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "About Us", "Features", "Follow Us", and "Subscribe Newsletter" blocks
- **AND** it SHALL show the feature links About Us, Services, Testimonials, and Contact Us, four social circles, and a copyright line with the current year

#### Scenario: Newsletter submit does not navigate

- **GIVEN** the footer newsletter form is rendered
- **WHEN** the visitor submits the form
- **THEN** the page SHALL NOT reload or navigate

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main
and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Craftora page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the top bar and navbar in the banner landmark, all sections in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Craftora — Web Agency Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule). The credit is chrome, not source content:
it SHALL NOT change the footer's own layout or copy beyond the credit
line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/craftora/` may contain the source site's name, a source-site
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/craftora/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: React islands budget

The built page SHALL contain exactly four `<astro-island>` elements, all
with `client="load"` — `Navbar`, `ExpertWords`, `Testimonials`, and
`NewsletterForm`. Every other section SHALL be static `.astro` markup
emitting no client JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** `<astro-island>` elements are counted
- **THEN** there are exactly four and each carries `client="load"`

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
- [x] Tokens: indigo `primary` (brand `#0d0cb5`, `600 #0b0a9c`,
      `400 #4d4bcf`), `paper #cccccc`, `band #000000`, `night #333333`,
      `ghost #f2f4f5`, `ink #4d4d4d`, `muted #737373`, Quicksand,
      class-based dark variant — indigo `#4f46e5` absent from the built CSS
- [x] Top bar: phone `tel:` + email `mailto:` links + four plain social
      icons
- [x] Navbar (sticky island): brand "Craftora" + five anchors (Home,
      Work, About, Blog, Contact) + Services dropdown (4 items) + toggle;
      dark mode flips `.dark` on `<html>`
- [x] Hero (`#home`): one `h1` "We Are Expert in" with rotating
      `Web Apps`/`WordPress`/`Mobile Apps`, blurb, `Hire Us` → `#contact`,
      seeded photo + `bg-black/40` overlay
- [x] Welcome (`#services`, `bg-band`): play button + heading + seeded
      photo + four services (Web Design, Branding &amp; Identity, Art
      Direction, Copywriting) with lucide geometry (Smartphone, Puzzle,
      Paintbrush, MessageCircle) and `Read More` links
- [x] Values (`#about`): three cards with ghost numbers 01./02./03.
- [x] Projects (`#work`): "Featured Projects" + 100 px underline + three
      hover-reveal cards + `Show All Works`
- [x] Testimonials: carousel of 4 with prev/next chevrons + dots,
      John Smith first
- [x] Blog (`#blog`): "Blog" + three cards (title, author • Jan 18, 2019 •
      News, blurb, Continue Reading...)
- [x] CTA band (`#contact`): `Hire Us &amp; Let's Get Started` on
      `bg-primary-600`
- [x] Footer: About Us / Features (4 links) / Follow Us circles /
      Subscribe Newsletter (island), copyright with current year,
      Component Dock credit linking `https://www.componentdock.com/`
- [x] Title "Craftora — Web Agency Template"; banner/main/contentinfo
      landmarks; one `h1`
- [x] Exactly four `<astro-island>` elements, all `client="load"`
- [x] No source-site string in any file under `apps/craftora/`; no copied
      SVG/font/stylesheet; images from `picsum.photos/seed/craftora-…`
- [x] Gates green: `astro check`, `eslint .`, `vitest run` (100 % coverage
      on islands), `astro build`
