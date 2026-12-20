# Template: Moda (Fashion & Lifestyle E-commerce Template)

## Purpose

Moda is a single-page fashion & lifestyle e-commerce landing template in
the free-astro-templates monorepo. It is an Astro recreation of the
ColorLib free "Shopper" website template design (see TEMPLATES.md),
built under a different name (Moda — the fashion house) with the monorepo
stack: Astro (static output) + Tailwind CSS 4 + TypeScript (strict),
with React islands only where the design needs behaviour, 100% coverage
on shared packages and island code.

Source mapping: `apps/moda` recreates
https://colorlib.com/wp/template/shopper/ (ColorLib "Shopper" — fashion
/ lifestyle e-commerce landing template).

## Design reference (replication findings)

- **Original:** ColorLib "Shopper" — fashion & lifestyle e-commerce
  landing template (source: https://colorlib.com/wp/template/shopper/).
- **Pointer status:** the TEMPLATES.md screenshot
  (`shopper-template-1770211205661.jpg`) is the visual reference — a
  photographic fashion hero, fuchsia/violet (#C026D3) primary for the
  announcement bar, CTAs and the sale gradient, orange (#F97316)
  discount badges, display font Outfit over Inter body, light page with
  a class-based dark mode. This Astro port follows the React reference
  (`free-react-templates/apps/moda`), section-for-section — that port
  already measured the design and recorded every token below.
- **Section order (1:1, from the React reference):**
  1. Announcement bar (static): `bg-primary-600` strip — "Free shipping
     on orders over $100 | Use code **LUXE20** for 20% off".
  2. Navbar (`sticky` header island): ShoppingBag tile + "Moda"
     wordmark → `#home`, five desktop links (`lg:flex`) — Shop →
     `#featured`, Categories → `#categories`, New Arrivals →
     `#new-arrivals`, Sale → `#sale`, About → `#about` — the right icon
     cluster: Search button, Moon/Sun dark toggle persisting `moda-dark`
     (`'1'`/`'0'` strings, SSR-guarded so light ships), Account button,
     Cart button with a `2` badge, and the hamburger (`lg:hidden`) with
     the `#mobile-menu` drawer (same five links + "My Account" →
     `#account`) closing on link click or Escape.
  3. Hero (static, no section id, as in the reference): full-bleed
     seeded photo (`moda-hero/1920/1080`) under a left-to-right gray
     scrim, badge "Spring/Summer 2032 Collection", H1 "Elevate Your
     **Everyday** Style" (the accent word in `text-primary-400`),
     blurb, "Shop Collection" (`bg-primary-600`) → `#featured` +
     "Browse Categories" (glass outline) → `#categories`, the 3-stat
     row (50K+ Happy Customers / 4.9 Average Rating / 500+ Premium
     Products), the two floating trust chips (Free Shipping, Secure
     Checkout — `lg` only) and the centered "Scroll" indicator
     (ChevronDown, `animate-bounce`).
  4. Trust bar (static): `border-y` strip, 4 features — Free Shipping
     (Truck), Secure Payment (Lock), Easy Returns (RotateCcw), 24/7
     Support (Headphones).
  5. Featured products (`id="featured"`, static + Reveal): heading
     "Featured Products" + "View All Products" (`href="#"`) link, an
     8-card grid (`lg:grid-cols-4`) — photo, optional badge (New /
     Bestseller / -25% / -19%), hover "Add to Cart" overlay, category
     kicker, name, star rating, price (+ strikethrough old price) and
     three colour swatches per card.
  6. Shop by category (`id="categories"`, static + Reveal): heading
     "Shop by Category", 6 photo cards (Clothing 124 / Accessories 86 /
     Footwear 52 / Bags 38 / Jewelry 64 / Watches 28) with gradient
     scrim, count and "Shop Now" (`href="#"`).
  7. New arrivals (`id="new-arrivals"`, static + Reveal): "Just
     Dropped" + "See All New" (`href="#"`), 4 cards with the emerald
     "New" badge.
  8. Season sale (`id="sale"`, static + Reveal + Countdown island):
     `from-primary-600 to-primary-800` gradient band — kicker "Limited
     Time Offer", h2 "Season Sale", "Up to 50% off on selected items",
     the `#sale-countdown` island (Days / Hours / Minutes / Seconds
     boxes ticking every second from a rolling deadline ~2 days 14 h
     36 m 48 s away, `String(value).padStart(2, '0')`), the white "Shop
     All Sale" CTA (`href="#"`) and 4 sale cards with orange discount
     badges (-25% / -18% / -17% / -19%) and strikethrough prices.
  9. Testimonials (`id="about"`, static + Reveal): heading "What Our
     Customers Say", 3 quote cards — 5-star row (`aria-label="5 out of
     5 stars"`), `&ldquo;…&rdquo;` blockquote, seeded avatar, name /
     location and an emerald "Verified" BadgeCheck chip — plus the
     trust row (Trustpilot / SSL Secured / Verified Reviews).
  10. Newsletter (island): `bg-gray-900` band — h2 "Get 20% Off Your
      First Order", blurb, the `noValidate` email form (sr-only label
      `newsletter-email`, placeholder "Enter your email", Subscribe) with
      per-field `role="alert"` "Please enter a valid email address."
      validation swapping to the `role="status"` "You're on the list!
      Check your inbox for 20% off." panel, the consent line and the
      4-feature row (Exclusive Offers / New Arrivals First / Free
      Returns / Style Tips), wrapped in the React `Reveal`.
  11. Footer (static `bg-gray-50` with an embedded mini-signup island):
      the "Join Our Newsletter" card ("Get 15% off your first order…",
      `noValidate` form with `role="alert"` validation →
      `role="status"` "Thanks for subscribing!"), the ShoppingBag brand
      → `#home` + blurb, three link columns (Shop / Help / About, 15
      links, `href="#"`), the bottom bar (`© 2026 Moda. All rights
      reserved.` + Privacy / Terms → `#href="#"` + VISA / AMEX /
      Mastercard payment chips) and the `More templates at{' '}`
      Component Dock credit → `https://www.componentdock.com/`.
  12. Cookie-consent region (`role="region"` aria-label "Cookie
      consent", island, fixed bottom-left): the dialog ships in the SSR
      HTML (localStorage is guarded during prerender), Decline /
      Accept All persist `moda-cookie-consent` (`'declined'` /
      `'accepted'`) and hide it; an existing choice hides it on mount.
  13. Back-to-top button (island): absent until `scrollY > 400`, then a
      fuchsia round button that smooth-scrolls to the top.
- **Scroll reveal:** the static bands (featured / categories / new
  arrivals / sale / testimonials) wrap their blocks in `Reveal.astro`
  (`data-reveal`, authored `transition-delay`) driven by ONE bundled
  page script in `index.astro`; the Newsletter island keeps the React
  `Reveal` (page script never touches hydrated DOM). Fallback with no
  IntersectionObserver: reveal immediately, matching the reference.
- **Design tokens (from the React reference's `index.css`):**
  - Brand primary = the fuchsia scale: `#fdf4ff` (50) → `#4a044e`
    (950), 600 `#c026d3` announcement bar / CTAs / sale gradient, 700
    `#a21caf` hover, 400 `#e879f9` the H1 accent word, 200 `#f5d0fe`
    sale kicker text.
  - Accent orange (badges): 500 `#f97316`, 400 `#fb923c`, 200
    `#fed7aa`, 900 `#7c2d12`.
  - Neutrals = Tailwind gray; the newsletter band `bg-gray-900`, the
    footer `bg-gray-50`.
  - Fonts: **Outfit** (display: headings, logo, countdown digits) +
    **Inter** (body) in ONE Google Fonts link
    (`family=Inter:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap`).
  - Shapes: CTAs `rounded-lg`, cards `rounded-xl` / `rounded-2xl`,
    swatches `rounded-full`.
- **Recreation decisions:** photography ships as seeded picsum
  placeholders exactly like the reference (hero, 8 products, 6
  categories, 4 arrivals, 4 sale items, 3 testimonial avatars), no
  `loading` attribute anywhere the reference does not author one
  (products / categories / arrivals / sale / avatars carry
  `loading="lazy"`, the hero does not); icons → lucide geometry inlined
  via `Glyph` (islands) / `Icon.astro` (static), no icon package; the
  page ships LIGHT by default (no `dark` class) — the Navbar island
  restores a persisted `moda-dark` choice.

## Requirements

### Requirement: Announcement bar

The system SHALL render an announcement bar above the navigation with
the free-shipping offer and a promo code.

#### Scenario: Announcement bar content

- **GIVEN** the Moda page is rendered
- **WHEN** the page loads
- **THEN** the bar SHALL show "Free shipping on orders over $100"
- **AND** it SHALL show the promo code "LUXE20" with "for 20% off"

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Moda", anchor links to the page's sections, utility icon buttons, a
dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Moda page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Moda" with a bag icon
- **AND** the navbar SHALL show links for Shop, Categories, New
  Arrivals, Sale, and About
- **AND** the navbar SHALL show Search, dark-mode toggle, Account, and
  Cart (badge "2") buttons

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the choice SHALL persist in `localStorage` under `moda-dark`
  while the server render ships light

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport
- **WHEN** the user opens the menu
- **THEN** the `#mobile-menu` drawer SHALL reveal the five links plus
  "My Account"
- **AND** following a link or pressing Escape SHALL close the drawer

### Requirement: Hero section

The system SHALL render a photographic hero with a badge, headline,
blurb, two call-to-action buttons, a stats row, floating trust chips,
and a scroll indicator.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the badge "Spring/Summer 2032 Collection"
- **AND** it SHALL contain a level-1 heading "Elevate Your Everyday
  Style"
- **AND** it SHALL show "Shop Collection" and "Browse Categories"
  buttons

#### Scenario: Hero stats and chips

- **GIVEN** the hero is displayed
- **WHEN** the user reviews the hero
- **THEN** it SHALL show the three stats 50K+ Happy Customers, 4.9
  Average Rating, and 500+ Premium Products
- **AND** it SHALL show the Free Shipping and Secure Checkout chips on
  large viewports

### Requirement: Trust bar

The system SHALL render a four-feature trust bar.

#### Scenario: Trust bar content

- **GIVEN** the page is rendered
- **WHEN** the trust bar is displayed
- **THEN** it SHALL show Free Shipping, Secure Payment, Easy Returns,
  and 24/7 Support with a description each

### Requirement: Featured products

The system SHALL render a featured-products grid with badges, ratings,
prices, swatches, and a hover add-to-cart control.

#### Scenario: Featured products content

- **GIVEN** the page is rendered
- **WHEN** the featured section is displayed
- **THEN** it SHALL contain a heading "Featured Products" and a "View
  All Products" link
- **AND** it SHALL show eight product cards each with a photo, name,
  category, rating, price, and three colour swatches

#### Scenario: Product badges and hover cart

- **GIVEN** a product card with a badge is displayed
- **WHEN** the user reviews the card
- **THEN** the badge SHALL read New, Bestseller, or the discount
  percentage
- **AND** hovering the card SHALL reveal an "Add to Cart" control (CSS
  hover — no JS)

### Requirement: Shop by category

The system SHALL render a category grid linking to shop sections.

#### Scenario: Category grid content

- **GIVEN** the page is rendered
- **WHEN** the category section is displayed
- **THEN** it SHALL contain a heading "Shop by Category"
- **AND** it SHALL show six cards (Clothing, Accessories, Footwear,
  Bags, Jewelry, Watches) each with a product count and a "Shop Now"
  link

### Requirement: New arrivals

The system SHALL render a new-arrivals grid.

#### Scenario: New arrivals content

- **GIVEN** the page is rendered
- **WHEN** the new-arrivals section is displayed
- **THEN** it SHALL contain a heading "Just Dropped" and a "See All
  New" link
- **AND** it SHALL show four cards each with the emerald "New" badge,
  a category, a name, and a price

### Requirement: Season sale with countdown

The system SHALL render a gradient sale band with a live countdown and
discounted product cards.

#### Scenario: Sale band content

- **GIVEN** the page is rendered
- **WHEN** the sale section is displayed
- **THEN** it SHALL contain the kicker "Limited Time Offer", the
  heading "Season Sale", and the line "Up to 50% off on selected items"
- **AND** it SHALL show a "Shop All Sale" link and four sale cards with
  discount badges and strikethrough prices

#### Scenario: Countdown ticks

- **GIVEN** the sale band is rendered in a browser
- **WHEN** the countdown is displayed
- **THEN** it SHALL show Days, Hours, Minutes, and Seconds boxes
  zero-padded to two digits
- **AND** it SHALL decrement every second and clamp to zeros after the
  deadline passes
- **AND** the interval SHALL be cleared when the component unmounts

### Requirement: Testimonials

The system SHALL render a testimonials section with quotes and a trust
row.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Customers Say"
- **AND** it SHALL show three quote cards each with a five-star row, a
  quote, an avatar, an author name and location, and a "Verified" chip
- **AND** it SHALL show the trust row Trustpilot, SSL Secured, and
  Verified Reviews

### Requirement: Newsletter signup

The system SHALL render a newsletter band with a validating email form.

#### Scenario: Newsletter content

- **GIVEN** the page is rendered
- **WHEN** the newsletter band is displayed
- **THEN** it SHALL contain a heading "Get 20% Off Your First Order",
  an email input, and a Subscribe button
- **AND** it SHALL show the four-feature row (Exclusive Offers, New
  Arrivals First, Free Returns, Style Tips)

#### Scenario: Newsletter validation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an invalid email
- **THEN** a `role="alert"` error "Please enter a valid email address."
  SHALL appear and the form SHALL NOT submit
- **AND** a valid submit SHALL replace the form with the
  `role="status"` message "You're on the list! Check your inbox for
  20% off."

### Requirement: Footer

The system SHALL render a light footer with a mini newsletter card,
brand blurb, link columns, a copyright line, legal links, payment
chips, and an embedded validating signup form.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Join Our Newsletter" card with the 15%
  off copy and a Subscribe control
- **AND** it SHALL show the brand blurb and the columns Shop, Help,
  and About with their 15 links
- **AND** it SHALL show "© 2026 Moda. All rights reserved.", Privacy /
  Terms links, and the VISA / AMEX / Mastercard chips

#### Scenario: Footer signup validation

- **GIVEN** the footer signup form is displayed
- **WHEN** the user submits an invalid email
- **THEN** a `role="alert"` error SHALL appear
- **AND** a valid submit SHALL show "Thanks for subscribing!" in a
  `role="status"` element and remove the form

### Requirement: Cookie consent

The system SHALL render a cookie-consent region that records the
visitor's choice.

#### Scenario: Cookie consent

- **GIVEN** the page is rendered with no stored choice
- **WHEN** the dialog is shown
- **THEN** the user SHALL be able to accept or decline the consent
- **AND** the choice SHALL persist under `moda-cookie-consent` and the
  dialog SHALL disappear
- **AND** with a stored choice the dialog SHALL NOT show

### Requirement: Back to top

The system SHALL render a back-to-top control that appears after the
page is scrolled down.

#### Scenario: Back to top

- **GIVEN** the page is scrolled past the threshold
- **WHEN** the user presses the back-to-top button
- **THEN** the page SHALL scroll to the top
- **AND** the button SHALL hide again when scrolled back above the
  threshold

### Requirement: Scroll reveal

The system SHALL reveal the static bands' content as it enters the
viewport.

#### Scenario: Reveal on intersect

- **GIVEN** the static bands are rendered
- **WHEN** a `data-reveal` block first intersects the viewport
- **THEN** it SHALL transition from `translate-y-6 opacity-0` to
  `translate-y-0 opacity-100` with its authored delay
- **AND** without `IntersectionObserver` all blocks SHALL reveal
  immediately

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Moda app is rendered
- **WHEN** the page loads
- **THEN** the announcement bar SHALL precede the banner landmark, the
  sections SHALL compose the main landmark, and the footer SHALL be the
  contentinfo landmark
- **AND** the document title SHALL be "Moda — Fashion & Lifestyle"
- **AND** the page SHALL ship light (no `dark` class in the static
  HTML)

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
under `apps/moda/` may contain "ColorLib"/"Colorlib" or a colorlib.com
URL — code, comments, CSS, markup, metadata and filenames included.
Provenance lives only in this spec, `TEMPLATES.md` and the commit/PR
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead. (The
visible site brand "Moda" is the React reference's own choice of
wordmark and is not provenance.)

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/moda/` is inspected
- **THEN** none SHALL contain the source site's domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Spec written before implementation (this file)
- [ ] Island tests at 100% coverage (Glyph, Navbar, Countdown,
      Newsletter, Reveal, FooterSignup, CookieBanner, BackToTop)
- [ ] Build-output test asserts the exported `dist/index.html` contains
      the required sections and the Component Dock footer link
- [ ] Section order matches the reference 1:1 (announcement bar →
      navbar → hero → trust bar → featured → categories → new arrivals
      → sale → testimonials → newsletter → footer → cookie consent →
      back to top)
- [ ] Brand tokens in `@theme static`: fuchsia primary `#fdf4ff` →
      `#4a044e` (600 `#c026d3`, 700 `#a21caf`), orange accent
      `#f97316`, Outfit + Inter fonts, rounded-lg CTAs
- [ ] Photographic hero + product/category/arrival/sale/testimonial
      imagery via seeded picsum placeholders (lazy where the reference
      authors `loading="lazy"`)
- [ ] Featured 8-card grid with badges + hover cart; 6-card category
      grid; 4-card new arrivals; sale band with the live countdown;
      3 testimonials + trust row
- [ ] Exactly SIX `client:load` islands (Navbar, Countdown, Newsletter,
      FooterSignup, CookieBanner, BackToTop); AnnouncementBar, Hero,
      TrustBar, FeaturedProducts, Categories, NewArrivals, SeasonSale,
      Testimonials and Footer are static `.astro`
- [ ] Static bands' scroll reveal via `Reveal.astro` + one bundled page
      script; the Newsletter island keeps the React `Reveal`
- [ ] Dark-mode toggle + `dark:` variants; light ships by default
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
- [ ] `npx openspec validate --specs` passes for `template-moda`
