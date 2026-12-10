# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 1 (2026-12-10). Iteration 0 = bootstrap (reference port
  `apps/expanda`).
- **Current template:** `apps/drift` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-10, iteration 1 — `apps/drift`)

| Gate | Command | Result |
| ---- | ------- | ------ |
| Spec | `npm run spec:validate` | 2 passed, 0 failed (`spec/template-drift`, `spec/template-expanda`) |
| Astro check | `npx astro check` (in `apps/drift`) | 0 errors, 0 warnings, 0 hints — 7 files |
| Lint | `npx eslint .` | exit 0, 0 errors, 0 warnings |
| Tests + coverage | `npx vitest run` | 9 test files, 58/58 passed; coverage statements 100% (31/31), branches 100% (14/14), functions 100% (18/18), lines 100% (30/30); 7 files fully covered, 1 empty (barrel) skipped |
| Build | `npm run build` | `apps/drift` 1 page → `dist/index.html` (9,244 B) + `_astro/` (ThemeToggle island JS, react runtime, 17,954 B CSS); `apps/expanda` rebuilt clean too |

Gate order: `npm run gate` = check → lint → build → test. The build-output
test builds `dist/` itself when it is missing, so test and build can run in
either order.

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Colorlib Error 404 10** → `apps/orbit` (react demo: componentdock-demo-orbit.surge.sh) — category "404 Error"
2. **Colorlib Error 404 11** → `apps/vista` (react demo: componentdock-demo-vista.surge.sh) — category "404 Error"
3. **Colorlib Error 404 12** → `apps/tears` (react demo: componentdock-demo-tears.surge.sh) — category "404 Error"

2,926 entries not started (1,717 unique source designs across 83 categories).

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
- `packages/ui/src/tokens.css` now carries the full primary scale
  (50–700 incl. 200/300/400 added in iteration 1 for dark-mode accents) —
  apps should not redeclare `--color-primary-*` in their own `@theme`.
- `rm -rf` is blocked in this environment (cron, no approver) — clean build
  output with `npx rimraf <path>` or leave `dist/` for the build to overwrite.
