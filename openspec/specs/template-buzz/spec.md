# Template: Buzz (Barber Shop Landing)

## Purpose

Buzz is a single-page barber-shop landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Br" design (source: https://colorlib.com/wp/template/br/), built under a
DIFFERENT name (Buzz — the barber theme; the React reference already renamed
it) per the monorepo naming mandate (never reuse the ColorLib source name),
with the monorepo stack: Astro (static output, no server adapter) + Tailwind
CSS 4 + TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/buzz` recreates https://colorlib.com/wp/template/br/
(ColorLib "Br" — free barber shop website template). The primary
implementation reference is the finished React port
`free-react-templates/apps/buzz`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Br" — barber shop website template; the demo's
  brand is "Buzz" (the React reference renamed it), keeping the same section
  structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/buzz`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (orange-red `#eb592d` accents on
  warm light `#fdf9f6` paper sections, near-black footer `#0d0e0f`, ink
  headings `#222222`, mist body text `#777777`, measured from the reference
  stylesheet) and the type choice (**"Yeseva One" serif for display +
  "Lato" for body** via one Google Fonts link). The TEMPLATES.md screenshot
  (`br-free-template.jpg`) is the visual reference.
- **Photography:** the reference authors ALL photography as plain `<img>`
  elements — hero 1920×1080 (`seed/buzz-hero`), about split 640×720
  (`seed/buzz-about`), testimonial band 1920×900 (`seed/buzz-testimonial`)
  — **3 `picsum.photos` seeded URLs total, 3 `<img>` elements, zero CSS
  `background-image` bands, no local assets, no `astro:assets` pipeline.**
  The hero and about photos carry authored alt text, the decorative
  testimonial band photo carries `alt=""`, and no `loading` attribute (the
  reference authors none).
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): `sticky top-0 z-50` white bar — "Buzz" wordmark with
     the brand dot (`font-display text-xl font-bold uppercase
tracking-widest text-ink`) → `#home`, seven desktop links
     (`hidden lg:flex`): Home → `#home`, About → `#about`, Services →
     `#services`, Pricing → `#pricing`, Barbers → `#barbers`, Testimonial →
     `#testimonial`, Contact → `#contact`; the shared ui ButtonLink
     "Appointment" pill (size `sm`, ghost-white over the brand border,
     `hidden lg:inline-flex`) → `#appointment`; a TEXT dark-mode toggle
     button showing `☾` / `☀` with `aria-label="Toggle dark mode"` (LIGHT by
     default — the reference persists NOTHING, it only toggles the `.dark`
     class on `<html>`); and the `lg:hidden` hamburger (`aria-label` "Open
     menu" / "Close menu", `aria-expanded` reflecting state, Menu ↔ X glyph)
     opening a drawer nav (`aria-label="Mobile"`) whose links close it — no
     X button inside the drawer and no Escape handler in the reference.
  2. Hero (`#home`, static band): `relative min-h-screen` photo hero —
     seeded 1920×1080 under `bg-black/60`, the level-1 headline "Modern
     barber shop in center of the city", the lorem blurb, and the
     white/brand-border "Appointment" pill (shared ui ButtonLink primary,
     `rounded-none px-10 uppercase tracking-[0.2em]`, computed with the
     repo's own `cn()`) → `#appointment`.
  3. About (`#about`, static): `bg-paper` two-column split — left the
     seeded 640×720 photo (`aspect-[8/9] rounded-md`) with the overhanging
     `border-4 border-brand/40 bg-white` square at `-bottom-4 -left-4`
     (decorative, `aria-hidden`); right the display h2 "About Us", two
     paragraphs, and the `border-l-4 border-brand` opening-hours strip
     (Clock glyph + "Opening Hour: 10:00 am - 10:00 pm").
  4. Services (`#services`, static): white band — centered display h2 "Our
     Services" (uppercase) + blurb, then THREE `bg-paper` cards (Smooth
     Shave / Scissors · Beard Triming / Ruler · Haircut Styles / Sparkles),
     each with the glyph in an `bg-brand/10` roundel, the display h3 title
     and the blurb.
  5. Pricing (`#pricing`, ISLAND): `bg-paper` band — centered display h2
     "Our Pricing" (uppercase) + blurb, a `role="tablist"` strip of SIX
     identical "Hair Styling" tabs (`hair-styling-1` … `hair-styling-6`,
     `aria-selected` reflecting state, `aria-controls="pricing-panel"`), the
     `role="tabpanel"` (labelled by the active tab) with THREE price rows —
     Hair Cut / Hair Style / Shaving, `$8` each, blurb, the dashed flex
     spacer and the display price. The tab switching is real behaviour —
     the whole section ships as one island (the reference implements it
     with `useState`).
  6. Barbers (`#barbers`, static): white band — centered display h2
     "Barber" (uppercase) + blurb, then THREE `bg-paper` cards (Jhon Smith /
     JS · Jems Smith / JS · Thomas J Watson / TW) each with the
     `from-brand to-brand-light` gradient initials disc, the display h3
     name and the brand "Junior Barber" role line.
  7. Testimonials (`#testimonial`, static): photo band — seeded 1920×900
     under `bg-black/70`, the display h2 "Testimonial" (uppercase), five
     `fill-current` Star glyphs in the `aria-label="5 out of 5 stars"` row
     (`text-brand-light`), the display blockquote, and the brand line
     "Watson, web developer".
  8. Appointment (`#appointment`, ISLAND): `bg-paper` band — display h2
     "Make an Appointment" (uppercase) + the blurb, and a `bg-white` card
     form: "Your name" (required, controlled) + "Your email" (required)
     inputs and the brand "Send message" submit. On submit the reference
     calls `preventDefault()` and swaps the whole band to the confirmation
     view (same h2 + `role="status"` "Thanks, {name}! Your request has been
     received — we will get back to you soon.") — the whole section ships as
     one island.
  9. Footer (`#contact`, static + ONE island): `bg-[#0d0e0f]` four-column
     grid — brand (Scissors tile in `bg-brand` + "Buzz." wordmark →
     `#home`, blurb, Clock + "10:00 am - 10:00 pm"), **Information** (Home
     / About / Services / Pricing / Contact), **Services** (Smooth Shave /
     Beard Triming / Haircut Styles → `#services`), **Newsletter** (the
     island: blurb + `required` email input + "Send" button; on submit the
     reference swaps the form for the `role="status"` "Thank you for
     subscribing!") and the **Follow Us** roundels (GitHub · X · LinkedIn
     with the reference's INLINE brand paths → `#contact`, aria-labelled).
     Then the bottom bar "Copyright © [year] All rights reserved | Buzz"
     (year resolved at build time, exactly as the reference resolves it at
     render time) and the credit "More templates at Component Dock" linking
     `https://www.componentdock.com/`.
- **Design tokens:** `@theme static` — brand orange-red `#eb592d` /
  `--color-brand-dark` `#c94a24` / `--color-brand-light` `#f4815e`, paper
  `#fdf9f6`, ink `#222222`, mist `#777777`, plus the
  `--color-primary-50…900` orange scale so the shared ui Button/ButtonLink
  `primary` variant resolves to the brand; **Yeseva One fills
  `--font-display` and Lato fills `--font-sans`** in one Google Fonts link
  (`Yeseva+One&family=Lato:wght@400;700`), and
  `html { scroll-behavior: smooth }` in the base layer. Class-based dark
  variant (`@custom-variant dark (&:where(.dark, .dark *))`) because the
  design is LIGHT-first and the Navbar island toggles the class.
- **Icons:** 7 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: Menu / X (navbar island),
  Clock (about strip + footer hours), Scissors (services card + footer
  tile), Ruler / Sparkles (services cards), Star (testimonial stars). The
  Clock, Scissors and Sparkles circles ship through the `circles` branch of
  `Icon.astro` / `Glyph.tsx`; no rect-carrying glyph exists in this design
  (the `rects` branch is covered by the Glyph suite with a literal
  geometry, disclosed in the test). No icon package ships; the three social
  marks are the reference's inline brand paths.
- **Interactivity split:** exactly FOUR React islands — `Navbar` (dark
  flip + drawer + appointment CTA), `Pricing` (the `#pricing` tab UI),
  `Appointment` (the `#appointment` form + confirmation swap) and
  `NewsletterForm` (footer subscribe + thank-you swap). Hero, About,
  Services, Barbers, Testimonials and the Footer shell are static `.astro`:
  the reference wires no behaviour to any of them (the card hovers are
  CSS), so islanding them would ship JS the design does not need.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name "Buzz",
seven section links, an Appointment call-to-action, a dark-mode toggle
button, and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Buzz page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Buzz" with a "Home" link pointing to `#home`
- **AND** the navbar SHALL show links to About (`#about`), Services (`#services`), Pricing (`#pricing`), Barbers (`#barbers`), Testimonial (`#testimonial`) and Contact (`#contact`)
- **AND** the navbar SHALL show an "Appointment" link pointing to `#appointment`
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the preference SHALL NOT be persisted (the reference stores
  nothing — no localStorage, no head theme script)

#### Scenario: Mobile drawer

- **GIVEN** the navbar is rendered at any width
- **WHEN** the hamburger button is pressed
- **THEN** a drawer navigation labelled "Mobile" SHALL open below the bar
- **AND** activating any drawer link SHALL close it

### Requirement: Photo hero

The system SHALL render a full-screen photo hero with the level-1 headline
"Modern barber shop in center of the city", a blurb, and an "Appointment"
button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show exactly one level-1 headline "Modern barber shop in center of the city"
- **AND** it SHALL show an "Appointment" button linking to `#appointment`
- **AND** it SHALL show the seeded hero photo under a `bg-black/60` scrim

### Requirement: About split

The system SHALL render an about section with a heading, two paragraphs, an
opening-hours strip, and a photo with an overhanging decorative square.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "About Us"
- **AND** it SHALL show the opening hours "10:00 am - 10:00 pm" beside a Clock glyph
- **AND** it SHALL show the seeded 640×720 photo with the brand-bordered overhanging square

### Requirement: Services

The system SHALL render a services section with three icon cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL show exactly three cards: Smooth Shave, Beard Triming and Haircut Styles
- **AND** each card SHALL carry its glyph (Scissors, Ruler, Sparkles) in a brand-tinted roundel

### Requirement: Tabbed pricing

The system SHALL render a pricing section with six category tabs and three
price rows; selecting a tab SHALL move the selection.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Our Pricing"
- **AND** it SHALL show a tablist of six tabs labelled "Hair Styling" with the first selected
- **AND** it SHALL show three price rows — Hair Cut, Hair Style and Shaving — each priced `$8`

#### Scenario: Tab switching

- **GIVEN** the pricing section is rendered with the first tab selected
- **WHEN** another tab is chosen
- **THEN** the selection SHALL move to that tab (`aria-selected` reflects it)
- **AND** the panel SHALL be labelled by the active tab

### Requirement: Barbers

The system SHALL render a team section with three barber cards.

#### Scenario: Barbers content

- **GIVEN** the page is rendered
- **WHEN** the barbers section is displayed
- **THEN** it SHALL show the heading "Barber"
- **AND** it SHALL show exactly three cards: Jhon Smith, Jems Smith and Thomas J Watson
- **AND** each card SHALL show a gradient initials disc and the role "Junior Barber"

### Requirement: Testimonials

The system SHALL render a testimonial photo band with a star rating, a
blockquote and an attribution.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonial band is displayed
- **THEN** it SHALL show the heading "Testimonial"
- **AND** it SHALL show five stars in a row labelled "5 out of 5 stars"
- **AND** it SHALL show the attribution "Watson, web developer"

### Requirement: Appointment form

The system SHALL render an appointment section with a name/email form; a
valid submit SHALL swap the band to a confirmation naming the visitor.

#### Scenario: Form view

- **GIVEN** the page is rendered
- **WHEN** the appointment section is displayed
- **THEN** it SHALL show the heading "Make an Appointment" and the commissions blurb
- **AND** it SHALL show "Your name" and "Your email" required inputs and a "Send message" submit

#### Scenario: Confirmation view

- **GIVEN** the appointment form is filled in and submitted
- **WHEN** the form is submitted
- **THEN** the submit SHALL be prevented (no navigation)
- **AND** the band SHALL show `role="status"` text "Thanks, {name}! Your request has been received"
- **AND** the form SHALL no longer be shown

### Requirement: Footer

The system SHALL render a dark footer with brand, Information, Services and
Newsletter columns, social roundels, a copyright bar and the Component Dock
credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL carry `id="contact"` and the "Buzz." brand link to `#home`
- **AND** it SHALL show the Information and Services link columns and the working hours "10:00 am - 10:00 pm"
- **AND** it SHALL show three aria-labelled social roundels (GitHub, X, LinkedIn) linking to `#contact`
- **AND** it SHALL show "Copyright © {year} All rights reserved | Buzz" (year resolved at build time)

### Requirement: Newsletter island

The system SHALL render the footer newsletter as an island: a required
email input and a Subscribe button whose submit is handled client-side.

#### Scenario: Newsletter submit

- **GIVEN** the footer newsletter is rendered
- **WHEN** an email is entered and the form is submitted
- **THEN** the submit SHALL be prevented (no navigation)
- **AND** the form SHALL be replaced by `role="status"` text "Thank you for subscribing!"

### Requirement: Page composition

The system SHALL export a single static document with the template title,
the reference section ids in order, and the reference landmark structure.

#### Scenario: Document

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** its title SHALL be "Buzz — Barber Shop Template"
- **AND** it SHALL carry `lang="en"`, one header, one main and one footer
- **AND** the seven section ids SHALL appear in document order: home, about, services, pricing, barbers, testimonial, appointment — with `#contact` on the footer

#### Scenario: Islands

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly four `client="load"` islands (Navbar, Pricing, Appointment, NewsletterForm)
- **AND** no other component SHALL ship client JavaScript

### Requirement: Photography

The system SHALL author all photography as seeded picsum.photos images with
authored alt text — no copied assets and no local asset pipeline.

#### Scenario: Seeded photos

- **GIVEN** the built page
- **WHEN** the image references are inspected
- **THEN** there SHALL be exactly three `picsum.photos/seed/buzz-*` references (hero, about, testimonial)
- **AND** no local `src="/..."` assets, no CSS `background-image` bands and no `loading` attribute SHALL ship

### Requirement: Design tokens

The system SHALL declare the reference palette and fonts as Tailwind 4
`@theme static` tokens.

#### Scenario: Tokens

- **GIVEN** the built stylesheet
- **WHEN** it is inspected
- **THEN** it SHALL carry brand `#eb592d` / dark `#c94a24` / light `#f4815e`, paper `#fdf9f6`, ink `#222222`, mist `#777777`
- **AND** `--font-display` SHALL be Yeseva One and `--font-sans` SHALL be Lato
- **AND** the class-based `dark` variant SHALL be compiled in

### Requirement: Icons

The system SHALL render icons as inline SVG geometries extracted from the
reference's lucide-react modules — no icon package ships.

#### Scenario: Geometry

- **GIVEN** the app source
- **WHEN** the glyph set is inspected
- **THEN** `glyphs.ts` SHALL hold Menu, X, Clock, Scissors, Ruler, Sparkles and Star geometries
- **AND** no icon package SHALL appear in the app's package.json
- **AND** the three social marks SHALL be the reference's inline brand paths

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/buzz/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/buzz/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar shows the site name "Buzz", a Home link to `#home`, the six other section links, the Appointment CTA and a dark-mode toggle
- [x] Dark mode toggle — toggles `.dark` on the document root and persists nothing
- [x] Mobile drawer — opens on hamburger press, labelled "Mobile", closes on link activation
- [x] Photo hero — level-1 headline "Modern barber shop in center of the city", "Appointment" → `#appointment`, seeded photo under `bg-black/60`
- [x] About split — heading "About Us", two paragraphs, opening-hours strip with the Clock glyph, seeded photo with the overhanging square
- [x] Services — heading "Our Services", three cards (Smooth Shave, Beard Triming, Haircut Styles) with Scissors/Ruler/Sparkles roundels
- [x] Pricing — heading "Our Pricing", six "Hair Styling" tabs with the first selected, three `$8` price rows, tab switching moves the selection
- [x] Barbers — heading "Barber", three cards (Jhon Smith, Jems Smith, Thomas J Watson) with gradient initials discs
- [x] Testimonials — five stars "5 out of 5 stars", the blockquote, "Watson, web developer"
- [x] Appointment — heading "Make an Appointment", name/email form, submit → `role="status"` confirmation naming the visitor
- [x] Footer — `#0d0e0f` background, brand/Information/Services/Newsletter columns, inline brand socials, © bar with the year
- [x] Newsletter island — submit prevented, form replaced by the thank-you status
- [x] Page composition — navbar, all bands in main, footer in contentinfo, title "Buzz — Barber Shop Template"
- [x] Four islands — exactly four `client="load"` islands (Navbar, Pricing, Appointment, NewsletterForm); every other band static `.astro`
- [x] Photography — three seeded `picsum.photos` `<img>` elements, authored alt text, no CSS background-image bands
- [x] Tokens — brand `#eb592d` / `#c94a24` / `#f4815e`, paper `#fdf9f6`, ink `#222222`, mist `#777777`, Yeseva One + Lato
- [x] Icons — 7 lucide geometries in `glyphs.ts` plus three inline brand paths, no icon package ships
- [x] Islands at 100% coverage; `.astro` files excluded per docs/verification.md and verified by `astro check` + the build-output test
- [x] All four gates green: `astro check`, `eslint .`, `vitest run` (coverage), `npm run build`
- [x] Lockfile registers the new workspace (`apps/buzz` in package-lock.json)
