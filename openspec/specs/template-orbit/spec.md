# Template: Orbit (404 Error Page — Space Theme)

## Purpose

- Recreation of ColorLib "Colorlib Error 404 10" (`https://colorlib.com/wp/template/colorlib-error-404-10/`, preview URL: `https://preview.colorlib.com/theme/colorlib-error-404-10/`)
- Stack: Astro (static output, `output: 'static'`), React island only for the dark-mode toggle, Tailwind CSS 4 via `@tailwindcss/vite`, TypeScript (strict).
- Category: 404 Error
- **Source design:** ColorLib "Colorlib Error 404 10" — https://colorlib.com/wp/template/colorlib-error-404-10/
- **React reference implementation:** `apps/orbit` in the `free-react-templates` repo (demo: `https://componentdock-demo-orbit.surge.sh`) — ported section-for-section; the navbar, error section (with the space illustration) and footer ship as static `.astro` markup, and only the dark-mode toggle is a React island (`client:load`).

## Design Tokens

- Brand Primary: `#4f46e5` (Indigo 600, `primary-600`) with `#818cf8` (Indigo 400, `primary-400`) as the dark-mode accent (shared `tokens.css` scale)
- Background: `#f9fafb` (Gray 50), Navbar/Footer background: `#ffffff` (White)
- Text Primary: `#111827` (Gray 900), Text Muted: `#6b7280` (Gray 500)
- Illustration palette: `primary-100/200/300/400/500` fills and strokes with dark-mode variants (`primary-900`, `primary-900/60`, `primary-700`)
- Font Family: Inter, sans-serif (shared `tokens.css`)
- Class-based dark mode: toggling flips `.dark` on `<html>` (`@custom-variant dark`)

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Orbit", a
"Home" link, and a dark-mode toggle button. The navbar shell SHALL be static
`.astro` markup; the toggle SHALL be a React island (`client:load`).

#### Scenario: Navbar content

- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Orbit" and a "Home" link pointing to `/`
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle label SHALL reflect the current mode ("Dark mode" / "Light mode")
- **AND** the toggle SHALL remove the `.dark` class from the document root when unmounted

### Requirement: Error section with space illustration

The system SHALL render a centered error section with a space-themed
illustration (rocket in orbit — inline SVG with an accessible label), a large
"404" heading, a "Page not found" subheading, a short explanatory message, and
a "Back to home" link styled as a button that links to `/`. The section SHALL
be static `.astro` markup (a plain link and an inline SVG need no JavaScript).

#### Scenario: Error content

- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404" and a level-2 heading "Page not found"
- **AND** it SHALL show the explanatory message "The page you are looking for might have been moved or no longer exists."
- **AND** it SHALL show a space-themed SVG illustration with `role="img"` and an accessible label
- **AND** it SHALL show a "Back to home" link with `href="/"`

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links. The footer SHALL be static `.astro` markup.

#### Scenario: Footer content

- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Orbit" and the tagline "You're lost in orbit — let's get you back to Earth."
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a document title
"Orbit — Error Page Template".

#### Scenario: Full page render

- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in a `<header>` banner landmark, the error section in the `<main>` landmark, and the footer in the `<footer>` contentinfo landmark
- **AND** the document title SHALL be "Orbit — Error Page Template"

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
`apps/orbit/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **WHEN** every non-test file under `apps/orbit/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: Build output verification

Because `.astro` files are excluded from the coverage tool, the static page
SHALL be verified by a build-output test asserting the exported `dist/index.html`
contains the required sections, plus a clean `npx astro check`.

#### Scenario: Static HTML carries the page

- **WHEN** `npm run build` has produced `dist/index.html`
- **THEN** the HTML SHALL contain the "404" heading, "Page not found", the explanatory message, the space illustration, the "Home" and "Back to home" links, the footer social links and the Component Dock link
- **AND** it SHALL ship the React island for the dark-mode toggle

## Verification checklist

- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navbar — site name "Orbit", "Home" link to `/`, dark-mode toggle button
- [x] Dark mode toggle — `.dark` flips on `<html>`, label reflects mode, cleaned up on unmount
- [x] Error section — space SVG illustration with accessible label, level-1 "404", level-2 "Page not found", explanatory message, "Back to home" link to `/`
- [x] Footer — site name, tagline, GitHub/X/LinkedIn links, Component Dock link
- [x] Page composition — banner/main/contentinfo landmarks and document title "Orbit — Error Page Template"
- [x] Static shell in the build output — `dist/index.html` contains all sections and the island ships
