# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 7 (2026-12-10). Iteration 0 = bootstrap (reference port
  `apps/expanda`), iteration 1 = `apps/drift`; iterations 2–4 landed
  `apps/orbit`, `apps/vista`, `apps/tears`; iteration 5 = `apps/blaze`;
  iteration 6 = `apps/cloud`; iteration 7 = `apps/flick`.
- **Current template:** `apps/flick` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-10, iteration 7 — `apps/flick`)

| Gate | Command | Result |
| ---- | ------- | ------ |
| Spec | `npm run spec:validate` | 8 passed, 0 failed (drift, expanda, orbit, tears, vista, blaze, cloud, flick) |
| Astro check | `npx astro check` (in `apps/flick`) | 0 errors, 0 warnings, 0 hints |
| Lint | `npx eslint .` | exit 0, 0 errors, 0 warnings |
| Tests + coverage | `npx vitest run` | 22 test files, 114/114 passed; coverage statements 100% (81/81), branches 100% (26/26), functions 100% (50/50), lines 100% (74/74) |
| Build | `npm run build` | exit 0; `apps/flick` 1 page → `dist/index.html` (14,195 B); all 8 apps built clean |

Gate order: `npm run gate` = check → lint → build → test. The build-output
test builds `dist/` itself when it is missing, so test and build can run in
either order. Provenance sweep: `grep -ri colorlib apps/flick` = 0 hits.

Note: `@types/react` 19.3.3 deprecates `FormEvent`/`FormEventHandler`
(`astro check` flags them as hints) — use `SubmitEvent<T>` / `SubmitEventHandler<T>`
in island event handlers.

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Colorlib Error 404 16** → `apps/scarlet` (react demo: componentdock-demo-scarlet.surge.sh) — category "404 Error"
2. **Colorlib Error 404 17** → `apps/lagoon` (react demo: componentdock-demo-lagoon.surge.sh) — category "404 Error"
3. **Colorlib Error 404 18** → `apps/cove` (react demo: componentdock-demo-cove.surge.sh) — category "404 Error"

2,920 entries not started (1,717 unique source designs across 83 categories).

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
  (sky `#0ea5e9`, Baloo 2/Nunito Sans), `apps/flick` (violet `#8b5cf6`,
  Fredoka/Nunito Sans).
- Island policy so far: dark-mode toggle (all apps); search/form demos that
  must not navigate (vista). Everything else ships as static `.astro` markup
  — inline SVG illustrations, CSS-only animations (`@keyframes` in the app's
  `global.css`, see `apps/flick`), inset-shadow blocks, and repeated static
  sub-components as `.astro` files (`SocialLinks.astro` in cloud/flick).
- New app folders are cheap to copy: drift/orbit/tears/blaze/cloud/flick are
  the same 404-page skeleton (package.json name, `src/pages/index.astro`
  content, `src/build-output.test.ts` assertions); run `npm install` after
  adding a workspace so `package-lock.json` stays committed.
- `rm -rf` is blocked in this environment (cron, no approver) — clean build
  output with `npx rimraf <path>` or leave `dist/` for the build to overwrite.
