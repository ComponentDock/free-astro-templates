# Template: Flick (404 Error Page — Twinkling Spark)

## Purpose

- Recreation of ColorLib "Colorlib Error 404 15" (`https://colorlib.com/wp/template/colorlib-error-404-15/`)
- Stack: Astro (static output, `output: 'static'`), React island only for the dark-mode toggle, Tailwind CSS 4 via `@tailwindcss/vite`, TypeScript (strict).
- Category: 404 Error
- **Source design:** ColorLib "Colorlib Error 404 15" — https://colorlib.com/wp/template/colorlib-error-404-15/
- **React reference implementation:** `apps/flick` in the `free-react-templates` repo (demo: `https://componentdock-demo-flick.surge.sh`) — ported section-for-section; navbar, error section (twinkling spark illustration) and footer ship as static `.astro` markup, and only the dark-mode toggle is a React island (`client:load`).

## Design Tokens

- Brand: `#8b5cf6` (Violet 500) — link/hover color (app-local `--color-brand` in `global.css` `@theme`)
- Shared `primary-600`/`primary-400` indigo scale for the shared Button (dark-mode accent)
- Background: `#f5f3ff` (Violet 50), Navbar/Footer background: `#ffffff` (White)
- Text Primary: `#111827` (Gray 900), Text Muted: `#6b7280` (Gray 500)
- Illustration palette: spark body `#8b5cf6`/`#a78bfa` (Violet 400), satellites `#c4b5fd` (Violet 300), "404" heading `#8b5cf6` (Violet 500)
- Animation: `flicker` keyframes (opacity/scale twinkle, 2.4s ease-in-out infinite) on the spark illustration — pure CSS, no JavaScript
- Font Family: Fredoka (display, app-local `--font-display`) + Nunito Sans (body, app-local `--font-sans`) via Google Fonts
- Class-based dark mode: toggling flips `.dark` on `<html>` (`@custom-variant dark`)

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Flick", a
"Home" link, and a dark-mode toggle button. The navbar shell SHALL be static
`.astro` markup; the toggle SHALL be a React island (`client:load`).

#### Scenario: Navbar content

- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Flick" and a "Home" link pointing to `/`
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle label SHALL reflect the current mode ("Dark mode" / "Light mode")
- **AND** the toggle SHALL remove the `.dark` class from the document root when unmounted

### Requirement: Error section with spark illustration

The system SHALL render a centered error section with a twinkling spark
illustration, a large "404" heading, a "Page not found" subheading, an
explanatory message, a "Back to home" button-styled link to `/`, and social
icon links. The section SHALL be static `.astro` markup (the twinkle is a CSS
keyframe animation, the icons are inline SVGs — no JavaScript); the
illustration SHALL carry an accessible label.

#### Scenario: Spark illustration

- **WHEN** the error section is displayed
- **THEN** it SHALL show a spark illustration with `role="img"` and an accessible label
- **AND** the illustration SHALL animate with the `flicker` CSS keyframes

#### Scenario: Error content

- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404" and a level-2 heading "Page not found"
- **AND** it SHALL show the explanatory message ending with "Don't worry — even a flicker can light the way home."
- **AND** it SHALL show a "Back to home" link with `href="/"` styled as a button

#### Scenario: Social links

- **WHEN** the error section is displayed
- **THEN** it SHALL show social icon links (GitHub, X, LinkedIn) with accessible names, each opening in a new tab

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and the same social icon links. The footer SHALL be static `.astro` markup.

#### Scenario: Footer content

- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Flick" and the tagline "Don't let a wrong turn dim your spark — find your way back home."
- **AND** it SHALL show social icon links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a document title
"Flick — Error Page Template".

#### Scenario: Full page render

- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in a `<header>` banner landmark, the error section in the `<main>` landmark, and the footer in a `<footer>` contentinfo landmark
- **AND** the document title SHALL be "Flick — Error Page Template"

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
`apps/flick/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **WHEN** every non-test file under `apps/flick/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build output verification

Because `.astro` files are excluded from the coverage tool, the static page
SHALL be verified by a build-output test asserting the exported `dist/index.html`
contains the required sections, plus a clean `npx astro check`.

#### Scenario: Static HTML carries the page

- **WHEN** `npm run build` has produced `dist/index.html`
- **THEN** the HTML SHALL contain the spark illustration with its accessible label, the "404" heading, "Page not found", the explanatory message, the "Home" and "Back to home" links, the social icon links and the Component Dock link
- **AND** it SHALL ship the React island for the dark-mode toggle

## Verification checklist

- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navbar — site name "Flick", "Home" link to `/`, dark-mode toggle button
- [x] Dark mode toggle — `.dark` flips on `<html>`, label reflects mode, cleaned up on unmount
- [x] Error section — spark SVG with accessible label + flicker animation, level-1 "404", level-2 "Page not found", explanatory message, "Back to home" link to `/`, social icon links
- [x] Footer — site name, tagline, social icon links, Component Dock link
- [x] Page composition — banner/main/contentinfo landmarks and document title "Flick — Error Page Template"
- [x] Static shell in the build output — `dist/index.html` contains all sections and the island ships
