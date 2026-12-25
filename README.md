# free-astro-templates

**Astro recreation pipeline for ComponentDock's free template catalog** — every
ColorLib design in `TEMPLATES.md` rebuilt as a static Astro site under a new,
original name, one app per template in `apps/`.

This is the Astro twin of the React pipeline (`free-react-templates`, "TPW")
and the Next.js twin; all three reuse the same assigned template names, so
`apps/<name>` maps to the same design across repos.

## Stack

- **Astro** (current major) — `output: 'static'`, no server adapter; `astro build` emits `dist/`
- **Tailwind CSS 4** via `@tailwindcss/vite` (CSS-first `@theme` tokens, no config file)
- **TypeScript** (strict) — `tsconfig.base.json`
- **React islands** (`@astrojs/react`, `client:load`/`client:minimal`) only where the design needs behaviour
- **Vitest + Testing Library** — 100% coverage on shared packages and island code
- **ESLint** (flat config) + **Prettier**
- **npm workspaces** — `apps/*`, `packages/*`; `package-lock.json` is committed

## Status

<!-- status:start -->

- Checklist entries: 2928 · Done: 416 · In progress: 0 · Not started: 2512

<!-- status:end -->

Legend: `[ ]` not started · `[~]` in progress · `[x]` done (see `TEMPLATES.md`).

> Reference port: `apps/expanda` (source design "Accordion 05") is the working
> example to copy — spec, island tests, build-output test, all four gates.

## Layout

```
apps/<template-name>/        one template per folder
  src/pages/*.astro          routes (static shell, island mounts)
  src/components/*.astro     static sections
  src/components/*.tsx       React islands (+ *.test.tsx)
  src/styles/global.css      Tailwind entry + @theme + @source
  src/build-output.test.ts   asserts the exported dist/ HTML
packages/ui/                 shared tokens (tokens.css) + island components (cn, Badge, Button, ButtonLink, Card)
openspec/specs/template-*    the spec for each template (spec-first)
docs/                        replication, conventions, verification
PIPELINE.md                  run state, last gates, backlog top, open decisions
```

## Commands

```bash
npm install          # root — always, after adding a workspace
npm run check        # astro check (+ tsc for packages) per workspace
npm run lint         # eslint .
npm test             # vitest run with coverage (100% thresholds)
npm run build        # astro build per app → dist/
npm run gate         # check → lint → build → test
npm run spec:validate  # openspec validate --specs
npm run readme:status  # refresh the status block above from TEMPLATES.md
```

## Binding rules (summary — read `docs/` before working here)

1. **Spec-first** — no implementation without `openspec/specs/template-<name>/spec.md`.
2. **TDD** — tests before implementation; never disable, skip or delete a test.
3. **Four gates before every push** — `npx astro check` clean · `npx eslint .`
   0 errors · `npx vitest run` all pass with coverage thresholds met ·
   `npm run build` produces `dist/` (details in `docs/verification.md`).
4. **One app per template, new name** — reuse the React pipeline's assigned
   names 1:1; never reuse the ColorLib source name; never two templates in one folder.
5. **Footer MUST link `https://www.componentdock.com/` branded "Component Dock".**
6. **No `colorlib` string anywhere inside `apps/*`** (comments included) —
   provenance lives only in specs, `TEMPLATES.md`, `docs/` and commit text.
7. **`.astro` first, islands only for behaviour** (nav toggles, carousels,
   tabs/filters, accordions, form validation) — never island static content.
8. **Never copy assets** — picsum.photos seeded placeholders, Google Fonts,
   lucide-react / inline SVG.
9. **No deployment config** — the Astro demos' deploy target is an open
   decision (tracked in `PIPELINE.md`).

## Docs

- `docs/replication.md` — how to port a template faithfully (React reference → Astro)
- `docs/conventions.md` — structure, naming, `.astro` vs islands, assets, testing
- `docs/verification.md` — the gates, coverage semantics, build-output test contract
