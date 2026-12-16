# Template: Anvil (Industrial & Technical Solutions Template)

## Purpose

Anvil is a single-page industrial & technical solutions landing template in
the free-astro-templates monorepo. It is an Astro recreation of the ColorLib
"Industrie" website template design (see TEMPLATES.md), built under the
name **Anvil** — reused 1:1 from the React pipeline — with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with React
islands only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Industrie" — industrial / engineering
  website template (source: https://colorlib.com/wp/template/industrie/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/anvil` (sections ported copy-for-copy —
  Navbar / Hero / Stats / Services / Grow / Projects / Promo / Footer /
  BrandIcon).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/industrie/ and the TEMPLATES.md
  screenshot (`industrie-free-template.jpg`) — white sticky header with a
  contact top strip, dark photo hero, light/paper sections, brand-red
  quotation band, dark charcoal footer.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky, `bg-white/95 backdrop-blur`): the contact top strip
     (Mail `youremail@domain.com` / Phone `+1 291 2830 302`, hidden below
     `sm`); the "Anvil." wordmark linking to `#home`; the primary nav
     Home / About / Services / Projects / News / Contact (hidden below
     `lg`); the bordered red "Dark mode" ↔ "Light mode" toggle; a
     hamburger that opens a full-screen mobile menu (closes on link
     click) — React island.
  2. Hero (`#home`, `bg-coal`): a seeded industrial photograph at
     `opacity-60` under the `from-black/85 via-black/60 to-black/30`
     gradient, the "Anvil / Industrial Solutions" mono eyebrow, the
     single level-1 heading "Specialized Technical Solutions", one
     supporting sentence and the "Get In Touch" (`#contact`) + "Download"
     (`#projects`) calls to action.
  3. Stats (`#about`, `bg-paper`): the mono heading "Let the number
     speaks for us." and three brand-red counters — 7000+ Highly
     Especialized Employees / 90+ Countries World Wide / 2900+ Finished
     Projects.
  4. Services (`#services`, white): the "What we do" eyebrow, the "Our
     Specialty" heading and four cards — Automative Manufacturing /
     Mechanical Engineering / Oil & Gas Energy / Industrial Construction —
     each with a brand-red lucide glyph (Cog / Fuel / Factory / HardHat)
     rendered by `Icon.astro` and a "Read More" → `#contact` link with
     the ArrowRight glyph.
  5. Growth (`#news`, white): the "Growth" eyebrow, the "Let's grow
     together" heading, the three-item checklist (CheckCircle2 glyphs)
     and the bordered testimonial figure — Quote glyph, the reference's
     lorem sentence, the seeded `anvil-john` avatar, "John doe" /
     "CEO, XYZ Inc".
  6. Projects (`#projects`, `bg-paper`): the "Our work" eyebrow, the
     "See Our Video" heading with two paragraphs beside the video cover
     (seeded photo + filled Play glyph overlay), then the four-card
     seeded gallery (`anvil-p1…p4`) with caption alt text.
  7. Promo (`bg-brand`): the "Contact us for quotations" heading and the
     outlined white "Get In Touch" → `#contact` call to action.
  8. Footer (`bg-coal`): the Anvil wordmark + blurb, four social circles
     via `BrandIcon.astro`, the Company / Navigations / Quick Menu link
     lists, the Europe + USA office lists, `Copyright © 2026 Anvil. All
Rights Reserved.` and the Component Dock credit.
- **Tokens (measured from the React port's `src/index.css`):** brand red
  `#f23a2e` + `brand-dark #d92a1f` + red `--color-primary-50…900` ramp
  redeclared after the shared `tokens.css` (indigo `#4f46e5`/`#6366f1`/
  `#4338ca`/`#eef2ff` asserted absent), ink `#343a40`, mist `#6c757d`,
  paper `#edf0f5`, coal `#25262a`, `@theme static` +
  `@custom-variant dark`, Nunito Sans (300–800) + Roboto Mono (400–500)
  via one Google Fonts link (shared Inter pruned).
- **Interactivity:** exactly one React island — `Navbar` (dark flip +
  mobile menu) with `client:load`. The reference's footer has no form, so
  nothing else needs client JS; every band is static `.astro`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with a contact strip, the
site name "Anvil", anchor links to the page's sections, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Anvil page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the mail link `youremail@domain.com`
  and the phone link `+1 291 2830 302` in the contact strip
- **AND** it SHALL show the site name "Anvil" and links to Home, About,
  Services, Projects, News and Contact
- **AND** it SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the visitor presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL read "Light mode" while dark and "Dark mode"
  while light

#### Scenario: Visitor opens and closes the mobile menu

- **GIVEN** the navbar is rendered at any viewport
- **WHEN** the visitor activates the menu control
- **THEN** a mobile navigation panel named "Mobile menu" lists the same
  six links
- **AND** activating the close control or following a link inside it
  removes the panel again

### Requirement: Hero section

The system SHALL render a full-width hero with a headline and two
call-to-action links.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the only level-1 heading on the page
  "Specialized Technical Solutions" under the "Anvil / Industrial
  Solutions" eyebrow
- **AND** it SHALL show a "Get In Touch" link targeting `#contact` and a
  "Download" link targeting `#projects`
- **AND** the backdrop photo SHALL carry descriptive alternative text
  while the gradient overlay is decorative (`aria-hidden`)

### Requirement: Stats section

The system SHALL render a statistics band with three counters.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band (`#about`) is displayed
- **THEN** it SHALL show the heading "Let the number speaks for us."
- **AND** it SHALL show the counters 7000+ Highly Especialized
  Employees, 90+ Countries World Wide and 2900+ Finished Projects

### Requirement: Services section

The system SHALL render a services section with a heading and four
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain the eyebrow "What we do" and the heading
  "Our Specialty"
- **AND** it SHALL show four cards titled Automative Manufacturing,
  Mechanical Engineering, Oil & Gas Energy and Industrial Construction,
  each with a one-sentence blurb, a brand-red lucide glyph and a
  "Read More" link targeting `#contact`

### Requirement: Growth section

The system SHALL render a growth section with a checklist and a
testimonial figure.

#### Scenario: Growth content

- **GIVEN** the page is rendered
- **WHEN** the growth section (`#news`) is displayed
- **THEN** it SHALL contain the heading "Let's grow together" and the
  three checklist items (Magnam iure fugit recusandae / Officiis
  laboriosam repudiandae / Quis nostrum numquam)
- **AND** the testimonial figure SHALL show the quote glyph, the seeded
  avatar, "John doe" and "CEO, XYZ Inc"

### Requirement: Projects section

The system SHALL render a projects section with a video cover and a
four-card gallery.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section (`#projects`) is displayed
- **THEN** it SHALL contain the heading "See Our Video" and the video
  cover link named "Play the Anvil company video" with the filled Play
  glyph
- **AND** it SHALL show four gallery cards, each with a seeded image and
  a caption that matches the image's alternative text

### Requirement: Quotation band

The system SHALL render the brand-red quotation band with a heading and
a call to action, and it SHALL be the target of the page's `#contact`
links.

#### Scenario: Quotation content

- **GIVEN** the page is rendered
- **WHEN** the band is displayed
- **THEN** it SHALL show the heading "Contact us for quotations" and a
  "Get In Touch" link
- **AND** the band SHALL carry `id="contact"` so every `#contact` anchor
  on the page resolves to a real element

### Requirement: Footer

The system SHALL render a footer with link columns, office lists, social
links and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the columns Company, Navigations, Quick Menu,
  Europe and USA with their link lists
- **AND** four social links (Facebook, X, LinkedIn, Instagram) SHALL be
  present

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a
main landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the build has completed
- **WHEN** `dist/index.html` is inspected
- **THEN** the landmarks `header`, `main` and `footer` SHALL each appear
  once and the sections SHALL sit in the reference order Hero → Stats →
  Services → Growth → Projects → Promo
- **AND** the document title SHALL be "Anvil — Industrial & Technical
  Solutions Template" and exactly one `h1`, five `h2` and nine `h3`
  elements SHALL ship

### Requirement: Island budget

Interactive behaviour SHALL live in exactly one React island — `Navbar`
(contact strip + dark-mode flip + mobile menu) — with `client:load`.
Every other band SHALL be static `.astro` markup with zero client JS.

#### Scenario: One island

- **GIVEN** the built page is inspected
- **WHEN** the `astro-island` elements are counted
- **THEN** exactly one ships, with `client="load"`
- **AND** the static bands (hero, stats, services, growth, projects,
  promo, footer columns) contain no island wrappers

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), name every icon-only control with `aria-label`, and
mark decorative imagery `aria-hidden` with descriptive alternative text
on content images.

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is rendered
- **WHEN** a screen reader walks the landmarks
- **THEN** one `header`, one `main`, one `footer` and the named sections
  are announced
- **AND** every icon-only control exposes an accessible name and every
  photo ships alt text

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (binding rule 5). The credit is chrome, not source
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
under `apps/anvil/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name used as an identifier — code,
comments, CSS, markup, metadata and filenames included. Provenance lives
only in this spec, `TEMPLATES.md` and the PR text; where the source
paints its own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/anvil/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Deliberate deviations from the reference

- **Placeholder imagery.** Every photograph is a deterministic
  `picsum.photos` seed (`anvil-hero`, `anvil-john`, `anvil-video`,
  `anvil-p1…p4`); no asset is downloaded.
- **Icons.** lucide geometries (Mail / Phone / Menu / X / Cog / Fuel /
  Factory / HardHat / ArrowRight / CheckCircle2 / Quote / Play) replace
  the reference's icon subset — inline SVG in the Navbar island and the
  video cover, `Icon.astro` in static bands, `BrandIcon.astro` for the
  four social marks.
- **`#contact` target.** The React port's `#contact` anchors had no
  matching `id` anywhere on the page; this port puts `id="contact"` on
  the Promo quotation band — the band those links point at. Layout, copy
  and class sets are unchanged; only the anchor target is added.
- **Document title.** The React port sets `document.title` in a
  `useEffect`; the static page sets the same string in `<head>` — no JS
  needed.
- **Carousels.** The source design's sliders are static markup in the
  React port; the Astro port keeps that decision (no vendor slider, zero
  client JS beyond the Navbar island).
- **Copy.** The React port's copy is ported 1:1 — lorem ipsum kept as
  content-type filler, the recreation's own contact details.
- **Naming and provenance.** "Industrie" never appears in `apps/anvil`
  as a name — no title, wordmark, heading, comment, filename or
  identifier uses it (the app is Anvil). The ColorLib provenance lives
  only here, in `TEMPLATES.md` and in the PR text.

## Verification checklist

- [x] Navbar — contact strip (Mail / Phone), "Anvil." wordmark, Home/About/Services/Projects/News/Contact links, dark-mode toggle, hamburger mobile menu (React island)
- [x] Hero — seeded photo under the black gradient, "Anvil / Industrial Solutions" eyebrow, level-1 "Specialized Technical Solutions", blurb, "Get In Touch" → `#contact` + "Download" → `#projects`
- [x] Stats — "Let the number speaks for us." + 7000+ / 90+ / 2900+ counters on `#about`
- [x] Services — "What we do" / "Our Specialty", four cards with Cog/Fuel/Factory/HardHat glyphs and "Read More" → `#contact`
- [x] Growth — "Let's grow together" on `#news`, three-item checklist, testimonial figure with Quote glyph + seeded avatar + "John doe" / "CEO, XYZ Inc"
- [x] Projects — "See Our Video" on `#projects`, video cover with filled Play glyph, four gallery cards with matching alt/caption text
- [x] Promo — brand-red band "Contact us for quotations" + outlined "Get In Touch", `id="contact"` target
- [x] Footer — Company / Navigations / Quick Menu / Europe / USA columns, four social circles, copyright + Component Dock credit
- [x] Page composition — header/main/footer landmarks, title "Anvil — Industrial & Technical Solutions Template", Nunito Sans + Roboto Mono via Google Fonts, 1 h1 / 5 h2 / 9 h3 / 6 sections
- [x] Island budget — exactly one `astro-island` (`client="load"`): Navbar
- [x] Component Dock attribution — footer link to https://www.componentdock.com/ branded "Component Dock"
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
