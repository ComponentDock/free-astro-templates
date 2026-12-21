# Template: Seacliff (Luxury Hotel / Travel)

## Purpose

Seacliff is a single-page luxury resort hotel landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "The Grand Azure" website template design
(source: https://colorlib.com/wp/template/the-grand-azure/), built under a
DIFFERENT name (Seacliff — the coastal cliff brand) per the monorepo
naming mandate (never reuse the ColorLib source name), with the monorepo
stack: Astro (static output, no server adapter) + Tailwind CSS 4 +
TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/seacliff` recreates
https://colorlib.com/wp/template/the-grand-azure/ (ColorLib "The Grand
Azure" — luxury oceanfront hotel / resort landing template). The
primary implementation reference is the finished React port
`free-react-templates/apps/seacliff`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "The Grand Azure" — luxury oceanfront hotel /
  resort landing template. The demo's internal brand is "The Grand
  Azure"; the recreation brands itself **Seacliff** instead, but keeps
  the same section structure, content kinds, and design tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/seacliff`), section-for-section — that
  port already measured the design and recorded every token below (from
  the source's own stylesheet). The TEMPLATES.md screenshot
  (`grandazure-template-1771943856380.jpg`) is the visual reference.
- **Section order (1:1, from the React reference):**
  1. Preloader (island): full-screen `role="status"` overlay with the
     pulsing Diamond tile, hidden once `window` `load` fires (or
     immediately when `document.readyState` is already `complete`).
  2. Navbar (island): sticky `header` (white/80 blur, border-b, h-16
     lg:h-20) — Diamond tile + "Seacliff" wordmark → `#home`; nine
     desktop links (`lg:flex`) — About → `#`, Rooms → `#rooms`,
     Amenities → `#amenities`, Dining → `#dining`, Gallery → `#`,
     Rates → `#`, Blog → `#`, Experiences → `#`, Contact → `#` (the
     reference's dead anchors kept as-is); right cluster: Moon/Sun
     dark toggle persisting `seacliff-dark` (`'1'`/`'0'` strings,
     light-first), gold "Book Now" pill → `#booking`
     (`hidden sm:inline-flex`), and the hamburger (`lg:hidden`) with
     the `#mobile-menu` drawer (the same nine links + CTA, closing on
     link click or Escape, `aria-expanded` on the button).
  3. Hero (`id="home"`, static + one island): full-viewport seeded
     photo (`seacliff-1/1920/1080`, eager) with the
     `from-primary-900/70 via-primary-900/50 to-primary-900/80`
     overlay; gold accent rule; H1 "Experience" + `<br>` + the
     rotating-word island (Unforgettable Moments / Pure Elegance /
     True Comfort, 2200 ms interval, `text-accent-400`); blurb about
     Miami Beach; the floating `#booking` widget
     (`bg-primary-900/60 backdrop-blur-md` rounded-2xl bar) with
     Check-in / Check-out date inputs, Guests select (1/2/3/4/5+) and
     the gold "Check Availability" submit; the "Scroll" indicator →
     `#rooms` with the bouncing ChevronDown.
  4. Stats band (island, no id): `border-y bg-gray-50` band with four
     count-up counters — Guests Hosted 10,000+, Luxury Rooms 150+,
     Guest Rating 4.9, Years of Service 25+ — stepping every 30 ms from
     0 (interval started on mount, cleared on unmount; the SSR HTML
     ships the 0 figures).
  5. Rooms & Suites (`id="rooms"`, static): H2 "Rooms & Suites" +
     blurb; 3 cards — Deluxe Ocean Room $299, Premium Suite $499,
     Presidential Villa $899 — each with seeded photo
     (`seacliff-2..4/800/600`), blurb, feature list (Check ×4),
     "Book This Room" gold button → `#booking`.
  6. World-Class Amenities (`id="amenities"`, static): H2 + blurb; 6
     icon cards — Infinity Pool (Droplets), Full-Service Spa
     (Sparkles), Fine Dining (UtensilsCrossed), Fitness Center
     (Dumbbell), Private Beach (Palmtree), Concierge
     (ConciergeBell).
  7. Culinary Excellence (`id="dining"`, static): H2 + blurb; 3 venue
     cards — The Azure (Contemporary Fine Dining; Dinner 6:00 PM –
     11:00 PM), Coral Bar (Craft Cocktails & Small Plates; Open 4:00
     PM – 1:00 AM), Sunrise Cafe (International Breakfast & Brunch;
     Breakfast 6:30 AM – 11:00 AM) — seeded photos
     (`seacliff-11..13/800/600`) and a Clock hours row.
  8. A Glimpse of Paradise (`id="gallery"`, static): H2 + blurb; 6
     captioned image tiles (`seacliff-5..10/800/600`) with bottom
     gradient caption overlays and hover zoom.
  9. Testimonials (`id="testimonials"`, island): kicker "Guest
     Reviews" + H2 "What Our Guests Say" + blurb; one figure card —
     5 accent stars (`aria-label="5 out of 5 stars"`), `&ldquo;`
     blockquote, initials avatar, name + occasion — cycling 5
     testimonials with prev/next wrap-around buttons (no dots, as in
     the reference).
  10. FAQ (`id="faq"`, island): kicker "Good to Know" + H2
      "Frequently Asked Questions"; 5 accordion items with rounded
      +/- toggle circles, `aria-expanded` + `aria-controls
faq-panel-N`, single-open (all closed on load, as in the
      reference).
  11. CTA band (static, no id): `bg-gradient-to-br
from-primary-700 to-primary-900` — H2 "Make Your Stay
      Extraordinary" + blurb + gold "Book Your Stay" → `#booking` and
      outlined "View Offers" → `#rooms`.
  12. Footer (static + one island): `bg-gray-900` — brand → `#home`,
      blurb, address 1 Ocean Drive Miami Beach FL 33139, phone
      (555) 456-7890 (`tel:`), reservations@seacliff.com (`mailto:`),
      3 social circles (Facebook / Instagram / Twitter brand SVGs) →
      `#home`; three link columns (Hotel, Explore, Guest Services)
      with `href="#home"` links; the "Stay Updated" column is the
      FooterSignup island (email input + gold Subscribe button →
      `role="status"` confirmation); legal row © 2026 Seacliff +
      Privacy Policy / Terms of Service / Style Guide → `#home`; the
      Component Dock credit line.
  13. CookieConsent (island): `role="dialog"` consent bar
      (`seacliff-cookie-consent`, guarded so it ships in the SSR HTML
      and hides when a stored choice exists) with Decline / Accept
      All.
  14. BackToTop (island): gold round ArrowUp button, appears past
      `scrollY > 300`, smooth scroll to top.
- **Design tokens (from the React reference's `index.css`):**
  - primary (deep blue/navy): 50 `#eff6ff`, 100 `#dbeafe`, 200
    `#bfdbfe`, 300 `#93c5fd`, 400 `#60a5fa`, 500 `#3b82f6`, 600
    `#1e40af` (links, focus), 700 `#1e3a8a` (CTA gradient start,
    hovers), 800 `#172554`, 900 `#0f172a` (CTA gradient end, hero
    overlay tints), 950 `#020617`.
  - accent (gold): 100 `#fef3c7`, 200 `#fde68a`, 300 `#fcd34d`, 400
    `#fbbf24` (rotating word + divider line), 500 `#f59e0b` (primary
    buttons), 600 `#d97706` (hover), 700 `#b45309`, 800 `#92400e`,
    900 `#78350f`.
  - Fonts: **Playfair Display** (`--font-display`, headings,
    400–800) + **Plus Jakarta Sans** (`--font-sans`, body, 300–800)
    in ONE Google Fonts link.
  - Buttons: `rounded-lg px-5 py-2.5 text-sm font-medium inline-flex
gap-2` — primary gold (`bg-accent-500 … hover:bg-accent-600` with
    `shadow-accent-500/25`), secondary white with gray-300 border.
  - Sections alternate white / gray-50 / dark gray-950 with
    `py-20 lg:py-28` rhythm; `container mx-auto px-4 lg:px-8`;
    headings `text-3xl/4xl font-bold tracking-tight font-display`.
  - Dark mode: `.dark` class on `<html>` (class-based
    `@custom-variant`), toggle persisted in `seacliff-dark`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/seacliff-<n>/<w>/<h>`); icons → inline lucide
  geometry (23 icons: Diamond, Menu, Moon, Sun, X, ChevronDown, Check,
  Droplets, Sparkles, UtensilsCrossed, Dumbbell, Palmtree,
  ConciergeBell, Clock, ChevronLeft, ChevronRight, Star, Minus, Plus,
  Mail, MapPin, Phone, ArrowUp) extracted from the reference repo's
  `lucide-react` ESM modules into `glyphs.ts` and rendered by `Glyph`
  (islands) / `Icon.astro` (static); socials → the reference's three
  inline brand SVGs; Playfair Display + Plus Jakarta Sans via Google
  Fonts; brand text renames "The Grand Azure"/"Grand Azure" →
  "Seacliff" everywhere (logo wordmark, reservations@seacliff.com,
  copyright).

Seacliff lives in `apps/seacliff` and uses shared React components from
`packages/ui` (Button, ButtonLink, cn) inside islands only; static
`.astro` bands reproduce the same button markup by hand (no React in
static pages, per AGENTS.md).

## Requirements

### Requirement: Preloader

The system SHALL render a full-screen loading overlay that hides once
the page finishes loading.

#### Scenario: Loading overlay

- **GIVEN** the page is rendered while the document is still loading
- **WHEN** the page loads
- **THEN** a `role="status"` overlay labelled "Loading" with the
  pulsing brand tile SHALL cover the viewport
- **AND** it SHALL be removed when the window `load` event fires

#### Scenario: Already-complete document

- **GIVEN** the document is already `complete` when the island renders
- **WHEN** the island renders
- **THEN** no overlay SHALL be shown

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Seacliff", anchor links, a "Book Now" button, and a dark-mode toggle.

#### Scenario: Navbar content

- **GIVEN** the Seacliff page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Seacliff" and links to
  About, Rooms, Amenities, Dining, Gallery, Rates, Blog, Experiences,
  and Contact
- **AND** the navbar SHALL show a "Book Now" button and a dark-mode
  toggle button

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the mobile navigation menu SHALL expand and the button SHALL
  reflect the expanded state via `aria-expanded`
- **AND** pressing Escape SHALL close the menu again

### Requirement: Hero section

The system SHALL render a full-viewport hero with a headline, blurb, a
floating booking widget, and a scroll indicator.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Experience" with a
  rotating span between "Unforgettable Moments", "Pure Elegance", and
  "True Comfort"
- **AND** it SHALL show a short blurb about the oceanfront resort
- **AND** it SHALL show a booking widget with Check-in, Check-out, and
  Guests fields and a "Check Availability" button

#### Scenario: Rotating headline word

- **GIVEN** the hero is displayed
- **WHEN** the page has been open for 2200 ms
- **THEN** the headline span SHALL rotate to the next phrase
- **AND** the rotation SHALL cycle through the three phrases and wrap
  around

### Requirement: Stats band

The system SHALL render a stats band with four animated counters.

#### Scenario: Counters content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show four statistics: Guests Hosted, Luxury Rooms,
  Guest Rating, and Years of Service
- **AND** each counter SHALL count up from zero to its final value

### Requirement: Rooms section

The system SHALL render a rooms section with three accommodation cards.

#### Scenario: Room cards

- **GIVEN** the page is rendered
- **WHEN** the Rooms section is displayed
- **THEN** it SHALL contain a heading "Rooms & Suites"
- **AND** it SHALL show cards for Deluxe Ocean Room, Premium Suite, and
  Presidential Villa, each with a price, a feature list, and a "Book
  This Room" button

### Requirement: Amenities section

The system SHALL render an amenities section with six feature cards.

#### Scenario: Amenity cards

- **GIVEN** the page is rendered
- **WHEN** the Amenities section is displayed
- **THEN** it SHALL contain a heading "World-Class Amenities"
- **AND** it SHALL show cards for Infinity Pool, Full-Service Spa, Fine
  Dining, Fitness Center, Private Beach, and Concierge

### Requirement: Dining section

The system SHALL render a dining section with three venue cards.

#### Scenario: Venue cards

- **GIVEN** the page is rendered
- **WHEN** the dining section is displayed
- **THEN** it SHALL contain a heading "Culinary Excellence"
- **AND** it SHALL show cards for The Azure, Coral Bar, and Sunrise
  Cafe, each with a cuisine description and opening hours

### Requirement: Gallery section

The system SHALL render a gallery with six captioned images.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery is displayed
- **THEN** it SHALL contain a heading "A Glimpse of Paradise"
- **AND** it SHALL show at least six image tiles with captions

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with five quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Guests Say"
- **AND** it SHALL show a quote slide with an initials avatar, a name,
  and an occasion label

#### Scenario: Carousel navigation

- **GIVEN** the testimonials section is displayed
- **WHEN** the user activates the next/previous control
- **THEN** the displayed testimonial SHALL change to the adjacent slide
- **AND** the controls SHALL wrap around at both ends

### Requirement: FAQ section

The system SHALL render an FAQ accordion with expandable questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
  and five question buttons

#### Scenario: Expand answer

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question item
- **THEN** the item's answer SHALL be revealed and `aria-expanded` set
  to `true`
- **AND** activating another question SHALL collapse the previously
  open one

### Requirement: Call to action

The system SHALL render a closing CTA band with a headline and two
buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Make Your Stay Extraordinary"
- **AND** it SHALL show "Book Your Stay" and "View Offers" buttons

### Requirement: Footer

The system SHALL render a dark footer with link columns, contact
details, a newsletter form, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Seacliff" brand and a blurb
- **AND** it SHALL show link columns (Hotel, Explore, Guest Services)
- **AND** it SHALL show the street address, phone number, and email
  address
- **AND** it SHALL show a "Stay Updated" newsletter form with an email
  input and a Subscribe button
- **AND** it SHALL show a copyright line with Privacy Policy and Terms
  links

#### Scenario: Newsletter confirmation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an email address
- **THEN** the form SHALL be replaced by a `role="status"`
  confirmation thanking the subscriber

### Requirement: Page chrome and accessibility

The system SHALL render standard page chrome: landmarks, skip link,
document title, dark-mode toggle, and scroll reveal.

#### Scenario: Document and landmarks

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** the Header SHALL be in the `banner` landmark, the main
  content in the `main` landmark, and the Footer in the `contentinfo`
  landmark
- **AND** the document title SHALL be "Seacliff — Luxury Resort Hotel"
- **AND** a skip-to-content link SHALL be available

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the preference SHALL persist across reloads via
  `seacliff-dark`

#### Scenario: Scroll reveal

- **GIVEN** the page is rendered
- **WHEN** a static band's block first enters the viewport
- **THEN** it SHALL fade up from `translate-y-6 opacity-0` to
  `translate-y-0 opacity-100`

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
under `apps/seacliff/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/seacliff/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before implementation (this file)
- [x] Island tests at 100% coverage (Glyph, Preloader, Navbar, Reveal,
      RotatingWord, StatsBand, Testimonials, Faq, FooterSignup,
      CookieConsent, BackToTop)
- [x] Build-output test asserts the exported `dist/index.html` contains
      the required sections and the Component Dock footer link (`.astro`
      files are excluded from coverage and verified this way per
      docs/verification.md)
- [x] Section order matches the reference 1:1 (preloader → navbar →
      hero + booking widget → stats → rooms → amenities → dining →
      gallery → testimonials → FAQ → CTA → footer)
- [x] Brand tokens in `@theme static`: navy primary `#eff6ff` →
      `#020617` (600 `#1e40af`, 700 `#1e3a8a`, 900 `#0f172a`) + gold
      accent (500 `#f59e0b`, 400 `#fbbf24`, 600 `#d97706`); Playfair
      Display + Plus Jakarta Sans in one Fonts link
- [x] Seeded picsum photography (13 images: hero 1 + rooms 3 + dining
      3 + gallery 6)
- [x] NINE `client:load` islands (Preloader, Navbar, RotatingWord,
      StatsBand, Testimonials, Faq, FooterSignup, CookieConsent,
      BackToTop); Hero, Rooms, Amenities, Dining, Gallery, Cta and
      Footer are static `.astro`
- [x] Static bands' scroll reveal via `Reveal.astro` + one bundled
      page script; the island content keeps the React `Reveal`
- [x] Dark-mode toggle + `dark:` variants + prevent-flash inline
      script; light ships by default
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] `npx openspec validate --specs` passes for `template-seacliff`
