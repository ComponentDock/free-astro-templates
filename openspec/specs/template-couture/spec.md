# Template: Couture (Fashion Shop Template)

## Purpose

Couture is a single-page fashion-shop template in the
free-astro-templates monorepo. It is an Astro recreation of the "Modist"
design (see TEMPLATES.md, lines 227/1671/1801), built under the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript,
with React islands only where the design needs behaviour.

The original is a black-and-pink fashion shop: a black navbar over a
full-height hero photo with a pink overlay panel ("Le Stylist" / "Wear
Your Dress" headline + vertical side texts), a "Trending" product grid
(sale badges + struck-through prices), a light intro band ("Couture
Online Fashion Shop"), an "Our Products" grid with "Add to cart" links,
a "Summer Sale" photo band, a "Testimony" quote band, a "Recent Blog"
card row, a photo counter band (Happy Customers / Branches / Partner /
Awards), a services section ("We want you to express yourself": Refund
Policy, Premium Packaging, Superior Quality), a "Subscribe to our
Newsletter" band, and a light footer with Menu / Help / "Have a
Questions?" columns. Couture recreates that structure section-for-section
with matching layout, colors, typography, and content types (no source
assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Modist" — free fashion shop website template
  (source: https://colorlib.com/wp/template/modist/). New name:
  **couture** (high fashion / dressmaking — a fashion-shop motif; single
  word, no collision with `ls apps/` or existing spec folders).
- **Primary reference:** the finished React recreation
  `free-react-templates/apps/couture` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour); its tests
  document the expected behaviour and were ported with the components.
- **Secondary reference:** live preview
  `https://preview.colorlib.com/theme/modist/` (DOM analyzed in the
  React pipeline) + the TEMPLATES.md screenshot
  (`modist-free-template.jpg`): black navbar, full-height hero photo
  with a 50%-width pink (#f1b8c4) overlay panel, vertical side texts,
  product grids with sale badges, black photo bands, light footer.
- **Section order (1:1 with the React reference):**
  1. Navbar (`header`, black): wordmark `Couture` (pink "C"), desktop
     nav Home / Shop / About / Blog / Contact, a ShoppingBag cart glyph
     with count 0, a Dark mode / Light mode text toggle (flips `.dark`
     on `<html>`, no persistence) and an `lg:hidden` hamburger →
     fullscreen black drawer (wordmark, Close, `Mobile` nav).
  2. Hero (`#home`, full-height photo band): picsum fashion photo at
     70% opacity over black, a 50%-width pink (#f1b8c4, 60% opacity)
     overlay panel on the left, vertical side texts "Couture — Time to
     get dress" / "Since — 1985" (md+ only), h1 "Le Stylist" + h2 "Wear
     Your Dress".
  3. Trending (`#shop`, white): "Trending" + 6 product tiles (photo,
     title, price; tiles 2 and 5 carry a pink 30% badge and a
     struck-through $120.00 next to $80.00).
  4. Intro (`#about`, light #f8f9fa): "Couture Online Fashion Shop"
     ("Online" in pink) + two paragraphs of lorem copy.
  5. Products (light): "Our Products" + 4 tiles with "Add to cart"
     links → `#shop`.
  6. Sale (black photo band): 70%-opacity photo + white "Summer Sale"
     heading.
  7. Testimony (light): "Testimony" + Quote glyph + blockquote + "Roger
     Scott" / "Customer".
  8. Blog (`#blog`, white): "Recent Blog" + 3 cards (photo, title,
     Calendar/User/MessageCircle meta "Dec 6, 2018 · Admin · 3").
  9. Counter (black photo band, 40% opacity): 4 stats — 10000+ Happy
     Customers / 100+ Branches / 1000+ Partner / 100+ Awards (static
     figures).
  10. Services (light): "We want you to express yourself" + 3 white
      cards (RotateCcw Refund Policy / Package Premium Packaging /
      ShieldCheck Superior Quality).
  11. Subscribe (black): "Subscribe to our Newsletter" + email input +
      pink "Subscribe" submit → success message.
  12. Footer (light): brand + blurb / Menu (Shop, About, Journal,
      Contact Us) / Help (Shipping Information, Returns & Exchange,
      Terms & Conditions, Privacy Policy, FAQs) / "Have a Questions?"
      (address, phone, email) + copyright + Component Dock credit.
- **Design tokens (measured from the reference's `css/style.css` via the
  React recreation):** brand pink **#f1b8c4** (hero overlay panel, sale
  badges, nav hovers, counters, service icons) with deep **#d998a8**
  (subscribe hover); black **#000000** bands, ink **#212529**, light
  **#f8f9fa** section backgrounds, body gray **#6c757d**, rule
  **#e9ecef**; pink `--color-primary-50…900` scale so the shared ui
  Button/ButtonLink `primary` variants resolve to the brand pink.
- **Fonts:** "Roboto Condensed" (`--font-display` — wordmark, headings,
  hero h1 120px/700/uppercase) + "Lato" (`--font-sans` — body) via one
  Google Fonts link.
- **Recreation decisions:** static `.astro` for every band the
  reference wires no behaviour to (Hero, Trending, Intro, Products,
  Sale, Testimony, Blog, Counter, Services, Footer); React islands only
  where behaviour exists — **Navbar** (dark toggle + mobile drawer) and
  **Subscribe** (submit → success form); all images picsum-seeded
  (`picsum.photos/seed/couture-N/w/h`); icons are inline lucide
  geometry (Menu / X / ShoppingBag in the island's `Glyph`, the static
  services/blog/testimony/footer icons in `Icon.astro`) — no icon
  package ships.

Couture lives in `apps/couture` and uses shared utilities/components
from `packages/ui` (cn, Button, ButtonLink, Card, Badge).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Couture", section links, a cart count, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Couture page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Couture" and links
  Home, Shop, About, Blog and Contact
- **AND** the navbar SHALL show a cart glyph with the count 0
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile drawer

- **GIVEN** the page is rendered at a mobile width
- **WHEN** the user presses the hamburger button
- **THEN** a fullscreen drawer SHALL open with the same five links
- **AND** pressing a link or the close button SHALL close the drawer

### Requirement: Welcome hero

The system SHALL render a full-width hero section with a headline.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show a level-1 headline "Le Stylist"
- **AND** it SHALL show the sub-headline "Wear Your Dress"
- **AND** it SHALL show the vertical side texts "Couture — Time to get
  dress" and "Since — 1985"

### Requirement: Trending

The system SHALL render a "Trending" section with at least four product
tiles.

#### Scenario: Trending grid

- **GIVEN** the page is rendered
- **WHEN** the trending section is displayed
- **THEN** it SHALL show the heading "Trending"
- **AND** it SHALL render at least four product tiles with a title and
  price

#### Scenario: Sale tile pricing

- **GIVEN** a product tile is on sale
- **WHEN** the trending section is displayed
- **THEN** the tile SHALL show a sale badge and the discounted price
  next to the struck-through original

### Requirement: Our Products

The system SHALL render an "Our Products" section with at least four
product tiles.

#### Scenario: Product grid

- **GIVEN** the page is rendered
- **WHEN** the products section is displayed
- **THEN** it SHALL show the heading "Our Products"
- **AND** it SHALL render at least four product tiles
- **AND** each tile SHALL offer an "Add to cart" link

### Requirement: Summer Sale band

The system SHALL render a "Summer Sale" promo band.

#### Scenario: Sale content

- **GIVEN** the page is rendered
- **WHEN** the sale band is displayed
- **THEN** it SHALL show the heading "Summer Sale" over a photo band

### Requirement: Testimony

The system SHALL render a testimony band with a customer quote.

#### Scenario: Testimony content

- **GIVEN** the page is rendered
- **WHEN** the testimony band is displayed
- **THEN** it SHALL show a quote and the customer name "Roger Scott"
- **AND** it SHALL show the role "Customer"

### Requirement: Recent Blog

The system SHALL render a "Recent Blog" section with three post cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Recent Blog"
- **AND** it SHALL render three post cards with a title and the meta
  date, author and comment count

### Requirement: Counter band

The system SHALL render a photo counter band with four statistics.

#### Scenario: Counter content

- **GIVEN** the page is rendered
- **WHEN** the counter band is displayed
- **THEN** it SHALL show 10000+ Happy Customers, 100+ Branches, 1000+
  Partner and 100+ Awards
- **AND** the figures SHALL ship in their final state in the static
  HTML (no animation in the static export)

### Requirement: Services

The system SHALL render a services section with three cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "We want you to express yourself"
- **AND** it SHALL render three cards (Refund Policy, Premium
  Packaging, Superior Quality) with inline SVG icons

### Requirement: Subscribe band

The system SHALL render a newsletter subscribe band with a working form.

#### Scenario: Subscribe content

- **GIVEN** the page is rendered
- **WHEN** the subscribe band is displayed
- **THEN** it SHALL show the heading "Subscribe to our Newsletter"
- **AND** it SHALL show an email input and a "Subscribe" button

#### Scenario: Subscribe success

- **GIVEN** the user enters an email address
- **WHEN** the user submits the subscribe form
- **THEN** the form SHALL swap to a success message

### Requirement: Footer

The system SHALL render a footer with the site name and link columns.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Couture"
- **AND** it SHALL show the Menu and Help link columns and the
  "Have a Questions?" contact list

### Requirement: Static build output

The page SHALL ship as a static export: `astro build` SHALL emit
`dist/index.html` whose HTML contains every band above in section
order, the default (light) document state, and exactly the Navbar and
Subscribe islands in their SSR defaults (drawer closed, form shown).
`.astro` files cannot be instrumented by the coverage provider, so this
requirement is verified by the build-output test against `dist/`
(see docs/verification.md) plus a clean `npx astro check`.

#### Scenario: Exported document

- **GIVEN** `npm run build` has run for `apps/couture`
- **WHEN** `dist/index.html` is inspected
- **THEN** it SHALL contain one header, one main, one footer and the
  section ids `home`, `shop`, `about`, `blog` in document order
- **AND** it SHALL ship exactly two `client="load"` islands with the
  SSR defaults (no `dark` class, no `localStorage` read)

#### Scenario: Type and lint cleanliness

- **GIVEN** the implementation is complete
- **WHEN** `npx astro check` and `npx eslint .` run
- **THEN** both SHALL report zero errors, zero warnings and zero hints

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/couture/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/couture/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [ ] Navigation bar — site name "Couture", five section links, cart count 0 and a dark-mode toggle
- [ ] Mobile drawer — opens fullscreen and closes on link/close
- [ ] Welcome hero — h1 "Le Stylist" + "Wear Your Dress" + both vertical side texts
- [ ] Trending — heading "Trending", six tiles, sale badges with struck-through pricing
- [ ] Our Products — heading "Our Products", four tiles with "Add to cart" links
- [ ] Summer Sale band — heading "Summer Sale" over a photo band
- [ ] Testimony — quote + "Roger Scott" + "Customer"
- [ ] Recent Blog — heading "Recent Blog", three cards with meta
- [ ] Counter band — the four final figures in static HTML
- [ ] Services — heading "We want you to express yourself", three cards with inline SVG icons
- [ ] Subscribe band — heading, email input, Subscribe button, success swap
- [ ] Footer — "Couture", Menu / Help columns, "Have a Questions?" list, copyright
- [ ] Static build output — dist/index.html carries every band in order and exactly two SSR-default islands
- [ ] `npx astro check` 0 errors / 0 warnings / 0 hints and `npx eslint .` clean
