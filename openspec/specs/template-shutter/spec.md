# Template: Shutter (Photographer Portfolio)

## Purpose

Shutter is a single-page photographer portfolio landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/shutter` in
free-react-templates (the "Elena Voss" ColorLib free template — see
TEMPLATES.md), built under a different name with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript + React islands
only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Elena Voss" — fine-art/documentary photographer
  portfolio template (source: https://colorlib.com/wp/template/elena-voss/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/shutter`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` pages + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/elenavoss/ and the TEMPLATES.md
  screenshot (`elenavoss-template-1771943801609.jpg`, 2400×1892).

✅ **Pointer status — live reference re-probed at Astro prep time
(2026-12-18):** `https://preview.colorlib.com/theme/elenavoss/` answers
**HTTP 200**, 77,449 B `text/html; charset=utf-8`; its stylesheet
`https://preview.colorlib.com/theme/elenavoss/_astro/Base.UfbsfXhY.css`
is **63,624 B**, sha256
`852833330729a20b6ad25628b6db43f1fdb1af2c17bf0dcbe0bbd9e54770e7af`
— byte-identical to the hash the React prep recorded — and carries the
palette and typeface the React port implemented: `#1c1917` ×13,
`#57534e` ×14, `#f59e0b` ×15, `#d97706` ×4, `#fbbf24` ×3, `#f5f5f4` ×2,
`font-family:DM Sans` + `font-family:Fraunces`, with the shared indigo
(`#6366f1` / `#4f46e5` / `#eef2ff`) absent — the live build still
paints the palette and typeface the React port implemented; this port
follows the React app 1:1. (`#fffbeb` does not appear in the live
sheet — accent-50 ships from the app's own `@theme static`, exactly as
the React port declares it.)

- **Section order (1:1, from the React reference):** skip link
  ("Skip to main content" → `#main`) → Navbar island (fixed white/95
  blurred header: Camera tile + "Shutter" wordmark → `#home`, eight
  desktop links Portfolio (`#portfolio`) / About (`#about`) /
  Services (`#services`) / Testimonials (`#testimonials`) / Pricing
  (`#`) / Blog (`#`) / Gallery (`#portfolio`) / Contact (`#contact`)
  in `hidden lg:flex`, "Book a Session" outline pill → `#contact`,
  Moon/Sun dark toggle, hamburger + `#mobile-menu` dropdown with the
  same eight links + CTA, closes on click) → Hero (full-bleed seeded
  landscape under a `from-black/75 via-black/45 to-black/35` overlay,
  h1 "Capturing Moments That Last Forever" (Fraunces), sub "Fine art
  and documentary photography…", ghost CTA "View Portfolio" →
  `#portfolio`) → Stats island (`border-y`: 500+ Photo Shoots, 10+
  Years Experience, 50+ Awards Won, 99% Client Satisfaction —
  count-up from zero on scroll into view) → Portfolio island
  (`#portfolio`: "Selected Work" + sub, five filter pills All /
  Weddings / Portraits / Nature / Editorial (`aria-pressed`, All
  active), masonry grid of eight seeded cards with hover overlay +
  lightbox dialog (backdrop / close / Escape)) → About (`#about`:
  seeded 600×700 photo, "About Elena", two bio paragraphs (Vogue,
  National Geographic, Harper's Bazaar), "Awards & Recognition" list
  of four with lucide Award glyphs) → Services (`#services`:
  "Services & Packages" + sub, three package cards — Portrait Session
  / Wedding Coverage / Commercial — with Camera / Heart / Briefcase
  discs, blurb, serif price, 4/4/3-item bullet list, "Inquire More" →
  `#contact` with ArrowRight) → Results (`#results`: "Editing" eyebrow
  pill, "The Edit Makes the Shot", sub, two BeforeAfter slider islands
  — pointer-drag + arrow-key clip split at 50%, Before/After pills,
  captions "Portrait Retouching" + "Landscape Color Grading") →
  Testimonials island (`#testimonials`: "Kind Words" + sub, six-quote
  carousel — first quote SSR'd, prev/next wrap-around, six dots with
  `aria-current`) → Faq island (`#faq`: "Frequently Asked Questions",
  five-question accordion, none open first, `aria-expanded`, Plus chip
  rotates 45°) → Contact island (`#contact`: "Let's Create Together" +
  sub, Contact Details panel — Call / Email / Studio blocks, "Call
  Now" (tel) + "Book a Session" buttons — and the five-field
  `noValidate` form with custom validation: five `role="alert"` errors
  on invalid submit, `role="status"` success panel on valid) → Footer
  (`bg-primary-900`: Camera tile brand → `#home`, blurb, Instagram / X
  / LinkedIn socials (`target="_blank"`) via `BrandIcon.astro`,
  "Explore" legal column → `#home`, `© 2026 Shutter. All rights
reserved.`, `More templates at{' '}` Component Dock credit →
  `https://www.componentdock.com/`) → CookieConsent island
  (Decline / Accept All banner) → BackToTop island (hidden until
  scrollY > 300).

### Faithfulness notes (measured against the React reference)

- **Exactly nine React island components ship as ten `client:load`
  islands:** `Navbar`, `Stats`, `Portfolio`, `Testimonials`, `Faq`,
  `Contact`, `CookieConsent`, `BackToTop` (one each) and `BeforeAfter`
  ×2 in the Results band — every one has genuine behaviour (dark flip,
  mobile menu, IntersectionObserver count-up, filter + lightbox,
  carousel, accordion, form validation, dismiss, scroll listener,
  pointer-drag slider). Hero / About / Services / Results band chrome /
  Footer are static `.astro` markup; the shared `Badge` renders as
  plain markup in `Results.astro`.
- **Dangling anchors are preserved:** the reference links `#home`
  (navbar + footer wordmarks, the three legal links) although no
  element carries that id — the port reproduces the hrefs 1:1 and does
  not invent targets. Pricing / Blog remain decorative `#` anchors.
- The reference sets `document.title` from `useEffect`; the Astro page
  sets `<title>` in the head instead (same string).
- Brand socials are not in lucide — inline filled SVGs (the React
  `social-icons.tsx` paths), rendered statically via
  `BrandIcon.astro` in the footer.
- Photos → seeded picsum placeholders (`picsum.photos/seed/shutter-…`):
  hero 1920×1080, about 600×700, portfolio 600×900 (tall) / 600×600,
  before/after pairs 800×600; no assets copied, no `loading`
  attributes (the React reference sets none). Icons → lucide
  geometries extracted from the reference repo's `lucide-react`
  modules and inlined (no icon package): islands via `Glyph.tsx`,
  static bands via `Icon.astro`.
- React 19's island SSR hoists `<link rel="preload" as="image">` for
  the 12 island-rendered images (portfolio 8 + before/after 4); the
  two `.astro` images ship without preloads.
- `FormEvent` is deprecated in this repo's `@types/react` — the
  Contact island types its handler as `SubmitEvent<HTMLFormElement>`
  (as `apps/dentora` / `apps/parapet` do), which keeps `astro check`
  at 0 hints.

## Design tokens (from the React port's `index.css`, re-probed live at prep time)

| Token                 | Value                                                                                                                                                                                           | Where                                                                            |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Brand stone (primary) | 50 `#fafaf9`, 100 `#f5f5f4`, 200 `#e7e5e4`, 300 `#d6d3d1`, 400 `#a8a29e`, 500 `#78716c`, 600 `#57534e`, 700 `#44403c`, 800 `#292524`, 900 `#1c1917`                                             | header CTA + footer fill, icon discs, avatar disc, eyebrow pill, outline buttons |
| Accent amber          | 50 `#fffbeb` … 900 `#78350f` (500 `#f59e0b`, 600 `#d97706`)                                                                                                                                     | CTA fills, filter active pill, bullet dots, link hovers, quote glyph             |
| Section grey          | `#f9fafb` (`gray-50`) alt sections / `#030712` (`gray-950`) dark                                                                                                                                | stats, about, testimonials bands; dark flips                                     |
| Font family           | `'Fraunces', ui-serif, Georgia, serif` (`--font-serif`) + `'DM Sans', ui-sans-serif, system-ui, sans-serif` (`--font-sans`) — one Google Fonts link, weights Fraunces 400–800 / DM Sans 400–700 | headings, wordmark, prices, quote text / body, nav, buttons                      |
| Dark mode             | `@custom-variant dark` (class toggled on `<html>`), ships light                                                                                                                                 | every `dark:` flip in the reference                                              |

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site
wordmark, eight anchor links, a primary CTA and a dark-mode toggle.
The bar SHALL ship as a React island.

#### Scenario: Navbar content

- **GIVEN** the Shutter page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the Camera tile + wordmark "Shutter"
  linking to `#home` with `aria-label="Shutter home"`
- **AND** SHALL show links for Portfolio, About, Services,
  Testimonials, Pricing, Blog, Gallery and Contact
- **AND** SHALL show a "Book a Session" outline pill → `#contact`
- **AND** SHALL show a dark-mode toggle button

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a collapsible `#mobile-menu` panel SHALL show the same nav
  links and the "Book a Session" CTA
- **AND** pressing a link or the CTA SHALL close the menu
- **AND** the toggle SHALL expose the state via `aria-expanded`

### Requirement: Hero section

The system SHALL render a full-screen hero with a background image, a
dark gradient overlay, a serif headline, a sub-paragraph and a ghost
CTA. The hero SHALL be static `.astro` markup.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the headline "Capturing Moments That Last
  Forever"
- **AND** SHALL show the sub-paragraph about fine art and documentary
  photography
- **AND** SHALL show a "View Portfolio" button linking to `#portfolio`
- **AND** the background image SHALL be a seeded picsum photo with a
  dark overlay for legibility

### Requirement: Stats band

The system SHALL render a stats band with four animated counters. The
band SHALL ship as a React island.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show four statistics: 500+ Photo Shoots, 10+ Years
  Experience, 50+ Awards Won and 99% Client Satisfaction
- **AND** the server-rendered output SHALL ship the zeroed counters
  (`data-counter="0+"` ×3, `data-counter="0%"` ×1)
- **AND** each value SHALL animate from zero when scrolled into view

### Requirement: Portfolio section

The system SHALL render a "Selected Work" portfolio with filter tabs,
a masonry grid of eight photo cards and a lightbox. The section SHALL
ship as a React island.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL show the heading "Selected Work"
- **AND** SHALL show filter tabs All, Weddings, Portraits, Nature and
  Editorial with `aria-pressed` (All active first)
- **AND** SHALL show eight cards: Golden Hour Ceremony, Studio
  Portrait, Mountain Dawn, Fashion Editorial, Coastal Vows,
  Environmental Portrait, Autumn Forest and Brand Campaign

#### Scenario: Filtering the grid

- **GIVEN** the portfolio grid is displayed
- **WHEN** the user activates a category tab
- **THEN** only cards of that category SHALL be visible
- **AND** the active tab SHALL be visually highlighted

#### Scenario: Lightbox

- **GIVEN** a portfolio card is displayed
- **WHEN** the user activates a card
- **THEN** a lightbox dialog SHALL open with the enlarged image,
  title and category
- **AND** the overlay SHALL close on the close button, the backdrop
  click or Escape
- **AND** no dialog SHALL be present in the server-rendered output

### Requirement: About section

The system SHALL render an "About" section with a photo, a biography
and an awards list. The section SHALL be static `.astro` markup.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "About Elena"
- **AND** SHALL show two biography paragraphs mentioning Vogue,
  National Geographic and Harper's Bazaar
- **AND** SHALL list four awards including "International Photography
  Award - Gold (2024)" and "Fearless Photographer of the Year (2023)"

### Requirement: Services section

The system SHALL render a "Services & Packages" section with three
package cards, each with an icon disc, a blurb, a price, a feature list
and an inquiry link. The section SHALL be static `.astro` markup.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Services & Packages"
- **AND** SHALL show three cards titled Portrait Session, Wedding
  Coverage and Commercial
- **AND** each card SHALL show a blurb, a serif price (From $350 /
  From $1,500 / From $800), a 4/4/3-item feature list with accent
  bullet dots and an "Inquire More" link → `#contact`

### Requirement: Results section

The system SHALL render an "Editing" results section with two
draggable before/after comparison sliders. The band chrome SHALL be
static `.astro` markup; each slider SHALL ship as a React island.

#### Scenario: Results content

- **GIVEN** the page is rendered
- **WHEN** the results section is displayed
- **THEN** it SHALL show the badge "Editing" and the heading "The Edit
  Makes the Shot"
- **AND** SHALL show two before/after sliders with Before/After labels
  and the captions "Portrait Retouching" and "Landscape Color Grading"
- **AND** both sliders SHALL server-render at the 50% split
  (`aria-valuenow="50"`)

#### Scenario: Dragging the comparison handle

- **GIVEN** a before/after slider is displayed
- **WHEN** the user drags the handle or presses the arrow keys
- **THEN** the clip position SHALL follow the pointer (±0–100) or move
  in 5-step increments
- **AND** the slider SHALL expose its value via `aria-valuenow`

### Requirement: Testimonials section

The system SHALL render a "Kind Words" carousel with six quotes,
navigation arrows and dot pagination. The section SHALL ship as a
React island.

#### Scenario: Testimonial carousel

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Kind Words"
- **AND** the server-rendered output SHALL contain only the first
  quote (Sarah & James Mitchell, Wedding, Tuscany) with its initials
  disc
- **AND** SHALL show previous/next controls and six dot indicators

#### Scenario: Navigating slides

- **GIVEN** the testimonial carousel is displayed
- **WHEN** the user activates the next or previous control
- **THEN** the visible quote SHALL change to the adjacent slide with
  wrap-around at both ends
- **AND** the active dot SHALL be marked `aria-current`

### Requirement: FAQ section

The system SHALL render a "Frequently Asked Questions" accordion with
five expandable items. The section SHALL ship as a React island.

#### Scenario: FAQ accordion

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show the heading "Frequently Asked Questions"
- **AND** SHALL list five questions (booking, turnaround, editing
  style, travel, prints)
- **AND** the server-rendered output SHALL have all five collapsed
  (`aria-expanded="false"` ×5, no answer text)

#### Scenario: Expanding an item

- **GIVEN** the FAQ accordion is displayed
- **WHEN** the user activates a question button
- **THEN** the answer SHALL expand below it and only one item SHALL be
  open at a time
- **AND** the button SHALL reflect the open state via `aria-expanded`
  and rotate its Plus chip 45°

### Requirement: Contact section

The system SHALL render a "Let's Create Together" contact section with
a validated form and contact details. The section SHALL ship as a
React island.

#### Scenario: Contact form

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show the heading "Let's Create Together"
- **AND** SHALL show fields for Name, Email, Session Type (select:
  Portrait Session / Wedding Coverage / Commercial / Other),
  Preferred Date and Message
- **AND** SHALL show a "Send Inquiry" submit button
- **AND** the server-rendered output SHALL be the empty form (no
  alerts, no status panel)

#### Scenario: Submitting the form

- **GIVEN** the contact form is displayed
- **WHEN** the user submits without a valid name and email
- **THEN** five per-field `role="alert"` error messages SHALL be shown
- **AND** submitting a valid form SHALL replace the form with a
  `role="status"` success panel naming the visitor

#### Scenario: Contact details panel

- **GIVEN** the contact section is displayed
- **WHEN** the side panel renders
- **THEN** it SHALL show the "Contact Details" card with Call ((555)
  123-4567 → `tel:+155****4567`), Email (hello@shutter.photo) and
  Studio (128 Hudson Street, New York, NY) blocks
- **AND** SHALL show a "Call Now" outline button and a "Book a
  Session" accent button

### Requirement: Footer

The system SHALL render a dark footer with brand info, social links
and legal links. The footer SHALL be static `.astro` markup.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page scrolls to it
- **THEN** it SHALL show the Camera tile + "Shutter" wordmark →
  `#home`, the brand blurb, three external social links (Instagram, X,
  LinkedIn with `target="_blank"`), and an "Explore" column (Privacy
  Policy, Terms of Service, Style Guide → `#home`)
- **AND** it SHALL show "© 2026 Shutter. All rights reserved."

#### Scenario: Component Dock credit

- **GIVEN** the footer is displayed
- **WHEN** the credit line renders
- **THEN** it SHALL read "More templates at Component Dock" where
  "Component Dock" links to `https://www.componentdock.com/`

### Requirement: Cookie consent and back to top

The system SHALL render a dismissible cookie-consent banner and a
back-to-top floating button. Both SHALL ship as React islands.

#### Scenario: Cookie banner

- **GIVEN** the page is rendered
- **WHEN** the banner renders
- **THEN** it SHALL be a `role="region"` labelled "Cookie consent"
  with Decline and Accept All buttons
- **AND** pressing either button SHALL remove the banner

#### Scenario: Back to top

- **GIVEN** the page is rendered
- **WHEN** the page is scrolled past 300px
- **THEN** the "Back to top" button SHALL become visible
- **AND** pressing it SHALL scroll smoothly to the top

### Requirement: Dark mode

The system SHALL support a class-based dark mode that toggles `.dark`
on the document root.

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** section backgrounds SHALL switch to the dark variants

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
banner, a main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Shutter page is built
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL start with a "Skip to main content" link → `#main`
- **AND** the header SHALL be in the banner landmark, the nine
  sections in `<main id="main">`, and the footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Shutter — Photographer
  Portfolio Template"
- **AND** exactly TEN React islands SHALL ship (nine components,
  `BeforeAfter` twice), all `client:load`

### Requirement: Design tokens

The system SHALL ship the design's stone primary ramp, amber accent
ramp, Fraunces/DM Sans typefaces and class-based dark variant in the
built stylesheet.

#### Scenario: Tokens ship

- **GIVEN** the app is built
- **WHEN** the emitted stylesheet is inspected
- **THEN** the full stone ramp (`#fafaf9` … `#1c1917`) and the amber
  accent ramp (`#fffbeb` … `#78350f`) SHALL be present
- **AND** `--font-sans` SHALL resolve to DM Sans and `--font-serif`
  to Fraunces
- **AND** the shared indigo primary (`#6366f1` / `#4f46e5` /
  `#eef2ff`) SHALL be absent (the app `@theme` overrides every shared
  primary key)
- **AND** class-based `dark:` variants SHALL be generated

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/shutter/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the commit text; where the source
paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/shutter/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Page header — Camera tile + "Shutter" wordmark, eight links, "Book a Session" pill, working mobile menu and dark toggle (island)
- [x] Hero — full-bleed seeded photo + dark overlay, h1 "Capturing Moments That Last Forever", sub-paragraph, "View Portfolio" ghost CTA (static)
- [x] Stats — four counters (500+, 10+, 50+, 99%) that count up from zero on scroll (island)
- [x] Portfolio — five filter pills, eight seeded cards, lightbox dialog (island)
- [x] About — "About Elena" biography, seeded photo, four awards with Award glyphs (static)
- [x] Services — "Services & Packages" + three cards (icon disc, blurb, serif price, feature list, Inquire More link) (static)
- [x] Results — "Editing" badge, "The Edit Makes the Shot", two draggable before/after sliders at 50% (static chrome + 2 islands)
- [x] Testimonials — "Kind Words" + six-quote carousel with prev/next and dots (island)
- [x] FAQ — five-question accordion, none open first, aria-expanded (island)
- [x] Contact — "Let's Create Together", contact details panel, five-field form with validation and success state (island)
- [x] Footer — wordmark, blurb, three socials, Explore column, copyright, Component Dock credit (static)
- [x] Cookie consent banner + back-to-top button (islands)
- [x] Page composition — skip link, header/main/footer landmarks, title "Shutter — Photographer Portfolio Template", exactly 10 islands
- [x] Tokens — stone + amber ramps, DM Sans + Fraunces, indigo absent, class-based dark variant ship in the built CSS
- [x] Placeholder images via seeded picsum (`seed/shutter-…`), no `loading` attributes (the React reference sets none)
- [ ] No copied ColorLib assets; brand stone `#1c1917` + amber `#f59e0b` in `@theme`
