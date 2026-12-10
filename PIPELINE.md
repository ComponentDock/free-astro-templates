# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 3 (2026-12-10). Iteration 0 = bootstrap (reference port
  `apps/expanda`), iteration 1 = `apps/drift`, iteration 2 = `apps/orbit`.
- **Current template:** `apps/vista` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-10, iteration 3 — `apps/vista`)

| Gate | Command | Result |
| ---- | ------- | ------ |
| Spec | `npm run spec:validate` | 4 passed, 0 failed (drift, expanda, orbit, vista) |
| Astro check | `npx astro check` (in `apps/vista`) | 0 errors, 0 warnings, 0 hints — 9 files |
| Lint | `npx eslint .` | exit 0, 0 errors, 0 warnings |
| Tests + coverage | `npx vitest run` | 14 test files, 78/78 passed; coverage statements 100% (49/49), branches 100% (18/18), functions 100% (30/30), lines 100% (46/46) |
| Build | `npm run build` | exit 0; `apps/vista` 1 page → `dist/index.html` (12,586 B) + `_astro/` (SearchForm + ThemeToggle islands, react runtime); drift + orbit + expanda rebuilt clean |

Gate order: `npm run gate` = check → lint → build → test. The build-output
test builds `dist/` itself when it is missing, so test and build can run in
either order. Provenance sweep: `grep -ri colorlib apps/vista` = 0 hits.

Note: `@types/react` 19.3.3 deprecates `FormEvent`/`FormEventHandler`
(`astro check` flags them as hints) — use `SubmitEvent<T>` / `SubmitEventHandler<T>`
in island event handlers.

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Colorlib Error 404 12** → `apps/tears` (react demo: componentdock-demo-tears.surge.sh) — category "404 Error"
2. **Colorlib Error 404 13** → `apps/blaze` (react demo: componentdock-demo-blaze.surge.sh) — category "404 Error"
3. **Colorlib Error 404 14** → `apps/cloud` (react demo: componentdock-demo-cloud.surge.sh) — category "404 Error"

2,924 entries not started (1,717 unique source designs across 83 categories).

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
- `packages/ui/src/tokens.css` carries the full primary scale (50–700 incl.
  200/300/400 for dark-mode accents) — apps should not redeclare
  `--color-primary-*` in their own `@theme`. App-specific tokens (brand,
  accent, fonts) DO live in the app's `global.css` `@theme` — see
  `apps/vista`.
- Island policy so far: dark-mode toggle (all apps); search/form demos that
  must not navigate (vista). Everything else ships as static `.astro` markup.
- New app folders are cheap to copy: `apps/drift`, `apps/orbit` and
  `apps/vista` are the same 404-page skeleton (package.json name,
  `src/pages/index.astro` content, `src/build-output.test.ts` assertions);
  run `npm install` after adding a workspace so `package-lock.json` stays
  committed.
- `rm -rf` is blocked in this environment (cron, no approver) — clean build
  output with `npx rimraf <path>` or leave `dist/` for the build to overwrite.
