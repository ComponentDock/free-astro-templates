# Template: Taper (Barber Shop Landing)

## Purpose

Taper is a single-page barber-shop landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Brber" design (source: https://colorlib.com/wp/template/brber/), built under a
DIFFERENT name (Taper — the barber theme; the React reference already renamed
it) per the monorepo naming mandate (never reuse the ColorLib source name),
with the monorepo stack: Astro (static output, no server adapter) + Tailwind
CSS 4 + TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/taper` recreates https://colorlib.com/wp/template/brber/
(ColorLib "Brber" — free barber shop website template). The primary
implementation reference is the finished React port
`free-react-templates/apps/taper`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Brber" — barber shop website template; the demo's
  brand is "Taper" (the React reference renamed it), keeping the same section
  structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/taper`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (tan/gold `#d19f68` accents,
  light section bg `#f9f9ff`, dark heading `#1d2434`, muted body text
  `#999999`, measured from the reference stylesheet) and the type choice
  (**"Oswald" condensed display for headings/buttons + "Poppins" for
  body** via one Google Fonts link). The TEMPLATES.md screenshot
  (`brber-free-template.jpg`) is the visual reference.
- **Photography:** the reference authors ALL photography as plain `<img>`
  elements — hero 1920×1080 (`seed/taper-hero`), about split 640×720
  (`seed/taper-about`), gallery ×4 600×700 (`seed/taper-gallery-1..4`),
  testimonial band 1920×900 (`seed/taper-testimonial`), blog ×2 800×500
  (`seed/taper-blog-1..2`), footer band 1920×900 (`seed/taper-footer`) —
  **10 `picsum.photos` seeded URLs total, 10 `<img>` elements, zero CSS
  `background-image` bands, no local assets, no `astro:assets` pipeline.**
  The hero and about photos carry authored alt text, the gallery tiles carry
  authored alt text, the testimonial/blog/footer band photos carry `alt=""`,
  and `loading="lazy"` ships on exactly the gallery ×4 and blog ×2 images
  (the reference authors it there and nowhere else).
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): `sticky top-0 z-50` white bar (`border-b
     border-gray-100`) — "Taper" wordmark with the brand dot
     (`font-display text-xl font-semibold uppercase tracking-[0.2em]
     text-ink`) → `#home`, seven desktop links (`hidden lg:flex`): Home →
     `#home`, About → `#about`, Services → `#services`, Team → `#team`,
     Pricing → `#pricing`, Gallery → `#gallery`, Blog → `#blog`; the shared
     ui ButtonLink "Appointment" pill (size `sm`, ghost-white over the brand
     border, `hidden lg:inline-flex`) → `#contact`; a TEXT dark-mode toggle
     button showing `☾` / `☀` with `aria-label="Toggle dark mode"` (LIGHT by
     default — the reference persists NOTHING, it only toggles the `.dark`
     class on `<html>`); and the `lg:hidden` hamburger (`aria-label` "Open
     menu" / "Close menu", `aria-expanded` reflecting state, Menu ↔ X glyph)
     opening a drawer nav (`aria-label="Mobile"`) whose links close it — no
     Escape handler in the reference.
  2. Hero (`#home`, static band): `relative min-h-screen` photo hero —
     seeded 1920×1080 under `bg-black/60`, the brand-light eyebrow "Welcome
     to Taper Barber Shop", the level-1 headline "Our Hair Style make your
     look elegance", the blurb, and the brand pill "make an appointment now"
     (shared ui ButtonLink primary, `rounded-none px-10 uppercase
     tracking-[0.2em]`, computed with the repo's own `cn()`) → `#contact`.
  3. About (`#about`, static): white two-column split — left the seeded
     640×720 photo (`aspect-[8/9]`) with the overhanging `bg-brand`
     "52 / Years" square at `-bottom-6 -right-4` (decorative, `aria-hidden`);
     right the brand eyebrow "About Our Barbershop", the display h2 "52 Years
     Of Experience In Hair cut!", and two paragraphs (the first carries the
     reference's own copy including the single `&`).
  4. Services (`#services`, static): `bg-paper` band — centered display h2
     "Professional Services" + brand blurb, then THREE white cards (Stylish
     Hair Cut / Scissors · Body Massege / Sparkles · Breard Style / Ruler),
     each with the glyph in a `bg-brand/10` roundel, the display h3 title
     and the blurb.
  5. Team (`#team`, static): white band — centered display h2
     "Professional Teams" + brand blurb, then FOUR `bg-paper` cards (Guy C.
     Pulido / GP · Steve L. Nolan / SN · Edgar P. Mathis / EM · Edgar P.
     Mathis / EM — the reference repeats the third member verbatim), each
     with the `from-brand to-brand-light` gradient initials disc, the display
     h3 name and the brand role line ("Master Barber" ×2, "Color Expart" ×2).
  6. Pricing (`#pricing`, static): `bg-paper` band — centered display h2
     "Our Best Pricing" + brand blurb, then a `md:grid-cols-2` two-column
     list — left column SEVEN rows (Styling $25 … Cut + Styling + Tint
     $100), right column SIX rows (Cut $25 … Clean up $100) — each row the
     display name, the dotted flex spacer and the brand price.
  7. Gallery (`#gallery`, static): white band — centered display h2 "our
     image gellary" + brand blurb, then FOUR seeded 600×700 tiles
     (`aspect-[6/7]`, authored alt, `loading="lazy"`, CSS `hover:scale-105`).
  8. Testimonials (`#testimonial`, static): photo band — seeded 1920×900
     under `bg-black/70`, the display h2 "What Our Clients Say", five
     `fill-current` Star glyphs in the `aria-label="5 out of 5 stars"` row
     (`text-brand-light`), the display blockquote, and the brand line "JONT
     NICOLIN KOOK".
  9. Blog (`#blog`, static): `bg-paper` band — centered display h2 "our
     recent news" + brand blurb, then TWO white cards (seeded 800×500
     `<img>` with `alt=""` + `loading="lazy"`, the mist meta line "24 Now |
     Physics" / "12 Now | Grooming", the display h3 title, and the inert
     "became a member »" link → `#blog`).
  10. Footer (`#contact`, static + ONE island): photo band — seeded 1920×900
      under `bg-black/85`, four-column grid — brand (Scissors tile in
      `bg-brand` + "Taper." wordmark → `#home`, blurb, Phone + "+564 7885
      3222", Mail + "youremail@gmail.com"), **Information** (Home / About /
      Services / Pricing / Contact), **Explore** (Team / Gallery /
      Testimonials → `#testimonial` / Blog), **Newsletter** (the island:
      blurb + `required` email input + "Send" button; on submit the reference
      swaps the form for the `role="status"` "Thank you for subscribing!")
      and the **Follow Us** roundels (GitHub · X · LinkedIn with the
      reference's INLINE brand paths → `#contact`, aria-labelled). Then the
      bottom bar "Copyright © [year] All rights reserved | Taper" (year
      resolved at build time, exactly as the reference resolves it at render
      time) and the credit "More templates at Component Dock" linking
      `https://www.componentdock.com/`.
- **Design tokens:** `@theme static` — brand tan `#d19f68` /
  `--color-brand-dark` `#af804d` / `--color-brand-light` `#e0bb8f`, paper
  `#f9f9ff`, ink `#1d2434`, mist `#999999`, plus the
  `--color-primary-50…900` tan scale so the shared ui Button/ButtonLink
  `primary` variant resolves to the brand; **Oswald fills `--font-display`
  and Poppins fills `--font-sans`** in one Google Fonts link
  (`Oswald:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600`),
  and `html { scroll-behavior: smooth }` in the base layer. Class-based dark
  variant (`@custom-variant dark (&:where(.dark, .dark *))`) because the
  design is LIGHT-first and the Navbar island toggles the class.
- **Icons:** 8 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: Menu / X (navbar island),
  Scissors (services card + footer tile), Sparkles / Ruler (services cards),
  Star (testimonial stars), Phone / Mail (footer contact rows). The
  Scissors handles and the Sparkles dot ship through the `circles` branch of
  `Icon.astro` / `Glyph.tsx`; the Mail envelope ships through the `rects`
  branch — both branches are live in real markup. No icon package ships; the
  three social marks are the reference's inline brand paths.
- **Interactivity split:** exactly TWO React islands — `Navbar` (dark flip +
  drawer + appointment CTA) and `NewsletterForm` (footer subscribe +
  thank-you swap). Hero, About, Services, Team, Pricing, Gallery,
  Testimonials, Blog and the Footer shell are static `.astro`: the
  reference wires no behaviour to any of them (the card hovers and gallery
  zoom are CSS), so islanding them would ship JS the design does not need.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name "Taper",
seven section links, an Appointment call-to-action, a dark-mode toggle
button, and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Taper page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Taper" with a "Home" link pointing to `#home`
- **AND** the navbar SHALL show links to About (`#about`), Services (`#services`), Team (`#team`), Pricing (`#pricing`), Gallery (`#gallery`) and Blog (`#blog`)
- **AND** the navbar SHALL show an "Appointment" link pointing to `#contact`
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

The system SHALL render a full-screen photo hero with the eyebrow "Welcome
to Taper Barber Shop", the level-1 headline "Our Hair Style make your look
elegance", a blurb, and an appointment button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show exactly one level-1 headline "Our Hair Style make your look elegance"
- **AND** it SHALL show a "make an appointment now" button linking to `#contact`
- **AND** it SHALL show the seeded hero photo under a `bg-black/60` scrim

### Requirement: About split

The system SHALL render an about section with a heading, two paragraphs, and
a photo with an overhanging "52 Years" badge.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "52 Years Of Experience In Hair cut!"
- **AND** it SHALL show the decorative "52 / Years" brand square overhanging the photo
- **AND** it SHALL show two paragraphs of the reference's copy

### Requirement: Services

The system SHALL render a services section with three icon cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Professional Services"
- **AND** it SHALL show exactly three cards: Stylish Hair Cut, Body Massege and Breard Style
- **AND** each card SHALL carry its glyph (Scissors, Sparkles, Ruler) in a brand-tinted roundel

### Requirement: Team

The system SHALL render a team section with four barber cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Professional Teams"
- **AND** it SHALL show exactly four cards: Guy C. Pulido, Steve L. Nolan and Edgar P. Mathis twice
- **AND** each card SHALL show a gradient initials disc and its role line

### Requirement: Pricing list

The system SHALL render a pricing section as a two-column price list.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Our Best Pricing"
- **AND** the left column SHALL list seven rows from "Styling $25" to "Cut + Styling + Tint $100"
- **AND** the right column SHALL list six rows from "Cut $25" to "Clean up $100"

### Requirement: Gallery

The system SHALL render a gallery of four seeded photo tiles.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery is displayed
- **THEN** it SHALL show the heading "our image gellary"
- **AND** it SHALL show exactly four seeded 600×700 photos with authored alt text and `loading="lazy"`

### Requirement: Testimonials

The system SHALL render a testimonial photo band with a star rating, a
blockquote and an attribution.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonial band is displayed
- **THEN** it SHALL show the heading "What Our Clients Say"
- **AND** it SHALL show five stars in a row labelled "5 out of 5 stars"
- **AND** it SHALL show the attribution "JONT NICOLIN KOOK"

### Requirement: Blog

The system SHALL render a two-post blog section with meta lines and inert
"became a member" links.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "our recent news"
- **AND** it SHALL show exactly two posts with their meta lines and titles
- **AND** each post SHALL carry a "became a member »" link pointing to `#blog`

### Requirement: Footer

The system SHALL render a photo-backed footer with brand, Information,
Explore and Newsletter columns, social roundels, a copyright bar and the
Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL carry `id="contact"` and the "Taper." brand link to `#home`
- **AND** it SHALL show the Information and Explore link columns, the phone number and the email address
- **AND** it SHALL show three aria-labelled social roundels (GitHub, X, LinkedIn) linking to `#contact`
- **AND** it SHALL show "Copyright © {year} All rights reserved | Taper" (year resolved at build time)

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
- **THEN** its title SHALL be "Taper — Barber Shop Template"
- **AND** it SHALL carry `lang="en"`, one header, one main and one footer
- **AND** the eight section ids SHALL appear in document order: home, about, services, team, pricing, gallery, testimonial, blog — with `#contact` on the footer

#### Scenario: Islands

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly two `client="load"` islands (Navbar, NewsletterForm)
- **AND** no other component SHALL ship client JavaScript

### Requirement: Photography

The system SHALL author all photography as seeded picsum.photos images with
authored alt text — no copied assets and no local asset pipeline.

#### Scenario: Seeded photos

- **GIVEN** the built page
- **WHEN** the image references are inspected
- **THEN** there SHALL be exactly ten `picsum.photos/seed/taper-*` references (hero, about, gallery ×4, testimonial, blog ×2, footer)
- **AND** `loading="lazy"` SHALL ship on exactly the gallery and blog images
- **AND** no local `src="/..."` assets and no CSS `background-image` bands SHALL ship

### Requirement: Design tokens

The system SHALL declare the reference palette and fonts as Tailwind 4
`@theme static` tokens.

#### Scenario: Tokens

- **GIVEN** the built stylesheet
- **WHEN** it is inspected
- **THEN** it SHALL carry brand `#d19f68` / dark `#af804d` / light `#e0bb8f`, paper `#f9f9ff`, ink `#1d2434`, mist `#999999`
- **AND** `--font-display` SHALL be Oswald and `--font-sans` SHALL be Poppins
- **AND** the class-based `dark` variant SHALL be compiled in

### Requirement: Icons

The system SHALL render icons as inline SVG geometries extracted from the
reference's lucide-react modules — no icon package ships.

#### Scenario: Geometry

- **GIVEN** the app source
- **WHEN** the glyph set is inspected
- **THEN** `glyphs.ts` SHALL hold Menu, X, Scissors, Sparkles, Ruler, Star, Phone and Mail geometries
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
`apps/taper/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/taper/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [ ] Navigation bar — the navbar shows the site name "Taper", a Home link to `#home`, the six other section links, the Appointment CTA and a dark-mode toggle
- [ ] Dark mode toggle — toggles `.dark` on the document root and persists nothing
- [ ] Mobile drawer — opens on hamburger press, labelled "Mobile", closes on link activation
- [ ] Photo hero — eyebrow "Welcome to Taper Barber Shop", level-1 headline "Our Hair Style make your look elegance", "make an appointment now" → `#contact`, seeded photo under `bg-black/60`
- [ ] About split — heading "52 Years Of Experience In Hair cut!", two paragraphs, the "52 / Years" overhanging badge
- [ ] Services — heading "Professional Services", three cards (Stylish Hair Cut, Body Massege, Breard Style) with Scissors/Sparkles/Ruler roundels
- [ ] Team — heading "Professional Teams", four cards (Guy C. Pulido, Steve L. Nolan, Edgar P. Mathis ×2) with gradient initials discs
- [ ] Pricing — heading "Our Best Pricing", seven left rows and six right rows with the reference's prices
- [ ] Gallery — heading "our image gellary", four seeded tiles with authored alt and `loading="lazy"`
- [ ] Testimonials — five stars "5 out of 5 stars", the blockquote, "JONT NICOLIN KOOK"
- [ ] Blog — heading "our recent news", two posts with meta lines and "became a member »" links
- [ ] Footer — photo band under `bg-black/85`, brand/Information/Explore/Newsletter columns, phone + mail rows, inline brand socials, © bar with the year
- [ ] Newsletter island — submit prevented, form replaced by the thank-you status
- [ ] Page composition — navbar, all bands in main, footer in contentinfo, title "Taper — Barber Shop Template"
- [ ] Two islands — exactly two `client="load"` islands (Navbar, NewsletterForm); every other band static `.astro`
- [ ] Photography — ten seeded `picsum.photos` `<img>` elements, authored alt text, `loading="lazy"` on gallery + blog only
- [ ] Tokens — brand `#d19f68` / `#af804d` / `#e0bb8f`, paper `#f9f9ff`, ink `#1d2434`, mist `#999999`, Oswald + Poppins
- [ ] Icons — 8 lucide geometries in `glyphs.ts` plus three inline brand paths, no icon package ships
- [ ] Islands at 100% coverage; `.astro` files excluded per docs/verification.md and verified by `astro check` + the build-output test
- [ ] All four gates green: `astro check`, `eslint .`, `vitest run` (coverage), `npm run build`
- [ ] Lockfile registers the new workspace (`apps/taper` in package-lock.json)