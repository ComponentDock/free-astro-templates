# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 6 (2026-12-10). Iteration 0 = bootstrap (reference port
  `apps/expanda`), iteration 1 = `apps/drift`; iterations 2–4 landed
  `apps/orbit`, `apps/vista`, `apps/tears`; iteration 5 = `apps/blaze`;
  iteration 6 = `apps/cloud`.
- **Current template:** `apps/cloud` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-10, iteration 6 — `apps/cloud`)

| Gate | Command | Result |
| ---- | ------- | ------ |
| Spec | `npm run spec:validate` | 7 passed, 0 failed (drift, expanda, orbit, tears, vista, blaze, cloud) |
| Astro check | `npx astro check` (in `apps/cloud`) | 0 errors, 0 warnings, 0 hints |
| Lint | `npx eslint .` | exit 0, 0 errors, 0 warnings |
| Tests + coverage | `npx vitest run` | 20 test files, 105/105 passed; coverage statements 100% (73/73), branches 100% (24/24), functions 100% (45/45), lines 100% (67/67) |
| Build | `npm run build` | exit 0; `apps/cloud` 1 page → `dist/index.html` (13,840 B); all 7 apps built clean |

Gate order: `npm run gate` = check → lint → build → test. The build-output
test builds `dist/` itself when it is missing, so test and build can run in
either order. Provenance sweep: `grep -ri colorlib apps/cloud` = 0 hits.

Note: `@types/react` 19.3.3 deprecates `FormEvent`/`FormEventHandler`
(`astro check` flags them as hints) — use `SubmitEvent<T>` / `SubmitEventHandler<T>`
in island event handlers.

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Colorlib Error 404 15** → `apps/flick` (react demo: componentdock-demo-flick.surge.sh) — category "404 Error"
2. **Colorlib Error 404 16** → `apps/scarlet` (react demo: componentdock-demo-scarlet.surge.sh) — category "404 Error"
3. **Colorlib Error 404 17** → `apps/lagoon` (react demo: componentdock-demo-lagoon.surge.sh) — category "404 Error"

2,921 entries not started (1,717 unique source designs across 83 categories).

## Open decisions / blockers

- **Astro demo deploy target: UNDECIDED.** This repo carries no deployment
  config on purpose (no workflows, no Surge/CNAME/domain). Decide where the
  Astro demos should live before any deploy work is added.
- **`AGENTS.md` could not be created** — the runtime blocks writes to
  agent-instruction files (`AGENTS.md`) when no interactive user is present to
  approve them. The binding rules are therefore carried by `README.md`
  ("Binding rules") and `docs/replication.md`, `docs/conventions.md`,
  `docs/verification.md`. If a future run has approval, create `AGENTS.md`
  mirroring README's binding rules + the coverage-exclusion note.

## Notes for the next run

- Orient: `git pull --rebase origin main`, read this file, then claim the
  first `- [ ]` in `TEMPLATES.md` (commit the `[~]` mark early).
- Tests run from the repo root only (`npx vitest run`) — there are no
  per-workspace vitest configs; each app ships `src/build-output.test.ts`
  instead of page coverage (`.astro` files cannot be instrumented).
- `TEMPLATES.md` was generated once from the React reference repo
  (all entries `[ ]`, demo links labelled `react demo`). Do NOT re-run the
  generator — it resets every status mark.
- Primary port reference: `/root/free-react-templates/apps/<name>` (+ its
  spec under `openspec/specs/`); secondary: the live preview + screenshot.
- `packages/ui/src/tokens.css` carries the primary scale (50–700) — apps
  should not redeclare `--color-primary-*`. App-specific tokens (brand,
  accent, fonts) DO live in the app's `@theme` in `global.css` — see
  `apps/vista`, `apps/blaze` (red `#e01818`, Chango/Montserrat), `apps/cloud`
  (sky `#0ea5e9`, Baloo 2/Nunito Sans).
- Island policy so far: dark-mode toggle (all apps); search/form demos that
  must not navigate (vista). Everything else ships as static `.astro` markup
  — inline SVG illustrations, inset-shadow blocks, and repeated static
  sub-components as `.astro` files (`apps/cloud/src/components/SocialLinks.astro`,
  used by both the error section and the footer).
- New app folders are cheap to copy: `apps/drift`, `apps/orbit`, `apps/tears`,
  `apps/blaze`, `apps/cloud` are the same 404-page skeleton (package.json
  name, `src/pages/index.astro` content, `src/build-output.test.ts`
  assertions); run `npm install` after adding a workspace so
  `package-lock.json` stays committed.
- `rm -rf` is blocked in this environment (cron, no approver) — clean build
  output with `npx rimraf <path>` or leave `dist/` for the build to overwrite.
