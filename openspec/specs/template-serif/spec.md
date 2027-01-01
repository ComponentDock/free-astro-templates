# Template: Serif (Blog Template)

## Purpose

Serif is a single-page blog homepage template in the free-astro-templates
monorepo. It is an original Astro recreation of the ColorLib "Sensive"
blog design (see TEMPLATES.md, lines 288 and 2295 — mark BOTH `[x]` when
done; both rows share one demo URL, ROW-MULTI ×2), built under a
DIFFERENT name (Serif — a neutral wordmark, per the monorepo naming
mandate), with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with THREE React islands: the header (sticky state,
Pages dropdown, mobile menu), the featured posts slider
(track/autoplay state), and the newsletter forms (subscribe state,
mounted twice — sidebar and footer). Everything else — the hero banner,
the recent-posts column, the pagination and the three remaining sidebar
widgets — ships as static `.astro` markup with zero JS.

The original is a magazine-style blog homepage: a white header with a
serif wordmark, centered nav (Home active / Archive / Category / Pages
▾ / Contact), social icons and a search icon; a 550px full-width hero
banner (mountain photo + dark overlay) with centered white category
label ("Tours & Travels"), a large serif headline ("Amazing Places on
earth") and a date; a carousel "featured" slider of 3-up cards (photo,
black "FASHION" label chip with orange text, serif title, "2 days ago"
meta, notch arrows); a two-column body — left column with 4 large
recent blog posts (photo with a white meta bar overlay "Admin /
January 12,2019 / 2 Comments", serif title, tag line, excerpt, black
READ MORE button with orange text) plus Previous/1/2/Next pagination,
and a right sidebar of four #f9f9ff widgets (Newsletter with black
SUBSCRIBE button, Category list with post counts, Popular Post
thumbnails, Tag cloud pills); and a pure-black footer with About Us /
Newsletter / Instagram Feed / Follow Us columns and a copyright bar.
Serif recreates that structure section-for-section with matching
layout, colors, typography, and content types (no source assets
copied).

## Design reference (replication findings)

- **Original:** ColorLib "Sensive" — free blog website template
  (source: https://colorlib.com/wp/template/sensive/).
  TEMPLATES.md in this repo has TWO copies of this item (lines 288 +
  2295 — ROW-MULTI, both carry the same react demo URL
  `componentdock-demo-serif.surge.sh`; flip BOTH rows `[x]` together).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/serif` (app source + `src/index.css`
  tokens + tests), ported section-for-section. **Secondary reference:**
  the live preview https://preview.colorlib.com/theme/sensive/ and the
  TEMPLATES.md screenshot (`sensive-free-template.jpg`): white header
  with dark serif logo + orange active link + small dark social icons;
  hero photo of a mountain landscape under a cool filter, centered
  white serif text; 3-up featured cards with a black uppercase label
  bar; left main column of large post images + black READ MORE buttons
  with orange arrows; right sidebar on a light lavender (#f9f9ff)
  background with orange widget-title underlines; near-black footer.
  Overall aesthetic: editorial magazine blog, serif headlines (Lora) +
  sans body (Source Sans Pro), orange-on-black accents, sharp (0
  radius) buttons.
- **Section order (1:1, from the React reference):**
  1. Header island (`<header>` wrapper): white bar `h-[70px] max-w-7xl`
     — serif wordmark "Serif" left (`font-serif text-2xl font-bold`),
     centered `lg:flex` menu nav (Home `aria-current="page"` in brand
     orange, Archive, Category, Pages ▾ with a ChevronDown, Contact —
     Lora 15px/700 `#3a414e`, `py-[30px]`, hover/active `#ff9907`),
     right cluster with four brand social icons (`text-[#222]`) + a
     Search icon button (`aria-label="Search"`). The Pages item
     (`aria-haspopup`/`aria-expanded`) reveals a white dropdown panel
     (`border-t-2 border-brand`, items invert to the blue gradient
     `#4dabff → #62ddff` on hover) on hover/focus and closes when the
     pointer/focus leaves. Past `scrollY > 100` the nav becomes `fixed
inset-x-0 top-0` with `shadow-[0_3px_16px_rgba(0,0,0,0.1)]`. A
     `lg:hidden` hamburger (`aria-label` Open/Close menu,
     `aria-controls` the mobile panel id) toggles a mobile nav panel
     that UNMOUNTS on close and whose links close it on click.
  2. Hero banner (static `Hero.astro`, `aria-label="Hero banner"`):
     `h-[550px]` full-bleed 1920×550 seeded photo under a
     `bg-black/30` overlay, centered white content — `h3` "Tours &
     Travels" (27px), `h1` "Amazing Places on earth" (`font-serif
text-4xl md:text-5xl` bold), `h4` "December 12, 2018" (18px).
  3. Featured slider island (`aria-label="Featured posts"`): a
     `translateX` track (`flex transition-transform duration-500`,
     `data-slider-track`) showing 3 of 6 cards (`w-1/3 shrink-0`
     each), auto-advancing every 5000 ms and wrapping; each card is a
     560×420 seeded photo (decorative `alt=""`), a black uppercase
     chip (`bg-coal px-10 py-1 text-[13px]` orange text), a serif `h3`
     title and a "2 days ago" `text-meta` line; notch prev/next
     buttons (`bg-arrow`, `-left-14`/`-right-14`, `lg:flex` only) wrap
     around at both ends, timer cleared on unmount.
  4. Two-column main grid (`max-w-7xl lg:grid-cols-12`, 8/12 + 4/12):
     - Recent posts (static `RecentPosts.astro`,
       `aria-label="Recent blog posts"`, `pb-10`, `gap-14` column):
       four posts — each a linked-layout article with an 800×450 seeded
       photo (`alt="Featured image for post N"`) carrying an absolute
       white meta bar (`max-w-[415px]`, "Admin / January 12,2019 / 2
       Comments"), `pt-[30px]` details: serif 27px `h3` title
       (group-hover → brand), `Tag: travel, life style, technology,
fashion` line, excerpt paragraph, and a black READ MORE anchor
       (`bg-coal px-[42px]` orange text, `hover:bg-brand
hover:text-ink-deep`) with an inline ArrowRight glyph.
     - Pagination (static `Pagination.astro`,
       `aria-label="Blog pagination"`): Previous / 1 / 2 / Next white
       `shadow-sm` pills (`hover:bg-coal hover:text-brand`), page 1
       `aria-current="page"` + `aria-label="Page 1"`.
     - Sidebar (static `Sidebar.astro`, `<aside>` with `gap-[30px]`):
       four `bg-widget px-[30px] py-12` widgets, each with an `h2`
       title carrying the `after:` 4px/20%-width orange underline:
       1. Newsletter (title + "Stay update with our latest" + the
          NewsletterForm ISLAND: 50px input, placeholder "Enter
          email", black SUBSCRIBE button, on submit the form is
          replaced by "Thanks for subscribing!").
       2. Category — five white rows `justify-between` with counts:
          Technology (03), Software (09), Lifestyle (12), Shopping
          (02), Food (10); hover → shadow + orange text.
       3. Popular Post — three 80×80 seeded thumbnails + "Admin |
          Dec 15" meta + serif bold title (hover → orange).
       4. Tags — eight white pill links (project, love, technology,
          travel, software, life style, design, illustration),
          `hover:bg-coal hover:text-brand`.
  5. Footer (static `Footer.astro`, `bg-black`): four columns —
     (a) serif wordmark "Serif" + "About Us" `h3` + blurb + orange
     "Learn more" link; (b) "Newsletter" `h3` + tagline + the
     NewsletterForm ISLAND variant footer (label sr-only "Enter your
     email", `bg-footer-input` 80%-width input + orange ArrowRight
     submit button `aria-label="Subscribe to newsletter"`, same
     success replacement); (c) "Instagram Feed" `h3` + a 3-col grid of
     six 100×100 seeded thumbs (`alt="Instagram feed image N"`,
     `h-[72px]`); (d) "Follow Us" `h3` + "Let us be social" + the
     static `SocialIcons.astro` twin (`text-[#555555]`). Bottom bar:
     `border-t border-white/10` copyright `© <year> Serif. All rights
reserved.` (year resolved at build time) over the underlined
     "Component Dock" credit → `https://www.componentdock.com/`.
- **Design tokens extracted from the React reference `index.css`:**
  - Brand orange: **#ff9907** — active nav link + nav hover, slide
    label text, widget-title underline (`::after` 4px/20%), category
    hover text, popular-post title hover, tag-cloud hover text, READ
    MORE button text + hover bg, footer links/icons, footer newsletter
    submit bg. Full `--color-primary-50…900` ramp declared so the ramp
    step values resolve to the brand (500 `#ff9907`, 600 `#e07f00`,
    700 `#b95f00`).
  - Dark text: **#3a414e** (`--color-ink`) — nav links, slide + post
    titles (Lora), body copy.
  - Blacks: **#222222** (`--color-coal` — READ MORE/SUBSCRIBE bg,
    label chip bg, tag hover bg), **#000000** (footer bg), **#191919**
    (`--color-footer-input`), **#000022** (`--color-ink-deep`, READ
    MORE hover text).
  - Grays: **#777777** (`--color-meta`), **#999999**
    (`--color-meta-light`), **#797979** (`--color-cat`), **#555555**
    (`--color-tag`).
  - Light tints: **#f9f9ff** (`--color-widget`), **#f5f9fc**
    (`--color-arrow`), #ffffff (cards, category rows, tag pills),
    **#ededed** (`--color-hairline`), **#dddddd** (`--color-menu`).
  - Submenu hover gradient: **#4dabff → #62ddff** (`--color-sky-from`
    → `--color-sky-to`, white text).
  - Fonts: **'Lora', Georgia, serif** (`--font-serif` — nav links,
    all headings, slide/post titles, tag line) + **'Source Sans
    Pro'** (`--font-sans` — body) via ONE Google Fonts `<link>`
    requesting `Lora:wght@400;700` and
    `Source+Sans+Pro:wght@300;400;600;700` (free, requested directly —
    no font files copied).
  - Buttons: READ MORE — bg #222, color #ff9907, uppercase 13px/500,
    padding 12px 42px, `border-radius: 0`; hover bg #ff9907 + color
    #000022. SUBSCRIBE — same recipe (padding 12px 20px). Footer
    submit — bg #ff9907, color #222, padding 6px 12px. Inputs: radius
    0 (sidebar 50px tall, footer bg #191919).
  - Headings: hero h3 27px / h1 / h4 18px; slide h3 (default); post
    h3 27px; widget titles 20px/700; footer column headings 18px/600;
    popular-post h3 16px/700.
  - Spacing: hero 550px; post list `gap-14`; sidebar widget padding
    48px 30px (gap 30px); footer padding 70px 0; nav-link padding
    30px 0; header height 70px.
  - Section backgrounds: header white (sticky shadow); hero photo +
    rgba dark overlay (bumped to /30 for placeholder readability);
    body white; sidebar widgets #f9f9ff; footer #000000.
- **Recreation decisions:** hero banner, recent posts, pagination and
  the Category/Popular/Tags widgets are static `.astro` (zero JS — no
  behavior in the reference beyond hover CSS); the header owns real
  behavior (sticky scroll state, dropdown open state, mobile menu), the
  slider owns track/autoplay state and the two newsletter forms own
  subscribe state, so those three ship as `client:load` islands. All
  images are picsum-seeded (`picsum.photos/seed/serif-…`); icons via
  lucide-react inside islands and inline SVG brand paths in the two
  SocialIcons twins; Google Fonts Lora + Source Sans Pro via one
  `<link>`.

Serif lives in `apps/serif` and uses shared utilities from
`packages/ui` (`cn` in the islands).

## Requirements

### Requirement: Header / navigation

The system SHALL render a white header with a logo, primary navigation,
a Pages dropdown, social icons, a search icon, and a mobile menu. The
header SHALL be a React island (`client:load`) because it owns the
sticky scroll state, the dropdown open state and the mobile menu state.

#### Scenario: Header content

- **GIVEN** the Serif page is rendered
- **WHEN** the header is displayed
- **THEN** it SHALL show the site name "Serif" as a serif logo
  linking to the wrapper `id="top"`
- **AND** it SHALL show nav links Home (active), Archive, Category,
  Pages, and Contact
- **AND** the Pages link SHALL reveal a dropdown submenu with the Pages
  entries (Blog Details, Single Post, Elements) on hover/focus
- **AND** it SHALL show four social icons and a search icon on the
  right
- **AND** the active nav link SHALL be colored in brand orange
  (#ff9907) and carry `aria-current="page"`

#### Scenario: Sticky header

- **GIVEN** the page is rendered
- **WHEN** the user scrolls down past `scrollY > 100`
- **THEN** the nav SHALL become `fixed inset-x-0 top-0` with a drop
  shadow
- **AND** scrolling back to the top SHALL restore the static bar

#### Scenario: Mobile menu

- **GIVEN** the header is displayed at a small viewport
- **WHEN** the user activates the hamburger control
- **THEN** a mobile nav panel SHALL open with the nav links and
  `aria-expanded="true"` on the trigger
- **AND** activating the close control or a link inside it SHALL close
  the panel (it unmounts)

### Requirement: Hero banner

The system SHALL render a full-width hero banner as static `.astro`
markup with a background photo, a dark overlay, and centered white text.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed (`aria-label="Hero banner"`)
- **THEN** it SHALL show a 1920×550 seeded background image with a
  dark overlay
- **AND** it SHALL show the category label "Tours & Travels"
- **AND** it SHALL show the headline "Amazing Places on earth" in
  large serif white type (`h1`)
- **AND** it SHALL show the date "December 12, 2018"

### Requirement: Featured posts slider

The system SHALL render the featured-post carousel as a React island
(`client:load`) because it owns the track position and autoplay timer.

#### Scenario: Slider cards

- **GIVEN** the page is rendered
- **WHEN** the featured slider section is displayed
  (`aria-label="Featured posts"`)
- **THEN** it SHALL show a track of six post cards, three visible at a
  time
- **AND** each card SHALL show a 560×420 seeded photo, a black
  uppercase label chip with orange text (e.g. "FASHION"), a serif
  title, and meta text ("2 days ago")

#### Scenario: Slider navigation

- **GIVEN** the featured slider is displayed
- **WHEN** the user activates the prev/next arrows
- **THEN** the track SHALL translate by one third of its width per
  step and wrap around at both ends
- **AND** the slider SHALL auto-advance every 5000 ms and clear the
  timer on unmount

### Requirement: Recent blog posts

The system SHALL render the main column's four recent blog posts as
static `.astro` markup.

#### Scenario: Post cards

- **GIVEN** the page is rendered
- **WHEN** the recent posts section is displayed
  (`aria-label="Recent blog posts"`)
- **THEN** it SHALL show four posts, each with a large 800×450 seeded
  photo
- **AND** each photo SHALL have a white meta bar overlay showing
  "Admin / January 12,2019 / 2 Comments"
- **AND** each post SHALL show a serif title, the tag line "Tag:
  travel, life style, technology, fashion", and an excerpt paragraph
- **AND** each post SHALL show a black READ MORE button with orange
  text and an arrow glyph that inverts to orange on hover

### Requirement: Pagination

The system SHALL render pagination links below the post list as static
`.astro` markup.

#### Scenario: Pagination content

- **GIVEN** the page is rendered
- **WHEN** the pagination area is displayed
- **THEN** it SHALL show Previous, page 1, page 2, and Next links
- **AND** page 1 SHALL carry `aria-current="page"` and
  `aria-label="Page 1"`

### Requirement: Sidebar — Newsletter widget

The system SHALL render a Newsletter widget whose form is a React
island (`client:load`, `variant="sidebar"`) because it owns the
subscribed state.

#### Scenario: Newsletter content

- **GIVEN** the page is rendered
- **WHEN** the newsletter widget is displayed
- **THEN** it SHALL show the title "Newsletter" with an orange
  underline
- **AND** it SHALL show the text "Stay update with our latest"
- **AND** it SHALL show an email input with placeholder "Enter email"
  and a black SUBSCRIBE button with orange text

#### Scenario: Subscribe

- **GIVEN** the sidebar newsletter form is displayed
- **WHEN** the user types an email and activates SUBSCRIBE
- **THEN** the form SHALL be replaced by "Thanks for subscribing!"
  without reloading

### Requirement: Sidebar — Category widget

The system SHALL render a Category widget listing categories with post
counts as static `.astro` markup.

#### Scenario: Category content

- **GIVEN** the page is rendered
- **WHEN** the category widget is displayed
- **THEN** it SHALL show the title "Category" with an orange underline
- **AND** it SHALL list Technology (03), Software (09), Lifestyle
  (12), Shopping (02), and Food (10)
- **AND** hovering over a category SHALL highlight it in orange with a
  shadow

### Requirement: Sidebar — Popular Post widget

The system SHALL render a Popular Post widget with thumbnail entries
as static `.astro` markup.

#### Scenario: Popular post content

- **GIVEN** the page is rendered
- **WHEN** the popular post widget is displayed
- **THEN** it SHALL show the title "Popular Post" with an orange
  underline
- **AND** it SHALL show three entries, each with an 80×80 seeded
  thumbnail, a bold serif title, and the "Admin | Dec 15" meta

### Requirement: Sidebar — Tag cloud widget

The system SHALL render a tag cloud of pill links as static `.astro`
markup.

#### Scenario: Tag cloud content

- **GIVEN** the page is rendered
- **WHEN** the tag cloud widget is displayed
- **THEN** it SHALL show pill links for project, love, technology,
  travel, software, life style, design, and illustration
- **AND** hovering over a tag SHALL invert it to black background with
  orange text

### Requirement: Footer

The system SHALL render a black footer with About Us, Newsletter,
Instagram Feed, and Follow Us columns plus a copyright bar. The footer
column itself SHALL be static `.astro`; only its newsletter form is an
island (`client:load`, `variant="footer"`).

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show an "About Us" column with the serif wordmark,
  a short description and a "Learn more" link
- **AND** it SHALL show a "Newsletter" column whose island form has an
  input placeholder "Enter your email" and an orange arrow submit
  button (`aria-label="Subscribe to newsletter"`)
- **AND** it SHALL show an "Instagram Feed" column with six thumbnail
  images
- **AND** it SHALL show a "Follow Us" column with social icons
- **AND** it SHALL show a copyright bar with the repo-standard footer
  credit

#### Scenario: Footer subscribe

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user types an email and activates the arrow submit
- **THEN** the form SHALL be replaced by "Thanks for subscribing!"
  without reloading

### Requirement: Page composition

The system SHALL compose all sections in a single Astro page with a
main landmark and a static document title, and SHALL verify the static
half of the page where it ships — in the build output.

#### Scenario: Full page render

- **GIVEN** the Serif app is built
- **WHEN** `dist/index.html` is inspected
- **THEN** it SHALL compose header, hero banner, featured slider,
  recent posts with sidebar, pagination, and footer in the
  reference's order inside the main landmark
- **AND** the document title SHALL be "Serif — Blog"

#### Scenario: Static verification

- **GIVEN** the app's test suite runs
- **WHEN** the build-output test executes
- **THEN** `npx astro check` SHALL be clean for `apps/serif` (the
  `.astro` files' gate) and the build-output test SHALL assert the
  exported HTML contains the required sections and the Component Dock
  footer link
- **AND** every React island in the export SHALL be `client="load"`
  with collapsed SSR state

### Requirement: Design tokens

The system SHALL apply the measured design tokens in the app's
`@theme` block: brand orange #ff9907 (with the primary ramp
50–900), ink #3a414e, coal #222222, footer-input #191919, ink-deep
#000022, meta grays, widget #f9f9ff, arrow #f5f9fc, sky gradient
#4dabff → #62ddff, Lora (`--font-serif`) + Source Sans Pro
(`--font-sans`), sharp radius-0 buttons, and the 550px hero.

#### Scenario: Tokens in the built CSS

- **GIVEN** the app is built
- **WHEN** the bundled stylesheet is inspected
- **THEN** it SHALL carry `--color-brand:#ff9907`, `--color-ink`,
  `--color-coal`, `--color-widget` and both font families
- **AND** the ONE Google Fonts request SHALL ask for Lora and Source
  Sans Pro only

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
under `apps/serif/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/serif/` is inspected (excluding
  `node_modules`/`dist`/`.astro`)
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Placeholder images

All imagery SHALL be regenerated placeholders: seeded
`picsum.photos/seed/serif-…` URLs at the reference's dimensions. No
asset from the source design SHALL be downloaded or committed.

#### Scenario: Seeded images only

- **GIVEN** the app is built
- **WHEN** every `src` in the export is collected
- **THEN** every image SHALL come from `picsum.photos` with a unique
  `serif-` seed
- **AND** no other image host SHALL appear

## Verification checklist

- [x] `openspec/specs/template-serif/spec.md` present with the REAL
      section list (header → hero banner → featured slider → recent
      posts + sidebar → pagination → footer).
- [x] Design tokens above (orange `#ff9907`, ink `#3a414e`, Lora +
      Source Sans Pro, sharp radius-0 buttons, 550px hero) captured in
      the spec.
- [x] `npx openspec validate --specs` passes for this spec.
- [x] TDD red seen before the implementation (failing island/data
      tests on unresolved components).
- [x] Tests at 100% coverage (lines/functions/branches/statements)
      for the app's instrumented source (Header island + SocialIcons
      island helper + FeaturedSlider island + NewsletterForm island +
      `data.ts`; `.astro` files are excluded from the coverage tool
      and verified by `astro check` + the build-output test)
- [x] App typechecks (`npx astro check` clean for `apps/serif`)
- [x] `npx eslint .` exits 0 with 0 errors
- [x] Build succeeds (`npm run build -w @free-astro-templates/serif`)
- [x] Section order matches the reference 1:1 (white header → 550px
      hero → 3-up featured slider → four recent posts + four-widget
      sidebar → pagination → black footer)
- [x] Header island: serif wordmark + five-link nav with Home
      `aria-current="page"` + Pages dropdown (hover/focus) + socials +
      search + sticky scroll flip + mobile menu open/close paths
- [x] FeaturedSlider island: six seeded cards, translateX track,
      5000 ms autoplay wrapping, prev/next notch arrows
- [x] NewsletterForm island (both variants): subscribe replaces the
      form with the success message
- [x] Static hero, recent posts, pagination, Category/Popular/Tags
      widgets and footer (wordmark + copyright + Component Dock credit + six Instagram thumbs + static SocialIcons twin)
- [x] Placeholder images are seeded picsum (no copied assets); lucide
      geometry inside islands, inline SVG brand paths in both
      SocialIcons twins
- [x] `build-output.test.ts` asserts the export: title, section
      order, three collapsed islands (four mounts), anchor targets,
      image seeds and the Component Dock footer link
- [x] TEMPLATES.md updated by the implementer (both Sensive rows
      `[~]` → `[x]`)
- [x] README status counts regenerated after bookkeeping
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site or source template name in any
      app file or filename — provenance stays in this spec,
      TEMPLATES.md and the commit
