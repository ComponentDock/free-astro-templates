# Template: Jobfield (Job Board Template)

## Purpose

Jobfield is a single-page job-board landing template in the
free-astro-templates monorepo. It is the Astro recreation of the same
design that the React pipeline shipped as `apps/jobfield` in
free-react-templates (the "HireHub" ColorLib free template — see
TEMPLATES.md, THREE copies: lines 148, 1110, 3000; mark ONLY the first
`[x]`, duplicates stay `[ ]`), built under a different name with the
monorepo stack: Astro (static output) + Tailwind CSS 4 + TypeScript +
React islands only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "HireHub" — modern job-board landing template
  (source: https://colorlib.com/wp/template/hirehub/).
- **Primary reference for this port:** the React recreation's app source
  (`free-react-templates/apps/jobfield`) — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), translating
  Vite/React code into Astro `.astro` components + React islands.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/hirehub/ and the TEMPLATES.md
  screenshot (`hirehub-template.jpg`).

**Pointer status — live reference re-probed at Astro prep time
(2026-12-19):** `https://preview.colorlib.com/theme/hirehub/` answers
**HTTP 200**, 117,736 B `text/html` — the exact size the React prep
recorded; its stylesheet
`https://preview.colorlib.com/theme/hirehub/_astro/Base.CP2aKeSg.css`
is **59,692 B**, sha256
`fb714562efef1ff682aaa083f6062ba6effd8716cb9e82616cfcc66a5582abd8`
— byte-identical to the hash the React prep recorded — carrying the
brand indigo (`#4f46e5` ×21, `#4338ca` ×10, `#e0e7ff` ×3), the emerald
accent (`#059669` ×3, `#34d399` ×2, `#10b981` ×1), the shared indigo
`#6366f1` ×10 and `font-family:Inter`; `#6b21a8` (purple-800 gradient
end) and `#1e1b4b` (primary-950) are absent from the live sheet, exactly
as the React prep recorded — this port follows the React app 1:1.

- **Section order (1:1, from the React reference):** Navbar island
  (client:load, inside the sticky `<header>` outside `<main>`) —
  Briefcase tile + "Jobfield" wordmark → `#home`, six desktop links Jobs
  (`#jobs`) / Companies (`#companies`) / About (`#faq`) / Pricing `#` /
  Blog `#` / Contact `#`, the Moon/Sun dark-mode toggle (`.dark` on
  `<html>`, persisted to `jobfield-theme`), the desktop-only "Post a
  Job" ButtonLink → `#`, and the hamburger + `#mobile-menu` drawer
  (link and CTA clicks close it) → main = **Hero** (`#home`:
  `bg-gradient-to-br from-primary-600 via-primary-700 to-purple-800`
  with three floating blur circles on `animate-hero-float` /
  `animate-hero-float-reverse`, emerald pill badge "2500+", white
  extrabold h1 "Find Your Dream Job", sub-paragraph, white rounded-2xl
  search card — keyword input (Search icon) + location input (MapPin
  icon) + category select (All Categories, Technology, Design,
  Marketing, Finance, Healthcare, Education, Sales, Engineering) +
  "Search Jobs" button, "Advanced Filters" ghost button with
  SlidersHorizontal, "Trending:" row with six links → `#jobs`) →
  **Stats** (gradient continuation `border-t border-white/10`: four
  IntersectionObserver + rAF count-up counters — 2,500+ Active Jobs,
  500+ Companies, 50K+ Successful Hires, 4.8 User Rating, SSR zeroed)
  → **Featured Jobs** (`#jobs`: `border-y bg-gray-50`, "Latest
  Opportunities", 6 job cards — 96×96 seeded logo, Featured/Full-time
  badge, h3 title, company, MapPin location · salary · posted, skill
  tags, "Apply Now →"; "View All Jobs" + "Browse Categories" ButtonLinks)
  → **Categories** (`#categories`: "Explore by Category", 8 cards with
  distinct-hue icon tiles — Technology 840 / Design 320 / Marketing 275
  / Finance 190 / Healthcare 210 / Education 165 / Sales 230 /
  Engineering 310) → **Companies** (`#companies`: `bg-gray-50`,
  "Companies Hiring Now", 6 cards — seeded logo, name (+ live pulse dot
  on 3), industry, location, "N open positions"; "View All Companies")
  → **How It Works** island (`#how-it-works`: "Your Path to Success",
  "For Job Seekers" / "For Employers" `aria-pressed` tabs switching 3
  numbered step cards each) → **Testimonials** island
  (`#testimonials`: "Success Stories", 4-slide quote carousel — 5
  yellow stars, `&ldquo;` quote, author + role + avatar, prev/next round
  buttons, 4 `aria-current` dots) → **Faq** island (`#faq`:
  "Frequently Asked Questions", 5-question single-open accordion,
  `aria-expanded` + rotating ChevronDown) → **Job Alerts** (`#alerts`:
  same indigo→purple gradient, "Never Miss an Opportunity", email
  textbox + "Get Job Alerts" button, "Free forever. Unsubscribe
  anytime. No spam.") → **Cta** ("Ready to Take the Next Step?",
  "Find Jobs Now" + "Post-a-Job" ButtonLinks) → **Footer**
  (`bg-gray-900`: Briefcase tile brand → `#home`, blurb, phone /
  email / address rows, 4 socials → `#home` via `BrandIcon.astro`,
  4 uppercase link columns, © 2026 Jobfield bar + legal links, "More
  templates at{' '}" Component Dock credit →
  `https://www.componentdock.com/`) + **CookieConsent** island
  (dismissable region, Decline / Accept All) + **BackToTop** island
  (hidden until `scrollY > 300`, smooth scrollTo(0)).

### Astro translation decisions

- **Seven `client:load` islands** ship, each with genuine behaviour:
  `Navbar` (dark flip + mobile drawer), `Stats` (count-up), `HowItWorks`
  (tabs), `Testimonials` (carousel), `Faq` (accordion),
  `CookieConsent` (dismiss), `BackToTop` (scroll threshold). Everything
  else is static `.astro`: Hero, FeaturedJobs, Categories, Companies,
  JobAlerts, Cta, Footer (+ `Icon.astro` / `BrandIcon.astro`).
- The reference's search and job-alert forms only call
  `preventDefault()` (no state, no validation) — the Astro port ships
  them as static markup with an inline `onsubmit="return false"`
  attribute so no client JS ships and submission does nothing, exactly
  like the reference.
- Nav links that are multi-page routes in the demo collapse to
  on-page anchors / dead `#` anchors exactly as the React reference
  mapped them (Jobs → `#jobs`, Companies → `#companies`, About →
  `#faq`, Pricing/Blog/Contact → `#`).
- Title/description come from the reference `index.html` (the React
  app set `document.title` via `useEffect`): "Jobfield — Job Board
  Template".
- ButtonLink class sets used by static `.astro` markup were resolved
  with the repo's real `tailwind-merge` (scratch script, packages/ui
  ButtonLink `cn` order) and are asserted verbatim in the build-output
  test; islands render the real shared `Button`/`ButtonLink` so SSR
  resolves the same strings at runtime.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the brand
wordmark, section links, a dark-mode toggle, a "Post a Job" button and
a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Jobfield page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the wordmark "Jobfield" on the left
- **AND** SHALL show links for Jobs, Companies, About, Pricing, Blog and
  Contact
- **AND** SHALL show a dark-mode toggle button and a "Post a Job"
  indigo button on the right
- **AND** the header SHALL be sticky with a blurred translucent
  background

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a collapsible drawer SHALL show the same nav links and the
  "Post a Job" CTA
- **AND** the toggle SHALL expose the menu state via aria-expanded

### Requirement: Hero section

The system SHALL render a gradient hero with an emerald badge, a
headline, a job search form, an advanced-filters button and trending
job links.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the indigo-to-purple gradient background with
  decorative floating circles
- **AND** SHALL show the emerald pill badge "2500+"
- **AND** SHALL show the headline "Find Your Dream Job" in white bold
  text
- **AND** SHALL show the sub-paragraph about searching thousands of
  opportunities

#### Scenario: Search form

- **GIVEN** the hero is displayed
- **WHEN** the search form is visible
- **THEN** it SHALL show a job title/keyword textbox, a location
  textbox and a category select (All Categories, Technology, Design,
  Marketing, Finance, Healthcare, Education, Sales, Engineering)
- **AND** SHALL show a "Search Jobs" button and an "Advanced Filters"
  button
- **AND** SHALL show trending job links (React Developer, Product
  Manager, Data Scientist, UX Designer, DevOps Engineer, Marketing
  Lead)

### Requirement: Stats row

The system SHALL render four counters below the hero that animate from
zero when scrolled into view.

#### Scenario: Stats content

- **GIVEN** the hero section is displayed
- **WHEN** the stats row scrolls into view
- **THEN** it SHALL animate four counters from 0 to their targets
- **AND** SHALL show the labels Active Jobs (2,500+), Companies (500+),
  Successful Hires (50K+) and User Rating (4.8)

### Requirement: Featured jobs section

The system SHALL render a "Latest Opportunities" section with six job
cards.

#### Scenario: Featured jobs content

- **GIVEN** the page is rendered
- **WHEN** the featured jobs section is displayed
- **THEN** it SHALL show the heading "Latest Opportunities"
- **AND** SHALL show six job cards, each with a company logo, job
  title, company name, employment badge, location, salary range, posted
  time, skill tags and an "Apply Now" link
- **AND** SHALL show "View All Jobs" and "Browse Categories" links

### Requirement: Categories section

The system SHALL render an "Explore by Category" section with eight
category cards.

#### Scenario: Categories content

- **GIVEN** the page is rendered
- **WHEN** the categories section is displayed
- **THEN** it SHALL show the heading "Explore by Category"
- **AND** SHALL show eight categories with icon tiles, names and
  open-position counts: Technology 840, Design 320, Marketing 275,
  Finance 190, Healthcare 210, Education 165, Sales 230, Engineering
  310
- **AND** each icon tile SHALL use a distinct hue pair (100/600)

### Requirement: Companies section

The system SHALL render a "Companies Hiring Now" section with six
company cards.

#### Scenario: Companies content

- **GIVEN** the page is rendered
- **WHEN** the companies section is displayed
- **THEN** it SHALL show the heading "Companies Hiring Now"
- **AND** SHALL show six companies with logo, name, industry, location
  and open-positions count
- **AND** SHALL show a "View All Companies" link

### Requirement: How It Works section

The system SHALL render a "Your Path to Success" section with tabbed
steps for job seekers and employers.

#### Scenario: Tab switching

- **GIVEN** the page is rendered
- **WHEN** the user clicks the "For Job Seekers" tab
- **THEN** three steps SHALL be shown: Create Your Profile, Discover
  Opportunities, Apply & Get Hired
- **AND** when the user clicks the "For Employers" tab
- **THEN** three steps SHALL be shown: Post Your Opening, Review
  Candidates, Hire Top Talent
- **AND** the active tab SHALL be highlighted with the indigo primary
  color

### Requirement: Testimonials section

The system SHALL render a "Success Stories" carousel with quotes, star
ratings, avatars and slide controls.

#### Scenario: Carousel behavior

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Success Stories"
- **AND** SHALL show a testimonial quote card with yellow star
  ratings, a quote, an author with role and a round avatar
- **AND** SHALL provide previous/next buttons and slide indicator dots

### Requirement: FAQ section

The system SHALL render a "Frequently Asked Questions" accordion with
five questions.

#### Scenario: Accordion behavior

- **GIVEN** the page is rendered
- **WHEN** the user clicks a FAQ question
- **THEN** the answer SHALL expand and the chevron SHALL rotate
- **AND** SHALL show questions about pricing, posting jobs,
  time-to-hire, remote search and candidate matching

### Requirement: Job alerts section

The system SHALL render a gradient "Never Miss an Opportunity" section
with an email subscription form.

#### Scenario: Job alerts content

- **GIVEN** the page is rendered
- **WHEN** the job alerts section is displayed
- **THEN** it SHALL show the heading "Never Miss an Opportunity" in
  white on the indigo-to-purple gradient
- **AND** SHALL show an email textbox and a "Get Job Alerts" button
- **AND** SHALL show the microcopy "Free forever. Unsubscribe anytime.
  No spam."

### Requirement: CTA section

The system SHALL render a "Ready to Take the Next Step?" section with
two action buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL show the heading "Ready to Take the Next Step?"
- **AND** SHALL show a "Find Jobs Now" primary button and a "Post a
  Job" secondary button

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, contact
details, social icons, four link columns and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand wordmark, blurb, phone, email and
  address
- **AND** SHALL show social icon links
- **AND** SHALL show the columns For Job Seekers, For Employers,
  Resources and Company with their links
- **AND** SHALL show a bottom bar with copyright and Privacy Policy /
  Terms of Service / Style Guide links

### Requirement: Dark mode

The system SHALL support a class-based dark mode that toggles `.dark`
on the document root and persists the choice.

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** section backgrounds and cards SHALL switch to the dark
  variants

### Requirement: Extras

The system SHALL render a cookie-consent dialog and a back-to-top
button.

#### Scenario: Cookie consent

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** a cookie-consent dialog SHALL be shown with Decline and
  Accept All buttons

#### Scenario: Back to top

- **GIVEN** the page is scrolled down
- **WHEN** the user clicks the floating button
- **THEN** the page SHALL scroll back to the top

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner,
a main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Jobfield app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Jobfield — Job Board Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer (AGENTS.md rule 5).
The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/jobfield/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/jobfield/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written and `openspec validate`d in this run before the push (this file — authored alongside the port, not strictly before the first component file)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navbar — Briefcase tile + "Jobfield" wordmark, 6 links, indigo "Post a Job", dark-mode toggle (`jobfield-theme`), mobile drawer with aria-expanded (island, `client:load`)
- [x] Hero — indigo→purple gradient + 3 floating blur circles, emerald "2500+" badge, "Find Your Dream Job", sub, white search card (keyword + location + category select + Search Jobs), "Advanced Filters", trending links (static)
- [x] Stats — 4 count-up counters (2,500+ Active Jobs, 500+ Companies, 50K+ Successful Hires, 4.8 User Rating), IntersectionObserver + rAF, SSR zeroed (island)
- [x] Featured Jobs — "Latest Opportunities" + 6 job cards (logo, badge, title, company, location · salary · posted, tags, Apply Now) + View All Jobs / Browse Categories (static)
- [x] Categories — "Explore by Category" + 8 cards with distinct hue icon tiles and counts (static)
- [x] Companies — "Companies Hiring Now" + 6 company cards (3 with live pulse dot) + View All Companies (static)
- [x] How It Works — "Your Path to Success" + job-seeker/employer tabs, 3 steps each (island)
- [x] Testimonials — "Success Stories" carousel — stars, quote, avatar, prev/next + 4 dots (island)
- [x] FAQ — "Frequently Asked Questions" accordion — 5 questions, single-open, chevron rotates (island)
- [x] Job alerts — gradient section, "Never Miss an Opportunity", email form + Get Job Alerts, microcopy (static, no client JS)
- [x] CTA — "Ready to Take the Next Step?" + Find Jobs Now / Post a Job (static)
- [x] Footer — bg-gray-900, blurb + contact + socials, 4 columns, bottom bar with legal links, Component Dock credit (static)
- [x] Dark mode toggles `.dark` and persists (`jobfield-theme`)
- [x] Cookie-consent dialog (island) + back-to-top floating button (island)
- [x] Placeholder images via seeded picsum (`seed/jobfield-<n>/<w>/<h>`), `loading="lazy"` on every photo
- [x] Tokens — full indigo primary ramp (100 → 950), emerald accent ramp, Inter, `@theme static`, `hero-float` keyframes and the class-based dark variants ship in the built CSS
- [x] Page composition — banner/main/contentinfo landmarks, title "Jobfield — Job Board Template", exactly 7 islands (Navbar, Stats, HowItWorks, Testimonials, Faq, CookieConsent, BackToTop)
- [x] No copied assets; brand indigo `#4f46e5` in `@theme`
- [x] Gates green: `npx astro check` 0/0/0, `npx eslint .` exit 0, `npx vitest run` 100% coverage ×4, `npm run build` exit 0
