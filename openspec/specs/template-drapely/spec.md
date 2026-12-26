# Template: Drapely (Fashion & Footwear Store Landing)

## Purpose

Drapely is a single-page fashion/footwear store landing template in the
`free-astro-templates` monorepo. It is an Astro recreation of the ColorLib
"Shopmax" design (see TEMPLATES.md, lines 232/1680/1809), built under the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript, with
React islands only where the design needs behaviour.

The original is a minimal white/light-gray fashion storefront: boxed
wordmark, centered uppercase menu, split hero, category collage, product
grids, a second hero band, and a four-column footer with a promo card and
newsletter form. Drapely recreates that structure section-for-section with
matching layout, copy, colors, typography, and responsive behaviour (no
source assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Shopmax" — free eCommerce website template
  (source: https://colorlib.com/wp/template/shopmax/). New name:
  **drapely** ("drape", the way fabric falls, plus the "-ly" family suffix:
  Wingly, Drivly, Sneakly, Nestly, Coastly), per the monorepo naming
  mandate (never reuse the ColorLib source name).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/drapely` — ported section-for-section (layout,
  copy, colors, fonts, responsive behaviour); its tests document the
  expected behaviour and were ported to the island/static split below.
- **Secondary reference:** live preview
  `https://preview.colorlib.com/theme/shopmax/` (DOM analyzed in the React
  pipeline) + the TEMPLATES.md screenshot (`shopmax-free-template.jpg`):
  boxed logo, uppercase menu with pink active item, split hero with the
  model photo bleeding to the left edge, huge uppercase headline, black
  rectangular CTA.
- **Section order (1:1 with the React reference):**
  1. Navbar (island, `client:load`, sticky white bar): boxed "Drapely"
     wordmark, desktop menu Home (caret) / Shop / Catalog / New Arrivals /
     Contact, search + wishlist + shopping-bag icon controls with a pink
     "2" badge, an expanding search field, and an `lg:hidden` hamburger →
     `#drapely-mobile-menu` drawer.
  2. Hero (`#home`, `#f9f9f9` band): two columns — seeded campaign photo
     left (bottom-aligned), right column with eyebrow `#New Summer
     Collection 2019`, h1 "Arrivals Sales" (50px → 62px at ≥768px, weight
     900, uppercase), black "Shop Now" CTA.
  3. The Collections (`#collections`): "Discover / The Collections" title
     (4px `#ee4266` left rule) over a collage — one large Women tile
     (`lg:col-span-2`) beside stacked Men and Shoes tiles, each with a
     white category pill ("name + N items") that turns black on hover.
  4. Popular Products (`#popular`): "Popular Products" title over a
     three-column grid of six product cards (photo on a `#f9f9f9` tile,
     name, bold black price, struck-through `#b3b3b3` list price where
     discounted, one five-star rating).
  5. Most Rated (`#most-rated`, island `client:visible`): centered title
     and a three-card window over the five rated products, advanced one
     card at a time by prev/next controls that wrap at both ends; every
     card shows a five-star rating.
  6. Second hero band (`#new-shoes`): same split layout, headline "New
     Shoes", same eyebrow and CTA.
  7. Footer (`#contact`): four blocks — Promo (image + "Finding Your
     Perfect Shirts This Summer" + "Promo from July 15 — 25, 2019"), Quick
     Links (three sub-columns), Contact Info (address, phone, email) plus
     the Subscribe form (island `client:visible`), then a centered
     copyright line crediting Component Dock.

### Tokens (measured from the reference stylesheet)

| token       | value     | used for                                          |
| ----------- | --------- | ------------------------------------------------- |
| brand       | `#ee4266` | active nav link, section-title rule, cart badge   |
| ink         | `#25262a` | logo border, nav links, price, footer headings    |
| black       | `#000000` | hero/section headings, CTA, category pill hover   |
| body        | `#8c92a0` | body copy, 16px / weight 300 / line-height 1.7    |
| price-old   | `#b3b3b3` | struck-through original price                     |
| surface     | `#f9f9f9` | hero band + product card backgrounds              |
| line        | `#edf0f5` | footer / block rules                              |
| pill gray   | `#ced4da` | "25 items" count inside the category pill         |
| star        | `#ffc107` | rating stars                                      |

Type: one Google Fonts family — **Inter** (weights 300;400;500;700;900)
fills `--font-sans`; the reference ships the Bootstrap system stack and
Inter is the closest geometric-neutral substitute. Shapes: hero h1
50px/62px weight 900 uppercase; eyebrow 12px uppercase letter-spacing
.2em; section title uppercase with a 4px brand left border and 30px
padding; logo 20px uppercase letter-spacing .2em in a 2px ink box; nav
links 15px uppercase; CTA black, radius 0, 12px/30px padding, 13px
uppercase; category pill white with black text, 10px/30px padding, no
radius, black/white on hover; product tile 320px (400px md) tall on
`#f9f9f9`; footer headings 14px uppercase letter-spacing .2em.

### Architecture (Astro-specific)

- Static `.astro` sections (zero JS): SplitHero, Collections,
  SectionTitle, ProductCard, PopularProducts, Footer — the reference wires
  no behaviour to any of them (hovers and the collage are CSS).
- React islands (3): **Navbar** (`client:load` — mobile menu + search
  toggles), **MostRated** (`client:visible` — the wrapping carousel),
  **Subscribe** (`client:visible` — the newsletter confirmation swap),
  mounted from `.astro` markup; the page shell stays static.
- Icon geometry lives in `glyphs.ts` (extracted from the reference repo's
  lucide-react v1.48.0 modules — chevron-down, search, heart,
  shopping-bag, menu, x, chevron-left, chevron-right, star), rendered by
  `Glyph.tsx` in islands and `Icon.astro` in static sections. No icon
  package ships.
- Photos are seeded `picsum.photos` placeholders (`drapely-*` seeds) —
  never a copied asset.

## Requirements

### Requirement: Navbar

The system SHALL render a sticky white navbar with a boxed wordmark, a
centered uppercase menu, search/wishlist/bag icon controls and a pink cart
badge.

#### Scenario: Desktop navbar content

- **GIVEN** the Drapely page is rendered
- **WHEN** the page loads
- **THEN** the wordmark "Drapely" SHALL be shown in a 2px `#25262a` box,
  uppercase, letter-spacing .2em, linking to `#home`
- **AND** the menu SHALL list Home, Shop, Catalog, New Arrivals, Contact
- **AND** each menu link SHALL be uppercase, 15px, `#25262a`, turning
  `#ee4266` on hover
- **AND** the bag control SHALL carry a `#ee4266` badge reading "2"

#### Scenario: Mobile menu toggle

- **GIVEN** the navbar is rendered at a narrow viewport
- **WHEN** the menu button is activated
- **THEN** the mobile menu SHALL open with `aria-expanded="true"` and
  render all five links
- **AND** activating it again SHALL close it with `aria-expanded="false"`
  and the mobile nav SHALL be absent from the document
- **AND** following a mobile link SHALL close the menu

#### Scenario: Search toggle

- **GIVEN** the navbar is rendered
- **WHEN** the search button is activated
- **THEN** a search field labelled "Search products" SHALL be revealed
- **AND** the close control SHALL hide it again

### Requirement: Split hero bands

The system SHALL render a split hero on a `#f9f9f9` band: a seeded fashion
photo in one column and a centered text block (eyebrow, headline, black
CTA) in the other, bottom-aligned on desktop and stacked on mobile.

#### Scenario: First hero band

- **GIVEN** the Drapely page is rendered
- **WHEN** the hero is shown
- **THEN** the eyebrow "#New Summer Collection 2019" SHALL be uppercase,
  12px, letter-spacing .2em
- **AND** the headline "Arrivals Sales" SHALL be 50px (62px at ≥768px),
  weight 900, uppercase, black
- **AND** a "Shop Now" CTA SHALL be black, white-text, radius 0,
  uppercase 13px, and link to `#popular`
- **AND** the photo SHALL be a seeded placeholder with an alt naming the
  headline

#### Scenario: Second hero band

- **GIVEN** the page is scrolled past the carousels
- **WHEN** the second band is shown
- **THEN** it SHALL repeat the split layout with the headline "New Shoes"
  and the same eyebrow and "Shop Now" CTA, under id `new-shoes`

### Requirement: The Collections

The system SHALL render a "Discover / The Collections" title followed by
a large category card and two stacked category cards, each with a white
category pill showing the name and an item count.

#### Scenario: Category collage

- **GIVEN** the page is rendered
- **WHEN** the Collections section is shown
- **THEN** the title SHALL be uppercase black text with a 4px `#ee4266`
  left border and "Discover" stacked above "The Collections"
- **AND** the large card SHALL show "Women" with "25 items" and link to
  `#popular`
- **AND** the stacked cards SHALL show "Men" (25 items) and "Shoes"
  (25 items)
- **AND** each pill SHALL turn black with white text on hover (CSS)

### Requirement: Product grids

The system SHALL render a "Popular Products" grid of six cards and a
"Most Rated" carousel of five cards; each card SHALL show a photo on a
`#f9f9f9` tile, the product name, a bold black price, an optional
struck-through original price and optional star rating.

#### Scenario: Popular products

- **GIVEN** the page is rendered
- **WHEN** the Popular Products section is shown
- **THEN** six product cards SHALL be listed in a three-column grid in
  the reference order (Fog Runner, Cobalt Heels, Washed Denim Jacket,
  Olive Leather Tote, Stone Linen Shirt, Amber Puffer)
- **AND** each card SHALL show a name, a price in black bold, and — where
  the product is discounted — the original price in `#b3b3b3` struck
  through
- **AND** exactly one card (Washed Denim Jacket) SHALL show a five-star
  rating

#### Scenario: Most rated carousel

- **GIVEN** the Most Rated section is shown
- **WHEN** the next control is activated
- **THEN** the visible window of three cards SHALL advance by one and wrap
  from the last product back to the first
- **AND** activating the previous control SHALL move the window back by
  one and wrap to the end of the list
- **AND** every visible card SHALL show a five-star rating

### Requirement: Footer and attribution

The system SHALL render a four-block footer (Promo, Quick Links, Contact
Info, Subscribe) above a centered copyright line that credits Component
Dock.

#### Scenario: Footer blocks

- **GIVEN** the page is rendered
- **WHEN** the footer is shown
- **THEN** the Promo block SHALL show a promo image, "Finding Your Perfect
  Shirts This Summer" and "Promo from July 15 — 25, 2019"
- **AND** the Quick Links block SHALL render three sub-columns totalling
  ten links
- **AND** the Contact Info block SHALL show an address, a `tel:` phone
  link and an email
- **AND** the Subscribe form SHALL offer an email field labelled "Email"
  and a "Send" button

#### Scenario: Subscribe confirmation

- **GIVEN** the Subscribe form is rendered
- **WHEN** the visitor submits a valid address
- **THEN** a confirmation message SHALL replace the form
- **AND** the confirmation SHALL thank the visitor for subscribing

#### Scenario: Component Dock attribution

- **GIVEN** the footer is rendered
- **WHEN** the copyright line is read
- **THEN** it SHALL contain a link to `https://www.componentdock.com/`
  labelled "Component Dock"
- **AND** no external attribution link SHALL be rendered

### Requirement: Source hygiene

The app SHALL NOT reference the source site anywhere in its code.

#### Scenario: No provenance strings in app source

- **GIVEN** the app source tree `apps/drapely`
- **WHEN** it is searched for the source site's name or domain
- **THEN** no match SHALL be found (provenance lives in this spec,
  `TEMPLATES.md` and the commit message only)

### Requirement: Responsive behavior

The system SHALL remain usable from 320px to 1440px: the hero SHALL stack,
the category collage SHALL collapse to one column, product grids SHALL go
to one column below `sm`, and the mobile menu SHALL replace the centered
desktop menu below the `lg` breakpoint.

#### Scenario: Narrow viewport

- **GIVEN** a 375px-wide viewport
- **WHEN** the page is rendered
- **THEN** the hero columns SHALL stack with the photo above the text
- **AND** the desktop menu SHALL be hidden in favour of the menu button

### Requirement: Coverage of interactive code

All React island code and shared modules SHALL be covered 100% by tests;
`.astro` files (which the coverage provider cannot instrument) SHALL be
verified by `npx astro check` and by a build-output test asserting the
exported HTML.

#### Scenario: Measured coverage

- **GIVEN** `npx vitest run apps/drapely/src --coverage.include='apps/drapely/src/**'`
- **WHEN** the scoped run completes
- **THEN** statements, branches, functions and lines SHALL each report
  100% with no files missing coverage
- **AND** the build-output test SHALL assert the sections, copy, island
  count and Component Dock footer link in `dist/index.html`

## Verification checklist

- [ ] Spec written and validated before any implementation
- [ ] Tests written before implementation (one `describe` per island/unit)
- [ ] 100% lines/functions/branches/statements for `apps/drapely`
- [ ] `npx astro check` 0 errors / 0 warnings / 0 hints and `npx eslint .` clean
- [ ] Static build output carries all seven bands in order and exactly three SSR-default islands
- [ ] Footer links Component Dock, no source-site strings in the app
