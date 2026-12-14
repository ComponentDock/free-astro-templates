# Template: Boost (App Landing Page)

## Purpose

Boost is a single-page app landing template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "Webapp"
website template design (see TEMPLATES.md), built under a DIFFERENT
name ("Boost") with the monorepo stack: Astro (static output) +
Tailwind CSS 4 + TypeScript, with three React islands for behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Webapp" — app landing page (source:
  https://colorlib.com/wp/template/webapp/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/boost` (sections ported copy-for-copy).
  The live preview and the TEMPLATES.md screenshot
  (`webapp-free-template.jpg`) are the secondary visual references.
- **Section order (1:1, from the React port):**
  1. Navbar: site name "Boost." + Home / Features / Pricing / Blog /
     Contact links (hidden below `sm`, `aria-label="Primary"`) +
     "Dark mode"/"Light mode" toggle button.
  2. Hero (`#home`): "Boost Productivity with Boost" + blurb + "Try it
     for free" → `#pricing` + the seeded `boost-hero/1200/900` photo
     behind a `bg-brand/10` inset halo.
  3. Features (`#features`): "The Features" + 6 tiles — Powerful Apps /
     Strategic Partners / Business in Mind / Innovative Technologies /
     Many Features / Easy to use — lucide geometry in `bg-brand/10`
     discs.
  4. More Features (`#more`): "More Features" + 2 image cards (seeded
     `boost-more-1..2/800/600`).
  5. Testimonials (`#testimonials`): "What People Says" + 3 quote
     figures — User Collaboration / Mobile Integration / Smart
     Analytics — with lucide geometry discs.
  6. Pricing (`#pricing`): "Pricing for All" — Starter $30 /
     Professional $72 (highlighted, `border-2 border-brand`) /
     Enterprise $130, 15 lucide Check rows, "Buy Now" ×3 → `#contact`.
  7. Blog (`#blog`): "News & Updates" + 3 cards (all titled "Best For
     Web Startups and Web Apps", seeded `boost-blog-1..3/800/500`,
     "Continue Reading..." → `#blog`).
  8. Contact (`#contact`): orange CTA band ("Join over 1,700 companies
     that trust us." + white "Try it for free" → `#pricing`) + "Get In
     Touch" info rows (MapPin / Phone / Mail geometry) + the contact
     form (island — resets on submit).
  9. Footer: About Us / Quick Links ×6 / Follow Us (4 socials) /
     Subscribe Newsletter (form island) + `© <year> Boost. All rights
reserved.` + Component Dock credit.
- **Design tokens (carried over from the React port's `index.css`):**
  - Brand **orange `#fd7e14`**, light section background **paper
    `#f8f9fa`**, borders **line `#dee2e6`**, headings **ink
    `#212529`**, secondary text **mist `#6c757d`**.
  - Font: **"Open Sans"** (weights 300–700) via Google Fonts `<link>`.
  - Class-based dark mode (`@custom-variant dark`), flipped by the
    navbar island.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/boost-<n>/<w>/<h>`); icons → lucide geometry
  inlined as SVG; brand icons → inline SVG; no assets copied. The React
  `document.title` effect becomes the static `<title>` in `index.astro`.
- **Astro port:** the React pipeline's `apps/boost` is the primary
  reference. Exactly **three** React islands ship — `Navbar`
  (dark-mode flip owns state; the toggle is the shared `Button`
  ghost/sm like the reference), `ContactForm` (submit prevented +
  form reset) and `NewsletterForm` (submit prevented + form reset) —
  behaviour static markup cannot provide. Every other band is static
  `.astro` markup rendered with zero client JS; the CTA band, contact
  info and footer columns stay static around their islands.

Boost lives in `apps/boost` and imports shared design tokens from
`packages/ui` (`tokens.css`); the app redeclares its own tokens in an
`@theme static` block, so the shared indigo does not ship in the built
stylesheet.

## Design tokens

<!-- brand-claim:2026-12-14 -->

| Token                       | Value     | Evidence in the reference                                                                                              |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#fd7e14` | React port `index.css` `@theme` (`--color-brand`), measured from the reference stylesheet's primary button (`#fd7e14`) |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
reference stylesheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Boost." (the dot in the brand colour), anchor links to the page's
sections, and a dark-mode toggle button labelled "Dark mode"/"Light
mode". The navbar SHALL be a React island (it owns state).

#### Scenario: Navbar content

- **GIVEN** the Boost page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name linking to `#home` and links to Home, Features, Pricing, Blog, and Contact
- **AND** the section links SHALL sit in a navigation landmark labelled "Primary"
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" ↔ "Light mode")

### Requirement: Hero section

The system SHALL render a hero with a level-1 headline, a blurb, a
"Try it for free" call to action, and a preview photo.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the level-1 heading "Boost Productivity with Boost"
- **AND** it SHALL show the "Try it for free" link pointing at `#pricing`
- **AND** it SHALL show a seeded preview photo

### Requirement: Features section

The system SHALL render six feature tiles: "Powerful Apps",
"Strategic Partners", "Business in Mind", "Innovative Technologies",
"Many Features", and "Easy to use", each with an icon disc and a
blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain the heading "The Features"
- **AND** it SHALL show all six tile titles with blurbs

### Requirement: More Features section

The system SHALL render a "More Features" section with two image
cards: "Strategic Partners" and "Business in Mind".

#### Scenario: More Features content

- **GIVEN** the page is rendered
- **WHEN** the More Features section is displayed
- **THEN** it SHALL contain the heading "More Features"
- **AND** it SHALL show both card titles and two seeded photos

### Requirement: Testimonials section

The system SHALL render three testimonial figures — "User
Collaboration", "Mobile Integration", and "Smart Analytics" — each
with an icon disc, a quoted blurb, and an author.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the heading "What People Says"
- **AND** it SHALL show the three titles and the authors Olivia Bennett, Liam Carter, and Sophia Reed

### Requirement: Pricing section

The system SHALL render a pricing section with the heading "Pricing
for All" and three tiers: Starter $30, Professional $72 (highlighted
with the brand border), and Enterprise $130, each with five features
and a "Buy Now" link to `#contact`.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the tier names with prices $30, $72, and $130
- **AND** it SHALL show 15 Check icon rows in total
- **AND** it SHALL show three "Buy Now" links pointing at `#contact`

### Requirement: Blog section

The system SHALL render a blog section with the heading "News &
Updates" and three post cards, each with a title, an author/date/
category meta line, a blurb, and a "Continue Reading..." link.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain the heading "News & Updates"
- **AND** it SHALL show three cards titled "Best For Web Startups and Web Apps" with the authors Ham Brook and James Phelps

### Requirement: Contact section

The system SHALL render a contact section (`#contact`) with an orange
CTA band, a "Get In Touch" info column with address/phone/email rows,
and a contact form with First Name, Last Name, Email, Subject, and
Message fields and a "Send Message" button. The CTA band and info
column SHALL be static `.astro` markup; the form SHALL be a React
island (it resets on submit).

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain the CTA heading "Join over 1,700 companies that trust us." and the "Get In Touch" heading
- **AND** it SHALL show the address, phone, and email rows
- **AND** the form SHALL show all five fields and the "Send Message" button

#### Scenario: Contact submit

- **GIVEN** the contact form is displayed
- **WHEN** the user submits the form with all required fields filled
- **THEN** the form SHALL be reset (all fields cleared) without navigating

### Requirement: Footer

The system SHALL render a footer with an About Us blurb, a Quick
Links column, social links (Facebook, Twitter, Dribbble, Behance), a
Subscribe Newsletter form, a copyright line with the current year, and
the Component Dock credit. The newsletter form SHALL be a React island
(it resets on submit).

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the headings "About Us", "Quick Links", "Follow Us", and "Subscribe Newsletter"
- **AND** it SHALL show six quick links and four social links with accessible names
- **AND** it SHALL show a copyright line "Copyright © <year> Boost. All rights reserved."

#### Scenario: Newsletter submit

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user submits the form with an email address
- **THEN** the input SHALL be cleared without navigating

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Boost page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Boost — App Landing Template"

### Requirement: Three React islands

The page SHALL ship exactly three React islands — the Navbar
(`client:load`, dark-mode flip), the ContactForm (`client:load`,
submit prevented + reset) and the NewsletterForm (`client:load`,
submit prevented + reset). All other bands SHALL be static `.astro`
markup with no client-side hydration, since none of them owns state.

#### Scenario: Island budget

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly three `<astro-island>` elements
- **AND** all three islands SHALL carry `client="load"`

### Requirement: Static verification strategy

`.astro` page/component files SHALL NOT be excluded from verification:
they are outside the coverage tool's reach (the provider cannot
instrument them), so they SHALL be verified by (a) `npx astro check`
clean and (b) the build-output test asserting the exported `dist/`
HTML contains the required sections, headings, card titles, tokens and
the Component Dock footer link.

#### Scenario: Build-output assertions

- **GIVEN** `npm run build` has produced `apps/boost/dist/`
- **WHEN** `apps/boost/src/build-output.test.ts` runs
- **THEN** it SHALL assert the title, landmarks, hero copy, all section headings, the six feature tiles, the two More Features cards, the three testimonials, the three pricing tiers, the three blog cards, the contact CTA/info/form, the footer columns, socials, copyright and Component Dock credit, the orange/paper/line/ink/mist tokens and Open Sans in the built stylesheet, and exactly three `client="load"` islands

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
under `apps/boost/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/boost/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes
- [x] Gates: `npx astro check` clean · `npx eslint .` 0 errors · `npx vitest run` all pass with 100% coverage · `npm run build` emits `dist/`
- [x] Lockfile registers `@free-astro-templates/boost` (`grep -c "free-astro-templates/boost" package-lock.json` >= 1)
- [x] Commit message records: recreation of ColorLib Webapp (https://colorlib.com/wp/template/webapp/), preview URL, tokens
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name linking to `#home` and links to Home, Features, Pricing, Blog, and Contact
- [x] Hero section — it SHALL contain the level-1 heading "Boost Productivity with Boost"
- [x] Features section — it SHALL show all six tile titles with blurbs
- [x] More Features section — it SHALL show both card titles and two seeded photos
- [x] Testimonials section — it SHALL show the three titles and the authors Olivia Bennett, Liam Carter, and Sophia Reed
- [x] Pricing section — it SHALL show the tier names with prices $30, $72, and $130
- [x] Blog section — it SHALL contain the heading "News & Updates"
- [x] Contact section — it SHALL contain the CTA heading "Join over 1,700 companies that trust us." and the "Get In Touch" heading
- [x] Footer — it SHALL show the headings "About Us", "Quick Links", "Follow Us", and "Subscribe Newsletter"
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- [x] Three React islands — exactly three `<astro-island>` elements (Navbar, ContactForm, NewsletterForm, all client:load) in the built HTML
- [x] Static verification strategy — build-output test asserts sections, tokens and the Component Dock footer link in `dist/`
