# Template: Newsstand (Magazine & Blog Template)

## Purpose

Newsstand is a single-page magazine/blog landing template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Webmag" website template design (see TEMPLATES.md — TWO copies: lines
296 + 2304; mark ALL `[x]` when done), built under a different name with
the monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript,
with React islands only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Webmag" — modern magazine & blog template
  (source: https://colorlib.com/wp/template/webmag/).
- **Primary reference:** the finished React recreation in
  `free-react-templates/apps/newsstand` (same assigned name, same copy,
  same measured tokens), ported section-for-section.
- **Secondary reference:** live preview
  https://preview.colorlib.com/theme/webmag/ and the screenshot in
  TEMPLATES.md (`webmag-free-template.jpg`, 1200×946): a light,
  minimalist tech-magazine landing page. Fixed white 70px header with a
  thin `#dfe3eb` bottom hairline — uppercase "Newsstand" wordmark left,
  category nav links (News, Popular, Web Design, JavaScript, CSS,
  TypeScript) as hairline-divided cells that hover to their category
  color, hamburger + search icons right. Category color-coding is the
  signature: every post card carries a small uppercase category badge
  (green Web Design, orange JavaScript, purple CSS, blue TypeScript).
  Section 1 (white): "Recent Posts" heading + six image cards in a 3×2
  grid (image with a dark bottom gradient overlay holding badge, date
  and bold 18px title) beside a "Most Read" thumbnail-row sidebar.
  Section 2: grey band (`#f8f9fb` with `#dfe3eb` hairlines) with a
  centered "Featured Posts" heading and two large rounded cards.
  Section 3 (white): four more cards + a bordered ad placeholder beside
  a sidebar with Most Read, Categories (colored links + counts) and
  Tags pills. Light white footer: wordmark + Privacy Policy /
  Advertisement links + copyright, About Us and Categories link
  columns, and a "Join our Newsletter" form with a 48px square orange
  paper-plane button plus five round social icons.
- **Section order (1:1):**
  1. Header (`header` fixed top, height 70px, white bg, `border-b
#dfe3eb`, z-90): wordmark left; nav ul — News, Popular, Web Design
     (cat-1), JavaScript (cat-2), CSS (cat-3), TypeScript (cat-4), each
     a `px-5` cell with an inset right hairline
     (`shadow-[inset_-1px_0_0_0_#dfe3eb]`) and a category-colored hover;
     right: hamburger (`aria-controls="nav-aside"`, "Open menu") +
     search ("Open search") toggles, both with `aria-expanded`.
  2. Search overlay (`.search-form`, covers the nav area when open):
     white bg, 46px input with 2px `#dfe3eb` border, 8px radius, light
     300 weight, placeholder "Enter Your Search ...", orange focus
     border + `focus:ring-brand/15`, submit + close controls, Escape
     closes.
  3. Off-canvas aside drawer (`#nav-aside`, right, 320px, opens from
     the hamburger): wordmark + close, stacked nav links, a "Recent
     Posts" widget list (thumbnail + title rows), a "Follow us" block
     with social icon links; `role="dialog" aria-modal`.
  4. Section 1 (white, `lg:grid-cols-[2fr_1fr]`): main column —
     `.section-title` h2 "Recent Posts" (28px, capitalized, 40px bottom
     margin) + six post cards (`sm:grid-cols-2 lg:grid-cols-3`);
     sidebar — h2 "Most Read" + four `.post-widget` rows (105×70
     thumbnail + 15px title link).
  5. Section 2 (`section-grey`): `border-y border-line bg-grey`, h2
     "Featured Posts" centered, two large cards (`md:grid-cols-2`,
     1200×675 images, `h-72 md:h-96`).
  6. Section 3 (white): main — h2 "Featured Posts" + four cards
     (`sm:grid-cols-2`) + the ad box (bordered, "Advertisement" label,
     300×250 image); sidebar — h2 "Most Read" + the four widget rows,
     "Categories" (four colored links with colored count badges: Web
     Design 340, JavaScript 74, TypeScript 41, CSS 35), and the Tags
     pill list (Chrome, CSS, Tutorial, Backend, TypeScript, Design,
     Development, JavaScript, Website).
  7. Footer (`footer` light/white, `mt-10 pb-10`, `lg:grid-cols-12`):
     col-5 wordmark → Privacy Policy / Advertisement nav + 13px muted
     copyright; col-4 two link columns "About Us" (About Us, Join Us,
     Contacts) and "Categories" (Web Design, JavaScript, CSS,
     TypeScript); col-3 "Join our Newsletter" + label "Email address" +
     email input ("Enter your email") + 48px square orange paper-plane
     submit (`aria-label="Subscribe"`) + five round social links
     (Facebook, X, Pinterest, YouTube, TikTok); then the centered
     Component Dock credit line.
- **Design tokens (from the reference stylesheet):**
  - Brand orange **#FF8700** — newsletter button bg, cat-2 badge/nav
    hover, post-title hover, focus rings (`brand/15`). `@theme`
    `--color-brand`; hover shade `--color-brand-dark` **#E67A00**.
  - Category accents: cat-1 green **#4BB92F** (Web Design) · cat-2
    orange (brand) (JavaScript) · cat-3 purple **#8D00FF** (CSS) ·
    cat-4 blue **#0078FF** (TypeScript).
  - Neutrals: ink **#212631** (headings) · body **#3D455C** · muted
    **#5C6A7D** · hairline **#DFE3EB** (`--color-line`) · grey band
    **#F8F9FB** (`--color-grey`).
  - Fonts: **Nunito** (body, `--font-sans`) + **Nunito Sans**
    (headings, `--font-heading`), one Google Fonts link in
    `index.astro` requesting `Nunito:wght@300;400;600;700` +
    `Nunito+Sans:wght@700;800`.
  - Radii: cards 10px, inputs 8px, newsletter button 6px, badges 4px.
- **Placeholder images:** seeded picsum
  `https://picsum.photos/seed/newsstand-<n>/<w>/<h>` — 800×500 cards,
  1200×675 large cards, 150×100 widget thumbs, 300×250 ad.

### Astro-specific decisions (stack conventions, docs/conventions.md)

- Static sections are `.astro` components with zero shipped JS:
  RecentPosts, FeaturedGrey, PostsSidebar (with AdBox,
  CategoriesWidget, TagsWidget), PostCard, PostWidget, SectionTitle,
  Footer, SocialIcon — they import data and render markup.
- Exactly TWO `client:load` islands ship: Navbar (search-overlay +
  aside-drawer open state; its sub-components SearchOverlay and
  AsideDrawer live inside the island) and NewsletterForm (footer
  newsletter submit state, mounted from Footer.astro). Each island is
  `.tsx`, fully covered by vitest at 100%; `.astro` files are excluded
  from the coverage provider (they cannot be instrumented) and are
  verified by `npx astro check` plus the build-output test.
- `SubmitEvent<HTMLFormElement>` (not the deprecated `React.FormEvent`)
  types the newsletter submit handler — repo convention.
- Island-only twins exist where an island renders shared markup a
  static section also renders: `PostWidget.tsx` + `SocialIcon.tsx`
  (used by the AsideDrawer island) mirror the `.astro` twins used by
  the static sections (a React island cannot render an `.astro`
  component).
- `siteDescription` (meta description) exists only in the Astro port —
  the React entry sets `document.title` from JS instead; the static
  `<title>` and `<meta name="description">` ship in `index.astro`.
- The React reference's decorative `href="#"` anchors stay verbatim
  (iteration-246 precedent).

## Requirements

### Requirement: Header navigation

The system SHALL render a fixed white header with the brand wordmark,
category nav links with hairline dividers, a search toggle and an
aside-menu toggle.

#### Scenario: Header content

- **GIVEN** the Newsstand page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the brand wordmark "Newsstand" on the
  left, styled uppercase bold
- **AND** SHALL show nav links for News, Popular, Web Design,
  JavaScript, CSS and TypeScript, each a cell with an inset right
  hairline divider and a category-colored hover state
- **AND** SHALL show a hamburger aside toggle ("Open menu",
  `aria-controls="nav-aside"`) and a search toggle ("Open search") on
  the right, both exposing `aria-expanded="false"` while closed

#### Scenario: Collapsed SSR state

- **GIVEN** `dist/index.html` is inspected
- **WHEN** the header markup is read
- **THEN** the search overlay and the aside drawer SHALL NOT be
  present (both unmount while closed)
- **AND** both toggles SHALL ship `aria-expanded="false"`

### Requirement: Search overlay

The system SHALL provide a search overlay covering the header with a
search input and a visible focus ring.

#### Scenario: Search open/close

- **GIVEN** the header is rendered
- **WHEN** the user activates the search button
- **THEN** an overlay SHALL cover the nav area with a `role="search"`
  form and a search input (placeholder "Enter Your Search ...")
- **AND** the toggle SHALL report `aria-expanded="true"` while open

#### Scenario: Escape and submit

- **GIVEN** the search overlay is open
- **WHEN** the user presses Escape or activates the close control
- **THEN** the overlay SHALL close (unmount)
- **AND** submitting the form SHALL clear the query and close the
  overlay

### Requirement: Aside drawer

The system SHALL render an off-canvas drawer with nav links, a "Recent
Posts" widget list and "Follow us" social links.

#### Scenario: Drawer content

- **GIVEN** the aside drawer is opened from the hamburger toggle
- **THEN** it SHALL be a `role="dialog" aria-modal="true"` region
  labelled "Menu drawer"
- **AND** SHALL show the same six nav links stacked
- **AND** SHALL show a "Recent Posts" heading with three thumbnail +
  title rows
- **AND** SHALL show a "Follow us" heading with five social icon links
- **AND** SHALL show a close control ("Close menu") that unmounts the
  drawer

### Requirement: Recent Posts section

The system SHALL render a "Recent Posts" section with a 3-column grid
of six image post cards beside a "Most Read" sidebar.

#### Scenario: Post cards

- **GIVEN** the Recent Posts section is displayed
- **THEN** it SHALL show the heading "Recent Posts" (28px, capitalized)
- **AND** SHALL show six post cards, each with an image, a colored
  category badge, a date and a bold title link overlaid on a dark
  bottom gradient
- **AND** the grid SHALL be 1 column on mobile, 2 at `sm`, 3 at `lg`

#### Scenario: Category badges

- **GIVEN** a post card is rendered
- **WHEN** the category badge is inspected
- **THEN** the badge SHALL be uppercase, small and colored by category
  (Web Design `#4BB92F`, JavaScript `#FF8700`, CSS `#8D00FF`,
  TypeScript `#0078FF`)

#### Scenario: Most Read sidebar

- **GIVEN** the section sidebar is displayed
- **THEN** it SHALL show the heading "Most Read"
- **AND** SHALL show four rows, each a 105×70 thumbnail plus a 15px
  title link

### Requirement: Featured Posts grey section

The system SHALL render a grey band section with a centered "Featured
Posts" heading and two large post cards.

#### Scenario: Grey band content

- **GIVEN** the grey section is displayed
- **THEN** it SHALL have the `#F8F9FB` background with `#DFE3EB` top
  and bottom hairlines
- **AND** SHALL show the centered heading "Featured Posts"
- **AND** SHALL show two large rounded cards (image + overlay badge,
  date and title)

### Requirement: Second posts section with sidebar widgets

The system SHALL render a white section with four post cards plus an
ad box and sidebar widgets for Most Read, Categories and Tags.

#### Scenario: Posts and ad

- **GIVEN** the section is rendered
- **THEN** it SHALL show the heading "Featured Posts" with four post
  cards
- **AND** SHALL show a bordered ad box with an "Advertisement" label
  and a 300×250 placeholder image

#### Scenario: Categories widget

- **GIVEN** the sidebar is displayed
- **THEN** it SHALL show the heading "Categories"
- **AND** SHALL show four category links (Web Design 340, JavaScript
  74, TypeScript 41, CSS 35), each tinted with its category color and
  carrying a colored count badge

#### Scenario: Tags widget

- **GIVEN** the sidebar is displayed
- **THEN** SHALL show nine tag pill links (Chrome, CSS, Tutorial,
  Backend, TypeScript, Design, Development, JavaScript, Website) that
  hover to the brand orange

### Requirement: Footer

The system SHALL render a light footer with the brand, legal links,
copyright, About/Categories link columns, a newsletter form and social
icons.

#### Scenario: Footer content

- **GIVEN** the Newsstand page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the wordmark with Privacy Policy and
  Advertisement links and a copyright line carrying the build-time year
- **AND** SHALL show an "About Us" link column (About Us, Join Us,
  Contacts) and a "Categories" link column (Web Design, JavaScript,
  CSS, TypeScript)
- **AND** SHALL show a "Join our Newsletter" form with an "Email
  address" label, an email input ("Enter your email") and a 48px
  square orange paper-plane submit button (`aria-label="Subscribe"`)
- **AND** SHALL show five social icon links (Facebook, X, Pinterest,
  YouTube, TikTok)

#### Scenario: Newsletter submit

- **GIVEN** the newsletter form (island) is rendered
- **WHEN** the user submits a valid email
- **THEN** the form SHALL be replaced by a `role="status"` confirmation
  ("Thanks for subscribing!")
- **AND** submitting an invalid address SHALL NOT confirm (the invalid
  branch is exercised directly in tests)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner
landmark, a main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Newsstand page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header in the banner landmark,
  the three sections (Recent posts → Featured posts → Featured posts
  with sidebar) in the main landmark, and the footer in the
  contentinfo landmark, in that order
- **AND** the document title SHALL be "Newsstand — Magazine & Blog
  Template"

#### Scenario: Static-first rendering

- **GIVEN** the page is exported by `astro build`
- **WHEN** `dist/index.html` is inspected
- **THEN** the static sections SHALL ship as plain HTML with no runtime
  JS of their own
- **AND** exactly two `client="load"` islands SHALL hydrate (Navbar,
  NewsletterForm)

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
under `apps/newsstand/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/newsstand/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npm run spec:validate` passes for
      `openspec/specs/template-newsstand`
- [ ] `npx astro check` clean inside `apps/newsstand`
- [ ] `npx eslint .` reports 0 errors
- [ ] `npx vitest run` all green with 100% lines/functions/branches/
      statements (islands + data instrumented; `.astro` files excluded
      per docs/verification.md)
- [ ] Build-output test asserts the exported HTML: section order,
      landmarks, exactly two `<astro-island client="load">` mounts
      (Navbar, NewsletterForm), collapsed search/drawer SSR state,
      picsum images, Google Fonts link, Component Dock footer link
- [ ] `npm run build` succeeds and produces `apps/newsstand/dist/`
- [ ] Section order matches the reference 1:1: fixed header → Recent
      Posts + Most Read → grey Featured Posts band → Featured Posts +
      widgets → light footer
- [ ] Brand orange `#FF8700` + category accents in `@theme`; Nunito +
      Nunito Sans loaded via ONE Google Fonts link
