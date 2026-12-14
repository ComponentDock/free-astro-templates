# Template: Blueprint (App Landing Page)

## Purpose

Blueprint is a single-page app/template-builder landing template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Unapp" website template design (see TEMPLATES.md), built under a
DIFFERENT name ("Blueprint") with the monorepo stack: Astro (static
output) + Tailwind CSS 4 + TypeScript, with exactly two React islands
for behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Unapp" — app / template-builder landing page
  (source: https://colorlib.com/wp/template/unapp/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/blueprint` (sections ported copy-for-copy).
  The live preview `https://preview.colorlib.com/theme/unapp/` and the
  TEMPLATES.md screenshot (`unapp-free-template.jpg`) are the secondary
  visual references.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky): site name "Blueprint" + Home / Works / Services /
     Blog / Pricing / Contact links + "Get premium" pill → `#pricing` +
     dark-mode toggle.
  2. Hero (`#home`): "Take on your biggest projects and goals" +
     "with Blueprint's high quality features" + green "Get premium" pill
     → `#pricing` + the seeded `blueprint-hero/880/560` dashboard
     preview.
  3. Feature tiles (`#works`): Automatic Backup Data / Page Builder /
     Create your own template with lucide geometry in `bg-primary-50`
     discs.
  4. Collaborate band (`#works-band`): "Collaborate with your design
     team in a new way" + blurb + round Play action → the vimeo
     staffpicks channel.
  5. Steps (`#services`): two alternating rows — Real template creation
     / Finish template creation — each with a seeded
     `blueprint-mobile-<n>/420/560` phone photo, three icon feature
     rows (Lightbulb / Compass / FlaskConical), and a "Start
     collaborating" outline CTA → `#works-band`.
  6. Stats: 1500 customers satisfied / 500 preset options / 1200
     average response time on the gradient band.
  7. Blog (`#blog`): "News from our Blog" + 3 posts (same title/date,
     seeded `blueprint-blog-<n>/640/400`, "by Dave Miller").
  8. Trust band: "Already trusted by over 10,000 users" + subscribe
     form (island).
  9. Pricing (`#pricing`): Starter $9 / Basic $27 / Pro $74 / Unlimited
     $140 with "Select Plan" → `#contact`.
  10. Footer (`#contact`): About Blueprint + socials / Information /
      Recent Blog / Contact Info + `© <year> Blueprint.` + Component
      Dock credit.
- **Design tokens (carried over from the React port's `index.css`):**
  - Primary **blue `#499bea`** (ramp 50–900), **indigo accent
    `#798eea`** (300–500, the hero/stats/trust gradient end), **green
    mint `#4aca85`** (300–500, primary buttons, hover `#5ed092`,
    pricing price color), dark copy **ink `#303133`**, muted copy
    **smoke `#7f7f7f`**.
  - Fonts: **"Nunito"** (body) + **"Poppins"** (headings) via Google
    Fonts `<link>`.
  - Class-based dark mode (`@custom-variant dark`), flipped by the
    navbar island.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/blueprint-<n>/<w>/<h>`); icons → lucide geometry
  inlined as SVG; brand icons → inline SVG; no assets copied. The React
  `document.title` effect becomes the static `<title>` in `index.astro`;
  the footer stack blurb is absent in the reference (the React port
  ships only the credit line), so no stack paraphrase is needed here.
- **Astro port:** the React pipeline's `apps/blueprint` is the primary
  reference. Exactly **two** React islands ship — `Navbar` (the
  dark-mode flip owns state; the "Get premium" pill is the shared
  `ButtonLink` merged at runtime like the reference) and `TrustForm`
  (the controlled subscribe input cleared on submit — behaviour static
  markup cannot provide). The Trust band's heading/blurb stay static
  around the island, and every other band is static `.astro` markup
  rendered with zero client JS.

Blueprint lives in `apps/blueprint` and imports shared design tokens
from `packages/ui` (`tokens.css`); the app redeclares the full primary
ramp in its own `@theme static` block, so the shared indigo does not
ship in the built stylesheet.

## Design tokens

<!-- brand-claim:2026-12-14 -->

| Token                       | Value     | Evidence in the reference                                                                                                 |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#499bea` | React port `index.css` `@theme` (`--color-primary-400`), measured from the reference stylesheet's blue accent (`#499bea`) |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
reference stylesheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Blueprint", anchor links to the page's sections, a "Get premium"
pill linking to the pricing section, and a dark-mode toggle button.
The navbar SHALL be a React island (it owns state).

#### Scenario: Navbar content

- **GIVEN** the Blueprint page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Blueprint" and links to Home, Works, Services, Blog, Pricing, and Contact
- **AND** the navbar SHALL show a "Get premium" pill linking to `#pricing`
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width gradient hero with a headline, a
sub-headline, a "Get premium" button, and an app dashboard preview
image.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Take on your biggest projects and goals"
- **AND** it SHALL show the sub-headline "with Blueprint's high quality features"
- **AND** it SHALL show a "Get premium" button linking to `#pricing`
- **AND** it SHALL show a dashboard preview image with an accessible name

### Requirement: Feature tiles

The system SHALL render three feature tiles: "Automatic Backup Data",
"Page Builder", and "Create your own template", each with an icon and
a blurb.

#### Scenario: Feature tiles content

- **GIVEN** the page is rendered
- **WHEN** the feature tiles are displayed
- **THEN** it SHALL show tiles titled "Automatic Backup Data", "Page Builder", and "Create your own template"
- **AND** each tile SHALL show a blurb

### Requirement: Collaborate band

The system SHALL render a band with the heading "Collaborate with your
design team in a new way", a blurb, and a round Play action linking to
the vimeo demo video.

#### Scenario: Collaborate content

- **GIVEN** the page is rendered
- **WHEN** the collaborate band is displayed
- **THEN** it SHALL contain the heading "Collaborate with your design team in a new way"
- **AND** it SHALL show a play action whose `href` points at vimeo and whose accessible name is "Play demo video"

### Requirement: Steps section

The system SHALL render two alternating rows: "Real template creation"
and "Finish template creation", each with a preview image, three
feature items with icons and blurbs, and a "Start collaborating" call
to action.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the steps section is displayed
- **THEN** it SHALL contain the headings "Real template creation" and "Finish template creation"
- **AND** each row SHALL show three feature items and a "Start collaborating" button

### Requirement: Stats section

The system SHALL render three stats: 1500 customers satisfied, 500
preset options, and 1200 average response time, each with a label.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats section is displayed
- **THEN** it SHALL show the numbers 1500, 500, and 1200
- **AND** it SHALL show the labels "Of customers are satisfied with our professional support", "Amazing preset options to be mixed and combined", and "Average response time on live chat support channel"

### Requirement: Blog section

The system SHALL render a blog section with a heading and three post
cards, each with a title, date, and author.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain the heading "News from our Blog"
- **AND** it SHALL show three post cards with titles, dates, and the author "by Dave Miller"

### Requirement: Trust section

The system SHALL render a trust band with the heading "Already trusted
by over 10,000 users" and a subscribe form with an email input and a
"Subscribe Now" button. The heading and blurb SHALL be static `.astro`
markup; the form SHALL be a React island (it owns controlled input
state).

#### Scenario: Trust content

- **GIVEN** the page is rendered
- **WHEN** the trust band is displayed
- **THEN** it SHALL contain the heading "Already trusted by over 10,000 users"
- **AND** it SHALL show an email input and a "Subscribe Now" button

#### Scenario: Subscribe submit

- **GIVEN** the trust band is displayed
- **WHEN** the user submits the subscribe form with an email address
- **THEN** the form SHALL clear the input

### Requirement: Pricing section

The system SHALL render a pricing section with the heading "Pricing"
and four plans: Starter $9, Basic $27, Pro $74, and Unlimited $140,
each with a "Select Plan" button.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain the heading "Pricing"
- **AND** it SHALL show plans named Starter, Basic, Pro, and Unlimited with prices $9, $27, $74, and $140
- **AND** each plan SHALL show a "Select Plan" button linking to `#contact`

### Requirement: Footer

The system SHALL render a footer with about text, link columns, recent
blog entries, contact info, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand name, an Information link column, Recent Blog entries, and Contact Info
- **AND** it SHALL show social links (GitHub, X, LinkedIn)
- **AND** it SHALL show a copyright line with the current year

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Blueprint page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Blueprint — App Landing Template"

### Requirement: Two React islands

The page SHALL ship exactly two React islands — the Navbar
(`client:load`, dark-mode flip + merged ButtonLink pill) and the
TrustForm (`client:load`, controlled subscribe input). All other bands
SHALL be static `.astro` markup with no client-side hydration, since
none of them owns state.

#### Scenario: Island budget

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly two `<astro-island>` elements
- **AND** both islands SHALL carry `client="load"`

### Requirement: Static verification strategy

`.astro` page/component files SHALL NOT be excluded from verification:
they are outside the coverage tool's reach (the provider cannot
instrument them), so they SHALL be verified by (a) `npx astro check`
clean and (b) the build-output test asserting the exported `dist/`
HTML contains the required sections, headings, card titles, tokens and
the Component Dock footer link.

#### Scenario: Build-output assertions

- **GIVEN** `npm run build` has produced `apps/blueprint/dist/`
- **WHEN** `apps/blueprint/src/build-output.test.ts` runs
- **THEN** it SHALL assert the title, landmarks, hero copy, all section headings, the three feature tiles, the two step rows, the three stats, the three blog cards, the subscribe form, the four pricing plans, the footer copyright and Component Dock credit, the blue/indigo/mint/smoke/ink tokens in the built stylesheet, and exactly two `client="load"` islands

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
under `apps/blueprint/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/blueprint/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes
- [x] Gates: `npx astro check` clean · `npx eslint .` 0 errors · `npx vitest run` all pass with 100% coverage · `npm run build` emits `dist/`
- [x] Lockfile registers `@free-astro-templates/blueprint` (`grep -c "free-astro-templates/blueprint" package-lock.json` >= 1)
- [x] Commit message records: recreation of ColorLib Unapp (https://colorlib.com/wp/template/unapp/), preview URL, tokens
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Blueprint" and links to Home, Works, Services, Blog, Pricing, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Take on your biggest projects and goals"
- [x] Feature tiles — it SHALL show tiles titled "Automatic Backup Data", "Page Builder", and "Create your own template"
- [x] Collaborate band — it SHALL contain the heading "Collaborate with your design team in a new way"
- [x] Steps section — it SHALL contain the headings "Real template creation" and "Finish template creation"
- [x] Stats section — it SHALL show the numbers 1500, 500, and 1200
- [x] Blog section — it SHALL contain the heading "News from our Blog"
- [x] Trust section — it SHALL contain the heading "Already trusted by over 10,000 users"
- [x] Pricing section — it SHALL contain the heading "Pricing"
- [x] Footer — it SHALL show the brand name, an Information link column, Recent Blog entries, and Contact Info
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- [x] Two React islands — exactly two `<astro-island>` elements (Navbar, TrustForm, both client:load) in the built HTML
- [x] Static verification strategy — build-output test asserts sections, tokens and the Component Dock footer link in `dist/`
