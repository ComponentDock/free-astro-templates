# Template: Sonder (Lifestyle Blog Template)

## Purpose

Sonder is a single-page lifestyle blog website template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib "Philosophy" starter blog template (see TEMPLATES.md), built
under a DIFFERENT name (Sonder — a neutral wordmark, per the monorepo
naming mandate), with the monorepo stack: Astro (static output) +
Tailwind CSS 4 + TypeScript, with TWO React islands: the dark page
header (search toggle, Categories/Blog dropdowns, mobile menu) and the
newsletter form (client-side validation). Everything else — featured
posts, masonry blog grid + pagination, popular posts + tags, footer
columns and bottom bar — ships as static `.astro` markup with zero JS.

## Design reference (replication findings)

- **Original:** ColorLib "Philosophy" — "A Starter Blog Template" for
  creative professionals and writers
  (source: https://colorlib.com/wp/template/philosophy/). TEMPLATES.md in
  this repo has **FOUR copies** of this item (lines 282, 1804, 2500 and
  3074 — one row-group by demo URL
  `componentdock-demo-sonder.surge.sh`, ROW-MULTI; mark ALL FOUR `[x]`
  when done, flipped together).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/sonder` (app source + `src/index.css`
  tokens + tests), ported section-for-section. **Secondary reference:**
  the live preview https://preview.colorlib.com/theme/philosophy/ and the
  TEMPLATES.md screenshot
  (`philosophy-free-lifestyle-blog-website-template.jpg`, 1200×941):
  dark charcoal header with a featured-post layout (one large image post
  left, two stacked smaller posts right), below a light grey masonry
  blog grid of cards (image posts + a text-only quote card), serif
  headlines, sans-serif body, small uppercase nav, white popular-posts +
  tags strip, dark footer.
- **Section order (1:1):** page header (social row + centered wordmark +
  search + nav with Categories/Blog dropdowns) → featured posts (1 big +
  2 small image cards with category pill, title, author, date) → masonry
  blog grid on light grey (mixed post formats: standard + quote) →
  pagination (Prev / 1–5 / Next, current page highlighted) → popular
  posts + tag cloud on white → dark footer (Quick Links / Archives /
  Social / newsletter) + bottom bar.
- **Featured posts:** big column — category pill "Music", title "What
  Your Music Preference Says About You and Your Personality.", John
  Doe, December 29, 2037; small columns — "Management" / "The Pomodoro
  Technique Really Works." and "LifeStyle" / "Throwback To The Good
  Old Days."
- **Masonry grid:** standard posts ("Just a Standard Format Post.",
  "10 Interesting Facts About Caffeine.", "No Sugar Oatmeal Cookies.",
  "Key Benefits Of Family Photography.", "Workspace Design Trends and
  Ideas.", "Visiting Theme Parks Improves Your Health.") plus ONE quote
  card ("Good design is making something intelligible and memorable.
  Great design is making something memorable and meaningful." — Esther
  Banks).
- **Popular posts + tags:** "Popular Posts" heading with four mini-cards
  (thumb + title + "By John Doe on Dec…"); "Tags" heading with the chip
  cloud Salad, Recipe, Places, Tips, Friends, Travel, Exercise, Reading,
  Running, Self-Help, Vacation.

## Recreation decisions

- Single-page lifestyle blog in the section order above. Brand name
  "Sonder" replaces "Philosophy"; the source's brand word never appears
  anywhere in the app.
- **Static vs island split (repo convention, docs/conventions.md):**
  the header needs three behaviour axes (search toggle, two dropdowns,
  mobile menu) and the newsletter form needs validation + a success
  state — both are React islands (`client:load`). The featured block,
  masonry grid, pagination, popular-posts strip, tag cloud, footer
  columns and bottom bar are static `.astro` with zero JS.
- **Anchors:** the reference's decorative single-page anchors
  (`#styles`, `#salad`, `#january`, dropdown items …) have no matching
  section ids — per repo precedent (glyph, journal) every decorative
  internal anchor targets the page wrapper `id="top"`, and the skip link
  targets `main#main`. Zero `href="#"`, zero `href="/"`, every hash
  target resolves exactly once (asserted in `build-output.test.ts`).
- **Back-to-top** is a static `<a href="#top">` control (zero JS; the
  reference used a scroll listener, but a hash anchor gives identical
  behavior on a static page).
- Newsletter validation uses the repo's regex helper — no zod
  dependency (glyph/journal precedent), behaviour identical to the
  reference: invalid → `role="alert"` + `aria-invalid`, typing clears
  the error, valid → `role="status"` + input reset.
- Photos → seeded picsum placeholders
  (`picsum.photos/seed/sonder-<n>/<w>/<h>`; featured 800×1000 big /
  800×500 small, grid 600×400, popular 300×300); no assets copied.
- Icons → `lucide-react` inside the two islands (Search, Menu, X,
  ChevronDown, Mail); inline SVG lucide geometry in the static
  components (Calendar, User, Quote, ChevronLeft, ChevronRight, ArrowUp);
  brand icons → inline SVG `BrandIcon` (both a `.tsx` twin for the
  island and a `.astro` twin for the static footer — facebook, twitter,
  instagram, pinterest, linkedin).
- Fonts: Google Fonts `<link>` in `index.astro` — "Libre Baskerville"
  (serif headlines) + "Poppins" (sans body/nav/buttons, the Metropolis
  approximation; the substitution is documented here and in the commit
  text). The document title is static in `<head>` (no `document.title`
  effect).
- Nav dropdowns (Categories: Lifestyle/Health/Family/Management/Travel/
  Work; Blog: Video/Audio/Gallery/Standard) collapse into the mobile
  menu; the mobile menu unmounts on close (collapsed SSR state ships
  without it).
- Search is a decorative toggle (icon → input, filters nothing) — kept
  for fidelity.
- Pagination is decorative (Prev / 1…5 / Next, page 2 `aria-current`);
  all links are `#top` anchors.

## Design tokens (from the React reference `src/index.css`, measured from the original stylesheet)

| Token          | Value                                                                    | Where                                                     |
| -------------- | ------------------------------------------------------------------------ | --------------------------------------------------------- |
| Brand blue     | `#0054a5`                                                                | links, focus borders, newsletter Send button, selection   |
| Dark charcoal  | `#111111`                                                                | pageheader bg (diagonal repeating-linear-gradient lines), featured block |
| Coal           | `#151515`                                                                | footer bg                                                 |
| Light grey     | `#f2f2f2`                                                                | masonry grid section bg                                   |
| Cyan pill      | `#01aef0`                                                                | featured + masonry category pills, quote glyph            |
| Chip           | `#e2e2e2`                                                                | tag cloud chips                                           |
| Ink            | `#000000`                                                                | headings, active pagination page                          |
| Meta greys     | `#767676` / `#727272` / `#656565`                                        | bylines, excerpts, meta rows                              |
| White          | `#ffffff`                                                                | popular/tags strip bg, text on dark sections              |
| Font serif     | Libre Baskerville (Google Fonts)                                          | h2/h3 headlines, blockquote, wordmark                     |
| Font sans      | Poppins (Google Fonts; Metropolis approximation)                          | body, nav, buttons, forms                                 |
| Buttons        | uppercase, tracking `.25em`, `#0054a5` bg → white hover                   | newsletter Send (shared `Button` from `packages/ui`)       |
| Section rhythm | ~96px vertical padding (`py-24`), `max-w-7xl` container                   | all sections                                              |

## Requirements

### Requirement: Page header

The system SHALL render a dark page header with the brand, social icons,
a search control, and a navigation bar with dropdown sub-menus. The
header is a React island (`client:load`) because it owns the search,
dropdown and mobile-menu state.

#### Scenario: Header content

- **GIVEN** the Sonder page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the wordmark "Sonder" on a dark
  charcoal background (`#111` with the diagonal line texture)
- **AND** it SHALL show social icon links (Facebook, Twitter, Instagram,
  Pinterest, LinkedIn) with accessible names
- **AND** it SHALL show a search toggle (icon button, `aria-expanded`)
  and a desktop nav with links Home, Styles, About, Contact plus the
  dropdown triggers Categories and Blog

#### Scenario: Search toggle

- **GIVEN** the header is rendered
- **WHEN** the user activates the search button
- **THEN** a search input SHALL appear (placeholder "Search...") and
  the button's accessible name SHALL flip to "Close search"
- **AND** activating it again SHALL remove the input

#### Scenario: Dropdown menus

- **GIVEN** the nav bar is rendered
- **WHEN** the user activates "Categories"
- **THEN** a sub-menu SHALL open (`aria-expanded="true"`) with
  Lifestyle, Health, Family, Management, Travel, and Work
- **AND** activating "Blog" SHALL open a sub-menu with Video Post,
  Audio Post, Gallery Post, and Standard Post
- **AND** activating the trigger again SHALL close the sub-menu

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** every nav link and every sub-menu link SHALL be reachable in
  the `nav[aria-label="Mobile"]` panel
- **AND** the user SHALL be able to close the menu via the close
  button, or by activating any link or sub-menu link

### Requirement: Featured posts

The system SHALL render a featured block of three posts (one large, two
small) with category pills, titles, authors, and dates — static
`.astro`, zero JS.

#### Scenario: Featured block

- **GIVEN** the page is rendered
- **WHEN** the featured section is displayed below the header
- **THEN** it SHALL show one large post card on the left with a
  background photo, a category pill ("Music"), a serif title, an author
  name, and a date
- **AND** it SHALL show two smaller post cards stacked on the right,
  each with a background photo, category pill ("Management",
  "LifeStyle"), serif title, author, and date

#### Scenario: Featured imagery

- **GIVEN** the featured block is rendered
- **WHEN** its images are inspected
- **THEN** there SHALL be exactly three images, all seeded picsum
  placeholders (`sonder-featured-1..3`), with a gradient scrim over each

### Requirement: Masonry blog grid

The system SHALL render a light-grey masonry-style grid of blog post
cards in mixed formats, followed by pagination — static `.astro`, zero
JS.

#### Scenario: Grid cards

- **GIVEN** the blog grid section is displayed
- **WHEN** the cards are rendered
- **THEN** they SHALL appear in a CSS-columns masonry layout on a
  `#f2f2f2` background
- **AND** standard cards SHALL show an image, date, serif title,
  excerpt, category tags, and author
- **AND** exactly one card SHALL be a quote card with a large quotation
  and its attribution (Esther Banks) instead of an image

#### Scenario: Pagination

- **GIVEN** the grid is displayed
- **WHEN** the pagination bar is rendered
- **THEN** it SHALL show Prev, page numbers 1–5 with the current page
  (2) carrying `aria-current="page"`, and Next

### Requirement: Popular posts and tags

The system SHALL render a white section with popular post mini-cards and
a tag cloud — static `.astro`, zero JS.

#### Scenario: Popular posts

- **GIVEN** the section is displayed
- **WHEN** the popular posts column is rendered
- **THEN** it SHALL carry the heading "Popular Posts"
- **AND** it SHALL show four mini-cards, each with a thumbnail, a
  title, and an author + date line ("By John Doe on …")

#### Scenario: Tag cloud

- **GIVEN** the section is displayed
- **WHEN** the tags column is rendered
- **THEN** it SHALL carry the heading "Tags"
- **AND** it SHALL show eleven pill-shaped tag chips (Salad, Recipe,
  Places, Tips, Friends, Travel, Exercise, Reading, Running, Self-Help,
  Vacation)

### Requirement: Footer

The system SHALL render a dark footer with link columns, a newsletter
subscribe form (React island), and a bottom bar — static `.astro` apart
from the newsletter island.

#### Scenario: Footer columns

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show columns "Quick Links" (Home, Blog, Styles,
  About, Contact, Privacy Policy), "Archives" (January…August), and
  "Social" (brand icon links with labels)
- **AND** it SHALL show an "Our Newsletter" block with a blurb, an
  email input, and a `#0054a5` "Send" submit button

#### Scenario: Newsletter form validation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an invalid email or an empty field
- **THEN** the form SHALL show a validation error (`role="alert"`,
  `aria-invalid`) and block submission
- **AND** typing again SHALL clear the error
- **AND** submitting a valid email SHALL show a success state
  (`role="status"`) and reset the input

#### Scenario: Bottom bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom bar is rendered
- **THEN** it SHALL show a copyright line "© Copyright Sonder 2038" and
  a Component Dock credit link to `https://www.componentdock.com/`
- **AND** it SHALL show a back-to-top control targeting `#top`

### Requirement: Page composition

The system SHALL compose all sections in a single static Astro page with
a skip link, header/main/footer landmarks, and a document title.

#### Scenario: Full page render

- **GIVEN** the Sonder page is built
- **WHEN** the page loads
- **THEN** the page SHALL start with a "Skip to main content" link
  targeting `#main`
- **AND** the header SHALL be in the banner landmark, the three sections
  in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Sonder — Lifestyle Blog Template"

#### Scenario: Anchor integrity

- **GIVEN** the built HTML is inspected
- **WHEN** every `href` is collected
- **THEN** there SHALL be zero `href="#"` and zero `href="/"`
- **AND** every hash target SHALL exist exactly once in the document

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (README rule 5). The credit is chrome, not source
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
under `apps/sonder/` may contain the source site's name, a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included (node_modules, dist and .astro excluded).
Provenance lives only in this spec, `TEMPLATES.md` and the commit text;
where the source paints its own credit line, the recreation SHALL credit
Component Dock instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/sonder/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it, and the source template's name SHALL occur zero times
- **AND** the build-output test SHALL assert these words as assembled
  runtime strings (per docs/verification.md) so the test file itself
  carries no provenance literal

## Verification checklist

- [ ] `npx openspec validate --specs` passes for this spec
- [ ] App typechecks (`npx astro check` clean for `apps/sonder`)
- [ ] Tests at 100% coverage (lines/functions/branches/statements) for
      the app's instrumented source (Navbar + NewsletterForm + BrandIcon
      islands/helpers + `data.ts`; `.astro` files are excluded from the
      coverage tool and verified by `astro check` + the build-output
      test)
- [ ] Build succeeds (`npm run build -w @free-astro-templates/sonder`)
- [ ] Section order matches the reference 1:1 (header → featured →
      masonry grid + pagination → popular posts + tags → footer)
- [ ] Design tokens from the reference used in `@theme` (brand #0054a5,
      charcoal #111111, coal #151515, mist #f2f2f2, pill #01aef0, chip
      #e2e2e2, ink #000000, meta #767676/#727272/#656565, primary
      scale for the shared Button, Libre Baskerville + Poppins via
      Google Fonts)
- [ ] Header island: wordmark, five labeled social links, search
      toggle, Home/Styles/About/Contact + Categories/Blog dropdowns,
      mobile menu with every link and close paths
- [ ] Static featured block: 1 big + 2 small seeded-photo cards with
      cyan pills, serif titles, author + date
- [ ] Static masonry grid: 6 standard cards + 1 quote card on #f2f2f2,
      pagination with page 2 `aria-current="page"`
- [ ] Static popular strip: four mini-cards + eleven tag chips on white
- [ ] Static footer: Quick Links / Archives / Social columns + newsletter
      island (`#0054a5` Send) + bottom bar with copyright, Component
      Dock credit link and back-to-top
- [ ] Newsletter island: error → `role="alert"`, typing clears, success →
      `role="status"` + input reset, shared Button submit
- [ ] Placeholder images are seeded picsum (no copied assets); lucide
      geometry inline SVG in static components, lucide-react in islands
- [ ] `build-output.test.ts` asserts the export: title, section order,
      exactly two collapsed islands, image seeds, anchor targets and
      the Component Dock footer link
- [ ] TEMPLATES.md updated by the implementer (`[~]` → `[x]` on all
      four Philosophy rows)
- [ ] README status counts regenerated after bookkeeping
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to the source site or source template name in any
      app file or filename — provenance stays in this spec, TEMPLATES.md
      and the commit
