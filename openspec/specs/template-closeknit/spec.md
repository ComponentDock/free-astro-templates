# Template: Closeknit (Social network — private groups product landing)

## Purpose

Closeknit is a single-page subscription landing for a **deliberately small
social network**: every band argues one idea — posts go to a circle you
choose, nothing is ranked, nothing is public, and there is no advertising
business to protect. A typewriter headline, a four-cell counter strip, a
masonry feed of five invented posts that each name their circle, six circle
cards, four member cards ("in N circles with you"), a privacy spec-sheet, three
subscription tiers behind a monthly/yearly switch, three testimonials, five
FAQs, a blue closing call-out and a dark footer carry that argument.

This is the **Astro** recreation of the same design the React pipeline already
shipped (`free-react-templates/apps/closeknit`), under the same assigned name
`apps/closeknit` so all three repos map to one template. The React app is the
primary reference: it is ported section-for-section into static `.astro`
components plus React islands where the design genuinely has behaviour.

- **Source slug:** `circles` — provenance lives only in this spec,
  `TEMPLATES.md` and the commit text (binding rule: no source-site string
  anywhere under `apps/closeknit/`).
- **New name:** `closeknit` (apps/closeknit, `@free-astro-templates/closeknit`) —
  one lowercase word meaning _close-knit_, i.e. the small trusted group the
  product is about.
- **Category:** App Landing Page — the TEMPLATES.md row is `[~]`/`[x]` under
  the same entry the React repo uses.
- **Stack:** Astro (current major, `output: 'static'`, no server adapter) +
  Tailwind CSS 4 via `@tailwindcss/vite` + TypeScript strict + React islands
  (`@astrojs/react`, all `client:load`).

## Design reference (replication findings)

- **Primary reference:** `/root/free-react-templates/apps/closeknit` —
  source + tests, ported component-for-component.
- **Secondary reference:** the live preview linked from TEMPLATES.md and the
  preview screenshot in TEMPLATES.md.
- **Structure (1:1, reference order):**
  1. Page chrome — skip link (`#main-content`), 2 px scroll-progress bar,
     preloader sheet (gone once the document is complete), back-to-top disc
     (past 300 px), fixed mobile action bar (`Call Now` / `Book a Tour`),
     cookie strip (appears after 1.5 s, dismisses for the session).
  2. Header — sticky translucent (`bg-white/80 backdrop-blur-lg`, 64 px, 80 px
     at `lg`): three-circle wordmark "Closeknit", eight links
     (`Feed`, `Circles`, `People`, `Privacy`, `About`, `Plans`, `Blog`,
     `Contact`), solid `Create your circle` CTA, mobile disclosure below `lg`;
     `shadow-lg` past 50 px of scroll; the band in view gets
     `aria-current="page"` + ink/600 weight.
  3. Hero (`#top`) — `primary-50`→white gradient + two blurred blobs; badge
     with ping dot; h1 "Share with the people" + **typewriter** second line
     (`you actually meant` / `who were there` / `who will care`, 3 s cycle);
     lede; three controls (solid `Create your circle` + arrow, outline
     `See how it works`, 48 px play disc `Watch Demo` → local modal); four
     stats behind a hairline; framed landscape figure (`rounded-2xl ring-1
shadow-2xl`).
  4. Counter band (`gray-50`, `border-y`) — four counters `9 avg` /
     `100%` / `0` / `31 sec` animate from zero over ~2 s once half visible.
  5. Feed (`#feed`, white) — accent pill "Your feed"; h2 "Everything, in the
     order it happened"; five posts in a `columns-1 sm:columns-2` masonry:
     initials avatar, author, `in <circle> · time`, optional `Photo`/`Poll`
     badge, body, optional 4:3 image (`alt=""`), heart + comment counts.
  6. Circles (`#circles`, `gray-50`) — six cards: 128 px image with white
     `Private`/`Invite only` pill, h3 name (the card's single link target via
     `after:` overlay), blurb, hairline row `N members` + activity; hover lift
     - image zoom.
  7. People (`#people`, white) — accent pill "People"; four cards: 64 px
     gradient initials, name, `@handle`, blurb, circle chips, "In N circles
     with you", full-width `Follow` toggle (`aria-pressed`, no navigation).
  8. Privacy (`#privacy`, `gray-50`) — six read-only defaults, each with a
     static switch glyph (`role="img"`, `aria-label` = the status line), title,
     body, status line (`On by default` ×3, `Permanently off`,
     `Off by default`, `Always available`); bordered call-out below.
  9. Pricing (`#pricing`, white) — "Plans" pill; Monthly/Yearly
     `role="switch"` + green `Save 20%` pill; three tiers `Free $0`,
     `Member $5` (featured: `Most Popular` ribbon + `ring-2 ring-primary-600`),
     `Family $12`; five features each (included brand `✓`, excluded grey `×`);
     notes derive from the active yearly price (`Billed monthly` ↔
     `Billed annually ($N/year)`).
  10. Testimonials (`#testimonials`, `gray-50`) — three `shadow-soft` cards
      with five `primary-400` stars (`role="img"` "Rated 5 out of 5"), quote,
      `primary-100` initial disc, name + role; carousel: 3 slots at `lg`
      (no arrows/dots), 2 at `sm`, 1 below; dots widen to `w-8` when active;
      prev/next discs from `sm`; 5 s autoplay paused on hover.
  11. FAQ (`#faq`, white) — five hairline rows; button reports
      `aria-expanded`, 32 px `gray-100` `+` disc rotates 45° when open;
      **exclusive** — opening one closes the others; first row ships closed.
  12. Closing call-out (`#contact`) — `primary-600`→`primary-800` gradient
      - 10 % white dot grid + two white blobs; "Start with one circle"; white
        solid `Create your circle` + 2 px white/30 outline
        `Read the privacy defaults`.
  13. Footer (`gray-900`) — brand column (light wordmark, blurb, three
      `gray-800` social tiles, address/phone/email), three link columns
      (`Product`, `Company`, `Support`), `Stay Updated` newsletter with inline
      validation, legal bar (`© 2026 Closeknit. All rights reserved.` +
      `Privacy Policy` / `Terms of Service` / `Style Guide` + Component Dock
      credit).
- **Design tokens (from the React port's measured reference stylesheet):**
  - Brand `primary` = Tailwind **sky** ramp: `50 #f0f9ff` … `400 #38bdf8`
    (gradient end) · `500 #0ea5e9` (focus ring) · **`600 #0284c7`** (every
    solid button, ring, progress bar) · `700 #0369a1` (hover, pill text) ·
    `800 #075985` (closing-CTA gradient end). Redeclared in the app's
    `@theme` **after** the shared `tokens.css` import (later `@theme` wins) —
    the build test asserts the shared indigo `#4f46e5` is absent.
  - Second hue `accent` (fuchsia): `100 #fae8ff` (feed/people pills),
    `500 #d946ef` (hearts, avatar gradient end), `700 #a21caf`.
  - Grays: ink `#111827`, band grounds `gray-50`/`white`, borders
    `gray-200`, ledes `gray-600`, footer `gray-900`; `green-100`/`green-700`
    for the `Save 20%` pill.
  - `text-gradient` = `linear-gradient(to right, #0284c7, #38bdf8)` clipped
    to glyphs (the typewriter line — the page's only gradient text).
  - `.btn-primary` (brand solid + brand shadow), `.btn-secondary` (white,
    `gray-300` border), `.pill-primary` / `.pill-accent` eyebrow pills.
  - Radii `.5 / .75 / 1 / 1.5 rem`; `shadow-soft` `0 4px 16px -4px #0000001a`,
    `shadow-soft-lg` `0 12px 32px -8px #00000024`.
  - Font: **Manrope** 300–800 via Google Fonts `<link>` (the whole UI).
- **Imagery:** seeded placeholders only —
  `https://picsum.photos/seed/closeknit-<slot>/<w>/<h>` (hero figure, five
  post images, six circle images). Icons are lucide geometries (extracted
  from the reference repo's `lucide-react`) rendered inline; the three-circle
  wordmark is drawn inline, never shipped as an asset.

## React islands budget (the interactivity policy)

The page SHALL ship static `.astro` markup for every band that is pure
content, and **exactly nine React islands**, all hydrated with `client="load"`:

| #   | island           | why behaviour is required                                                                  |
| --- | ---------------- | ------------------------------------------------------------------------------------------ |
| 1   | `Chrome`         | scroll-progress %, preloader readiness, back-to-top visibility, cookie strip delay/dismiss |
| 2   | `Navbar`         | mobile disclosure (`aria-expanded`, Escape), scroll shadow, scroll-spy `aria-current`      |
| 3   | `Hero`           | 3 s typewriter cycle + demo modal (Escape, backdrop, scroll lock)                          |
| 4   | `CounterBand`    | counters animate 0 → value on intersection                                                 |
| 5   | `PeopleCards`    | `Follow` ⇄ `Following` toggle per card                                                     |
| 6   | `PricingPlans`   | billing switch rewrites every price and note                                               |
| 7   | `Testimonials`   | carousel index, dots, autoplay, pause-on-hover, resize slots                               |
| 8   | `FaqAccordion`   | exclusive single-open accordion                                                            |
| 9   | `NewsletterForm` | inline validation + confirmation without navigation                                        |

Static-only (zero JS): skip link, mobile action bar, `SectionHead`,
`Wordmark`, feed, circles, privacy, closing call-out, footer shell.

## Requirements

### Requirement: Page chrome

The page SHALL render a skip link as the first focusable element (→
`#main-content`), a 2 px brand scroll-progress bar whose value is
`scrollY / (scrollHeight − innerHeight)`, a preloader sheet that is gone once
the document is complete (and never blocks a no-JS document), a back-to-top
disc that appears past 300 px and returns to the top, a fixed bottom action
bar below `lg` with a digits-only `tel:` control and an in-page primary link,
and a cookie strip that appears after 1.5 s and leaves the document for the
rest of the session when either button is pressed.

#### Scenario: Visitor scrolls

- **GIVEN** the page is at the top
- **WHEN** the visitor scrolls to half of a 2000 px document (1000 px
  viewport)
- **THEN** the progress bar reports `aria-valuenow="50"` and width `50%`
- **AND** past 300 px the back-to-top disc becomes visible and activating it
  calls `scrollTo({ top: 0, behavior: 'smooth' })`

#### Scenario: Document is shorter than the viewport

- **GIVEN** the scrollable maximum is not positive
- **WHEN** the progress is computed
- **THEN** the bar stays at `0` (no negative division)

#### Scenario: Visitor dismisses the cookie strip

- **GIVEN** the strip has appeared after its 1.5 s delay
- **WHEN** `Decline` or `Accept All` is activated
- **THEN** the dialog leaves the document and does not return
- **AND** the choice lives in component state, not a storage key

### Requirement: Header and navigation

The page SHALL render one `banner` landmark with a sticky translucent header:
the wordmark, eight links (`Feed`, `Circles`, `People`, `Privacy`, `About`,
`Plans`, `Blog`, `Contact` — each targeting an id that exists on the page) and
one solid `Create your circle` CTA. Below `lg` the links collapse into a
disclosure opened by a control reporting `aria-expanded`; Escape, re-activation
and following any link inside it close it. The header gains `shadow-lg` only
past 50 px of scroll, and the band in view carries `aria-current="page"` with
the ink/600 weight treatment.

#### Scenario: Visitor opens the mobile navigation

- **GIVEN** the header is rendered below `lg`
- **WHEN** the menu control is activated
- **THEN** it reports `aria-expanded="true"` and the panel lists the same
  eight links plus the CTA (nine links)
- **AND** Escape closes the panel while an unrelated key does not

#### Scenario: Visitor scrolls a band into view

- **GIVEN** the `circles` band intersects the observer's band
- **WHEN** the observer fires
- **THEN** exactly one nav link carries `aria-current="page"` — `Circles`
- **AND** the header's shadow is absent at `scrollY ≤ 50` and present above it

### Requirement: Hero

The page SHALL render one `h1` whose second line is real text painted with the
`#0284c7 → #38bdf8` gradient clipped to glyphs, cycling the three phrases
`you actually meant` → `who were there` → `who will care` every 3 s and
wrapping, staying on the first phrase under `prefers-reduced-motion: reduce`.
The badge, lede, three controls (solid `#pricing`, outline `#circles`, play
disc), four statistics (`9 avg` / `People per circle`, `0` / `Ads served`,
`100%` / `Chronological`, `2.8k` / `Circles created`) and the framed figure
follow the reference order. `Watch Demo` opens a local modal (no external
iframe): close button, backdrop click and Escape dismiss it and the body
scroll lock is released; unrelated keys do not.

#### Scenario: The typewriter cycles

- **GIVEN** the hero has been visible for three seconds
- **WHEN** the interval fires
- **THEN** the phrase becomes the next in the cycle and wraps back to the
  first after the third
- **AND** under reduced motion the phrase stays `you actually meant` and no
  timer survives unmount

#### Scenario: Visitor opens the demo panel

- **GIVEN** the play control is activated
- **WHEN** the modal renders
- **THEN** the panel holds the local walkthrough copy and the body scroll is
  locked
- **AND** Escape (not an unrelated key) closes it and restores scrolling

### Requirement: Counter band

The page SHALL render four counters that animate from zero over ~2 s with an
ease-out cubic once the band is half visible, leaving the verbatim strings
`9 avg`, `100%`, `0`, `31 sec` in the DOM with labels `Average circle size`,
`Chronological feed`, `Ads, ever`, `Median export time` in that order. With no
`IntersectionObserver`, no `requestAnimationFrame`, or reduced motion, the
final strings render immediately — no frame loop at all.

#### Scenario: Visitor scrolls the band into view

- **GIVEN** the band is below the fold showing `0 avg`
- **WHEN** it becomes half visible
- **THEN** each counter runs once and settles on the verbatim string

#### Scenario: Reduced-motion visitor loads the page

- **GIVEN** `prefers-reduced-motion: reduce` matches
- **WHEN** the band renders
- **THEN** the final values are present with no animation frames scheduled

### Requirement: Feed band

The page SHALL render five posts in a `columns-1 sm:columns-2` CSS masonry in
the reference order (Léa Moreau / Sunday Climbers / `2h` / `Photo` / 24 / 7;
Idris Bello / Flat 3B / `5h` / — / 5 / 11; Hana Petrova / Book Club /
`Yesterday` / `Poll` / 18 / 22; Marcus Reid / Sunday Climbers / `Yesterday` /
— / 12 / 4; Nour Haddad / Extended Family / `2d` / `Photo` / 63 / 29). Every
article names its circle in its meta line; post images are deterministic
placeholders with empty `alt`.

#### Scenario: Visitor reads the feed

- **GIVEN** the feed band is in view
- **WHEN** the posts are counted
- **THEN** exactly five articles render in the reference order
- **AND** no post is labelled public

### Requirement: Circles band

The page SHALL render six circle cards (1 → 2 at `sm` → 3 at `lg`), each with
a 128 px image, a white `Private`/`Invite only` pill, the name as a single
link target whose overlay covers the whole card, a blurb, and a hairline row
`N members` + activity, in the reference order: Sunday Climbers (Private, 6,
today), Flat 3B (Private, 4, today), Book Club (Invite only, 12, this week),
Extended Family (Private, 31, today), Allotment Plot 14 (Invite only, 8, this
week), Old Course Mates (Private, 17, this month). The image zooms on hover
without moving the captions.

#### Scenario: Visitor activates a card

- **GIVEN** a card is focused
- **WHEN** `Enter` is pressed
- **THEN** the link resolves to an id that exists on the page
- **AND** the card is one keyboard-reachable target, not a nested control

### Requirement: People band

The page SHALL render four member cards (1 → 2 at `sm` → 4 at `lg`) with a
64 px gradient initials avatar, name, `@handle`, blurb, circle chips, an
"In N circles with you" line and a full-width `Follow` button that toggles to
`Following` (`aria-pressed`) without navigating, and back. No follower count,
friend count or popularity number SHALL appear anywhere.

#### Scenario: Visitor follows a member

- **GIVEN** a `Follow` button is idle (`aria-pressed="false"`)
- **WHEN** it is activated
- **THEN** it reads `Following` with `aria-pressed="true"` and no request is
  made
- **AND** activating it again returns it to `Follow`

### Requirement: Privacy band

The page SHALL render six defaults (1 → 2 at `sm`) in the reference order —
Posts default to one circle, No cross-circle visibility, Screenshots are not
blocked they are logged, Search engine indexing, Read receipts, Export
everything any time — with status lines `On by default`, `On by default`,
`On by default`, `Permanently off`, `Off by default`, `Always available`, then
the bordered call-out paragraph. Each switch glyph is decorative state
(`role="img"` whose `aria-label` mirrors the status line, never focusable),
so no state is communicated by colour or knob position alone.

#### Scenario: Assistive technology reads a switch

- **GIVEN** an item's switch glyph
- **WHEN** it is read
- **THEN** its accessible name equals the visible status line

### Requirement: Pricing band with a billing switch

The page SHALL render three tiers behind a `role="switch"` control labelled
`Toggle annual billing`: monthly `aria-checked="false"` shows `$0`, `$5`,
`$12` with `Billed monthly`; yearly shows `$0`, `$50`, `$120` with notes
`Billed annually ($0/year)`, `($50/year)`, `($120/year)` — derived from the
active yearly price so note and number can never disagree. The `Free` tier
lists its five features in order (first three included, last two excluded with
grey `×`); `Member` is featured with the `Most Popular` ribbon and
`ring-2 ring-primary-600`; each tier's CTA links `#contact`.

#### Scenario: Visitor toggles to yearly billing

- **GIVEN** the switch is off
- **WHEN** it is activated
- **THEN** it reports `aria-checked="true"`, every price and note is
  rewritten, and the same control returns to monthly

### Requirement: Testimonials carousel

The page SHALL render three quotation cards with five `primary-400` stars in a
single labelled rating (`role="img"` "Rated 5 out of 5"), the initial
`aria-hidden`, and name + role as text. Slots are 3 at `lg` / 2 at `sm` / 1
below, re-read on resize; below `lg` the dots (active = `w-8`) and the
prev/next discs advance one card at a time; at `lg` all three are visible so
no arrows or dots render. Autoplay is 5 s, pauses on hover and never runs
under reduced motion.

#### Scenario: Visitor advances the carousel

- **GIVEN** the viewport is below `lg`
- **WHEN** the next control is activated past the last position
- **THEN** the track wraps to the first slide and the first dot widens

#### Scenario: Reduced-motion visitor reaches the band

- **GIVEN** `prefers-reduced-motion: reduce` matches
- **WHEN** 20 s pass
- **THEN** the position has not advanced

### Requirement: FAQ band (exclusive accordion)

The page SHALL render five hairline-divided questions, each a button
reporting `aria-expanded` with a `+` disc that rotates 45° when open, first
row closed. Opening a row SHALL close whichever row was open; collapsing the
open row removes its panel from the accessibility tree. Every row stays
keyboard reachable with a visible focus ring.

#### Scenario: Visitor opens a second question

- **GIVEN** the first row is open
- **WHEN** the second row is activated
- **THEN** the second reports `aria-expanded="true"` and the first returns to
  `false` with its answer gone

### Requirement: Closing call-out and footer

The page SHALL render the `#0284c7 → #075985` gradient call-out with dot grid
and both controls as well-formed in-page links, then the `gray-900` footer:
brand column, `Product`/`Company`/`Support` link columns, the newsletter form
(invalid or empty address blocks submit with an inline `role="alert"` message;
a valid address shows an inline `role="status"` confirmation, clears the field
and sends no request), and the legal bar with the copyright line, the three
legal links, and the marketplace credit linking
`https://www.componentdock.com/` labelled `Component Dock`.

#### Scenario: Visitor subscribes

- **GIVEN** the footer is in view
- **WHEN** `not-an-email` is submitted
- **THEN** `Enter a valid email address.` appears as an alert and the input
  is `aria-invalid`
- **AND** a valid address produces the success status, an empty field, and no
  navigation

### Requirement: React islands budget

The built page SHALL contain exactly nine `<astro-island>` elements, all with
`client="load"` — `Chrome`, `Navbar`, `Hero`, `CounterBand`, `PeopleCards`,
`PricingPlans`, `Testimonials`, `FaqAccordion`, `NewsletterForm`. Every other
section SHALL be static `.astro` markup emitting no client JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** `<astro-island>` elements are counted
- **THEN** there are exactly nine and each carries `client="load"`

### Requirement: Accessibility and provenance

The page SHALL provide exactly one `banner`, one `main`, one `contentinfo`,
exactly one `h1`, sequential `h2` band headings, labelled controls, visible
focus rings (2 px `#0ea5e9`), and `aria-expanded`/`aria-checked`/
`aria-current` states that mirror what is visible. Every animation SHALL
resolve to visible content under `prefers-reduced-motion: reduce`. No asset,
stylesheet or font file SHALL be copied from the reference: images are
seeded `picsum.photos` placeholders, icons are inline lucide geometries, the
font is Manrope from Google Fonts, and no file under `apps/closeknit/` may
contain the source site's name, domain or the source template's name.

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is loaded
- **WHEN** landmarks and headings are read
- **THEN** one `banner`, one `main`, one `contentinfo` and one `h1` exist
- **AND** the band headings appear as `h2` in DOM order

#### Scenario: Clean provenance

- **GIVEN** every non-test file under `apps/closeknit/`
- **WHEN** each is inspected
- **THEN** none contains the source site's name, domain or a URL pointing at
  it
- **AND** the footer credit links to `https://www.componentdock.com/`

## Deliberate deviations from the reference

1. **Multi-page → one page.** The source is an eight-route site; the four
   route nav items point at matching in-page bands and the closing call-out
   stands in for the contact route (same as the React port).
2. **Light-only.** No dark palette, no theme toggle (house convention, same
   as the React port's recorded decision).
3. **Copy re-branded to Closeknit.** Identity strings (wordmark, city
   address, phone, mailbox, copyright) are Closeknit's; the common noun
   _circle_ (band id `#circles`, pill label, "in N circles with you") stays
   as ordinary product vocabulary.
4. **No external demo iframe.** `Watch Demo` opens a locally drawn panel —
   the modal mechanics are the reference's, the footage is not.
5. **Pricing note arithmetic** is derived from the yearly price (the
   reference hard-codes notes that contradict its own numbers).
6. **Cookie choice in state**, not `localStorage`.
7. **Counters, typewriter and carousel honour reduced motion** (house rule).

## Verification checklist

- [x] Spec validates: `npx openspec validate --specs` passes
- [x] Tokens: sky `primary` redeclared after shared `tokens.css` (brand
      `#0284c7`), fuchsia `accent`, Manrope 300–800, radii `.5–1.5 rem`,
      `shadow-soft`, `text-gradient`
- [x] Header: sticky blurred banner, eight links all targeting real ids,
      disclosure with `aria-expanded` + Escape, shadow past 50 px, scroll-spy
      `aria-current`
- [x] Hero: one `h1`, gradient typewriter cycling three phrases every 3 s
      (inert under reduced motion), three controls, four stats, framed figure,
      local demo modal with Escape/backdrop/scroll lock
- [x] Counter band: four counters settle on `9 avg`, `100%`, `0`, `31 sec`
      in order; final strings without observer/frames/reduced motion
- [x] Feed: five posts, reference order, badges `Photo`/`Poll`, counts
      24/7, 5/11, 18/22, 12/4, 63/29, empty-alt placeholder images
- [x] Circles: six cards in reference order with pills, members, activity;
      single link target; hover lift + zoom
- [x] People: four cards, gradient avatars, chips, "In N circles with you",
      `Follow` ⇄ `Following` toggle, no popularity numbers
- [x] Privacy: six items in order with matching `role="img"` names and the
      bordered call-out
- [x] Pricing: switch rewrites `$0/$5/$12` ↔ `$0/$50/$120` and the notes;
      Free features in order with two grey exclusions; featured ring +
      ribbon
- [x] Testimonials: labelled 5-star rating, 3/2/1 slots, dots + arrows below
      `lg` only, 5 s autoplay paused on hover, no autoplay under reduced motion
- [x] FAQ: five rows, exclusive expansion, `aria-expanded`, 45° disc
      rotation
- [x] Closing CTA gradient + dot grid; footer columns, newsletter validation
      (alert/status), legal bar with Component Dock credit
- [x] Mobile action bar with digits-only `tel:` and in-page primary link;
      cookie strip delay + dismiss; back-to-top past 300 px; scroll progress;
      skip link
- [x] Exactly nine `<astro-island>` elements, all `client="load"`
- [x] No source-site string in any file under `apps/closeknit/`; no copied
      SVG/font/stylesheet; images from `picsum.photos/seed/closeknit-…`
- [x] Gates green: `astro check`, `eslint .`, `vitest run` (100 % coverage on
      island + shared TS), `astro build`
