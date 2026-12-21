# Template: Roamly (Travel Agency Template)

## Purpose

Roamly is a single-page travel agency landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Wanderlust" website template design
(source: https://colorlib.com/wp/template/wanderlust/), built under a
DIFFERENT name (Roamly — evokes "roam", fitting a travel brand) per the
monorepo naming mandate (never reuse the ColorLib source name), with the
monorepo stack: Astro (static output, no server adapter) + Tailwind CSS 4 +
TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/roamly` recreates
https://colorlib.com/wp/template/wanderlust/ (ColorLib "Wanderlust" — free
travel agency website template). The primary implementation reference is the
finished React port `free-react-templates/apps/roamly`, ported
section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Wanderlust" — free travel agency website template;
  the source demo's internal brand is "Wanderlust"; the recreation brands
  itself **Roamly** instead, keeping the same section structure, content
  kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/roamly`), section-for-section — that port
  already measured the design (the React spec records that the official
  preview URL answered 404 at its prep time and that the reachable demo was
  the same design served under a Cloudflare Pages mirror, cross-checked
  against the TEMPLATES.md screenshot) and ships the working markup. The
  TEMPLATES.md screenshot (`wanderlust-template-1770211435145.jpg`) is the
  visual reference; the React reference's `@theme` recorded the palette from
  the live demo's stylesheet.
- **Section order (1:1, from the React reference):**
  1. Header (island): sticky translucent `header` (`top-0 z-50 border-b
     bg-white/80 backdrop-blur-lg`) — layered-mountain mark + "Roamly"
     wordmark → `#home`; four desktop links (`hidden lg:flex`):
     Destinations / Tours / About / Contact plus a Resources dropdown
     (button with a chevron that rotates on hover; panel `min-w-48
     rounded-xl border shadow-lg` with Travel Blog, Travel Guides, FAQ —
     all `href="#"`); right cluster: dark-mode toggle
     (`aria-label="Toggle dark mode"`, LIGHT by default — the stored value
     `'dark'` opts into dark mode, persisted under the `theme` key), the
     teal "Book Now" button (`hidden sm:inline-flex` → `#tours`), and the
     hamburger (`lg:hidden`) with the `#mobile-menu` drawer (the same four
     links + three resource links + CTA, closing on link click or Escape,
     `aria-expanded` on the button).
  2. Hero (`#home`, static + one island): full-bleed alpine-lake photo
     (`picsum.photos/seed/roamly-hero/1920/1080`) with a `bg-gray-950/60`
     overlay; left column: pill badge "Top-Rated Travel Agency 2025" with a
     map-pin icon, H1 "Discover Your Next **Adventure**" where "Adventure"
     is a `bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text
     text-transparent` span, the curated-tours blurb, two CTAs (solid teal
     "Explore Tours" + arrow / glassy "Watch Our Story" + play icon), and
     the 4-stat row (50+ Destinations, 200+ Tour Packages, 15k+ Happy
     Travelers, 98% Satisfaction Rate); below it the floating white search
     card (**island**): Destination (placeholder "Where to?" + map-pin
     icon), Check In / Check Out (`type="date"` + calendar icons),
     Travelers (select defaulting to "1 Traveler" + users icon), teal
     "Search Tours" submit; submitting without a destination shows
     "Please enter a destination" (`aria-invalid` + described-by error),
     typing clears it, a valid submit shows the `role="status"` panel
     "Thanks! We will find the perfect tours for you."
  3. Explore the World (`#destinations`, static): `bg-gray-50` band, H2 +
     sub, 6 destination cards (4:3 image with hover zoom, amber star +
     "4.9 • 24 tours" rating line, name, blurb) — Bali (4.9 · 24),
     Santorini (4.8 · 18), Machu Picchu (4.9 · 12), Tokyo (4.7 · 32),
     Maldives (4.9 · 15), Swiss Alps (4.8 · 20) — and a "View all
     destinations" link (`href="#"`).
  4. Unforgettable Experiences (`#tours`, static): eyebrow "Featured
     Tours", H2, sub; 4 tour cards (image with the country chip overlay,
     title, duration with calendar icon, star rating with review count,
     two highlight tags, "From $price" row with the strikethrough original
     where discounted, outlined teal "View" link) — Bali Cultural Journey
     $1299→$1599, Greek Island Hopping $2199→$2499, Peru Discovery $1899
     (no original), Japan Explorer $3499→$3999.
  5. Travel with Confidence (`#about`, static): `bg-gray-50` band, H2 + sub,
     6 feature cards (teal icon chip, title, description): Safe & Secure
     Travel, Expert Local Guides, Curated Experiences, Best Price
     Guarantee, Flexible Booking, 24/7 Support.
  6. What Our Travelers Say (`#testimonials`, static, wrapped in
     `Reveal.astro`): `aria-label="Traveler testimonials"`, H2 + intro,
     3 testimonial cards (5-star row with `aria-label="5 out of 5 stars"`,
     quote in curly quotes, initial avatar, name, role, "Traveled to …") —
     Sarah Mitchell (Bali), James Carter (Santorini), Elena Rodriguez
     (Machu Picchu).
  7. Ready for Your Next Adventure? (`#contact`, static): full-width photo
     (`roamly-cta` 1920×600) + `bg-gray-950/70` overlay + two
     `bg-accent-500/20 blur-3xl` glow blobs, centered H2, sub, white
     "Contact Us" button → `mailto:hello@roamly.example`.
  8. Footer (static + one island): `bg-gray-900` — brand column (mountain
     mark + "Roamly" + blurb), Destinations column (Bali / Greece / Japan /
     Peru → `#destinations`), Company column (About Us → `#about`, Our
     Team / Careers → `#`, Contact → `#contact`), Support column (intro +
     phone `(555) 123-4567` `tel:` / email `mailto:` / address rows) and
     the Travel Inspiration column whose newsletter form (**island**)
     validates the email with the reference's exact message "Please enter
     a valid email address." and, on success, replaces itself with the
     `role="status"` panel "Thanks for subscribing! Your first travel guide
     is on its way."; bottom bar "© 2026 Roamly. All rights reserved." +
     Privacy Policy / Terms of Service, then the Component Dock credit
     line.
  - Extras: skip-to-content link (first focusable element), back-to-top
    floating button (island, appears past scrollY > 300), cookie banner
    (island, `roamly-cookie-consent` — `accepted` persists across loads,
    `declined` is session-only), class-based dark mode persisted to the
    `theme` key (`'dark'`/`'light'`), scroll-reveal of the testimonials
    band (`Reveal.astro` + one bundled page script).
- **Design tokens (from the React reference's `@theme`, which recorded them
  from the live build):** brand **primary = teal** (Tailwind teal scale:
  50 `#f0fdfa` … 600 `#0d9488` buttons/logo/gradient start, 500 `#14b8a6`,
  700 `#0f766e` hover, 400 `#2dd4bf` dark-mode accents, 300 `#5eead4`,
  100 `#ccfbf1`, 900 `#134e4a`); **accent = yellow** (400 `#facc15`,
  500 `#eab308` gradient end + CTA glow blobs, 600 `#ca8a04`); rating
  stars amber `#fbbf24`/`#facc15` family; neutrals white / gray-950 …
  gray-50; font **Inter** 300–800 (one Google Fonts link); rounded shapes
  `rounded-lg`–`rounded-2xl`, section rhythm `py-20 lg:py-28`, content
  `max-w-7xl`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/roamly-<n>/<w>/<h>`; hero 1920×1080, destinations
  800×600, tours 800×600, CTA 1920×600); icons → lucide geometry extracted
  from the reference's `lucide-react` modules into `glyphs.ts`, rendered by
  `Icon.astro` (static bands) and `Glyph.tsx` (islands) — no icon package
  ships; the logo is a recreated layered-mountain SVG mark (never the
  source logo); forms validate client-side with the reference's exact
  messages (the React port validates the newsletter with a zod schema, this
  port runs the same single rule imperatively so no schema library ships
  with the island); dark mode is class-based on `document.documentElement`,
  persisted to the `theme` key as `'dark'`/`'light'`.

Roamly lives in `apps/roamly`; shared primitives come from `packages/ui`
(`Button`, `ButtonLink`, `cn` — used by the islands; the static bands
inline the equivalent markup).

## Requirements

### Requirement: Header with logo, nav, dropdown, and actions

The system SHALL render a sticky translucent header as a React island with a
logo mark + wordmark, navigation including a Resources dropdown, a Book Now
button, a dark-mode toggle, and a mobile menu.

#### Scenario: Header content

- **GIVEN** the Roamly page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the logo: a layered-mountain mark in the
  brand teal plus the wordmark "Roamly" in bold
- **AND** the header SHALL show nav links Destinations, Tours, About,
  Contact, and a Resources control
- **AND** the header SHALL show a teal "Book Now" button and a dark-mode
  toggle
- **AND** the header SHALL stay visible at the top when the page scrolls
  (sticky, translucent with backdrop blur)

#### Scenario: Resources dropdown

- **GIVEN** the header is rendered on a desktop viewport
- **WHEN** the user hovers over the Resources control
- **THEN** a dropdown SHALL open listing Travel Blog, Travel Guides, and
  FAQ
- **AND** the chevron SHALL rotate while the dropdown is hovered

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** a drawer SHALL expand listing the nav links and resource links
  plus the Book Now CTA
- **AND** the button SHALL reflect the expanded state via `aria-expanded`
- **AND** the drawer SHALL close when the user presses Escape, activates a
  nav link, a resource link, or the CTA

#### Scenario: Dark mode toggle

- **GIVEN** the header is rendered (light is the default — the exported
  document ships no `dark` class)
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode (Sun when dark, Moon
  when light)
- **AND** the choice SHALL persist across reloads under the `theme` key
  (`'dark'`/`'light'`), and a stored dark choice SHALL be restored after
  hydration without a hydration mismatch

### Requirement: Hero

The system SHALL render a full-screen hero with a background photo, dark
overlay, badge, headline with a gradient accent word, subtext, two CTAs, a
stats row, and a floating search widget.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** the hero SHALL show a full-bleed landscape photo with a dark
  overlay for text readability
- **AND** a pill badge SHALL read "Top-Rated Travel Agency 2025"
- **AND** the headline SHALL read "Discover Your Next Adventure" with
  "Adventure" rendered in a teal-to-yellow gradient (background-clip: text)
- **AND** a subtext paragraph SHALL describe expertly curated tours

#### Scenario: Hero CTAs

- **GIVEN** the hero is displayed
- **WHEN** the user views the call-to-action row
- **THEN** a primary link "Explore Tours" SHALL use the brand teal with an
  arrow icon and a hover state and target `#tours`
- **AND** a secondary link "Watch Our Story" SHALL use a translucent glass
  style with a play icon and target `#about`

#### Scenario: Hero stats

- **GIVEN** the hero is displayed
- **WHEN** the user views the stats row
- **THEN** four stats SHALL show: 50+ Destinations, 200+ Tour Packages,
  15k+ Happy Travelers, 98% Satisfaction Rate
- **AND** each stat SHALL show a large bold number with an uppercase label

#### Scenario: Search widget

- **GIVEN** the hero is displayed
- **WHEN** the user views the bottom of the hero
- **THEN** a white rounded search card SHALL float over the hero bottom
- **AND** it SHALL contain labeled fields: Destination (placeholder "Where
  to?" with a map-pin icon), Check In and Check Out (date inputs with
  calendar icons), and Travelers (select defaulting to "1 Traveler" with a
  users icon)
- **AND** a teal "Search Tours" submit button SHALL complete the row

#### Scenario: Search validation

- **GIVEN** the search widget is displayed
- **WHEN** the user submits with an empty destination
- **THEN** the form SHALL show "Please enter a destination" and mark the
  field `aria-invalid`
- **AND** typing a destination SHALL clear the error
- **AND** a valid submit SHALL show the status panel "Thanks! We will find
  the perfect tours for you."

### Requirement: Explore the World destinations grid

The system SHALL render an "Explore the World" section on a light-gray
background with a heading and a 6-card destinations grid.

#### Scenario: Destination cards

- **GIVEN** the page is rendered
- **WHEN** the destinations section is displayed
- **THEN** the heading SHALL read "Explore the World"
- **AND** six destination cards SHALL be shown in a 3-column grid: Bali
  (4.9 · 24 tours), Santorini (4.8 · 18), Machu Picchu (4.9 · 12), Tokyo
  (4.7 · 32), Maldives (4.9 · 15), Swiss Alps (4.8 · 20)
- **AND** each card SHALL show a 4:3 image, a star rating with tour count,
  the destination name, and a one-line blurb
- **AND** a "View all destinations" link SHALL appear below the grid

### Requirement: Unforgettable Experiences tours grid

The system SHALL render an "Unforgettable Experiences" section with a
"Featured Tours" eyebrow and a 4-card tours grid with pricing.

#### Scenario: Tour cards

- **GIVEN** the page is rendered
- **WHEN** the tours section is displayed
- **THEN** the section SHALL show the eyebrow "Featured Tours" and the
  heading "Unforgettable Experiences"
- **AND** four tour cards SHALL be shown: Bali Cultural Journey (7 days,
  4.9 (128), $1299 → ~~$1599~~), Greek Island Hopping (10 days, 4.8 (96),
  $2199 → ~~$2499~~), Peru Discovery (8 days, 4.9 (74), $1899), Japan
  Explorer (12 days, 4.7 (156), $3499 → ~~$3999~~)
- **AND** each card SHALL show an image with a country chip, title,
  duration, star rating with review count, two highlight tags, a price row
  with a strikethrough original price where discounted, and a "View" link

### Requirement: Travel with Confidence features

The system SHALL render a "Travel with Confidence" section with six feature
cards (icon, title, description).

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** six features SHALL be shown with icons: Safe & Secure Travel,
  Expert Local Guides, Curated Experiences, Best Price Guarantee, Flexible
  Booking, and 24/7 Support
- **AND** each feature SHALL include the supporting description from the
  reference (e.g. insurance + 24/7 emergency support; free cancellation up
  to 30 days before departure)

### Requirement: What Our Travelers Say testimonials

The system SHALL render a testimonials section with a heading, an intro
line, and three testimonial cards, wrapped in the scroll-reveal.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** the heading SHALL read "What Our Travelers Say"
- **AND** each testimonial card SHALL show a 5-star row with
  `aria-label="5 out of 5 stars"`, a quote in curly quotes, an avatar with
  the person's initial, a name, a role, and a "Traveled to <destination>"
  line
- **AND** the first card SHALL feature Sarah Mitchell — Adventure Traveler
  — Traveled to Bali, Indonesia

#### Scenario: Scroll reveal

- **GIVEN** the page is rendered
- **WHEN** the exported HTML is inspected before any script runs
- **THEN** the testimonials band SHALL ship inside a `data-reveal` wrapper
  that starts `translate-y-6 opacity-0`
- **AND** the page's bundled reveal script SHALL fade it in on first
  intersection (and reveal immediately when IntersectionObserver is
  unavailable)

### Requirement: Ready for Your Next Adventure CTA

The system SHALL render a full-width photo CTA section with centered
content and a Contact Us button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** the section SHALL show a background photo with a dark overlay
  and subtle brand-colored glow accents
- **AND** the heading SHALL read "Ready for Your Next Adventure?"
- **AND** a "Contact Us" link SHALL use a white background with brand-teal
  text and a `mailto:` target

### Requirement: Footer

The system SHALL render a dark footer with a brand column, link columns, a
newsletter island, and a bottom bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL show the brand column (logo + "Roamly" +
  blurb)
- **AND** a Destinations column SHALL link Bali, Greece, Japan, and Peru
- **AND** a Company column SHALL link About Us, Our Team, Careers, and
  Contact
- **AND** a Support column SHALL show the support intro text plus phone,
  email, and address rows
- **AND** a Travel Inspiration column SHALL contain the newsletter island
  with an email input ("Enter your email") and a Subscribe button
- **AND** the bottom bar SHALL read "© 2026 Roamly. All rights reserved."
  with Privacy Policy and Terms of Service links

#### Scenario: Newsletter submit

- **GIVEN** the footer newsletter is rendered
- **WHEN** the user submits an invalid email
- **THEN** the form SHALL show the inline error "Please enter a valid
  email address." and no success message SHALL appear
- **AND** when the user submits a valid email, the inline success message
  SHALL replace the form

### Requirement: Accessibility and page composition

The system SHALL render a single-page composition with standard
accessibility features.

#### Scenario: Skip link and landmarks

- **GIVEN** the Roamly page is rendered
- **WHEN** the page loads
- **THEN** a "Skip to content" link SHALL be the first focusable element
  and target `#main`
- **AND** the page SHALL compose the header in the banner landmark, all
  sections in the main landmark, and the footer in the contentinfo landmark

#### Scenario: Back to top

- **GIVEN** the page is scrolled down past 300px
- **WHEN** the user presses the back-to-top button
- **THEN** the page SHALL scroll to the top smoothly

#### Scenario: Full page render

- **GIVEN** the Roamly page is rendered
- **WHEN** the page loads
- **THEN** the document title SHALL be "Roamly — Travel Agency"
- **AND** sections SHALL render in the exact order: Header → Hero →
  Explore the World → Unforgettable Experiences → Travel with Confidence →
  What Our Travelers Say → Ready for Your Next Adventure? → Footer

#### Scenario: Cookie banner

- **GIVEN** the page is rendered without a stored "accepted" choice
- **WHEN** the user presses "Accept All" or "Decline"
- **THEN** the banner SHALL dismiss and the choice SHALL be stored under
  `roamly-cookie-consent`
- **AND** a stored "accepted" choice SHALL keep the banner hidden on the
  next load (a "declined" choice hides it for the session only)

### Requirement: Static bands verified through the build output

Because `.astro` files cannot be instrumented by the coverage tool, the
static bands SHALL be verified by `npx astro check` plus a build-output
test that asserts the exported `dist/index.html` contains the required
sections, their copy, the island inventory and the Component Dock footer
link (see `docs/verification.md`).

#### Scenario: Build output

- **GIVEN** `npm run build` has produced `apps/roamly/dist/`
- **WHEN** `apps/roamly/src/build-output.test.ts` runs against the exported
  HTML
- **THEN** it SHALL assert the section order, headings, island count,
  seeded photos, anchors, light-first document, tokens in the built
  stylesheet and the Component Dock credit

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule 5). The credit is chrome, not source content:
it SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/roamly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/roamly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npx openspec validate --specs` passes for `template-roamly`
- [ ] Spec committed before the first test execution and the first build
      (section/island source may be drafted in the same authoring pass —
      disclose in the run report)
- [ ] TDD: island tests written per component, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [ ] `npx astro check` clean, `npx eslint .` 0 errors, `npx vitest run`
      green with 100% coverage thresholds, `npm run build` produces
      `apps/roamly/dist/`
- [ ] Fidelity: section order 1:1 with the React reference; brand tokens
      (primary teal scale, accent yellow 400–600, Inter 300–800,
      `rounded-lg`–`rounded-2xl` shapes, `aspect-[4/3]` destination images)
      in `@theme static`
- [ ] Images are seeded picsum placeholders (never copied assets); icons
      are lucide geometry in `glyphs.ts` (no icon package ships)
- [ ] FIVE `client:load` islands (Navbar, SearchWidget, Newsletter,
      CookieConsent, BackToTop); Hero, Destinations, Tours, Features,
      Testimonials, CtaSection and Footer are static `.astro`
- [ ] Light-first document (no `dark` class in the exported HTML) +
      class-based `dark:` variants + the prevent-flash inline script; the
      toggle persists the `theme` key as `'dark'`/`'light'`
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR