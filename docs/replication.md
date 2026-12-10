# Replication — building templates close to identical

How to recreate a ColorLib template faithfully as an Astro site. **Every
template implementation MUST follow this process** — the original (and the
finished React recreation of it) are the references, not the imagination.

## Reference sources (all self-serve, no manual steps)

For any template slug in `TEMPLATES.md`:

1. **The React recreation (PRIMARY)** — `/root/free-react-templates/apps/<name>`
   already implemented this design faithfully in React + Vite. Port it
   section-for-section: layout, copy, colors, fonts, responsive behaviour,
   interaction states. The spec for the same template is at
   `/root/free-react-templates/openspec/specs/template-<name>/spec.md` and its
   tests document the expected behaviour — port them too.
   Translation map:
   - Vite/React-router routes → `.astro` pages under `src/pages/` with plain
     `<a href>` links
   - `index.html` entry → `src/pages/index.astro` (head + shell)
   - static section components → `.astro` components under `src/components/`
   - interactive section components (state, handlers) → React islands
     (`.tsx` under `src/components/`, mounted with `client:load`/`client:minimal`)
   - `src/index.css` theme tokens → the app's `src/styles/global.css`
     (`@theme` block) + shared tokens from `packages/ui/tokens.css`
   - `import.meta.env` → Astro's `import.meta.env` (same syntax)
2. **Live preview DOM** — fetch and analyze:
   `https://preview.colorlib.com/theme/<slug>/`
   (e.g. Maze → https://preview.colorlib.com/theme/maze/)
   - This is the REAL rendered template: section order, headings, copy,
     buttons, forms, links. Parse it (curl + grep, or the browser for a visual).
3. **Screenshot** — already in `TEMPLATES.md` next to each item
   (`![preview](https://colorlib.com/wp/wp-content/uploads/sites/2/...jpg)`).
   Open it and describe the visual design (colors, layout, aesthetic) before
   writing any code.
4. **CSS tokens** — fetch the stylesheet(s) referenced by the preview HTML
   (usually `css/main.css`) and extract:
   - brand colors (`background: #...` on `.banner-area`, `.newsletter-area`, etc.)
   - font family (e.g. `font-family: "Poppins", sans-serif`)
   - button/link styling (radius, padding, hover)
   - section backgrounds (solid, gradient, image)

## Fidelity rules

- **Name it differently**: every recreation MUST get a NEW, original name that
  differs from the ColorLib source (folder `apps/<new-name>`). Reuse the React
  pipeline's assigned name 1:1 (ColorLib "Maze" → `apps/aurora`) so all three
  repos map to the same template. The mapping is recorded in the spec and the
  commit message: `apps/<new-name>` recreates
  `https://colorlib.com/wp/template/<slug>/`.
- **No `colorlib` string anywhere inside `apps/*`** — code, comments, CSS,
  markup, metadata, filenames. Provenance lives only in the spec,
  `TEMPLATES.md`, `docs/` and the commit/PR text.
- Match section structure + order 1:1 (e.g. hero → features → gallery →
  newsletter → footer).
- Match the **design tokens**: brand color(s), font, button shapes, spacing
  rhythm, dark/light treatment. Put the brand color in `@theme` and use it via
  Tailwind classes.
- Match **layout**: split heroes, column counts, grid patterns, breakpoints.
- **Never copy assets** (images, font files, icons, CSS files). Use:
  - placeholder images: `https://picsum.photos/seed/<template>-<n>/<w>/<h>`
    (deterministic per template)
  - Google Fonts via `<link>` in the page `<head>`
  - icons from `lucide-react` (islands/static JSX) or inline SVG
- Copy text is fine to paraphrase, but keep the same _kind_ of content
  (headline + subtext + CTA, card title + blurb + link, etc.).
- If the preview is unreachable, fall back to the screenshot (and the React
  reference, which is always available) as the sole reference and say so in
  the commit message.

## Workflow per template

1. Claim the first `- [ ]` in `TEMPLATES.md` and commit the `[~]` mark early.
2. Read the React reference app + spec + tests; fetch preview HTML + CSS if
   the design tokens there are ambiguous; view the screenshot.
3. Write `openspec/specs/template-<name>/spec.md` with the REAL section list,
   design tokens, scenarios, and the port decisions (`.astro` vs island).
4. TDD: tests (island tests + build-output test) → implementation → 100%
   coverage on island/shared code.
5. Run the four gates (`docs/verification.md`), then commit conventionally.
   The commit message must include: source template + slug, the React
   reference app, design tokens used, and what differs (renames, placeholder
   images, island vs static split).
