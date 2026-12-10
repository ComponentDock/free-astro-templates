# Template: Expanda (Dashboard & FAQ Accordion)

## Purpose

- Recreation of ColorLib Accordion 05 (`https://colorlib.com/wp/template/accordion-05/`, preview URL: `https://preview.colorlib.com/theme/accordion-05/`)
- Stack: Astro (static output, `output: 'static'`), React island for the interactive accordion, Tailwind CSS 4 via `@tailwindcss/vite`, TypeScript (strict), Lucide icons.
- Category: Dashboard / Interactive Accordion & Settings
- **Source design:** ColorLib "Accordion 05" — https://colorlib.com/wp/template/accordion-05/
- **React reference implementation:** `apps/expanda` in the `free-react-templates` repo (demo: `https://componentdock-demo-expanda.surge.sh`) — ported section-for-section; interactive behaviour lives in the React island, static shell in `.astro`.

## Design Tokens

- Brand Primary: `#6366f1` (Indigo 500), Accent: `#a855f7` (Purple 500)
- Background: `#f8fafc` (Slate 50), Card background: `#ffffff` (White)
- Text Primary: `#0f172a` (Slate 900), Text Muted: `#64748b` (Slate 500)
- Font Family: Inter, sans-serif
- Border Radius: `rounded-xl` (12px) for cards, `rounded-lg` for interactive items

## Requirements

### Requirement: Accordion Section Navigation

The application SHALL provide expandable/collapsible accordion sections for viewing management settings, location details, and hobbies. The accordion SHALL be a React island (`client:load`); the page shell around it SHALL ship as static HTML.

#### Scenario: Expand Manage Section

- **WHEN** the Expanda page is loaded
- **THEN** the Manage section is expanded by default showing items: 01 Account, 02 Settings, 03 Profile

#### Scenario: Toggle Manage Section Off

- **WHEN** the user clicks on the "Manage" accordion header while it is open
- **THEN** the Manage section collapses and hides its sub-items

#### Scenario: Expand Location Section

- **WHEN** the user clicks on the "Location" accordion header
- **THEN** the Location section expands to show Regional Headquarters details

#### Scenario: Toggle Location Section Off

- **WHEN** the user clicks on the "Location" accordion header while it is open
- **THEN** the Location section collapses

#### Scenario: Expand Hobbies Section

- **WHEN** the user clicks on the "Hobbies" accordion header
- **THEN** the Hobbies section expands to show Photography & Hiking interests

#### Scenario: Toggle Hobbies Section Off

- **WHEN** the user clicks on the "Hobbies" accordion header while it is open
- **THEN** the Hobbies section collapses

#### Scenario: Sections are mutually exclusive

- **WHEN** the user opens a section while another one is open
- **THEN** the previously open section collapses and its `aria-expanded` becomes `false`

#### Scenario: Footer Component Dock Link

- **WHEN** the Expanda page is loaded
- **THEN** the footer contains a link to https://www.componentdock.com/ branded as "Component Dock"

### Requirement: Static page shell

The header (title "Expanda" + subtitle "Interactive Management & Settings Dashboard") and the footer SHALL be rendered by `src/pages/index.astro` as static HTML — no JavaScript is shipped for them.

#### Scenario: Static shell in the build output

- **WHEN** `npm run build` completes
- **THEN** `dist/index.html` contains the header title, the subtitle, all three accordion section headings and the Component Dock footer link
- **AND** the accordion markup is server-rendered into the HTML (initial state: Manage open)

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under `apps/expanda/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the source template's name — code, comments, CSS, markup, metadata and filenames included. Provenance lives only in this spec, `TEMPLATES.md` and the commit/PR text; where the source paints its own credit line, the recreation SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/expanda/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [ ] Expand Manage Section — the Manage section is expanded by default showing items: 01 Account, 02 Settings, 03 Profile
- [ ] Toggle Manage Section Off — the Manage section collapses and hides its sub-items
- [ ] Expand Location Section — the Location section expands to show Regional Headquarters details
- [ ] Toggle Location Section Off — the Location section collapses
- [ ] Expand Hobbies Section — the Hobbies section expands to show Photography & Hiking interests
- [ ] Toggle Hobbies Section Off — the Hobbies section collapses
- [ ] Sections are mutually exclusive — opening one collapses the other and flips `aria-expanded`
- [ ] Static shell in the build output — `dist/index.html` contains the header, subtitle, section headings and the Component Dock footer link
