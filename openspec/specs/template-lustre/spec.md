# Template: Lustre (Hair Salon)

## Purpose

Lustre is a single-page hair-salon template in the `free-astro-templates`
monorepo. It is an Astro recreation of the ColorLib "Vogue" design (see
TEMPLATES.md, line 235), built under the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript, with React islands only where the
design needs behaviour.

The original is a dark-photo, gold-accent salon page: a fixed transparent
header over a full-screen hero slider, a parallax services band with six
amber cards, a parallax testimonials band with a white quote card, and a
parallax "Get in touch" footer with contact info, social marks and a
comment form. Lustre recreates that structure section-for-section with
matching layout, copy, colors, typography and responsive behaviour (no
source assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Vogue" — free hair salon single-page template
  (source: https://colorlib.com/wp/template/vogue/). New name: **lustre**
  (the salon's shine — the assigned name in the React pipeline), per the
  monorepo naming mandate (never reuse the ColorLib source name).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/lustre` — ported section-for-section (layout,
  copy, colors, fonts, responsive behaviour); its tests document the
  expected behaviour and were ported to the island/static split below.
- **Secondary reference:** live preview
  `https://preview.colorlib.com/theme/vogue/` + the TEMPLATES.md screenshot
  (`vogue-free-template.jpg`): fixed transparent header over a full-screen
  photo hero, gold accents on dark photo bands, sharp-corner gold buttons.
- **Section order (1:1 with the React reference):**
  1. Navbar (island, `client:load`, `fixed inset-x-0 top-0 z-50`,
     transparent over the hero and `bg-black/85` once scrolled past 40px):
     "Lustre **hair**" wordmark (`hair` in `#ffae00`) → `#home`, five links
     (Home / About Us / Services / Articles / Contact, `hidden lg:flex`),
     a "Book an Appointment" gold button (`hidden sm:inline-block`), a
     dark/light toggle (Moon ↔ Sun, no persistence) and an `lg:hidden`
     hamburger that opens a stacked mobile drawer (Book button inside it
     too, closing the drawer first). The reference persists nothing —
     every load starts light (a quirk kept).
  2. Hero (`#home`, `min-h-screen` photo band, seeded
     `lustre-hero/1920/1080` under `bg-black/40`): kicker "Our best
     offers" in `#ffbb00`, h1 "The hair that you **dream**" (`dream` in
     `#ffae00`), blind-text copy, a gold underlined "View our offers"
     link → `#services`, a centered "Scroll Down" mouse indicator, a
     bottom-right slide counter (`01.` + progress bar) and round
     prev/next chevrons — index-based slider, wraps at both ends, three
     identical slides (the source's own shape, kept).
  3. Services (`#services`, seeded `lustre-services/1920/900` under
     `bg-black/60`): "Our Services" h2 + subtext over a 3-column grid of
     six `#ffae00` cards (icon in a white/20 circle, title, text) — Hair
     Dressing (scissors), Ombre Hair (palette), Hair Coloring (droplets),
     Treatments (sparkles), Cutting & Trimming (slice), Keratin
     Straightening (wand). Cards invert to `bg-gray-900` with a gold
     title and white text on hover (CSS only — static band).
  4. Testimonials (island, `client:load`, seeded
     `lustre-testimonials/1920/800` under `bg-black/60`): "Testimonials"
     h2 + subtext over a white card (`dark:bg-gray-900`) whose author
     photo (53px circle) overlaps the top edge, a gold Quote glyph, gold
     title, quoted copy and gold author line "Jessica Smith, Client" —
     index-based carousel of three, wraps; round prev/next chevrons and a
     gold "load more" button below (the reference wires no behaviour to
     it — kept as a plain button).
  5. Footer (`#contact`, seeded `lustre-footer/1920/900` under
     `bg-black/70`): "Get in touch" h2 + subtext over two columns —
     Contact Info (map-pin / phone / mail rows: 203 Fake St. Mountain
     View, San Francisco, California, USA · +2 392 3929 210 ·
     info@yourdomain.com) plus six circular social marks (Pinterest,
     Facebook, Twitter, Dribbble, Behance, LinkedIn), and "Leave a
     comment" — a Name / E-mail / Subject / Message form whose submit
     swaps it for a `role="status"` confirmation (island). Then a
     copyright bar over `border-white/10` and the Component Dock credit
     line.
  6. Appointment panel (island, `client:load`, closed in the static
     export): opened by either "Book an Appointment" button via a
     `lustre:book` window `CustomEvent`; a right-side
     `role="dialog" aria-modal="true"` sheet over a `bg-black/50`
     backdrop with Full Name / Email Address / Phone Number / Desired
     Date / Select Service fields, a gold "Send Request" submit that
     swaps to a `role="status"` confirmation, an X close control, and a
     confirmation reset every time the panel reopens (the reference's
     render-adjust quirk, kept).
- **Anchor quirk kept:** the navbar links `#about` and `#articles` —
  sections with those ids do not exist in the design (the reference's
  own shape).
- **Photos:** seeded `picsum.photos` placeholders (`lustre-*` seeds) —
  never a copied asset.

### Tokens (measured from the React recreation's stylesheet, which
### re-declared them from the reference sheet)

| token       | value     | used for                                          |
| ----------- | --------- | ------------------------------------------------- |
| gold-500    | `#ffae00` | primary gold (buttons, cards, links, author line) |
| gold-400    | `#ffbb00` | brighter gold (hover, kicker, active states)      |
| gold-300    | `#ffc84d` | light gold accent                                 |
| gold-600    | `#e69c00` | deep gold accent                                  |
| ink         | `#1a1a1a` | dark copy, headings on light cards                |
| ink-soft    | `#2a2a2a` | button text on gold                               |
| smoke       | `#767271` | muted labels                                      |

Type: **Montserrat** (400;500;600;700;800) via ONE Google Fonts link — a
single family for body + headings. Shapes: sharp corners (no radius) on
every gold button, full-screen photo bands with dark overlays,
white/30 input underlines on the dark footer. Class-based dark mode
(`@custom-variant dark`) — the toggle flips `.dark` on `<html>`; the
reference persists nothing, so the toggle starts from `false` on every
load (a quirk kept).

### Architecture (Astro-specific)

- Static `.astro` sections (zero JS): Services and Footer — the
  reference wires no behaviour to the six cards, the contact rows, the
  social marks or the copyright (the card inversion and link hovers are
  CSS).
- React islands (5), all mounted `client:load` from `index.astro`:
  - **Navbar** — dark toggle (`useEffect` toggling `.dark` on `<html>`,
    cleanup on unmount; no persistence), the scroll listener that swaps
    `bg-transparent` → `bg-black/85` past 40px, the mobile drawer, and
    the two Book buttons, which publish `lustre:book` on `window`.
  - **Hero** — index-based slider (prev/next, counter, progress bar).
  - **Testimonials** — index-based carousel with wrap-around.
  - **CommentForm** — the footer comment form's submit → `role="status"`
    success swap (mounted inside `Footer.astro`).
  - **AppointmentPanel** — subscribes to `lustre:book` on mount, renders
    nothing while closed, and owns the dialog form's submit/reset.
    All five are `client:load` (not `client:visible`) on purpose: the
    `lustre:book` event can only fire from an already-hydrated navbar
    button, and the panel must be listening before any click — a
    below-the-fold `client:visible` panel could miss the event and
    silently drop the booking.
- Cross-island state is the ONLY wiring between islands: `Navbar` and
  `AppointmentPanel` never import each other; the event name lives in
  `src/components/events.ts` (a one-line constant, unit-tested with the
  panel).
- Icon geometry lives in `glyphs.ts` (extracted from the reference repo's
  lucide-react v1.48.0 modules — moon, sun, menu, x, chevrons, mouse,
  quote for the islands; scissors, palette, droplets, sparkles, slice,
  wand, map-pin, phone, mail for the static bands), rendered by
  `Glyph.tsx` in islands and `Icon.astro` in static sections (paths,
  circles and rects; the mouse and mail bodies are real rect geometry).
  Social marks are fill paths in `SocialLinks.astro`. No icon package
  ships.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Lustre" (wordmark + gold "hair" tagline), the page navigation, a
"Book an Appointment" button, and a dark-mode toggle.

#### Scenario: Navbar content

- **GIVEN** the Lustre page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Lustre" with a "hair"
  tagline in gold linking to `#home`
- **AND** the navbar SHALL show navigation links for Home, About Us,
  Services, Articles and Contact
- **AND** the navbar SHALL show a "Book an Appointment" button
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Navbar darkens on scroll

- **GIVEN** the page is rendered at the top of the hero
- **WHEN** the user scrolls past 40px
- **THEN** the header SHALL switch from `bg-transparent` to
  `bg-black/85`
- **AND** scrolling back to the top SHALL restore `bg-transparent`

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode (Moon ↔ Sun, with
  matching aria-labels)
- **AND** unmounting the island SHALL remove the `dark` class
- **AND** the preference SHALL NOT persist across loads (the reference
  ships no storage read)

### Requirement: Mobile menu

The system SHALL show a hamburger button on screens below `lg` that
opens a stacked drawer with the same navigation links and a Book
button.

#### Scenario: Open and close the mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user presses the hamburger button
- **THEN** a "Mobile navigation" drawer SHALL open listing Home, About
  Us, Services, Articles and Contact
- **AND** `aria-expanded` SHALL reflect the open state
- **WHEN** the user follows a link in the drawer
- **THEN** the drawer SHALL close

#### Scenario: Book from the drawer

- **GIVEN** the mobile drawer is open
- **WHEN** the user presses the drawer's "Book an Appointment" button
- **THEN** the drawer SHALL close
- **AND** a `lustre:book` `CustomEvent` SHALL be dispatched on `window`

### Requirement: Appointment booking panel

The system SHALL open a right-side panel with an appointment form when
either "Book an Appointment" button is activated.

#### Scenario: Open appointment panel

- **GIVEN** the page is rendered
- **WHEN** the user clicks "Book an Appointment" in the navbar (or the
  mobile drawer)
- **THEN** a `lustre:book` `CustomEvent` SHALL be dispatched on `window`
- **AND** a right-side panel SHALL appear with fields for Full Name,
  Email Address, Phone Number and Desired Date
- **AND** the panel SHALL offer a "Select Service" dropdown
- **AND** the panel SHALL show a submit button
- **AND** the panel SHALL be a `role="dialog"` with
  `aria-modal="true"` over a backdrop

#### Scenario: Close appointment panel

- **GIVEN** the appointment panel is open
- **WHEN** the user clicks the close control or the backdrop
- **THEN** the panel SHALL close

#### Scenario: Submit and reset

- **GIVEN** the appointment panel is open
- **WHEN** the user fills every required field and presses "Send
  Request"
- **THEN** the form SHALL be replaced by a `role="status"` confirmation
  "Thank you! Your appointment request has been sent."
- **WHEN** the panel is closed and reopened
- **THEN** the confirmation SHALL reset and the form SHALL show again

### Requirement: Hero slider

The system SHALL render a full-screen hero slider with a headline, copy,
a call-to-action link, a scroll-down indicator and slide progress.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the kicker "Our best offers"
- **AND** it SHALL show a level-1 heading "The hair that you dream" with
  the word "dream" highlighted in gold
- **AND** it SHALL show a paragraph of supporting copy
- **AND** it SHALL show a "View our offers" link in gold → `#services`

#### Scenario: Hero scroll indicator and progress

- **GIVEN** the hero is displayed
- **WHEN** the user inspects the hero
- **THEN** it SHALL show a centered "Scroll Down" indicator with a mouse
  glyph
- **AND** it SHALL show a slide counter (`01.`) and a progress bar

#### Scenario: Hero slide navigation

- **GIVEN** the hero is displayed on slide 1 of 3
- **WHEN** the user presses "Next slide" three times
- **THEN** the counter SHALL read 02., 03., then wrap to 01.
- **WHEN** the user presses "Previous slide" from slide 1
- **THEN** the counter SHALL wrap to 03.

### Requirement: Services section

The system SHALL render a services section with a heading and six
service cards, each with an icon, a title and a description.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services" with supporting copy
- **AND** it SHALL list service cards for Hair Dressing, Ombre Hair,
  Hair Coloring, Treatments, Cutting & Trimming and Keratin
  Straightening
- **AND** each card SHALL show an icon, a title and a description

#### Scenario: Service card hover state

- **GIVEN** a service card is displayed
- **WHEN** the user hovers over it
- **THEN** the card SHALL invert to a dark background with a gold title
  and white text

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading, a
carousel of testimonial cards (photo, title, quote, author) and a "load
more" button.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Testimonials" with supporting copy
- **AND** it SHALL show at least one testimonial card with an author
  photo, a title, a quote and an author line "Jessica Smith, Client"
- **AND** it SHALL show a "load more" button below the carousel

#### Scenario: Testimonial navigation

- **GIVEN** the testimonials carousel shows testimonial 1 of 3
- **WHEN** the user activates the next control
- **THEN** the displayed card SHALL change to testimonial 2
- **AND** the previous control SHALL show the previous testimonial,
  wrapping around at both ends

### Requirement: Footer

The system SHALL render a footer with a "Get in touch" heading, contact
info and social icons, a comment form, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the heading "Get in touch" with supporting copy
- **AND** it SHALL show contact info rows for address, phone and email
- **AND** it SHALL show circular social buttons (Pinterest, Facebook,
  Twitter, Dribbble, Behance, LinkedIn)
- **AND** it SHALL show a "Leave a comment" form with Name, E-mail,
  Subject and Message fields and a "send message" submit button
- **AND** it SHALL show a copyright line in the bottom bar

#### Scenario: Comment form submission

- **GIVEN** the comment form is displayed
- **WHEN** the user fills every field and presses "send message"
- **THEN** the form SHALL be replaced by a `role="status"` confirmation
  "Thank you! Your message has been sent."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Lustre page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  the Hero, Services and Testimonials in the main landmark, and the
  Footer in the contentinfo landmark
- **AND** the document title SHALL be "Lustre — Hair Salon Template"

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
under `apps/lustre/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit; where the source paints its own credit
line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/lustre/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Responsive behavior

The system SHALL remain usable from 320px to 1440px: the hero text SHALL
scale down, the services grid SHALL collapse (3 → 2 → 1), the footer
columns SHALL collapse (2 → 1), the navbar links and Book button SHALL
hide below `lg`/`sm` in favour of the hamburger, and no section SHALL
overflow horizontally.

#### Scenario: Narrow viewport

- **GIVEN** a 375px-wide viewport
- **WHEN** the page is rendered
- **THEN** the navbar links and desktop Book button SHALL be hidden and
  the hamburger SHALL be visible
- **AND** the services grid SHALL be a single column

### Requirement: Coverage of interactive code

All React island code and shared modules SHALL be covered 100% by tests;
`.astro` files (which the coverage provider cannot instrument) SHALL be
verified by `npx astro check` and by a build-output test asserting the
exported HTML.

#### Scenario: Measured coverage

- **GIVEN** `npx vitest run apps/lustre/src --coverage.include='apps/lustre/src/**'`
- **WHEN** the scoped run completes
- **THEN** statements, branches, functions and lines SHALL each report
  100% with no files missing coverage
- **AND** the build-output test SHALL assert the sections, copy, the
  five SSR-default islands and the Component Dock footer link in
  `dist/index.html`

## Verification checklist

- [ ] Spec written and validated before any implementation
- [ ] Tests written before implementation (one `describe` per island/unit)
- [ ] 100% lines/functions/branches/statements for `apps/lustre`
- [ ] `npx astro check` 0 errors / 0 warnings / 0 hints and `npx eslint .`
      clean
- [ ] Static build output carries all sections in order and exactly five
      SSR-default islands
- [ ] Footer links Component Dock, no source-site strings in the app
