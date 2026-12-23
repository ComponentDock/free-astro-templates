# Template: Shear (Barber Shop Landing)

## Purpose

Shear is a single-page barber-shop landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Barberz" design (source: https://colorlib.com/wp/template/barberz/), built
under a DIFFERENT name (Shear — a straight razor, the barber theme; the React
reference already renamed it) per the monorepo naming mandate (never reuse the
ColorLib source name), with the monorepo stack: Astro (static output, no
server adapter) + Tailwind CSS 4 + TypeScript (strict), with React islands
only where the design needs behaviour, 100% coverage on shared packages and
island code.

Source mapping: `apps/shear` recreates
https://colorlib.com/wp/template/barberz/ (ColorLib "Barberz" — free barber
shop website template). The primary implementation reference is the finished
React port `free-react-templates/apps/shear`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Barberz" — barber shop website template; the demo's
  brand is "Shear" (the React reference renamed it), keeping the same section
  structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/shear`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (red `#dc3545` accents on
  white / light `#f8f9fa` paper sections, ink `#343a40` headings, mist
  `#6c757d` body text, measured from the reference stylesheet) and the type
  choice (**"DM Sans" for both body and display** via one Google Fonts link).
  The TEMPLATES.md screenshot (`barberz-free-template.jpg`) is the visual
  reference.
- **Photography:** the reference authors ALL photography as plain `<img>`
  elements — hero 1920×1080 (`seed/shear-hero`), welcome split 640×720
  (`seed/shear-welcome`), three hair-style cards 600×700
  (`seed/shear-style-1` … `shear-style-3`), "More Services" band 1920×800
  (`seed/shear-services`), three blog cards 800×500
  (`seed/shear-blog-1` … `shear-blog-3`), CTA band 1920×700
  (`seed/shear-cta`) — **10 `picsum.photos` seeded URLs total, 10 `<img>`
  elements, zero CSS `background-image` bands, no local assets, no
  `astro:assets` pipeline.** The hero and band photos carry authored alt
  text (`alt=""` + `aria-hidden="true"` on the decorative full-bleed bands),
  the card photos carry authored alt text (the style cards' alt is the style
  name, the blog cards' alt is the post title), and no `loading` attribute
  (the reference authors none).
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): `absolute inset-x-0 top-0 z-50` bar over the hero —
     "Shear" wordmark with the brand-red dot (`font-display text-xl
font-black uppercase tracking-widest text-white`) → `#home`, six
     desktop links (`hidden lg:flex`): Home → `#home`, Services →
     `#services`, Barber Shop → `#welcome`, About → `#about`, Blog →
     `#blog`, Contact → `#contact`, a TEXT dark-mode toggle button showing
     `☾` / `☀` with `aria-label="Toggle dark mode"` (LIGHT by default — the
     reference persists NOTHING, it only toggles the `.dark` class on
     `<html>`), and the `lg:hidden` hamburger (`aria-label` "Open menu" /
     "Close menu", `aria-expanded` reflecting state, Menu ↔ X glyph) opening
     a drawer nav (`aria-label="Mobile"`, `border-t border-white/10
bg-black/80 backdrop-blur`) whose links close it — no X button inside
     the drawer and no Escape handler in the reference.
  2. Hero (`#home`, static band): `relative min-h-screen` photo hero —
     seeded 1920×1080 under `bg-black/50`, the level-1 headline "More Than
     Just A Haircut", the lorem blurb, and the red pill "Learn More"
     (shared ui ButtonLink primary, `rounded-full px-8 uppercase
tracking-wide` → `#welcome`).
  3. Welcome (`#welcome`, static): white two-column split — left the seeded
     640×720 photo (`aspect-[8/9] rounded-lg`) with the brand-red badge
     card overhanging at `-bottom-6 left-6` ("3" + "years in excellent
     service"), right the brand-red heading "Welcome To Shear!", the lorem
     paragraph and the red pill "Learn More" → `#services`.
  4. Services & Pricing (`#services`, static): `bg-paper` (#f8f9fa) band —
     centered heading "Services &amp; Pricing" + blurb, then THREE white
     plan cards (Haircut · Hair Styling · Hair Scalp Care), each an h3 title
     and five dashed price rows (`Men's Cut $29.00` … — Haircut carries
     "Men's Cut with Shampoo and Blow Dry" and "Ladie's Cut with Shampoo and
     Blow Dry"; the other two plans share Shampoo / Blow Dry / Iron /
     Brazilian Blow Out / Hair Art). The reference wires NO carousel
     behaviour in this port (a static three-card grid, as the React
     reference renders it).
  5. Hair Styles (`#styles`, static): white band — centered heading "More
     Hair Styles" + blurb, then THREE photo cards (Beard Shaving · Crew Cut
     · Beard Trim), each a seeded 600×700 photo with the brand-red "$50.00
     only" pill top-left, the CSS `group-hover:scale-105` zoom and an
     `bg-paper` title foot with the display-font h3.
  6. More Services (`#about`, static): photo band — seeded 1920×800 under
     `bg-black/70`, centered white heading "More Services" + blurb, then SIX
     cards on `bg-white/95` (Hair Cut / Scissors · Facial &amp; Body Care /
     SprayCan · Massages / Sparkles · Shaving / Brush · Shampoo / Droplets ·
     Hair Styling / Feather), each with the glyph in a `bg-brand/10
text-brand` disc, an h3 title and a blurb.
  7. Testimonials (`#testimonials`, static): `bg-paper` band — centered
     heading "Our Top Client Says" + blurb, then THREE white cards, each an
     initials disc (`bg-brand`, MF / JS / KR), the Quote glyph in brand red,
     a blockquote and a figcaption name (Mike Fisher · Jean Stanley · Katie
     Rose).
  8. Blog (`#blog`, static): white band — centered heading "Our Blog" +
     blurb, then THREE cards on `bg-paper` — seeded 800×500 photo with CSS
     zoom, brand meta line "July 17, 2019 · Admin", the display h3 title and
     the excerpt.
  9. CTA (static, NO id): photo band — seeded 1920×700 under `bg-black/60`,
     centered white heading "Quality Haircut" + blurb, and the red pill
     "Contact Us Now" → `#contact`.
  10. Footer (`#contact`, static + ONE island): `bg-paper` four-column grid —
      brand (Scissors tile + "Shear." wordmark → `#home`, "About Us" blurb,
      contact rows MapPin "34 Street Name, City Name Here, United States" ·
      Phone "+1 242 4942 290" · Mail "webmaster@free-templates.cc"), **Quick
      Links** (the six navbar links), **Newsletter** (the island: email
      input + "Send" button, submit prevented client-side, exactly as the
      reference wires it), **Connect** (three social roundels GitHub · X ·
      LinkedIn with the reference's INLINE brand paths → `#contact`,
      aria-labelled). Then the bottom bar "Copyright © [year] All rights
      reserved | Shear" (year resolved at build time, exactly as the
      reference resolves it at render time) and the credit "More templates
      at Component Dock" linking `https://www.componentdock.com/`.
- **Design tokens:** `@theme static` — brand red `#dc3545` /
  `--color-brand-dark` `#b02a37`, paper `#f8f9fa`, ink `#343a40`, mist
  `#6c757d`, plus the `--color-primary-50…900` red scale so the shared ui
  Button/ButtonLink `primary` variant resolves to the brand; **DM Sans fills
  both `--font-sans` and `--font-display`** in one Google Fonts link
  (`DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700`), and
  `html { scroll-behavior: smooth }` in the base layer. Class-based dark
  variant (`@custom-variant dark (&:where(.dark, .dark *))`) because the
  design is LIGHT-first and the Navbar island toggles the class.
- **Icons:** 12 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: Menu / X (navbar island),
  Scissors / SprayCan / Sparkles / Brush / Droplets / Feather (the six
  service cards), Quote (testimonials), MapPin / Phone / Mail (footer). The
  Scissors circles, the MapPin dot circle and the Mail envelope rect ship
  through the `circles` / `rects` branches of `Icon.astro` and `Glyph.tsx`.
  No icon package ships; the three social marks are the reference's inline
  brand paths.
- **Interactivity split:** exactly TWO React islands — `Navbar` (dark flip
  - drawer) and `NewsletterForm` (footer form, submit prevented). Hero,
    Welcome, Services &amp; Pricing, Hair Styles, More Services,
    Testimonials, Blog, CTA and the Footer shell are static `.astro`: the
    reference wires no behaviour to any of them (the price grid is a static
    three-card render, the card hovers are pure CSS), so islanding them would
    ship JS the design does not need.

## Requirements

### Requirement: Navigation bar

The system SHALL render an absolute transparent navigation bar over the
photo hero with the site name "Shear", six section links, a dark-mode toggle
button, and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Shear page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Shear" with a "Home" link pointing to `#home`
- **AND** the navbar SHALL show links to Services (`#services`), Barber Shop (`#welcome`), About (`#about`), Blog (`#blog`) and Contact (`#contact`)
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
"More Than Just A Haircut", a blurb, and a "Learn More" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show exactly one level-1 headline "More Than Just A Haircut"
- **AND** it SHALL show a "Learn More" button linking to `#welcome`
- **AND** it SHALL show the seeded hero photo under a `bg-black/50` scrim

### Requirement: Welcome split

The system SHALL render a welcome section with an image, a years-of-service
badge, a heading, and a button.

#### Scenario: Welcome content

- **GIVEN** the page is rendered
- **WHEN** the welcome section is displayed
- **THEN** it SHALL show the heading "Welcome To Shear!"
- **AND** it SHALL show the badge "3" with "years in excellent service"
- **AND** it SHALL show a "Learn More" button linking to `#services`

### Requirement: Services and pricing

The system SHALL render a "Services & Pricing" section with three pricing
cards, each with five priced rows.

#### Scenario: Pricing cards

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Services & Pricing"
- **AND** it SHALL render three pricing cards — Haircut, Hair Styling, Hair
  Scalp Care — each with five item/price rows ($29.00, $10.00, $32.00,
  $23.00, $54.00)

### Requirement: Hair styles

The system SHALL render a "More Hair Styles" section with three photo cards
with price tags.

#### Scenario: Style cards

- **GIVEN** the page is rendered
- **WHEN** the hair styles section is displayed
- **THEN** it SHALL show the heading "More Hair Styles"
- **AND** it SHALL render three style cards — Beard Shaving, Crew Cut,
  Beard Trim — each with a seeded photo, the "$50.00 only" tag and a title

### Requirement: More services band

The system SHALL render a photo "More Services" band with six icon cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the more-services band is displayed
- **THEN** it SHALL show the heading "More Services"
- **AND** it SHALL render six cards — Hair Cut, Facial & Body Care,
  Massages, Shaving, Shampoo, Hair Styling — each with a lucide glyph in a
  brand-tinted disc, a title and a blurb

### Requirement: Testimonials

The system SHALL render an "Our Top Client Says" section with three quote
cards.

#### Scenario: Quote cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Our Top Client Says"
- **AND** it SHALL render three cards — Mike Fisher, Jean Stanley, Katie
  Rose — each with an initials disc, a Quote glyph, a blockquote and a
  figcaption name

### Requirement: Blog row

The system SHALL render an "Our Blog" section with three post cards.

#### Scenario: Post cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Our Blog"
- **AND** it SHALL render three post cards — "7 Best Haircuts for Summer",
  "4 Grooming Habits Every Man Should Own", "Why You Should Visit the
  Barbershop Today" — each with a seeded photo, the meta line "July 17,
  2019 · Admin", a title and an excerpt

### Requirement: CTA band

The system SHALL render a photo CTA band with the heading "Quality
Haircut" and a "Contact Us Now" button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL show the heading "Quality Haircut" and the blurb
- **AND** it SHALL show a "Contact Us Now" button linking to `#contact`
- **AND** the band SHALL carry no id (as in the reference)

### Requirement: Footer

The system SHALL render a light footer with four columns — brand (site
name, tagline, contact rows), Quick Links, Newsletter (an island form) and
Connect — plus a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Shear", the "About Us" blurb and
  the contact rows (address, phone, email) with MapPin / Phone / Mail glyphs
- **AND** it SHALL show the six Quick Links
- **AND** it SHALL show social links (GitHub, X, LinkedIn) as inline SVG
  brand icons (NOT lucide brand icons)
- **AND** the bottom bar SHALL show "Copyright © [current year] All rights
  reserved | Shear" (year resolved at build time)

#### Scenario: Newsletter island

- **GIVEN** the footer is displayed
- **WHEN** the newsletter form is submitted with an email address
- **THEN** the submit SHALL be prevented client-side (no reload) and the
  input SHALL keep its value

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark,
a document title, and the footer in the contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Shear app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar, hero, welcome, pricing, hair
  styles, more services, testimonials, blog, CTA and footer sections
- **AND** the document title SHALL be "Shear — Barber Shop Template"

### Requirement: Interactivity is limited to two islands

The system SHALL ship exactly two React islands (Navbar and
NewsletterForm, both `client:load`) and SHALL render every other band as
static `.astro` markup, because the reference wires no behaviour anywhere
else (the price grid is a static three-card render; the card hovers are
CSS).

#### Scenario: Two islands

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly two `client="load"` islands (Navbar, NewsletterForm)
- **AND** no other component SHALL ship client JavaScript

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
`apps/shear/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/shear/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar shows the site name "Shear", a Home link to `#home`, the five other section links, and a dark-mode toggle
- [x] Dark mode toggle — toggles `.dark` on the document root and persists nothing
- [x] Mobile drawer — opens on hamburger press, labelled "Mobile", closes on link activation
- [x] Photo hero — level-1 headline "More Than Just A Haircut", blurb, "Learn More" → `#welcome`, seeded photo under `bg-black/50`
- [x] Welcome split — heading "Welcome To Shear!", the "3 / years in excellent service" badge, "Learn More" → `#services`, seeded photo
- [x] Services & Pricing — heading "Services & Pricing", three plan cards with five priced rows each
- [x] Hair styles — heading "More Hair Styles", three photo cards with "$50.00 only" tags
- [x] More services — heading "More Services", six glyph cards on the photo band
- [x] Testimonials — heading "Our Top Client Says", three quote cards with initials discs
- [x] Blog — heading "Our Blog", three post cards with meta lines
- [x] CTA band — heading "Quality Haircut", "Contact Us Now" → `#contact`, no id
- [x] Footer — paper background, brand/Quick Links/Newsletter/Connect columns, inline brand socials, © bar with the year
- [x] Newsletter island — submit prevented, input keeps its value
- [x] Page composition — navbar, all bands in main, footer in contentinfo, title "Shear — Barber Shop Template"
- [x] Two islands — exactly two `client="load"` islands (Navbar, NewsletterForm); every other band static `.astro`
- [x] Photography — ten seeded `picsum.photos` `<img>` elements, authored alt text, no CSS background-image bands
- [x] Tokens — red brand `#dc3545` / `#b02a37`, paper `#f8f9fa`, ink `#343a40`, mist `#6c757d`, DM Sans for both fonts
- [x] Icons — 12 lucide geometries in `glyphs.ts` plus three inline brand paths, no icon package ships
- [x] Islands at 100% coverage; `.astro` files excluded per docs/verification.md and verified by `astro check` + the build-output test
- [x] All four gates green: `astro check`, `eslint .`, `vitest run` (coverage), `npm run build`
- [x] Lockfile registers the new workspace (`apps/shear` in package-lock.json)
