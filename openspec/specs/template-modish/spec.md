# Template: Modish (Fashion Store)

## Purpose

Modish is a single-page fashion e-commerce landing template in the
free-astro-templates monorepo. It is an Astro recreation of the
ColorLib free "Divisima" design (see TEMPLATES.md), built under the
monorepo stack: Astro static output + Tailwind CSS 4 + TypeScript, with
React islands only where the design needs behaviour.

The original is a fashion store page: a top bar with a pill search
field, account / cart links and a hamburger, a dark navigation strip
(Home, Women, Men, Jewelry [New], Shoes, Pages, Blog), a photo hero
slider ("denim jackets" / "summer dresses") with a rotated price
badge, a three-column feature strip (Fast Secure Payments / Premium
Products / Free & fast Delivery), a "Latest Products" grid of six
cards, a "Browse Top Selling Products" grid with category filter pills
and Load More, a "Striped Shirts" promo banner, and a dark footer with
About / Questions / Latest Posts / Contact columns and a seven-brand
social strip. Modish recreates that structure section-for-section with
matching layout, colors, typography, and content types (no source
assets copied).

Exactly THREE React islands ship: `Navbar` (top bar — the search form
that must not navigate and the `lg:hidden` mobile drawer), `Hero`
(the two-slide carousel with the 6-second autoplay and dot controls)
and `TopSelling` (the category filter pills + Load More pagination —
genuine filter UI). Everything else — Features, LatestProducts, Banner
and the Footer chrome — is static `.astro`: the reference wires no
other behaviour (the product-card hover actions are inert buttons with
CSS-only reveal), so islanding those would ship JS the design does not
need.

## Design reference (replication findings)

- **Original:** ColorLib "Divisima" — free fashion eCommerce website
  template (source link recorded in TEMPLATES.md only).
- **Primary reference:** the React recreation at
  `free-react-templates/apps/modish` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour, anchor map).
- **Secondary reference:** the live preview
  `https://preview.colorlib.com/theme/divisima/` + the TEMPLATES.md
  screenshot (`divisima-free-template.jpg`).
- **Section order (1:1):**
  1. Navbar (island): "Modish." wordmark → `#home`, the pill search
     form (`role="search"`, placeholder "Search on modish ....",
     submit prevented), the account link → `#home` (hidden below lg),
     the cart link → `#top-selling` with a "0" badge, the `lg:hidden`
     hamburger; then the `bg-night` strip (`aria-label="Primary"`,
     hidden below lg) with the seven links and the "New" tag on
     Jewelry, plus the client-only `Mobile` drawer.
  2. Hero (`#home`, island): slide 1 eyebrow "New Arrivals" / H1
     "denim jackets" $29, slide 2 eyebrow "Hot Deal" / H1 "summer
     dresses" $45, the two ButtonLink pills ("Discover" outline →
     `#latest`, "Add to Cart" white → `#top-selling`), the rotated
     "from $29 / Shop Now" badge, the "1 … 2" counter and the two dot
     controls over a seeded 1600×900 photo (60% opacity + black/40
     overlay) on the `bg-coal` band; autoplay every 6000 ms.
  3. Features (`#features`): three columns — Fast Secure Payments
     (Lock), Premium Products (Gem, highlighted `bg-brand`), Free &
     fast Delivery (Truck).
  4. Latest Products (`#latest`): h2 "Latest Products" + six cards
     (Flamboyant Pink Top $35 New, Black and White Stripes Dress $35,
     Ivory Lace Blouse $42, Vintage Denim Skirt $38 ON SALE, Cotton
     Poplin Top $25 New, Floral Maxi Dress $60) with seeded 400×500
     photos, hover-revealed inert cart/wishlist buttons.
  5. Top Selling (`#top-selling`, island): h2 "Browse Top Selling
     Products", eight category pills (TOPS, JUMPSUITS, LINGERIE, JEANS,
     DRESSES, COATS, JUMPERS, LEGGINGS — `aria-pressed`), the ten-item
     product grid showing the first eight until "Load More" reveals the
     rest, category filtering resets pagination.
  6. Banner (`#banner`): seeded 1600×500 photo under a white/40 wash,
     the mint "New" badge, "New Arrivals" eyebrow, h2 "Striped
     Shirts", "Shop Now" pill → `#latest`.
  7. Footer (`#contact`): centered "Modish." wordmark, About blurb +
     four CreditCard marks, Questions (two columns, 11 links), Latest
     Posts (2 posts with dates + Read More), Contact (C./B./T./E.
     rows), the seven-brand social strip (Instagram, Google Plus,
     Pinterest, Facebook, Twitter, YouTube, Tumblr), then the © bar
     "© <year> Modish — Free Astro Template" (this recreation's own
     chrome, mirroring the reference's wording for its own stack; year
     resolved at build time) + the Component Dock credit.
- **Design tokens extracted from the React reference's `@theme` block**
  (which measured them from the reference stylesheet):
  - Brand color: **#f51167** (hot pink — buttons, accents) + hover
    **#ec105a**, blush **#f96790**.
  - Body text **#414141** (ink), headings **#111111** (coal), footer /
    nav strip **#282828** (night), light section bgs **#f0f0f0**
    (fog) / **#f8f8f8** (snow) / **#ebebeb** (ash), sale-tag green
    **#50e550** (mint), muted **#8f8f8f** (mist).
  - Font: **"Josefin Sans"** for `--font-sans` (whole page), one
    Google Fonts link (`Josefin+Sans:wght@300;400;500;600;700`).
  - Buttons: hot-pink filled, rounded-full, uppercase, letter-spaced.
- **Recreation decisions:** repo-standard Navbar island (search form +
  drawer — the reference has NO dark-mode toggle: it ships `dark:`
  classes but nothing flips them, so the port ships no toggle and no
  head script either); two-slide Hero island carousel; filterable
  TopSelling island; static Features / LatestProducts / Banner /
  Footer; all images picsum-seeded
  (`picsum.photos/seed/modish-*/w/h`); Google Fonts via `<link>`.

Modish lives in `apps/modish` and uses shared components from
`packages/ui` (the Banner "Shop Now" CTA ships a cn()-resolved
ButtonLink class set; the Navbar / Hero / TopSelling islands render the
real `ButtonLink` / `Button` / `cn()`).

## Design tokens

| Token      | Value     | Evidence in the reference                                   |
| ---------- | --------- | ----------------------------------------------------------- |
| Brand      | `#f51167` | hot-pink accents/buttons — React `@theme` (`--color-brand`) |
| Brand dark | `#ec105a` | button hover — React `@theme` (`--color-brand-dark`)        |
| Blush      | `#f96790` | price-badge ring — React `@theme` (`--color-blush`)         |
| Ink        | `#414141` | body text — React `@theme` (`--color-ink`)                  |
| Coal       | `#111111` | headings — React `@theme` (`--color-coal`)                  |
| Night      | `#282828` | footer + nav strip — React `@theme` (`--color-night`)       |
| Fog        | `#f0f0f0` | search field bg — React `@theme` (`--color-fog`)            |
| Snow       | `#f8f8f8` | card bg — React `@theme` (`--color-snow`)                   |
| Ash        | `#ebebeb` | inactive pill bg — React `@theme` (`--color-ash`)           |
| Mint       | `#50e550` | New tags — React `@theme` (`--color-mint`)                  |
| Mist       | `#8f8f8f` | muted text — React `@theme` (`--color-mist`)                |

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar (React island, `client:load`)
with the site name "Modish", a search form, account and cart links, a
seven-link dark navigation strip and a mobile drawer.

#### Scenario: Navbar content

- **GIVEN** the Modish page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Modish" linking to
  `#home`, a `role="search"` form with the placeholder "Search on
  modish ....", the "Sign In or Create Account" link (hidden below lg)
  and the "Shopping Cart" link at `#top-selling` with a "0" badge
- **AND** the desktop strip (`aria-label="Primary"`, hidden below lg)
  SHALL show Home, Women, Men, Jewelry (tagged "New"), Shoes, Pages and
  Blog

#### Scenario: Search form does not navigate

- **GIVEN** the search form is submitted
- **WHEN** the user submits it (button or Enter)
- **THEN** the page SHALL NOT navigate — the submit is prevented

#### Scenario: Mobile drawer

- **GIVEN** the navbar is rendered below the `lg` breakpoint
- **WHEN** the user presses the menu button
- **THEN** a `Mobile` navigation SHALL open (aria-expanded true) and
  close again on the button or when one of its links is chosen

### Requirement: Hero carousel

The system SHALL render a hero section (React island, `client:load`)
with a background photo, a level-1 headline, two calls to action, a
price badge and a two-slide carousel with controls.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show the first slide's eyebrow "New Arrivals", the
  level-1 headline "denim jackets", the copy paragraph, the
  "Discover" link at `#latest` and the "Add to Cart" link at
  `#top-selling`
- **AND** it SHALL show the rotated "from $29 / Shop Now" badge and
  the "1 … 2" counter with two dot controls

#### Scenario: Carousel controls

- **GIVEN** the hero is displayed
- **WHEN** the user presses the second dot
- **THEN** the second slide SHALL show (eyebrow "Hot Deal", headline
  "summer dresses", badge "from $45") and its dot SHALL be current
- **AND** pressing the first dot SHALL move back to slide one

#### Scenario: Autoplay

- **GIVEN** the hero is mounted
- **WHEN** 6000 ms pass without interaction
- **THEN** the carousel SHALL advance one slide
- **AND** unmounting the hero SHALL clear the timer

### Requirement: Feature strip

The system SHALL render a three-column feature strip.

#### Scenario: Feature content

- **GIVEN** the page is rendered
- **WHEN** the feature strip is displayed
- **THEN** it SHALL show Fast Secure Payments, Premium Products
  (highlighted with the brand background) and Free & fast Delivery
  with their icon glyphs and copy

### Requirement: Latest products

The system SHALL render a "Latest Products" section with exactly six
product cards.

#### Scenario: Product grid

- **GIVEN** the page is rendered
- **WHEN** the section is displayed
- **THEN** it SHALL show the heading "Latest Products" and six cards
  (Flamboyant Pink Top $35.00, Black and White Stripes Dress $35.00,
  Ivory Lace Blouse $42.00, Vintage Denim Skirt $38.00, Cotton Poplin
  Top $25.00, Floral Maxi Dress $60.00) with seeded photos
- **AND** it SHALL render the "New" tags on two cards and "ON SALE" on
  one, plus the inert hover cart/wishlist buttons

### Requirement: Top selling filter

The system SHALL render a "Browse Top Selling Products" section (React
island, `client:load`) with category filter pills, a ten-product grid
and Load More pagination.

#### Scenario: Initial state

- **GIVEN** the page is rendered
- **WHEN** the section loads
- **THEN** it SHALL show eight category pills (all `aria-pressed`
  false), the first eight products and the "Load More" button

#### Scenario: Load more

- **GIVEN** the grid shows eight products
- **WHEN** the user presses "Load More"
- **THEN** the remaining two products SHALL appear and the button
  SHALL disappear

#### Scenario: Category filter

- **GIVEN** the grid is displayed
- **WHEN** the user presses a category pill (e.g. DRESSES)
- **THEN** that pill SHALL become `aria-pressed` true and the grid
  SHALL show only that category's products, with pagination reset (no
  "Load More" while everything fits)
- **AND** pressing another pill SHALL swap the filtered set

### Requirement: Promo banner

The system SHALL render a promo banner with a photo background, a
"New" badge and a call to action.

#### Scenario: Banner content

- **GIVEN** the page is rendered
- **WHEN** the banner is displayed
- **THEN** it SHALL show the mint "New" badge, the eyebrow "New
  Arrivals", the heading "Striped Shirts" and the "Shop Now" link at
  `#latest`

### Requirement: Footer

The system SHALL render a footer with link columns, posts, contact
details and a social strip.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show the "Modish." wordmark, the About blurb with
  four payment-card marks, the Questions columns (11 links), Latest
  Posts ("what shoes to wear" Oct 21 2018, "trends this year" Oct 10
  2018, each with Read More) and the Contact rows (C./B./T./E.)
- **AND** it SHALL show the seven social links (Instagram, Google
  Plus, Pinterest, Facebook, Twitter, YouTube, Tumblr) and the © bar
  "© <year> Modish — Free Astro Template"

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner,
main and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Modish page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  the five bands in the main landmark, and the Footer in the
  contentinfo landmark, in the reference's order
- **AND** the document title SHALL be "Modish — Fashion Store"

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
under `apps/modish/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/modish/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — "Modish" wordmark, search form (submit prevented), account/cart links, seven-link Primary strip with the New tag, mobile drawer (island)
- [x] Hero carousel — "New Arrivals"/"denim jackets" slide one, Discover + Add to Cart CTAs, price badge, counter, dots, 6 s autoplay (island)
- [x] Feature strip — Fast Secure Payments / Premium Products (highlighted) / Free & fast Delivery
- [x] Latest products — heading + six cards with prices, New/ON SALE tags, inert hover actions
- [x] Top selling — eight filter pills (aria-pressed), first eight products, Load More, category filtering (island)
- [x] Promo banner — New badge, New Arrivals eyebrow, "Striped Shirts", Shop Now CTA
- [x] Footer — wordmark, About + payment marks, Questions ×11, Latest Posts ×2, Contact rows, seven socials, © bar
- [x] Page composition — banner/main/contentinfo landmarks, title "Modish — Fashion Store"
