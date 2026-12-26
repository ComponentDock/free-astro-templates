# Template: Halcyon (Spa & Wellness)

## Purpose

Halcyon is a single-page spa & wellness template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "Wellspa" website
template design (see TEMPLATES.md), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with
React islands only where the design genuinely needs behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Wellspa" — spa & wellness single-page template
  (source: https://colorlib.com/wp/template/wellspa/).
- **Primary reference:** the React recreation under `apps/halcyon` in
  /root/free-react-templates — the same design already ported faithfully
  (section-for-section layout, copy, colors, fonts, responsive behaviour),
  translated here from Vite/React into Astro pages + islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/wellspa/ and the TEMPLATES.md
  screenshot (`wellspa-free-template.jpg`): light/white body, dark warm
  hero, peach/coral accents, serif headings.
- **Section order (1:1):**
  1. Header: fixed navbar over the hero, serif wordmark "Halcyon." left,
     right nav (Home / About / Services / Gallery / Blog / Contact) in
     white, active link in peach, "Dark mode" pill toggle, `lg:hidden`
     hamburger opening a fullscreen drawer with the same links.
  2. Hero cover: full-height photo with `rgba(0,0,0,0.3)` overlay — h1
     "Spa Which You Love" (serif, white), supporting paragraph, peach pill
     "Learn More" → `#about`.
  3. About (`#about`): left column "Halcyon Spa & Wellness" serif
     heading, bold sub-paragraph, plain paragraph, then 4 circular social
     icons (twitter, instagram, facebook, linkedin); right column: two
     overlapping photos.
  4. Services (`#services`): centered "Our Services" heading with a peach
     underline bar, 4 cards (image + serif title + text): Body Shrub,
     Relax Massage, Facial Spa, Body Shrub.
  5. Discount CTA: section on `rgba(255,161,136,0.1)` background —
     centered peach serif "Get 20% discount" heading, lead paragraph,
     peach pill "Contact us" → `#footer`.
  6. Features: parallax background image with dark overlay, white "Spa
     Features" heading + peach bar, 4 bordered cards (hover
     `rgba(255,255,255,0.1)`): peach icon + white title + muted text —
     Relaxing Massage (waves), Candle (flame), Bathrobe (shirt), Hot
     Stones (mountain).
  7. Testimonials (`#testimonials`): centered heading, carousel of three
     testimonial cards (circular author photo + name + quote) with
     wrap-around Prev/Next pill buttons.
  8. Big quote: left column large serif quote with peach opening/closing
     quote marks, attribution "— Jean Doe, Spa Customer"; right column:
     the same two overlapping photos as About.
  9. Footer (`#footer`): background photo with overlay, centered serif
     wordmark "Halcyon.", centered footer links (Home / About / Services /
     Contact), dark-variant social icons, copyright bar, Component Dock
     credit.
- **Design tokens extracted from the reference stylesheet:**
  - Brand peach **`#ffa188`** (button bg, active nav link, heading
    underline bar, feature icons, quote marks). Button hover **`#ff8362`**
    / border hover **`#ff7955`**.
  - Dark slate **`#364d59`** (hero/features/footer surfaces), **`#212529`**
    body text, **`#f8f9fa`** light sections, **`#ced4da`** borders,
    **`#6c757d`** muted copy.
  - Fonts: **"Muli"** (body/nav sans), **"Playfair Display"** (serif
    headings/wordmark, weights 400/700/900) — ONE Google Fonts link.
  - Buttons: pill shape, white bold text; `.btn-primary` bg `#ffa188`,
    hover `#ff8362`.
  - Cards: features card `border: 1px solid rgba(255,255,255,0.2)`, hover
    `rgba(255,255,255,0.1)`; peach icon `h-9 w-9`.
- **Recreation decisions:** seeded `picsum.photos` placeholders
  (`halcyon-*` seeds) — never a copied asset; lucide geometry inline (no
  icon package); Muli + Playfair Display via Google Fonts `<link>`; peach
  `#ffa188` primary re-declared in `@theme static` (hover `#ff8362`);
  pill CTAs ship the shared ButtonLink `cn()` merge resolved with the real
  tailwind-merge as plain markup; the reference's "Made with ♥ by Free
  React Templates" credit is adapted to this recreation's branding
  ("by Halcyon"), per the repo's chrome rule.

Halcyon lives in `apps/halcyon`. Interactive behaviour is confined to TWO
React islands, both `client:load`:

- **Navbar** — dark-mode toggle (NO persistence: no localStorage, no head
  script; `.dark` flips on `<html>` for the session and unmount restores
  the light default, so the static export ships light) and the `lg:hidden`
  hamburger drawer (closed in SSR) with the same six links.
- **Testimonials** — the wrap-around Prev/Next carousel; the static export
  ships the first testimonial.

Everything else (Hero, About, Services, Discount, Features, BigQuote,
Footer, SocialLinks, Icon) is static `.astro` — the reference wires no
behaviour to those bands. `.astro` files are excluded from the coverage
provider (it cannot instrument them) and are verified instead by
`npx astro check` plus the build-output test asserting the exported HTML
(sections, copy, footer credit, tokens).

## Design tokens

| Token       | Value                                  | Evidence                                                 |
| ----------- | -------------------------------------- | -------------------------------------------------------- |
| Brand       | `#ffa188`                              | reference stylesheet paints it on buttons/nav/bars/icons |
| Brand hover | `#ff8362`                              | button hover state                                       |
| Slate       | `#364d59`                              | hero/features/footer surfaces                            |
| Ink         | `#212529`                              | body/heading text                                        |
| Paper       | `#f8f9fa`                              | alternating light sections                               |
| Line        | `#ced4da`                              | borders/dividers                                         |
| Mist        | `#6c757d`                              | secondary copy                                           |
| Fonts       | Muli (sans) + Playfair Display (serif) | Google Fonts `<link>`                                    |

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Halcyon", the page navigation, and a dark-mode toggle.

#### Scenario: Navbar content

- **GIVEN** the Halcyon page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Halcyon" in a serif font
- **AND** the navbar SHALL show navigation links for Home, About, Services,
  Gallery, Blog and Contact
- **AND** the navbar SHALL show a dark-mode toggle button labelled with
  the current mode

#### Scenario: Navbar active link

- **GIVEN** the page is rendered
- **WHEN** the user inspects the navigation
- **THEN** the Home link SHALL carry `aria-current="page"` and the brand
  peach text color

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL read "Light mode" while dark and "Dark mode"
  while light
- **AND** nothing SHALL persist the choice (no storage read/write); the
  static export SHALL ship the light default with no `dark` class

### Requirement: Mobile menu

The system SHALL show a hamburger menu on small screens that opens an
overlay with the same navigation links.

#### Scenario: Open mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user clicks the hamburger icon (aria-label "Open menu")
- **THEN** a menu overlay SHALL open listing Home, About, Services,
  Gallery, Blog and Contact

#### Scenario: Close mobile menu

- **GIVEN** the mobile menu is open
- **WHEN** the user clicks a link or the close button (aria-label "Close
  menu")
- **THEN** the overlay SHALL close

#### Scenario: Closed in the static export

- **GIVEN** the built `dist/index.html` is inspected
- **WHEN** the SSR output is read
- **THEN** the drawer SHALL be absent (no "Mobile menu" navigation)

### Requirement: Hero section

The system SHALL render a full-height hero with a background image, a dark
overlay, a headline, supporting copy and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a level-1 heading "Spa Which You Love" in a serif
  font
- **AND** it SHALL show a paragraph of supporting copy
- **AND** it SHALL show a "Learn More" pill button in the brand peach
  color linking to `#about`

### Requirement: About section

The system SHALL render an about section with a serif heading, paragraphs,
social icons and two overlapping photos.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the serif heading "Halcyon Spa & Wellness"
- **AND** it SHALL show a bold sub-paragraph and a plain paragraph
- **AND** it SHALL show circular social icons (twitter, instagram,
  facebook, linkedin) in the light variant
- **AND** it SHALL show two overlapping photos on the right

### Requirement: Services section

The system SHALL render a services section with a heading and four service
cards, each with an image, a title and a description.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services" with a peach underline
  bar
- **AND** it SHALL list service cards for Body Shrub, Relax Massage,
  Facial Spa and Body Shrub
- **AND** each card SHALL show an image, a serif title and a description

### Requirement: Discount call-to-action

The system SHALL render a discount section on a light peach background with
a heading, copy and a contact button.

#### Scenario: Discount content

- **GIVEN** the page is rendered
- **WHEN** the discount section is displayed
- **THEN** it SHALL show the heading "Get 20% discount" in the brand peach
  color
- **AND** it SHALL show a lead paragraph
- **AND** it SHALL show a "Contact us" pill button linking to `#footer`

### Requirement: Features section

The system SHALL render a features section over a background image with
four bordered cards, each with an icon, a title and a description.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show the heading "Spa Features" in white
- **AND** it SHALL list feature cards for Relaxing Massage, Candle,
  Bathrobe and Hot Stones
- **AND** each card SHALL show a peach lucide icon (waves / flame / shirt
  / mountain), a white title and a muted description

#### Scenario: Feature card hover state

- **GIVEN** a feature card is displayed
- **WHEN** the user hovers over it
- **THEN** the card SHALL lighten its background (`hover:bg-white/10`)

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading, a carousel
of testimonial cards (photo, name, quote) and prev/next controls.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Testimonials"
- **AND** it SHALL show the first testimonial (Mike Fisher) with a
  circular author photo, a name and a quote
- **AND** it SHALL show "Prev" and "Next" buttons

#### Scenario: Carousel cycling

- **GIVEN** the testimonials section is displayed
- **WHEN** the user clicks Next / Prev
- **THEN** the card SHALL cycle through Sarah Miles and Amelia Clarke and
  WRAP around at both ends

### Requirement: Big quote section

The system SHALL render a section with a large serif quote, attribution
and two overlapping photos.

#### Scenario: Big quote content

- **GIVEN** the page is rendered
- **WHEN** the big quote section is displayed
- **THEN** it SHALL show a large serif quote with the opening and closing
  quote marks in the brand peach color
- **AND** it SHALL show the attribution "— Jean Doe, Spa Customer"
- **AND** it SHALL show two overlapping photos on the right

### Requirement: Footer

The system SHALL render a footer with a wordmark, navigation links, social
icons and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the serif wordmark "Halcyon"
- **AND** it SHALL show footer links for Home, About, Services and Contact
- **AND** it SHALL show circular social icons in the dark variant
- **AND** it SHALL show a copyright line in the bottom bar

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a static document title.

#### Scenario: Full page render

- **GIVEN** the Halcyon page is built
- **WHEN** `dist/index.html` is inspected
- **THEN** the document SHALL carry `<title>Halcyon — Spa & Wellness
Template</title>` and one meta description naming the Astro stack
- **AND** the sections SHALL appear in the reference order (hero → about →
  services → discount → features → testimonials → big quote) with the
  footer outside `main`
- **AND** exactly TWO islands SHALL ship, both `client:load` (Navbar,
  Testimonials), each SSR-default

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/halcyon/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/halcyon/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec (191 passed /
      0 failed).
- [x] `npx astro check` reports 0 errors / 0 warnings / 0 hints for
      `apps/halcyon` (21 files).
- [x] `npx eslint .` exits 0 with no diagnostics.
- [x] App renders all sections 1:1 in the order above (header → hero →
      about → services → discount → features → testimonials → big quote →
      footer).
- [x] Design tokens match the reference: peach `#ffa188` primary (hover
      `#ff8362`), slate `#364d59`, Muli body + Playfair Display serif
      headings, pill buttons.
- [x] 100% Vitest coverage on `apps/halcyon` island/unit code
      (lines/functions/branches/statements); `.astro` files excluded by
      the coverage tool and verified by `astro check` + the build-output
      test.
- [x] `npm run build` succeeds and `dist/index.html` carries the required
      sections, copy and footer credit (build-output test, 6 tests).
- [x] Commit/PR text includes: source template (ColorLib Wellspa), preview
      URL, design tokens used, what differs (renames, placeholder images,
      island split).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit/PR text
