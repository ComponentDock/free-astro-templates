# Template: Dapper (Barber Shop Landing)

## Purpose

Dapper is a single-page barber-shop landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Barcut" design (source: https://colorlib.com/wp/template/barcut/), built
under a DIFFERENT name (Dapper — the barber theme; the React reference
already renamed it) per the monorepo naming mandate (never reuse the
ColorLib source name), with the monorepo stack: Astro (static output, no
server adapter) + Tailwind CSS 4 + TypeScript (strict), with React islands
only where the design needs behaviour, 100% coverage on shared packages and
island code.

Source mapping: `apps/dapper` recreates
https://colorlib.com/wp/template/barcut/ (ColorLib "Barcut" — free barber
shop website template). The primary implementation reference is the finished
React port `free-react-templates/apps/dapper`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Barcut" — barber shop website template; the demo's
  brand is "Dapper" (the React reference renamed it), keeping the same
  section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/dapper`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (gold `#ba9236` accents with a
  `#ba9236 → #fdc136` button gradient on white / light `#f9f9ff` paper
  sections, ink `#222222` headings, mist `#777777` body text, measured from
  the reference stylesheet) and the type choice (**"Playfair Display" serif
  for display + "Roboto" for body** via one Google Fonts link). The
  TEMPLATES.md screenshot (`barcut-free-template.jpg`) is the visual
  reference.
- **Photography:** the reference authors ALL photography as plain `<img>`
  elements — hero 1920×1080 (`seed/dapper-hero`), about split 640×720
  (`seed/dapper-about`), four service cards 600×700
  (`seed/dapper-service-1` … `dapper-service-4`), catalogue plate 720×640
  (`seed/dapper-catalogue`), testimonial band 1920×900
  (`seed/dapper-testimonial`), four blog cards 800×500
  (`seed/dapper-blog-1` … `dapper-blog-4`) — **12 `picsum.photos` seeded
  URLs total, 12 `<img>` elements, zero CSS `background-image` bands, no
  local assets, no `astro:assets` pipeline.** The hero, testimonial and
  catalogue photos carry authored alt text, the decorative testimonial band
  photo carries `alt=""`, the blog photos carry `alt=""` (as the reference
  authors them), and no `loading` attribute (the reference authors none).
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): `sticky top-0 z-50` white bar — "Dapper" wordmark
     with the gold dot (`font-display text-xl font-bold uppercase
     tracking-widest text-ink`) → `#home`, eight desktop links
     (`hidden lg:flex`): Home → `#home`, About → `#about`, Services →
     `#services`, Barbers → `#barbers`, Gallery → `#gallery`, Pricing →
     `#pricing`, Blog → `#blog`, Contact → `#contact`, a TEXT dark-mode
     toggle button showing `☾` / `☀` with `aria-label="Toggle dark mode"`
     (LIGHT by default — the reference persists NOTHING, it only toggles
     the `.dark` class on `<html>`), and the `lg:hidden` hamburger
     (`aria-label` "Open menu" / "Close menu", `aria-expanded` reflecting
     state, Menu ↔ X glyph) opening a drawer nav (`aria-label="Mobile"`)
     whose links close it — no X button inside the drawer and no Escape
     handler in the reference.
  2. Hero (`#home`, static band): `relative min-h-screen` photo hero —
     seeded 1920×1080 under `bg-black/50`, the gold eyebrow "For All
     Occasion", the level-1 headline "HairStyle is a Must Try Fashion", the
     lorem blurb, and the gold-gradient pill "Watch Intro Video" (shared ui
     ButtonLink primary, `rounded-full px-8 uppercase tracking-wide` →
     `#about`).
  3. About (`#about`, static): white two-column split — the display h2 "We
     Believe that Interior beauty Lasts Long", the paragraph, the gold
     gradient pill "Learn More" → `#services`; right the seeded 640×720
     photo (`aspect-[8/9] rounded-md border-4 border-brand/40`) with the
     overhanging `bg-paper` square at `-bottom-4 -left-4` (decorative,
     `aria-hidden`).
  4. Services (`#services`, static): `bg-paper` band — centered heading
     "What We Can Do for You" + blurb, then FOUR photo cards (Stylish Hair
     Cutting · Quality Gel Shave · Beard Trimming · Executive Wash), each a
     seeded 600×700 photo with CSS zoom, an `bg-black/60` foot and the
     display h3 title.
  5. Gallery / style catalogue (`#gallery`, ISLAND): two-column split —
     left the seeded 720×640 plate (`blur-[1px]`), right the `bg-paper`
     card with the display h2 "Select Your Style", a `role="tablist"` pill
     strip (Shaving · Hair Cutting · Styling · Coloring, `aria-selected`
     reflecting state), the active tab's four styles as dashed rows with
     gold bullet dots, and the gold-gradient pill "View Gallery..." →
     `#barbers`. The tab switching is real behaviour — the whole section
     ships as one island (the reference implements it with `useState`).
  6. Barbers (`#barbers`, static): `bg-paper` band — centered heading "We
     Have All Famous Barbers" + blurb, then THREE white cards (Peter Baker
     / Head Hair Cut Specialist / PB · Nancy Holmes / Spa &amp; Makeup
     Specialist / NH · Gavin Hansen / Hair Styling Expert / GH), each with
     the gold-gradient initials disc.
  7. Testimonials (`#testimonials`, static): photo band — seeded 1920×900
     under `bg-black/70`, five gold `fill-current` Star glyphs in a
     `aria-label="5 out of 5 stars"` row, the display blockquote, and the
     gold name line "Fanny Spencer".
  8. Pricing (`#pricing`, static): white band — centered heading "Choose
     Your Package" + blurb, then THREE plan cards (Basic / Premium /
     Luxury Hair Cut &amp; Shave, $79.00 / $89.00 / $99.00, "Standard
     Package" tag, five items each; the Premium card is the featured
     `bg-[#222222]` dark card). "Order Now" is a plain `<button>` with NO
     behaviour in the reference — shipped inert as static markup.
  9. Blog (`#blog`, static): `bg-paper` band — centered heading "Latest
     From Blog" + blurb, then FOUR cards in a 2-column grid, each a seeded
     800×500 photo under a gradient scrim with the gold meta row (CalendarDays
     "13th Dec" · MessageCircle 15 · Heart "04"), the display h3 title and
     the excerpt.
  10. Footer (`#contact`, static + ONE island): `bg-black` four-column
      grid — brand (Scissors tile in the gold gradient + "Dapper." wordmark
      → `#home`, "About Me" blurb), **Quick Links** (the six section
      links), **Newsletter** (the island: `required` email input + "Send"
      button, submit prevented client-side, exactly as the reference wires
      it), **Follow Me** (three social roundels GitHub · X · LinkedIn with
      the reference's INLINE brand paths → `#contact`, aria-labelled).
      Then the bottom bar "Copyright © [year] All rights reserved | Dapper"
      (year resolved at build time, exactly as the reference resolves it at
      render time) and the credit "More templates at Component Dock" linking
      `https://www.componentdock.com/`.
- **Design tokens:** `@theme static` — brand gold `#ba9236` /
  `--color-brand-dark` `#9a7a2e` / `--color-brand-light` `#fdc136`, paper
  `#f9f9ff`, ink `#222222`, mist `#777777`, plus the
  `--color-primary-50…900` gold scale so the shared ui Button/ButtonLink
  `primary` variant resolves to the brand; **Playfair Display fills
  `--font-display` and Roboto fills `--font-sans`** in one Google Fonts link
  (`Playfair+Display:wght@400;500;600;700;800&family=Roboto:wght@400;500;700`),
  and `html { scroll-behavior: smooth }` in the base layer. Class-based
  dark variant (`@custom-variant dark (&:where(.dark, .dark *))`) because
  the design is LIGHT-first and the Navbar island toggles the class.
- **Icons:** 7 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: Menu / X (navbar island),
  Star (testimonial stars), CalendarDays / MessageCircle / Heart (blog
  meta), Scissors (footer brand tile). The CalendarDays rect (18×18 rx=2)
  and the Scissors circles ship through the `rects` / `circles` branches of
  `Icon.astro` and `Glyph.tsx`. No icon package ships; the three social
  marks are the reference's inline brand paths.
- **Interactivity split:** exactly THREE React islands — `Navbar` (dark
  flip + drawer), `Catalogue` (the `#gallery` tab UI) and `NewsletterForm`
  (footer form, submit prevented). Hero, About, Services, Barbers,
  Testimonials, Pricing, Blog and the Footer shell are static `.astro`:
  the reference wires no behaviour to any of them (the "Order Now" buttons
  are inert, the card hovers are CSS), so islanding them would ship JS the
  design does not need.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name "Dapper",
eight section links, a dark-mode toggle button, and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Dapper page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Dapper" with a "Home" link pointing to `#home`
- **AND** the navbar SHALL show links to About (`#about`), Services (`#services`), Barbers (`#barbers`), Gallery (`#gallery`), Pricing (`#pricing`), Blog (`#blog`) and Contact (`#contact`)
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
"HairStyle is a Must Try Fashion", a blurb, and a "Watch Intro Video"
button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show exactly one level-1 headline "HairStyle is a Must Try Fashion"
- **AND** it SHALL show the eyebrow "For All Occasion"
- **AND** it SHALL show a "Watch Intro Video" button linking to `#about`
- **AND** it SHALL show the seeded hero photo under a `bg-black/50` scrim

### Requirement: About split

The system SHALL render an about section with a heading, a paragraph, a
button, and a bordered photo with an overhanging decorative square.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "We Believe that Interior beauty Lasts Long"
- **AND** it SHALL show a "Learn More" button linking to `#services`
- **AND** it SHALL show the seeded 640×720 photo with the gold border

### Requirement: Services grid

The system SHALL render a "What We Can Do for You" section with four photo
service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "What We Can Do for You"
- **AND** it SHALL render four cards — Stylish Hair Cutting, Quality Gel
  Shave, Beard Trimming, Executive Wash — each with a seeded photo and the
  title over a dark foot

### Requirement: Style catalogue tabs

The system SHALL render a "Select Your Style" tab UI where selecting a
category swaps the four listed styles.

#### Scenario: Tab content

- **GIVEN** the page is rendered
- **WHEN** the catalogue is displayed
- **THEN** it SHALL show the heading "Select Your Style"
- **AND** it SHALL show four tabs — Shaving, Hair Cutting, Styling, Coloring
- **AND** the Shaving tab SHALL be selected by default with its four styles listed

#### Scenario: Tab switching

- **GIVEN** the catalogue is displayed with Shaving selected
- **WHEN** the "Hair Cutting" tab is activated
- **THEN** the Hair Cutting tab SHALL become `aria-selected`
- **AND** the style list SHALL show Classic Cut, Modern Fade, Textured Crop
  and Pompadour and SHALL NOT show the Shaving styles

#### Scenario: Gallery link

- **GIVEN** the catalogue is displayed
- **WHEN** the "View Gallery..." button is inspected
- **THEN** it SHALL link to `#barbers`

### Requirement: Barbers team

The system SHALL render a "We Have All Famous Barbers" section with three
barber cards.

#### Scenario: Barber cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "We Have All Famous Barbers"
- **AND** it SHALL render three cards — Peter Baker, Nancy Holmes, Gavin
  Hansen — each with an initials disc, a name and a role line

### Requirement: Testimonials

The system SHALL render a photo testimonial band with a five-star row, a
blockquote, and an attribution.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonial band is displayed
- **THEN** it SHALL show five star glyphs labelled "5 out of 5 stars"
- **AND** it SHALL show the blockquote about traveling Paupers
- **AND** it SHALL show the attribution "Fanny Spencer"

### Requirement: Pricing

The system SHALL render a "Choose Your Package" section with three plan
cards and inert "Order Now" buttons.

#### Scenario: Plan cards

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Choose Your Package"
- **AND** it SHALL render three plans — Basic, Premium and Luxury Hair Cut
  & Shave — with prices $79.00, $89.00 and $99.00, five items each, and
  the Premium card featured as the dark card
- **AND** the "Order Now" buttons SHALL be inert (the reference wires no
  behaviour to them)

### Requirement: Blog

The system SHALL render a "Latest From Blog" section with four photo post
cards carrying meta rows.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Latest From Blog"
- **AND** it SHALL render four posts — Portable Fashion for Women, The Art
  of a Clean Shave, Beard Care Essentials, Classic Cuts That Never Fade —
  each with the seeded photo, the meta row (13th Dec · 15 · 04) and the
  lorem excerpt

### Requirement: Newsletter island

The system SHALL render the footer newsletter form as a React island whose
submit is prevented client-side.

#### Scenario: Newsletter submit

- **GIVEN** the page is rendered
- **WHEN** the newsletter form is submitted with an email address
- **THEN** the submit SHALL be prevented client-side (no reload) and the
  input SHALL keep its value

### Requirement: Footer

The system SHALL render a black footer with the brand block, quick links,
the newsletter island, social roundels, a copyright bar and the credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Dapper." wordmark linking to `#home` and the "About Me" blurb
- **AND** it SHALL show the Quick Links column (Home, About, Services,
  Barbers, Pricing, Blog)
- **AND** it SHALL show the Newsletter island and three social roundels
  (GitHub, X, LinkedIn) linking to `#contact`
- **AND** the copyright bar SHALL read "Copyright © [year] All rights
  reserved | Dapper"

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark,
a document title, and the footer in the contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Dapper app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar, hero, about, services,
  catalogue, barbers, testimonials, pricing, blog and footer sections
- **AND** the document title SHALL be "Dapper — Barber Shop Template"

### Requirement: Interactivity is limited to three islands

The system SHALL ship exactly three React islands (Navbar, Catalogue and
NewsletterForm, all `client:load`) and SHALL render every other band as
static `.astro` markup, because the reference wires no behaviour anywhere
else (the "Order Now" buttons are inert; the card hovers are CSS).

#### Scenario: Three islands

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly three `client="load"` islands (Navbar, Catalogue, NewsletterForm)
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
`apps/dapper/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/dapper/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [ ] Navigation bar — the navbar shows the site name "Dapper", a Home link to `#home`, the seven other section links, and a dark-mode toggle
- [ ] Dark mode toggle — toggles `.dark` on the document root and persists nothing
- [ ] Mobile drawer — opens on hamburger press, labelled "Mobile", closes on link activation
- [ ] Photo hero — level-1 headline "HairStyle is a Must Try Fashion", eyebrow "For All Occasion", "Watch Intro Video" → `#about`, seeded photo under `bg-black/50`
- [ ] About split — heading "We Believe that Interior beauty Lasts Long", "Learn More" → `#services`, bordered seeded photo with the overhanging square
- [ ] Services — heading "What We Can Do for You", four photo cards
- [ ] Style catalogue — heading "Select Your Style", four tabs with Shaving default, tab switching swaps the list, "View Gallery..." → `#barbers`
- [ ] Barbers — heading "We Have All Famous Barbers", three cards with initials discs
- [ ] Testimonials — five stars "5 out of 5 stars", the blockquote, "Fanny Spencer"
- [ ] Pricing — heading "Choose Your Package", three plans ($79.00/$89.00/$99.00) with the featured dark card, inert "Order Now"
- [ ] Blog — heading "Latest From Blog", four post cards with meta rows
- [ ] Footer — black background, brand/Quick Links/Newsletter/Follow Me columns, inline brand socials, © bar with the year
- [ ] Newsletter island — submit prevented, input keeps its value
- [ ] Page composition — navbar, all bands in main, footer in contentinfo, title "Dapper — Barber Shop Template"
- [ ] Three islands — exactly three `client="load"` islands (Navbar, Catalogue, NewsletterForm); every other band static `.astro`
- [ ] Photography — twelve seeded `picsum.photos` `<img>` elements, authored alt text, no CSS background-image bands
- [ ] Tokens — gold brand `#ba9236` / `#9a7a2e` / `#fdc136`, paper `#f9f9ff`, ink `#222222`, mist `#777777`, Playfair Display + Roboto
- [ ] Icons — 7 lucide geometries in `glyphs.ts` plus three inline brand paths, no icon package ships
- [ ] Islands at 100% coverage; `.astro` files excluded per docs/verification.md and verified by `astro check` + the build-output test
- [ ] All four gates green: `astro check`, `eslint .`, `vitest run` (coverage), `npm run build`
- [ ] Lockfile registers the new workspace (`apps/dapper` in package-lock.json)
