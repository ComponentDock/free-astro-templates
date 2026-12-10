# Template: Blaze (404 Error Page — Bold Exclamation)

## Purpose

- Recreation of ColorLib "Colorlib Error 404 13" (`https://colorlib.com/wp/template/colorlib-error-404-13/`, rendered reference: `https://colorlib.com/etc/404/colorlib-error-404-13/`)
- Stack: Astro (static output, `output: 'static'`), React island only for the dark-mode toggle, Tailwind CSS 4 via `@tailwindcss/vite`, TypeScript (strict).
- Category: 404 Error
- **Source design:** ColorLib "Colorlib Error 404 13" — https://colorlib.com/wp/template/colorlib-error-404-13/
- **React reference implementation:** `apps/blaze` in the `free-react-templates` repo (demo: `https://componentdock-demo-blaze.surge.sh`) — ported section-for-section; navbar, error section (red exclamation block + "Error 404" headline) and footer ship as static `.astro` markup, and only the dark-mode toggle is a React island (`client:load`).

## Design Tokens

- Brand: `#e01818` (red) — exclamation block background, link/hover color (app-local `--color-brand` in `global.css` `@theme`)
- Shared `primary-600`/`primary-400` indigo scale for the shared Button (dark-mode accent)
- Background: `#f9fafb` (Gray 50), Navbar/Footer background: `#ffffff` (White)
- Text Primary: `#111827` (Gray 900), Text Muted: `#6b7280` (Gray 500)
- Illustration: 170×170px rounded square (radius 7px) with a double inset ring (`inset 0 0 0 10px #e01818`, `inset 0 0 0 20px #fff`) and a giant white "!"
- Font Family: Montserrat (body, app-local `--font-sans`) + Chango (display, app-local `--font-display`) via Google Fonts
- Class-based dark mode: toggling flips `.dark` on `<html>` (`@custom-variant dark`)

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Blaze", a
"Home" link, and a dark-mode toggle button. The navbar shell SHALL be static
`.astro` markup; the toggle SHALL be a React island (`client:load`).

#### Scenario: Navbar content

- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Blaze" and a "Home" link pointing to `/`
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle label SHALL reflect the current mode ("Dark mode" / "Light mode")
- **AND** the toggle SHALL remove the `.dark` class from the document root when unmounted

### Requirement: Error section with bold notification

The system SHALL render an error section with a red exclamation illustration,
a bold uppercase "Error 404" headline, an explanatory message, and a "Back to
homepage" link pointing to `/`. The illustration block SHALL be static
`.astro` markup (a rounded block with inset rings and a display-font "!" needs
no JavaScript), and it SHALL carry an accessible label.

#### Scenario: Exclamation illustration

- **WHEN** the error section is displayed
- **THEN** it SHALL show the exclamation block with `role="img"` and an accessible label
- **AND** the block SHALL be a rounded square with the brand-red double-ring effect and a white "!"

#### Scenario: Error content

- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading matching "Error 404"
- **AND** it SHALL show the explanatory message "The page you are looking for might have been removed had its name changed or is temporarily unavailable."
- **AND** it SHALL show a "Back to homepage" link with `href="/"`

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links. The footer SHALL be static `.astro` markup.

#### Scenario: Footer content

- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Blaze" and the tagline "Don't get lost — blaze a trail back to where you belong."
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a document title
"Blaze — Error Page Template".

#### Scenario: Full page render

- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in a `<header>` banner landmark, the error section in the `<main>` landmark, and the footer in a `<footer>` contentinfo landmark
- **AND** the document title SHALL be "Blaze — Error Page Template"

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
`apps/blaze/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **WHEN** every non-test file under `apps/blaze/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build output verification

Because `.astro` files are excluded from the coverage tool, the static page
SHALL be verified by a build-output test asserting the exported `dist/index.html`
contains the required sections, plus a clean `npx astro check`.

#### Scenario: Static HTML carries the page

- **WHEN** `npm run build` has produced `dist/index.html`
- **THEN** the HTML SHALL contain the exclamation illustration with its accessible label, the "Error 404" heading, the explanatory message, the "Home" and "Back to homepage" links, the footer social links and the Component Dock link
- **AND** it SHALL ship the React island for the dark-mode toggle

## Verification checklist

- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navbar — site name "Blaze", "Home" link to `/`, dark-mode toggle button
- [x] Dark mode toggle — `.dark` flips on `<html>`, label reflects mode, cleaned up on unmount
- [x] Error section — exclamation block with accessible label, level-1 "Error 404", explanatory message, "Back to homepage" link to `/`
- [x] Footer — site name, tagline, GitHub/X/LinkedIn links, Component Dock link
- [x] Page composition — banner/main/contentinfo landmarks and document title "Blaze — Error Page Template"
- [x] Static shell in the build output — `dist/index.html` contains all sections and the island ships
