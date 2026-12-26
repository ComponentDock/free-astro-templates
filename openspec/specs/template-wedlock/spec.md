# Template: Wedlock (Wedding / Event Planner)

## Purpose

Wedlock is a single-page wedding / event-planner template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Wordpress Wedding Themes" category item (see TEMPLATES.md — line 237,
Fashion section, and its duplicate at line 3192, Wedding section; both
marked `[x]` when done), built under a NEW name with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript, with React islands
only where the design genuinely needs behaviour.

The original is an elegant, photo-driven wedding site: a full-screen hero
photo of a bride and groom with confetti (large white serif headline,
sans subline, transparent overlay nav), followed by services ("We arrange
the perfect weddings"), a photo gallery ("Your memories"), a "Get ready
with us" preparation strip, testimonials ("Feedback from our happy
couples"), wedding stories/blog, a "Subscribe for the updates!" newsletter
band, and a footer with office address, phone, and link columns. Brand
accents are a warm orange-red `#E74923` and a deep magenta `#D60058` on
near-black / cream neutrals, with an elegant high-contrast serif for
headings and DM Sans for body. Wedlock recreates that structure
section-for-section with matching layout, colors, typography, and content
types (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Wordpress Wedding Themes" — a
  _category/roundup_ item, not a demo-hosting template.
- **Source link behavior:** `https://colorlib.com/wp/template/wordpress-wedding-themes/`
  301-redirects to the roundup article "10+ Best Wedding WordPress Themes
  for Planning & Photography 2026"; the roundup's featured theme is the
  design shown in the TEMPLATES.md screenshot.
- **Preview URL:** `https://preview.colorlib.com/theme/wordpress-wedding-themes/`
  returns HTTP 404 — per the replication fallback rule the
  **screenshot is the primary visual reference**.
- **Screenshot:** `wedding-wordpress-themes.jpg` (1200×892) shows the
  hero/landing of the featured theme demo: full-screen wedding photograph
  (bride and groom on stone steps, confetti), transparent overlay
  navigation (white sans-serif links left, circular monogram logo right),
  centered large white high-contrast serif headline with a small white
  sans-serif subline.
- **Primary reference:** the React recreation under `apps/wedlock` in
  /root/free-react-templates — the same design already ported faithfully
  (section-for-section layout, copy, colors, fonts, responsive
  behaviour), translated here from Vite/React into Astro pages + islands.
- **Section order (1:1):**
  1. Header (Navbar island): fixed transparent overlay over the hero —
     top contact row (phone `+1 840 841 25 69`, `hello@wedlock.example`,
     `sm:flex`, hidden on mobile), then a nav row with the circular
     monogram "W" + serif wordmark "Wedlock" (→ `#home`), four anchor
     links (Our story → `#story`, Photos → `#photos`, When & Where →
     `#when-where`, Events → `#events`), a "Pages" dropdown (About Us,
     Our Story, RSVP Page, Location, Services, Our Team, FAQ, Pricing,
     Contacts — all → `#home`), and an `lg:hidden` hamburger. Past
     `scrollY > 24` the header swaps to a solid white bar with dark text
     (`bg-white/95`, `border-stone-200`); Escape closes the dropdown and
     the mobile menu.
  2. Hero (`#home`): full-height (`min-h-[92vh]`) cover photo
     (`wedlock-1`, 1920×1080) with `bg-black/50` overlay — small tracked
     label "Creative director", serif h1 "We believe that love is a
     celebration to be cherished, and we are honored to create your dream
     wedding.", then three controls: "About Us" (solid accent → `#story`),
     "View More" (white outline → `#photos`) and a round Play button
     (aria-label "Play the wedding film", no behaviour — the reference
     wires no handler).
  3. Services (`#story`, `bg-cream-100`): magenta italic h3 "We make any
     idea and wish come true", serif h1 "We arrange the perfect
     weddings", lead paragraph, then 4 cards (Wedding Planning / Event
     Styling / Photography / Music & Dance) each with an accent icon
     circle (heart / sparkles / camera / music), serif title and blurb.
  4. Gallery (`#photos`, white): serif h1 "Your memories", lead, 6-photo
     grid (2/3 cols, `wedlock-2`…`wedlock-7` at 800×600, lazy, hover
     scale + accent tint).
  5. Get ready strip (`#when-where`, `bg-night-900`, white text): serif h1
     "Get ready with us", lead, 6 bordered items (The Dress / The Venue /
     The Cake / Photography / Music / Honeymoon) with accent icon circles
     (shirt / church / cake / camera / music / palm-tree).
  6. Testimonials (`bg-mauve-100`): serif h1 "Feedback from our happy
     couples", 3 quote figures (Emma & James / Sofia & Daniel / Mia &
     Oliver) — static in the reference (no carousel), so `.astro`.
  7. Wedding stories (`#events`, white): serif h1 "Wedding stories",
     lead, 3 article cards (`wedlock-8`…`wedlock-10` at 800×500, magenta
     category kicker, serif title, excerpt, "Read more" + arrow-right).
  8. Newsletter (`bg-night-800`): serif h2 "Subscribe for the updates!",
     lead, email form with client-side validation (invalid → `role="alert"`
     "Please enter a valid email address."; valid → `role="status"`
     "Thank you for subscribing — see you in your inbox!").
  9. Footer (`bg-night-900`): monogram + wordmark, studio blurb, address
     block (Germany — 785 15h Street, Office 478 Berlin, De 81566 /
     hello@wedlock.example / +1 840 841 25 69 with map-pin / mail / phone
     icons), Links column (Home / Services / About Us / Portfolio /
     Contacts), a Newsletter widget (label + email input, no handler),
     copyright "© <year> Wedlock. All rights reserved.", and the
     Component Dock credit.
- **Design tokens extracted from the reference stylesheet** (React
  `apps/wedlock/src/index.css`, measured there):
  - Brand accent **`#E74923`** (warm orange-red — CTAs, links, hover
    accents), hovers `#C9320E`/`#D63D17`; scale 50 `#fdf1ec` … 900
    `#7d2006`.
  - Secondary **`#D60058`** (deep magenta — italic kicker, category
    kickers), hover `#BD004D`; scale 100 `#fbdce9` … 900 `#6e002e`.
  - Text darks `#0E0D0E` (ink-900), `#3C3B3B` (ink-700), `#3F3D47`
    (ink-500); dark bands `#040817` (night-900), `#000912` (night-800).
  - Warm neutrals: cream `#F3EBE3`/`#E3D7CC`, mauve `#ECE6EA`/`#DED4D9`.
  - Fonts: **"DM Sans"** (body) + **"Playfair Display"** (serif
    headings/wordmark, weights 400/600/700) — ONE Google Fonts link.
- **Recreation decisions:** seeded `picsum.photos` placeholders
  (`wedlock-*` seeds) — never a copied asset; lucide geometry inline (no
  icon package ships); DM Sans + Playfair Display via Google Fonts
  `<link>`; accent/magenta scales re-declared 1:1 in `@theme static`
  after the shared tokens import; the Hero CTAs and Play button ship the
  shared ButtonLink/Button `cn()` merge resolved with the real
  tailwind-merge (scratch `wedlock-cm.mjs`) as plain markup; the
  reference's footer credit is adapted to this recreation's branding.

Wedlock lives in `apps/wedlock`. Interactive behaviour is confined to TWO
React islands, both `client:load`:

- **Navbar** — scroll-reactive header (transparent over the hero → solid
  white past `scrollY > 24`), the "Pages" dropdown (aria-expanded, Escape
  closes) and the `lg:hidden` mobile drawer (aria-expanded, closes on
  link click / Escape); all closed/transparent in the SSR export.
- **Newsletter** — the email form with validation; the static export
  ships the untouched form (no status/alert regions).

Everything else (Hero, Services, Gallery, GetReady, Testimonials, Stories,
Footer, Icon) is static `.astro` — the reference wires no behaviour to
those bands (the Play button and the footer newsletter widget are inert in
the reference too). `.astro` files are excluded from the coverage provider
(it cannot instrument them) and are verified instead by `npx astro check`
plus the build-output test asserting the exported HTML (sections, copy,
footer credit, tokens).

## Design tokens

| Token        | Value                                     | Evidence                                   |
| ------------ | ----------------------------------------- | ------------------------------------------ |
| Accent       | `#E74923` (scale 50–900)                  | CTAs, icon circles, links, hover accents   |
| Accent hover | `#C9320E` / `#D63D17`                     | button hover states                        |
| Magenta      | `#D60058` (scale 100–900)                 | italic kicker, category kickers            |
| Ink          | `#0E0D0E` / `#3C3B3B`                     | headings/body text                         |
| Night        | `#040817` / `#000912`                     | dark bands (get-ready, newsletter, footer) |
| Cream/Mauve  | `#F3EBE3` / `#ECE6EA`                     | alternating light sections                 |
| Fonts        | DM Sans (sans) + Playfair Display (serif) | Google Fonts `<link>`                      |

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar over the hero with a
contact row, the site identity, anchor navigation and a Pages dropdown.

#### Scenario: Navbar content

- **GIVEN** the Wedlock page is rendered
- **WHEN** the page loads
- **THEN** the top row SHALL show the phone `+1 840 841 25 69` and the
  email `hello@wedlock.example` (hidden below `sm`)
- **AND** the nav row SHALL show the circular monogram "W" and the serif
  wordmark "Wedlock" linking to `#home`
- **AND** the nav SHALL show the anchors Our story (`#story`), Photos
  (`#photos`), When & Where (`#when-where`) and Events (`#events`)

#### Scenario: Scroll-reactive header

- **GIVEN** the page is rendered with the header transparent over the
  hero
- **WHEN** the user scrolls past 24px
- **THEN** the header SHALL switch to a solid white bar with dark text
  and a `border-stone-200` bottom border
- **AND** scrolling back to the top SHALL restore the transparent state

#### Scenario: Pages dropdown

- **GIVEN** the page is rendered
- **WHEN** the user clicks the "Pages" button
- **THEN** a dropdown SHALL open listing About Us, Our Story, RSVP Page,
  Location, Services, Our Team, FAQ, Pricing and Contacts (all linking to
  `#home`)
- **AND** the button SHALL carry `aria-expanded="true"` while open
- **AND** pressing Escape SHALL close the dropdown

### Requirement: Mobile menu

The system SHALL show a hamburger menu on small screens that opens a
drawer with the same anchor and page links.

#### Scenario: Open and close

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user clicks the hamburger (`aria-controls="mobile-menu"`)
- **THEN** a drawer SHALL open with `aria-expanded="true"` listing the
  four anchors and the nine page links
- **AND** clicking any link or pressing Escape SHALL close it

#### Scenario: Closed in the static export

- **GIVEN** the built `dist/index.html` is inspected
- **WHEN** the SSR output is read
- **THEN** the drawer SHALL be absent (no `id="mobile-menu"`) and the
  toggle SHALL ship `aria-expanded="false"`

### Requirement: Hero section

The system SHALL render a full-height hero with a background photo, a
dark overlay, a tracked label, a serif headline and three controls.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the label "Creative director"
- **AND** it SHALL show a level-1 serif heading beginning "We believe
  that love is a celebration"
- **AND** it SHALL show "About Us" (solid accent) and "View More" (white
  outline) links to `#story` and `#photos`, and a round Play button
  labelled "Play the wedding film"

### Requirement: Services section

The system SHALL render a services section with a kicker, heading, lead
and four service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#story`) is displayed
- **THEN** it SHALL show the magenta italic h3 "We make any idea and wish
  come true" and the serif h1 "We arrange the perfect weddings"
- **AND** it SHALL list cards for Wedding Planning, Event Styling,
  Photography and Music & Dance, each with an accent icon (heart /
  sparkles / camera / music), a serif title and a blurb

### Requirement: Gallery section

The system SHALL render a photo gallery with a heading, lead and a grid
of six lazy-loaded photos.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section (`#photos`) is displayed
- **THEN** it SHALL show the serif h1 "Your memories" and a lead
  paragraph
- **AND** it SHALL show six photos (`wedlock-2` … `wedlock-7`, 800×600,
  `loading="lazy"`) in a 2/3-column grid with hover zoom + accent tint

### Requirement: Get-ready strip

The system SHALL render a dark preparation strip with a heading, lead and
six bordered items.

#### Scenario: Get-ready content

- **GIVEN** the page is rendered
- **WHEN** the strip (`#when-where`) is displayed
- **THEN** it SHALL show the serif h1 "Get ready with us" on the
  near-black `night-900` band
- **AND** it SHALL list The Dress, The Venue, The Cake, Photography,
  Music and Honeymoon, each with an accent icon circle (shirt / church /
  cake / camera / music / palm-tree), a white serif title and a blurb

### Requirement: Testimonials section

The system SHALL render a testimonials band with three static quote
figures.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials band (`bg-mauve-100`) is displayed
- **THEN** it SHALL show the serif h1 "Feedback from our happy couples"
- **AND** it SHALL show three figures — Emma & James, Sofia & Daniel,
  Mia & Oliver — each with an accent quote icon, a quoted blockquote and
  a serif figcaption

#### Scenario: Static in this design

- **GIVEN** the reference implementation is inspected
- **WHEN** the testimonials band is compared
- **THEN** it SHALL ship as static `.astro` markup with NO carousel
  behaviour (the reference wires none)

### Requirement: Wedding stories section

The system SHALL render a stories/blog band with three article cards.

#### Scenario: Stories content

- **GIVEN** the page is rendered
- **WHEN** the stories section (`#events`) is displayed
- **THEN** it SHALL show the serif h1 "Wedding stories" and a lead
- **AND** it SHALL show three cards (Destination — "A lakeside ceremony
  in Tuscany", Editorial — "Vintage glamour in the city", Beach —
  "Barefoot vows by the ocean") each with a lazy photo (`wedlock-8` …
  `wedlock-10`, 800×500), a magenta uppercase kicker, a serif title, an
  excerpt and a "Read more" link with the arrow-right glyph

### Requirement: Newsletter subscription

The system SHALL render a newsletter band with an email form that
validates input client-side.

#### Scenario: Invalid submission

- **GIVEN** the newsletter form is filled with a non-email value
- **WHEN** the user presses Subscribe
- **THEN** a `role="alert"` message SHALL say "Please enter a valid
  email address."
- **AND** no success state SHALL appear

#### Scenario: Valid submission

- **GIVEN** the form is filled with a valid email
- **WHEN** the user presses Subscribe
- **THEN** a `role="status"` message SHALL thank the subscriber and the
  form SHALL be replaced
- **AND** no alert SHALL remain

#### Scenario: Untouched in the static export

- **GIVEN** the built `dist/index.html` is inspected
- **WHEN** the SSR output is read
- **THEN** the form, input and Subscribe button SHALL ship with no
  status or alert regions

### Requirement: Footer

The system SHALL render a footer with the identity, blurb, address block,
link column, newsletter widget, copyright and credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the monogram + wordmark "Wedlock" and the studio
  blurb
- **AND** it SHALL show the address "Germany — 785 15h Street, Office 478
  Berlin, De 81566", `hello@wedlock.example` and `+1 840 841 25 69` with
  map-pin / mail / phone glyphs
- **AND** it SHALL show a Links column (Home, Services, About Us,
  Portfolio, Contacts) and a Newsletter widget (label + email input)
- **AND** it SHALL show "© <year> Wedlock. All rights reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a static document title.

#### Scenario: Full page render

- **GIVEN** the Wedlock page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the document SHALL carry `<title>Wedlock — Wedding & Event
Planner</title>` and one meta description naming the Astro stack
- **AND** the sections SHALL appear in the reference order (hero →
  services → gallery → get ready → testimonials → stories → newsletter)
  with the footer outside `main`
- **AND** exactly TWO islands SHALL ship, both `client:load` (Navbar,
  Newsletter), each SSR-default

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
under `apps/wedlock/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/wedlock/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npx openspec validate --specs` passes for this spec.
- [ ] `npx astro check` reports 0 errors / 0 warnings / 0 hints for
      `apps/wedlock`.
- [ ] `npx eslint .` exits 0 with no diagnostics.
- [ ] App renders all sections 1:1 in the order above (header → hero →
      services → gallery → get ready → testimonials → stories →
      newsletter → footer).
- [ ] Design tokens match the reference: accent `#E74923` primary,
      magenta `#D60058` secondary, night bands `#040817`/`#000912`, DM
      Sans body + Playfair Display serif headings.
- [ ] 100% Vitest coverage on `apps/wedlock` island/unit code
      (lines/functions/branches/statements); `.astro` files excluded by
      the coverage tool and verified by `astro check` + the build-output
      test.
- [ ] `npm run build` succeeds and `dist/index.html` carries the
      required sections, copy and footer credit (build-output test).
- [ ] Commit/PR text includes: source template (ColorLib Wordpress
      Wedding Themes), preview URL, design tokens used, what differs
      (renames, placeholder images, island split).
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit/PR text
