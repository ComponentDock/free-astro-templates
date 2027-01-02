# Template: Typeface (Minimal Blog Website Template)

## Purpose

Typeface is a minimal blog/magazine home-page template in the
free-astro-templates monorepo. It is an Astro recreation of the free
"Wordify" website template design (see TEMPLATES.md — ONE copy: line 297;
mark `[x]` when done), built under a different name with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with React
islands only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Wordify" — minimal blog one-pager (purple utility
  bar, huge centered serif-style logo, uppercase nav with dropdowns,
  full-bleed hero slider of featured posts, "Latest Posts" card grid with
  pagination, sidebar with search/bio/popular posts/categories/tags, dark
  footer; source: https://colorlib.com/wp/template/wordify/).
- **Primary reference:** the finished React recreation in
  `free-react-templates/apps/typeface` (same assigned name, same copy,
  same measured tokens), ported section-for-section.
- **Secondary reference:** live preview
  https://preview.colorlib.com/theme/wordify/ and the screenshot in
  TEMPLATES.md (`wordify-free-template.jpg`, 1200×946): solid purple strip
  on top with small white social icons left and a search field right;
  huge centered black "Wordify" logo (Josefin Sans, looks serif at 90px);
  uppercase gray nav (HOME BUSINESS TRAVEL CATEGORIES ABOUT CONTACT); large
  hero photo with a purple category tag, author avatar + name + date +
  comment count, white headline "How to Find the Video Games of Your
  Youth", excerpt, and white slider dots; below, the "Latest Posts"
  heading and a card grid (2-col main grid + sidebar search box), with
  purple accents on the pagination. The whole page sits on a framed white
  sheet: 20px page padding + a 1px `#efefef` border (no top border) over
  the textured `#ccc` page background.
- **Section order (1:1):**
  1. Top bar (`div.top-bar`, bg `#6610f2`): 4 social icons left —
     Twitter/Facebook/Instagram/Youtube — at 50% white opacity (100% on
     hover), search form right (input bg `#510bc4`, focus `#3d0894`,
     placeholder "Type keyword to search...", white search icon).
  2. Logo wrap (`div.logo-wrap`): centered `h1.site-logo` "Typeface" in
     Josefin Sans 90px desktop / 40px mobile, black, with a mobile-only
     hamburger toggle (Menu/X icons) on the left.
  3. Navbar (`nav.navbar`, transparent bg): uppercase 16px links with
     `.05em` letter-spacing — Home (active, `aria-current="page"`),
     Business, Travel (dropdown: Asia, Europe, Dubai, Africa, South
     America), Categories (dropdown: Lifestyle, Food, Adventure, Travel,
     Business), About, Contact; dropdowns open on click with a
     `#6610f2` hover/active background; mobile collapse (bg `#e6e6e6`)
     stacks every link + its children when the hamburger is open.
  4. Hero slider (`section` → `div.owl-carousel.home-slider`): 3 slides,
     500px, full-width background image with a 30% black overlay (40% on
     hover), purple category badge (Food/Travel/Sports), post meta (30px
     circular avatar + author + bullet + "March 15, 2018" + bullet +
     comment count), white h3 headline "How to Find the Video Games of
     Your Youth", white excerpt capped at 50% width on desktop; dot
     indicators bottom center (10px circles, 2px white border, active
     solid white), prev/next arrows revealed on hover, 5000 ms autoplay
     wrapping.
  5. Latest Posts (`section`): h2 "Latest Posts" + 8 blog cards in a
     2-column grid (1 column on mobile): image, content body framed by a
     1px `#efefef` border (no top border), post meta, 18px black title,
     gray excerpt; hovering a card dims it to ~70% opacity, lifts 1px,
     and shows a soft shadow. Pagination below: ‹ 1 2 3 4 5 › as 40px
     circular buttons, active/hover `#6610f2` with white text.
  6. Sidebar (right, 340px): search box (input bg `#f7f7f7`, no border,
     search icon, placeholder "Type a keyword and hit enter"); bio card
     (circular avatar with 4px white border + shadow popping over the
     card top, "David Craig", paragraph, rounded primary "Read my bio"
     button, 4 social icons); "Popular Posts" (3 horizontal rows:
     thumbnail + 18px title + date); "Categories" (Food 12, Travel 22,
     Lifestyle 37, Business 42, Adventure 14 with dotted separators and
     the count right-aligned in `#ccc`); "Tags" tagcloud (Travel,
     Adventure, Food, Lifestyle, Business, Freelancing).
  7. Footer (`footer.site-footer`, bg `#262626`, 5em padding): 4 columns
     — About Us (uppercase 14px `.2em` heading, image, paragraph, "Read
     More" link), Latest Post (3 horizontal entries, white titles +
     date/comment meta), Quick Links (About Us, Travel, Adventure,
     Courses, Categories), Social (Twitter, Facebook, Instagram, Vimeo,
     Youtube with icons); copyright bar "Copyright © <year> All Rights
     Reserved | Made with ♥ by Typeface"; then the Component Dock credit
     line.
- **Design tokens extracted from the reference CSS (measured in the React
  port):**
  - Brand purple **#6610f2** — top-bar bg, category badge bg, dropdown
    hover/active bg, pagination hover/active bg, slider dot active, primary
    button bg. Hover **#8540f5**.
  - Dark purple **#510bc4** (top-bar search input bg), focus **#3d0894**.
  - Dark footer **#262626**; card/body-frame border **#efefef**; lines
    **#e6e6e6**; sidebar input **#f7f7f7**; category dotted border
    **#dee2e6**; page bg **#ccc**; text body **#6c757d**; headings
    **#000**; post-meta **#b3b3b3**.
  - Fonts: headings + logo **"Josefin Sans"**; body **"Inconsolata"**
    monospace, weight 300, 18px, line-height 1.9 — ONE Google Fonts link
    requesting `Inconsolata:wght@300;400` + `Josefin+Sans:wght@400;600;700`.
  - Body frame: 20px page padding + 1px `#efefef` border (no top border)
    on the `#ccc` page background; buttons/inputs radius 0 (sharp); the
    bio button adds `rounded`.
- **Placeholder images:** seeded picsum
  `https://picsum.photos/seed/typeface-<n>/<w>/<h>` — slider 1600×900,
  blog cards 600×400, avatars 60/200, popular/footer thumbs 120×120,
  footer about image 400×260. Icons: lucide glyphs (Search,
  MessageCircle, Menu, X, ChevronDown, ChevronLeft/Right) + inline-SVG
  brand paths (simple-icons data) for the social stacks.

### Astro-specific decisions (stack conventions, docs/conventions.md)

- Static sections are `.astro` components with zero shipped JS:
  TopBar, BlogGrid, Sidebar, Footer, PostMeta, SocialIcon — they import
  data and render markup (lucide glyphs render at build time, no client
  JS).
- Exactly THREE `client:load` islands ship: **Header** (the Logo block +
  Navbar subtree — the hamburger toggle lives in the logo and the
  collapsible panel in the nav, so they share one island; dropdown open
  state too), **HeroSlider** (slide index + autoplay + dots/arrows) and
  **Pagination** (active-page state, mounted from BlogGrid.astro). Each
  island is `.tsx`, fully covered by vitest at 100%; `.astro` files are
  excluded from the coverage provider (they cannot be instrumented) and
  are verified by `npx astro check` plus the build-output test.
- Island-only twin: `PostMeta.tsx` mirrors `PostMeta.astro` (the hero
  island renders the same meta row the static blog cards render — a
  React island cannot render an `.astro` component).
- `siteDescription` (meta description) exists only in the Astro port —
  the React entry sets `document.title` from JS instead; the static
  `<title>` and `<meta name="description">` ship in `index.astro`.
- The React reference's decorative `href="#"` anchors stay verbatim
  (iteration-247 precedent).

## Requirements

### Requirement: Top utility bar

The system SHALL render a purple top bar with social icons on the left
and a search field on the right.

#### Scenario: Top bar content

- **GIVEN** the Typeface page is rendered
- **WHEN** the page loads
- **THEN** the top bar SHALL have a solid #6610f2 background with small
  white social icons (Twitter, Facebook, Instagram, Youtube) on the left
  at 50% opacity (100% on hover)
- **AND** the top bar SHALL show a search input on the right with a dark
  purple (#510bc4) background, white text, a search icon, and the
  placeholder "Type keyword to search..." (focus background #3d0894)

### Requirement: Site logo

The system SHALL render the brand as a huge centered logo below the top
bar.

#### Scenario: Logo content

- **GIVEN** the Typeface page is rendered
- **WHEN** the page loads
- **THEN** the logo SHALL read "Typeface" in Josefin Sans at ~90px in
  black, centered (40px on mobile)
- **AND** on mobile SHALL a hamburger toggle be shown to open the nav
  menu

### Requirement: Navigation bar

The system SHALL render an uppercase nav with plain links and two
dropdowns.

#### Scenario: Navbar content

- **GIVEN** the navbar is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the links Home (active), Business,
  Travel, Categories, About, and Contact in uppercase 16px with .05em
  letter-spacing on a transparent background
- **AND** the Travel dropdown SHALL contain Asia, Europe, Dubai, Africa,
  and South America
- **AND** the Categories dropdown SHALL contain Lifestyle, Food,
  Adventure, Travel, and Business
- **AND** dropdown items SHALL highlight with a #6610f2 background on
  hover and when active

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered on a narrow viewport
- **WHEN** the user activates the hamburger toggle
- **THEN** the nav links SHALL be reachable via the collapsible menu
  (aria-expanded toggled) with a #e6e6e6 background

### Requirement: Hero slider

The system SHALL render a full-width hero carousel of featured posts.

#### Scenario: Slider content

- **GIVEN** the hero slider is rendered
- **WHEN** the page loads
- **THEN** the slider SHALL show one featured post slide at a time
  (~500px tall, full-width background image with a 30% black overlay)
- **AND** each slide SHALL show a purple category badge (Food / Travel /
  Sports), the post meta (circular 30px author avatar, author name,
  bullet, date "March 15, 2018", bullet, comment count), a white
  headline "How to Find the Video Games of Your Youth", and a white
  excerpt
- **AND** the overlay text SHALL be constrained to ~50% width on desktop
  (full width on mobile)

#### Scenario: Slider navigation

- **GIVEN** the hero slider is displayed
- **WHEN** the user clicks the dot indicators or the prev/next arrows
- **THEN** the visible slide SHALL change accordingly
- **AND** the active dot SHALL be a solid white 10px circle with a 2px
  white border (inactive dots have 50%-white borders)
- **AND** the arrows SHALL be revealed on hover over the slider

### Requirement: Latest Posts grid

The system SHALL render the "Latest Posts" section with a two-column
card grid and pagination.

#### Scenario: Blog card grid

- **GIVEN** the Latest Posts section is rendered
- **WHEN** the page loads
- **THEN** the section SHALL show the heading "Latest Posts"
- **AND** it SHALL render eight blog cards in a 2-column grid (1 column
  on mobile), each with a thumbnail image, a content body framed by a
  1px #efefef border (no top border), the post meta (avatar, author,
  date, comment count), an 18px black title "How to Find the Video Games
  of Your Youth", and a short gray excerpt
- **AND** hovering a card SHALL dim it to ~70% opacity, lift it 1px, and
  show a soft shadow

#### Scenario: Pagination

- **GIVEN** the blog grid is rendered
- **WHEN** the page loads
- **THEN** a centered pagination SHALL show ‹, 1–5, and › as 40px
  circular buttons
- **AND** the active page and hovered buttons SHALL use a #6610f2
  background with white text

### Requirement: Sidebar

The system SHALL render a right sidebar with search, author bio,
popular posts, categories, and tags.

#### Scenario: Search box

- **GIVEN** the sidebar is rendered
- **WHEN** the page loads
- **THEN** the first sidebar box SHALL contain a search input with a
  #f7f7f7 background, no border, a search icon, and the placeholder "Type
  a keyword and hit enter"

#### Scenario: Author bio

- **GIVEN** the sidebar is rendered
- **WHEN** the page loads
- **THEN** the bio box SHALL show a circular avatar with a 4px white
  border and shadow, the name "David Craig", a short bio paragraph, a
  rounded primary "Read my bio" button, and a row of social icons

#### Scenario: Popular posts

- **GIVEN** the sidebar is rendered
- **WHEN** the page loads
- **THEN** the "Popular Posts" box SHALL list three horizontal entries,
  each with a thumbnail, an 18px title, and a date meta line

#### Scenario: Categories and tags

- **GIVEN** the sidebar is rendered
- **WHEN** the page loads
- **THEN** the "Categories" box SHALL list Food (12), Travel (22),
  Lifestyle (37), Business (42), and Adventure (14) with dotted
  separators and the count right-aligned in #ccc
- **AND** the "Tags" box SHALL render a tagcloud with Travel, Adventure,
  Food, Lifestyle, Business, and Freelancing

### Requirement: Footer

The system SHALL render a dark footer with about, latest posts, link
columns, social links, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the footer is rendered
- **WHEN** the page loads
- **THEN** the footer SHALL have a #262626 background with white
  uppercase 14px .2em-letter-spacing column headings
- **AND** the "About Us" column SHALL show an image, a short paragraph,
  and a "Read More" link
- **AND** the "Latest Post" column SHALL list three horizontal entries
  with white titles and date/comment meta
- **AND** the "Quick Links" column SHALL list About Us, Travel,
  Adventure, Courses, and Categories
- **AND** the "Social" column SHALL list Twitter, Facebook, Instagram,
  Vimeo, and Youtube with icons
- **AND** the footer SHALL show a centered copyright bar with the
  current year and an original attribution (the source credit is
  replaced)

### Requirement: Page composition

The system SHALL compose all sections in a single page with proper
landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Typeface app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header (top bar + logo + navbar)
  in the banner landmark, the hero slider and Latest Posts + sidebar in
  the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Typeface — Minimal Blog Template"

#### Scenario: Static-first rendering

- **GIVEN** the page is exported by `astro build`
- **WHEN** `dist/index.html` is inspected
- **THEN** the static sections SHALL ship as plain HTML with no runtime
  JS of their own
- **AND** exactly three `client="load"` islands SHALL hydrate (Header,
  HeroSlider, Pagination)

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
under `apps/typeface/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/typeface/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npm run spec:validate` passes for
      `openspec/specs/template-typeface`
- [x] `npx astro check` clean inside `apps/typeface`
- [x] `npx eslint .` reports 0 errors
- [x] `npx vitest run` all green with 100% lines/functions/branches/
      statements (islands + data instrumented; `.astro` files excluded
      per docs/verification.md)
- [x] Build-output test asserts the exported HTML: section order,
      landmarks, exactly three `<astro-island client="load">` mounts
      (Header, HeroSlider, Pagination), collapsed nav/dropdown SSR
      state, picsum images, Google Fonts link, Component Dock footer
      link
- [x] `npm run build` succeeds and produces `apps/typeface/dist/`
- [x] Section order matches the reference 1:1: purple top bar → giant
      centered logo → uppercase nav → hero slider → Latest Posts +
      pagination → sidebar → dark footer
- [x] Brand purple `#6610f2` + dark purple `#510bc4`/`#3d0894` and the
      `#262626` footer in `@theme`; Josefin Sans + Inconsolata loaded
      via ONE Google Fonts link; body frame (20px padding + 1px
      `#efefef` border, no top border) reproduced on the `#ccc` page
