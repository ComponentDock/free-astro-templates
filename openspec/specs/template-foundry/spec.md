# Template: Foundry (Construction Template)

## Purpose

Foundry is a single-page construction services landing template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Architect" website template design (see TEMPLATES.md), built
under the new name **Foundry** with the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript, with React islands only where
the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Architect" — construction services template
  (source: https://colorlib.com/wp/template/architect/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/foundry` (sections ported copy-for-copy —
  Navbar / Hero / Welcome / Work / Counters / Services / Blog /
  Engineers / Testimonials / Newsletter / Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/architect/ and the TEMPLATES.md
  screenshot (`architect-free-template.jpg`).
- **Section order (1:1, from the React port):**
  1. Navbar (a React island — it owns the dark flip and the mobile
     menu): the sticky bar with the wordmark "Foundry**.**"
     (`font-display`, brand-coloured dot) → `#home`, six links Home /
     Projects / Services / Blog / About / Contact hidden below `lg`,
     the "Dark mode" ↔ "Light mode" toggle, and a hamburger that opens
     a full-screen mobile menu (same six links, each closes the menu
     on click).
  2. Hero (`#home`, `bg-coal`, `min-h-[560px]`, a React island): the
     seeded photo (`foundry-hero-1..3/1600/900`, `opacity-60`) under
     the `from-coal/90 via-coal/70 to-coal/40` gradient, kicker
     "Providing all Kinds of Construction Services", the rotating
     tagline (level-1, `aria-live="polite"`):
     **Constructing Spaces For You / Building Your Solid / High Class
     Building** — 3 slides, 6 s auto-advance, chevron prev/next and
     three dots (`bg-brand` when active), the "View Projects" CTA →
     `#work`.
  3. Welcome (`#about`, `bg-white`): the yellow "25 Years Experience"
     box (`min-h-[280px] bg-brand`), kicker "Welcome!", h2 "Secrets
     of Success of Our Projects", blurb.
  4. Works (`#work`, `bg-paper`): kicker "Works" + yellow rule, h2
     "Our Done Projects", three cards — **California Mega Mall /
     Commercial Building / Miami Private Apartment** (numbered 01–03,
     `foundry-work-1..3/600/400`) — and the "View All Projects" CTA.
  5. Counters band (`bg-coal`, no id in the reference): the
     `foundry-counters/1600/600` photo at `opacity-30` under
     `bg-coal/60`, four stats **120 Projects / 80 Employees / 35
     Constructor / 200 Partners**.
  6. Services (`#services`, `bg-white`): kicker "What We Do" + rule,
     h2 "We Offer Services", six cards — **General Constructing /
     Building Modeling / Design Build / Construction Services /
     Pre-Construction Design / Construction Management** — each with a
     brand lucide glyph (Hammer / DraftingCompass / Ruler /
     Building2 / PencilRuler / ClipboardCheck geometry).
  7. Blog (`#blog`, `bg-paper`): kicker "News" + rule, h2 "Read Our
     Blog", three post cards (`foundry-blog-1..3/600/400`, `alt=""`)
     with the "— 20 Jan, 2017" meta, and the "View All Blog Post" CTA.
  8. Engineers (`#engineers`, `bg-white`): kicker "Team" + rule, h2
     "Our Engineers", two centred members — **John Miller · Chief
     Structural Engineer, Brian Smith · Lead Project Engineer** — with
     round `foundry-engineer-1..2/400/400` portraits.
  9. Testimonials (`#testimonials`, `bg-paper`, `max-w-4xl` centred):
     kicker "Clients" + rule, h2 "What Our Client Says", three figure
     cards with the lucide Quote glyph — Andrew Field / Mark Bubble /
     Adam Smith.
  10. Newsletter (`#newsletter`, `bg-coal`, a React island): the
      `foundry-newsletter/1600/500` photo at `opacity-25` under
      `bg-coal/70`, h2 "Sign up for a Newsletter", blurb, the email
      form (sr-only label, "Enter your email" placeholder, yellow
      "Subscribe" button), `role="alert"` invalid-email message and
      `role="status"` success message (both absent while idle).
  11. Footer (`#contact`, `bg-coal`): brand block (wordmark → `#home`,
      blurb, three social circles GitHub / X / LinkedIn →
      `https://<name>.com` with the three brand SVG paths), the
      Contact Info column (MapPin + Phone rows), the About Company /
      Recent Blog / Information columns, the `© 2026 Foundry. All
rights reserved.` line and, outside the container, the
      `More templates at` + Component Dock credit.
- **Design tokens (carried over from the React port's `index.css`):**
  - Brand **yellow `#ffcd00`** (buttons, accents, kickers, icons) with
    hover yellow **`#f7af1d`** as `--color-brand-dark`.
  - Full yellow `--color-primary-50…900` ramp so shared
    `Button`/`ButtonLink` `primary` variants resolve to the brand
    yellow (declared AFTER the shared `tokens.css` import — later
    `@theme` wins, so the shared indigo `#4f46e5`/`#6366f1` pair is
    replaced and must not appear in the built stylesheet).
  - **Ink `#252525`** (headings/dark text), light **paper `#fafafa`**
    (works/blog bands), muted **mist `#999999`** (secondary text) and
    footer/hero/counter **coal `#1e2022`**.
  - The reference stylesheet declares **no `--color-line` token** —
    the `border-line` classes ride Tailwind's default border colour
    in the React build and in this port alike (fidelity: same
    classes, same rendering; the built stylesheet contains no
    `.border-line` rule, asserted).
  - Fonts: **Montserrat** (`--font-display` + `--font-sans`) via one
    Google Fonts `<link>` in `index.astro` (the reference's
    typeface; shared Inter pruned).
  - Class-based dark mode (`@custom-variant dark`), flipped by the
    navbar island — the React port ships `dark:` variants on every
    band and they port verbatim.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/foundry-<n>/<w>/<h>`); the Menu/X and
  ChevronLeft/ChevronRight glyphs are inlined SVG paths in the
  islands, the six service glyphs, the Quote glyph and the footer's
  MapPin/Phone are rendered by a static `Icon.astro` (lucide
  geometry extracted from the reference repo's `lucide-react`
  modules); the three social brand SVG paths are copied 1:1 into a
  static `BrandIcon.astro`; the React `document.title` effect becomes
  the static `<title>` in `index.astro`. One documented copy
  paraphrase: the meta description says "built with **Astro**,
  Tailwind CSS, and TypeScript" (the React reference names its own
  stack).
- **Astro port:** the React pipeline's `apps/foundry` is the primary
  reference. Exactly **three** React islands ship — `Navbar` (dark
  flip + mobile menu), `Hero` (rotating taglines + prev/next + dots),
  `Newsletter` (email validation + status messages). Every other band
  (welcome, works, counters, services, blog, engineers, testimonials,
  footer) is static `.astro` markup rendered with zero client JS.

Foundry lives in `apps/foundry` and imports shared design tokens from
`packages/ui` (`tokens.css`); the app redeclares its own tokens in an
`@theme static` block, so later `@theme` declarations win over the
shared defaults and every declared token ships in the built
stylesheet.

## Design tokens

<!-- design-tokens-backfill:2026-12-15 -->

| Token                       | Value               | Evidence in the reference                                                       |
| --------------------------- | ------------------- | ------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#ffcd00`           | React port `index.css` `--color-brand` — CTAs, kickers, icons, active dot       |
| Brand hover                 | `#f7af1d`           | React port `index.css` `--color-brand-dark` — CTA hover states                  |
| Primary ramp (yellow)       | `#fffbe6`…`#755a00` | React port `index.css` `--color-primary-50…900` — shared Button primary variant |
| Ink (headings/text)         | `#252525`           | React port `index.css` `--color-ink` — h1/h2/h3, navbar, footer wordmark        |
| Paper (light band)          | `#fafafa`           | React port `index.css` `--color-paper` — works/blog/testimonials bands, hovers  |
| Mist (secondary text)       | `#999999`           | React port `index.css` `--color-mist` — blurbs, card locations, quotes          |
| Coal (dark bands/footer)    | `#1e2022`           | React port `index.css` `--color-coal` — hero, counters, newsletter, footer      |
| Typeface                    | Montserrat          | React port `index.css` `--font-display`/`--font-sans` + `index.html` Fonts link |

Recorded so the palette is machine-readable: the prep already states
these colours in its design notes, and these rows carry the same
values with the React port's stylesheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky navbar (a React island — it owns the
dark flip and the mobile menu) with the site wordmark, six section
links, a dark-mode toggle button and a hamburger menu.

#### Scenario: Navbar content

- **GIVEN** the Foundry page is rendered
- **WHEN** the navbar is displayed
- **THEN** the navbar SHALL show the site name "Foundry" with the
  brand-coloured dot and links to Home, Projects, Services, Blog,
  About, and Contact (hidden below `lg`)
- **AND** the navbar SHALL show a dark-mode toggle button and an
  "Open menu" hamburger

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" ↔
  "Light mode")

#### Scenario: Mobile menu

- **GIVEN** the navbar is displayed
- **WHEN** the user presses the "Open menu" button
- **THEN** a full-screen mobile menu with the wordmark, a "Close
  menu" button and the same six links SHALL be shown
- **AND** choosing any link SHALL hide it again

### Requirement: Hero slider

The system SHALL render a full-width hero over a darkened photo with
a kicker, a rotating tagline level-1 headline, a call-to-action and
slider controls (a React island — it owns the rotation and controls).

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero (`#home`) is displayed
- **THEN** it SHALL contain exactly one level-1 heading "Providing all
  Kinds of Construction Services"
- **AND** it SHALL show one of the taglines "Constructing Spaces For
  You", "Building Your Solid", or "High Class Building"
- **AND** it SHALL show a "View Projects" button → `#work`, the seeded
  hero photo, "Previous slide" / "Next slide" controls and three dots

#### Scenario: Tagline rotation

- **GIVEN** the hero island is mounted
- **WHEN** the next control is pressed (or 6 s elapse)
- **THEN** the tagline SHALL advance to the next of the three
  taglines, wrapping around
- **AND** the previous control SHALL step backwards

### Requirement: Welcome section

The system SHALL render a welcome section with a "25 Years
Experience" stat box and a heading.

#### Scenario: Welcome content

- **GIVEN** the page is rendered
- **WHEN** the welcome section (`#about`) is displayed
- **THEN** it SHALL contain a heading "Secrets of Success of Our
  Projects"
- **AND** it SHALL show the "25 Years Experience" stat, the "Welcome!"
  kicker and a blurb

### Requirement: Works section

The system SHALL render a works section with a heading, three project
cards, and a "View All Projects" button.

#### Scenario: Works content

- **GIVEN** the page is rendered
- **WHEN** the works section (`#work`) is displayed
- **THEN** it SHALL contain a heading "Our Done Projects"
- **AND** it SHALL show the projects "California Mega Mall",
  "Commercial Building", and "Miami Private Apartment" with their
  locations and a "View All Projects" button

### Requirement: Counters band

The system SHALL render a counters band over a photo background with
four stats.

#### Scenario: Counters content

- **GIVEN** the page is rendered
- **WHEN** the counters band is displayed
- **THEN** it SHALL show the stats 120 Projects, 80 Employees, 35
  Constructor, and 200 Partners over the seeded counters photo

### Requirement: Services section

The system SHALL render a services section with a heading and six
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain a heading "We Offer Services"
- **AND** it SHALL list the six services: General Constructing,
  Building Modeling, Design Build, Construction Services,
  Pre-Construction Design, Construction Management — each with a
  brand lucide glyph and a blurb

### Requirement: Blog section

The system SHALL render a blog section with a heading, three post
cards, and a "View All Blog Post" button.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section (`#blog`) is displayed
- **THEN** it SHALL contain a heading "Read Our Blog"
- **AND** it SHALL show three blog post cards with the "20 Jan, 2017"
  meta and a "View All Blog Post" button

### Requirement: Engineers section

The system SHALL render an engineers section listing two team
members.

#### Scenario: Engineers content

- **GIVEN** the page is rendered
- **WHEN** the engineers section (`#engineers`) is displayed
- **THEN** it SHALL contain a heading "Our Engineers"
- **AND** it SHALL show the engineers "John Miller" and "Brian Smith"
  with their roles and round portraits

### Requirement: Testimonials section

The system SHALL render a testimonials section with client quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section (`#testimonials`) is displayed
- **THEN** it SHALL contain a heading "What Our Client Says"
- **AND** it SHALL show at least the quotes by Andrew Field, Mark
  Bubble, and Adam Smith, each with the quote glyph

### Requirement: Newsletter section

The system SHALL render a newsletter signup section with an email
input, a subscribe button, and validation feedback (a React island —
it owns the form state).

#### Scenario: Newsletter content

- **GIVEN** the page is rendered
- **WHEN** the newsletter section (`#newsletter`) is displayed
- **THEN** it SHALL contain a heading "Sign up for a Newsletter", an
  email input and a "Subscribe" button
- **AND** while idle it SHALL show neither the `role="alert"` error
  nor the `role="status"` confirmation

#### Scenario: Newsletter validation

- **GIVEN** the newsletter island is mounted
- **WHEN** the user subscribes with an invalid address
- **THEN** a `role="alert"` message SHALL report the invalid email
- **AND** when the address is valid a `role="status"` confirmation
  SHALL show and the input SHALL be cleared

### Requirement: Footer

The system SHALL render a dark footer with a brand block, link
columns, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer (`#contact`) is displayed
- **THEN** it SHALL show the columns About Company, Recent Blog,
  Information, Contact Info and the line "© 2026 Foundry. All rights
  reserved."
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL export a single static page with the expected
landmarks, title and fonts.

#### Scenario: Full page render

- **GIVEN** the build completes
- **WHEN** `dist/index.html` is inspected
- **THEN** it SHALL be a complete HTML document with `lang="en"`,
  `<title>Foundry — Construction Template</title>` and
  header/main/footer landmarks
- **AND** it SHALL link Google Fonts for Montserrat
- **AND** the meta description SHALL name this stack (Astro, Tailwind
  CSS, TypeScript)

### Requirement: Island budget

The page SHALL ship exactly three React islands, all `client:load`.

#### Scenario: Three islands

- **GIVEN** the built HTML is inspected
- **WHEN** `<astro-island>` elements are counted
- **THEN** there SHALL be exactly three
- **AND** each SHALL use `client="load"`
- **AND** they SHALL be the Navbar, the Hero, and the Newsletter

### Requirement: Component Dock attribution

The footer SHALL link to Component Dock branded with the exact name.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/foundry/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the commit/PR text; where the
source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/foundry/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx astro check` clean in `apps/foundry`
- [x] `npx eslint .` passes (0 errors)
- [x] `npx vitest run` passes with 100% coverage on instrumented files
- [x] `npm run build` succeeds (`dist/` produced)
- [x] `npx openspec validate --specs` passes
- [x] Screenshot comparison: navbar, hero slider, welcome, works, counters, services, blog, engineers, testimonials, newsletter, footer match the ColorLib "architect" preview layout and tokens
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Foundry" and links to Home, Projects, Services, Blog, About, and Contact (React island)
- [x] Hero slider — level-1 "Providing all Kinds of Construction Services" + rotating tagline + prev/next controls and dots (React island)
- [x] Welcome section — it SHALL contain a heading "Secrets of Success of Our Projects"
- [x] Works section — it SHALL contain a heading "Our Done Projects"
- [x] Counters band — 120 / 80 / 35 / 200 over the seeded photo
- [x] Services section — it SHALL contain a heading "We Offer Services"
- [x] Blog section — it SHALL contain a heading "Read Our Blog"
- [x] Engineers section — it SHALL contain a heading "Our Engineers"
- [x] Testimonials section — it SHALL contain a heading "What Our Client Says"
- [x] Newsletter section — it SHALL contain a heading "Sign up for a Newsletter" (React island)
- [x] Footer — it SHALL show link columns and a copyright line
- [x] Page composition — `lang="en"`, `<title>Foundry — Construction Template</title>`, header/main/footer landmarks, Montserrat via Google Fonts, Astro-named meta description
- [x] Island budget — exactly three `<astro-island>`, all `client="load"` (Navbar, Hero, Newsletter)
