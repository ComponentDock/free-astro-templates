# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 22 (2026-12-11). Iteration 0 = bootstrap (reference port
  `apps/expanda`), iteration 1 = `apps/drift`; iterations 2–4 landed
  `apps/orbit`, `apps/vista`, `apps/tears`; iteration 5 = `apps/blaze`;
  iteration 6 = `apps/cloud`; iteration 7 = `apps/flick`;
  iteration 8 = `apps/scarlet`; iteration 9 = `apps/lagoon`;
  iteration 10 = `apps/cove`; iteration 11 = `apps/nova`;
  iteration 12 = `apps/sky`; iteration 13 = `apps/azure`;
  iteration 14 = `apps/slice`; iteration 15 = `apps/punch`;
  iteration 16 = `apps/query`; iteration 17 = `apps/glitch`;
  iteration 18 = `apps/pop`; iteration 19 = `apps/glow`;
  iteration 20 = `apps/diamond`; iteration 21 = `apps/furhaven`;
  iteration 22 = `apps/pawcare`.
- **Current template:** `apps/pawcare` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-11, iteration 22 — `apps/pawcare`)

| Gate | Command | Result |
| ---- | ------- | ------ |
| Spec | `npm run spec:validate` | 23 passed, 0 failed (drift, expanda, lagoon, orbit, tears, vista, blaze, cloud, flick, scarlet, cove, nova, sky, azure, slice, punch, query, glitch, pop, glow, diamond, furhaven, pawcare) |
| Astro check | `npx astro check` (in `apps/pawcare`) | 0 errors, 0 warnings, 0 hints (16 files) |
| Lint | `npx eslint .` | exit 0, 0 errors, 0 warnings (empty log) |
| Tests + coverage | `npx vitest run` | 52 test files, 260/260 passed; coverage statements 100% (201/201), branches 100% (56/56), functions 100% (125/125), lines 100% (179/179) |
| Build | `npm run build` | exit 0, 0 error lines; all 23 apps built; `apps/pawcare` 1 page → `dist/index.html` (23,030 B) |

Gate order: `npm run gate` = check → lint → build → test. The build-output
test builds `dist/` itself when it is missing, so test and build can run in
either order. Provenance sweep: `grep -ri colorlib apps/pawcare` = 0 hits.

Note: `@types/react` 19.3.3 deprecates `FormEvent`/`FormEventHandler`
(`astro check` flags them as hints) — use `SubmitEvent<T>` /
`SubmitEventHandler<T>` in island event handlers.

Provenance sweep (iteration 22): `grep -ri colorlib apps/pawcare` = 0 hits.

Iteration 22 fidelity note: the React reference's pawcare uses `bg-night`
(CTA band + footer) but never defines `--color-night` there, so the class
is dead in its build. The Astro app defines `--color-night: #222222` in its
`@theme` (the reference stylesheet paints dark surfaces `#222222`), so the
CTA band and footer render dark as designed.

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Breed** → `apps/wagly` (react demo: componentdock-demo-wagly.surge.sh) — category "Animal & Pet"
2. **Dogger** → `apps/barkly` (react demo: componentdock-demo-barkly.surge.sh) — category "Animal & Pet"
3. **Doglife** → `apps/houndly` (react demo: componentdock-demo-houndly.surge.sh) — category "Animal & Pet"

2,905 entries not started (1,715 unique source designs across 83 categories).

## Open decisions / blockers

- **Astro demo deploy target: UNDECIDED.** This repo carries no deployment
  config on purpose (no workflows, no Surge/CNAME/domain). Decide where the
  Astro demos should live before any deploy work is added.
- **`AGENTS.md` could not be created** — the runtime blocks writes to
  agent-instruction files (`AGENTS.md`) when no interactive user is present
  to approve them. The binding rules are therefore carried by `README.md`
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
  `apps/blaze` (red `#e01818`, Chango/Montserrat), `apps/cloud`
  (sky `#0ea5e9`, Baloo 2/Nunito Sans), `apps/flick` (violet `#8b5cf6`,
  Fredoka/Nunito Sans), `apps/scarlet` (scarlet `#ff0024`, Montserrat),
  `apps/pawcare` (red-orange `#ff3500`, Poppins).
- Island policy so far: dark-mode toggle (all apps); search/form demos that
  must not navigate (vista). Everything else ships as static `.astro` markup
  — inline SVG illustrations, CSS-only animations (`@keyframes` in the app's
  `global.css`, see `apps/flick`), full-bleed photo backgrounds via inline
  `style` + seeded picsum (see `apps/scarlet`), and repeated static
  sub-components as `.astro` files (`SocialLinks.astro` in cloud/flick/
  scarlet/pawcare).
- New app folders are cheap to copy: drift/orbit/tears/blaze/cloud/flick/
  scarlet/pawcare are the same skeleton (package.json name,
  `src/pages/index.astro` content, `src/build-output.test.ts` assertions);
  run `npm install` after adding a workspace so `package-lock.json` stays
  committed.
- `rm -rf` is blocked in this environment (cron, no approver) — clean build
  output with `npx rimraf <path>` or leave `dist/` for the build to overwrite.
