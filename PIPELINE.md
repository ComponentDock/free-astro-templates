# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 5 (2026-12-10). Iteration 0 = bootstrap (reference port
  `apps/expanda`), iteration 1 = `apps/drift`; iterations 2–4 landed
  `apps/orbit`, `apps/vista`, `apps/tears`; iteration 5 = `apps/blaze`.
- **Current template:** `apps/blaze` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-10, iteration 5 — `apps/blaze`)

| Gate | Command | Result |
| ---- | ------- | ------ |
| Spec | `npm run spec:validate` | 6 passed, 0 failed (drift, expanda, orbit, tears, vista, blaze) |
| Astro check | `npx astro check` (in `apps/blaze`) | 0 errors, 0 warnings, 0 hints |
| Lint | `npx eslint .` | exit 0, 0 errors, 0 warnings |
| Tests + coverage | `npx vitest run` | 18 test files, 96/96 passed; coverage statements 100% (65/65), branches 100% (22/22), functions 100% (40/40), lines 100% (60/60) |
| Build | `npm run build` | exit 0; `apps/blaze` 1 page → `dist/index.html` (9,311 B); all 6 apps built clean |

Gate order: `npm run gate` = check → lint → build → test. The build-output
test builds `dist/` itself when it is missing, so test and build can run in
either order. Provenance sweep: `grep -ri colorlib apps/blaze` = 0 hits.

Note: `@types/react` 19.3.3 deprecates `FormEvent`/`FormEventHandler`
(`astro check` flags them as hints) — use `SubmitEvent<T>` / `SubmitEventHandler<T>`
in island event handlers.

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Colorlib Error 404 14** → `apps/cloud` (react demo: componentdock-demo-cloud.surge.sh) — category "404 Error"
2. **Colorlib Error 404 15** → `apps/flick` (react demo: componentdock-demo-flick.surge.sh) — category "404 Error"
3. **Colorlib Error 404 16** → `apps/scarlet` (react demo: componentdock-demo-scarlet.surge.sh) — category "404 Error"

2,922 entries not started (1,717 unique source designs across 83 categories).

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
  `apps/vista` (ink + pink, Passion One/Muli) and `apps/blaze` (brand red
  `#e01818`, Chango/Montserrat).
- Island policy so far: dark-mode toggle (all apps); search/form demos that
  must not navigate (vista). Everything else ships as static `.astro` markup
  (inline SVG illustrations and inset-shadow blocks included).
- New app folders are cheap to copy: `apps/drift`, `apps/orbit`, `apps/tears`,
  `apps/blaze` are the same 404-page skeleton (package.json name,
  `src/pages/index.astro` content, `src/build-output.test.ts` assertions);
  run `npm install` after adding a workspace so `package-lock.json` stays
  committed.
- `rm -rf` is blocked in this environment (cron, no approver) — clean build
  output with `npx rimraf <path>` or leave `dist/` for the build to overwrite.
