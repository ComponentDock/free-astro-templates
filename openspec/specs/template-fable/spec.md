# Template: Fable (Food & Lifestyle Blog Template)

## Purpose

Fable is a single-page food & lifestyle blog template in the
free-astro-templates monorepo. It is an Astro recreation of the ColorLib
free "Stories" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Astro (static output) + Tailwind
CSS 4 + TypeScript, with React islands only where behaviour is required.

## Design reference (replication findings)

- **Original:** ColorLib "Stories" — food & lifestyle blog template
  (source: https://colorlib.com/wp/template/stories/).
- **Primary reference:** the finished React recreation in
  `free-react-templates/apps/fable` (same assigned name, same copy,
  same measured tokens), ported section-for-section.
- **Secondary reference:** live preview https://preview.colorlib.com/theme/stories/
  and the screenshot in TEMPLATES.md — clean white minimalist blog
  aesthetic; split hero (left: food flat-lay photo, right: solid
  **yellow** text panel); "Recent Stories" row of three photo thumbnails
  below; serif headlines.
- **Section order (1:1):** Navbar (Home, About, Foods, Lifestyle,
  Contact) → Hero slider (2 slides, split image + yellow panel) →
  Recent Stories (3 large photo cards with overlay) → Blog list +
  sidebar (About Me / search / Categories) → About Stories (dark) →
  Counter (image background) → Subscribe newsletter → Footer (4 columns).
- **Design tokens extracted from the reference CSS:**
  - Brand accent: **#fd5f00** (orange) — link hover/focus, active nav
    item, submit button background.
  - Accent yellow: **#ffd615** — logo accent dot, hero text panel
    background (width 34%, height 680px), blog card category text, 10px
    yellow square dot after section headings, contact icons.
  - Counter icons: **#6b75ff** → linear-gradient to **#59b7ff** (blue).
  - Body font: **"Poppins", Arial, sans-serif**. Headings: **"Playfair
    Display", serif** (weight 400, line-height 1.5).
  - Footer: background **#1f1f1f**. Subscribe section: `bg-light`
    (#f8f9fa). About section: `bg-darken` (dark). Hero CTA: black
    "Read More" + arrow icon. Container max-width 1140–1200px.
    Subscribe input: height 64px, radius 5px 0 0 5px.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/fable-<n>/<w>/<h>`); icons → lucide-react glyphs
  in `.astro`/islands + inline SVG brand paths (no icon font copied);
  Poppins + Playfair Display via one Google Fonts `<link>`; tokens in
  `src/styles/global.css` `@theme`; no assets copied.

Fable lives in `apps/fable` and shares `packages/ui` (`cn`, `Button`)
with the rest of the monorepo.

## Astro shape (islands vs static)

- **Static `.astro` (zero JS):** Recent Stories, Blog list + sidebar,
  About, Counter, Footer (four columns), SocialIcons twin.
- **React islands (`client:load`, exactly THREE):**
  - `Navbar` — dark-mode toggle state + off-canvas mobile menu open
    state (behaviour genuinely needs JS).
  - `HeroSlider` — active-slide state with prev/next wrapping controls.
  - `Subscribe` — email validation (error `role="alert"`) + success
    state replacing the form (`role="status"`).
- `.astro` files are excluded from the coverage tool (the provider
  cannot instrument them) and are verified instead by `astro check` and
  by the build-output test asserting the exported HTML contains every
  required section and the Component Dock footer link (AGENTS.md).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Fable",
anchor links to the page's sections, a dark-mode toggle button, and an
off-canvas mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Fable page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Fable" (serif, with a yellow accent dot)
- **AND** the navbar SHALL show links to Home, About, Foods, Lifestyle, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button
- **AND** a hamburger button SHALL open an off-canvas menu with the same links

#### Scenario: Active link styling

- **GIVEN** the navbar is rendered
- **WHEN** the Home nav link is rendered
- **THEN** it SHALL be marked `aria-current="page"` and styled with the orange accent (#fd5f00)

#### Scenario: Dark-mode toggle

- **GIVEN** the dark-mode toggle button is activated
- **WHEN** the toggle runs
- **THEN** the `dark` class SHALL be applied to the document element
- **AND** deactivating it SHALL remove the class again

### Requirement: Hero slider

The system SHALL render a full-width hero slider with two slides, each
split between a food photograph and a solid yellow text panel.

#### Scenario: Slide content

- **GIVEN** the page is rendered
- **WHEN** the hero slider is displayed
- **THEN** each slide SHALL contain a subheading ("Featured Posts"), a serif level-1 heading, a short paragraph, and a black "Read More" button with an arrow icon
- **AND** slide headings SHALL be "Love the Delicious & Tasty Foods" and "I Am A Blogger & I Love Foods"

#### Scenario: Slide navigation

- **GIVEN** the hero slider has two slides
- **WHEN** the user activates the next/previous control
- **THEN** the slider SHALL advance (wrapping) to the other slide and show the active slide's heading

### Requirement: Recent stories section

The system SHALL render a "Recent Stories" section with a heading (yellow
square dot after the last word) and three large photo cards with category
overlays.

#### Scenario: Recent stories content

- **GIVEN** the page is rendered
- **WHEN** the recent stories section is displayed
- **THEN** it SHALL contain a heading "Recent Stories"
- **AND** it SHALL show three photo cards, each with a category label (Food/Dessert), a serif title, and a "Read More" link with an arrow

### Requirement: Blog list with sidebar

The system SHALL render a blog list with dated entries beside a sidebar
containing an "About Me" box, a search box, and a "Categories" box.

#### Scenario: Blog entries

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show blog entries with a thumbnail, a category label, a date (e.g. "March 01, 2018"), a title, an excerpt, and a "Read More" link

#### Scenario: Sidebar boxes

- **GIVEN** the sidebar is rendered
- **WHEN** the user views the sidebar
- **THEN** it SHALL show an "About Me" box with an avatar and a bio
- **AND** it SHALL show a search box with a labelled search input and submit button
- **AND** it SHALL show a "Categories" box with links (Foods, Lifestyle, Others)

### Requirement: About section

The system SHALL render a dark "About Stories"-style section with a
heading, paragraph, a "Watch Video" link, an image, and an italic serif
signature.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading, a short paragraph, and an italic serif signature line
- **AND** the section background SHALL be dark

### Requirement: Counter section

The system SHALL render a counter section over a background image with
numbered stat blocks.

#### Scenario: Counter stats

- **GIVEN** the page is rendered
- **WHEN** the counter section is displayed
- **THEN** it SHALL show four stat blocks, each with an icon in a blue-gradient circle, a bold number, and a label (e.g. "Years of Experienced", "Happy Customers")

### Requirement: Newsletter subscribe

The system SHALL render a subscribe section with a heading, an email
input, and a submit button.

#### Scenario: Subscribe form

- **GIVEN** the page is rendered
- **WHEN** the subscribe section is displayed
- **THEN** it SHALL contain a heading "Subscribe to our Newsletter", an email input, and an orange submit button
- **AND** submitting with an invalid email SHALL show an error (`role="alert"`) and block submission
- **AND** submitting with a valid email SHALL replace the form with a success message (`role="status"`)

### Requirement: Footer

The system SHALL render a dark footer with four columns, social links,
and a copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the user views the footer
- **THEN** it SHALL show the brand "Fable" with a short description and social icons
- **AND** it SHALL show an Information column (Terms of Uses, About Stories, Privacy Policy, Accessibility Help, Advertise with us)
- **AND** it SHALL show a Categories column (Food, Restaurant, Dessert, Lifestyle, Recipes)
- **AND** it SHALL show a "Have a Questions?" column with an address, a phone number, and an email
- **AND** it SHALL show a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, skip link, and a document title.

#### Scenario: Full page render

- **GIVEN** the Fable page is built
- **WHEN** the page loads
- **THEN** the page SHALL render the skip link, the Navbar in the banner landmark, all sections inside `#main`, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Fable — Food & Lifestyle Blog Template"

#### Scenario: Build output

- **GIVEN** `npm run build` has produced `apps/fable/dist/index.html`
- **WHEN** the exported HTML is inspected
- **THEN** it SHALL contain every section marker in reference order and the Component Dock footer link exactly once

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/fable/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/fable/` is inspected (the build-output test runs this sweep at runtime, assembling the words so the test file itself stays clean)
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it, in content or filename
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npx openspec validate --specs` passes
- [ ] `npx astro check` clean for `apps/fable`
- [ ] `npx eslint .` 0 errors
- [ ] `npx vitest run` all pass, 100% coverage on `apps/fable` shared/island code (`.astro` excluded per AGENTS.md, verified by `astro check` + `build-output.test.ts`)
- [ ] `npm run build` succeeds (`apps/fable/dist/index.html` produced)
- [ ] Section order matches the reference 1:1; brand tokens (#fd5f00, #ffd615, Poppins + Playfair Display) used via `@theme`
- [ ] No source assets copied (picsum seeds `fable-<n>`, Google Fonts link, lucide/inline-SVG icons only)
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Navigation bar — site name "Fable", five section links, dark-mode toggle, off-canvas mobile menu
- [ ] Hero slider — two split slides with subheading, serif h1, paragraph and black "Read More" CTA, wrapping prev/next controls
- [ ] Recent Stories — heading with yellow square dot + three photo cards with category, serif title and Read More link
- [ ] Blog list with sidebar — dated entries with thumbnail/category/date/title/excerpt/Read More; About Me, search and Categories boxes
- [ ] About section — dark section with heading, paragraph, Watch Video link, image and italic serif signature
- [ ] Counter section — four stat blocks with blue-gradient icon circles, bold numbers and labels
- [ ] Newsletter subscribe — heading, email input, orange submit; invalid email shows `role="alert"` and blocks, valid email replaces the form with `role="status"`
- [ ] Footer — brand + description + socials, Information, Categories, Have a Questions?, copyright
- [ ] Page composition — skip link, banner/main/contentinfo landmarks, title "Fable — Food & Lifestyle Blog Template"
- [ ] Exactly THREE islands (`Navbar`, `HeroSlider`, `Subscribe`, all `client:load`); all other sections static `.astro`
