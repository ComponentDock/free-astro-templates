# Template: Allure (Model Agency Website Template)

## Purpose

Allure is a single-page fashion model agency website template in the
free-astro-templates monorepo. It is an Astro recreation of the "Modelo"
design (see TEMPLATES.md, Beauty category), built under a different name
with the monorepo stack: Astro (static output) + Tailwind CSS 4 +
TypeScript, with React islands only where the design needs behaviour.

The original is a high-fashion editorial agency page with a
purple/black/white identity: a fixed near-black header ("Allure." logo;
Home / About us / Models / News / Contact nav with purple active blocks; a
big purple "Submit your portfolio" block bottom-right; a fullscreen
hamburger menu), a vertical fixed social rail (Facebook / Twitter /
Instagram), a full-screen hero slider of purple-graded editorial model
portraits ("Show Stopper." 130px headline + "Jessica Smith. 22. Model."
subtitle, 01-03 square indicators, a white Previous/Next box), a white
"Model Management" intro with three animated counters (173 Models @ The
Agency / 2190 Modeling Contracts / 25 Model Recruitors), a masonry "See
the Models." grid (rotated -90° section title on a black band,
All/Female/Male/Children filters, a purple "+" see-all square, nine
mixed-size model tiles with a black hover overlay showing name + "View
Portfolio"), a "Model of the week." split block (photo slider left, right:
"Samantha Smith" title, description, an Age/Height/Shoes/Hair/Eyes stat
list, an underlined "View Full Profile" link and a purple "Bookings"
button), a black "Contact us." block with a Name/E-mail/Message form +
"Send Message" button, and a white footer (logo "Allure." + "Model
Agency" tagline, copyright, and four office columns: Milan, Paris, New
York, London). Allure recreates that structure section-for-section with
matching layout, colors, typography, and content types (no source assets
copied).

## Design reference (replication findings)

- **Original:** ColorLib "Modelo" — free model agency website template
  (source: https://colorlib.com/wp/template/modelo/).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/allure` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour); its tests document
  the expected behaviour and were ported with the components.
- **Secondary reference:** live preview
  `https://preview.colorlib.com/theme/modelo/` (DOM analyzed in the React
  pipeline) + the TEMPLATES.md screenshot (`modelo-free-template.jpg`,
  1200×946): dark-mode hero with a vivid purple color grade on an
  editorial close-up portrait, huge white "Show Stopper." headline, purple
  "Submit your portfolio" header CTA, vertical social rail, white content
  sections with rotated (-90°) section titles, masonry models grid, black
  contact block.
- **Section order (1:1):**
  1. `header` (fixed, `background: #0b0208`, `border-bottom: solid 2px
#5b0857`, z-index 50): text logo `Allure<span>.</span>` (white,
     purple period), desktop nav Home / About us / Models / News / Contact
     (first link active on a purple block), the purple "Submit your
     portfolio" CTA block anchored bottom-right, hamburger → fullscreen
     menu (links with purple periods + "Submit your portfolio").
  2. Social rail — separate fixed vertical rail on the left of the
     viewport: Facebook, Twitter, Instagram (bold dark type, purple
     hover).
  3. Hero (`#home`, full-screen slider): purple-graded picsum portraits,
     centered `home_title` "Show Stopper." (130px white) +
     `home_subtitle` "Jessica Smith. 22. Model.", 01/02/03 square
     indicators bottom-left, white Previous/Next box bottom-right.
  4. Intro (`#about`, white): h2 "Model Management" (dark, purple span),
     two paragraphs, three animated milestones (173 "Models @ The Agency",
     2190 "Modeling Contracts", 25 "Model Recruitors" — 72px purple
     counters that count up when scrolled into view).
  5. Models (`#models`): 277px black band with the -90° rotated title
     "See the Models." + All/Female/Male/Children filter buttons
     (active = deep purple) + purple 152×152 "+" see-all square; nine
     mixed-size tiles (small/wide/tall/big) with lazy picsum photos and a
     `rgba(0,0,0,0.85)` hover overlay (name + "View Portfolio").
  6. Week model (`aria-label="Model of the week"`): black band with the
     rotated +90° title "Model of the week.", photo slider (Previous/Next
     white box) left, right: "Samantha Smith" h3, description, stat list
     (Age 20, Height 1.79m / 5'10", Shoes 38, Hair brown, Eyes brown),
     underlined "View Full Profile" → `#contact`, purple "Bookings"
     button → `#contact`.
  7. Contact (`#contact`, 80%-width black block): h2 "Contact us." +
     Name / E-mail inputs side by side + Message textarea (border
     `#ffe5e5`, transparent bg, white text, purple focus border) +
     "Send Message" button (purple → white on hover) → success state.
  8. Footer (white): left column = "Allure." logo + "Model Agency"
     tagline + copyright; right = four office columns Milan / Paris /
     New York / London (street, city, phone); Component Dock credit line.
- **Design tokens extracted (React `src/index.css`, measured from the
  reference CSS):** see token list below.
- **Recreation decisions:** fixed dark header (#0b0208, purple bottom
  border) with the "Allure." text logo, five nav links with purple
  active/hover blocks, purple "Submit your portfolio" header CTA,
  hamburger → fullscreen menu; vertical social rail; full-screen hero
  slider (3 purple-graded picsum portraits, 01/02/03 indicators, white
  Previous/Next box); white intro with three animated counters; masonry
  models grid with isotope-style category filtering and hover overlays;
  "Model of the week." split block with a photo slider + stat list;
  black contact block with the working form; white footer with the four
  office columns; all images picsum-seeded
  (`picsum.photos/seed/allure-N/w/h`); Google Fonts Roboto + Poppins
  (bold headings, standing in for the proprietary HelveticaNeueLTPro) via
  `<link>`; inline SVG geometry (no icon package); counters animate on
  scroll into view.

Allure lives in `apps/allure` and uses shared components from
`packages/ui` (Button, cn) inside its React islands.

## Islands vs static (Astro interactivity policy)

Exactly SIX React islands ship, all `client:load` — the reference wires
real behaviour into each of them:

- **Navbar** — fixed header with the fullscreen mobile drawer (open/close
  state, closes on link click). No dark toggle exists in the reference,
  so no storage read and no head script ship.
- **Hero** — 3-slide photo slider: autoplay every 6000 ms, numbered
  square indicators (`aria-current`), prev/next wrap in both directions.
- **Intro** — the three counters animate from 0 on scroll into view
  (IntersectionObserver), falling back to the final values instantly when
  the observer is unavailable.
- **Models** — the All/Female/Male/Children filter UI (`aria-pressed`,
  grid re-renders by category).
- **WeekModel** — the 3-photo slider (autoplay 6000 ms, prev/next wrap).
- **Contact** — the form's submit → `role="status"` success swap.

Static `.astro` (no behaviour in the reference): **SocialRail** and
**Footer**. `.astro` files are excluded from the coverage tool and are
verified by `npx astro check` plus the build-output test (asserting the
exported HTML contains the required sections and the Component Dock
footer link).

## Design tokens

- **Brand purple: `#690772`** — logo period, nav active/hover block,
  section title span, intro title span, milestone counters, social rail
  hover, slider-nav hover, "Submit your portfolio" CTA block.
- **Deep purple: `#751b7e`** — filter active/hover, "+" see-all square,
  `.button` "Bookings"/"Send Message" bg, contact input focus border;
  **brand dark `#5c0964`** hover.
- **Dark surfaces: `#0b0208`** (header bg), **`#5b0857`** (header bottom
  border 2px), near-black **`#121212`** (ink), pure black **`#000000`**
  (section-title bands, contact block).
- **Greys:** `#505050` slider nav text · `#616161` copyright · `#777777`
  body/footer list (mist) · `#949494` stat values (fog) · `#a4a4a4`
  placeholders · `#cecfd1` tagline · `#dcdce1` dividers (rule).
- **Fonts:** Poppins 500/600/700 (`--font-display`) + Roboto 400/500/700
  (`--font-sans`) via one Google Fonts link; sizes: logo 36px, hero title
  130px, hero subtitle 24px, section h1 60px, milestone counter 72px,
  model name 30px, week model title 36px, contact title 60px, footer
  title 20px.
- **Buttons:** square (no radius), white bold text; header CTA 391×130px
  purple; `.button` 200×71px purple → hover black (or white).
- **Primary scale:** `--color-primary-50…900` redeclared so the shared ui
  `Button` `primary` variant resolves to the brand purple.
- **Spacing rhythm:** header 152/96px; intro padding 105/134px;
  section-title band 80% × 277px; model-list li gap 25px; footer
  padding-top 112px.

## Requirements

### Requirement: Header / navigation

The system SHALL render a fixed dark header with a text logo, primary
navigation, and a portfolio CTA.

#### Scenario: Header content

- **GIVEN** the Allure page is rendered
- **WHEN** the header is displayed
- **THEN** it SHALL show the site name "Allure" in bold white type with a
  purple period, on the left
- **AND** it SHALL show uppercase nav links Home, About us, Models, News,
  and Contact
- **AND** the active or hovered nav link SHALL get a purple (#690772)
  background block
- **AND** it SHALL show a purple "Submit your portfolio" call-to-action
  block at the bottom right
- **AND** the header SHALL have a dark purple bottom border (#5b0857)

#### Scenario: Mobile menu

- **GIVEN** the header is displayed on a narrow viewport
- **WHEN** the user activates the hamburger button
- **THEN** a fullscreen menu SHALL open showing the nav links (with
  purple periods) and the "Submit your portfolio" link
- **AND** activating the close control SHALL close the menu

### Requirement: Social rail

The system SHALL render a fixed vertical social rail with three social
links.

#### Scenario: Social links

- **GIVEN** the page is rendered
- **WHEN** the social rail is displayed
- **THEN** it SHALL show Facebook, Twitter, and Instagram links in bold
  dark type
- **AND** hovering a link SHALL color it the brand purple (#690772)

### Requirement: Hero slider

The system SHALL render a full-screen hero slider with a photo
background, an oversized headline, a subtitle, slide indicators, and
prev/next controls.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show a full-screen purple-graded model portrait
  background
- **AND** it SHALL show the headline "Show Stopper." in very large white
  type (≈130px)
- **AND** it SHALL show a subtitle line with a model name and stats
  (e.g. "Jessica Smith. 22. Model.") in white
- **AND** it SHALL show square slide indicators numbered 01, 02, 03
- **AND** it SHALL show a white Previous/Next control box at the bottom
  right

#### Scenario: Hero slide advance

- **GIVEN** the hero slider is displayed
- **WHEN** the user clicks Next/Previous or the slider advances
- **THEN** the slide SHALL change (photo + copy) and the active indicator
  SHALL update

### Requirement: Intro and milestones

The system SHALL render a white intro section with a title, descriptive
text, and three animated counters.

#### Scenario: Intro content

- **GIVEN** the page is rendered
- **WHEN** the intro section is displayed
- **THEN** it SHALL show the heading "Model Management" in dark type with
  a purple accent
- **AND** it SHALL show one or two descriptive paragraphs
- **AND** it SHALL show three milestones with large purple counters —
  173 "Models @ The Agency", 2190 "Modeling Contracts", 25 "Model
  Recruitors" — and dark titles

#### Scenario: Counter animation

- **GIVEN** the milestones are on screen
- **WHEN** they scroll into view
- **THEN** the counters SHALL animate from 0 up to their target values

### Requirement: Models grid

The system SHALL render a masonry models grid with a rotated section
title, category filters, a see-all link, and hover overlays.

#### Scenario: Grid content

- **GIVEN** the page is rendered
- **WHEN** the models section is displayed
- **THEN** it SHALL show the rotated (-90°) title "See the Models." on a
  black band
- **AND** it SHALL show All / Female / Male / Children filter buttons,
  the active one with a deep-purple (#751b7e) background
- **AND** it SHALL show a purple square "+" see-all link
- **AND** it SHALL show nine model photo tiles in mixed sizes (20% / 40%
  widths) with distinct model names

#### Scenario: Hover overlay

- **GIVEN** a model tile is displayed
- **WHEN** the user hovers over it
- **THEN** a near-black overlay SHALL appear with the model's name in
  bold white and a "View Portfolio" link

#### Scenario: Filtering

- **GIVEN** the models grid is displayed
- **WHEN** the user clicks a category filter (e.g. Female, Male,
  Children)
- **THEN** the grid SHALL show only tiles of that category and the
  clicked filter SHALL become active

### Requirement: Model of the week

The system SHALL render a split block with a photo slider on the left
and a featured-model profile on the right.

#### Scenario: Profile content

- **GIVEN** the page is rendered
- **WHEN** the model-of-the-week section is displayed
- **THEN** it SHALL show the rotated title "Model of the week." on a
  black band
- **AND** it SHALL show a photo slider (with Previous/Next controls) on
  the left
- **AND** it SHALL show the model's name (e.g. "Samantha Smith"), a
  description paragraph, and a stat list: Age 20, Height 1.79m / 5'10",
  Shoes 38, Hair brown, Eyes brown
- **AND** it SHALL show an underlined "View Full Profile" link and a
  purple "Bookings" button

### Requirement: Contact form

The system SHALL render a black contact block with a title and a working
contact form.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show the heading "Contact us." in large white type
  with a purple accent
- **AND** it SHALL show Name and E-mail inputs side by side, and a
  Message textarea
- **AND** inputs SHALL show a purple border on focus/hover
- **AND** it SHALL show a "Send Message" submit button that turns white
  with dark text on hover

#### Scenario: Form submission

- **GIVEN** the contact form is displayed
- **WHEN** the user fills the required fields and submits
- **THEN** the form SHALL submit without a page reload (or show a success
  state)

### Requirement: Footer

The system SHALL render a white footer with a logo/tagline block, a
copyright line, and four office columns.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Allure." logo with the tagline "Model
  Agency"
- **AND** it SHALL show a copyright bar with the repo-standard footer
  credit
- **AND** it SHALL show four office columns — Milan, Paris, New York,
  London — each with a street address and phone number

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Allure page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose header, social rail, hero, intro,
  models grid, model of the week, contact, and footer inside the main
  landmark in the original's order
- **AND** the document title SHALL be "Allure — Model Agency"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/allure/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/allure/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npx astro check` clean for `apps/allure` (0 errors / 0 warnings /
      0 hints)
- [ ] `npx eslint .` exits 0 with no diagnostics
- [ ] `npx vitest run` passes with 100% statements/branches/functions/
      lines on `apps/allure/src/**` (island code instrumented; `.astro`
      files verified by `astro check` + the build-output test)
- [ ] `npm run build` succeeds (`apps/allure/dist/` produced) and the
      build-output test asserts the exported HTML: title, landmarks,
      section order, all six islands' SSR default states, seeded photos,
      anchor map, tokens and the Component Dock footer credit
- [ ] `npx openspec validate --specs` passes
- [ ] Header fixed dark with "Allure." logo, five links (active block on
      Home), "Submit your portfolio" CTA, fullscreen menu opens/closes
      and closes on link click
- [ ] Social rail shows Facebook / Twitter / Instagram on the left
- [ ] Hero slider: 130px "Show Stopper." headline, subtitle, 01–03
      indicators, white Previous/Next box, autoplay + wrap
- [ ] Intro "Model Management." + two paragraphs + three counters
      (173 / 2190 / 25) animating on scroll
- [ ] Models grid: rotated title on black band, four filters with
      `aria-pressed`, "+" square, nine tiles with hover overlays,
      category filtering
- [ ] Model of the week: rotated band title, photo slider prev/next,
      Samantha Smith profile + five stats + View Full Profile + Bookings
- [ ] Contact block: Name/E-mail/Message form → `role="status"` success
- [ ] Footer: "Allure." logo, Model Agency tagline, © line, four office
      columns, Component Dock credit
- [ ] Fidelity: header → social rail → hero → intro → models → week
      model → contact → footer matches the reference order; Roboto +
      Poppins, #690772 / #751b7e purples, picsum placeholders seeded
      `allure-*`, no copied assets
- [ ] TEMPLATES.md: mark ALL THREE copies (lines 226, 1173, 1800 —
      Modelo) `[x]`
- [ ] `npm install` at root before committing (lockfile registers
      `apps/allure`)
- [ ] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the PR
