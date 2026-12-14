# Template: Postie (App Landing Page)

## Purpose

Postie is a single-page app landing template in the free-astro-templates
monorepo. It is an Astro recreation of the ColorLib free "Standout"
website template design (see TEMPLATES.md), built under a DIFFERENT name
("Postie") with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with exactly one React island for behaviour.

## Design reference (replication findings)

- **Original:** ColorLib "Standout" — mail-app landing page template
  (source: https://colorlib.com/wp/template/standout/).
- **Primary reference:** the React pipeline's finished port
  `free-react-templates/apps/postie` (sections ported copy-for-copy).
  The live preview `https://preview.colorlib.com/theme/standout/` and
  the TEMPLATES.md screenshot (`standout-free-template.jpg`) are the
  secondary visual references.
- **Section order (1:1, from the React port):**
  1. Navbar (sticky): logo "Postie" + Intro, About, Features, Pricing
     links + dark-mode toggle (the original's multi-page menu collapsed
     to the page's real sections).
  2. Hero (`#home`): h1 "An Amazing App That Does It All." + blurb +
     white **Get The App** pill (Mail icon) → `#pricing` + **Scroll
     Down** link (ChevronDown) → `#about` on the green gradient band +
     seeded `postie-hero/560/640` phone image (hidden below `lg`).
  3. About (`#about`): h2 "The Most Popular And Number 1 Mail App." +
     blurb + 4 point cards — Smart. (Zap), User-Friendly. (UserCheck),
     Powerful. (Shield), Secure. (Smartphone).
  4. How it works (`#process`): h2 "How The App Works?" + blurb + 4 step
     cards — Sign Up (UserPlus), Create (MailPlus), Compose (FilePen),
     Send (Send).
  5. Features (`#features`): h2 "Loaded With Features You Would Surely
     Love." + blurb + 5 cards — Cloud Based (Cloud), Voice & Video
     (Video), Always Secure (Lock), Play Games (Gamepad2), Group Chat
     (MessagesSquare).
  6. Testimonials: h2 "1 Million+ Users Can't Be Wrong." + 3 quote
     cards (Jordan Lee / Product Designer, Sam Rivera / Engineering
     Lead, Taylor Kim / Support Manager).
  7. Pricing (`#pricing`): h2 "Simple, transparent pricing" + blurb + 3
     plans — Basic (Free), Pro Plan ($10), Ultimate Plan ($20), each
     with 4 Check rows and a **Get Started** pill.
  8. Footer: brand + blurb + SocialLinks (GitHub / X / LinkedIn) + 3
     widget columns (Product / Company / Support) + copyright +
     Component Dock credit.
- **Design tokens (carried over from the React port's `index.css`):**
  - Primary **green `#00a650`** (ramp 50–600, dark green `#006933`),
    near-black ink `#121619`, muted text `smoke #6b747b`, white
    background.
  - Fonts: **"IBM Plex Sans"** (body) + **"IBM Plex Serif"** (display)
    via Google Fonts `<link>`.
  - Class-based dark mode (`@custom-variant dark`), flipped by the
    navbar island.
- **Recreation decisions:** the hero photo → a seeded picsum
  placeholder (`picsum.photos/seed/postie-hero/560/640`); icons →
  lucide geometry inlined as SVG (`Icon.astro`); testimonial names
  paraphrased; no assets copied; the footer blurb's stack mention is
  paraphrased to "crafted with Astro and Tailwind CSS" (the copy names
  the stack it is built with).
- **Astro port:** the React pipeline's `apps/postie` is the primary
  reference. Exactly **one** React island ships — `Navbar` (the
  dark-mode flip owns state; it is genuine behaviour static markup
  cannot provide). Every other band is static `.astro` markup,
  rendered with zero client JS. The React `App`'s `document.title`
  effect is replaced by the static `<title>` in `index.astro`.

Postie lives in `apps/postie` and imports shared design tokens from
`packages/ui` (`tokens.css`); its Navbar island is the only client
component on the page.

## Design tokens

<!-- brand-claim:2026-12-14 -->

| Token                       | Value     | Evidence in the reference                                                                                                   |
| --------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#00a650` | React port `index.css` `@theme` (`--color-primary-400`), measured from the reference stylesheet's green primary (`#00a650`) |

Recorded so the palette is machine-readable: the prep already states this colour in its design notes, and this row carries the same value with the reference stylesheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Postie",
anchor links to the page's sections, and a dark-mode toggle button. The
navbar SHALL be a React island (it owns state).

#### Scenario: Navbar content

- **GIVEN** the Postie page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Postie" and links to Intro, About, Features, and Pricing
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, a
"Get The App" button, and a "Scroll Down" link.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "An Amazing App That Does It All."
- **AND** it SHALL show a supporting blurb, a "Get The App" link to `#pricing`, and a "Scroll Down" link to `#about`

### Requirement: About section

The system SHALL render an about section with a heading, a blurb, and
four feature points: "Smart.", "User-Friendly.", "Powerful.", and
"Secure.".

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "The Most Popular And Number 1 Mail App."
- **AND** it SHALL show the feature points "Smart.", "User-Friendly.", "Powerful.", and "Secure."

### Requirement: How-it-works section

The system SHALL render a how-it-works section with a heading and four
steps: "Sign Up", "Create", "Compose", and "Send".

#### Scenario: How-it-works content

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL contain a heading "How The App Works?"
- **AND** it SHALL show steps titled "Sign Up", "Create", "Compose", and "Send" each with a blurb

### Requirement: Features section

The system SHALL render a features section with a heading and five
feature cards with titles and blurbs.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Loaded With Features You Would Surely Love."
- **AND** it SHALL show cards titled "Cloud Based", "Voice & Video", "Always Secure", "Play Games", and "Group Chat"

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and three
quotes with attributions.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "1 Million+ Users Can't Be Wrong."
- **AND** it SHALL show three testimonial quotes with attributed names

### Requirement: Pricing section

The system SHALL render a pricing section with three plans, each with a
price and a "Get Started" button.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show plans named "Basic", "Pro Plan", and "Ultimate Plan" with the prices Free, $10, and $20 per month
- **AND** each plan SHALL show a "Get Started" button

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Postie page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Postie — App Landing Template"

### Requirement: Single React island

The page SHALL ship exactly one React island — the Navbar
(`client:load`). All other bands SHALL be static `.astro` markup with
no client-side hydration, since none of them owns state.

#### Scenario: Island budget

- **GIVEN** the built page
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain exactly one `<astro-island>` element
- **AND** that island SHALL be the Navbar with `client="load"`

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
under `apps/postie/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/postie/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes
- [x] Gates: `npx astro check` clean · `npx eslint .` 0 errors · `npx vitest run` all pass with 100% coverage · `npm run build` emits `dist/`
- [x] Lockfile registers `@free-astro-templates/postie` (`grep -c "free-astro-templates/postie" package-lock.json` >= 1)
- [x] Commit message records: recreation of ColorLib Standout (https://colorlib.com/wp/template/standout/), preview URL, tokens
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Postie" and links to Intro, About, Features, and Pricing
- [x] Hero section — it SHALL contain a level-1 heading "An Amazing App That Does It All."
- [x] About section — it SHALL contain a heading "The Most Popular And Number 1 Mail App."
- [x] How-it-works section — it SHALL contain a heading "How The App Works?"
- [x] Features section — it SHALL contain a heading "Loaded With Features You Would Surely Love."
- [x] Testimonials section — it SHALL contain a heading "1 Million+ Users Can't Be Wrong."
- [x] Pricing section — it SHALL show plans named "Basic", "Pro Plan", and "Ultimate Plan" with the prices Free, $10, and $20 per month
- [x] Footer — it SHALL show link columns and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- [x] Single React island — exactly one `<astro-island>` (Navbar, client:load) in the built HTML
