# Template: Lantern (Blog Template)

## Purpose

Lantern is a single-page news/blog website template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib "Quitelight" starter blog template (see TEMPLATES.md), built
under a DIFFERENT name (Lantern — a neutral wordmark, per the monorepo
naming mandate), with the monorepo stack: Astro (static output) +
Tailwind CSS 4 + TypeScript, with TWO React islands: the overlay page
header (search toggle, Sport dropdown, mobile menu) and the newsletter
form (client-side validation). Everything else — the full-height hero
with the HOT NEWS rail, the light-grey article grid with the trending
and video blocks, the sidebar, and the footer shell — ships as static
`.astro` markup with zero JS.

## Design reference (replication findings)

- **Original:** ColorLib "Quitelight" — a clean light news/blog starter
  template (source: https://colorlib.com/wp/template/quitelight/).
  TEMPLATES.md in this repo has **THREE copies** of this item (lines
  283, 483 and 2293 — one row-group by demo URL
  `componentdock-demo-lantern.surge.sh`, ROW-MULTI; mark ALL THREE `[x]`
  when done, flipped together).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/lantern` (app source + `src/index.css`
  tokens + tests), ported section-for-section. **Secondary reference:**
  the live preview https://preview.colorlib.com/theme/quitelight/ and
  the TEMPLATES.md screenshot (`quitelight-free-template.jpg`,
  1200×946): white header overlaid on a dark architectural hero image,
  split hero (featured article left, HOT NEWS carousel right), white
  article-card grid below on light grey, sidebar with TOP STORIES, and
  a dark footer.
- **Section order (1:1):** overlay header (wordmark + search toggle +
  hamburger, centered nav Home, Sport ▾ [PAGE 1, PAGE 2], Travel,
  Beauty, Music, Art, Fashion, Contact) → full-height hero (left:
  category tag + headline + "Continue Reading" outline button; right:
  "HOT NEWS" rail of white mini-cards) → main content on light grey
  `#F8F8F8` (left column: 3-up article card grid → "Whats trending"
  featured split card + small cards → "Most Popular Videos" featured
  split card + video cards with round play buttons → LOAD MORE outline
  button; right column sidebar: TOP STORIES list, ad banner, NEWEST
  VIDEO list, ad banner) → dark footer `#191919` (wordmark, blurb,
  newsletter subscribe form, copyright + Component Dock credit).
- **Hero:** full-height (`min-h-[800px]`) seeded background photo under
  a `bg-black/50` overlay; left column — uppercase category tag
  ("ART"), the bold headline "The Shoddy Science Behind Most Pregnancy
  Advice", "Continue Reading" outline button; right column — "HOT NEWS"
  heading and six white mini-cards (300×150 photo, category, title,
  heart/comment meta row) in a horizontally scrollable snap rail
  (2-per-view desktop, 1-per-view mobile — CSS `overflow-x-auto`, no
  JS).
- **Article grid:** six white cards (`sm:grid-cols-2 xl:grid-cols-3`)
  with 400×250 photo, category, title, heart/comment meta; "Whats
  trending" featured split card (600×400 image left, text right) + three
  small cards; "Most Popular Videos" featured split card with a round
  play overlay + four video cards with play overlays; centered "LOAD
  MORE" outline button.
- **Sidebar:** "TOP STORIES" (four 120×120 thumb + title rows), a
  dashed-border ad placeholder, "NEWEST VIDEO" (four rows with round
  play buttons), a second ad placeholder.
- **Footer:** `#191919`, centered wordmark → `#home`, blurb, newsletter
  form (email input + full-width outline "SUBSCRIBE" button), bottom
  bar "Copyright © 2026 All rights reserved" + "More templates at
  Component Dock" credit link.

## Recreation decisions

- Single-page news/blog in the section order above. Brand name
  "Lantern" replaces the source's brand word; the source brand never
  appears anywhere in the app.
- **Static vs island split (repo convention, docs/conventions.md):**
  the header owns three behaviour axes (search toggle, Sport dropdown,
  mobile menu) and the newsletter form needs validation + a success
  state — both are React islands (`client:load`). The hero (its HOT
  NEWS rail is plain CSS scroll-snap, no state), article grid,
  trending/video blocks, sidebar and footer shell are static `.astro`
  with zero JS.
- **Anchors:** links that have a real target keep it (`#home` on the
  hero, `#main` for the skip link and "Continue Reading", `#hot-news`,
  `#article`, `#trending`, `#video`, `#load-more`, `#story` — each id
  present exactly once); the nav-only decorative anchors with no
  section (Sport, Travel, Beauty, Music, Art, Fashion, Contact, PAGE 1,
  PAGE 2) target the page wrapper `id="top"` per repo precedent (glyph,
  journal, sonder). Zero `href="#"`, zero `href="/"`, every hash target
  resolves exactly once (asserted in `build-output.test.ts`).
- Newsletter validation uses the repo's regex helper — no zod
  dependency (glyph/journal/sonder precedent), behaviour identical to
  the reference: invalid → `role="alert"` + `aria-invalid`, typing
  clears the error, valid → `role="status"` + input reset.
- Static CTA anchors ("Continue Reading", "LOAD MORE") carry the shared
  `ButtonLink`'s tailwind-merge result (base + outline + md + the
  reference's overrides) as plain markup — static sections never ship
  JS (persona/bullion precedent).
- Photos → seeded picsum placeholders
  (`picsum.photos/seed/lantern-<n>/<w>/<h>`; hero 1600×900, hot news
  300×150, article/video cards 400×250, feature splits 600×400,
  sidebar thumbs 120×120); no assets copied. Ad banners are the
  reference's placeholder blocks (dashed border + "Ad" label), as in
  the React port.
- Icons → `lucide-react` inside the two islands (Search, Menu, X,
  ChevronDown); inline SVG lucide geometry in the static components
  (Heart, MessageCircle, Play) rendered without `xmlns` (Astro static
  markup precedent).
- Fonts: Google Fonts `<link>` in `index.astro` — "Poppins" (weights
  400/500/600/700), the whole template's family. The document title is
  static in `<head>` (no `document.title` effect).
- The Sport dropdown (PAGE 1, PAGE 2) opens on click (`aria-expanded`)
  and collapses into the mobile menu; the mobile menu unmounts on close
  (collapsed SSR state ships without it).
- Search is a decorative toggle (icon → input, filters nothing) — kept
  for fidelity.
- LOAD MORE and all article links are decorative anchors.

## Design tokens (from the React reference `src/index.css`, measured from the original stylesheet)

| Token          | Value                                         | Where                                                     |
| -------------- | --------------------------------------------- | --------------------------------------------------------- |
| Brand yellow   | `#f9b500`                                     | CTA hover fills, focus borders, selection, wordmark badge |
| Ink            | `#111111`                                     | headings/links text, button hover text                    |
| Coal           | `#191919`                                     | footer bg                                                 |
| Mist           | `#f8f8f8`                                     | main content section bg                                   |
| Mist 2         | `#f2f2f2`                                     | subtle alt background                                     |
| Ash            | `#aaaaaa`                                     | category tags, LOAD MORE text, ad labels                  |
| Grey           | `#cccccc`                                     | meta greys                                                |
| Lt black       | `#888888`                                     | card meta rows (heart/comment counts)                     |
| Tag accents    | `#e14a3d` / `#58adee` / `#36d98a` / `#365b99` | decorative per-category tag hues (red/blue/green/indigo)  |
| White          | `#ffffff`                                     | card bg, text on dark hero/header/footer                  |
| Font sans      | Poppins (Google Fonts)                        | whole template (600-weight nav/headlines)                 |
| Buttons        | 45px, 2px radius, 1px border                  | Continue Reading / LOAD MORE / SUBSCRIBE                  |
| Section rhythm | `max-w-7xl` container, `py-12`                | main content section                                      |

## Requirements

### Requirement: Page header

The system SHALL render an overlay page header with the brand, a search
control, a hamburger menu, and a navigation bar with one dropdown
sub-menu. The header is a React island (`client:load`) because it owns
the search, dropdown and mobile-menu state.

#### Scenario: Header content

- **GIVEN** the Lantern page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the wordmark "Lantern" (yellow "L"
  badge + name) in white text over the hero
- **AND** it SHALL show a search toggle button and a hamburger button
- **AND** it SHALL show a nav bar with links Home, Sport, Travel,
  Beauty, Music, Art, Fashion, and Contact

#### Scenario: Search toggle

- **GIVEN** the header is rendered
- **WHEN** the user activates the search button
- **THEN** a search input SHALL appear (placeholder "Search here") and
  the button's accessible name SHALL flip to "Close search"
- **AND** activating it again SHALL remove the input

#### Scenario: Dropdown menu

- **GIVEN** the nav bar is rendered
- **WHEN** the user activates "Sport"
- **THEN** a sub-menu SHALL open (`aria-expanded="true"`) with PAGE 1
  and PAGE 2
- **AND** activating the trigger again SHALL close the sub-menu

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the hamburger menu
- **THEN** every nav link and the sub-menu links SHALL be reachable in
  the `nav[aria-label="Mobile"]` panel
- **AND** the user SHALL be able to close the menu via the close
  button, or by activating any link or sub-menu link

### Requirement: Hero slider

The system SHALL render a full-height hero with a featured article on
the left and a HOT NEWS rail on the right — static `.astro`, zero JS.

#### Scenario: Featured article

- **GIVEN** the hero is displayed
- **WHEN** the page loads
- **THEN** the hero SHALL show a full-bleed seeded background photo
  with a dark overlay
- **AND** the left side SHALL show a category tag ("ART"), a large
  bold headline, and a "Continue Reading" outline button targeting
  `#main`

#### Scenario: HOT NEWS rail

- **GIVEN** the hero is displayed
- **WHEN** the right side renders
- **THEN** it SHALL carry the heading "HOT NEWS"
- **AND** it SHALL show six white mini-cards, each with an image
  (`lantern-hot-1..6`, 300×150), a category tag, a title, and a
  heart/comment meta row with counts
- **AND** the cards SHALL sit in a horizontally scrollable snap rail
  (2 per view desktop, 1 per view mobile — CSS only)

### Requirement: Article grid

The system SHALL render a light-grey section with a grid of article
cards, trending and video feature blocks, and a LOAD MORE control —
static `.astro`, zero JS.

#### Scenario: Article cards

- **GIVEN** the main content section is displayed
- **WHEN** the grid is rendered
- **THEN** it SHALL appear on a `#f8f8f8` background
- **AND** six cards SHALL show an image, category tag, title, and a
  heart/comment meta row with counts

#### Scenario: Trending and videos

- **GIVEN** the article grid is displayed
- **WHEN** scrolling through the left column
- **THEN** a "Whats trending" heading SHALL precede a featured split
  card (image left, category + title + meta right) plus three small
  cards
- **AND** a "Most Popular Videos" heading SHALL precede a featured
  split card and four video cards with round play buttons (each play
  control carrying an accessible "Play video: …" name)

#### Scenario: LOAD MORE

- **GIVEN** the left column is displayed
- **WHEN** the bottom of the column is reached
- **THEN** a centered "LOAD MORE" outline button SHALL be shown (a
  decorative anchor, static markup)

### Requirement: Sidebar

The system SHALL render a sidebar with a top-stories list, a
newest-videos list, and two ad placeholders — static `.astro`, zero JS.

#### Scenario: Sidebar content

- **GIVEN** the page is rendered on a desktop viewport
- **WHEN** the sidebar column is displayed
- **THEN** it SHALL carry the heading "TOP STORIES" with four rows,
  each a 120×120 thumbnail + title
- **AND** it SHALL carry a "NEWEST VIDEO" list with four rows and round
  play buttons
- **AND** it SHALL show two ad placeholder blocks (`role="img"`,
  accessible name "Ad")

### Requirement: Footer

The system SHALL render a dark footer with a newsletter subscribe form
(React island) and a bottom bar — static `.astro` apart from the
newsletter island.

#### Scenario: Newsletter form

- **GIVEN** the footer is displayed
- **WHEN** the newsletter form is shown
- **THEN** it SHALL show an email input (placeholder "Your Email") and
  a full-width "SUBSCRIBE" outline button on a `#191919` background
- **AND** submitting an invalid or empty email SHALL show a validation
  error (`role="alert"`, `aria-invalid`) and block submission
- **AND** typing again SHALL clear the error
- **AND** submitting a valid email SHALL show a success state
  (`role="status"`) and reset the input

#### Scenario: Bottom bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom bar is rendered
- **THEN** it SHALL show the copyright line "Copyright © 2026 All
  rights reserved" and a Component Dock credit link to
  `https://www.componentdock.com/`

### Requirement: Page composition

The system SHALL compose all sections in a single static Astro page
with a skip link, header/main/footer landmarks, and a document title.

#### Scenario: Full page render

- **GIVEN** the Lantern page is built
- **WHEN** the page loads
- **THEN** the page SHALL start with a "Skip to main content" link
  targeting `#main`
- **AND** the header SHALL be in the banner landmark, the hero and
  content sections in the main landmark, and the footer in the
  contentinfo landmark
- **AND** the document title SHALL be "Lantern — Blog Template"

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
under `apps/lantern/` may contain the source site's name, a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included (node_modules, dist and .astro
excluded). Provenance lives only in this spec, `TEMPLATES.md` and the
commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/lantern/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it, and the source template's name SHALL occur zero times
- **AND** the build-output test SHALL assert these words as assembled
  runtime strings (per docs/verification.md) so the test file itself
  carries no provenance literal

## Verification checklist

- [ ] `npx openspec validate --specs` passes for this spec
- [ ] App typechecks (`npx astro check` clean for `apps/lantern`)
- [ ] Tests at 100% coverage (lines/functions/branches/statements) for
      the app's instrumented source (Header + NewsletterForm islands +
      `data.ts`; `.astro` files are excluded from the coverage tool and
      verified by `astro check` + the build-output test)
- [ ] Build succeeds (`npm run build -w @free-astro-templates/lantern`)
- [ ] Section order matches the reference 1:1 (overlay header → hero →
      light-grey article grid + sidebar → dark footer)
- [ ] Design tokens from the reference used in `@theme` (brand #f9b500,
      ink #111111, coal #191919, mist #f8f8f8/#f2f2f2, ash #aaaaaa,
      grey #cccccc, lt-black #888888, tag accents, primary scale for
      the shared Button, Poppins via Google Fonts)
- [ ] Header island: wordmark badge, search toggle, Home/Sport▾/Travel/
      Beauty/Music/Art/Fashion/Contact nav, Sport dropdown with PAGE 1
      and PAGE 2, mobile menu with every link and close paths
- [ ] Static hero: seeded 1600×900 photo + dark overlay, ART tag +
      headline + Continue Reading outline button, HOT NEWS snap rail
      with six mini-cards
- [ ] Static article grid on #f8f8f8: six cards, "Whats trending"
      split + three small cards, "Most Popular Videos" split + four
      play-overlay cards, LOAD MORE outline button
- [ ] Static sidebar: TOP STORIES rows, NEWEST VIDEO list with play
      buttons, two ad placeholders
- [ ] Static footer shell (#191919) + newsletter island (SUBSCRIBE
      outline button) + bottom bar with copyright and Component Dock
      credit link
- [ ] Newsletter island: error → `role="alert"`, typing clears, success
      → `role="status"` + input reset, shared Button submit
- [ ] Placeholder images are seeded picsum (no copied assets); lucide
      geometry inline SVG in static components, lucide-react in islands
- [ ] `build-output.test.ts` asserts the export: title, section order,
      exactly two collapsed islands, image seeds, anchor targets and
      the Component Dock footer link
- [ ] TEMPLATES.md updated by the implementer (`[~]` → `[x]` on all
      three Quitelight rows)
- [ ] README status counts regenerated after bookkeeping
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to the source site or source template name in any
      app file or filename — provenance stays in this spec, TEMPLATES.md
      and the commit
