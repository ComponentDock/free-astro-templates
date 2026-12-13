# Template: Makerly (Creative Agency Landing)

## Purpose

Makerly is a single-page creative-agency landing template in the
**free-astro-templates** monorepo. It is the Astro recreation of the same
design the React pipeline already shipped (`free-react-templates/apps/makerly`),
under the same assigned name `apps/makerly` so all three repos map to one
template. The React app is the primary reference: it is ported
section-for-section into static `.astro` components plus React islands only
where the design genuinely has behaviour.

The page argues one thing — a studio that designs and builds: open on a dark
photo hero with "We Are Makerly. Design & Development Service Provider." and
two CTAs, strip six client brand names, pitch three service tiles, show an
about split with four stats, publish a three-card portfolio, introduce four
team members, let clients praise the studio in a carousel, band a project
estimate CTA, post three blog cards, and close with a dark footer carrying
the about blurb, navigation links, the newsletter island, socials and the
marketplace credit.

- **Source slug:** `crafted` — provenance lives only in this spec,
  `TEMPLATES.md` and the commit text (binding rule: no source-site string
  anywhere under `apps/makerly/`).
- **New name:** `makerly` (apps/makerly, `@free-astro-templates/makerly`) —
  one lowercase word; never the source name.
- **Category:** App Landing Page — the TEMPLATES.md row is `[~]`/`[x]`
  under the same entry the React repo uses.
- **Stack:** Astro (current major, `output: 'static'`, no server adapter) +
  Tailwind CSS 4 via `@tailwindcss/vite` + TypeScript strict + React islands
  (`@astrojs/react`, all `client:load`).

## Design reference (replication findings)

- **Primary reference:** `/root/free-react-templates/apps/makerly` — source
  and tests, ported component-for-component.
- **Secondary reference:** the live preview linked from TEMPLATES.md and
  the preview screenshot in TEMPLATES.md.
- **Structure (1:1, reference order):**
  1. Navbar (sticky, `z-50`, white/`dark:bg-gray-950`, `border-b`) — brand
     "Makerly" (`font-display text-2xl font-bold text-primary-500`), anchors
     Home `#home` / About `#about` / Services `#services` / Projects
     `#projects` / Team `#team` / Blog `#blog` / Contact `#contact` (hidden
     below `lg`), and the dark-mode toggle disc (Moon/Sun).
  2. Hero (`#home`, `bg-ink`) — seeded full-bleed photo (`opacity-30`) under
     a `from-ink via-ink/80 to-ink/40` left-to-right wash, one `h1` "We Are
     Makerly." with the `text-primary-300` display line "Design & Development
     Service Provider.", a blurb, the square outline CTA "More About Us" →
     `#about`, and "Watch Live Demo" → vimeo `317571768` with a gradient
     Play disc (`fill-current` lucide Play geometry).
  3. Brand strip (`aria-label="Client brands"`, `bg-paper`, `border-b`) —
     six client names: Hexlab, Vantage, Northwind, Pixelcraft, Orbital,
     Summit Co (2/3/6 columns).
  4. Services (`#services`) — "We Are Makerly. We Provide These Services to
     Our Customers" + three centered tiles with `bg-paper` icon discs:
     Story Boarding (PenTool), Creative Design (Palette, 4 filled dots),
     Web Development (Code).
  5. About (`#about`, `bg-paper`) — "We Are Makerly. Some Info About Us",
     two paragraphs, seeded studio photo, then the `bg-counter` stat band:
     500+ Qualified Lawyer, 20,650+ Solved Cases, 2.5k+ Trusted Clients,
     50+ Achievements (the demo content keeps the legal-theme labels).
  6. Portfolio (`#projects`) — "Recent Portfolio Showcase" + three cards
     (seeded photo, uppercase `text-primary-500` category, title): Santorini
     Island Dream / Holiday & Fun Package, Proper Guided Tour / Travel &
     Experience, Holiday and Fun Package / Tour & Adventure — plus the
     square outline "View all Works" button.
  7. Team (`#team`, `bg-paper`) — "Our Interactive Team Mates" + four member
     cards (square seeded photo, name, role, four social icons): Randy
     Weaver (Senior Barrister at law), Marvel Maison (Chief Executive),
     Diana Cole (Art Director), Ethan Marsh (Lead Developer).
  8. Testimonials (`#testimonials`, `bg-ink`) — lucide Quote glyph in
     `text-primary-400`, a 2-slide carousel of quotes attributed to
     "Marvel Maison — Chief Executive, Amazon", square prev/next chevron
     buttons + two dots.
  9. CTA band (`aria-label="Project estimate"`, `from-primary-500
to-primary-300`) — "Get to Know Project Estimate?" + dark square
     "Get Estimate for Free" button → `#contact`.
  10. Blog (`#blog`, `bg-paper`) — "Latest Posts From Our Blog" + three
      cards (seeded photo, meta `25 June, 2018 | By Mark Wiens`, title,
      excerpt, `Read more →`).
  11. Footer (`#contact`, `bg-ink`) — three columns: "About Makerly" blurb
      - inverted socials, "Navigation Links" (Home, Services, Projects,
        Team, Blog, Contact), "Newsletter" blurb + email island; then the
        legal bar (`Copyright © <year> Makerly. All rights reserved.` and
        "This template is made with ♥ by Makerly") and the Component Dock
        credit line.
- **Design tokens extracted from the reference:** primary **blue `#4ba0f9`**
  with hover gradient `linear-gradient(90deg, #4ba0f9 0%, #85f3f9 100%)`;
  accents **yellow `#f8b600`** and **cyan `#4cd3e3`**; dark sections
  **`#222222`**; light sections **`#f9f9ff`**; counter band **`#f4f8ff`**;
  body text **`#777777`**. Fonts: **"Playfair Display"** (display) +
  **"Roboto"** (body) via Google Fonts. Buttons are **square** (no radius),
  2 px `#4ba0f9` border, transparent fill; hover fills with the blue→cyan
  gradient.
- **Recreation decisions (inherited from the React reference):** photos →
  seeded picsum placeholders (`picsum.photos/seed/makerly-<n>/<w>/<h>`);
  icons → lucide geometry inlined (PenTool, Palette, Code, Play, Quote,
  Chevrons, Moon/Sun; brand socials as inline SVG paths); font → Google
  Fonts; no assets copied. The reference's repeated "Story Boarding"
  placeholder title became three distinct service titles.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Makerly",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Makerly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Makerly" and links to Home,
  About, Services, Projects, Team, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and two
call-to-action buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "We Are Makerly" with a design
  & development service line
- **AND** it SHALL show a "More About Us" button
- **AND** it SHALL show a "Watch Live Demo" button

### Requirement: Brand strip

The system SHALL render a strip of client brand tiles between the hero and
the services section.

#### Scenario: Brand strip content

- **GIVEN** the page is rendered
- **WHEN** the brand strip is displayed
- **THEN** it SHALL show at least four client brand tiles

### Requirement: Services section

The system SHALL render a services section with a heading and three service
tiles, each with an icon, title, and blurb.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "We Provide These Services to Our
  Customers"
- **AND** it SHALL show tiles titled "Story Boarding", "Creative Design",
  and "Web Development"

### Requirement: About section with stats

The system SHALL render an about section with a heading, a blurb, and four
stat counters.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "Some Info About Us"
- **AND** it SHALL show stats "500+", "20,650+", "2.5k+", and "50+" with
  labels

### Requirement: Portfolio section

The system SHALL render a portfolio section with a heading, three project
cards, and a "View all Works" button.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL contain a heading "Recent Portfolio Showcase"
- **AND** it SHALL show three project cards with image, title, and category
- **AND** it SHALL show a "View all Works" button

### Requirement: Team section

The system SHALL render a team section with a heading and member cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL contain a heading "Our Interactive Team Mates"
- **AND** it SHALL show member cards with name and role, including "Randy
  Weaver"

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with quotes and controls.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show quotes attributed to "Marvel Maison"
- **AND** the visible quote SHALL change when the next arrow is pressed

### Requirement: CTA band

The system SHALL render a call-to-action band with a heading and a button.

#### Scenario: CTA band content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Get to Know Project Estimate?"
- **AND** it SHALL show a "Get Estimate for Free" button

### Requirement: Blog section

The system SHALL render a blog section with a heading and three article
cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Latest Posts From Our Blog"
- **AND** it SHALL show three cards, each with a title, author, date, and
  excerpt

### Requirement: Footer

The system SHALL render a footer with an about blurb, navigation links, a
newsletter signup, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show an "About Makerly" blurb and navigation links
- **AND** it SHALL show a newsletter signup with an email input and
  subscribe button
- **AND** it SHALL show social links and a copyright line for "Makerly"

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Makerly page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Makerly — Creative Agency Landing
  Template"

### Requirement: React island budget

The page SHALL ship exactly three React islands — `Navbar` (dark-mode
toggle), `Testimonials` (carousel) and `NewsletterForm` (submit prevented)
— all with `client="load"`. Every other section SHALL be static `.astro`
markup emitting no client JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** `<astro-island>` elements are counted
- **THEN** there are exactly three and each carries `client="load"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (binding rule). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/makerly/` may contain the source site's name, a source-domain
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/makerly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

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
- [x] Tokens: blue `primary` (brand `400/500 #4ba0f9`, `300 #85c6ff`),
      `sun #f8b600`, `aqua #4cd3e3`, `ink #222222`, `paper #f9f9ff`,
      `counter #f4f8ff`, `body #777777`, Playfair Display + Roboto,
      class-based dark variant — shared indigo `#4f46e5` absent from the
      built CSS
- [x] Navbar (sticky island): brand "Makerly" + seven anchors (Home, About,
      Services, Projects, Team, Blog, Contact) + toggle; dark mode flips
      `.dark` on `<html>`
- [x] Hero (`#home`): one `h1` "We Are Makerly." + "Design & Development
      Service Provider." line, blurb, "More About Us" → `#about`, "Watch
      Live Demo" → vimeo 317571768 with Play disc, seeded photo + ink wash
- [x] Brand strip: six client names (Hexlab, Vantage, Northwind,
      Pixelcraft, Orbital, Summit Co)
- [x] Services (`#services`): heading + Story Boarding / Creative Design /
      Web Development tiles with PenTool / Palette / Code geometry
- [x] About (`#about`): heading, two paragraphs, seeded photo, four stats
      500+ / 20,650+ / 2.5k+ / 50+ with labels on `bg-counter`
- [x] Portfolio (`#projects`): three cards with category + title and the
      "View all Works" button
- [x] Team (`#team`): four members with seeded square photos, roles and
      social icons
- [x] Testimonials (`#testimonials`): Quote glyph, two "Marvel Maison"
      quotes, prev/next + two dots
- [x] CTA band: "Get to Know Project Estimate?" + "Get Estimate for Free" →
      `#contact`
- [x] Blog (`#blog`): three cards with meta `25 June, 2018 | By Mark Wiens`,
      title, excerpt, `Read more →`
- [x] Footer (`#contact`): About blurb + inverted socials, Navigation
      Links, Newsletter island, `Copyright © <year> Makerly. All rights
reserved.`, Component Dock credit
- [x] Title "Makerly — Creative Agency Landing Template"; banner/main/
      contentinfo landmarks; one `h1`
- [x] Exactly three `<astro-island>` elements, all `client="load"`
- [x] No source-site string in any file under `apps/makerly/`; no copied
      SVG/font/stylesheet; images from `picsum.photos/seed/makerly-…`
- [x] Gates green: `astro check`, `eslint .`, `vitest run` (100 % coverage
      on islands), `astro build`
