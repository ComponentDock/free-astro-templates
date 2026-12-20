# Template: Treadly (Sneaker Store Template)

## Purpose

Treadly is a single-page sneaker-store landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Solestyle" website template design
(source: https://colorlib.com/wp/template/solestyle/), built under a
DIFFERENT name (Treadly — "tread" + a friendly store suffix) per the
monorepo naming mandate, with the monorepo stack: Astro (static output) +
Tailwind CSS 4 + TypeScript (strict), with React islands only where the
design needs behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/treadly` recreates
https://colorlib.com/wp/template/solestyle/ (ColorLib "Solestyle" —
fashion/sneaker e-commerce landing template).

## Design reference (replication findings)

- **Original:** ColorLib "Solestyle" — sneaker e-commerce landing template
  (dark hero, orange brand accents, category grid, product cards).
- **Pointer status:** the TEMPLATES.md screenshot
  (`solestyle-template-1770211411401.jpg`) is the visual reference — a
  dark-hero sneaker store with an orange accent. This Astro port follows
  the React reference (`free-react-templates/apps/treadly`),
  section-for-section — that port already measured the design and
  recorded every token below.
- **Section order (1:1, from the React reference):**
  1. Promo bar (static): `bg-gray-950` strip — Sparkles icon, "Free
     shipping on orders over $75", a `|` divider, "Use code **TREAD20**
     for 20% off your first order" (code in `text-primary-400`).
  2. Navbar (island): sticky `header` with Footprints tile + "Treadly"
     wordmark → `#home`; five desktop links (`lg:flex`) — Shop → `#shop`,
     Categories → `#shop`, New Arrivals → `#new-arrivals`, Sale →
     `#featured`, About → `#testimonials`; right cluster: Moon/Sun dark
     toggle persisting `treadly-dark` (`'1'`/`'0'` strings, SSR-guarded so
     light ships), Heart wishlist → `#featured` (`hidden sm:block`), User
     "My Account" → `#shop` (`hidden sm:flex`), ShoppingCart with a "2"
     badge → `#featured`, and the hamburger (`lg:hidden`) with the
     `#mobile-menu` drawer (the same five links + "My Account", closing
     on link click or Escape).
  3. Hero (`id="home"`, static): dark `bg-gray-950` band — pill badge
     "Up to 40% Off" (Star), H1 "Step Into **Your Best**" (accent
     `text-primary-500`), blurb, "Shop Now" (primary, ArrowRight) →
     `#shop` + "Browse Categories" (outline, gray-700 border) →
     `#featured`, trust list (Star "4.9 Average Rating", Truck "Free
     Shipping over $75", RotateCcw "60-Day Easy Returns"); right column =
     circular seeded photo (`treadly-hero`, 800×800, `rounded-full`
     `ring-1 ring-white/10`) over a blurred primary gradient blob.
  4. Category grid (`id="shop"`, static): H2 "Shop by Category" +
     "Find the perfect pair for every occasion" + "View All" link
     (ChevronRight); 6 cards (seeded 4:3 photo, name, "N products"
     pill, blurb, "Shop Now" + ChevronRight) — Running 48, Sneakers 86,
     Basketball 32, Casual 64, Boots 28, Sandals 24.
  5. Featured collection (`id="featured"`, static): `bg-gray-100` band,
     H2 "Featured Collection" + "Our most popular styles handpicked for
     you" + "View All Featured"; 7 product cards (grid `lg:grid-cols-4`)
     — Velocity Runner Pro $179 4.9 (badge "Best Seller"), Streetwise
     Classic $219 4.8, Court Dominator X $129 4.7, Trail Blazer GTX $199
     4.9, Marathon Elite $189 5.0, Cloud 9 Recovery $229 4.6, Court
     Legacy Low $249 4.5.
  6. Service bar (`aria-label="Services"`, static): `border-y` strip, 4
     icon-tile services — Free Shipping (Truck), 60-Day Returns
     (RotateCcw), Size Guarantee (Ruler), Secure Checkout (ShieldCheck).
  7. New arrivals (`id="new-arrivals"`, static): H2 "New Arrivals" +
     "Fresh drops, straight from the design studio" + "Shop New
     Arrivals"; 4 product cards, all badge "New" — Court Dominator X
     $129 4.7, Summer Slide Sport $59 4.6, Marathon Elite $189 5.0,
     Cloud 9 Recovery $229 4.6.
  8. Testimonials (`id="testimonials"`, static): dark `bg-gray-950`
     band, H2 "What Our Customers Say" + subtext; 3 quote cards (`lg:grid-cols-3`,
     5 amber stars with `role="img"` "Rated 5 out of 5 stars", `&ldquo;`
     quote, avatar photo, name, role) — Marcus Chen / Emily Rodriguez /
     David Kim; stats `<dl>` below (50K+ Happy Customers, 4.9/5 Average
     Rating, 15K+ 5-Star Reviews, 98% Would Recommend).
  9. App CTA (static): `bg-primary-600` band — H2 "Ready to Step Up Your
     Game?", subtext, "Get 15% Off" (Apple, white) → `#newsletter` +
     "Google Play" (Play, `border-white/40`) → `#newsletter`; right
     column = phone mockup (rounded frame + seeded 360×720 screenshot +
     Smartphone glyph).
  10. Newsletter (island, `id="newsletter"`): `bg-gray-100` band — Mail
      badge "Newsletter", H2 "Join the Treadly Club", subtext; `noValidate`
      form (email input `newsletter-email` + Subscribe button with Send
      icon) — invalid submit → `role="alert"` error "Please enter a valid
      email address." + `aria-invalid`; valid submit → `role="status"`
      "You're in! Check your inbox for your 15% welcome code."
  11. Footer (static, `bg-gray-950`): brand tile + blurb + 4 social icons
      (Facebook, X, Instagram, LinkedIn — inline SVG), columns Shop
      (Running, Sneakers, Basketball, Casual, Boots, Sandals) / Help (FAQ,
      Shipping & Returns, Size Guide, Contact Us, Track Order) / About
      (Our Story, Sustainability, Athletes, Careers, Store Locator),
      copyright "© 2026 Treadly. All rights reserved." + Privacy Policy /
      Terms of Service, and the Component Dock credit line.
  - Extras: scroll-reveal animations (static bands via `Reveal.astro` +
    one bundled page script; the Newsletter island via the React
    `Reveal`), dark-mode support (class-based `.dark` toggled in the
    navbar, persisted to `treadly-dark`).
- **Design tokens extracted from the React reference's `@theme`:**
  - Brand color: **orange** — primary-600 #ea580c (buttons, CTA band,
    badges), 500 #f97316 (headline accent, promo code, stat figures),
    400 #fb923c (dark-mode accents), scale 50 #fff7ed, 100 #ffedd5,
    200 #fed7aa, 300 #fdba74, 700 #c2410c, 800 #9a3412, 900 #7c2d12,
    950 #431407.
  - Neutrals: Tailwind gray scale (gray-100 section bg, gray-950 hero /
    promo / testimonials / footer).
  - Fonts: **Outfit** (display, `font-display`) + **Inter** (body,
    `font-sans`) via one Google Fonts link.
  - Shapes: cards `rounded-3xl` (category, testimonial) / `rounded-2xl`
    (product photos, newsletter form); pill CTAs `rounded-full`; icon
    tiles `rounded-2xl`; badge pills `rounded-full`; inputs
    `rounded-full`.
  - Dark mode: class-based `.dark` on `<html>` — `@custom-variant dark`,
    toggle in the navbar persisted to `treadly-dark`.
  - Section backgrounds: gray-950 (hero, testimonials, footer), white
    (shop, new arrivals), gray-100 (featured, newsletter), solid
    primary-600 (app CTA), border-y white (service bar).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/treadly-…/<w>/<h>`); icons → inline lucide
  geometries (`Icon.astro` for static bands, `Glyph.tsx` for islands —
  no icon package ships); fonts via Google Fonts; newsletter = a small
  client-side form with regex email validation, no backend; product
  cards, category cards and the service bar are static markup.

Treadly lives in `apps/treadly` and uses shared utilities from
`packages/ui` (`cn`, and the React `Button` component inside islands only
— static `.astro` bands author their own button markup).

## Requirements

### Requirement: Promo bar

The system SHALL render a promo bar above the navigation with shipping
and discount-code copy.

#### Scenario: Promo bar content

- **GIVEN** the Treadly page is rendered
- **WHEN** the promo bar is displayed
- **THEN** it SHALL show "Free shipping on orders over $75"
- **AND** it SHALL show "Use code TREAD20 for 20% off your first order"
  with TREAD20 emphasized in the brand color

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name
"Treadly", anchor links to the page's sections, store actions, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Treadly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Treadly" and links to
  Shop, Categories, New Arrivals, Sale, and About
- **AND** the navbar SHALL show a wishlist link, a "My Account" link, a
  cart link with a "2" badge, and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the choice SHALL persist to `treadly-dark` in localStorage
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the `#mobile-menu` SHALL expand and the button SHALL reflect
  the expanded state via `aria-expanded`
- **AND** activating a menu link or pressing Escape SHALL close it

### Requirement: Hero section

The system SHALL render a dark hero with a badge, a headline, two CTAs,
a trust list, and a product photo.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a pill badge "Up to 40% Off" and a level-1
  heading "Step Into Your Best"
- **AND** it SHALL show buttons "Shop Now" and "Browse Categories"
- **AND** it SHALL show the trust items 4.9 Average Rating, Free
  Shipping over $75, and 60-Day Easy Returns

### Requirement: Category grid

The system SHALL render a shop section with six category cards.

#### Scenario: Category grid content

- **GIVEN** the page is rendered
- **WHEN** the category grid is displayed
- **THEN** it SHALL contain a heading "Shop by Category"
- **AND** it SHALL show cards for Running (48), Sneakers (86),
  Basketball (32), Casual (64), Boots (28), and Sandals (24)
- **AND** each card SHALL show a photo, the product count, a blurb, and
  a "Shop Now" affordance

### Requirement: Featured collection

The system SHALL render a featured section with seven product cards.

#### Scenario: Featured products content

- **GIVEN** the page is rendered
- **WHEN** the featured collection is displayed
- **THEN** it SHALL contain a heading "Featured Collection"
- **AND** it SHALL show the products Velocity Runner Pro, Streetwise
  Classic, Court Dominator X, Trail Blazer GTX, Marathon Elite, Cloud 9
  Recovery, and Court Legacy Low with their prices and ratings
- **AND** Velocity Runner Pro SHALL carry the badge "Best Seller"

### Requirement: Product card

The system SHALL render each product as a card with a photo, a name, a
five-star rating, a price, and an add-to-cart button.

#### Scenario: Product card rendering

- **GIVEN** a product card is displayed
- **WHEN** it renders
- **THEN** it SHALL show the seeded product photo, the product name, a
  star row whose filled stars equal the rating rounded to the nearest
  star, the rating value to one decimal, and the price
- **AND** it SHALL show an "Add to Cart" button labelled with the
  product name

### Requirement: Service bar

The system SHALL render a services strip with four service promises.

#### Scenario: Service bar content

- **GIVEN** the page is rendered
- **WHEN** the service bar is displayed
- **THEN** it SHALL show Free Shipping, 60-Day Returns, Size Guarantee,
  and Secure Checkout, each with an icon tile, a title, and a blurb

### Requirement: New arrivals

The system SHALL render a new-arrivals section with four product cards.

#### Scenario: New arrivals content

- **GIVEN** the page is rendered
- **WHEN** the new arrivals section is displayed
- **THEN** it SHALL contain a heading "New Arrivals"
- **AND** it SHALL show Court Dominator X, Summer Slide Sport, Marathon
  Elite, and Cloud 9 Recovery, each badged "New"

### Requirement: Testimonials

The system SHALL render a testimonials section with three quote cards
and a stats list.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Customers Say"
- **AND** it SHALL show three testimonials from Marcus Chen, Emily
  Rodriguez, and David Kim, each with a 5-star rating, a quote, an
  avatar, and a role
- **AND** it SHALL show the stats 50K+ Happy Customers, 4.9/5 Average
  Rating, 15K+ 5-Star Reviews, and 98% Would Recommend

### Requirement: App call to action

The system SHALL render an app-promo band on the brand color with store
buttons and a phone mockup.

#### Scenario: App CTA content

- **GIVEN** the page is rendered
- **WHEN** the app CTA is displayed
- **THEN** it SHALL contain a heading "Ready to Step Up Your Game?"
- **AND** it SHALL show "Get 15% Off" and "Google Play" links pointing
  to `#newsletter`
- **AND** it SHALL show a phone mockup with a seeded screenshot

### Requirement: Newsletter form

The system SHALL render a newsletter signup form with client-side email
validation.

#### Scenario: Newsletter content

- **GIVEN** the page is rendered
- **WHEN** the newsletter section is displayed
- **THEN** it SHALL contain a heading "Join the Treadly Club" and an
  email input labelled "Email address" with a "Subscribe" button

#### Scenario: Validation and confirmation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an invalid email
- **THEN** a `role="alert"` error "Please enter a valid email address."
  SHALL appear and the input SHALL be marked `aria-invalid`
- **WHEN** the user submits a valid email
- **THEN** a `role="status"` confirmation SHALL replace the form

### Requirement: Footer

The system SHALL render a dark footer with a brand block, link columns,
social icons, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns Shop, Help, and About
- **AND** it SHALL show four social links and the copyright line
  "© 2026 Treadly. All rights reserved." with Privacy Policy and Terms
  of Service links

### Requirement: Scroll reveal

The system SHALL reveal each band's content as it enters the viewport.

#### Scenario: Reveal on intersect

- **GIVEN** the static bands are rendered
- **WHEN** a `data-reveal` block first intersects the viewport
- **THEN** it SHALL transition from `translate-y-6 opacity-0` to
  `translate-y-0 opacity-100` with its authored delay
- **AND** without `IntersectionObserver` all blocks SHALL reveal
  immediately
- **AND** the Newsletter island's reveal block SHALL be driven by the
  React `Reveal` component, never by the page script

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Treadly app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the promo bar and navbar in the banner
  area, the sections in the main landmark, and the footer in the
  contentinfo landmark
- **AND** the document title SHALL be "Treadly — Sneaker Store"
- **AND** the page SHALL ship light (no `dark` class in the static HTML)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/treadly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/treadly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before implementation (this file)
- [x] Island tests at 100% coverage (Glyph, Navbar, Reveal, Newsletter)
- [x] Build-output test asserts the exported `dist/index.html` contains
      the required sections and the Component Dock footer link
- [x] Section order matches the reference 1:1 (promo bar → navbar → hero
      → category grid → featured → service bar → new arrivals →
      testimonials → app CTA → newsletter → footer)
- [x] Brand tokens in `@theme static`: orange primary `#fff7ed` →
      `#431407` (600 `#ea580c`), Outfit + Inter fonts, pill CTAs
- [x] Seeded picsum photography (22 images: hero, 6 categories, 11
      products, 3 avatars, 1 app screenshot)
- [x] Exactly TWO `client:load` islands (Navbar, Newsletter); PromoBar,
      Hero, CategoryGrid, FeaturedProducts, ProductCard, ServiceBar,
      NewArrivals, Testimonials, AppCta and Footer are static `.astro`
- [x] Static bands' scroll reveal via `Reveal.astro` + one bundled page
      script; the Newsletter island keeps the React `Reveal`
- [x] Dark-mode toggle + `dark:` variants; light ships by default
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] `npx openspec validate --specs` passes for `template-treadly`
