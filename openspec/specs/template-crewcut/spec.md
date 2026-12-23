# Template: Crewcut (Barber Shop Landing)

## Purpose

Crewcut is a single-page barber-shop landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib free
"Barber" website template design
(source: https://colorlib.com/wp/template/barber/), built under a DIFFERENT
name (Crewcut — a short back-and-sides haircut, the barber theme; the React
reference already renamed it) per the monorepo naming mandate (never reuse the
ColorLib source name), with the monorepo stack: Astro (static output, no
server adapter) + Tailwind CSS 4 + TypeScript (strict), with React islands only
where the design needs behaviour, 100% coverage on shared packages and
island code.

Source mapping: `apps/crewcut` recreates
https://colorlib.com/wp/template/barber/ (ColorLib "Barber" — free barber
shop website template). The primary implementation reference is the finished
React port `free-react-templates/apps/crewcut`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Barber" — barber shop website template; the demo's
  brand is "Crewcut" (the React reference renamed it), keeping the same
  section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/crewcut`), section-for-section — that port
  already measured the design and ships the working markup; the React
  reference's `@theme` recorded the palette (pink→purple gradient brand
  `#f61daf` → `#691cff` measured from the reference stylesheet, ink
  `#222222`, mist `#777777`, paper `#f9f9ff`) and the type choice (**Poppins
  fills BOTH `--font-sans` and `--font-display`**). The TEMPLATES.md
  screenshot (`barber-free-barber-website-template.jpg`) is the visual
  reference.
- **Photography:** the reference authors ALL photography as plain `<img>`
  elements — hero 600×650 (`seed/crewcut-hero`), gallery 800×500
  (`seed/crewcut-gallery-1` … `crewcut-gallery-6`), about 600×500
  (`seed/crewcut-about`), team 400×400 (`seed/crewcut-team-1` …
  `crewcut-team-4`) — **12 `picsum.photos` seeded URLs total, 12 `<img>`
  elements, zero CSS `background-image` bands, no local assets, no
  `astro:assets` pipeline.** Every `<img>` carries authored `alt` text and
  no `loading` attribute (the reference authors none).
- **Section order (1:1, from the React reference):**
  1. Navbar (ISLAND): `absolute inset-x-0 top-0 z-50` bar over the banner —
     "Crewcut" wordmark with the white/70 dot (`font-display uppercase
tracking-widest text-white`) → `#home`, five desktop links
     (`hidden lg:flex`): Home → `#home`, Service → `#service`, Team →
     `#team`, Price → `#price`, Contact → `#contact`, a TEXT dark-mode
     toggle button showing `☾` / `☀` with `aria-label="Toggle dark mode"`
     (LIGHT by default — the reference persists NOTHING, it only toggles the
     `.dark` class on `<html>`), and the `lg:hidden` hamburger
     (`aria-label` "Open menu" / "Close menu", `aria-expanded` reflecting
     state, Menu ↔ X glyph) opening a drawer nav (`aria-label="Mobile"`,
     `border-t border-white/15 bg-black/60 backdrop-blur`) whose links close
     it — no X button inside the drawer and no Escape handler in the
     reference.
  2. Banner (`#home`, static band): the pink→purple
     `bg-gradient-to-r from-brand to-brand-dark` hero — level-1 headline
     "HairStyle is a Must try Fashion for all Occasion" (white), the lorem
     blurb, the WHITE "View More Changes" pill (`rounded-[20px]`, black text,
     `shadow-[0_20px_20px_0_rgba(0,0,0,0.1)]`) with the ArrowRight glyph →
     `#service`, and the seeded hero photo (`rounded-t-full`, hidden below
     `lg`).
  3. Services (`#service`, static): white band — centered heading "What We
     Can Do for You" + blurb, then FOUR cards (Beard Trimming / Quality Gel
     Shave / Effective Body Massage / Stylish Hair Cutting), each a
     `bg-paper` card with the lucide glyph (Scissors / Droplets / Hand /
     Sparkles) in a white roundel, tinted with the four reference accent
     hues (`#4cd3e3` cyan, `#38a4ff` blue, `#f4e700` yellow, `#f44a40`
     red).
  4. Gallery (static, NO id): the six-photo strip (`grid sm:grid-cols-2
lg:grid-cols-3`) — each figure shows the "Upper Cutting" caption over a
     dark overlay on hover (`group-hover:opacity-100`, pure CSS).
  5. Features (static, NO id): `bg-paper` band — centered heading "Some
     Features that Made us Unique" + blurb, then a SIX-card grid (Expert
     Technicians / Professional Service / Great Support / Technical Skills /
     Highly Recomended / Positive Reviews), each a white card with its
     glyph (Award / ShieldCheck / HeartHandshake / Wrench / ThumbsUp /
     Scissors) in the gradient tile.
  6. About (static, NO id): two-column split — left the heading "We Believe
     that Interior beautifies the Total Architecture", the two paragraphs
     and the gradient "See Details" pill → `#service`; right the seeded
     photo with the plain white "Play video" roundel button
     (`aria-label="Play video"`, Play glyph filled `currentColor`, NO
     behaviour wired in the reference).
  7. Team (`#team`, static): `bg-paper` band — centered heading
     "Experienced Mentor Team" + blurb, then FOUR member cards (Ethel Davis
     — Managing Director (Sales) · Rodney Cooper — Creative Art Director
     (Project) · Dora Walker — Senior Core Developer · Lena Keller —
     Creative Content Developer) with seeded square portraits.
  8. Pricing (`#price`, static): white band — centered heading "Choose the
     Perfect Plan for you" + blurb, then THREE plan cards (Standard £199 ·
     Business £399 · Ultimate £499), each with its tagline, five features
     with the Check glyph and the gradient "Purchase Plan" plain button (NO
     behaviour wired in the reference).
  9. Contact (`#contact`, ISLAND): `bg-paper` band — centered heading "If
     you need, Just drop us a line" + blurb; left FOUR info columns
     (Visit Our Office · Let's call us · Let's Email Us · Customer Support)
     each with its glyph (MapPin / Phone / Mail / Headphones) in the
     gradient roundel; right the form (name / email / subject / message +
     "Send Message" Button from packages/ui) validated client-side with a
     zod schema — empty submit surfaces the per-field messages, a valid
     submit shows the confirmation line, no reload.
  10. Footer (static, Newsletter island inside): `bg-ink` (`#222222`)
      three widgets — brand tile (Scissors glyph) + "Crewcut." wordmark →
      `#home` + **About Us** blurb, **Newsletter** ("Stay update with our
      latest" + the `Newsletter` island form), **Follow Us** ("Let us be
      social" + three roundels X / Facebook / Instagram with the reference's
      INLINE brand paths — lucide ships no brand glyphs) — then the bottom
      bar "Copyright © [year] All rights reserved | This template is made
      with ♥ by Component Dock" linking `https://www.componentdock.com/`
      (year resolved at build time, exactly as the reference resolves it at
      render time).
- **Design tokens:** `@theme static` — brand pink `#f61daf` /
  `--color-brand-dark` `#691cff`, ink `#222222`, mist `#777777`, paper
  `#f9f9ff`, plus the `--color-primary-50…900` pink scale so the shared
  ui Button/ButtonLink `primary` variant resolves to the brand; **Poppins
  fills both `--font-sans` and `--font-display`** in one Google Fonts link
  (Poppins 400;500;600;700;800;900), and `html { scroll-behavior: smooth }`
  in the base layer. Class-based dark variant
  (`@custom-variant dark (&:where(.dark, .dark *))`) because the design is
  LIGHT-first and the Navbar island toggles the class.
- **Icons:** 19 lucide geometries (v1.48.0) extracted from the reference
  repo's `lucide-react` modules into `glyphs.ts`: Menu / X (navbar island),
  ArrowRight (banner), Scissors / Droplets / Hand / Sparkles (services),
  Award / ShieldCheck / HeartHandshake / Wrench / ThumbsUp / Scissors
  (features), Play (about), Check (pricing), MapPin / Phone / Mail /
  Headphones / Send (contact island) and Send (newsletter island). Nodes
  that carry a circle or a rect (Scissors' handles, Sparkles'/Award's
  circles, MapPin's dot, Mail's envelope) ship through the `circles` /
  `rects` branches of `Icon.astro` and `Glyph.tsx`. No icon package ships;
  the three social marks are the reference's inline brand paths.
- **Interactivity split:** exactly THREE React islands — `Navbar` (dark flip
  - drawer), `Contact` (form validation) and `Newsletter` (footer form).
    Banner, Services, Gallery, Features, About, Team, Pricing and Footer are
    static `.astro`: the About play roundel and the Pricing "Purchase Plan"
    button are plain buttons with no handler in the reference, the gallery
    hover caption is pure CSS, and the footer's other widgets are static —
    islanding them would ship JS the design does not need.

## Requirements

### Requirement: Navigation bar

The system SHALL render an absolute transparent navigation bar over the
gradient banner with the site name "Crewcut", section links, a dark-mode
toggle button, and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Crewcut page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Crewcut" with a "Home" link pointing to `#home`
- **AND** the navbar SHALL show links to Service (`#service`), Team (`#team`), Price (`#price`) and Contact (`#contact`)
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

### Requirement: Gradient banner

The system SHALL render a full-width banner with the pink→purple gradient
background, the headline "HairStyle is a Must try Fashion for all Occasion",
a blurb, a white "View More Changes" pill button, and a hero image.

#### Scenario: Banner content

- **GIVEN** the page is rendered
- **WHEN** the banner is displayed
- **THEN** the banner SHALL have the `#f61daf` → `#691cff` gradient background
- **AND** it SHALL show the headline "HairStyle is a Must try Fashion for all Occasion" and a blurb paragraph
- **AND** it SHALL show a "View More Changes" button with white background, black text, and rounded (20px) shape

### Requirement: Services grid

The system SHALL render a "What We Can Do for You" section with four service
cards, each with a colored icon, a title, and a short blurb.

#### Scenario: Service items

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "What We Can Do for You"
- **AND** it SHALL render four service cards titled Beard Trimming, Quality Gel Shave, Effective Body Massage, and Stylish Hair Cutting
- **AND** each card SHALL show a lucide icon (Scissors / Droplets / Hand /
  Sparkles) tinted with one of the four accent hues (`#4cd3e3`, `#38a4ff`,
  `#f4e700`, `#f44a40`)

### Requirement: Photo gallery

The system SHALL render a full-width photo strip of six images, each showing
an "Upper Cutting" caption on hover over a dark overlay.

#### Scenario: Gallery images

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** six gallery images SHALL be shown in a row
- **AND** each image SHALL reveal an "Upper Cutting" caption on hover (CSS only)

### Requirement: Features grid

The system SHALL render a "Some Features that Made us Unique" section on a
`#f9f9ff` background with six feature cards (icon + title + blurb).

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show the heading "Some Features that Made us Unique"
- **AND** it SHALL render six feature cards: Expert Technicians,
  Professional Service, Great Support, Technical Skills, Highly Recomended,
  Positive Reviews

### Requirement: About strip

The system SHALL render an about section with the heading "We Believe that
Interior beautifies the Total Architecture", two paragraphs, a "See Details"
gradient pill button, and a photo with a play button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "We Believe that Interior beautifies the Total Architecture" and two paragraphs
- **AND** it SHALL show a "See Details" button
- **AND** a photo with a circular play button SHALL be shown on the right

### Requirement: Team row

The system SHALL render an "Experienced Mentor Team" section with four member
cards (photo, name, role).

#### Scenario: Team cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Experienced Mentor Team"
- **AND** it SHALL render four team cards: Ethel Davis — Managing Director
  (Sales) · Rodney Cooper — Creative Art Director (Project) · Dora Walker —
  Senior Core Developer · Lena Keller — Creative Content Developer

### Requirement: Pricing plans

The system SHALL render a "Choose the Perfect Plan for you" section with
three pricing plans (name, price, five features, "Purchase Plan" button).

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Choose the Perfect Plan for you"
- **AND** it SHALL render three plans: Standard £199, Business £399, and Ultimate £499
- **AND** each plan SHALL list five features and a "Purchase Plan" button

### Requirement: Contact section

The system SHALL render an "If you need, Just drop us a line" contact section
with four info columns (Visit Our Office · Let's call us · Let's Email Us ·
Customer Support) and a client-side validated form (name, email, subject,
message) with a "Send Message" button.

#### Scenario: Contact info columns

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show the heading "If you need, Just drop us a line"
- **AND** four info columns SHALL be shown: Visit Our Office (with an address), Let's call us (with phone numbers), Let's Email Us (with email addresses), and Customer Support (with support emails)

#### Scenario: Contact form validation

- **GIVEN** the page is rendered
- **WHEN** the contact form is displayed
- **THEN** the form SHALL contain labeled inputs for name, email, and subject plus a message textarea and a "Send Message" button
- **AND** submitting an empty form SHALL show validation errors without reloading the page (client-side only)
- **AND** submitting an email that is not a valid address SHALL show the "Please enter a valid email" message
- **AND** submitting a valid form SHALL show a success message

### Requirement: Dark footer

The system SHALL render a `#222222` footer with three widgets — About Us
(blurb), Newsletter (email input + submit), Follow Us (social icon links) —
plus a centered bottom bar with the © line and a reworded credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL have a `#222222` background and show an About Us widget with a blurb
- **AND** it SHALL show a Newsletter widget with an email input (the Newsletter island) whose valid submit shows "Thanks for subscribing!" and whose empty submit does nothing
- **AND** it SHALL show a Follow Us widget with social links (inline SVG brand icons, NOT lucide brand icons)
- **AND** a centered bottom bar SHALL show "Copyright © [current year] All rights reserved | This template is made with ♥ by Component Dock" (reworded credit, keeping the © line and heart)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark,
a document title, and the footer in the contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Crewcut app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar, banner, services, gallery, features, about, team, pricing, contact, and footer sections
- **AND** the document title SHALL be "Crewcut — Barber Shop Template"

### Requirement: Interactivity is limited to three islands

The system SHALL ship exactly three React islands (Navbar, Contact and the
footer Newsletter, all `client:load`) and SHALL render every other band as
static `.astro` markup, because the reference wires no behaviour anywhere
else (the About play roundel and the Pricing "Purchase Plan" button are plain
buttons with no handler; the gallery hover caption is CSS).

#### Scenario: Three islands

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly three `client="load"` islands (Navbar, Contact, Newsletter)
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
`apps/crewcut/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/crewcut/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar shows the site name "Crewcut", a Home link to `#home`, Service/Team/Price/Contact links, and a dark-mode toggle
- [x] Dark mode toggle — toggles `.dark` on the document root and persists nothing
- [x] Mobile drawer — opens on hamburger press, labelled "Mobile", closes on link activation
- [x] Gradient banner — `#f61daf`→`#691cff`, headline, blurb, white "View More Changes" pill, hero image
- [x] Services — heading "What We Can Do for You", four cards (Beard Trimming, Quality Gel Shave, Effective Body Massage, Stylish Hair Cutting) with accent-hued glyphs
- [x] Gallery — six seeded photos with the "Upper Cutting" hover caption (CSS only)
- [x] Features — heading "Some Features that Made us Unique", six feature cards
- [x] About — heading, two paragraphs, "See Details" button, photo with play button
- [x] Team — heading "Experienced Mentor Team", four member cards with names/roles
- [x] Pricing — heading "Choose the Perfect Plan for you", £199/£399/£499, five features each, "Purchase Plan" button
- [x] Contact — heading "If you need, Just drop us a line", four info columns, zod-validated form (empty + invalid-email + valid-submit scenarios)
- [x] Footer — `#222222` background, About Us / Newsletter (island) / Follow Us widgets, © bar with reworded credit
- [x] Page composition — navbar, all sections in main, footer in contentinfo, title "Crewcut — Barber Shop Template"
- [x] Three islands — exactly three `client="load"` islands (Navbar, Contact, Newsletter); every other band static `.astro`
- [x] Photography — twelve seeded `picsum.photos` `<img>` elements, authored alt text, no CSS background-image bands
- [x] Tokens — pink brand `#f61daf` / `#691cff`, ink `#222222`, mist `#777777`, paper `#f9f9ff`, Poppins sans/display, accent hues `#4cd3e3`/`#38a4ff`/`#f4e700`/`#f44a40`
- [x] Icons — 19 lucide geometries in `glyphs.ts` plus three inline brand paths, no icon package ships
- [x] Islands at 100% coverage; `.astro` files excluded per docs/verification.md and verified by `astro check` + the build-output test
- [x] All four gates green: `astro check`, `eslint .`, `vitest run` (coverage), `npm run build`
- [x] Lockfile registers the new workspace (`apps/crewcut` in package-lock.json)
