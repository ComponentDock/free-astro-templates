# Conventions

Consistent patterns for structure, naming, `.astro` vs islands, assets, and
error handling. Binding rules (spec-first, TDD, gates, footer, provenance) are
summarised in `README.md` and `docs/verification.md`.

## File structure

- One template = one app folder: `apps/<template-name>/` (kebab-case, matches
  the template name; e.g. `apps/aurora`). Never two templates in one folder.
- **Templates get NEW, original names** — never reuse the ColorLib source
  name; reuse the React pipeline's assigned name 1:1.
- **New templates must NOT reference ColorLib anywhere in the app code**
  (source files, comments, data, CSS notes, READMEs). Provenance lives ONLY
  in `openspec/specs/template-<name>/`, `TEMPLATES.md`, `docs/` and the
  commit. No `colorlib.com` / `preview.colorlib.com` strings in `apps/*` —
  user-facing or not. Replace provenance comments with design-token notes.
- **Every template's footer MUST link `https://www.componentdock.com/`**
  branded **"Component Dock"**. This replaces any external/attribution links
  in the footer.
- **Always run `npm install` at the repo root after adding a workspace** so
  `package-lock.json` registers it — commit the lockfile.
- Never pin an exact React version; declare `"react": "^19"` / `"react-dom":
"^19"` so the monorepo hoists a single copy (two copies render a blank
  page that still returns HTTP 200). Verify with
  `find apps -maxdepth 3 -type d -name react -path '*node_modules*'`.
- App source layout:
  - `src/pages/index.astro` — the page (head, static shell, island mounts)
  - `src/components/*.astro` — static sections
  - `src/components/*.tsx` — React islands (+ colocated `*.test.tsx`)
  - `src/styles/global.css` — Tailwind entry, `@theme` tokens, `@source`
    registrations
  - `src/test/setup.ts` — jest-dom import (types for `astro check`)
  - `src/build-output.test.ts` — asserts the exported `dist/` HTML
  - `astro.config.mjs` — `output: 'static'`, `react()` integration,
    `@tailwindcss/vite` plugin
- Shared UI lives in `packages/ui/src/`:
  - `tokens.css` — shared `@theme` tokens (imported by every app's
    `global.css` after `@import 'tailwindcss'`)
  - `cn.ts` + React components (`Button`, `ButtonLink`, `Badge`, `Card`) —
    **for islands only**; static `.astro` pages render markup directly
  - `index.ts` — the public barrel
- Specs: `openspec/specs/template-<name>/spec.md`.
- Docs: `docs/` (replication, conventions, verification).

## `.astro` pages vs React islands

- **Default is `.astro`.** Astro ships zero JavaScript; a static page should
  ship zero JavaScript.
- **Add a React island only when the design needs behaviour**:
  - mobile nav toggle / hamburger menus
  - carousels, sliders, marquees with controls
  - tabs, filters, accordions, toggles
  - form validation demos, live search, copy-to-clipboard
- **Never island static content** — headings, copy, cards, footers, pricing
  tables with no interaction are `.astro` markup.
- Island mounting: `client:load` for above-the-fold interactive UI (nav,
  accordion), `client:visible`/`client:idle` for below-the-fold widgets,
  `client:media` where a breakpoint gates the behaviour. Never `client:only`
  unless the component genuinely cannot render on the server (it forfeits the
  static HTML the build-output test asserts).
- The island owns only the interactive subtree; the page shell (header,
  footer, layout) stays in `.astro`.

## Naming

| Thing              | Convention                | Example                            |
| ------------------ | ------------------------- | ---------------------------------- |
| Files/dirs         | kebab-case                | `apps/aurora`, `service-card.tsx`  |
| Astro components   | PascalCase `.astro`       | `Navbar.astro`                     |
| Islands            | PascalCase `.tsx`         | `HeroCarousel.tsx`                 |
| Functions/vars     | camelCase                 | `toggleSection`, `isOpen`          |
| Props interfaces   | `XxxProps`                | `AccordionSectionProps`            |
| Workspace packages | `@free-astro-templates/*` | `@free-astro-templates/aurora`     |
| Test files         | colocated `*.test.tsx`    | `HeroCarousel.test.tsx`            |
| Git commits        | conventional              | `feat:`, `fix:`, `test:`, `chore:` |

## Class and component patterns

- Tailwind CSS 4 only (no `tailwind.config.js`) — tokens in `@theme`.
- Class names: always through `cn()` from `packages/ui` in island code so
  variants and overrides compose predictably (variant maps typed
  `Record<Variant, string>`).
- When a class only exists in `packages/ui`, register the package as a
  Tailwind source in the app's `global.css` (`@source`), otherwise Tailwind
  4 never generates it (auto-detection stops at the app root).
- Keep class names used inside template literals complete (e.g.
  `tint="bg-indigo-50 text-indigo-600"`) — Tailwind scans source text and
  cannot see concatenated fragments like `` `bg-${color}-50` ``.
- Accessibility: semantic elements (`<button>`, `<nav>`, `<main>`), `aria-label`
  on icon-only controls, `aria-expanded` on toggles, `aria-hidden` on
  decorative icons, focus-visible rings on interactive elements. An icon
  inside a `<button>` must not make the button's accessible name ambiguous —
  wrap icon + label so the label is the name.
- Dark mode: class-based (`@custom-variant dark (&:where(.dark, .dark *))` in
  `global.css`); toggling flips `.dark` on `<html>`.

## Effects and derived state (islands)

- Render the value instead of writing it back from an effect: animation
  fallbacks derive the final value during render
  (`typeof IntersectionObserver === 'undefined' ? value : display`).
- Mount-time anchors (countdown targets): read the clock once in a lazy
  initializer — never `Date.now()`/`Math.random()` in the render body.
- Prop-driven resets: adjust during render with a previous-value guard instead
  of an effect on the prop.
- Clean up every listener/observer in the effect's return function.

## Error handling

- Forms: validate with typed schemas; show per-field errors; block submit
  until valid.
- Never use `any`; prefer typed error narrowing (`unknown` + type guard).
- Empty/loading/error states for every data-driven section.

## Testing conventions

- Vitest + Testing Library, jsdom, `globals: true` (RTL auto-cleanup), root
  `vitest.config.ts` — tests run from the repo root (`npm test`), not per app.
- Island tests query like a user: `getByRole`, `getByLabelText`, `getByText`;
  `user-event` for interactions. One `describe` per component; scenario-style
  `it` blocks mirroring the spec's Gherkin scenarios.
- Every app ships a `src/build-output.test.ts` (node environment) asserting
  the exported HTML contains the required sections and the Component Dock
  footer link; it builds `dist/` itself when missing.
- Coverage must stay 100% for everything in the coverage set (see
  `docs/verification.md`). If a line is genuinely untestable, prefer
  restructuring over exclusion.

## Git workflow

- Small atomic commits with conventional messages; no husky hooks in this
  repo — commits use `git -c core.hooksPath=/dev/null commit`, pushes use
  `git push --no-verify origin main`. Never force-push, never rewrite pushed
  history.
- `TEMPLATES.md` statuses: `[ ]` not started · `[~]` in progress · `[x]` done.
- `PIPELINE.md` records iteration state, last gate results and the backlog top.
