# Template: Rivulet (Photography Blog)

## Purpose

Rivulet is a single-page dark photography blog landing page ported
into the free-astro-templates monorepo: a fixed droplet-logo header
with a full-screen navy menu, a full-height particle hero carrying an
uppercase headline and a quote, five full-screen photographic post
sections (dark overlay, uppercase date/category/title, serif excerpt,
READ MORE / WATCH VIDEO), a white testimonials slider with a giant
quote glyph, and a near-black footer with a pulsing coral heart, four
social marks and a back-to-top control.

It is an Astro recreation of the ColorLib **"Droppler"** entry in
TEMPLATES.md, built under a different name with the monorepo stack:
Astro (static output) + React islands only where behaviour demands it +
Tailwind CSS 4 + TypeScript. The React pipeline's finished
`apps/rivulet` port is the primary reference — it already implemented
this design faithfully (its spec `openspec/specs/template-rivulet/spec.md`
records the analyzed source, stylesheet tokens and live-preview DOM
findings); this spec records the Astro-specific translation decisions
on top of it.

## Design reference (replication findings)

- **Original:** ColorLib "Droppler" — photography blog template
  (source: https://colorlib.com/wp/template/droppler/); screenshot
  `droppler-photography-blog-website-template.jpg` recorded in
  TEMPLATES.md.
- **Primary reference:** the React repo's `apps/rivulet` source
  (`App.tsx`, `data.ts`, `index.css`, `components/*`) — read
  2026-12-28. Its spec records the stylesheet token analysis (navy
  `#2b3344` canvas, overlay `#343451`, footer `#191919`, coral
  `#e76f7d` accent) and the live-preview DOM order.
- **Structure (1:1 with the React port; section order from the React
  reference):**
  1. Header (the FIRST React island, `client:load`, the entire
     `<header>`): `fixed inset-x-0 top-0 z-50`, droplet logo link
     LEFT (`aria-label="Rivulet home"`), burger toggle RIGHT
     (`h-11 w-11`, `aria-label` Open/Close menu, `aria-expanded`).
     **Behaviour:** the toggle reveals a `fixed inset-0 bg-navy`
     `nav[aria-label="Menu"]` with the six entries Home, About,
     About 2, About 3, Gallery, Contact (`font-bold uppercase
tracking-wider`, `hover:text-accent`), every entry closing the
     menu on click; the menu ships closed in the export.
  2. Hero (`aria-label="Hero"`, static `.astro`): `min-h-screen
bg-navy`, a 22-dot particle overlay (absolute spans,
     `animate-particle-drift`, deterministic `left/top/size` per the
     reference formula, `animation-delay` `(i%7)*0.6s`, duration
     `(4+i%5)s`), the `h1` "DESIGNER. PHOTOGRAPHER. BLOGGER."
     (uppercase, `md:text-[56px] md:leading-[60px]`), the quote
     paragraph `text-white/70 max-w-[870px] md:text-[26px]`, and the
     scroll pill (`role="img"` `aria-label="Scroll down"`,
     `animate-scroll-bounce absolute bottom-7 h-[60px] w-[35px]
rounded-[25px] border border-white` with its white dot).
  3. Post sections ×5 (`aria-label=<post title>`, static `.astro`,
     one per `posts` entry): `min-h-screen` with
     `background-image: url(picsum 1600×900)` `bg-cover bg-fixed
bg-center`, a `bg-overlay/70` scrim, then the centred column —
     date (`text-xl font-bold uppercase tracking-wide`), categories
     (`text-white/80`), `h2` title (uppercase, `md:text-[56px]`),
     serif excerpt (`font-serif md:text-[36px] md:leading-[50px]
text-white/90`), and the action row: READ MORE with a lucide
     arrow-right, plus WATCH VIDEO with a circled play glyph only
     when the post `hasVideo` (posts 2 and 4).
  4. Testimonials (the SECOND React island, `client:load`): white
     band `py-24`, the giant `“` glyph (`font-serif text-[270px]
text-quote`, centred, `aria-hidden`), the `blockquote` quote
     (`font-serif md:text-[36px] text-navy`), the uppercase author,
     then Previous/Next round buttons (`border-navy/20`, hover
     accent) with three `h-3 w-3` dots (`aria-current` on the active
     one, `bg-accent` active / `bg-navy/20` inactive) — wrap-around
     in both directions. The export ships quote 1.
  5. Footer (static `.astro`, `bg-footer`): the three-part row —
     droplet logo (`h-14 w-14 border-[10px] border-white`), the
     copyright line "© <year> All rights reserved | This template is
     made with ♥ by Component Dock" (the heart is
     `animate-heart-pulse text-accent`, the credit links
     https://www.componentdock.com/ `target="_blank" rel="noreferrer"`
     branded "Component Dock"), and the four social links Twitter,
     Linkedin, Dribbble, Instagram (`aria-label`ed, `h-5 w-5`
     `fill="currentColor"` marks). A fixed back-to-top link sits
     `right-5 bottom-5` (`bg-white/10`, hover accent).
- **Design tokens (from the React port's `@theme`):** navy `#2b3344`
  (canvas, hero, testimonials text), overlay `#343451` (post scrim),
  footer `#191919`, quote `#3b455b` (giant glyph), muted `#757b88`
  (copyright text), accent `#e76f7d` (heart, hovers, active dot);
  Montserrat (UI/headings, `--font-sans`) + PT Serif (quotes/excerpts,
  `--font-serif`) via ONE Google Fonts `<link>`; three `@keyframes`
  — `particle-drift`, `heart-pulse`, `scroll-bounce` — exposed as
  `--animate-*` utilities; base layer paints `body` `#2b3344` on
  `#ffffff` text.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/rivulet-post-N/1600/900`, five background
  panels, no `<img>` at all); droplet logo → inline SVG recreated in
  `DropletLogo.tsx` (island) + `DropletLogo.astro` (footer); brand
  marks → inline SVG `BrandIcon.astro` (footer only — no island
  renders them); lucide glyphs in the islands (Menu, X, ChevronLeft,
  ChevronRight) via `lucide-react`, the static bands' glyphs
  (arrow-right, play, arrow-up, heart) via `Icon.astro` with the
  identical geometry; no assets copied.
- **Anchor policy:** the reference's dead `href="#"` anchors render as
  `href="#home"` (the repo convention) and the header island carries
  `id="home"` so the target genuinely exists; zero `href="#"` ship.
- **Island split (two islands):** `Header` (menu state) and
  `Testimonials` (slider state), both `client:load`. Hero, the five
  post sections, the footer, `DropletLogo.astro` and `BrandIcon.astro`
  are static — the reference wires no behaviour to them (the
  back-to-top control is a plain anchor, hovers are CSS).

## Requirements

### Requirement: Fixed header and full-screen menu

The system SHALL render the fixed droplet-logo header whose burger
toggle reveals a full-screen navy menu.

#### Scenario: Header chrome

- **GIVEN** the page is loaded
- **WHEN** the header renders
- **THEN** it SHALL be fixed to the viewport top (`z-50`) with the
  droplet logo left and the burger button right
- **AND** the logo link SHALL be labelled "Rivulet home" and resolve
  to `#home`, which the header itself carries as its id
- **AND** the toggle SHALL carry `aria-expanded="false"` and the
  accessible name "Open menu" while the menu is closed

#### Scenario: Menu opens

- **GIVEN** the menu is closed
- **WHEN** the user activates the toggle
- **THEN** a `nav[aria-label="Menu"]` SHALL cover the viewport over a
  `#2b3344` fill with the entries Home, About, About 2, About 3,
  Gallery and Contact
- **AND** the toggle SHALL read "Close menu" with
  `aria-expanded="true"`

#### Scenario: Menu closes

- **GIVEN** the menu is open
- **WHEN** the user activates the toggle again, or activates any menu
  entry
- **THEN** the menu SHALL be removed from the DOM
- **AND** the toggle SHALL return to "Open menu" with
  `aria-expanded="false"`

### Requirement: Particle hero

The system SHALL render the full-height navy hero with the drifting
particle overlay, the uppercase headline, the quote and the scroll
indicator.

#### Scenario: Headline and quote

- **GIVEN** the hero is displayed
- **WHEN** it renders
- **THEN** the `h1` SHALL read "DESIGNER. PHOTOGRAPHER. BLOGGER." in
  uppercase white Montserrat, `md:text-[56px]`
- **AND** the quote SHALL sit beneath it in `text-white/70` at
  `max-w-[870px]`

#### Scenario: Particles and scroll pill

- **GIVEN** the hero is displayed
- **WHEN** it renders
- **THEN** it SHALL contain 22 absolutely-positioned white dots with
  the `animate-particle-drift` class and staggered delays/durations
- **AND** the scroll indicator SHALL be a `role="img"` element
  labelled "Scroll down" bouncing at the section bottom

### Requirement: Full-screen post sections

The system SHALL render one full-screen photographic section per
post, each with its dark overlay, uppercase meta, serif excerpt and
action links.

#### Scenario: Section anatomy

- **GIVEN** a post section is displayed
- **WHEN** it renders
- **THEN** it SHALL be `min-h-screen` with a fixed-attachment
  1600 × 900 seeded picsum background and a `#343451` scrim at 70 %
  opacity
- **AND** it SHALL show the date, the categories line, the uppercase
  `h2` title and the serif PT Serif excerpt, centred in white

#### Scenario: READ MORE and WATCH VIDEO

- **GIVEN** a post section is displayed
- **WHEN** its action row renders
- **THEN** READ MORE SHALL always be present with a trailing
  arrow-right glyph
- **AND** WATCH VIDEO with its circled play glyph SHALL appear only
  for posts whose `hasVideo` is true (posts 2 and 4)
- **AND** both SHALL be `#home` anchors — no dead `href="#"` ships

### Requirement: Testimonials slider

The system SHALL render the white testimonials band as a rotating
quote slider with arrow and dot controls.

#### Scenario: Initial state

- **GIVEN** the testimonials band is displayed
- **WHEN** it renders
- **THEN** it SHALL show the decorative `“` glyph in `#3b455b` at
  270 px, the first quote as a `blockquote` and its uppercase author
- **AND** the active dot SHALL carry `aria-current="true"`

#### Scenario: Next wraps forward

- **GIVEN** the slider shows quote 1
- **WHEN** the user activates "Next quote" three times in a row
- **THEN** it SHALL show quotes 2, 3 and then wrap back to 1

#### Scenario: Previous wraps backward

- **GIVEN** the slider shows quote 1
- **WHEN** the user activates "Previous quote"
- **THEN** it SHALL show quote 3

#### Scenario: Dot jump

- **GIVEN** the slider is displayed
- **WHEN** the user activates "Go to quote 3"
- **THEN** the third quote SHALL be shown inside the
  `role="group"` carousel region

### Requirement: Footer

The system SHALL render the near-black footer with the copyright
line, the Component Dock attribution, four social marks and the
back-to-top control.

#### Scenario: Copyright and credit

- **GIVEN** the page is scrolled to the footer
- **WHEN** it renders on `#191919`
- **THEN** it SHALL show the droplet logo, the line "© <year> All
  rights reserved | This template is made with ♥ by Component Dock"
  with a pulsing `#e76f7d` heart
- **AND** the credit SHALL link to https://www.componentdock.com/
  branded "Component Dock" with `target="_blank" rel="noreferrer"`

#### Scenario: Socials and back-to-top

- **GIVEN** the footer is displayed
- **WHEN** it renders
- **THEN** it SHALL show four `aria-label`ed links — Twitter,
  Linkedin, Dribbble, Instagram — as `fill="currentColor"` marks
- **AND** a fixed "Back to top" anchor SHALL sit at the viewport's
  bottom-right corner

### Requirement: Page composition

The page SHALL ship as static `.astro` bands plus exactly two React
islands, both `client:load`.

#### Scenario: Island split

- **GIVEN** the built page
- **WHEN** it is inspected
- **THEN** the two islands SHALL be Header and Testimonials (both
  `client:load`)
- **AND** the hero, the five post sections and the footer SHALL be
  static `.astro` markup with no client JS

#### Scenario: Collapsed island state in the export

- **GIVEN** the built page
- **WHEN** the islands' server-rendered markup is inspected
- **THEN** the menu SHALL be absent, the burger SHALL read "Open
  menu", the testimonial slider SHALL show quote 1 with three dots
- **AND** no island state (menu panel, quotes 2/3) SHALL ship as
  rendered markup beyond quote 1

### Requirement: Typography and tokens

The system SHALL load Montserrat + PT Serif from Google Fonts and
declare the six brand tokens in `@theme`.

#### Scenario: Fonts

- **GIVEN** the page head
- **WHEN** it renders
- **THEN** exactly ONE Google Fonts stylesheet link SHALL load
  `Montserrat:wght@400;700` and `PT Serif:ital,wght@0,400;0,700;1,400`
- **AND** two `preconnect` hints SHALL precede it

#### Scenario: Compiled tokens

- **GIVEN** the built CSS
- **WHEN** it is inspected
- **THEN** `--color-navy:#2b3344`, `--color-overlay:#343451`,
  `--color-footer:#191919`, `--color-quote:#3b455b`,
  `--color-muted:#757b88` and `--color-accent:#e76f7d` SHALL be
  present together with `--font-sans:"Montserrat"` and
  `--font-serif:"PT Serif"`
- **AND** the three keyframes (`particle-drift`, `heart-pulse`,
  `scroll-bounce`) SHALL compile into the shipped stylesheet

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/rivulet/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/rivulet/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-rivulet`.
- [x] App renders all five bands in the order above (header → hero →
      five post sections → testimonials → footer).
- [x] Header is fixed with the droplet logo and the burger; the menu
      opens full-screen with all six entries, closes on toggle and on
      entry click; `aria-expanded` flips both ways; no anchor is a
      dead `href="#"`; the header carries `id="home"`.
- [x] Hero shows the uppercase h1, the quote, exactly 22
      `animate-particle-drift` dots and the "Scroll down" pill.
- [x] Five post sections each have the seeded 1600 × 900 background,
      the `bg-overlay/70` scrim, uppercase meta/title and the serif
      excerpt; READ MORE on all five, WATCH VIDEO only on posts 2
      and 4.
- [x] Testimonials shows the 270 px quote glyph, quote 1 with its
      author, wrap-around Next/Previous and dot jumps with
      `aria-current` on the active dot.
- [x] Footer is `#191919` with the pulsing coral heart, the © line,
      the Component Dock `target="_blank"` credit, four `aria-label`
      socials and the fixed back-to-top anchor.
- [x] Tokens live in `@theme` (`#2b3344`, `#343451`, `#191919`,
      `#3b455b`, `#757b88`, `#e76f7d`, Montserrat, PT Serif) and the
      painted ones compile into the shipped CSS — asserted
      token-by-token by the build-output test.
- [x] Exactly TWO React islands (Header, Testimonials, both
      `client:load`); every other band is static `.astro`.
- [x] All imagery is seeded picsum placeholders
      (`picsum.photos/seed/rivulet-post-*`); no `<img>` ships and no
      assets were copied.
- [x] No app file mentions ColorLib, the source domain or the source
      name; no copied assets.
- [x] `npx astro check` clean for this app.
- [x] `npx vitest run` all green with 100% statements/branches/
      functions/lines (`.astro` files excluded from coverage — verified
      by `astro check` + the build-output test instead).
- [x] `npm run build` succeeds (dist/ produced).
