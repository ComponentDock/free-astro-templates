# Template: Tessera (Architecture Firm Template)

## Purpose

Tessera is a single-page architecture firm website template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib "Mosaic" website template design (see TEMPLATES.md), built
under the name **Tessera** — reused 1:1 from the React pipeline — with
the monorepo stack: Astro (static output) + Tailwind CSS 4 +
TypeScript, with React islands only where the design genuinely needs
behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Mosaic" — architecture firm template
  (source: https://colorlib.com/wp/template/mosaic/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/tessera` (sections ported copy-for-copy —
  Navbar / Hero / About / Stats / Workflow / Services / Projects /
  Testimonials / Team / Blog / Clients / Footer / BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/mosaic/ and the TEMPLATES.md
  screenshot (`mosaic-free-template.jpg`) — a sticky white navbar with
  the "Tessera." wordmark and a dark-mode toggle, a full-bleed hero
  slider over a darkened photo, an about block, a blue stats band,
  three workflow steps, four service cards, a filterable project grid,
  a testimonial carousel, the team, blog cards, a client-logo strip and
  a dark footer with a newsletter form.
- **Section order (1:1, from the React port):**
  1. Navbar (`header#home`, sticky `bg-white`): the "Tessera."
     wordmark (`font-bold uppercase`, blue dot) → `#home`, seven
     desktop links Home / About / Project / Services / Team / Blog /
     Contact (desktop, `hidden lg:flex`) — static `.astro`
     (`Navbar.astro`) — plus the interactive subtree as an island
     (`NavControls.tsx`, `client:load`): the bordered "Dark mode" ↔
     "Light mode" toggle flipping `.dark` on `<html>`, the hamburger
     (`aria-label="Open menu"`), and the full-screen mobile menu
     (`id="mobile-menu"`, the wordmark + all seven links, closing on
     the close control or on a link click).
  2. Hero slider (`section[aria-label="Featured"]`, island
     `Hero.tsx`, `client:load`): a 750px `bg-cover` band over
     `tessera-hero/1600/750` under a `bg-black/55` wash — two slides
     ("Architecture Firm / We Love Modern Designs" and "Since - 2018 /
     We Create Amazing Architecture Designs", both with the Duden river
     copy), the shared ButtonLink "View our works" → `#projects`, prev
     / next chevron circles and two dot indicators (`aria-current`),
     auto-advancing every 6000 ms with wrap-around.
  3. About (`section#about`, white): the `tessera-about/800/600`
     studio photo (alt "Architecture studio workspace"), the "About"
     eyebrow, h2 "We are the best Interior, Exterior &amp; Architecture
     Firm", the Little Blind Text paragraph and a "Read more" →
     `#projects` with the ArrowRight glyph — static `.astro`.
  4. Stats band (`section[aria-label="Company stats"]`): the
     `tessera-stats/1600/500` backdrop under `bg-brand/90` with four
     counters 25 Years of Experience / 600 Happy Clients / 1200
     Finished Projects / 300 Working Days — static `.astro`.
  5. Work flow (`section[aria-label="Work flow"]`, white): "Our Work
     Flow" + the Vokalia blurb + three steps Perfectly Design /
     Carefully Planned / Smartly Execute, each in a 100px `bg-brand`
     circle with PenTool / ClipboardList / Rocket geometry via
     `Icon.astro` — static `.astro`.
  6. Services (`section#services`, `bg-paper`): "Our Services" + the
     same blurb + four cards Design / Industrial Design / Architecture
     Support / Renovation with PencilRuler / Factory / HardHat /
     Hammer geometry in 100px `bg-brand` circles — static `.astro`.
  7. Featured projects (island `Projects.tsx`, `client:load`,
     `section#projects`): "Featured Projects" + the blurb, the four
     filter tabs All Work / Interior / Exterior / Landscape
     (`aria-pressed`, active = `bg-brand text-white`) over the eight
     cards `tessera-work-1…8/600/450` (alt = card title, category
     eyebrow + h3 over a `from-black/70` gradient) — filtering
     re-renders the grid client-side.
  8. Testimonials (island `Testimonials.tsx`, `client:load`): "Our
     satisfied customer says" + the blurb, the white figure card with
     the curly-quoted quote (Garreth Smith · three roles) and prev /
     next chevron circles with wrap-around.
  9. Team (`section#team`, white): "Expert Team" eyebrow + "Our
     Architect Team" + three members John Wilson (Co-Founder / CEO) and
     David Smith (Architect) ×2 with `tessera-team-1…3/400/400`
     round avatars — static `.astro`.
  10. Blog (`section#blog`, `bg-paper`): "Recent Blog" + the blurb +
      three cards `tessera-blog-1…3/600/400` (decorative `alt=""`),
      each with the Calendar / User / MessageSquare meta row
      (Jan. 20, 2019 · Admin · 3) and the shared title — static
      `.astro`.
  11. Clients (`section[aria-label="Clients"]`, white): "Our Clients"
      - the blurb + seven text logos Client Logo 1…7 — static `.astro`.
  12. Footer (`footer#contact`, `bg-charcoal`): wordmark → `#home`,
      blurb, three 40px social circles Facebook / X / Instagram via
      `BrandIcon.astro`, the "Links" column (Home / About / Services /
      Projects / Contact) and the "Services" column (Architectural
      Design / Interior Design / Exterior Design / Lighting Design /
      AutoCAD Service), then the "Newsletter" column with the
      **NewsletterForm island** (`client:load`: controlled `required`
      email field, `noValidate` submit, invalid → `role="alert"`
      "Please enter a valid email address.", valid → `role="status"`
      "Thanks! You've been subscribed."), then the `© 2026 Tessera.
All rights reserved.` bar + "More templates at Component Dock" →
      `https://www.componentdock.com/`.
- **Tokens (measured from the React port's `src/index.css`):** brand
  blue `#0033c7` + `brand-dark #00299e` + Bootstrap action-blue
  `--color-primary-50…900` ramp (`#e8f1ff`→`#00337a`, primary-600 =
  `#007bff`, primary-700 = `#0069d9`) redeclared after the shared
  `tokens.css` (indigo `#4f46e5`/`#6366f1`/`#4338ca`/`#eef2ff`
  asserted absent), ink `#212529`, mist `#6c757d`, paper `#f8f9fa`,
  charcoal `#141313`, `@theme static` + `@custom-variant dark`,
  **Poppins 300–800 on both axes in one Google Fonts link** (the
  original's own typeface, replacing the shared Inter stack).
- **Interactivity:** five React islands — `NavControls` (dark-mode
  flip + hamburger + mobile menu), `Hero` (6 s autoplay slider),
  `Projects` (filter tabs), `Testimonials` (carousel) and
  `NewsletterForm` (email validation), all `client:load`. Everything
  else (navbar chrome, about, stats, workflow, services, team, blog,
  clients, footer columns, copyright bar) is static `.astro` markup
  with zero client JS.

Tessera lives in `apps/tessera` and uses shared components from
`packages/ui` (`cn`, `ButtonLink` in the hero island).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name
"Tessera", anchor links to the page's sections, a dark-mode toggle,
and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Tessera page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Tessera"
- **AND** it SHALL show links to Home, About, Project, Services, Team,
  Blog, and Contact

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle label SHALL read "Light mode" while dark and
  "Dark mode" while light

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** the menu SHALL list every nav link
- **AND** the user SHALL be able to close the menu with the close
  control or by following a link inside it

### Requirement: Hero slider

The system SHALL render a two-slide hero slider that auto-advances
every six seconds and supports manual navigation.

#### Scenario: First slide content

- **GIVEN** the page is rendered
- **WHEN** the hero loads
- **THEN** it SHALL show the subheading "Architecture Firm", the
  heading "We Love Modern Designs", a supporting paragraph, and a
  "View our works" button linking to `#projects`

#### Scenario: Second slide content

- **GIVEN** the first slide is displayed
- **WHEN** the user advances the slider
- **THEN** it SHALL show the subheading "Since - 2018" and the
  heading "We Create Amazing Architecture Designs"

#### Scenario: Slider navigation

- **GIVEN** any slide is displayed
- **WHEN** the user presses the next or previous button, or a dot
  indicator
- **THEN** the slider SHALL show the corresponding slide

#### Scenario: Auto-advance

- **GIVEN** the hero is displayed and left alone
- **WHEN** six seconds elapse
- **THEN** the slider SHALL advance to the next slide

### Requirement: About section

The system SHALL render an about section with an image, an "About"
eyebrow, a headline, a supporting paragraph, and a read-more link.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the eyebrow "About"
- **AND** it SHALL show the heading "We are the best Interior,
  Exterior &amp; Architecture Firm"
- **AND** it SHALL show a read-more link to `#projects`

### Requirement: Stats band

The system SHALL render a stats band with four counters and labels.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the values 25, 600, 1200 and 300
- **AND** each stat SHALL carry its label (Years of Experience, Happy
  Clients, Finished Projects, Working Days)

### Requirement: Work flow

The system SHALL render a work flow section with three steps.

#### Scenario: Work flow content

- **GIVEN** the page is rendered
- **WHEN** the work flow section is displayed
- **THEN** it SHALL show the heading "Our Work Flow"
- **AND** it SHALL show the steps "Perfectly Design", "Carefully
  Planned", and "Smartly Execute"

### Requirement: Services

The system SHALL render a services section with four services, each
with an icon and a description.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL show the services Design, Industrial Design,
  Architecture Support, and Renovation

### Requirement: Featured projects

The system SHALL render a projects section with filter tabs and a
grid of eight project cards.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL show the heading "Featured Projects"
- **AND** it SHALL show eight project cards, each with a title and a
  category

#### Scenario: Project filtering

- **GIVEN** the projects section is displayed
- **WHEN** the user presses the Exterior or Landscape filter tab
- **THEN** the grid SHALL show only projects of that category
- **AND** pressing "All Work" SHALL restore all eight projects

### Requirement: Testimonials

The system SHALL render a testimonials carousel with quotes and
navigation.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Our satisfied customer says"
- **AND** it SHALL show a quote with the author "Garreth Smith" and a
  role

#### Scenario: Testimonials navigation

- **GIVEN** a testimonial is displayed
- **WHEN** the user advances the carousel
- **THEN** a different testimonial SHALL be displayed
- **AND** going back SHALL restore the first one

### Requirement: Team

The system SHALL render a team section with three members.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Our Architect Team"
- **AND** it SHALL show the member "John Wilson" with the role
  "Co-Founder / CEO"
- **AND** it SHALL show two "David Smith" members with the role
  "Architect"

### Requirement: Blog

The system SHALL render a blog section with three recent posts.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Recent Blog"
- **AND** it SHALL show three posts, each with a date, an author, a
  comment count, and a title

### Requirement: Clients

The system SHALL render a clients strip with seven client logos.

#### Scenario: Clients content

- **GIVEN** the page is rendered
- **WHEN** the clients section is displayed
- **THEN** it SHALL show the heading "Our Clients"
- **AND** it SHALL show seven client logo items

### Requirement: Footer

The system SHALL render a footer with a brand blurb, Links and
Services columns, a newsletter form, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand name "Tessera" and a blurb
- **AND** it SHALL show a "Links" column with Home, About, Services,
  Projects, and Contact
- **AND** it SHALL show a "Services" column with Architectural
  Design, Interior Design, Exterior Design, Lighting Design, and
  AutoCAD Service
- **AND** it SHALL show a "Newsletter" heading with an email form
- **AND** it SHALL show a copyright line

#### Scenario: Newsletter validation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an invalid email address
- **THEN** the form SHALL show an error message and SHALL NOT submit

#### Scenario: Newsletter success

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits a valid email address
- **THEN** the form SHALL show a success message

### Requirement: Page composition

The system SHALL compose all sections in a single static page with
landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the build has completed
- **WHEN** `dist/index.html` is inspected
- **THEN** the page SHALL compose the navbar in the banner position,
  the sections in the main landmark, and the footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Tessera — Architecture
  Template"

### Requirement: Island budget

Interactive behaviour SHALL live in exactly five React islands —
`NavControls`, `Hero`, `Projects`, `Testimonials` and
`NewsletterForm`, all with `client:load`. Every other band SHALL be
static `.astro` markup with zero client JS.

#### Scenario: Five islands

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** exactly five ship, each with `client="load"`
- **AND** the static bands (navbar chrome, about, stats, workflow,
  services, team, blog, clients, footer columns, copyright bar)
  contain no island wrappers

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), name every icon-only control with `aria-label`,
mark decorative glyphs `aria-hidden`, expose the sliders' state with
`aria-current`/`aria-live`, and carry descriptive alternative text on
content images (the about, project and team photos; the blog covers
are decorative `alt=""` as in the reference).

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is rendered
- **WHEN** a screen reader walks the landmarks
- **THEN** one `header`, one `main`, one `footer` and the named
  sections are announced
- **AND** every icon-only control exposes an accessible name and every
  decorative glyph is `aria-hidden`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer (binding rule 5).
The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/tessera/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name used as an identifier
— code, comments, CSS, markup, metadata and filenames included.
Provenance lives only in this spec, `TEMPLATES.md` and the PR text;
where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead. The
word "Tessera" and the design's own copy ("Interior", "Exterior",
"Architecture") occur as ordinary content — never as provenance and
never as the source name (the app is Tessera).

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/tessera/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Deliberate deviations from the reference

- **Placeholder imagery.** Every photograph is a deterministic
  `picsum.photos` seed (`tessera-hero`, `tessera-about`,
  `tessera-stats`, `tessera-work-1…8`, `tessera-team-1…3`,
  `tessera-blog-1…3`); no asset is downloaded.
- **Icons.** lucide geometries (PenTool, ClipboardList, Rocket,
  PencilRuler, Factory, HardHat, Hammer, Calendar, User,
  MessageSquare, ChevronLeft/Right, Menu, X, ArrowRight) replace the
  reference's icon subset — inline SVG in the static bands
  (`Icon.astro`) and in the React islands; `BrandIcon.astro` carries
  the four social marks (Facebook, X, Instagram, LinkedIn).
- **Island split.** The React port ships one `Navbar` component
  holding wordmark, links, toggle and menu, and one `Footer` holding
  the form. Here the wordmark and the desktop link list are static
  `.astro` markup (they need no behaviour) and only the toggle,
  hamburger and mobile menu ship as `NavControls`; the footer's
  columns are static and only the newsletter form ships as
  `NewsletterForm`. The slider, filter tabs and testimonial carousel
  keep their own islands (`Hero`, `Projects`, `Testimonials`).
- **Document title.** The React port sets `document.title` in a
  `useEffect`; the static page sets the same string in `<head>` — no
  JS needed.
- **Copy.** The React port's copy is ported 1:1 — the design's own
  wording kept as content.
- **Naming and provenance.** The source template's name is never used
  as an identifier in `apps/tessera` — no title, wordmark, heading,
  comment, filename or component name carries it (the app is
  Tessera). The ColorLib provenance lives only here, in `TEMPLATES.md`
  and in the PR text.

## Verification checklist

- [x] Navigation bar — "Tessera." wordmark, seven anchor links on the sticky white bar, dark-mode toggle, hamburger mobile menu with seven links closing on link click (React island `NavControls`)
- [x] Hero slider — two slides ("Architecture Firm / We Love Modern Designs" and "Since - 2018 / We Create Amazing Architecture Designs") with 6 s autoplay, prev/next chevrons, dot indicators and the "View our works" ButtonLink (React island `Hero`)
- [x] About section — "About" eyebrow, "We are the best Interior, Exterior &amp; Architecture Firm" heading, Little Blind Text paragraph, "Read more" → `#projects`
- [x] Stats band — 25 / 600 / 1200 / 300 with their four labels over the `tessera-stats` backdrop under `bg-brand/90`
- [x] Work flow — "Our Work Flow" + Perfectly Design / Carefully Planned / Smartly Execute in 100px brand circles
- [x] Services — "Our Services" + Design / Industrial Design / Architecture Support / Renovation
- [x] Featured projects — four `aria-pressed` filter tabs over eight `tessera-work-1…8` cards, filtering restores all eight (React island `Projects`)
- [x] Testimonials — "Our satisfied customer says" + the Garreth Smith quote carousel with prev/next (React island `Testimonials`)
- [x] Team — "Our Architect Team" + John Wilson (Co-Founder / CEO) and two David Smith (Architect) members
- [x] Blog — "Recent Blog" + three posts with Calendar / User / MessageSquare meta rows and decorative `alt=""` covers
- [x] Clients — "Our Clients" + seven "Client Logo N" items
- [x] Footer — "Tessera" wordmark + blurb, three social circles, Links + Services columns, "Newsletter" form (error/success states), copyright + Component Dock credit (React island `NewsletterForm`)
- [x] Page composition — header/main/footer landmarks, title "Tessera — Architecture Template", Poppins 300–800 Google Fonts link
- [x] Island budget — exactly five `astro-island` elements (`client="load"`): NavControls, Hero, Projects, Testimonials, NewsletterForm
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
