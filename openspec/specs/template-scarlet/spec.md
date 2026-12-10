# Template: Scarlet (404 Error Page — Photographic Red Overlay)

## Purpose

- Recreation of ColorLib "Colorlib Error 404 16" (`https://colorlib.com/wp/template/colorlib-error-404-16/`)
- Stack: Astro (static output, `output: 'static'`), React island only for the dark-mode toggle, Tailwind CSS 4 via `@tailwindcss/vite`, TypeScript (strict).
- Category: 404 Error
- **Source design:** ColorLib "Colorlib Error 404 16" — https://colorlib.com/wp/template/colorlib-error-404-16/
- **React reference implementation:** `apps/scarlet` in the `free-react-templates` repo (demo: `https://componentdock-demo-scarlet.surge.sh`) — ported section-for-section; navbar, full-bleed photographic error section and footer ship as static `.astro` markup, and only the dark-mode toggle is a React island (`client:load`).

## Design Tokens

- Brand: `#ff0024` (scarlet red) — overlay tint, "Go Home" button text (app-local `--color-brand` in `global.css` `@theme`)
- Shared `primary-600`/`primary-400` indigo scale for the shared Button (dark-mode accent)
- Background: `#ffffff` (White), Navbar/Footer background: `#ffffff` (White)
- Text Primary: `#111827` (Gray 900), Text Muted: `#6b7280` (Gray 500)
- Section: full-bleed seeded photo (`https://picsum.photos/seed/scarlet-404/1600/900`) dimmed by a `bg-brand/70` overlay; giant white "404" (Montserrat 900, uppercase, tracked)
- Font Family: Montserrat (display + body, app-local `--font-display`/`--font-sans`) via Google Fonts
- Class-based dark mode: toggling flips `.dark` on `<html>` (`@custom-variant dark`)

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Scarlet", a
"Home" link, and a dark-mode toggle button. The navbar shell SHALL be static
`.astro` markup; the toggle SHALL be a React island (`client:load`).

#### Scenario: Navbar content

- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Scarlet" and a "Home" link pointing to `/`
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle label SHALL reflect the current mode ("Dark mode" / "Light mode")
- **AND** the toggle SHALL remove the `.dark` class from the document root when unmounted

### Requirement: Error section with photographic background

The system SHALL render a full-bleed error section (min-height 65vh) with a
seeded photographic background dimmed by a brand-red overlay, a giant white
"404" heading, an apologetic subheading, a "Go Home" button-styled link to
`/`, a "Contact us" mailto link, and social icon links. The section SHALL be
static `.astro` markup; the background SHALL carry an accessible label.

#### Scenario: Photographic background

- **WHEN** the error section is displayed
- **THEN** it SHALL show the background layer with `role="img"` and an accessible label
- **AND** it SHALL apply the brand-red overlay above the photo

#### Scenario: Error content

- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404" and a level-2 heading "We are sorry, but the page you requested was not found"
- **AND** it SHALL show a "Go Home" link with `href="/"`
- **AND** it SHALL show a "Contact us" link with `href="mailto:hello@example.com"`

#### Scenario: Social links

- **WHEN** the error section is displayed
- **THEN** it SHALL show social icon links (GitHub, X, LinkedIn) with accessible names, each opening in a new tab

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and the same social icon links. The footer SHALL be static `.astro` markup.

#### Scenario: Footer content

- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Scarlet" and the tagline "Even a lost page can glow — find your way back home."
- **AND** it SHALL show social icon links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a document title
"Scarlet — Error Page Template".

#### Scenario: Full page render

- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in a `<header>` banner landmark, the error section in the `<main>` landmark, and the footer in a `<footer>` contentinfo landmark
- **AND** the document title SHALL be "Scarlet — Error Page Template"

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
`apps/scarlet/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **WHEN** every non-test file under `apps/scarlet/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build output verification

Because `.astro` files are excluded from the coverage tool, the static page
SHALL be verified by a build-output test asserting the exported `dist/index.html`
contains the required sections, plus a clean `npx astro check`.

#### Scenario: Static HTML carries the page

- **WHEN** `npm run build` has produced `dist/index.html`
- **THEN** the HTML SHALL contain the background layer with its accessible label, the "404" heading, the apologetic subheading, the "Go Home" and "Contact us" links, the social icon links and the Component Dock link
- **AND** it SHALL ship the React island for the dark-mode toggle

## Verification checklist

- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navbar — site name "Scarlet", "Home" link to `/`, dark-mode toggle button
- [x] Dark mode toggle — `.dark` flips on `<html>`, label reflects mode, cleaned up on unmount
- [x] Error section — photographic background with accessible label + red overlay, level-1 "404", level-2 subheading, "Go Home" link to `/`, "Contact us" mailto link, social icon links
- [x] Footer — site name, tagline, social icon links, Component Dock link
- [x] Page composition — banner/main/contentinfo landmarks and document title "Scarlet — Error Page Template"
- [x] Static shell in the build output — `dist/index.html` contains all sections and the island ships
