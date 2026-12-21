# Template: Airwave (Podcast Template)

## Purpose

Airwave is a single-page podcast landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "The Hustle Hour" website template design
(source: https://colorlib.com/wp/template/the-hustle-hour/), built under
a DIFFERENT name (Airwave — evoking radio/podcast broadcast waves,
fitting the show's audio-first positioning) per the monorepo naming
mandate (never reuse the ColorLib source name), with the monorepo stack:
Astro (static output, no server adapter) + Tailwind CSS 4 + TypeScript
(strict), with React islands only where the design needs behaviour, 100%
coverage on shared packages and island code.

Source mapping: `apps/airwave` recreates
https://colorlib.com/wp/template/the-hustle-hour/ (ColorLib "The Hustle
Hour" — podcast / interview-show landing template). The primary
implementation reference is the finished React port
`free-react-templates/apps/airwave`, ported section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "The Hustle Hour" — podcast / interview-show
  landing template (category "Podcast"). The demo's internal brand is
  "The Hustle Hour"; the recreation brands itself **Airwave** instead,
  but keeps the same section structure, content kinds, and design
  tokens.
- **Pointer status:** this Astro port follows the React reference
  (`free-react-templates/apps/airwave`), section-for-section — that
  port already measured the design and recorded every token below (from
  the source demo's own stylesheet, `Base.fzo6El3r.css`, and its DOM).
  The TEMPLATES.md screenshot (`hustlehour-template-1771943880509.jpg`)
  is the visual reference; the source preview slug answers 404 today,
  so no live probe is used.
- **Section order (1:1, from the React reference):**
  1. Preloader (island): full-screen `role="status"` overlay with the
     pulsing Radio tile, hidden once `window` `load` fires (or
     immediately when `document.readyState` is already `complete`).
  2. Navbar (island): sticky `header` (`top-0 z-40 border-b
     border-gray-800 bg-gray-950/80 backdrop-blur-lg`) — Radio tile +
     "Airwave" wordmark → `#home`; eight desktop links (`lg:flex`):
     Episodes → `#episodes`, About → `#about`, Sponsors → `#sponsors`,
     Newsletter → `#newsletter`, Sponsorships → `#sponsors`, Blog →
     `#episodes`, Release Notes → `#newsletter`, Contact → `#contact`;
     right cluster: dark-mode toggle (`aria-label="Toggle dark mode"`,
     DARK by default — the stored value `'0'` opts into light mode),
     the red "Listen Now" pill → `#episodes`
     (`hidden sm:inline-block`), and the hamburger (`lg:hidden`) with
     the `#mobile-menu` drawer (the same eight links + CTA, closing on
     link click or Escape, `aria-expanded` on the button).
  3. Hero (`id="home"`, static): two decorative blurred blobs, the red
     pill badge "New Episode Every Tuesday", the H1 "Stories That" +
     the red→purple gradient "Inspire Action" span
     (`bg-gradient-to-r from-primary-500 to-accent-500
     bg-clip-text text-transparent`), the founder-interviews blurb, the
     red pill "Listen Latest Episode" → `#episodes` + the outline
     "Subscribe" → `#newsletter`, "Available on:" with four platform
     pills (Spotify / Apple Podcasts / Google Podcasts / YouTube, each
     an inline brand SVG), and the `dl` stats row (500+ Episodes
     Published, 2M+ Total Downloads, Top 50 Countries Reached, 4.8
     Average Rating) with red values.
  4. Featured episode band (static, `aria-label="Latest episode"`): the
     one LIGHT contrast band (`border-y border-gray-200 bg-gray-50 …
     dark:border-gray-800 dark:bg-gray-900`, `py-16 lg:py-20`) —
     eyebrow "Latest Episode", meta "EP. 247 · Feb 18, 2026 · 58 min",
     title "Building a $100M Company with No Funding", "with Sarah
     Chen, Founder of TechFlow", the description paragraph, the tags
     Startup / Bootstrapping / Growth and the round red play button
     (`h-14 w-14`, `aria-label="Play episode"`).
  5. Recent Episodes (static, `id="episodes"`): eyebrow "Episodes", H2
     "Recent Episodes", the subtext, six episode cards
     (`rounded-2xl border border-gray-800`, alternating
     `bg-gray-900/30` / `bg-gray-950`; each: EP number, date +
     duration, title, guest line, one-line blurb, round play button
     `h-12` that fills red on hover) — EP.247 Sarah Chen (TechFlow),
     EP.246 James Park (FitSync), EP.245 Maria Santos (CloudWeave),
     EP.244 David Kim (Nomad), EP.243 Lisa Wang (DeepTech), EP.242 Tom
     Russo (RocketScale) — then the "View All Episodes" outline pill.
  6. Host (static, `id="about"`, `bg-gray-900`): the seeded portrait
     (`airwave-host/600/750`, `loading="lazy"`, aspect 4/5) with the
     overlapping red Mic disc, eyebrow "About the Host", H2 "Meet Your
     Host", Alex Morgan, the bio and the pull quote "Every founder has
     a story worth sharing."
  7. Sponsors (static, `id="sponsors"`): eyebrow "Sponsors", H2
     "Proudly Supported By", the subtext, four sponsor cards (LinearB —
     Engineering management platform, Notion — All-in-one workspace,
     Vercel — Frontend cloud platform, Lemon.io — Hire vetted
     developers; icon chip + tagline + "Learn More") and the "Want to
     sponsor the show?" row with "Get in touch" → `#contact`.
  8. Testimonials (island, no id): eyebrow "Reviews", H2 "What
     Listeners Say", six listener quotes (Rachel Kim — Founder,
     LaunchPad; Marcus Thompson — Product Lead, ScaleUp; Priya Patel —
     CEO, BuildRight; Ryan Mitchell — Daily Listener; Dr. Sarah Lin —
     Episode 142 Guest; Jordan Blake — Listener since Season 1) shown
     one at a time with dot navigation (`aria-label="Go to testimonial
     N"`, `aria-current` on the active dot) — the source demo's
     leftover "EchoWave" brand mentions are paraphrased to Airwave in
     the reference and travel as-is.
  9. Newsletter (island, `id="newsletter"`): the big rounded
     red→purple gradient card (`rounded-3xl bg-gradient-to-r
     from-primary-600 to-accent-600`) with the decorative white blur
     circles, eyebrow "Newsletter", H2 "Never Miss an Episode", the
     weekly-digest copy, the email input + Subscribe button
     (`noValidate`), the success `role="status"` / error `role="alert"`
     messages and "Join 50,000+ subscribers. Unsubscribe anytime."
  10. FAQ (island, `id="faq"`): the second light band (`bg-white
      dark:bg-gray-950`), eyebrow "FAQ", H2 "Frequently Asked
      Questions", five accordion items (`aria-expanded`,
      `aria-controls="faq-panel-N"`, ChevronDown rotating when open)
      — guest booking, release frequency, listening platforms,
      sponsorship opportunities, topic suggestions; item 1 starts open.
  11. Contact (island, `id="contact"`, `bg-gray-950`): eyebrow "Get
      in Touch", H2 "Let's Connect", the subtext, the form (Name,
      Email, Subject, Message, "Send Message" with the Send glyph)
      with per-field `role="alert"` errors and the `role="status"`
      success line, then "Or email us directly at" `hello@airwave.fm`
      with the Mail glyph.
  12. Footer (static): `border-t border-gray-800 bg-gray-950` — brand
      block (Radio tile + "Airwave" → `#home`, the "Real stories from
      founders…" blurb, "Subscribe on your favorite platform:" and the
      Apple Podcasts pill), three link columns (Podcast: Guests, Clips
      / Follow: RSS Feed / More: Sponsor, Merch — all → `#home`), the
      bottom bar (`© 2026 Airwave. All rights reserved.` + Privacy
      Policy / Terms of Service / Style Guide) and the Component Dock
      credit line.
  - Extras: skip-to-content link, preloader, cookie banner (`role="dialog"`
    with Decline / Accept All, persisted in `localStorage`),
    scroll-reveal (`data-reveal` blocks on the static bands), back-to-top
    floating button (`scrollY > 300`), class-based dark mode persisted to
    `localStorage` with the document dark by default.
- **Design tokens (recorded by the React reference from the source
  stylesheet):**
  - Brand **primary = red** (Tailwind red scale): 50 `#fef2f2`, 100
    `#fee2e2`, 200 `#fecaca`, 300 `#fca5a5`, 400 `#f87171`, 500
    `#ef4444` (hover, gradient-text start), 600 `#dc2626` (buttons,
    CTAs), 700 `#b91c1c`, 800 `#991b1b`, 900 `#7f1d1d` (hero blobs),
    950 `#450a0a`.
  - **Accent = purple**: 400 `#c084fc`, 500 `#a855f7` (gradient-text
    end), 600 `#9333ea` (newsletter gradient end).
  - Gradients: the headline's "Inspire Action" text =
    `linear-gradient(to right, #ef4444, #a855f7)`
    (`background-clip: text`); the newsletter card =
    `bg-gradient-to-r from-primary-600 to-accent-600`.
  - Neutrals: gray-950 `#030712` (hero, episodes, sponsors, contact,
    footer), gray-900 `#111827` (host, testimonials), gray-800
    `#1f2937` (borders/cards), gray-700 `#374151`, gray-600 `#4b5563`,
    gray-500 `#6b7280`, gray-400 `#9ca3af`, gray-300 `#d1d5db`,
    gray-200 `#e5e7eb`, gray-100 `#f3f4f6`, gray-50 `#f9fafb` (the two
    light bands), white.
  - Font: **Outfit** (300–800, Google Fonts) for everything.
  - Buttons: pill (`rounded-full`); primary `bg-primary-600 text-white
    px-6 py-3 text-sm font-medium`, hover `bg-primary-500` +
    `shadow-primary-600/25`; the outline CTA is the dark bordered
    button (`border-gray-700 bg-gray-800/50`).
  - Cards: `rounded-2xl` (episodes, sponsors, testimonials),
    `rounded-3xl` (newsletter card), `border border-gray-800`, fills
    `bg-gray-900/30`–`/50`; play buttons round `rounded-full`.
  - Section rhythm: `py-20 lg:py-28`; featured band `py-16 lg:py-20`
    with `border-y`; dark-first (`<html class="dark">` in the built
    HTML) with alternating gray-950 / gray-900 bands and light contrast
    bands (featured episode + FAQ).
- **Recreation decisions:** photos/avatars → seeded picsum
  placeholders (`picsum.photos/seed/airwave-<n>/<w>/<h>`); icons →
  lucide geometry extracted into `glyphs.ts` and rendered by `Glyph`
  (islands) / `Icon.astro` (static) — no icon package ships; the four
  platform marks are inline SVGs in `BrandIcon.astro`; fonts via one
  Google Fonts `<link>` (Outfit); the footer credits Component Dock.

Airwave lives in `apps/airwave` and uses shared utilities from
`packages/ui` (`cn` for island class merging; the static bands hand-merge
their classes into plain markup).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Airwave", anchor links to the page's sections, a "Listen Now" CTA, a
dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Airwave page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Airwave" and links to
  Episodes, About, Sponsors, Newsletter, Sponsorships, Blog, Release
  Notes, and Contact
- **AND** the navbar SHALL show a red pill "Listen Now" button and a
  dark-mode toggle button
- **AND** the navbar SHALL be sticky with a dark translucent blurred
  background

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode
- **AND** the choice SHALL persist across reloads

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the mobile navigation menu SHALL expand and the button SHALL
  reflect the expanded state via `aria-expanded`

### Requirement: Hero section

The system SHALL render a dark hero with a release badge, a
gradient-accented headline, a blurb, two CTA buttons, platform links,
and a stats row.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a pill badge "New Episode Every Tuesday"
- **AND** a level-1 heading "Stories That Inspire Action" whose second
  line uses the red-to-purple gradient text treatment
- **AND** the founder-interviews blurb text

#### Scenario: Hero CTAs

- **GIVEN** the hero is displayed
- **WHEN** the user inspects the hero actions
- **THEN** it SHALL show a red pill "Listen Latest Episode" button and
  an outline "Subscribe" button

#### Scenario: Platform links

- **GIVEN** the hero is displayed
- **WHEN** the user inspects the platform row
- **THEN** it SHALL show pill links for Spotify, Apple Podcasts, Google
  Podcasts, and YouTube with brand icons

#### Scenario: Stats row

- **GIVEN** the hero is displayed
- **WHEN** the stats row is visible
- **THEN** it SHALL show the metrics 500+ Episodes Published, 2M+
  Total Downloads, Top 50 Countries Reached, and 4.8 Average Rating
  with red values

### Requirement: Featured episode band

The system SHALL render a light contrast band featuring the latest
episode with metadata, tags, and a play button.

#### Scenario: Featured episode content

- **GIVEN** the page is rendered
- **WHEN** the featured band is displayed
- **THEN** it SHALL show the eyebrow "Latest Episode" and the meta line
  "EP. 247 · Feb 18, 2026 · 58 min"
- **AND** the title "Building a $100M Company with No Funding" with the
  guest line "with Sarah Chen, Founder of TechFlow"
- **AND** a description paragraph and the tags Startup, Bootstrapping,
  and Growth
- **AND** a round red play button with an accessible name

### Requirement: Recent Episodes section

The system SHALL render a recent-episodes section with six episode
cards and a "View All Episodes" button.

#### Scenario: Episode cards

- **GIVEN** the page is rendered
- **WHEN** the episodes section is displayed
- **THEN** it SHALL contain a heading "Recent Episodes"
- **AND** it SHALL show six cards, including EP.247 Sarah Chen
  (TechFlow), EP.246 James Park (FitSync), and EP.242 Tom Russo
  (RocketScale)
- **AND** each card SHALL show the EP number, date and duration,
  episode title, guest line, a one-line blurb, and a round play button

#### Scenario: View all

- **GIVEN** the episodes section is displayed
- **WHEN** the user inspects the section footer
- **THEN** a "View All Episodes" button SHALL be present

### Requirement: Host section

The system SHALL render an "About the Host" section with a bio and a
pull quote.

#### Scenario: Host content

- **GIVEN** the page is rendered
- **WHEN** the host section is displayed
- **THEN** it SHALL contain a heading "Meet Your Host"
- **AND** it SHALL show the host name Alex Morgan, a serial-entrepreneur
  bio, and the quote "Every founder has a story worth sharing."

### Requirement: Sponsors section

The system SHALL render a sponsors section with four sponsor cards and
a sponsorship CTA.

#### Scenario: Sponsor cards

- **GIVEN** the page is rendered
- **WHEN** the sponsors section is displayed
- **THEN** it SHALL contain a heading "Proudly Supported By"
- **AND** it SHALL show cards for LinearB, Notion, Vercel, and
  Lemon.io, each with a tagline and a "Learn More" link

#### Scenario: Sponsorship CTA

- **GIVEN** the sponsors section is displayed
- **WHEN** the user inspects the section footer
- **THEN** it SHALL show "Want to sponsor the show?" with a "Get in
  touch" link

### Requirement: Testimonials section

The system SHALL render a testimonials section with six listener
quotes.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Listeners Say"
- **AND** it SHALL show six quote cards, each with a quote, a name, and
  a tag (e.g. Rachel Kim — Founder, LaunchPad; Jordan Blake — Listener
  since Season 1)
- **AND** all quotes SHALL reference the Airwave brand consistently
  (the source demo's leftover "EchoWave" mentions SHALL be paraphrased)

#### Scenario: Carousel navigation

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user activates a dot indicator
- **THEN** the visible testimonial SHALL change to match the selected
  dot

### Requirement: Newsletter section

The system SHALL render a red-to-purple gradient newsletter card with
an email form.

#### Scenario: Newsletter content

- **GIVEN** the page is rendered
- **WHEN** the newsletter section is displayed
- **THEN** it SHALL contain a heading "Never Miss an Episode" on a
  red-to-purple gradient card
- **AND** an email input and a Subscribe button
- **AND** the line "Join 50,000+ subscribers. Unsubscribe anytime."

#### Scenario: Newsletter submission

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits a valid email address
- **THEN** the form SHALL show a success confirmation

### Requirement: FAQ section

The system SHALL render an FAQ section with five accordion items.

#### Scenario: FAQ accordion

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show five questions covering guest booking, release
  frequency, listening platforms, sponsorship opportunities, and topic
  suggestions
- **WHEN** the user activates a question button
- **THEN** its answer SHALL expand and the button SHALL reflect the
  expanded state via `aria-expanded`

### Requirement: Contact section

The system SHALL render a contact section with a message form and an
email address.

#### Scenario: Contact form

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Let's Connect"
- **AND** it SHALL show Name, Email, Subject, and Message fields with a
  "Send Message" button
- **AND** it SHALL show an email address for direct contact

#### Scenario: Form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits with an invalid or missing email
- **THEN** the form SHALL show a per-field error and SHALL NOT submit

### Requirement: Footer

The system SHALL render a dark footer with brand info, link columns,
and a bottom bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name, a blurb about real founder
  stories, and the tagline "New episodes every Tuesday."
- **AND** it SHALL show link columns Podcast (Guests, Clips), Follow
  (RSS Feed), and More (Sponsor, Merch)
- **AND** the bottom bar SHALL show the copyright line plus Privacy
  Policy, Terms of Service, and Style Guide links

### Requirement: Accessibility and extras

The system SHALL include a skip-to-content link, a back-to-top button,
a preloader, and a cookie banner.

#### Scenario: Skip link

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** a "Skip to content" link SHALL be the first focusable
  element

#### Scenario: Back to top

- **GIVEN** the page is scrolled down
- **WHEN** the user presses the back-to-top button
- **THEN** the page SHALL scroll to the top

#### Scenario: Preloader

- **GIVEN** the page starts loading
- **WHEN** the page finishes loading
- **THEN** the preloader SHALL be hidden and the page content SHALL be
  visible

#### Scenario: Cookie banner

- **GIVEN** the page is rendered without a stored consent choice
- **WHEN** the user presses "Accept All" or "Decline"
- **THEN** the banner SHALL dismiss and the choice SHALL persist for
  the session

### Requirement: Static bands verified through the build output

Because `.astro` files cannot be instrumented by the coverage tool, the
static bands SHALL be verified by `npx astro check` plus a build-output
test that asserts the exported `dist/index.html` contains the required
sections, their copy, the island inventory and the Component Dock footer
link (see `docs/verification.md`).

#### Scenario: Build output

- **GIVEN** `npm run build` has produced `apps/airwave/dist/`
- **WHEN** `apps/airwave/src/build-output.test.ts` runs against the
  exported HTML
- **THEN** it SHALL assert the section order, headings, island count,
  seeded photos, anchors, tokens in the built stylesheet and the
  Component Dock credit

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
under `apps/airwave/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/airwave/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Spec committed before the first test execution and the first
      build (this file); section source was drafted in the same authoring
      pass — disclosed in the run report
- [ ] Island tests at 100% coverage (Glyph, Reveal, Preloader, Navbar,
      Testimonials, Newsletter, Faq, Contact, CookieConsent, BackToTop)
- [ ] Build-output test asserts the exported `dist/index.html` contains
      the required sections and the Component Dock footer link (`.astro`
      files are excluded from coverage and verified this way per
      docs/verification.md)
- [ ] Section order matches the reference 1:1 (preloader → navbar →
      hero → featured episode → episodes → host → sponsors →
      testimonials → newsletter → FAQ → contact → footer)
- [ ] Brand tokens in `@theme static`: red primary `#fef2f2` →
      `#450a0a` (500 `#ef4444`, 600 `#dc2626`, 900 `#7f1d1d`) + purple
      accent (500 `#a855f7`, 600 `#9333ea`); Outfit 300–800 in one
      Fonts link
- [ ] Seeded picsum photography (1 image: the host portrait)
- [ ] EIGHT `client:load` islands (Preloader, Navbar, Testimonials,
      Newsletter, Faq, Contact, CookieConsent, BackToTop); Hero,
      FeaturedEpisode, Episodes, Host, Sponsors and Footer are static
      `.astro`
- [ ] Static bands' scroll reveal via `Reveal.astro` + one bundled
      page script; the island content keeps the React `Reveal`
- [ ] Dark-first document (`<html class="dark">`) + class-based
      `dark:` variants + the prevent-flash inline script; the toggle
      persists `airwave-dark`
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and the
      PR
