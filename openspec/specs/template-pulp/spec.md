# Template: Pulp (Magazine Editorial)

## Purpose

Pulp is a single-page magazine/fashion editorial template in the
free-astro-templates monorepo. It is an Astro recreation of the
free "Erase" design (see TEMPLATES.md — first unchecked item in the
Beauty category), built under the monorepo stack: Astro static output +
Tailwind CSS 4 + TypeScript, with React islands only where the design
needs behaviour.

The original is a bold editorial magazine landing page: a transparent
header with hamburger over a full-height hero dominated by a giant
image-filled "Pulp" wordmark ("Magazine" eyebrow above, "UK Edition"
below), followed by an edge-to-edge list of eleven alternating
image/text article rows (author avatar chip + headline + excerpt + pill
"Read more" button, with rows 3 and 10 inverted onto a dark #212121 band
with a circular image on the right), and a dark four-widget footer
(brand + social circles, Recent Blog, Site Links, Have a Questions?).
Pulp recreates that structure section-for-section with matching layout,
colors, typography, and content types (no source assets copied).

Exactly ONE React island ships: `Menu` — the transparent header's
hamburger opens the near-black fullscreen navigation overlay
(scale-in reveal, scroll lock while open, close control and link
clicks dismiss it); both are genuine behaviour. Everything else — Hero,
EditorialList and the Footer chrome — is static `.astro`: the reference
wires no other behaviour, so islanding those would ship JS the design
does not need. The static surfaces are verified by `npx astro check`
plus the build-output test (see docs/verification.md).

## Design reference (replication findings)

- **Original:** "Erase" — free Bootstrap 4 magazine/fashion editorial
  website template (source link recorded in TEMPLATES.md only).
- **Primary reference:** the React recreation at
  `free-react-templates/apps/pulp` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour, anchor map).
- **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/erase/` + the TEMPLATES.md
  screenshot (`erase-free-template.jpg`).
- **Section order (1:1):**
  1. Header (island `Menu`, absolute over the hero): transparent bar —
     "Pulp" logo (Poppins, uppercase, white, 0.3em tracking) with the
     "Magazine" tagline beneath, and the hamburger control right (three
     white bars, aria-label "Open menu").
  2. Nav overlay (same island, rendered closed in the export):
     `fixed inset-0` near-black `rgba(0,0,0,0.99)` layer with a faint
     picsum background photo + `bg-black/30` overlay, scale-in reveal
     (`scale-90 opacity-0 pointer-events-none` → `scale-100 opacity-100`),
     the big display-font "Pulp" logo + "Magazine" tagline, the links
     **Home, About, Blog, Contact** (uppercase, 0.35em tracking, Home
     active in gold #f8b500 with an animated underline) and a close
     control (morphing X, aria-label "Close menu"). Opening locks
     `document.body` scroll; closing restores it.
  3. Hero (`#home`, static): full-height section running the
     background-color cycle animation (20s: #69779b → #f8b500 →
     #212121 → #064acb → back), a seeded photos background at 25%
     opacity, the "Magazine" eyebrow (uppercase, 1.25em tracking), the
     giant "Pulp" wordmark (display font, clamp(6rem,26vw,22rem),
     uppercase, letters filled by a picsum texture via
     `background-clip: text`), and the "UK Edition" label.
  4. Editorial list (`#editorial`, static): edge-to-edge section of
     **11** `<article>` rows, each a two-column grid — image half
     (full-bleed cover) + text half (60px circular avatar chip
     "Jamie Jonson" / "fashion.com", display-font headline link,
     excerpt, pill "Read more" button with an arrow icon). Rows **3 and
     10** are inverted: dark #212121 background, white text, and the
     image flipped to the right as a 400px circle
     (`h-72 w-72 sm:h-80 sm:w-80 rounded-full`).
  5. Footer (`#contact`, static): #212121 background, four widgets —
     brand column ("Pulp" display logo, blurb, three 60px social
     circles Twitter/Facebook/Instagram as inline SVGs), "Recent Blog"
     (two entries: thumb + title link + Calendar "July 12, 2018" /
     User "Admin" / MessageCircle "19" meta), "Site Links" (Home,
     About, Model, Services, Blog), "Have a Questions?" (MapPin
     address, Phone, Mail rows) — plus the bottom bar
     (`© <year> Pulp — Free Astro Template`) and the Component Dock
     credit line.
- **Design tokens extracted from the reference stylesheet (measured by
  the React port):**
  - Fonts: **"Abril Fatface"** display (wordmark, overlay logo, footer
    logo) + **"Poppins"** body/header/nav, one Google Fonts link
    (`Abril+Fatface&family=Poppins:wght@100;200;300;400;500;600;700`).
  - Brand blue-gray **#69779b** (read-more pills, active-menu underline,
    Recent Blog hover, links); gold **#f8b500** (active overlay link);
    dark **#212121** (inverted rows, footer); deep blue **#064acb**
    (color-cycle stop 4); ink #000000 text, mist #737373, fog #f8f9fa,
    line #e9ecef.
  - Primary scale `--color-primary-50…900` re-declared so the shared ui
    ButtonLink `primary` variant resolves to the blue-gray brand.
  - Buttons: pill (fully rounded), bg #69779b, white text, hover =
    transparent bg + #69779b text; arrow icon after the label.
  - Hero animation: `--animate-hero-cycle` keyframes in the app
    stylesheet (Tailwind 4 `@theme`).
- **Recreation decisions:** the page ships a static document title
  `Pulp — Magazine` in `<head>` (the reference sets it from JS; Astro
  renders it directly); icons are lucide geometry extracted into inline
  SVG (Calendar, User, MessageCircle, MapPin, Phone, Mail, ArrowRight)
  plus hand-authored brand social SVGs; images are picsum-seeded
  (`picsum.photos/seed/pulp-…/w/h`); fonts load from Google Fonts.

Pulp lives in `apps/pulp`; shared design tokens come from
`packages/ui` (`tokens.css`) with this app's palette re-declared in
`src/styles/global.css`.

## Requirements

### Requirement: Fullscreen navigation overlay

The system SHALL render a fullscreen overlay menu opened from a
hamburger control, with the site logo, primary links, and a close
control.

#### Scenario: Opening the menu

- **GIVEN** the Pulp page is rendered
- **WHEN** the user activates the hamburger control in the header
- **THEN** a near-black (rgba(0,0,0,0.99)) fullscreen overlay SHALL
  appear with a scale-in animation
- **AND** it SHALL show the site name "Pulp" in the display font
  (large, uppercase, white)
- **AND** it SHALL show the links Home, About, Blog, and Contact in
  white uppercase letter-spaced text

#### Scenario: Active and hover states

- **GIVEN** the overlay menu is open
- **WHEN** a link is the current/active one
- **THEN** its text SHALL be gold (#f8b500)
- **AND** when the user hovers or focuses any link, an underline SHALL
  animate in

#### Scenario: Closing the menu

- **GIVEN** the overlay menu is open
- **WHEN** the user activates the close control or a navigation link
- **THEN** the overlay SHALL close

#### Scenario: Scroll lock

- **GIVEN** the overlay menu is open
- **THEN** `document.body` scrolling SHALL be locked
- **AND** it SHALL be restored when the overlay closes or unmounts

#### Scenario: Default export state

- **GIVEN** the static export is inspected
- **THEN** the overlay SHALL ship closed (`data-state="closed"`,
  `aria-hidden="true"`, inert) — open state exists only on the client

### Requirement: Header bar

The system SHALL render a transparent header over the hero with a logo,
a tagline, and the hamburger control.

#### Scenario: Header content

- **GIVEN** the Pulp page is rendered
- **WHEN** the header is displayed at the top of the page
- **THEN** it SHALL be transparent and absolutely positioned over the
  hero
- **AND** it SHALL show the site name "Pulp" in uppercase white Poppins
  text with wide letter-spacing
- **AND** it SHALL show a small uppercase tagline ("Magazine") beneath
  the logo
- **AND** it SHALL show the hamburger control on the right with the
  accessible name "Open menu"

### Requirement: Hero section

The system SHALL render a full-height hero with a giant image-filled
wordmark and letter-spaced magazine labels.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL be full-height with a photographic background at
  reduced opacity and an animated background color cycle
- **AND** it SHALL show the small uppercase label "Magazine" above the
  wordmark
- **AND** it SHALL show the wordmark "Pulp" in the display font at a
  very large size, uppercase, with its letters filled by a background
  image (background-clip text effect)
- **AND** it SHALL show the small uppercase label "UK Edition" below
  the wordmark

### Requirement: Editorial article list

The system SHALL render an edge-to-edge list of alternating article
rows, each with an image half and a text half containing an author
chip, headline, excerpt, and read-more button.

#### Scenario: Article row content

- **GIVEN** the page is rendered
- **WHEN** the editorial list section is displayed
- **THEN** it SHALL show eleven full-width article rows, each with a
  full-height image on one side and text on the other
- **AND** each text side SHALL show a circular author avatar (60px)
  with the name "Jamie Jonson" and the uppercase source label
  "fashion.com"
- **AND** each text side SHALL show a large display-font headline link
  (first: "Make Peace With Your Broken Pieces"), a supporting
  paragraph, and a pill "Read more" button with an arrow icon

#### Scenario: Read-more button style

- **GIVEN** an article row is displayed
- **WHEN** the "Read more" button is shown
- **THEN** it SHALL be a pill (fully rounded) with a blue-gray
  (#69779b) background, white text, and an arrow icon
- **AND** on hover its background SHALL become transparent and the text
  SHALL turn #69779b

#### Scenario: Dark inverted rows

- **GIVEN** the editorial list is displayed
- **WHEN** the third and tenth rows are rendered
- **THEN** those rows SHALL have a dark (#212121) background with white
  headline and light text
- **AND** their images SHALL appear on the right as 400px circles

### Requirement: Footer

The system SHALL render a dark footer with brand, social links, recent
blog entries, site links, and contact information.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL have a dark (#212121) background
- **AND** it SHALL show a brand column with the site name, a short
  description, and three circular social buttons (Twitter, Facebook,
  Instagram)
- **AND** it SHALL show a "Recent Blog" column with two entries, each
  with a thumbnail, a title link, and meta (date, author, comment
  count)
- **AND** it SHALL show a "Site Links" column with the links Home,
  About, Model, Services, and Blog
- **AND** it SHALL show a "Have a Questions?" column with address,
  phone, and email rows
- **AND** the bottom bar SHALL carry the repo-standard footer credit

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Pulp page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose header, hero, editorial list, and
  footer in the original's order, with hero + list inside the main
  landmark
- **AND** the document title SHALL be "Pulp — Magazine"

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
under `apps/pulp/` may contain the source site's name (upper- or
lower-case), its domain, or the source template's name — code,
comments, CSS, markup, metadata and filenames included. Provenance
lives only in this spec, `TEMPLATES.md` and the commit text; where the
source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/pulp/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [ ] `npm run spec:validate` passes.
- [ ] `npx astro check` clean for `apps/pulp` (0 errors).
- [ ] `npx eslint .` exits 0.
- [ ] `npx vitest run` passes with 100% statements / branches /
      functions / lines on the island code (Menu) plus the
      build-output test asserting the exported HTML.
- [ ] `npm run build` succeeds (`apps/pulp/dist/` produced).
- [ ] Section order matches the original 1:1 (header → hero →
      editorial list (11 rows) → footer).
- [ ] Design tokens applied: brand blue-gray #69779b (read-more pills,
      active menu underline, Recent Blog hover), gold #f8b500 (active
      menu link), dark #212121 (inverted rows, footer bg), Abril
      Fatface (wordmark, overlay logo, footer logo) + Poppins
      (body/header/nav), uppercase letter-spaced micro-labels, hero
      background-color cycle keyframes.
- [ ] Header is transparent over the hero with logo + tagline +
      hamburger; hamburger opens the fullscreen near-black overlay
      (scale-in) with Home/About/Blog/Contact, gold active link, and a
      close control; the export ships the overlay closed.
- [ ] Hero is full-height with the giant image-filled "Pulp" wordmark
      (background-clip text), "Magazine" / "UK Edition" labels, and the
      animated background-color cycle.
- [ ] Editorial list renders 11 alternating rows with 60px circular
      avatar chips, display-font headlines, excerpts, and pill "Read
      more" buttons; rows 3 and 10 are dark with the image flipped to
      the right as a 400px circle.
- [ ] Footer: 4 widgets (brand + 3 social circles, Recent Blog ×2 with
      date/author/comments meta, Site Links, Have a Questions? contact
      rows) + bottom bar with repo-standard credit.
- [ ] All images are picsum-seeded placeholders (no source assets).
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md
      and the commit text.
