# Template: Journal (Lifestyle Blog Template)

## Purpose

Journal is a single-page lifestyle blog template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib free "Original" website template design (source:
https://colorlib.com/wp/template/original/), built under a DIFFERENT name
(Journal — a neutral wordmark, per the monorepo naming mandate), with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with
FIVE React islands: the breaking-news top bar (ticker rotation), the
navbar (sticky scroll + dropdowns + mobile dialog + newsletter modal),
the hero carousel, the newsletter form (sidebar widget) and the instagram
carousel.

## Design reference (replication findings)

- **Original:** ColorLib "Original" — lifestyle blog template
  (source: https://colorlib.com/wp/template/original/). TEMPLATES.md has
  ONE copy of this item (line 280 — mark it `[x]` when done; one demo URL
  `componentdock-demo-journal.surge.sh`).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/journal` (app source + `src/index.css`
  tokens), ported section-for-section. **Secondary reference:** the live
  preview `https://preview.colorlib.com/theme/original/` and the
  TEMPLATES.md screenshot (`original-free-template.jpg`).
- **Visual design (from the reference port + the source stylesheet):**
  white/black magazine aesthetic with a single deep-indigo accent.
  Section order 1:1: (1) thin white top bar — auto-rotating
  breaking-news ticker left ("Hello World!" / "Hello Universe!" / "Hello
  Journal!" / "Hello Earth!" / "Hello Component Dock!") + six social
  icons right (Pinterest, Facebook, Twitter, Dribbble, Behance,
  Linkedin); (2) centered logo area — bold uppercase "Journal" wordmark
  - "Lifestyle Blog" subtitle over a `#e1e1e1` hairline; (3) black nav
    bar (sticky: white bg + `0 5px 15px rgba(0,0,0,0.15)` shadow, height
    100→70px) — "Subscribe" button left (`#0d0d0d`, opens the newsletter
    modal), uppercase menu Home / Pages (dropdown: Home, About Us, Single
    Post, Contact, Coming Soon) / Catagory (two-level dropdown: Lifestyle →
    Fashion, Travel; Music → Rock, Jazz) / About Us / Megamenu (four
    columns "Headline 1–4", five items each) / Contact, expanding search
    input ("Search something...") right, hamburger → `role="dialog"` mobile
    menu (every link + expandable sections + socials); (4) hero
    owl-carousel → three photo slides (670px), each with a black
    "lifestyle" pill + 40px uppercase headline on a black bar, prev/next
    arrows at 7% (`#cbcbcb` → `#0d0d0d`), auto-advance 4000ms; (5)
    magazine intro row — 26×2px grey line + "Lifestyle" tag + "Welcome to
    this Lifestyle blog" + paragraph + radius-0 `Read More` button, then two
    photo cards with centered black 226×156 category boxes ("Lifestyle
    posts" / "latest posts", hover → accent); (6) blog list — five posts,
    alternating image-left/right (the third full-width: image top, content
    below), each with an absolute white date box (1px `#787878` border,
    24px numeral + 11px month), line + tag + 24px headline (hover →
    accent) + excerpt + "By james smith · 3 comments" meta, then a
    centered `Read More` load-more button; (7) right sidebar — underline
    search (`role="search"`, focus border black), "Subscribe to my
    newsletter" (email + Subscribe island), "Advertisement" placeholder,
    "Latest Posts" (four 115px thumb rows), "Tags" (eight chips, 1px
    `#c5c5c5`, hover → accent fill/white text); (8) instagram strip —
    top border `#dcdcdc`, "Follow us @ Instagram" title, seven square
    photos in a translating carousel (4 visible, prev/next, auto-advance
    5000ms) with an indigo hover overlay + instagram glyph; (9) centered
    footer — uppercase nav (Home / About Us / Lifestyle / Travel / Music /
    Contact), six social icons, copyright line with inline heart +
    Component Dock credit link; (10) newsletter modal from the nav button
    (title + blurb + form + red 30×30 close button).
- **Design tokens (from the React reference `src/index.css`, measured from
  the original stylesheet):** accent **`#30336b`** deep indigo (button
  hover fills, category boxes, tag chips, headline hovers, ticker link
  hover, instagram overlay `rgba(48,51,107,0.95)`), ink **`#000000`**,
  near-black **`#0d0d0d`** (nav bar, subscribe button), body **`#4f4d4d`**,
  meta **`#878787`**, tag **`#a1a1a1`**, line **`#dcdcdc`** (button +
  instagram borders), hairline **`#e1e1e1`**, chip **`#c5c5c5`**, input
  **`#787878`**, search **`#bbbec1`**, plus a full primary scale (500/600
  `#30336b`, 700 `#26285a`) so the shared Button renders accent fills;
  font **Open Sans** (Google Fonts, 300/400/600/700) for everything,
  body line-height 1.7; the source's local "helveticaneuemedium" maps to
  Open Sans 600/700 (no font file copied).
- **Buttons:** `original-btn` = 1px `#dcdcdc` border, radius 0, min-width
  175px, height 60px, 14px uppercase, letter-spacing 3px, black text,
  shadow `0 0 30px rgba(0,0,0,0.1)`; hover → bg + border `#30336b`, white
  text (recreated as Tailwind utilities on the shared `Button`).
- **Recreation decisions (carried over from the React reference):** photos
  → seeded picsum placeholders (`picsum.photos/seed/journal-<n>/<w>/<h>`);
  icons → lucide-react geometry inside the islands (Menu / Search / X /
  ChevronDown / ChevronRight / ChevronLeft / Heart) and inline SVG in the
  static bands (six brand glyphs `viewBox="0 0 24 24"`
  `fill="currentColor"`, instagram glyph); Open Sans via ONE Google Fonts
  `<link>`; the logo image is recreated as a text wordmark; the
  owl-carousels become auto-advancing sliders with prev/next controls;
  the breaking-news ticker auto-rotates its five headlines; the nav
  Subscribe button opens the newsletter modal (email validation + success
  state); all internal anchors target `#top` (the page wrapper carries
  `id="top"`); site name "Journal" replaces the source's logo word.
- **Structure (1:1, section order):** top bar island → logo area → nav
  island (with modal) → hero island → magazine intro (static) → blog list
  - sidebar row (static, newsletter island inside the sidebar) → instagram
    island → footer (static, Component Dock credit).
- **Component Dock attribution:** the source's own credit line ("…made
  with ♥ by …") is recreated with the Component Dock credit (link to
  https://www.componentdock.com/) — chrome, not source copy.

Journal lives in `apps/journal` and uses shared components from
`packages/ui` (Button, cn) plus the shared tokens stylesheet.

## Design tokens

| Token                       | Value     | Evidence in the reference                                                                                                                      |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#30336b` | measured from the React reference `src/index.css` (extracted from the live sheet) — button hover fills, category boxes, chips, hovers, overlay |

Recorded so the palette is machine-readable: the value above is the
accent the reference port ships in `@theme`, and the same value is
redeclared on the shared primary scale so the shared Button renders
accent fills.

## Requirements

### Requirement: Top bar with ticker and socials

The system SHALL render a thin white top bar with an auto-rotating
breaking-news ticker on the left and six social icon links on the right —
as a React island (the rotation needs behaviour).

#### Scenario: Ticker content

- **GIVEN** the Journal page is rendered
- **WHEN** the page loads
- **THEN** the top bar SHALL show the label "Breaking News" (black pill)
- **AND** it SHALL show the current headline rotating through
  "Hello World!", "Hello Universe!", "Hello Journal!", "Hello Earth!",
  "Hello Component Dock!"
- **AND** the rotation SHALL advance every 3000ms and stop when
  unmounted

#### Scenario: Social icons

- **GIVEN** the top bar is rendered
- **WHEN** the socials are displayed
- **THEN** it SHALL show six icon links (Pinterest, Facebook, Twitter,
  Dribbble, Behance, Linkedin), each labelled for assistive tech

### Requirement: Header with logo and nav

The system SHALL render a centered logo area and a navigation bar with a
Subscribe button, a desktop dropdown menu, an expanding search control
and a mobile dialog menu — as a React island (sticky scroll, dropdowns
and modal state).

#### Scenario: Logo area

- **GIVEN** the header is rendered
- **WHEN** the logo area is displayed
- **THEN** it SHALL show the wordmark "Journal" in bold uppercase with a
  "Lifestyle Blog" subtitle beneath it (replacing the source's logo
  image)
- **AND** the wordmark SHALL link to `#top`

#### Scenario: Nav bar content

- **GIVEN** the header is rendered
- **WHEN** the nav bar is displayed
- **THEN** it SHALL show a "Subscribe" button on the left that opens the
  newsletter modal
- **AND** it SHALL show the links Home (`aria-current="page"`), Pages,
  Catagory, About Us, Megamenu, and Contact
- **AND** it SHALL show a search control on the right that expands an
  input with placeholder "Search something..." and a close button

#### Scenario: Dropdown menus

- **GIVEN** the nav bar is displayed
- **WHEN** the user opens the Pages dropdown (`aria-expanded` /
  `aria-haspopup`)
- **THEN** it SHALL list Home, About Us, Single Post, Contact, and Coming
  Soon
- **AND** the Catagory menu SHALL show two groups (Lifestyle, Music)
  with a second level each (Fashion/Travel, Rock/Jazz)
- **AND** the Megamenu SHALL show four columns (Headline 1–4) with five
  items each, centered under the trigger

#### Scenario: Sticky nav

- **GIVEN** the page is scrolled past 100px
- **WHEN** the nav bar sticks to the top
- **THEN** it SHALL get a white background with a soft shadow and a
  reduced height (100px → 70px)
- **AND** the nav link/icon colors SHALL flip to the dark body color

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** a `role="dialog"` SHALL list every nav link with expandable
  Pages / Catagory / Megamenu sections and the six social icons
- **AND** the close button, any link, or the overlay SHALL close the menu

### Requirement: Hero slider

The system SHALL render a full-width hero carousel with three slides,
each showing a background photo, a category pill, and a headline on a
black bar — as a React island.

#### Scenario: Slide content

- **GIVEN** the hero is rendered
- **WHEN** a slide is active
- **THEN** it SHALL show the category pill "lifestyle" (black bg, white
  uppercase 10px text)
- **AND** it SHALL show the headline "Take a look at last night's party!"
  in 40px uppercase white text on a black bar
- **AND** the slide SHALL have a full-bleed background image

#### Scenario: Carousel behavior

- **GIVEN** the hero carousel is rendered
- **WHEN** the user presses the next or previous arrow
- **THEN** the carousel SHALL advance to the corresponding slide,
  wrapping around at both ends
- **AND** the slides SHALL auto-advance every 4000ms and stop when
  unmounted

### Requirement: Magazine intro row

The system SHALL render a three-column intro row with a text panel and
two image cards with centered category boxes — as static `.astro` markup
(no behaviour to port).

#### Scenario: Text panel column

- **GIVEN** the blog wrapper is rendered
- **WHEN** the first column is displayed
- **THEN** it SHALL show a 26×2px grey line, a "Lifestyle" post-tag, the
  headline "Welcome to this Lifestyle blog", a paragraph, and a
  radius-0 "Read More" button (175×60, letter-spacing 3px)

#### Scenario: Category image cards

- **GIVEN** the intro row is rendered
- **WHEN** the second and third columns are displayed
- **THEN** each SHALL show a photo with a centered black 226×156 box
  titled "Lifestyle posts" / "latest posts"
- **AND** hovering the black box SHALL turn it the accent `#30336b`

### Requirement: Blog post list

The system SHALL render five blog posts in a two-column alternating
layout with one full-width post, each with a date box, tag, headline,
excerpt, and author/comment meta — as static `.astro` markup.

#### Scenario: Post layout

- **GIVEN** the blog list is rendered
- **WHEN** a post card is displayed
- **THEN** it SHALL show a thumbnail with an absolute date box (white
  bg, 1px grey border, "12 march" / "10 march" / "22 feb" / "18 feb" /
  "05 jan")
- **AND** it SHALL show the 26×2px line, a "Lifestyle" post-tag, a 24px
  black headline (e.g. "Party people in the house"), a paragraph, and
  the meta "By james smith" and "3 comments"
- **AND** thumbnails and text SHALL alternate left/right between posts

#### Scenario: Full-width post

- **GIVEN** the blog list is rendered
- **WHEN** the third post is displayed
- **THEN** it SHALL span the full column width with the image on top and
  the content below

#### Scenario: Load more

- **GIVEN** The blog list is rendered
- **WHEN** the list ends
- **THEN** a centered radius-0 "Read More" button SHALL be shown below
  the posts

### Requirement: Sidebar widgets

The system SHALL render a right sidebar with search, newsletter,
advertisement, latest posts, and tags widgets — static `.astro` except
the newsletter island.

#### Scenario: Widget order and content

- **GIVEN** the sidebar is displayed
- **WHEN** the widgets are rendered
- **THEN** they SHALL appear in this order: search form,
  "Subscribe to my newsletter" (email island + Subscribe button),
  "Advertisement" (placeholder image), "Latest Posts" (four 115px
  thumb+title rows), and "Tags" (design, fashion, travel, music, party,
  video, photography, adventure)

#### Scenario: Search widget

- **GIVEN** the search widget is displayed
- **WHEN** the user focuses the search input
- **THEN** the bottom border SHALL turn black
- **AND** the form SHALL carry `role="search"` and submit nowhere

#### Scenario: Newsletter widget

- **GIVEN** the newsletter widget is displayed
- **WHEN** the user submits a valid email
- **THEN** the form SHALL show a success state
- **AND** submitting an invalid email SHALL show a validation error

#### Scenario: Tag chips

- **GIVEN** the tags widget is displayed
- **WHEN** the user hovers a tag chip
- **THEN** the chip SHALL fill with `#30336b` and the text SHALL turn
  white

### Requirement: Newsletter form island

The system SHALL render the newsletter form as a React island with
client-side email validation, mounted in the sidebar widget and inside
the modal.

#### Scenario: Newsletter submit

- **GIVEN** a newsletter form is displayed
- **WHEN** the user enters a valid email and presses Subscribe
- **THEN** the form SHALL show a success message (`role="status"`) and
  clear the input
- **AND** submitting an invalid email SHALL show a per-field error
  (`role="alert"`, `aria-invalid`) and no success message
- **AND** a valid submit after an error SHALL recover to the success
  state

#### Scenario: Variant styling

- **GIVEN** both mounts are rendered (widget + modal)
- **WHEN** they are compared
- **THEN** the sidebar variant SHALL use a 40px input and the modal
  variant a 60px input
- **AND** both SHALL use the radius-0 `original-btn`-style Subscribe
  button from `packages/ui`

### Requirement: Instagram feed

The system SHALL render an Instagram feed strip with a carousel of seven
square images and a hover overlay — as a React island (the carousel
rotation and controls need behaviour).

#### Scenario: Feed content

- **GIVEN** the page is rendered
- **WHEN** the Instagram section is displayed
- **THEN** it SHALL show the title "Follow us @ Instagram" over a top
  border
- **AND** it SHALL show seven square images, four visible at a time, in
  a translating track

#### Scenario: Carousel controls

- **GIVEN** the Instagram carousel is rendered
- **WHEN** the user presses prev/next
- **THEN** the track SHALL step through offsets (wrapping) and
  auto-advance every 5000ms, stopping on unmount

#### Scenario: Hover overlay

- **GIVEN** an Instagram image is displayed
- **WHEN** the user hovers it
- **THEN** an indigo `rgba(48,51,107,0.95)` overlay with a 30px white
  instagram glyph SHALL appear

### Requirement: Footer

The system SHALL render a centered footer with nav links, social icons,
and a copyright bar — as static `.astro` markup.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the links Home, About Us, Lifestyle, Travel,
  Music, and Contact (uppercase `#4f4d4d`, hover black)
- **AND** it SHALL show six social icons
- **AND** it SHALL show a copyright line with an inline accent heart and
  a Component Dock credit link (paraphrased)

### Requirement: Newsletter modal

The system SHALL render a modal newsletter form opened by the nav
Subscribe button, inside the navbar island.

#### Scenario: Modal form

- **GIVEN** the nav Subscribe button is clicked
- **WHEN** the modal opens
- **THEN** it SHALL show the title "Subscribe to our newsletter", the
  blurb "Get the latest stories straight to your inbox.", a newsletter
  form and a red 30×30 close button
- **AND** submitting a valid email SHALL show a success state
- **AND** submitting an invalid email SHALL show a validation error
- **AND** the close button or the overlay SHALL close the modal

### Requirement: Page composition

The system SHALL compose all sections in a single static Astro page with
header/main/footer landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Journal page is built
- **WHEN** the page loads
- **THEN** the page SHALL compose the top bar island, the navbar island,
  the hero island, the static magazine/blog/sidebar sections in main
  (sidebar carries the newsletter island), the instagram island, and the
  static footer in contentinfo
- **AND** the document title SHALL be "Journal — Lifestyle Blog Template"
- **AND** the page wrapper SHALL carry `id="top"` (every internal anchor
  targets it)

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

### Requirement: No source-site references in the application

The application SHALL NOT carry the source design's provenance: no file
under `apps/journal/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit; where the source paints its own credit
line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/journal/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npm run spec:validate` passes for this spec
- [x] App typechecks (`npx astro check` clean for `apps/journal`)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for
      the app's instrumented source (islands + data; `.astro` files are
      excluded from the coverage tool and verified by the build-output
      test)
- [x] Build succeeds (`npm run build -w @free-astro-templates/journal`)
- [x] Section order matches the reference 1:1 (top bar → logo → nav →
      hero → magazine intro → blog list + sidebar → instagram → footer)
- [x] Design tokens from the reference used in `@theme` (accent #30336b,
      ink #000, nearblack #0d0d0d, body #4f4d4d, meta #878787, tag
      #a1a1a1, line #dcdcdc, hairline #e1e1e1, chip #c5c5c5, input
      #787878, search #bbbec1, primary scale for the shared Button,
      Open Sans font)
- [x] TopBar island: "Breaking News" pill, five rotating headlines
      (3000ms), six socials
- [x] Navbar island: wordmark + tagline, Subscribe → modal, Home
      `aria-current`, Pages/Catagory/Megamenu dropdowns (aria-expanded /
      aria-haspopup), expanding search, sticky white bar on scroll,
      hamburger → dialog with expandable sections
- [x] Hero island: lifestyle pill + 40px headline on a black bar, three
      photo slides, prev/next wrap, 4000ms autoplay, timer cleared on
      unmount
- [x] Static bands: magazine intro (line/tag/title/button + two category
      boxes), five-post alternating list with date boxes + full-width
      third post, sidebar (search, newsletter island, ad, latest posts,
      tags), footer (nav + socials + heart credit)
- [x] Newsletter island: validation → alert/status, input cleared,
      widget (40px) + modal (60px) variants
- [x] Instagram island: seven squares, 4 visible, prev/next + 5000ms
      autoplay, indigo hover overlay
- [x] Placeholder images are seeded picsum (no copied assets); icons from
      lucide-react (islands) / inline SVG (static bands); Open Sans via
      ONE Google Fonts link
- [x] `build-output.test.ts` asserts the export: title, section order,
      islands collapsed, image seeds, anchor targets, and the Component
      Dock footer link
- [x] `TEMPLATES.md` updated by the implementer (`[~]` → `[x]` on line
      280 "Original")
- [x] README status counts regenerated after bookkeeping
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit
