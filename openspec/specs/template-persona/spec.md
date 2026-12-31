# Template: Persona (Personal Branding Website Template)

## Purpose

Persona is a single-page personal branding website template in the
free-astro-templates monorepo. It is an original Astro recreation of the
ColorLib free "Personal Wordpress Themes" category design (see
TEMPLATES.md), built under a DIFFERENT name (Persona — a neutral
wordmark, per the monorepo naming mandate), with the monorepo stack:
Astro (static output) + Tailwind CSS 4 + TypeScript, with TWO React
islands: the fixed transparent header (scroll state + mobile dialog) and
the contact form (client-side validation). Everything else — hero,
action bar, services, projects, clients, experience, footer — ships as
static `.astro` markup with zero JS.

## Design reference (replication findings)

- **Original:** ColorLib "Personal Wordpress Themes" — a category item,
  not a demo-hosting template. TEMPLATES.md has FIVE copies of this
  item in this repo (lines 281 + 1561 + 2497 + 2625 + 2867 — mark all
  five `[x]` when done; they are one row-group by demo URL
  `componentdock-demo-persona.surge.sh`, ROW-MULTI, flipped together).
- **Source link behavior:** `https://colorlib.com/wp/template/personal-wordpress-themes/`
  does NOT resolve to a demo — it 301-redirects to the roundup article
  `https://colorlib.com/wp/personal-branding-wordpress-theme/` ("19 Best
  Personal Branding WordPress Themes For Personal Websites 2026"). The
  preview URL `https://preview.colorlib.com/theme/personal-wordpress-themes/`
  returns HTTP 404 and the slug is absent from the preview map — per the
  replication fallback rule, the **screenshot is the primary visual
  reference**.
- **Screenshot:** `personal-website-templates.jpg` (1200×938) shows the
  hero/landing section of a personal WordPress theme demo: transparent
  fixed navbar ("Jackie Brooklyn" branding left; uppercase menu right
  separated by bullet dots — `HOME • SERVICES • PROJECTS • CLIENTS •
EXPERIENCE • CONTACT`); full-bleed, softly blurred bokeh background
  photo; centered 3-line bold white sans-serif headline "Personal
  Website / WordPress / Themes"; a small white rounded pill CTA below;
  a fixed vertical dark toolbar on the left edge with white icons
  top→bottom (price tag, home, share, download, plus).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/persona` (app source + `src/index.css`
  tokens + tests), ported section-for-section. **Secondary reference:**
  the screenshot above and the live roundup page (page structure +
  tokens: accent `#1a73e8`, dark navy `#1c1e26`, section rhythm
  96–120px, max-width ~1200px).
- **Visual design:** modern personal-branding one-pager — transparent
  uppercase dot-separated nav over a big blurred photo hero, 3-line
  stacked headline, white pill CTA, dark floating side action bar, then
  light alternating sections (services / numbered showcase / clients /
  experience / contact) and a dark footer. System sans-serif, generous
  whitespace, single blue accent for CTAs and links.

## Recreation decisions

- Single-page personal branding website in the style of the screenshot:
  this is what the category image depicts and what "Personal Wordpress
  Themes" means as a template type. The roundup article's numbered-entry
  pattern is repurposed as the Projects showcase (6 cards, numbered
  01–06, each = number + name + one-line description + accent CTA) and
  its copy informs the services list.
- Brand name "Persona" replaces the demo's brand word; the demo's brand
  word never appears anywhere in the app.
- Headline keeps the 3 stacked lines: "Personal Website / WordPress /
  Themes", bold white.
- Photos → seeded picsum placeholders (`picsum.photos/seed/persona-<n>/<w>/<h>`),
  hero photo additionally blurred (`scale-110 blur-sm`) for the bokeh
  look; no assets copied.
- Icons → lucide geometry: rendered by `lucide-react` inside the two
  islands (Menu, X), inline SVG markup in the static `.astro` components
  (Tag, Home, Share2, Download, Plus, ArrowRight, Palette, PenTool,
  Sparkles, Mail, Phone, MapPin, Heart).
- The floating left action bar is static markup: buttons with
  `aria-label` + `title`, no client JS (the reference wires no
  behaviour either).
- The roundup's comment form is NOT recreated — it is blog furniture;
  the Contact section (name/email/message form + details) covers
  interactivity.
- The form's submit renders the shared `Button` from `packages/ui`
  (island only); the Projects CTAs are static `<button>` elements that
  carry the shared Button's merged class set (repo convention for static
  sections — resolved with the real `cn()` merge).

## Design tokens (from the live page CSS + screenshot)

| Token               | Value                   | Where                                           |
| ------------------- | ----------------------- | ----------------------------------------------- |
| Accent blue         | `#1a73e8`               | links, CTA buttons, focus rings, hovers         |
| Accent blue (hover) | `#1557b0`               | Projects CTA hover                              |
| Dark navy           | `#1c1e26`               | floating action bar, footer, scrolled header    |
| Ink                 | `#111827`               | headings on light sections                      |
| Body                | `#374151`               | paragraphs, body text                           |
| Meta                | `#4b5563`               | secondary/meta labels                           |
| Mist                | `#f8fafc`               | services + clients section backgrounds, inputs  |
| Frost               | `#f0f4ff`               | experience section background, icon tiles       |
| White               | `#ffffff`               | hero text, pill CTA bg, page bg                 |
| Font                | system sans-serif stack | all text (the reference imports no webfont — no |
|                     |                         | Google Fonts link ships)                        |
| Hero CTA pill       | white bg, radius 999px  | "Say hello" → `#contact`, hover → accent        |
| Accent button       | solid `#1a73e8`, white  | "Download template" CTAs in showcase cards      |
| Nav                 | transparent over hero;  | uppercase 12px links separated by "•" dots;     |
|                     | scroll > 80px →         | `bg-navy/90` + backdrop blur + shadow           |
| Section rhythm      | 96–120px vertical,      | all light sections                              |
|                     | max-w-6xl container     |                                                 |
| Floating action bar | fixed left, dark navy,  | white icon buttons (tag, home, share, download, |
|                     | vertical stack          | plus), hidden below `lg`                        |

## Requirements

### Requirement: Fixed transparent header

The system SHALL render a fixed header over the hero: brand name on the
left and an uppercase dot-separated menu on the right, which gains a
translucent dark background after scrolling. The header is a React
island (`client:load`) because it owns scroll state and the mobile
dialog.

#### Scenario: Header content

- **GIVEN** the Persona page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the wordmark "Persona" with the
  "Personal Branding" tagline on the left in white
- **AND** it SHALL show the uppercase links Home, Services, Projects,
  Clients, Experience, and Contact on the right, separated by "•" bullet
  dots
- **AND** each link SHALL target its section id (`#home` … `#contact`)

#### Scenario: Scroll behavior

- **GIVEN** the page is scrolled past 80px
- **WHEN** the scroll event fires
- **THEN** the header SHALL gain the translucent dark background
  (`bg-navy/90` + `backdrop-blur` + `shadow-lg`) and keep white text
- **AND** scrolling back to the top SHALL restore the transparent state

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user activates the hamburger button
- **THEN** a `role="dialog"` "Menu" panel SHALL list every nav link
- **AND** the button SHALL toggle its accessible name between "Open
  menu" and "Close menu" with a matching `aria-expanded`
- **AND** activating the button again or any nav link SHALL close the
  dialog

### Requirement: Blurred hero with stacked headline

The system SHALL render a full-bleed hero with a blurred background
photo, a centered three-line bold white headline, and a white pill CTA.

#### Scenario: Hero content

- **GIVEN** the hero section is rendered
- **WHEN** it is displayed
- **THEN** it SHALL show a full-bleed blurred background photo
  (seeded picsum, `scale-110 blur-sm`) under a `bg-navy/20` overlay
- **AND** it SHALL show a centered three-line bold white headline
  ("Personal Website" / "WordPress" / "Themes", 3 stacked lines)
- **AND** it SHALL show a white pill-shaped CTA with dark text ("Say
  hello" with an inline ArrowRight glyph) targeting `#contact`

#### Scenario: Hero CTA

- **GIVEN** the hero CTA is displayed
- **WHEN** the user hovers the pill
- **THEN** it SHALL fill with the accent color `#1a73e8` with white text

### Requirement: Floating action bar

The system SHALL render a fixed vertical dark action bar on the left
edge with icon buttons — static markup, zero JS.

#### Scenario: Action bar content

- **GIVEN** the page is rendered on a desktop screen
- **WHEN** the left edge is displayed
- **THEN** it SHALL show a vertical dark-navy bar with five white icon
  buttons (Price tag, Home, Share, Download, Add to collection)
- **AND** each button SHALL carry an accessible name (`aria-label` +
  `title`)
- **AND** the bar SHALL be hidden below the `lg` breakpoint
- **AND** it SHALL live inside the hero region

### Requirement: Services section

The system SHALL render a services section with three cards describing
the personal-branding offer.

#### Scenario: Services cards

- **GIVEN** the services section is displayed
- **WHEN** the cards are rendered
- **THEN** they SHALL appear in a three-column grid on `md`+
- **AND** each card SHALL show an icon in a frost tile (Palette,
  PenTool, Sparkles), a title (Brand Identity, Web Design, Personal
  Branding) and a short description
- **AND** the section SHALL carry the heading "Services" on `bg-mist`

### Requirement: Projects showcase

The system SHALL render a numbered showcase grid of six project cards,
each with a number, name, description and an accent CTA button.

#### Scenario: Showcase grid

- **GIVEN** the projects section is displayed
- **WHEN** the cards are rendered
- **THEN** they SHALL appear in a two-column grid numbered 01–06
- **AND** each card SHALL show its number, name (Branding for Creatives,
  Freelancer Portfolio, Photography Site, Agency Website, Consultant
  Resume, Artist Showcase), a one-line description and a "Download
  template" accent button carrying the shared Button's merged class set
- **AND** the section SHALL carry the heading "Projects"

#### Scenario: Card CTA hover

- **GIVEN** a showcase card is displayed
- **WHEN** the user hovers its CTA button
- **THEN** the button SHALL fill with the darker accent `#1557b0`

### Requirement: Clients strip

The system SHALL render a client logo strip.

#### Scenario: Logo strip

- **GIVEN** the clients section is displayed
- **WHEN** the logos are rendered
- **THEN** they SHALL appear as a row of six grayscale seeded placeholder
  images (160×80) that lose the grayscale filter on hover
- **AND** the section SHALL carry the heading "Clients" on `bg-mist`

### Requirement: Experience timeline

The system SHALL render a vertical experience timeline.

#### Scenario: Timeline entries

- **GIVEN** the experience section is displayed
- **WHEN** the timeline is rendered
- **THEN** it SHALL show four entries, each with a period ("2022 —
  Present" …), a role and a company
- **AND** entries SHALL be ordered newest first inside an `<ol>` with an
  accent connecting line and dot markers
- **AND** the section SHALL carry the heading "Experience" on
  `bg-frost`

### Requirement: Contact section

The system SHALL render a contact section with a validated form (React
island, `client:load`) and static contact details.

#### Scenario: Contact form

- **GIVEN** the contact section is displayed
- **WHEN** the user submits the form with a valid name, email and
  message
- **THEN** the form SHALL be replaced by a `role="status"` success
  message
- **AND** submitting with an empty name, an invalid email or an empty
  message SHALL show a `role="alert"` error and keep the form
- **AND** the form SHALL ship `noValidate` and use the shared Button
  for its submit

#### Scenario: Contact details

- **GIVEN** the contact section is displayed
- **WHEN** it is rendered
- **THEN** the heading "Contact" and an intro line SHALL be static
- **AND** the details list SHALL show email (`mailto:`), phone
  (`tel:`) and location rows with Mail/Phone/MapPin glyphs next to the
  form

### Requirement: Footer

The system SHALL render a dark footer with a copyright line and a
Component Dock credit link.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Persona" wordmark + tagline (→ `#home`),
  the six nav links (each → its section id) and a copyright line
- **AND** the line SHALL end with an inline accent heart and the
  "Component Dock" credit linking to `https://www.componentdock.com/`
- **AND** the footer background SHALL be the dark navy `#1c1e26`

### Requirement: Page composition

The page SHALL be a single static document with the reference's section
order and no client JS beyond the two islands.

#### Scenario: Full page render

- **GIVEN** the page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the order SHALL be header → hero (+ action bar) → services →
  projects → clients → experience → contact → footer
- **AND** exactly TWO `<astro-island>` elements SHALL ship, both
  `client="load"` (Header, ContactForm)
- **AND** every anchor SHALL resolve to a real section id (0 dead
  `href="#"`, 0 `href="/"`)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock in the page's copyright line.

#### Scenario: Footer attribution

- **GIVEN** the footer is rendered
- **WHEN** the copyright line is read
- **THEN** it SHALL credit Component Dock and link to
  `https://www.componentdock.com/`

### Requirement: No source-site references in the application

The application SHALL NOT carry the source design's provenance: no file
under `apps/persona/` may contain the source site's name, its domain or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recognition SHALL be given to Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/persona/` is inspected (excluding
  `node_modules`, `dist`, `.astro`)
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it, and the source template's name SHALL occur zero times
- **AND** the build-output test SHALL assert these words as assembled
  runtime strings (per docs/verification.md) so the test file itself
  carries no provenance literal

## Verification checklist

- [ ] `npx openspec validate --specs` passes for this spec
- [ ] App typechecks (`npx astro check` clean for `apps/persona`)
- [ ] Tests at 100% coverage (lines/functions/branches/statements) for
      the app's instrumented source (the two islands + `data.ts`;
      `.astro` files are excluded from the coverage tool and verified by
      `astro check` + the build-output test)
- [ ] Build succeeds (`npm run build -w @free-astro-templates/persona`)
- [ ] Section order matches the reference 1:1 (header → hero + action
      bar → services → projects → clients → experience → contact →
      footer)
- [ ] Design tokens from the reference used in `@theme` (accent
      #1a73e8, accent-dark #1557b0, navy #1c1e26, ink #111827, body
      #374151, meta #4b5563, mist #f8fafc, frost #f0f4ff, primary scale
      for the shared Button, system sans-serif — no webfont link)
- [ ] Header island: wordmark + tagline, dot-separated uppercase links,
      scroll > 80px → `bg-navy/90` blur, hamburger → dialog with all
      six links + close paths
- [ ] Static hero: blurred seeded photo, 3-line bold white headline,
      white pill CTA → `#contact` (hover → accent)
- [ ] Static action bar: five icon buttons with accessible names,
      desktop only, inside the hero
- [ ] Static bands: services 3-col grid, projects numbered 01–06 with
      shared-Button-class CTAs, clients grayscale strip, experience
      timeline, footer with heart credit
- [ ] Contact island: validation → `role="alert"`, success →
      `role="status"`, form unmounts on success, shared Button submit
- [ ] Placeholder images are seeded picsum (no copied assets); lucide
      geometry inline SVG in static bands, lucide-react in islands
- [ ] `build-output.test.ts` asserts the export: title, section order,
      exactly two collapsed islands, image seeds, anchor targets and
      the Component Dock footer link
- [ ] `TEMPLATES.md` updated by the implementer (`[~]` → `[x]` on all
      five Personal Wordpress Themes rows)
- [ ] README status counts regenerated after bookkeeping
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to the source site or source template name in any
      app file or filename — provenance stays in this spec, TEMPLATES.md
      and the commit
