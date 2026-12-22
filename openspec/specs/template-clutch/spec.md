# Template: Clutch (Car Dealership Landing)

## Purpose

Clutch is a single-page car-dealership landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Hvac" website template design
(source: https://colorlib.com/wp/template/hvac/), built under a DIFFERENT
name (Clutch — the React reference already renamed it and kept the car
dealership branding) per the monorepo naming mandate (never reuse the ColorLib
source name), with the monorepo stack: Astro (static output, no server
adapter) + Tailwind CSS 4 + TypeScript (strict), with React islands only
where the design needs behaviour, 100% coverage on shared packages and
island code.

Source mapping: `apps/clutch` recreates
https://colorlib.com/wp/template/hvac/ (ColorLib "Hvac" — free car dealership
website template). The primary implementation reference is the finished
React port `free-react-templates/apps/clutch`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Hvac" — car dealership website template; the
  demo's brand is "Clutch" (the React reference renamed it), keeping the
  same section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/clutch`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (red brand `#db2d2e` /
  `--color-brand-dark` `#c22426` measured from the reference stylesheet,
  ink `#353535`, mist `#727171` / `#8d8d8d`, paper `#f7f7f7`, coal
  `#323232`). The TEMPLATES.md screenshot (`hvac-free-template.jpg`) is
  the visual reference.
- **Photography:** the reference authors seeded photos BOTH ways — CSS
  `background-image` for the hero band (1920×900, `seed/clutch-hero`) and
  the why-choose-us video plate (800×600, `seed/clutch-video`), and plain
  `<img>` elements for the six vehicle cards (600×400,
  `seed/clutch-car-1` … `seed/clutch-car-6`) and three blog cards
  (600×360, `seed/clutch-blog-1` … `seed/clutch-blog-3`) — **10
  `picsum.photos` seeded URLs total (2 CSS backgrounds + 9 `<img>`), no
  local assets, no `astro:assets` pipeline.** The reference's `<img>`
  elements carry empty `alt` and no `loading` attribute.
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): sticky `bg-coal` bar with `border-b border-white/10`
     — Car glyph in a `bg-brand` rounded square + "Clutch" wordmark with
     the brand dot and the "Car Dealership" sub-line → `#home`, six
     desktop links (`hidden lg:flex`): Home → `#home`, Services →
     `#services`, Cars → `#cars`, About → `#about`, Blog → `#blog`,
     Contact → `#contact`, a TEXT dark-mode toggle button showing `☾` /
     `☀` with `aria-label="Toggle dark mode"` (LIGHT by default — the
     reference persists NOTHING, it only toggles the `.dark` class on
     `<html>`), and the `lg:hidden` hamburger (`aria-label` "Open menu" /
     "Close menu", `aria-expanded` reflecting state, Menu ↔ X glyph)
     opening a `border-t` drawer nav (`aria-label="Mobile"`) whose links
     close it — no X button inside the drawer and no Escape handler in
     the reference.
  2. Hero (`#home`, static band + the CarSearch ISLAND in its right
     column): seeded 1920×900 background under a `bg-black/65` overlay,
     two-column grid — left: brand overline "Find Your Dream Car", the
     level-1 headline "Porsche Cayenne S", "Model 2019", the
     `$399/Month` price line, and two CTAs: "Test Drive" (primary red,
     `px-8 uppercase`, → `#cars`) + "Learn More" (outline white-override,
     `px-8`, → `#about`); right: the search-card island (below).
  3. CarSearch (ISLAND — the whole white search card): a two-button tab
     strip (Car Rental / Buy Car, `aria-pressed` reflecting the active
     tab), then a `noValidate` form with a level-2 heading that follows
     the tab ("Find Your Dream Car" / "Buy Your Dream Car"), the blurb
     "Search the widest selection of cars.", FOUR labeled selects
     (Select Year / Select Brand / Select Model / Select Mileage with the
     reference's option sets: years 2020–2015, brands Acura–Bugatti,
     models Q3–E-Tron, mileages Any–60,000), and a `size="lg"` full-width
     "Search" submit button with the Search glyph. zod-validated on
     year + brand: an invalid submit surfaces the per-field messages
     "Please select a year" / "Please select a brand" (no confirmation);
     a valid submit shows "Thanks! We'll show you {brand}
     {rental|for-sale} cars from {year}." and resets the fields;
     switching tabs clears the confirmation and the errors.
  4. Services (`#services`, static): white band — centred brand overline
     "Our Services" + level-2 heading "What We Offers", and a 4-column
     grid of cards (Rental A Cars / Buying A Cars / Car Maintenance /
     Support 24/7), each a `bg-paper` card with the glyph (Car /
     CreditCard / Wrench / Headphones) in a `bg-brand` rounded square,
     level-3 title and the lorem blurb.
  5. Feature (static, NO id — the reference's `#about` maps to the
     why-choose-us band): `bg-paper` band, two-column grid — left:
     brand overline "Our Feature", level-2 heading "We Are a Trusted
     Name In Auto", two lorem paragraphs and two CTAs ("About Us"
     primary → `#about`, "Our Partners" outline → `#cars`, both
     `uppercase`); right: a `sm:grid-cols-2` list of SIX items (Engine /
     Turbo / Cooling / Suspension / Electrical / Brakes), each a white
     card with the glyph (Cog / Wind / Snowflake / SlidersHorizontal /
     Plug / Shield) in a `bg-brand/10 text-brand` disc and the uppercase
     label.
  6. Car offers (`#cars`, ISLAND — the whole band): centred brand
     overline "Our Car" + level-2 heading "Best Vehicle Offers", the
     two-button filter strip (Most Researched / Latest on sale) whose
     buttons carry `aria-pressed` state and swap the active pill classes,
     and a 3-column grid of SIX car cards: `<img>` 600×400, a `Badge`
     pinned top-left ("For Rent" / "For Sale", `bg-brand text-white`),
     the year chip top-right, the level-3 car name (Porsche Cayenne
     Turbo S / Audi e-tron / BMW M5 / Mercedes-AMG C63 / Range Rover
     Sport / Ford Mustang GT), the price line (`$35,000` etc. in brand
     - "or $700/Month") and a full-width "Rent Now" ButtonLink →
       `#contact`.
  7. Choose us (`#about`, static): `bg-paper` band, two-column grid —
     left: level-2 heading "Why People Choose Us", FOUR check-list
     reasons (CheckCircle2 glyph in brand) and an "About Us" ButtonLink →
     `#contact`; right: the video plate — seeded 800×600 background
     under `bg-black/40`, a `Play` roundel link →
     `https://www.youtube.com/` with `target="_blank" rel="noreferrer"`
     and `aria-label="Play video"`.
  8. Blog (`#blog`, static): white band — centred brand overline "Our
     Blog" + level-2 heading "Latest News Updates", and a 3-column grid
     of post cards: `<img>` 600×360, the brand meta line ("By Admin ·
     02/05/09 Jan 2020"), the level-3 title, the excerpt and a "View
     More →" brand link → `#blog`.
  9. Footer (static, `id="contact"`): `bg-coal` — level-2 heading
     "Contact Us Now!", the address blurb (625 Gloria Union, California,
     United States, (+1) 96 123 8888), then a 4-column grid: brand tile
     - "Clutch." with the Phone / Mail / MapPin contact rows
       ((+12) 345 678 910 · webmaster@free-templates.cc · 625 Gloria
       Union…) and THREE social roundels (GitHub / X / LinkedIn brand
       marks → `#contact`), plus the THREE link columns — Infomation
       (Purchase / Payment / Shipping / Return), Cars (Hatchback / Sedan /
       SUV / Crossover), Top Brand (Abarth / Acura / Alfa Romeo / Audi /
       BMW / Chevrolet / Ferrari / Honda), all → `#contact` — the copyright
       bar "Copyright © 2026 All rights reserved | Clutch" (year resolved
       at build time, exactly as the reference resolves it at render time)
       and the Component Dock credit.
- **Design tokens:** `@theme static` — brand red `#db2d2e` /
  `--color-brand-dark` `#c22426`, ink `#353535`, mist `#727171` +
  `--color-mist-light` `#8d8d8d`, paper `#f7f7f7`, coal `#323232`, plus
  the `--color-primary-50…900` red scale so the shared ui Button/ButtonLink
  `primary` variant resolves to the brand; **Lato fills both
  `--font-sans` and `--font-display`** in one Google Fonts link (weights
  400;700;900), and `html { scroll-behavior: smooth }` in the base layer.
- **Icons:** 18 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: Car / Menu / X (navbar
  island), Search (search-form island), Car / CreditCard / Wrench /
  Headphones (services), Cog / Wind / Snowflake / SlidersHorizontal /
  Plug / Shield (features), CheckCircle2 / Play (why-choose-us), Car /
  Mail / MapPin / Phone (footer). Nodes that carry a circle or a rect
  (Car's wheels, Search's lens, Cog's hubs, CheckCircle2's face,
  MapPin's dot, CreditCard's body, Mail's envelope) ship through the
  `circles` / `rects` branches. No icon package ships; the three social
  marks are the reference's inline brand paths.
- **Interactivity split:** exactly THREE React islands — `Navbar` (dark
  flip + drawer), `CarSearch` (tabs + zod validation + confirmation) and
  `CarOffers` (filter-pill state). Every other band has no behaviour in
  the reference (all other buttons are plain links; the video roundel is
  a plain external anchor), so all of it ships as static `.astro`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Clutch",
a "Home" link, section links, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Clutch page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Clutch" with a "Home" link pointing to `#home`
- **AND** the navbar SHALL show links to Services, Cars, About, Blog and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the preference SHALL NOT be persisted (the reference stores
  nothing — no localStorage, no head theme script)

#### Scenario: Mobile drawer

- **GIVEN** the navbar is rendered at any width
- **WHEN** the hamburger button is pressed
- **THEN** a drawer navigation labelled "Mobile" SHALL open below the bar
- **AND** activating any drawer link SHALL close it

### Requirement: Hero

The system SHALL render a full-width hero with a background image, an
overline, a level-1 headline, a price line, and two call-to-action buttons
alongside the car search card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the overline "Find Your Dream Car" and a level-1 headline "Porsche Cayenne S"
- **AND** it SHALL show "Model 2019" and the "$399/Month" price line
- **AND** it SHALL show a "Test Drive" button (→ `#cars`) and a "Learn More" button (→ `#about`)

### Requirement: Car search form

The system SHALL render a tabbed car search card with four labeled selects
and a Search submit button.

#### Scenario: Search form fields

- **GIVEN** the page is rendered
- **WHEN** the search card is displayed
- **THEN** it SHALL show the "Car Rental" tab pressed by default and a "Buy Car" tab
- **AND** it SHALL contain labeled selects for year, brand, model and mileage
- **AND** it SHALL show a "Search" submit button

#### Scenario: Tab switch

- **GIVEN** the search card is displayed
- **WHEN** the user presses the "Buy Car" tab
- **THEN** the heading SHALL change to "Buy Your Dream Car"
- **AND** the pressed state SHALL move to the "Buy Car" tab

#### Scenario: Validation and confirmation

- **GIVEN** the search card is displayed
- **WHEN** the form is submitted with empty year and brand
- **THEN** the messages "Please select a year" and "Please select a brand" SHALL be shown and no confirmation
- **WHEN** the form is submitted with a year and a brand selected
- **THEN** a confirmation SHALL name the brand, the mode (rental on the
  rental tab, for-sale on the buy tab) and the year, and the fields SHALL reset
- **WHEN** the user switches tabs after a confirmation
- **THEN** the confirmation SHALL be cleared

### Requirement: Services

The system SHALL render a "What We Offers" section with four service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "What We Offers"
- **AND** it SHALL render four service cards (Rental A Cars, Buying A Cars, Car Maintenance, Support 24/7)

### Requirement: Feature section

The system SHALL render a feature section with a heading column, two
call-to-action buttons, and a six-item feature list.

#### Scenario: Feature content

- **GIVEN** the page is rendered
- **WHEN** the feature section is displayed
- **THEN** it SHALL show the heading "We Are a Trusted Name In Auto"
- **AND** it SHALL show an "About Us" button (→ `#about`) and an "Our Partners" button (→ `#cars`)
- **AND** it SHALL render the six feature items (Engine, Turbo, Cooling, Suspension, Electrical, Brakes)

### Requirement: Car offers

The system SHALL render a "Best Vehicle Offers" section with a filter strip
and six vehicle cards.

#### Scenario: Offer cards

- **GIVEN** the page is rendered
- **WHEN** the offers section is displayed
- **THEN** it SHALL show the heading "Best Vehicle Offers"
- **AND** it SHALL render six car cards with names, prices and "Rent Now" links (→ `#contact`)
- **AND** the "Most Researched" filter SHALL be pressed by default

#### Scenario: Filter switch

- **GIVEN** the offers section is displayed
- **WHEN** the user presses "Latest on sale"
- **THEN** the pressed state SHALL move to that filter and leave "Most Researched"

### Requirement: Why choose us

The system SHALL render a "Why People Choose Us" section with a checklist
and a video plate.

#### Scenario: Choose-us content

- **GIVEN** the page is rendered
- **WHEN** the section is displayed
- **THEN** it SHALL show the heading "Why People Choose Us" with four check-list reasons
- **AND** it SHALL show an "About Us" button (→ `#contact`)
- **AND** it SHALL show a play link labelled "Play video" pointing at an
  external video URL opening in a new tab

### Requirement: Blog

The system SHALL render a "Latest News Updates" section with three post cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Latest News Updates"
- **AND** it SHALL render three post cards with titles, meta lines, excerpts and "View More" links

### Requirement: Footer

The system SHALL render a footer with the site name, contact details, link
columns, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the heading "Contact Us Now!" and the site name "Clutch"
- **AND** it SHALL show the phone, email and address rows and three social links (GitHub, X, LinkedIn)
- **AND** it SHALL show the three link columns (Infomation, Cars, Top Brand) and a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Clutch app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Clutch — Car Dealership Template"

### Requirement: Island budget

The page SHALL ship client JavaScript ONLY where the reference has
behaviour: exactly three `client:load` React islands (`Navbar` — dark flip

- drawer, `CarSearch` — tabs + zod validation, `CarOffers` — filter-pill
  state). Every other band SHALL be static `.astro` markup, and the `.astro`
  files SHALL be verified by `npx astro check` plus the build-output test
  (they are excluded from coverage instrumentation — see
  docs/verification.md).

#### Scenario: Exactly three islands

- **GIVEN** the built `dist/index.html`
- **WHEN** the astro-island elements are counted
- **THEN** exactly three islands SHALL be present, all `client="load"`,
  rendering the Navbar, the CarSearch form and the CarOffers band

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/clutch/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/clutch/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Spec committed before the first test execution and the first build
      (strict spec-first: this file lands in its own commit with no app
      source at that commit)
- [ ] TDD: island tests written per component, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [ ] `npx astro check` clean for `apps/clutch`
- [ ] `npx eslint .` exits 0
- [ ] `npx vitest run` all green with 100% coverage thresholds met
      (`.astro` files excluded per docs/verification.md, verified via
      `astro check` + the build-output test)
- [ ] `npm run build` succeeds (`apps/clutch/dist/` produced)
- [ ] Build-output test asserts the exported HTML: landmarks, headings,
      island budget, SSR states, copy, anchors, entities, geometry, and
      the Component Dock footer link (every assertion pre-measured against
      the real `dist/` with a scratch census script)
- [ ] Provenance sweeps: no source-site name/URL anywhere under
      `apps/clutch/` (source and dist), and no source slug in filenames
- [ ] TEMPLATES.md line flipped `[~]` → `[x]`, README counts regenerated,
      PIPELINE.md updated
- [ ] Navbar — site name "Clutch", Home link to `#home`, section links,
      dark toggle, mobile drawer
- [ ] Hero — overline "Find Your Dream Car", level-1 headline "Porsche
      Cayenne S", "Model 2019", "$399/Month", "Test Drive" + "Learn More"
- [ ] Car search form — four labeled selects, tabs, validation and
      confirmation
- [ ] Services — "What We Offers" with four service cards
- [ ] Feature section — "We Are a Trusted Name In Auto", two buttons and
      the six-item list
- [ ] Car offers — "Best Vehicle Offers" with the filter strip and six
      vehicle cards
- [ ] Why choose us — checklist, "About Us" and the video play link
- [ ] Blog — "Latest News Updates" with three post cards
- [ ] Footer — "Contact Us Now!", contact rows, three link columns,
      socials, copyright
- [ ] Page composition — banner/main/contentinfo landmarks and the
      document title
- [ ] Exactly three client:load islands (Navbar, CarSearch, CarOffers)
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
