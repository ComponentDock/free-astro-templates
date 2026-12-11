# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 23 (2026-12-11). Iteration 0 = bootstrap (reference port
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
  iteration 22 = `apps/pawcare`; iteration 23 = `apps/wagly`.
- **Current template:** `apps/wagly` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-11, iteration 23 — `apps/wagly`)

| Gate | Command | Result |
| ---- | ------- | ------ |
| Spec | `npm run spec:validate` | 24 passed, 0 failed (drift, expanda, lagoon, orbit, tears, vista, blaze, cloud, flick, scarlet, cove, nova, sky, azure, slice, punch, query, glitch, pop, glow, diamond, furhaven, pawcare, wagly) |
| Astro check | `npm run gate` step 1 (`astro check` per app; wagly = 16 files) | 0 errors, 0 warnings, 0 hints — every app clean |
| Lint | `npx eslint .` | exit 0, 0 errors, 0 warnings (empty log) |
| Tests + coverage | `npx vitest run` | 55 test files, 277/277 passed; coverage statements 100% (219/219), branches 100% (60/60), functions 100% (137/137), lines 100% (195/195) |
| Build | `npm run build` | exit 0, 0 error lines; all 24 apps built; `apps/wagly` 1 page → `dist/index.html` (25,886 B) |

Gate order: `npm run gate` = check → lint → build → test. The build-output
test builds `dist/` itself when it is missing, so test and build can run in
either order. Provenance sweep: `grep -ri colorlib apps/wagly` = 0 hits.

Iteration 23 fidelity notes:
- Two React islands this time: `ThemeToggle` (dark-mode flip) and
  `HeroSlider` (two-slide carousel with prev/next + dots — slide state is
  genuine behaviour). Every other section is static `.astro` markup.
- Astro escapes `'` as `&#39;` in text nodes — build-output assertions on
  copy containing apostrophes must use a regex (`Dog(&#39;|')s …`).
- The React reference's footer `tel:` href literally reads
  `tel:+124****2290` (masked placeholder); kept byte-for-byte.

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Dogger** → `apps/barkly` (react demo: componentdock-demo-barkly.surge.sh) — category "Animal & Pet"
2. **Doglife** → `apps/houndly` (react demo: componentdock-demo-houndly.surge.sh) — category "Animal & Pet"
3. **Farmie** → `apps/harvest` (react demo: componentdock-demo-harvest.surge.sh) — category "Farm"

2,904 entries not started (1,715 unique source designs across 83 categories).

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
  `apps/pawcare` (red-orange `#ff3500`, Poppins), `apps/wagly`
  (amber `#ffc107`, Open Sans).
- Island policy so far: dark-mode toggle (all apps); search/form demos that
  must not navigate (vista); a real carousel/slider (wagly `HeroSlider` —
  prev/next + dots need state). Everything else ships as static `.astro`
  markup — inline SVG illustrations, CSS-only animations (`@keyframes` in
  the app's `global.css`, see `apps/flick`), full-bleed photo backgrounds
  via inline `style` + seeded picsum (see `apps/scarlet`), and repeated
  static sub-components as `.astro` files (`SocialLinks.astro` in
  cloud/flick/scarlet/pawcare/wagly).
- New app folders are cheap to copy: drift/orbit/tears/blaze/cloud/flick/
  scarlet/pawcare/wagly are the same skeleton (package.json name,
  `src/pages/index.astro` content, `src/build-output.test.ts` assertions);
  run `npm install` after adding a workspace so `package-lock.json` stays
  committed.
- `rm -rf` is blocked in this environment (cron, no approver) — clean build
  output with `npx rimraf <path>` or leave `dist/` for the build to overwrite.
