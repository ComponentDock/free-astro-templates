# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 0 — BOOTSTRAP (2026-12-10). First push creates `main`.
- **Current template:** none — bootstrap complete; the reference port
  `apps/expanda` is done and marked `[x]` in `TEMPLATES.md`.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-10, bootstrap)

| Gate | Command | Result |
| ---- | ------- | ------ |
| Astro check | `npx astro check` (in `apps/expanda`) | 0 errors, 0 warnings, 0 hints — 7 files |
| Lint | `npx eslint .` | 0 errors, 0 warnings (exit 0, no output) |
| Tests + coverage | `npx vitest run` | 7 test files, 49/49 passed; coverage statements 100% (23/23), branches 100% (12/12), functions 100% (13/13), lines 100% (23/23); 6 files fully covered, 1 empty (barrel) skipped |
| Build | `npm run build` | 1 page built → `apps/expanda/dist/index.html` (13,291 B) + `_astro/` assets |
| Spec | `npm run spec:validate` | 1 passed, 0 failed (`spec/template-expanda`) |

Gate order: `npm run gate` = check → lint → build → test. The build-output
test builds `dist/` itself when it is missing (verified: it did so during the
final vitest run), so test and build can run in either order.

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Colorlib Error 404 1** → `apps/drift` (react demo: componentdock-demo-drift.surge.sh) — category "404 Error"
2. **Colorlib Error 404 10** → `apps/orbit` (react demo: componentdock-demo-orbit.surge.sh) — category "404 Error"
3. **Colorlib Error 404 11** → `apps/vista` (react demo: componentdock-demo-vista.surge.sh) — category "404 Error"

2,927 entries not started (1,717 unique source designs across 83 categories).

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
