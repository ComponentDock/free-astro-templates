# Template: Veranda (Community membership landing — the "front porch" page)

## Purpose

Veranda is a single-page membership landing for a **moderated community that sells
belonging, not software**, in the **free-astro-templates** monorepo. It is the Astro
recreation of the same design the React pipeline already shipped
(`free-react-templates/apps/veranda`), under the same assigned name `apps/veranda`
so all three repos map to one template. The React app is the primary reference: it
is ported section-for-section into static `.astro` components plus React islands only
where the design genuinely has behaviour.

The page repeats one promise in different shapes — _every discussion is public to
read, membership is what pays the moderators_ — so the whole argument is transparency
about what the money buys: a typewriter headline rotates three phrasings of the same
idea inside an indigo gradient, four counters prove the room is busy, six channel
cards name the rooms, a five-row discussion list shows the actual product, three
spotlight members, four dated event cards, three tiers with a monthly/yearly switch,
three testimonials in a carousel, five exclusive FAQ rows, and a full-bleed indigo
closing band over a near-black four-block footer.

- **Source slug:** `commons` — provenance lives only in this spec, `TEMPLATES.md`
  and the commit text (binding rule: no source-site string anywhere under
  `apps/veranda/`).
- **New name:** `veranda` (apps/veranda, `@free-astro-templates/veranda`) — one
  lowercase word, the porch the hero itself points at (_"14,000 builders, one front
  porch"_); never the source name.
- **Category:** App Landing Page — the TEMPLATES.md row is `[~]`/`[x]` under the
  same entry the React repo uses (`Commons`).
- **Stack:** Astro (current major, `output: 'static'`, no server adapter) + Tailwind
  CSS 4 via `@tailwindcss/vite` + TypeScript strict + React islands
  (`@astrojs/react`, all `client:load`).

## Design reference (replication findings)

- **Primary reference:** `/root/free-react-templates/apps/veranda` — source and
  tests, ported component-for-component.
- **Secondary reference:** the live preview linked from TEMPLATES.md and the
  preview screenshot in TEMPLATES.md.
- **Structure (1:1, reference order):**
  1. Page chrome — skip link (`#main-content`, first focusable), 2 px scroll
     progress bar, preloader sheet (gone once the document is complete), 48 px
     back-to-top disc past 300 px, cookie strip 1.5 s after mount (choice held in
     component state), and the `lg:hidden` sticky mobile action bar that hides while
     the cookie strip owns the bottom of the screen.
  2. Header (sticky, `bg-white/80` + `backdrop-blur-lg`, `border-b`, 64/80 px) —
     speech-mark wordmark `Veranda`, **nine** nav links at `lg` (About, Channels,
     Discussions, Events, Members, Membership, Guidelines, Blog, Contact), solid
     `Join the Community` (`sm`+), hamburger disclosure below `lg`; gains `shadow-lg`
     past `scrollY > 50`; scroll-spy marks the band in view with `.nav-active`.
  3. Hero (no id, `bg-gradient-to-b from-primary-50 to-white`) — two blurred blobs
     (`8s`/`10s` float animations + `0.15`/`-0.1` parallax), badge pill with pulsing
     dot (`14,000 builders, one front porch`), `h1` "Every good idea starts" + `<br>`
     - `text-gradient` span typed through three phrases every 3 s, lede, three
       controls (`Join the Community` → `#pricing`, `Browse Discussions` →
       `#discussions`, 48 px `Watch Demo` play disc → video modal), four-stat row over
       `border-t` (`14.2k Members`, `38 Channels`, `1.4k Posts a week`, `92% Questions
answered`), and the one photograph
       (`https://picsum.photos/seed/veranda-1/1600/900`, `rounded-2xl shadow-2xl
ring-1 ring-gray-200`).
  4. Counter band (`border-y bg-gray-50`) — four counters that animate from 0 over
     2,000 ms at 50 % visibility and land on `14,200`, `92%`, `< 3h`, `240`
     (the literal `< 3h` is written on the final frame).
  5. Channels (`#channels`, white) — centred head (`Channels` / "Find the room where
     your problem is normal"), six cards in one `sm:grid-cols-2 lg:grid-cols-3`
     grid with the primary/accent/neutral glyph rhythm (`◇ ◈ ? ◆ ❋ ◉`), blurb and
     a `border-t` footer with `<members> members` / `<posts> posts/wk`.
  6. Discussions (`#discussions`, `bg-gray-50`) — accent eyebrow `Live now`, heading
     "What the community is working through today", `.btn-secondary` `See all
discussions`, and five thread rows in one bordered list (vote triangle +
     count, channel tag pill, emerald `Answered` chip on rows 1/3/5, title link
     stretched over the row, initials disc + author + replies + relative time).
  7. Members (`#members`, white) — `Member spotlight` eyebrow, three `<figure>`
     cards with a 48 px `from-primary-500 to-accent-500` initials disc, quote,
     `border-t` footer with `<n> helpful answers` and an accent badge pill (Priya
     Raman `Top contributor`, Tomas Lindqvist `Channel moderator`, Amara Osei no
     badge).
  8. Events (`#events`, `bg-gray-50`) — accent eyebrow `Events`, four cards with a
     64 px `bg-primary-600` date tile (day over month), type label, title,
     `18:00 GMT · …` host line and a seat chip; centred `.btn-primary` `View the
full calendar`.
  9. Pricing (`#pricing`, white) — `Membership` eyebrow, "Free to read, paid to
     belong", `role="switch"` Monthly/Yearly toggle with the green `Save 20%` chip,
     and three tiers: `Reader` $0 (gray ground, two features struck through with
     cross icons), `Member` $9 (white, `ring-2 ring-primary-600`, `Most Popular`
     pill), `Patron` $29 (`bg-primary-50`); each with five features and a
     full-width CTA (`Start reading` / `Join the Community` / `Become a patron`).
     Yearly rewrites prices to `$0`/`$90`/`$290` and notes to `Billed annually
($N/year)` — the real annual totals (the React port corrected the source's
     10× arithmetic error).

10. Testimonials (`#testimonials`, `bg-gray-50`) — `Why people stay` eyebrow,
    three-slide carousel of white `rounded-2xl p-8 shadow-soft` cards (five
    `primary-400` stars, `text-lg font-medium` quote, 48 px `bg-primary-100
 text-primary-600` initials disc + name + role), per-view 3 ≥1024 px / 2 ≥640
    px / 1 below, arrows only when a page exists, dots `w-8 bg-primary-600` when
    active, 5 s autoplay paused on hover and never started under reduced motion.
11. FAQ (`#faq`, white) — `Questions` eyebrow, "Before you join", five **exclusive**
    rows: full-width button + semibold question + 32 px `bg-gray-100` plus disc
    rotating 45° while open, only the open panel is mounted.
12. Closing band (`#contact`, `bg-gradient-to-br from-primary-600
 to-primary-800`) — two `bg-white/10 blur-3xl` discs + a 40 px radial dot grid
    at `opacity-10`, `h2` "The room is already talking" (36 → 48 px at `lg`),
    `text-primary-100` lede, white solid `Join the Community` + `border-2
 border-white/30` ghost `Browse discussions first`.
13. Footer (`bg-gray-900`) — four blocks: brand (light wordmark, blurb, three
    `rounded-lg bg-gray-800` social tiles, address/phone/mail), three link
    columns (`Channels` ×4 → `#channels`, `Company`, `Support`), `Stay
 Updated` newsletter form (email + `Subscribe`, submit prevented, `role="status"`
    confirmation), and a bottom bar `© 2026 Veranda. All rights reserved.` +
    legal links + the **Component Dock** credit linking
    `https://www.componentdock.com/`.

- **Navigation mapping (single page):** `Channels` → `#channels`, `Discussions` →
  `#discussions`, `Events` → `#events`, `Members` → `#members`, `Membership` →
  `#pricing`, `Guidelines` → `#faq`, `Contact` → `#contact`, `About` → `#members`,
  `Blog` → `#discussions`. Scroll-spy highlights only `channels`, `discussions`,
  `members`, `events`.
- **Design tokens (ported from the React port's `src/index.css`):**
  - Brand `primary` is **indigo** and the values are exactly Tailwind's indigo
    ramp (`50 #eef2ff … 700 #4338ca`), so the shared
    `packages/ui/src/tokens.css` already provides the whole range — the app only
    adds `--color-primary-800: #3730a3` (the closing band's gradient end) and the
    rose `accent` ramp (`50 #fff1f2`, `100 #ffe4e6`, `500 #f43f5e`, `700 #be123c`)
    in its own `@theme`. The build test asserts the indigo brand `#4f46e5` **is**
    present (this design _is_ the indigo one) and the rose `#f43f5e` is present.
  - `shadow-soft: 0 4px 16px -4px #0000001a`, radii are Tailwind defaults
    (`lg .5rem` / `xl .75rem` / `2xl 1rem`), body `#4b5563` on white, headings
    `#111827`.
  - Custom utilities in the app's `global.css`: `.btn` (8 px radius, 10/20 px
    padding, 14 px medium), `.btn-primary` (`#4f46e5` with a brand-tinted
    `shadow-lg`, hover `#4338ca`), `.btn-secondary` (white, `1px #d1d5db`), `.nav-active`
    (`#111827`, `font-weight: 600`), `.text-gradient` (`linear-gradient(to right
in oklab, #4f46e5, #818cf8)` clipped to text), `.animate-hero-float` /
    `.animate-hero-float-reverse` (`hero-float` keyframes, 8 s / 10 s) and
    `.animate-phrase-swap` / `.animate-slide-up`.
  - Font: **Outfit** 300–800, one family for the whole page, Google Fonts `<link>`
    in `index.astro`; `tabular-nums` on every number.
- **Imagery:** one seeded placeholder (`picsum.photos/seed/veranda-1/1600/900`);
  every other visual is an inline SVG glyph, a text glyph, an initials disc or a
  gradient. Icons are lucide geometries (extracted from the reference repo's
  `lucide-react`) rendered as inlined SVG paths inside islands or through the static
  `Icon.astro` (Discussions' `Check`, ClosingCta's `ArrowRight`). The wordmark is
  redrawn inline (three overlapping speech marks in indigo + rose + `#a5b4fc`).
  No asset is copied.

## React islands budget (the interactivity policy)

The page SHALL ship static `.astro` markup for every band that is pure content, and
**exactly eight React islands**, all hydrated with `client="load"`:

| #   | island           | why behaviour is required                                                                                                                                   |
| --- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `Chrome`         | scroll progress, preloader, back-to-top, cookie strip and the mobile CTA that hides while the strip is open — five coupled fixed surfaces, shipped together |
| 2   | `Navbar`         | mobile disclosure, shadow-past-50 px and the scroll-spy `.nav-active`                                                                                       |
| 3   | `Hero`           | typewriter phrase cycle, blob parallax and the video modal                                                                                                  |
| 4   | `CounterBand`    | IntersectionObserver count-up that lands on the literal strings                                                                                             |
| 5   | `PricingPlans`   | `role="switch"` billing toggle rewriting every price and note                                                                                               |
| 6   | `Testimonials`   | 3/2/1-per-view carousel with dots, arrows and autoplay                                                                                                      |
| 7   | `FaqAccordion`   | exclusive single-open accordion                                                                                                                             |
| 8   | `NewsletterForm` | submit prevented + inline confirmation                                                                                                                      |

Static-only (zero JS): Channels, Discussions, Members, Events, ClosingCta, the
Footer shell (including the statically server-rendered `Wordmark`), `SectionHead`
and the skip link.

**Deliberate deviation from the React port:** the React `Reveal` scroll-reveal
wrapper (fade-and-rise per block) is **not** reproduced — following the sibling
Astro port of this design family (`apps/closeknit`), the static bands ship fully
visible at first paint and no client JS is spent on animation. The typewriter,
counters, carousel and float animations keep their reduced-motion guards.

## Requirements

### Requirement: Page chrome

The system SHALL render a skip link as the first focusable element, a 2 px
scroll-progress bar, a preloader sheet that is gone once the document is complete,
a 48 px back-to-top disc that appears past 300 px, a cookie strip that slides up
1.5 s after mount and dismisses into component state, and a two-button `lg:hidden`
sticky action bar that is hidden while the cookie strip is visible.

#### Scenario: Visitor loads the page

- **GIVEN** the page is loading
- **WHEN** the document is already complete or the `load` event fires
- **THEN** the white preloader sheet with the 40 px indigo-topped spinner is not
  rendered (the build's HTML is readable with JavaScript disabled)

#### Scenario: Visitor scrolls

- **GIVEN** the page is at the top
- **WHEN** the visitor scrolls
- **THEN** the progress bar's `aria-valuenow` equals `scrollY / (scrollHeight -
innerHeight)` as a percentage, clamped to 100
- **AND** past 300 px the back-to-top disc fades in and returns the page to the top

#### Scenario: Visitor answers the cookie strip

- **GIVEN** the strip has slid up 1.5 s after mount
- **WHEN** `Decline` or `Accept All` is activated
- **THEN** the strip is removed and does not return, the choice lives in component
  state (no invented storage key), and the mobile action bar becomes visible again
- **AND** the strip is a `role="dialog"` with an accessible name

### Requirement: Header and mobile disclosure

The system SHALL render a sticky translucent header with nine navigation labels at
`lg`, a solid `Join the Community` CTA (`sm`+), a shadow past 50 px of scroll, a
`.nav-active` scroll-spy over `channels`/`discussions`/`members`/`events`, and a
disclosure panel below `lg`.

#### Scenario: Visitor inspects the header

- **GIVEN** the page is rendered at ≥1024 px
- **WHEN** the header is inspected
- **THEN** it reads the wordmark, then About, Channels, Discussions, Events,
  Members, Membership, Guidelines, Blog, Contact, and the solid `Join the Community`
- **AND** it is `position: sticky`, `z-50`, `bg-white/80` with `backdrop-blur-lg`,
  64 px tall rising to 80 px at `lg`, and gains `shadow-lg` only once
  `scrollY > 50`

#### Scenario: Visitor opens the mobile menu

- **GIVEN** the viewport is below `lg`
- **WHEN** the visitor activates the menu control
- **THEN** `aria-expanded` becomes `"true"`, the glyph swaps to a close icon, and
  the panel lists the same nine links as full-width rows plus a full-width
  `Join the Community` button
- **AND** activating it again (or pressing Escape) closes the panel

#### Scenario: Visitor scrolls through the page

- **GIVEN** the header is rendered at a desktop width
- **WHEN** a band with a spy id (`channels`, `discussions`, `members`, `events`)
  passes the upper third of the viewport
- **THEN** the matching nav link carries `.nav-active`
- **AND** About, Membership, Guidelines, Blog and Contact never take the active
  style, because their spy id is null

### Requirement: Hero

The system SHALL render the gradient hero with the pulsing badge, the two-line `h1`
whose second line is gradient-filled and typed, three controls, the four-stat row,
the single photograph, and the video modal.

#### Scenario: Visitor lands on the page

- **GIVEN** the page has loaded
- **WHEN** the hero is in view
- **THEN** the ground runs from `#eef2ff` to white with two blurred blobs that
  drift (8 s / 10 s float animations) and follow the scroll (0.15 / −0.1 factors)
- **AND** the badge pill reads `14,000 builders, one front porch` with a pulsing
  `primary-500` dot
- **AND** the only `h1` is `Every good idea starts` followed by a line break and a
  `text-gradient` span

#### Scenario: Visitor waits on the hero

- **GIVEN** the hero is visible and reduced motion is not requested
- **WHEN** 3 seconds pass
- **THEN** the gradient span swaps through `as a conversation` → `as a half-formed
question` → `with someone else's reply` and keeps cycling with a 300 ms fade-and-rise
- **AND** the first phrase is present in the server-rendered markup, so a visitor
  with JavaScript disabled reads a complete sentence
- **AND** under `prefers-reduced-motion: reduce` the phrase stays fixed

#### Scenario: Visitor opens the demo

- **GIVEN** the hero is in view
- **WHEN** `Watch Demo` is activated
- **THEN** a `fixed inset-0 bg-black/80` overlay with `backdrop-blur` opens with a
  16:9 iframe and a close control above its top-right corner
- **AND** the close control, a backdrop click and `Escape` each dismiss it and
  return focus to `Watch Demo`
- **AND** no third-party request is made before the modal opens (the iframe is only
  mounted while open)

#### Scenario: Visitor reads the hero proof row

- **GIVEN** the hero is in view
- **WHEN** the stat row is inspected
- **THEN** it reads `14.2k Members`, `38 Channels`, `1.4k Posts a week`, `92%
Questions answered` over a `border-t border-gray-200 pt-10`
- **AND** the photograph below is `rounded-2xl shadow-2xl ring-1 ring-gray-200`,
  uses the seeded placeholder and carries descriptive alt text

### Requirement: Counter band

The system SHALL render four counters that animate once when half-visible and land
on the exact literal values, including the one value that is not a number.

#### Scenario: Visitor scrolls the counter band into view

- **GIVEN** the counter band is below the fold
- **WHEN** it reaches 50 % visibility
- **THEN** each counter animates from 0 over 2,000 ms with a cubic ease-out and
  settles on `14,200`, `92%`, `< 3h` and `240`
- **AND** `92%` keeps its percent sign while counting and `< 3h` is written as its
  literal string on the final frame
- **AND** each number is `text-4xl lg:text-5xl font-bold text-primary-600` with a
  `text-sm` label beneath and `tabular-nums`

#### Scenario: A returning visitor scrolls back up

- **GIVEN** the counters have finished
- **WHEN** the band leaves and re-enters the viewport
- **THEN** the animation does not restart
- **AND** the server-rendered HTML ships the final literals, so no-JS visitors read
  the truth

### Requirement: Channels

The system SHALL render six channel cards with the reference's glyph-and-colour
rhythm and its two numbers per card.

#### Scenario: Visitor scans the channels

- **GIVEN** the channels band is in view
- **WHEN** the cards are inspected
- **THEN** they appear in this order — `Design Critique` (`◇`, primary), `Show &
Tell` (`◈`, accent), `Ask the Room` (`?`, primary), `Hiring & Gigs` (`◆`,
  neutral), `Reading Group` (`❋`, accent), `Off Topic` (`◉`, neutral) — in
  `gap-5 sm:grid-cols-2 lg:grid-cols-3`
- **AND** each card is `rounded-2xl border p-6` with a 44 px `rounded-xl` glyph
  tile, an `h3` name, a blurb, and a `border-t` footer reading `<members> members`
  and `<posts> posts/wk` with `tabular-nums`
- **AND** the eyebrow pill reads `Channels` and the heading reads `Find the room
where your problem is normal`

### Requirement: Discussions

The system SHALL render five thread rows in one bordered list, each with a vote
count, a channel tag, an optional answered mark, a title, an author and a
reply/time meta line.

#### Scenario: Visitor reads the thread list

- **GIVEN** the discussions band is in view
- **WHEN** the list is inspected
- **THEN** the rows are, in order: `128` · `Ask the Room` · Answered · `How do you
price a redesign when the client has no brief?` · NF Nadia Ferreira · 34 replies
  · 2 hours ago; `214` · `Show & Tell` · `Six months of building in public — what
actually moved the needle` · TL Tomas Lindqvist · 61 replies · 5 hours ago; `76`
  · `Design Critique` · Answered · `Critique wanted: onboarding flow for a
two-sided marketplace` · PR Priya Raman · 18 replies · Yesterday; `143` ·
  `Off Topic` · `Is anyone else finding async standups worse than the meeting?` · DW
  Dan Whitfield · 92 replies · Yesterday; `88` · `Hiring & Gigs` · Answered ·
  `Contract template for a three-month retainer — what am I missing?` · Amara Osei ·
  27 replies · 2 days ago
- **AND** the three rows with `Answered` carry the emerald tick chip and the other
  two do not
- **AND** every row is `p-5 sm:p-6` inside one `rounded-2xl border` list separated
  by `border-t border-gray-100`, the vote column is `aria-hidden` decoration whose
  number is also stated in the row's accessible name, and the title link stretches
  over the whole row
- **AND** the band's eyebrow is the accent pill `Live now`, the heading is `What
the community is working through today`, and the `See all discussions` control is
  a `.btn-secondary`

### Requirement: Member spotlight

The system SHALL render three member figures with gradient initial discs, quotes,
an answer count and a role badge where the reference has one.

#### Scenario: Visitor reads the spotlight

- **GIVEN** the members band is in view
- **WHEN** the three figures are inspected
- **THEN** they are `Priya Raman` (Product designer, Bangalore — 312 helpful
  answers, `Top contributor`), `Tomas Lindqvist` (Indie founder, Malmö — 198
  helpful answers, `Channel moderator`), `Amara Osei` (Freelance developer, Accra —
  147 helpful answers, no badge)
- **AND** each is a `<figure>` with a 48 px `from-primary-500 to-accent-500`
  initials disc, a `<blockquote>` at `text-sm leading-relaxed`, and a `border-t`
  footer with the count in `tabular-nums` and the badge in an `accent-50` /
  `accent-700` pill
- **AND** the band is `md:grid-cols-3` and the eyebrow reads `Member spotlight`

### Requirement: Events

The system SHALL render four dated event cards with a date tile, an event type, a
time-and-host line and a seat chip.

#### Scenario: Visitor checks the calendar

- **GIVEN** the events band is in view
- **WHEN** the four cards are inspected
- **THEN** they read `12 Mar` · `Critique session` · `Portfolio teardown, live and
unedited` · `18:00 GMT · 90 min · hosted by Design Critique moderators` · `12 of
40 seats left`; `19 Mar` · `Member talk` · `How we priced ourselves out of a bad
market` · `16:00 GMT · 45 min · hosted by Tomas Lindqvist` · `Open to all
members`; `26 Mar` · `Reading group` · `Reading group — Working in Public,
chapters 4–6` · `19:00 GMT · 60 min · hosted by Reading Group channel` · `8 of 25
seats left`; `02 Apr` · `Open session` · `Office hours with the moderator team` ·
  `15:00 GMT · 60 min · hosted by the moderator team` · `Drop in any time`
- **AND** each date tile is a 64 px `rounded-xl bg-primary-600 text-white` square
  with the day in `text-xl font-bold tabular-nums` over a `text-[10px] uppercase
tracking-wider` month
- **AND** the seat chip is `rounded-md bg-gray-100 px-2 py-0.5 text-xs`
- **AND** the band ends with a centred `.btn-primary` `View the full calendar`

### Requirement: Pricing and the billing switch

The system SHALL render three tiers with a `role="switch"` monthly/yearly control
that rewrites every price and every billing note without a reload.

#### Scenario: Visitor inspects the default (monthly) state

- **GIVEN** the pricing band is in view
- **WHEN** it is inspected before any interaction
- **THEN** `Reader` reads `$0` `/month` with `Billed monthly`, a `bg-gray-50`
  ground and a `bg-gray-200` `Start reading` button, and two of its five features
  (`Post and reply in channels`, `Member directory`) are struck through with cross
  icons
- **AND** `Member` reads `$9` `/month` with `Billed monthly`, a white ground,
  `ring-2 ring-primary-600` and the `Most Popular` pill straddling its top edge,
  all five features ticked, and a `bg-primary-600` `Join the Community` button
- **AND** `Patron` reads `$29` `/month` with `Billed monthly`, a `bg-primary-50`
  ground and a `bg-primary-100 text-primary-700` `Become a patron` button
- **AND** the switch reports `aria-checked="false"` with the knob at the left and
  the yearly label carrying the green `Save 20%` chip

#### Scenario: Visitor switches to yearly

- **GIVEN** the switch is off
- **WHEN** the visitor activates it
- **THEN** it reports `aria-checked="true"`, the track turns `#4f46e5`, the knob
  moves 28 px right and the two label colours swap
- **AND** the prices become `$0`, `$90` and `$290` and the notes become `Billed
annually ($0/year)`, `Billed annually ($90/year)` and `Billed annually
($290/year)` — both the price and the note derive from the same two numbers
- **AND** the `/month` suffix stays as the reference renders it

### Requirement: Testimonials carousel

The system SHALL render a three-slide carousel with per-view 3/2/1, dot navigation,
arrows where a page exists and a 5-second autoplay that respects reduced motion and
hover.

#### Scenario: Visitor scrolls the testimonials

- **GIVEN** the testimonials band is in view
- **WHEN** the carousel is inspected
- **THEN** each slide is a `rounded-2xl bg-white p-8 shadow-soft` card with five
  `primary-400` stars, a `text-lg font-medium` quote, and a 48 px
  `bg-primary-100 text-primary-600` initials disc beside a name and a role
- **AND** the three quotes are Dan Whitfield (Engineering lead, Northgate), Nadia
  Ferreira (Independent consultant) and Marcus Hale (Founder, Hale & Co)
- **AND** at ≥1024 px three cards are visible and the arrows are hidden; at
  640–1023 px two are visible, at <640 px one, and in both narrower cases the
  arrows appear and the dots track the page

#### Scenario: Visitor leaves the carousel alone

- **GIVEN** the carousel is visible and reduced motion is not requested
- **WHEN** 5 seconds pass
- **THEN** it advances one page, wrapping to the start after the last
- **AND** hovering pauses the advance and leaving resumes it
- **AND** under `prefers-reduced-motion: reduce` autoplay does not start

### Requirement: FAQ accordion (exclusive)

The system SHALL render five exclusive rows whose only open panel is mounted and
whose plus icon rotates 45° while open.

#### Scenario: Visitor opens a question

- **GIVEN** the FAQ band is in view
- **WHEN** `Is the community public or private?` is activated
- **THEN** its panel mounts with a slide-up animation, the button reports
  `aria-expanded="true"` and controls a labelled region, and the plus icon rotates
  45°
- **AND** activating a second question closes the first, so exactly one is open at
  a time (and none is open by default)
- **AND** the five questions are, in order: `Is the community public or private?`,
  `How is this different from a Slack or Discord group?`, `What does moderation
actually look like?`, `Can I cancel at any time?`, `Do you sell ads or member
data?`

#### Scenario: Visitor uses the keyboard

- **GIVEN** the FAQ is in view
- **WHEN** the visitor tabs to a question and presses `Enter` or `Space`
- **THEN** the panel toggles exactly as a click does and focus stays on the
  question button

### Requirement: Closing band

The system SHALL render the full-bleed indigo gradient band with its dot grid, a
white solid control and a 2 px white/30 outline control.

#### Scenario: Visitor reaches the end of the page

- **GIVEN** the closing band is in view
- **WHEN** it is inspected
- **THEN** its ground runs `#4f46e5` → `#3730a3` on the diagonal, with two
  `bg-white/10 blur-3xl` discs and a 40 px radial dot pattern at `opacity-10`
  behind the content
- **AND** the `h2` reads `The room is already talking` in white at 36 px → 48 px
  at `lg`, the lede reads `Read anything you like for free. When you want to join
in, membership is nine dollars a month.` in `primary-100`
- **AND** the solid control is white with `text-primary-700` and targets
  `#pricing`, and the outline control targets `#discussions`

### Requirement: Footer

The system SHALL render the four-block `gray-900` footer in the reference order and
SHALL add the house Component Dock credit.

#### Scenario: Visitor reads the footer

- **GIVEN** the footer is in view
- **WHEN** it is inspected
- **THEN** the columns are the brand block (light wordmark, blurb, three social
  tiles with real external hrefs, `210 Union Street, Portland, OR 97204`,
  `(555) 214-0980` → `tel:5552140980`, `hello@veranda.example`), a four-link
  channel column targeting `#channels`, `Company` (`About` → `#members`, `Blog` →
  `#discussions`), `Support` (`Contact` → `#contact`, `Terms` → `#faq`) and `Stay
Updated` with an email field and `Subscribe`
- **AND** the newsletter field is `type="email"` and `required`, and submitting it
  shows a `role="status"` confirmation without navigating
- **AND** the bottom bar holds `© 2026 Veranda. All rights reserved.`, the legal
  links (Privacy Policy, Terms of Service, Style Guide), **and a `Component Dock`
  link to `https://www.componentdock.com/`**

### Requirement: Navigation mapping (single page)

The system SHALL resolve the reference's nine nav labels against bands that exist
on the page, and SHALL NOT introduce a band the landing page does not have.

#### Scenario: Visitor uses the navigation

- **GIVEN** the header is rendered at a desktop width
- **WHEN** each nav item is followed
- **THEN** every target id exists on the page and no anchor points at `#`
- **AND** every in-page link scrolls smoothly with the sticky header offset
  (`scroll-mt-24` on the bands)

### Requirement: Accessibility and provenance

The system SHALL meet the house accessibility baseline and SHALL NOT reference the
source design anywhere in `apps/veranda`.

#### Scenario: Keyboard and screen-reader use

- **GIVEN** a keyboard-only visitor
- **WHEN** they tab from the top
- **THEN** the first stop is the skip link; the disclosure, the billing switch,
  the carousel, the video modal and every FAQ row are operable from the keyboard,
  and focus is visible against both the light grounds and the indigo closing band
- **AND** the switch exposes `role="switch"` + `aria-checked`, the carousel's
  arrows have names, the counters do not announce on every frame, decorative
  blobs/dots/glyph tiles are `aria-hidden`, and the video modal returns focus to
  its trigger

#### Scenario: Provenance audit

- **GIVEN** the implementation is complete
- **WHEN** `grep -ri "colorlib" apps/veranda` runs
- **THEN** it prints nothing
- **AND** no file contains the source brand or its mailbox, and the footer links
  `https://www.componentdock.com/`

### Requirement: React islands budget

The built page SHALL contain exactly eight `<astro-island>` elements, all with
`client="load"` — `Chrome`, `Navbar`, `Hero`, `CounterBand`, `PricingPlans`,
`Testimonials`, `FaqAccordion`, `NewsletterForm`. Every other section SHALL be
static `.astro` markup emitting no client JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** `<astro-island>` elements are counted
- **THEN** there are exactly eight and each carries `client="load"`

### Requirement: Verification strategy

`.astro` files cannot be instrumented by the coverage provider, so the static page
SHALL be verified by `npx astro check` clean plus a build-output test asserting the
exported `dist/index.html` contains the required sections and the Component Dock
footer link. The React islands and shared TypeScript SHALL hold 100 %
lines/functions/branches/statements coverage.

#### Scenario: Gates

- **GIVEN** the gates run
- **WHEN** `npm run check`, `npx eslint .`, `npx vitest run`, `npm run build`
  complete
- **THEN** all four pass with 100 % coverage thresholds met

## Verification checklist

- [x] Spec validates: `npx openspec validate --specs` passes
- [x] Tokens: shared indigo primary (brand `#4f46e5`, closing gradient end
      `#3730a3` added), rose accent (`#fff1f2` / `#ffe4e6` / `#f43f5e` /
      `#be123c`), `shadow-soft`, Outfit 300–800 — indigo `#4f46e5` **present**
      in the built CSS (this design is the indigo one)
- [x] Chrome island: skip link, progress bar, preloader, back-to-top past 300 px,
      cookie strip at 1.5 s (state-only choice), mobile CTA hidden while the strip
      is up
- [x] Navbar island: nine links at `lg`, hamburger below `lg`, `shadow-lg` past
      50 px, scroll-spy `.nav-active` on the four spy bands
- [x] Hero island: gradient ground + two float/parallax blobs, pulsing badge, `h1`
      "Every good idea starts" + gradient typewriter (3 phrases, 3 s,
      reduced-motion static), three controls, four-stat row, seeded photo, video
      modal (open/close/Escape/focus return)
- [x] CounterBand island: four counters land on `14,200` / `92%` / `< 3h` / `240`,
      animate once at 50 % visibility, final literals in the server HTML
- [x] Channels (`#channels`): six cards in the exact order with the
      primary/accent/neutral glyph rhythm, blurbs, members/posts footer
- [x] Discussions (`#discussions`): five rows, one bordered list, `Answered` chips
      on rows 1/3/5, stretched title links, `.btn-secondary` CTA
- [x] Members (`#members`): three figures, gradient initials discs, quotes,
      counts, two badges
- [x] Events (`#events`): four cards with 64 px indigo date tiles, host lines,
      seat chips, `.btn-primary` calendar CTA
- [x] Pricing island: `role="switch"`, `aria-checked`, knob travel, `$0`/`$9`/
      `$29` monthly and `$0`/`$90`/`$290` yearly with `Billed annually ($N/year)`
      notes, `Most Popular` pill, two struck-through Reader features
- [x] Testimonials island: 3 slides, 3/2/1 per view, `w-8` active dot, arrows only
      when paged, 5 s autoplay paused on hover, off under reduced motion
- [x] FaqAccordion island: five rows, exclusive, `aria-expanded`/`aria-controls`,
      plus disc rotates 45°
- [x] ClosingCta (`#contact`): `#4f46e5 → #3730a3` diagonal, dot grid + two
      blurred discs, white solid CTA, `border-2 border-white/30` ghost
- [x] Footer: four blocks, newsletter island with `role="status"` confirmation,
      real social hrefs, coherent address/phone/mail, legal bar with the
      `Component Dock` link to `https://www.componentdock.com/`
- [x] Exactly eight islands, all `client="load"` (asserted in the build-output
      test); no `colorlib` string anywhere under `apps/veranda`
- [x] TEMPLATES.md `Commons` row flipped `[~]`→`[x]`, README status regenerated,
      PIPELINE.md updated
- [x] `npx openspec validate --specs`, `npm run gate` and the provenance sweep
      are green
