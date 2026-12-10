# Template: Vista (404 Error Page — Scenic Photo)

## Purpose

- Recreation of ColorLib "Colorlib Error 404 11" (`https://colorlib.com/wp/template/colorlib-error-404-11/`, preview URL: `https://preview.colorlib.com/theme/colorlib-error-404-11/`)
- Stack: Astro (static output, `output: 'static'`), React islands only for the dark-mode toggle and the search demo, Tailwind CSS 4 via `@tailwindcss/vite`, TypeScript (strict).
- Category: 404 Error
- **Source design:** ColorLib "Colorlib Error 404 11" — https://colorlib.com/wp/template/colorlib-error-404-11/
- **React reference implementation:** `apps/vista` in the `free-react-templates` repo (demo: `https://componentdock-demo-vista.surge.sh`) — ported section-for-section; navbar, error section (scenic background, card, socials, back link) and footer ship as static `.astro` markup; the dark-mode toggle and the search form (submit must not navigate away) are React islands (`client:load`).

## Design Tokens

- Brand (ink): `#222225` (`--color-brand`, app-local `@theme` in `src/styles/global.css`)
- Accent (hot pink): `#ff00b4` (`--color-accent`, app-local)
- Display font: `'Passion One', cursive` (`--font-display`); body font: `'Muli', ui-sans-serif, system-ui, sans-serif` (`--font-sans`) — loaded from Google Fonts in the page head
- Shared primary scale (50–700) comes from `packages/ui` `tokens.css` — the app does not redeclare `--color-primary-*`
- Background: `#f9fafb` (Gray 50), Navbar/Footer background: `#ffffff` (White)
- Class-based dark mode: toggling flips `.dark` on `<html>` (`@custom-variant dark`)

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Vista", a
"Home" link, and a dark-mode toggle button. The navbar shell SHALL be static
`.astro` markup; the toggle SHALL be a React island (`client:load`).

#### Scenario: Navbar content

- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Vista" and a "Home" link pointing to `/`
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle label SHALL reflect the current mode ("Dark mode" / "Light mode")
- **AND** the toggle SHALL remove the `.dark` class from the document root when unmounted

### Requirement: Error section with scenic background

The system SHALL render a full-bleed error section with a seeded placeholder
background image (`picsum.photos`, decorative `alt=""`), a dark overlay, and a
translucent white card containing a large display-font "404" heading, an
"Oops! Page Not Found" subheading, a search form, social icon links, and a
"Back to homepage" link to `/`. The section SHALL be static `.astro` markup
except for the search form island.

#### Scenario: Error content

- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404" in the display font and a level-2 heading "Oops! Page Not Found"
- **AND** it SHALL show a background image whose `src` points at `picsum.photos` with an empty `alt` (decorative)
- **AND** it SHALL show social icon links with accessible names (Facebook, X, Pinterest, YouTube)
- **AND** it SHALL show a "Back to homepage" link with `href="/"`

### Requirement: Search demo

The system SHALL render a search form (`role="search"`) with a labelled
text input and a "Search" submit button. Submitting SHALL NOT navigate away
from the page and SHALL keep the typed query. The form SHALL be a React
island (`client:load`) — preventing navigation is behaviour, not markup.

#### Scenario: Submit does not navigate

- **GIVEN** the page is rendered
- **WHEN** the user types a query and submits the form
- **THEN** the browser SHALL stay on the page (no navigation)
- **AND** the input SHALL retain the typed value

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links. The footer SHALL be static `.astro` markup.

#### Scenario: Footer content

- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Vista" and the tagline "A scenic view is waiting — let's get you back home."
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a document title
"Vista — Error Page Template".

#### Scenario: Full page render

- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in a `<header>` banner landmark, the error section in the `<main>` landmark, and the footer in the `<footer>` contentinfo landmark
- **AND** the document title SHALL be "Vista — Error Page Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer. The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/vista/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **WHEN** every non-test file under `apps/vista/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build output verification

Because `.astro` files are excluded from the coverage tool, the static page
SHALL be verified by a build-output test asserting the exported `dist/index.html`
contains the required sections, plus a clean `npx astro check`.

#### Scenario: Static HTML carries the page

- **WHEN** `npm run build` has produced `dist/index.html`
- **THEN** the HTML SHALL contain the "404" heading, "Oops! Page Not Found", the background image, the search form, the social icon links, the "Home" and "Back to homepage" links, the footer social links and the Component Dock link
- **AND** it SHALL ship the React islands for the dark-mode toggle and the search form

## Verification checklist

- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navbar — site name "Vista", "Home" link to `/`, dark-mode toggle button
- [x] Dark mode toggle — `.dark` flips on `<html>`, label reflects mode, cleaned up on unmount
- [x] Error section — display-font "404", "Oops! Page Not Found", decorative picsum background, social icon links with accessible names, "Back to homepage" link to `/`
- [x] Search demo — labelled input + submit button, submit does not navigate, value retained
- [x] Footer — site name, tagline, GitHub/X/LinkedIn links, Component Dock link
- [x] Page composition — banner/main/contentinfo landmarks and document title "Vista — Error Page Template"
- [x] Static shell in the build output — `dist/index.html` contains all sections and both islands ship
