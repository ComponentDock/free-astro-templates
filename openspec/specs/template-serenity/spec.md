# Template: Serenity (Spa & Beauty)

## Purpose

Serenity is a single-page spa & beauty center template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib free "Energen" design (see TEMPLATES.md — Beauty & Spa
category), built under the monorepo stack: Astro static output +
Tailwind CSS 4 + TypeScript, with React islands only where the design
needs behaviour.

The original is a gold-accented spa page: a full-height hero ("Spa &
Beauty Center"), an intro band ("Benefits of Doing Spa & Massage" with
Book Your Treatment / Great Gift Packages / Special Offer & Deal
cards), a services row (Aromatherapy, Skin Care, Herbal Spa, Body
Massage), a Treatments grid (Salt & Aroma, Hydro, Hot Stone, Aroma), a
Spa/Massage Therapies section (Relaxation, Athlete, Thai, Rose),
pricing tables (Year/Monthly/Weekly Cards — "Enjoy All The Features"),
a "Successful Stories" testimony band, a counter band, a "Recent Posts"
blog row, a "See the latest photos" gallery, and a footer with Popular
Links / Quick Links / "Have a Questions?". Serenity recreates that
structure section-for-section with matching layout, colors,
typography, and content types (no source assets copied).

Exactly ONE React island ships: `Navbar` — the sticky bar carries the
dark-mode toggle (the reference persists `serenity-theme` in
localStorage and flips the `.dark` class on `<html>`) and the
`lg:hidden` mobile drawer; both are genuine behaviour. Everything else
— Hero, Intro, Services, Treatments, Therapies, Pricing, Testimony,
Counter, Blog, Gallery and the Footer chrome — is static `.astro`:
the reference wires no other behaviour, so islanding those would ship
JS the design does not need. The static surfaces are verified by
`npx astro check` plus the build-output test (see
docs/verification.md).

## Design reference (replication findings)

- **Original:** ColorLib "Energen" — free spa & beauty website
  template (source link recorded in TEMPLATES.md only).
- **Primary reference:** the React recreation at
  `free-react-templates/apps/serenity` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour, anchor map).
- **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/energen/` + the TEMPLATES.md
  screenshot (`energen-free-template.jpg`).
- **Section order (1:1):**
  1. Navbar (island): sticky bar — "Serenity." wordmark → `#home`
     (aria-label "Serenity home"), seven desktop links (Home, About,
     Treatments, Specialists, Pricing, Blog, Contact), the dark-mode
     toggle (Moon ↔ Sun glyph, `serenity-theme` persisted) and the
     `lg:hidden` menu button (Menu ↔ X, aria-expanded) whose
     `aria-label="Mobile"` drawer renders only while open.
  2. Hero (`#home`): eyebrow "Relax · Rejuvenate · Restore", the h1
     "Spa & Beauty Center" (Prata, uppercase, wide tracking), a gold
     rule, the copy paragraph and two pill CTAs (Get in Touch →
     `#contact`, Contact → `#about`) over a seeded 1920×1280 photo
     under a white/70 wash, `min-h-[88vh]`.
  3. Intro (`#about`): h2 "Benefits of Doing Spa & Massage" + three
     icon cards (Book Your Treatment / Great Gift Packages / Special
     Offer & Deal).
  4. Services (`#services`, `bg-fog`): eyebrow "Services", h2 "Spa &
     Wellness Services" + four icon cards (Aromatherapy, Skin Care,
     Herbal Spa, Body Massage).
  5. Treatments (`#treatments`): eyebrow "Treatments", h2 "Signature
     Treatments" + four photo tiles (Salt & Aroma, Hydro, Hot Stone,
     Aroma) with gradient captions.
  6. Therapies (`#therapies`, `bg-fog`): eyebrow "Spa Therapies", h2
     "Massage Therapies" + four icon cards (Relaxation, Athlete,
     Thai, Rose).
  7. Pricing (`#pricing`): eyebrow "Pricing Tables", h2 "Pricing
     Treatments" + three cards (Year Card $449 / Monthly Card $200 /
     Weekly Card $85 — "Enjoy All The Features" with four checked
     features and a "Get Started" outline pill → `#contact`).
  8. Testimony (`#testimony`, `bg-night`): eyebrow "Testimony", h2
     "Successful Stories" + three blockquotes (Gabby Smith, Floyd
     Weather, James Dee — all "Spa Visitor") over a seeded photo at
     30% opacity.
  9. Counter (`#counter`, `bg-night`): four stats (2560 Happy
     Customers, 60 Treatments, 50 Years of Experience, 100 Lesson
     Conducted) over a seeded photo at 25% opacity.
  10. Blog (`#blog`, `bg-fog`): eyebrow "Blog", h2 "Recent Posts" +
      three post cards ("Is wellness the new luxury" Sep 25 2019,
      "Spa rituals for a calmer mind" Sep 12 2019, "Why regular
      massage matters" Aug 30 2019) with date rows and Read More.
  11. Gallery (`#gallery`): eyebrow "Gallery", h2 "See the latest
      photos" + eight seeded 600×600 tiles (2 / 4 columns).
  12. Footer (`#contact`, `bg-night`): "Serenity." wordmark + blurb +
      four brand social circles (Instagram, Twitter, Facebook,
      YouTube), Popular Links, Quick Links, "Have a Questions?"
      (MapPin / Phone / Mail rows), then the © bar "© <year> Serenity
      — Free Astro Template" and the Component Dock credit.
- **Design tokens extracted from the React reference's `@theme`
  block** (which measured them from the reference stylesheet):
  - Brand color: **#d9bf77** (gold — accents, buttons, headings) with
    dark text **#212529** (ink / night), muted body **#a6a6a6**
    (mist), light band **#f8f9fa** (fog), border **#e9ecef** (line).
  - Fonts: body **"Open Sans"** (300 weight) and hero h1 **"Prata"**
    serif (uppercase, letter-spacing 15px) via one Google Fonts link.
  - Buttons: gold filled, uppercase, wide letter-spacing; outline
    variant for secondary CTAs.
  - Sections: white alternating with `bg-fog` bands; dark
    testimony/counter/footer bands.
- **Recreation decisions:** the Navbar island keeps the reference's
  persisted dark toggle (`serenity-theme`, guarded with
  `typeof window !== 'undefined'` so the server render ships light)
  and its drawer; the Hero and every content band are static `.astro`;
  lucide geometries are extracted into `glyphs.ts` and rendered by
  `Icon.astro` (static) / `Glyph.tsx` (island) — no icon package
  ships; all images are picsum-seeded
  (`picsum.photos/seed/serenity-*/w/h`); Google Fonts via `<link>`.

Serenity lives in `apps/serenity` and uses shared components from
`packages/ui` (the Navbar island renders the shared `ButtonLink`-free
chrome; static CTAs ship cn()-resolved class strings where the React
reference used `ButtonLink`).

## Design tokens

| Token | Value     | Evidence in the reference                               |
| ----- | --------- | ------------------------------------------------------- |
| Brand | `#d9bf77` | gold accents/buttons — React `@theme` (`--color-brand`) |
| Ink   | `#212529` | body text — React `@theme` (`--color-ink`)              |
| Mist  | `#a6a6a6` | muted body — React `@theme` (`--color-mist`)            |
| Fog   | `#f8f9fa` | light section bands — React `@theme` (`--color-fog`)    |
| Line  | `#e9ecef` | card borders — React `@theme` (`--color-line`)          |
| Night | `#212529` | dark bands/footer — React `@theme` (`--color-night`)    |

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar (React island,
`client:load`) with the site name "Serenity", a "Home" link, seven
section links, a dark-mode toggle button and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Serenity page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Serenity" (aria-label
  "Serenity home") linking to `#home` and the seven links Home,
  About, Treatments, Specialists, Pricing, Blog and Contact
- **AND** the navbar SHALL show a dark-mode toggle button and the
  `lg:hidden` menu button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the choice SHALL be persisted as `serenity-theme`
  (`dark` / `light`) and restored on the next mount

#### Scenario: Mobile drawer

- **GIVEN** the navbar is rendered below the `lg` breakpoint
- **WHEN** the user presses the menu button
- **THEN** a `Mobile` navigation SHALL open (aria-expanded true) and
  close again on the button or when one of its links is chosen

### Requirement: Welcome hero

The system SHALL render a full-width hero section with a headline.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show a level-1 headline "Spa & Beauty Center", the
  eyebrow "Relax · Rejuvenate · Restore", the copy paragraph and the
  two pill CTAs "Get in Touch" (→ `#contact`) and "Contact" (→
  `#about`) over a seeded background photo

### Requirement: Intro cards

The system SHALL render an intro section with a heading and three
cards.

#### Scenario: Intro content

- **GIVEN** the page is rendered
- **WHEN** the intro section is displayed
- **THEN** it SHALL show the heading "Benefits of Doing Spa & Massage"
- **AND** it SHALL render three cards (Book Your Treatment, Great
  Gift Packages, Special Offer & Deal)

### Requirement: Services

The system SHALL render a "Services" section with at least four icon
cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Spa & Wellness Services"
- **AND** it SHALL render four icon cards (Aromatherapy, Skin Care,
  Herbal Spa, Body Massage)

### Requirement: Treatments

The system SHALL render a "Treatments" section with at least four
tiles.

#### Scenario: Treatments grid

- **GIVEN** the page is rendered
- **WHEN** the treatments section is displayed
- **THEN** it SHALL show the heading "Signature Treatments"
- **AND** it SHALL render four treatment tiles (Salt & Aroma, Hydro,
  Hot Stone, Aroma) with seeded photos

### Requirement: Therapies

The system SHALL render a therapies section with at least four cards.

#### Scenario: Therapy cards

- **GIVEN** the page is rendered
- **WHEN** the therapies section is displayed
- **THEN** it SHALL show the headings "Spa Therapies" and "Massage
  Therapies"
- **AND** it SHALL render four therapy cards (Relaxation, Athlete,
  Thai, Rose)

### Requirement: Pricing tables

The system SHALL render a "Pricing Treatments" section with at least
three pricing cards.

#### Scenario: Pricing cards

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Pricing Treatments"
- **AND** it SHALL render three pricing cards (Year Card $449, Monthly
  Card $200, Weekly Card $85), each with "Enjoy All The Features",
  four checked features and a "Get Started" link at `#contact`

### Requirement: Testimony band

The system SHALL render a "Successful Stories" testimony band.

#### Scenario: Testimony content

- **GIVEN** the page is rendered
- **WHEN** the testimony band is displayed
- **THEN** it SHALL show the heading "Successful Stories"
- **AND** it SHALL render three blockquotes attributed to Gabby
  Smith, Floyd Weather and James Dee (role "Spa Visitor")

### Requirement: Counter band

The system SHALL render a stats counter band.

#### Scenario: Counter content

- **GIVEN** the page is rendered
- **WHEN** the counter band is displayed
- **THEN** it SHALL show the four stats 2560 Happy Customers, 60
  Treatments, 50 Years of Experience and 100 Lesson Conducted

### Requirement: Blog posts

The system SHALL render a "Recent Posts" section with at least three
post cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Recent Posts"
- **AND** it SHALL render three post cards with their titles and
  dates (Is wellness the new luxury / Spa rituals for a calmer mind /
  Why regular massage matters)

### Requirement: Gallery

The system SHALL render a gallery section with the heading "See the
latest photos" and at least six photo tiles.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the heading "See the latest photos"
- **AND** it SHALL render eight seeded photo tiles with alt text

### Requirement: Footer

The system SHALL render a footer with the site name and link columns.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **THEN** it SHALL show the site name "Serenity", the four brand
  social circles (Instagram, Twitter, Facebook, YouTube), the link
  columns Popular Links and Quick Links, the "Have a Questions?"
  contact rows (address, phone, email) and the © bar "© <year>
  Serenity — Free Astro Template"

### Requirement: Full page composition

The system SHALL compose all sections inside the main landmark in the
original's order.

#### Scenario: Full page render

- **GIVEN** the Serenity page is built
- **WHEN** the exported HTML is loaded
- **THEN** the page SHALL compose navbar, hero, intro, services,
  treatments, therapies, pricing, testimony, counter, blog, gallery,
  and footer inside the main landmark in the original's order
- **AND** the document title SHALL be "Serenity — Spa & Beauty"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer (AGENTS.md rule
5). The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/serenity/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the PR; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/serenity/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] `npm run spec:validate` passes.
- [x] `npx astro check` clean for `apps/serenity` (0 errors).
- [x] `npx eslint .` exits 0.
- [x] `npx vitest run` passes with 100% statements / branches /
      functions / lines on the island code (Navbar, Glyph) plus the
      build-output test asserting the exported HTML.
- [x] `npm run build` succeeds (`apps/serenity/dist/` produced).
- [x] Section order matches the original 1:1 (navbar → hero → intro →
      services → treatments → therapies → pricing → testimony →
      counter → blog → gallery → footer).
- [x] Design tokens applied: brand gold #d9bf77 (buttons, accents,
      headings), ink #212529, mist #a6a6a6, fog #f8f9fa bands, line
      #e9ecef borders, Open Sans body + Prata serif hero h1 (uppercase,
      wide letter-spacing).
- [x] Hero is full-height (`min-h-[88vh]`) with a seeded picsum
      background photo and the "Spa & Beauty Center" h1.
- [x] Intro/Services/Therapies/Pricing/Blog sections render their
      full card sets (3 intro cards, 4 services, 4 treatments, 4
      therapies, 3 pricing, 3 blog posts, 8 gallery tiles).
- [x] All images are picsum-seeded placeholders (no source assets).
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
