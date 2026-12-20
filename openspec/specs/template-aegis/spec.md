# Template: Aegis (Cybersecurity Template)

## Purpose

Aegis is a single-page cybersecurity threat-protection platform landing
template in the free-astro-templates monorepo. It is an Astro recreation
of the ColorLib free "Shieldnet" website template design (see
TEMPLATES.md), built under a different name (Aegis — the shield, defense)
with the monorepo stack: Astro (static output) + Tailwind CSS 4 +
TypeScript (strict), with React islands only where the design needs
behaviour, 100% coverage on shared packages and island code.

Source mapping: `apps/aegis` recreates
https://colorlib.com/wp/template/shieldnet/ (ColorLib "Shieldnet" —
cybersecurity / threat protection platform template).

## Design reference (replication findings)

- **Original:** ColorLib "Shieldnet" — cybersecurity / threat protection
  platform landing template (source:
  https://colorlib.com/wp/template/shieldnet/).
- **Pointer status:** the TEMPLATES.md screenshot
  (`shieldnet-template-1771944037639.jpg`) is the visual reference —
  stark white page, vibrant rose/red (#e11d48) primary for CTAs / logo /
  stats, a dark "Threat Dashboard" mockup graphic in the hero, pill
  buttons, Inter typography, dark gray footer. This Astro port follows
  the React reference (`free-react-templates/apps/aegis`),
  section-for-section — that port already measured the design and
  recorded every token below.
- **Section order (1:1, from the React reference):**
  1. Navbar (`sticky` header island): ShieldCheck tile + "Aegis"
     wordmark → `#home`, five desktop links (`xl:flex`) — Solutions →
     `#solutions`, Pricing → `#contact`, About → `#home`, Blog →
     `#faq`, Contact → `#contact` — the Moon/Sun dark toggle persisting
     `aegis-theme` (`'dark'`/`'light'` string, SSR-guarded so light
     ships), the rose "Get Protected" pill (`sm:inline-flex`) →
     `#contact`, the hamburger (`xl:hidden`) + conditional drawer
     (`xl:hidden`) closing on link / CTA click.
  2. Hero (`id="home"`, static band with an embedded Typewriter
     island): `bg-gradient-to-b from-gray-50 via-primary-50/40 to-white`,
     pill badge "Trusted by 2,000+ Security Teams Worldwide" (with dot),
     H1 "Stop Threats Before They [typewriter tail]" where the tail
     cycles [Strike, Spread, Escalate, Damage] character-by-character
     with a `text-primary-600` span and a `|` caret, the blurb, "Start
     Free Trial" (`rounded-full`, `shadow-lg shadow-primary-600/25`) →
     `#contact` + "Watch Demo" (PlayCircle) → `#solutions`, a 4-stat
     `dl` (10M+ Endpoints Protected / 500B+ Events Analyzed / 0.001%
     False Positive Rate / 24/7 SOC Coverage, labels `sr-only`), and the
     right column's dark "Threat Dashboard" mockup (`rounded-2xl border
bg-gray-900 shadow-2xl shadow-primary-900/10`, hidden below
     `lg`): header (ShieldCheck + "Threat Dashboard", green dot "All
     Systems Protected"), 3 stat tiles (Threats Blocked 2,847 ↑12%
     today · Active Endpoints 14,329 All healthy · Risk Score Low
     12/100), and a "Recent Detections" feed (Ransomware attempt blocked
     — Critical; Suspicious login from new location — Medium;
     Vulnerability patched automatically — Resolved).
  3. Stats band (`aria-label="Key numbers"`, no section id, island):
     `border-y border-gray-200 bg-gray-50`, 4 animated counters —
     Endpoints Protected 10M+, Events Analyzed Daily 500B+, False
     Positive Rate 0.001% (3 decimals), SOC Coverage 24/7 — each in a
     `counter-<label>` wrapper, counting up over 1200ms when they
     intersect the viewport, shipping the final figures when
     IntersectionObserver is unavailable.
  4. Defense (`id="solutions"`, static): kicker pill "Solutions", h2
     "Complete Cyber Defense", blurb, 6 cards — Endpoint Detection &
     Response (ShieldCheck), Cloud Security (Cloud), Identity
     Protection (Fingerprint), Threat Intelligence (Radar),
     Vulnerability Management (Bug), Incident Response (Siren) — each
     with an icon tile, title and blurb.
  5. Testimonials (`id="testimonials"`, island): kicker
     "Testimonials", h2 "Trusted by Security Leaders", blurb, 6 quote
     cards paged 3 at a time (4 pages, wrap-around prev/next round
     buttons, four indicator dots with `aria-current`), each a `figure`
     with a 5-Star `role="img"` row ("5 out of 5 stars"), an
     `&ldquo;…&rdquo;` blockquote, an initials avatar (first letter of
     each name word, sliced to 2), name and role.
  6. Contact (`id="contact"`, island): kicker "Get In Touch", h2 "Talk
     to a Security Expert", blurb, `lg:grid-cols-5` split — the form
     card (`lg:col-span-3`: Full Name / Email Address / Phone Number /
     Project Type select with "" placeholder "Select a project type" +
     EDR Deployment / Cloud Security / Incident Response / Compliance /
     Other / Project Details textarea rows=4, per-field `role="alert"`
     validation — name required, regex email, message required — then a
     `role="status"` "Message sent!" panel naming the visitor; the
     Send "Send Message" submit) and the info column (`lg:col-span-2`:
     Contact Information card — Phone (555) 567-8901 `tel:`, Mail
     security@aegis.io `mailto:`, MapPin 1200 Cyber Defense Blvd /
     Washington, DC 20001, Clock Mon - Fri 7:00 AM - 6:00 PM / Sat 8:00
     AM - 2:00 PM / Sun: Closed — plus the OpenStreetMap iframe embed
     (`loading="lazy"`, `title="Aegis office location map"`).
  7. FAQ (`id="faq"`, island): kicker "FAQ", h2 "Frequently Asked
     Questions", blurb, 5 accordion items, single-open with the FIRST
     answer open on load, `aria-expanded` + rotating ChevronDown, answer
     revealed as a `border-t` paragraph while open, clicking the open
     item collapses it.
  8. CTA (`aria-label="Get started"`, static): `bg-gradient-to-br
from-primary-600 to-primary-800`, h2 "Ready to Secure Your
     Organization?", blurb, "Start Free Trial" (white on gradient) +
     "Talk to Expert" (outline) — both → `#contact`.
  9. Footer (static, `bg-gray-900`): brand ShieldCheck tile + "Aegis"
     → `#home`, blurb, 3 socials (Twitter / LinkedIn / GitHub) as
     inline brand SVG → `#home`, Solutions / Resources / Company
     columns (→ `#solutions` / `#faq` / `#home`) + Contact Us (tel +
     mailto + address), the `© 2026 Aegis. All rights reserved.` bar
     with Privacy Policy / Terms of Service / Style Guide → `#home`,
     and the `More templates at{' '}` Component Dock credit →
     `https://www.componentdock.com/`.
  10. Cookie-consent region (`role="region"` aria-label "Cookie
      consent", island, fixed bottom-left): the dialog ships in the SSR
      HTML (localStorage is guarded during prerender), Decline /
      Accept All persist `aegis-cookie-consent` (`'declined'` /
      `'accepted'`) and hide it; an existing choice hides it on mount.
  11. Back-to-top button (island): absent until `scrollY > 400`, then a
      rose round button that smooth-scrolls to the top.
- **Design tokens (from the React reference's `index.css`):**
  - Brand primary = the Tailwind rose scale: `#fff1f2` (50) →
    `#4c0519` (950), 600 `#e11d48` button fill, 700 `#be123c` hover,
    400 `#fb7185` dark accent.
  - Neutrals = Tailwind gray (`#f9fafb` … `#030712`), footer
    `bg-gray-900`.
  - Font: **Inter** (300–800) via one Google Fonts link.
  - Shapes: CTAs `rounded-full` (pill), cards `rounded-2xl`, kickers
    `rounded-full bg-primary-100 px-3 py-1 text-sm`.
- **Recreation decisions:** no photography in the reference — the
  dashboard mockup is real DOM, the aesthetic is icon-driven (no
  `<img>`, no picsum); icons → lucide geometry inlined via `Glyph`
  (islands) / `Icon.astro` (static) + inline brand SVGs in the footer,
  no icon package; Inter via Google Fonts; the page ships LIGHT by
  default (no `dark` class) — the Navbar island restores a persisted
  `aegis-theme`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Aegis",
anchor links to the page's sections, a "Get Protected" button, a
dark-mode toggle button, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Aegis page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Aegis" with a shield icon
- **AND** the navbar SHALL show links for Solutions, Pricing, About,
  Blog, and Contact
- **AND** the navbar SHALL show a "Get Protected" button and a
  dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode
- **AND** the choice SHALL persist in `localStorage` under
  `aegis-theme` while the server render ships light

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport
- **WHEN** the user opens the menu
- **THEN** the navigation links SHALL be revealed in a drawer with the
  same links and a "Get Protected" button
- **AND** following a link or the CTA SHALL close the drawer again

### Requirement: Hero section

The system SHALL render a split hero with an eyebrow badge, a headline
whose tail types through a word list, a blurb, two call-to-action
buttons, a stats row, and a threat-dashboard mockup.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the badge "Trusted by 2,000+ Security Teams
  Worldwide"
- **AND** it SHALL contain a level-1 heading "Stop Threats Before They
  Strike" whose tail cycles [Strike, Spread, Escalate, Damage]
- **AND** it SHALL show a "Start Free Trial" button and a "Watch Demo"
  button

#### Scenario: Hero stats

- **GIVEN** the hero is displayed
- **WHEN** the user reviews the hero stats row
- **THEN** it SHALL show the four stats 10M+ Endpoints Protected, 500B+
  Events Analyzed, 0.001% False Positive Rate, and 24/7 SOC Coverage

#### Scenario: Dashboard mockup

- **GIVEN** the hero is displayed
- **WHEN** the user reviews the right column
- **THEN** it SHALL show a "Threat Dashboard" mockup with a threat
  count, an active-endpoints count, a risk score, and a
  recent-detections feed

### Requirement: Stats band

The system SHALL render an animated stats band with four counters.

#### Scenario: Stats band content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the four labels Endpoints Protected, Events
  Analyzed Daily, False Positive Rate, and SOC Coverage

#### Scenario: Counter animation

- **GIVEN** the stats band is rendered in a browser
- **WHEN** a counter intersects the viewport
- **THEN** it SHALL count up from 0 toward its target over ~1200ms
- **AND** without `IntersectionObserver` it SHALL render its final
  figure directly

### Requirement: Defense section

The system SHALL render a cyber defense section with six capability
cards.

#### Scenario: Defense content

- **GIVEN** the page is rendered
- **WHEN** the defense section is displayed
- **THEN** it SHALL contain the kicker "Solutions" and a heading
  "Complete Cyber Defense"
- **AND** it SHALL show cards for Endpoint Detection & Response, Cloud
  Security, Identity Protection, Threat Intelligence, Vulnerability
  Management, and Incident Response

### Requirement: Testimonials carousel

The system SHALL render a testimonials section as a carousel with
quotes, author details, navigation arrows, and slide indicators.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Trusted by Security Leaders"
- **AND** it SHALL show at least one testimonial quote with a five-star
  row and an author name and role

#### Scenario: Navigate testimonials

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user presses the previous or next arrow
- **THEN** the visible testimonial SHALL change with wrap-around
- **AND** the slide indicator SHALL reflect the current position

### Requirement: Contact section

The system SHALL render a contact section with a lead form, contact
details, and a map embed.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Talk to a Security Expert"
- **AND** it SHALL show a form with Full Name, Email Address, Phone
  Number, Project Type, and Project Details fields and a "Send
  Message" button
- **AND** it SHALL show a phone number, an email address, an address,
  office hours, and a map embed

#### Scenario: Form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits with required fields empty or invalid
- **THEN** per-field `role="alert"` errors SHALL appear for name,
  email, and message and the form SHALL NOT submit
- **AND** a valid submit SHALL swap the form for a `role="status"`
  "Message sent!" panel naming the visitor

### Requirement: FAQ section

The system SHALL render an FAQ section with accordion items that expand
on activation.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show five question items with the first answer open

#### Scenario: Expand answer

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question item
- **THEN** the item's answer SHALL be revealed
- **AND** any other open item SHALL collapse; activating the open item
  SHALL collapse it

### Requirement: Call to action

The system SHALL render a closing gradient CTA with a headline and two
buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Ready to Secure Your
  Organization?"
- **AND** it SHALL show "Start Free Trial" and "Talk to Expert" buttons

### Requirement: Footer

The system SHALL render a dark footer with link columns, contact
details, social icons, legal links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a brand blurb, the phone number, the email
  address, and the street address
- **AND** it SHALL show link columns Solutions, Resources, and Company
- **AND** it SHALL show Privacy Policy, Terms of Service, and Style
  Guide links and a copyright line

### Requirement: Cookie consent

The system SHALL render a cookie-consent region that records the
visitor's choice.

#### Scenario: Cookie consent

- **GIVEN** the page is rendered with no stored choice
- **WHEN** the dialog is shown
- **THEN** the user SHALL be able to accept or decline the consent
- **AND** the choice SHALL persist under `aegis-cookie-consent` and the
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

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Aegis app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Aegis — Security Template"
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
under `apps/aegis/` may contain "ColorLib"/"Colorlib" or a
colorlib.com URL — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the
commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead. (The visible site brand
"Aegis" is the React reference's own choice of wordmark and is not
provenance.)

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/aegis/` is inspected
- **THEN** none SHALL contain the source site's domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before implementation (this file)
- [x] Island tests at 100% coverage (Glyph, Navbar, Typewriter,
      StatsBand, Testimonials, Contact, Faq, CookieBanner, BackToTop)
- [x] Build-output test asserts the exported `dist/index.html` contains
      the required sections and the Component Dock footer link
- [x] Section order matches the reference 1:1 (navbar → hero → stats
      band → defense → testimonials → contact → faq → cta → footer →
      cookie consent → back to top)
- [x] Brand tokens in `@theme static`: rose primary `#fff1f2` →
      `#4c0519` (600 `#e11d48`, 700 `#be123c`), Inter font, pill
      buttons
- [x] Hero typewriter tail (Strike / Spread / Escalate / Damage);
      threat-dashboard mockup; stats band animated counters;
      paged testimonials carousel; single-open FAQ with the first
      answer open; validating contact form with map embed; cookie
      consent; back-to-top
- [x] Exactly EIGHT `client:load` islands (Navbar, Typewriter,
      StatsBand, Testimonials, Contact, Faq, CookieBanner, BackToTop);
      Hero, Defense, CTA and Footer are static `.astro`
- [x] No photographs (the reference is icon-driven — no `<img>`, no
      picsum); icons inlined as lucide geometry, no icon package
- [x] Dark-mode toggle + `dark:` variants; light ships by default
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] `npx openspec validate --specs` passes for `template-aegis`
