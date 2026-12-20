# Template: Sooth (Luxury Spa Landing)

## Purpose

Sooth is a single-page luxury spa & wellness landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Serenite" website template design (see TEMPLATES.md), built under a
different name (Sooth — the feeling of calm a great spa leaves you with)
with the monorepo stack: Astro (static output) + Tailwind CSS 4 +
TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/sooth` recreates
https://colorlib.com/wp/template/serenite/ (ColorLib "Serenite" — luxury
spa / beauty salon website template).

## Design reference (replication findings)

- **Original:** ColorLib "Serenite" — luxury spa / beauty salon / wellness
  center website template (source: https://colorlib.com/wp/template/serenite/).
- **Pointer status:** the TEMPLATES.md screenshot
  (`serenite-template-1771943746919.jpg`) was reviewed as the visual
  reference. This Astro port follows the React reference
  (`free-react-templates/apps/sooth`), section-for-section — that port
  already measured the live design and recorded every token below.
- **Section order (1:1, from the React reference):**
  1. Navbar (`sticky` header island): Sparkles tile + "Sooth" wordmark →
     `#home`, six desktop links (About → `#home`, Services → `#services`,
     Specialists → `#specialists`, Gallery → `#gallery`, Packages →
     `#packages`, Contact → `#contact`), Moon/Sun dark toggle persisting
     `sooth-theme` (`'dark'`/`'light'` string, SSR-guarded so light
     ships), the rose "Book Now" pill (`sm:inline-flex`) → `#contact`,
     hamburger (conditional drawer — closed ships no drawer markup, as in
     the reference) closing on link / CTA click.
  2. Hero (`id="home"`, island: rotating accent phrase + video modal),
     `bg-gradient-to-b from-primary-50 via-white to-white`, two
     `aria-hidden` blur orbs (rose `primary-200/40`, gold
     `accent-200/20`), the `h-px w-16 bg-accent-400` gold hairline, H1
     "Indulge in Pure _<phrase>_" where the italic `text-gradient` span
     rotates [Peace & Harmony, Rest & Renewal, Calm & Balance] every
     3500ms with wrap-around (`aria-live="polite"`), the blurb, "Book
     Your Treatment" (rose pill) → `#contact`, "View Services" (outline
     pill) → `#services`, "Watch Demo" (Play tile) opening the YouTube
     `role="dialog"` modal (Escape + backdrop + close button), and the
     three-stat `dl` under a `border-t` rule (15+ Years of Excellence,
     50+ Luxury Treatments, 5-Star Client Rated).
  3. Stats band (`border-y border-gray-200 bg-gray-50`, island): four
     IntersectionObserver-free count-ups (1200ms ease-out cubic) — 20K+
     Treatments Given (snaps to its short display label at the end),
     15+ Specialists, 10+ Years Experience, 4.9 Client Rating — SSR
     zeroed, each wrapped in the React `Reveal` with `index * 100` delay.
  4. Services (`id="services"`, static): eyebrow "Our Services", H2
     "Treatments & Services", blurb, 6 cards (Flower2 / Hand / Droplets /
     Scissors / Heart / Leaf tiles) — Facial Treatments from $85,
     Massage Therapy from $95, Body Treatments from $120, Hair Salon
     from $65, Nail Care from $45, Wellness from $150 — each with icon,
     title, blurb, "from $X" and a "Learn More" link → `#contact`.
  5. Specialists (`id="specialists"`, static): eyebrow "Our Team", H2
     "Our Expert Team", 4 cards with seeded lazy portraits
     (`picsum.photos/seed/sooth-team-1…4/600/720`), name, role,
     specialties, "N Years Experience" — Isabella Laurent, Marcus Chen,
     Sofia Ramirez, Amara Johnson.
  6. Gallery (`id="gallery"`, island): eyebrow "Gallery", H2 "A Glimpse
     of Sooth", 6 seeded photos (mixed `aspect-[4/3]` / `aspect-[3/4]` /
     `aspect-square`) with hover zoom + caption overlay; each button
     opens the lightbox `role="dialog"` (close button, backdrop click —
     not the inner image — and Escape).
  7. Results (`id="results"`, island): eyebrow "Transformations", H2
     "Visible Results", 2 before/after comparison cards — a `type="range"`
     input drives the `clip-path: inset(0 N% 0 0)` split (keyboard
     accessible, dependency-free) with Before / After chips and the
     "⇄" handle — "Facial Treatment" and "Skin Rejuvenation".
  8. Packages (`id="packages"`, static): eyebrow "Packages", H2
     "Signature Packages", 3 cards — Refresher $149, Indulgence $249
     (rose `bg-primary-600` card with the gold "Most Popular" badge),
     Ultimate Retreat $449 — each with tagline, "One-time package price",
     4 Check features and a "Book Package" CTA → `#contact`.
  9. Testimonials (`id="testimonials"`, island): eyebrow "Testimonials",
     H2 "What Our Clients Say", 6-slide carousel — round prev/next arrows
     (`-left-4`/`-right-4`), 6 dots with `aria-current`, SSR slide 1
     (Victoria Ellis), five-star `role="img"` row, `&ldquo;…&rdquo;`
     quote, name, role.
  10. FAQ (`id="faq"`, island): eyebrow "FAQ", H2 "Frequently Asked
      Questions", 5 single-open accordion items (first answer open on
      load), `aria-expanded` + rotating ChevronDown; "Do you sell gift
      cards?" answer names Sooth gift cards.
  11. Contact CTA (`id="contact"`, static): `bg-gradient-to-br
from-primary-600 to-primary-800`, Gift tile, H2 "Give the Gift of
      Relaxation", subtext, "Purchase Gift Card" (white pill) and "Book a
      Visit" (`border-2 border-white/30` outline) → `#contact`.
  12. Footer (static, `bg-gray-900`) with the NewsletterForm island:
      brand column (Sparkles tile + "Sooth" → `#home`, blurb, 3 social
      tiles — Instagram / Facebook / Pinterest inline SVG), the SERVICES
      column (Facials, Massage, Body Treatments, Hair Salon →
      `#services`), VISIT US (Mon–Fri: 9am–8pm, Sat–Sun: 10am–6pm,
      Beverly Hills, CA 90210, Free Parking Available), CONNECT
      (Instagram, Facebook, Pinterest, Newsletter → `#home`), the "Stay
      Updated" column (e-mail field + Subscribe island swapping to
      "Thank you for subscribing!"), the `border-t border-gray-800` bar
      ("© 2026 Sooth Spa. All rights reserved." + Privacy Policy /
      Terms of Service / Style Guide → `#home`) and the Component Dock
      credit line.
  - Extras: skip-to-content link (`#main`), cookie-consent dialog
    (island: Decline / Accept All persisting `sooth-cookie-consent`),
    fixed back-to-top round button (island: appears past scrollY > 300),
    scroll-reveal fade-in-up.
- **Islands (exactly TEN `client:load`):** Navbar (drawer + dark flip),
  Hero (rotating phrase + video modal), StatsBand (count-ups), Gallery
  (lightbox), Results (comparison sliders), Testimonials (carousel), Faq
  (accordion), NewsletterForm (subscribe swap), CookieConsent (dismiss),
  BackToTop (scroll visibility). Services, Specialists, Packages, Contact
  CTA and Footer are static `.astro` markup; seeded picsum placeholders
  ship for the portraits, gallery, before/after pair (no copied assets);
  lucide geometry is inlined via `Glyph` (islands) / `Icon.astro`
  (static), no icon package ships.
- **Scroll reveal:** every static band wraps its blocks in
  `Reveal.astro` (`data-reveal`, initial `translate-y-6 opacity-0`,
  authored `transition-delay`) driven by one bundled page script
  (IntersectionObserver; everything reveals immediately when the API is
  unavailable). Inside the islands the reference's React `Reveal`
  component ships verbatim with its own observer, so page script never
  touches hydrated DOM — both paths animate identically (700ms
  ease-out fade-in-up), exactly like the reference's
  `data-animate="fade-in-up"` behaviour.
- **Tokens (from the React reference's `index.css`):** rose primary
  `#fff1f2` → `#4c0519` (600 `#e11d48` brand/button fill, 700 `#be123c`
  hover) + gold accent (`#fbbf24` 400 hairline/stars, `#f59e0b` gradient
  end) re-declared 1:1 over the shared `packages/ui` scale in the app's
  `@theme static` block, `--shadow-soft` / `--shadow-soft-lg`,
  `@custom-variant dark` active, **Playfair Display** (headings,
  `--font-heading`) + **Lora** (body, `--font-sans`) in one Google Fonts
  link, `.text-gradient` = `linear-gradient(90deg, #f43f5e, #f59e0b)`
  clipped to the hero's rotating accent phrase.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Sooth",
anchor links to the page's sections, a "Book Now" CTA, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Sooth page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Sooth" (aria-label
  "Sooth home") and links to About, Services, Specialists, Gallery,
  Packages and Contact
- **AND** the navbar SHALL show a "Book Now" button → `#contact` and a
  dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the visitor presses the dark-mode toggle
- **THEN** the `dark` class SHALL be toggled on the document root
- **AND** the choice SHALL be persisted to `sooth-theme` in localStorage
  (`dark` / `light`)
- **AND** a persisted `dark` choice SHALL restore on the next visit

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the visitor presses the mobile menu button
- **THEN** the mobile navigation panel SHALL expand and the button SHALL
  reflect `aria-expanded="true"`
- **AND** activating a drawer link or the drawer "Book Now" CTA SHALL
  close it again

### Requirement: Hero section

The system SHALL render a centered hero with a gold hairline divider, a
headline whose accent phrase rotates, CTAs, a "Watch Demo" video modal
and a stats row.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the page's only level-1 heading starting
  with "Indulge in Pure" followed by a rose→gold gradient italic accent
  phrase
- **AND** it SHALL show links "Book Your Treatment" → `#contact` and
  "View Services" → `#services`
- **AND** it SHALL show stats "15+ Years of Excellence", "50+ Luxury
  Treatments" and "5-Star Client Rated"

#### Scenario: Rotating accent phrase

- **GIVEN** the hero is displayed
- **WHEN** 3500ms elapse
- **THEN** the accent phrase SHALL cycle Peace & Harmony → Rest &
  Renewal → Calm & Balance → Peace & Harmony
- **AND** the span SHALL carry `aria-live="polite"`

#### Scenario: Watch demo modal

- **GIVEN** the hero is displayed
- **WHEN** the visitor activates "Watch Demo"
- **THEN** a `role="dialog"` "Demo video" modal SHALL open with a
  YouTube iframe
- **AND** the close button, the backdrop press and the Escape key SHALL
  each close it

### Requirement: Stats band

The system SHALL render an animated stats band with four count-up
counters.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show 20K+ Treatments Given, 15+ Specialists, 10+
  Years Experience and 4.9 Client Rating
- **AND** each counter SHALL count up over ~1200ms once mounted
- **AND** the static prerender SHALL ship each counter's final figure
  (`requestAnimationFrame` is unavailable while prerendering, so the
  reference's rAF guard derives it during render); hydration resets to
  zero and animates, exactly like the reference
- **AND** when `requestAnimationFrame` is unavailable the final value
  SHALL be derived during render

### Requirement: Services section

The system SHALL render a services section with six service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Treatments & Services"
- **AND** it SHALL show cards for Facial Treatments, Massage Therapy,
  Body Treatments, Hair Salon, Nail Care and Wellness
- **AND** each card SHALL show an icon, a title, a blurb, a "from $X"
  price line and a "Learn More" link → `#contact`

### Requirement: Specialists section

The system SHALL render a specialists section with four team member
cards.

#### Scenario: Specialists content

- **GIVEN** the page is rendered
- **WHEN** the specialists section is displayed
- **THEN** it SHALL contain a heading "Our Expert Team"
- **AND** it SHALL show cards for Isabella Laurent, Marcus Chen, Sofia
  Ramirez and Amara Johnson
- **AND** each card SHALL show a seeded portrait image, name, role,
  specialties and years of experience

### Requirement: Gallery section

The system SHALL render a photo gallery with six images and a lightbox.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL contain a heading "A Glimpse of Sooth"
- **AND** it SHALL show six seeded, captioned images with a hover zoom

#### Scenario: Lightbox

- **GIVEN** the gallery is displayed
- **WHEN** a photo button is activated
- **THEN** a `role="dialog"` lightbox SHALL open with the caption as its
  accessible name
- **AND** the close button, the backdrop press (not the inner image) and
  the Escape key SHALL close it

### Requirement: Results section

The system SHALL render two before/after comparison sliders.

#### Scenario: Comparison content

- **GIVEN** the page is rendered
- **WHEN** the results section is displayed
- **THEN** it SHALL contain a heading "Visible Results" and cards for
  "Facial Treatment" and "Skin Rejuvenation"
- **AND** each card SHALL show a before and an after image with Before /
  After chips

#### Scenario: Slider drag

- **GIVEN** a comparison card is displayed
- **WHEN** the visitor moves its `type="range"` slider
- **THEN** the split position SHALL follow the input value (50 by
  default, 0–100 range)

### Requirement: Packages section

The system SHALL render a pricing section with three packages.

#### Scenario: Packages content

- **GIVEN** the page is rendered
- **WHEN** the packages section is displayed
- **THEN** it SHALL contain a heading "Signature Packages"
- **AND** it SHALL show Refresher ($149), Indulgence ($249, with a "Most
  Popular" badge) and Ultimate Retreat ($449) cards
- **AND** each card SHALL show four Check features and a "Book Package"
  link → `#contact`

### Requirement: Testimonials section

The system SHALL render a six-slide testimonials carousel.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Clients Say"
- **AND** each slide SHALL show a five-star `role="img"` row, a quoted
  quote, a name and a role
- **AND** the SSR output SHALL show slide 1 (Victoria Ellis)

#### Scenario: Carousel navigation

- **GIVEN** the carousel is displayed
- **WHEN** the visitor presses the next or previous arrow
- **THEN** the visible testimonial SHALL advance / rewind with wrap-around
- **AND** the dot indicators SHALL jump to a slide and report
  `aria-current`

### Requirement: FAQ section

The system SHALL render an FAQ section with five accordion items.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show five questions including booking advance notice
  and gift card questions
- **AND** the first answer SHALL be open on load

#### Scenario: Accordion toggle

- **GIVEN** an FAQ item is displayed
- **WHEN** the visitor activates the item's toggle button
- **THEN** the answer SHALL toggle and the button SHALL report
  `aria-expanded`
- **AND** only one answer SHALL be open at a time

### Requirement: Contact CTA

The system SHALL render a closing gradient CTA band with a headline and
two buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain the heading "Give the Gift of Relaxation"
- **AND** it SHALL show "Purchase Gift Card" (white pill) and "Book a
  Visit" (white outline) buttons → `#contact`

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form
and a bottom bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand "Sooth", three social tiles, and the
  columns SERVICES, VISIT US and CONNECT
- **AND** it SHALL show a "Stay Updated" newsletter form with a required
  e-mail input and a "Subscribe" button
- **AND** it SHALL show a bottom bar with "© 2026 Sooth Spa. All rights
  reserved." and Privacy Policy / Terms of Service / Style Guide links

#### Scenario: Newsletter submit

- **GIVEN** the newsletter form
- **WHEN** the visitor submits an e-mail address
- **THEN** the form SHALL be replaced in place by "Thank you for
  subscribing!" without a page reload
- **AND** an empty submission SHALL do nothing

### Requirement: Cookie consent and back to top

The system SHALL render a cookie-consent dialog and a back-to-top
button as islands.

#### Scenario: Cookie consent

- **GIVEN** no cookie choice is stored
- **WHEN** the page loads
- **THEN** a `role="dialog"` "Cookie consent" SHALL show Decline and
  Accept All buttons
- **AND** either SHALL persist `sooth-cookie-consent` and hide the
  dialog; a stored choice SHALL keep it hidden on the next visit

#### Scenario: Back to top

- **GIVEN** the page is loaded at the top
- **WHEN** the visitor scrolls past 300px
- **THEN** a "Back to top" button SHALL appear
- **AND** activating it SHALL scroll to the top smoothly; scrolling back
  up SHALL hide it

### Requirement: Scroll reveal

The system SHALL fade content up the first time it enters the viewport,
for both the static bands and the island content, with an immediate
reveal fallback when IntersectionObserver is unavailable.

#### Scenario: Static bands reveal

- **GIVEN** the page loads with an IntersectionObserver
- **WHEN** a `[data-reveal]` block enters the viewport
- **THEN** its `translate-y-6 opacity-0` initial state SHALL swap to
  `translate-y-0 opacity-100`
- **AND** before intersection the block SHALL ship hidden in the SSR
  HTML

#### Scenario: Island reveal

- **GIVEN** an island is hydrated
- **WHEN** its `Reveal` wrappers enter the viewport
- **THEN** they SHALL animate identically (700ms ease-out) without the
  page script touching them

### Requirement: Page composition

The system SHALL compose the bands in reference order inside one page
with a banner, a main and a contentinfo landmark, and SHALL set the
document title.

#### Scenario: Full page render

- **GIVEN** the Sooth page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be in the banner landmark, all sections
  SHALL be in the main landmark, and the footer SHALL be in the
  contentinfo landmark
- **AND** the bands SHALL appear in the order navbar, hero, stats,
  services, specialists, gallery, results, packages, testimonials, faq,
  cta, footer, cookie consent, back to top
- **AND** the document title SHALL be "Sooth — Spa Template"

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
under `apps/sooth/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
TEMPLATES.md and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/sooth/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before implementation (this file)
- [x] Island tests at 100% coverage (Glyph, Reveal, Navbar, Hero,
      StatsBand, Gallery, Results, Testimonials, Faq, NewsletterForm,
      CookieConsent, BackToTop)
- [x] Build-output test asserts the exported `dist/index.html` contains
      the required sections and the Component Dock footer link
- [x] Section order matches the reference 1:1 (navbar → hero → stats →
      services → specialists → gallery → results → packages →
      testimonials → faq → cta → footer)
- [x] Brand tokens in `@theme static`: rose primary `#fff1f2` →
      `#4c0519` (600 `#e11d48`, 700 `#be123c`), gold accent `#fbbf24`,
      `text-gradient` rose → gold clipped to the hero accent phrase
- [x] Hero: gold hairline divider, rotating accent phrase, Watch Demo
      YouTube modal, three-stat dl; CTA band gradient
      `from-primary-600 to-primary-800`; footer dark (gray-900)
- [x] Stats band counts up 20K+ / 15+ / 10+ / 4.9 from SSR zeros
- [x] Gallery lightbox + Results range-driven comparison + Testimonials
      6-slide carousel + FAQ single-open accordion (first open)
- [x] Seeded placeholder images (`picsum.photos/seed/sooth-…`); no
      copied assets
- [x] Dark-mode toggle + `dark:` variants; light ships by default
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] `npx openspec validate --specs` passes for `template-sooth`
