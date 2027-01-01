# Template: Odyssey (Travel Blog Template)

## Purpose

Odyssey is a single-page travel/lifestyle blog website template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib "Ruft" starter blog template (see TEMPLATES.md), built under a
DIFFERENT name (Odyssey — a neutral wordmark, per the monorepo naming
mandate), with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with FOUR React islands: the fixed navigation bar
(scroll-aware background, mobile menu, dropdowns), the banner hero
slider (slide state), the featured post slider (carousel state), and
the sidebar newsletter form (email validation). Everything else — the
five-post blog list with pagination, the four remaining sidebar
widgets, and the dark four-column footer — ships as static `.astro`
markup with zero JS.

## Design reference (replication findings)

- **Original:** ColorLib "Ruft" — a travel/lifestyle blog template
  (source: https://colorlib.com/wp/template/ruft/).
  TEMPLATES.md in this repo has **THREE copies** of this item (lines
  286, 494 and 3077 — ROW-MULTI ×3; all three share the one react demo
  URL `componentdock-demo-odyssey.surge.sh`; mark ALL THREE `[x]` when
  done).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/odyssey` (app source + `src/index.css`
  tokens + tests), ported section-for-section. **Secondary reference:**
  the live preview https://preview.colorlib.com/theme/ruft/ and the
  TEMPLATES.md screenshot (`ruft-free-template.jpg`): fixed transparent
  navbar over a purple-gradient hero, white card slider overlapping the
  hero, two-column post list + widget sidebar, dark footer.
- **Section order (1:1, from the React reference):**
  1. Fixed navbar: paper-plane logo (lucide `Send`) + serif wordmark
     "Odyssey"; links Home, Category, Archive, Pages (dropdown:
     Elements), Blog (dropdown: Blog Details), Contact. Transparent
     over the hero; switches to the brand purple at 90% opacity
     (`bg-brand/90`) once `window.scrollY > 40`. Hamburger on mobile
     (panel with all six entries, dropdowns inside it).
  2. Banner hero (`aria-label="Travel destinations slideshow"`):
     three fading 1600×800 seeded photos (`opacity-100`/`opacity-0`),
     the purple gradient overlay (`bg-gradient-to-t from-brand/80
     to-brand/80`), centered white serif `h1` "Charter Yacht" /
     "The Luxury Of Traveling" (`font-light`), circular prev/next
     arrows on the right edge, three dot indicators with
     `aria-current="true"` on the active one.
  3. Featured post slider (`aria-label="Featured posts"`, `-mt-16`
     overlapping the hero): four `translateX` carousel cards, each a
     white `rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.05)]` box with
     the author row (avatar + "Marvel Maison" + Calendar/Image/Coffee/
     MessageCircle meta: "13th Oct, 2018", "Image Post",
     "Food & Travel", "03 Comments"), serif `h3` title link, excerpt,
     and a pill "Read More" link; prev/next circular arrow buttons
     below (wrap-around navigation).
  4. Two-column main grid (`max-w-7xl lg:grid-cols-12`, 8/12 + 4/12):
     - Blog list (`id="blog"`, `aria-label="Blog posts"`): five
       `single-post-item` rows — linked 800×450 seeded photo, serif
       `h3` title link, excerpt, "continue Reading" pill, and the
       white author/meta card (avatar + name + the four-item meta
       list) — then the pagination nav (`aria-label="Blog
       pagination"`): Previous, pages 01/02/03/04/09 (aria-label
       `Page <n>`, `aria-current="page"` on 01), Next.
     - Sidebar (`aside aria-label="Sidebar"`): five bordered widgets —
       search (rounded-full field "Search Posts" + circular purple
       submit), author (96×96 avatar, "Charlie ALison Barber", "Senior
       blog writer", bio, four centered social icons), Popular Posts
       (four 72×72 rows: title + "02 hours ago"), Post Categories
       (seven pill rows with counts: Techlology 37, Lifestyle 24,
       Fashion 59, Art 29, Food 15, Architecture 09, Adventure 44),
       Newsletter (email field + full-width purple "Subscribe Now"
       pill button with ArrowRight — the validation ISLAND).
  5. Footer (`bg-ink` #222222, four widget columns): About Us blurb,
     Newsletter ("Stay updated with our latest trends" + arrow form),
     Instagram Feed (grid-cols-4, eight 100×100 thumbnails), Follow Us
     ("Let us be social" + four brand icons); bottom bar
     `© <year> Odyssey. All rights reserved.` + the underlined
     Component Dock credit link.
- **Design tokens extracted from the React reference `src/index.css`
  (measured from the original stylesheet):** primary brand purple
  `#8050fa` (`--color-brand`, the primary ramp so the shared Button
  primary variant resolves purple), surfaces `--color-ink: #222222`
  (footer), `--color-mist: #f9f9ff`, `--color-soft: #e9e9e9`
  (borders), `--color-meta: #888888`; fonts **Playfair Display**
  (headings, serif — hero `font-light` weight 300) and **Roboto**
  (body/nav/meta) via ONE Google Fonts link; pill buttons
  (`rounded-full`), section rhythm, card shadow
  `0 10px 30px rgba(0,0,0,0.05)`.

Odyssey lives in `apps/odyssey`. Shared `cn` + `Button`/`ButtonLink`
from `packages/ui` are used inside the two islands that need them
(PostSlider pill, NewsletterForm submit), so `global.css` registers
`@source ../../../../packages/ui/src` and declares the primary ramp.

## Recreation decisions

- Single-page travel blog in the section order above. Brand name
  "Odyssey" replaces the source's brand word; the source brand never
  appears anywhere in the app.
- **Static vs island split (repo convention, docs/conventions.md):**
  exactly FOUR islands, all `client:load` — `Navbar` (scroll-aware
  background + mobile menu + dropdown state), `Hero` (slide state,
  arrows + indicators), `PostSlider` (carousel translate state +
  wrap-around), `NewsletterForm` (email pattern validation with
  `role="status"`/`role="alert"` feedback). The blog list +
  pagination, the four static sidebar widgets, the author card and
  the footer are static `.astro` (zero JS).
- **Anchors:** links that have a real target keep it — `#main` (skip
  link), `#blog` (the blog section: the slider's four title + four
  Read More links, the five blog image/title/continue links ×15, the
  seven pagination links, the four Popular Post titles, the seven
  category pills), `#top` (the page wrapper: the wordmark + four
  desktop nav links, the author-name link, the four sidebar social
  icons, the four footer social icons). Each id present exactly once
  (`#main` on `<main>`, `#blog` on the blog section, `#top` on the
  wrapper div). Zero `href="#"`, zero `href="/"`, every hash target
  resolves (asserted in `build-output.test.ts`).
- Photos → seeded picsum placeholders
  (`picsum.photos/seed/odyssey-<slug>/<w>/<h>`: hero 1600×800,
  slider/blog avatar 48×48, blog posts 800×450, sidebar author 96×96,
  popular 72×72, footer feed 100×100); no assets copied.
- Icons → `lucide-react` inside the islands (Send, Menu, X,
  ChevronDown/Left/Right, Calendar, Image, Coffee, MessageCircle,
  Search, ArrowRight) and the simple-icons brand paths as inline SVG
  in the static `SocialIcons.astro` twin (rendered without `xmlns`,
  Astro static markup precedent).
- Fonts: ONE Google Fonts `<link>` in `index.astro` — "Playfair
  Display" weights 300/400/600/700 + "Roboto" weights 400/500/700,
  the reference's exact request. The document title is static in
  `<head>` (no `document.title` effect): "Odyssey — Travel Blog
  Template".
- Static forms (sidebar search, footer newsletter) ship
  `onsubmit={"return false"}` — static markup cannot `preventDefault`
  (the reference only preventDefaults, so behavior matches and no
  client JS ships; the expression form avoids the astro-check
  unreachable-return hint on the second literal).
- The copyright year resolves at BUILD time in the footer
  frontmatter (`© ${new Date().getFullYear()} Odyssey. All rights
  reserved.`); the build-output test asserts the year at TEST time
  with the same expression (midnight-year-rollover rule, PIPELINE
  Current state).
- The header stays `fixed` (reference) with the scroll threshold at
  40px; the mobile menu unmounts on close (collapsed SSR state ships
  without it) and closes when a link inside it is activated.
- The hero `h1` lives inside the island (the reference composes the
  headline there); Astro SSRs island markup, so the export still
  carries exactly one `h1`.

## Design tokens (from the React reference `src/index.css`, measured from the original stylesheet)

| Token      | Value                          | Where                                       |
| ---------- | ------------------------------ | ------------------------------------------- |
| Brand      | `#8050fa` (+ 50–900 ramp)      | scrolled navbar, buttons, hover, overlay    |
| Ink        | `#222222`                      | footer surface, body text                   |
| Mist       | `#f9f9ff`                      | pill buttons, light surfaces                |
| Soft       | `#e9e9e9`                      | borders                                     |
| Meta       | `#888888`                      | meta/placeholder text                       |
| Font serif | Playfair Display (Google)      | headings, wordmark, hero H1 (300)           |
| Font sans  | Roboto (Google)                | body, nav, meta                             |

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with a logo, the
site name "Odyssey", navigation links, dropdown submenus, a mobile
menu, and a scroll-aware background. The navbar is a React island
(`client:load`) because it owns the scroll, mobile-menu and dropdown
state.

#### Scenario: Navbar content

- **GIVEN** the Odyssey page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show a paper-plane logo mark and the site
  name "Odyssey" (wordmark link targeting `#top`)
- **AND** the navbar SHALL show links Home, Category, Archive, Pages,
  Blog, and Contact (Pages and Blog as dropdown toggles with children
  Elements and Blog Details)
- **AND** the navbar SHALL be fixed to the top of the viewport with
  the Home link marked `aria-current="page"`

#### Scenario: Scrolled navbar background

- **GIVEN** the navbar is fixed at the top
- **WHEN** the user scrolls past `window.scrollY > 40`
- **THEN** the navbar SHALL switch to the brand purple at 90% opacity
  (`bg-brand/90`, matching `#8050fa`)
- **AND** the transparent state SHALL be restored when scrolled back
  to the top, and the scroll listener SHALL be removed on unmount

#### Scenario: Dropdowns and mobile menu

- **GIVEN** the navbar is rendered
- **WHEN** a dropdown toggle is activated
- **THEN** `aria-expanded` SHALL flip to `true` and the child link
  SHALL appear; activating the toggle again SHALL close it
- **AND** activating the hamburger SHALL open the mobile panel (all
  six entries) and activating a link inside it SHALL close the panel

### Requirement: Banner hero

The system SHALL render a full-width hero with three photo slides, a
purple gradient overlay, a two-line level-1 headline, arrow controls
and indicators — a React island (`client:load`) because it owns the
slide state.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a level-1 heading with two lines: "Charter
  Yacht" and "The Luxury Of Traveling", centered and white, in
  `font-light` serif over the purple gradient overlay
- **AND** it SHALL render three `odyssey-hero-<n>` 1600×800 seeded
  photos, only the active one at `opacity-100` (the rest `opacity-0`
  and `aria-hidden`)

#### Scenario: Hero carousel controls

- **GIVEN** the hero is displayed
- **WHEN** the user inspects the hero
- **THEN** previous/next arrow controls SHALL be visible on the right
  side of the hero and three indicator buttons SHALL show accessible
  names `Go to slide <n>` with `aria-current="true"` on the active one
- **AND** activating an arrow or indicator SHALL switch the visible
  slide, wrapping around at both ends

### Requirement: Featured post slider

The system SHALL render a carousel of featured posts, each with an
author/meta block, title, excerpt, and a read-more button — a React
island (`client:load`) because it owns the translate state.

#### Scenario: Slider content

- **GIVEN** the page is rendered
- **WHEN** the post slider section is displayed
- **THEN** it SHALL show four featured post slides
- **AND** each slide SHALL contain the author row (avatar, "Marvel
  Maison", date "13th Oct, 2018", type "Image Post", category "Food &
  Travel", "03 Comments" with Calendar/Image/Coffee/MessageCircle
  glyphs), a serif title, an excerpt, and a "Read More" pill link
  targeting `#blog`

#### Scenario: Slide navigation

- **GIVEN** the post slider is displayed
- **WHEN** the user activates the next control
- **THEN** the track SHALL translate to the following slide
  (`translateX(-100%)`), wrapping from the last slide back to the
  first, and the previous control SHALL move back one slide

### Requirement: Blog post list

The system SHALL render a list of blog posts with thumbnails, meta
cards, titles, excerpts, continue-reading links, and pagination —
static `.astro`, zero JS.

#### Scenario: Post list content

- **GIVEN** the page is rendered
- **WHEN** the blog list section (`id="blog"`) is displayed
- **THEN** it SHALL show five post items
- **AND** each post SHALL show a linked 800×450 seeded thumbnail, a
  serif level-3 title link, an excerpt, a "continue Reading" pill
  link, and the author meta card (avatar, "Marvel Maison", the
  date/type/category/comments list)

#### Scenario: Pagination

- **GIVEN** the blog list is displayed
- **WHEN** the pagination nav (`aria-label="Blog pagination"`)
  renders
- **THEN** it SHALL show Previous, pages 01/02/03/04/09 with
  `aria-label="Page <n>"` and `aria-current="page"` on 01, and Next —
  all targeting `#blog`

### Requirement: Sidebar widgets

The system SHALL render a sidebar with a search widget, an author
widget, a popular posts list, a categories list, and a newsletter
widget — the four non-newsletter widgets static `.astro`, the
newsletter form a React island (`client:load`) because it validates
input.

#### Scenario: Sidebar search

- **GIVEN** the sidebar is rendered
- **WHEN** the user inspects the search widget
- **THEN** it SHALL show a "Search Posts" input with a circular
  purple submit button, shipping `onsubmit={"return false"}`

#### Scenario: Sidebar author widget

- **GIVEN** the sidebar is rendered
- **WHEN** the author widget is displayed
- **THEN** it SHALL show a 96×96 avatar, an author name link
  ("Charlie ALison Barber"), a role line ("Senior blog writer"), a
  short bio, and four social icons

#### Scenario: Popular posts

- **GIVEN** the sidebar is rendered
- **WHEN** the popular posts widget is displayed
- **THEN** it SHALL show four entries, each with a 72×72 thumbnail, a
  title link targeting `#blog`, and a relative timestamp ("02 hours
  ago")

#### Scenario: Post categories

- **GIVEN** the sidebar is rendered
- **WHEN** the categories widget is displayed
- **THEN** it SHALL show seven pill rows with the reference name/count
  pairs (Techlology 37 … Adventure 44), each targeting `#blog`

#### Scenario: Newsletter subscribe

- **GIVEN** the sidebar newsletter widget is rendered
- **WHEN** the user submits the email form
- **THEN** an invalid address SHALL show `role="alert"` text "Please
  enter a valid email address." and set `aria-invalid`
- **AND** a valid address SHALL show `role="status"` text "Thanks for
  subscribing!"

### Requirement: Footer

The system SHALL render a dark footer with an About column, a
Newsletter column, an Instagram feed column, a social column, and a
bottom bar — static `.astro`, zero JS.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "About Us" text, a newsletter blurb with an
  arrow submit form (shipping `onsubmit={"return false"}`), an
  Instagram thumbnail grid of eight `odyssey-feed-<n>` 100×100 images,
  and a "Follow Us" social row
- **AND** the footer bottom bar SHALL show the copyright line
  "© <year> Odyssey. All rights reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Odyssey page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  the Hero, PostSlider, blog list and sidebar in the main landmark,
  and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Odyssey — Travel Blog Template"

### Requirement: Design tokens

The app stylesheet SHALL declare the measured palette and fonts via
`@theme` and base-layer rules.

#### Scenario: Palette

- **GIVEN** the app is built
- **WHEN** the bundled CSS is inspected
- **THEN** it SHALL carry the tokens `--color-brand: #8050fa`,
  `--color-ink: #222222`, `--color-mist: #f9f9ff`,
  `--color-soft: #e9e9e9` and `--color-meta: #888888` plus the
  primary 50–900 ramp anchored on `#8050fa`
- **AND** it SHALL set `scroll-behavior: smooth`, a white body on the
  ink text color, and the brand `::selection`

#### Scenario: Fonts

- **GIVEN** the page is rendered
- **WHEN** the document head is inspected
- **THEN** ONE Google Fonts stylesheet link SHALL request Playfair
  Display weights 300, 400, 600, 700 AND Roboto weights 400, 500, 700
- **AND** `--font-serif` SHALL name Playfair Display first and
  `--font-sans` SHALL name Roboto first

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer (AGENTS.md rule
5). The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/odyssey/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the commit/PR text; where the source
paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/odyssey/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

### Requirement: Placeholder images

All imagery SHALL be seeded `picsum.photos` placeholders; no design
asset, icon font, or stylesheet from the source SHALL be copied.

#### Scenario: Seeded placeholders only

- **GIVEN** the page is rendered
- **WHEN** the export's image sources are collected
- **THEN** every `src` SHALL be a `https://picsum.photos/seed/...` URL
  with an `odyssey-` seed
- **AND** no other image host SHALL appear in the export

## Verification checklist

- [ ] `openspec/specs/template-odyssey/spec.md` present with the REAL
      section list (fixed navbar → hero → post slider → blog list +
      sidebar → footer).
- [ ] Design tokens above (purple `#8050fa`, Playfair Display +
      Roboto, pill buttons, card shadow) captured in the spec.
- [ ] `npx openspec validate --specs` passes for this spec.
- [ ] TDD red seen before the implementation (failing island/data
      tests on unresolved components).
- [ ] Tests at 100% coverage (lines/functions/branches/statements)
      for the app's instrumented source (Navbar island + Hero island +
      PostSlider island + NewsletterForm island + `data.ts`; `.astro`
      files are excluded from the coverage tool and verified by
      `astro check` + the build-output test)
- [ ] App typechecks (`npx astro check` clean for `apps/odyssey`)
- [ ] `npx eslint .` exits 0 with 0 errors
- [ ] Build succeeds (`npm run build -w @free-astro-templates/odyssey`)
- [ ] Section order matches the reference 1:1 (fixed navbar → hero →
      post slider → five-post blog list + pagination → five-widget
      sidebar → dark footer)
- [ ] Navbar island: paper-plane logo + "Odyssey" wordmark, six links
      with Pages/Blog dropdowns, scroll `bg-brand/90`, mobile menu
      close paths, Home `aria-current="page"`
- [ ] Hero island: three seeded 1600×800 slides, two-line serif h1,
      purple overlay, right-edge arrows, three indicators with
      `aria-current` + wrap-around
- [ ] PostSlider island: four cards with author/meta block, title,
      excerpt, Read More pill → `#blog`, `translateX` wrap-around
- [ ] Static blog list (`id="blog"`): five posts with 800×450 image
      link, serif title, meta card, continue Reading + pagination
      (01–04/09)
- [ ] Static sidebar: search + author + Popular Posts + Post
      Categories widgets; NewsletterForm island validates email
- [ ] Static footer: About Us / Newsletter / Instagram Feed ×8 /
      Follow Us columns + copyright bar with Component Dock credit
- [ ] Placeholder images are seeded picsum (no copied assets); lucide
      geometry inside islands, inline SVG brand paths in
      SocialIcons.astro
- [ ] `build-output.test.ts` asserts the export: title, section
      order, four collapsed islands, anchor targets, image seeds and
      the Component Dock footer link
- [ ] TEMPLATES.md updated by the implementer (all three Ruft rows
      `[~]` → `[x]`)
- [ ] README status counts regenerated after bookkeeping
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to the source site or source template name in any
      app file or filename — provenance stays in this spec,
      TEMPLATES.md and the commit
