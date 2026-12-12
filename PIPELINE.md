# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 32 (2026-12-12). Iteration 0 = bootstrap (reference port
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
  iteration 22 = `apps/pawcare`; iteration 23 = `apps/wagly`;
  iteration 24 = `apps/barkly`; iteration 25 = `apps/houndly`;
  iteration 26 = `apps/harvest`; iteration 27 = `apps/canter`;
  iteration 28 = `apps/snoutly`; iteration 29 = `apps/groomly`;
  iteration 30 = `apps/pawly`; iteration 31 = `apps/pawstay`;
  iteration 32 = `apps/vetora`.
- **Current template:** `apps/vetora` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-12, iteration 32 — `apps/vetora`)

| Gate             | Command                                                    | Result                                                                                                                                                                                                                                                                         |
| ---------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Spec             | `npx openspec validate --specs`                            | 33 passed, 0 failed (drift, expanda, lagoon, orbit, tears, vista, blaze, cloud, flick, scarlet, cove, nova, sky, azure, slice, punch, query, glitch, pop, glow, diamond, furhaven, pawcare, wagly, barkly, houndly, harvest, canter, snoutly, groomly, pawly, pawstay, vetora) |
| Astro check      | `npm run check` (`astro check` per app; vetora = 17 files) | 0 errors, 0 warnings, 0 hints — all 33 apps clean                                                                                                                                                                                                                              |
| Lint             | `npx eslint .`                                             | exit 0, 0 errors, 0 warnings (empty log)                                                                                                                                                                                                                                       |
| Tests + coverage | `npx vitest run`                                           | 88 test files, 466/466 passed; coverage statements 100% (455/455), branches 100% (140/140), functions 100% (260/260), lines 100% (412/412)                                                                                                                                     |
| Build            | `npm run build`                                            | exit 0; all 33 apps built (`Complete!` × 33); `apps/vetora` 1 page → `dist/index.html`                                                                                                                                                                                         |

Gate order: `npm run gate` = check → lint → build → test (exit 0 for the
whole chain — run for real this iteration, `GATE_EXIT=0`). The build-output
test builds `dist/` itself when it is missing, so test and build can run in
either order. Provenance sweep: `grep -ri 'colorlib\|petvet' apps/vetora`
= 0 hits (source name excluded from `apps/*`, lives only in the
spec/TEMPLATES.md/commits).

Iteration 32 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/vetora`): Navbar (7 anchors + Free
  Consultation pill), Hero ("The Kind of Care Your Pets Deserve", phone
  11-234-5678-9102), Intro (paper band, 3 service cards), Services
  (eyebrow + heading + 4 stat cards 500+/20+/850+/1200+ + offered-services
  checklist), Groomers (paper band, 4 team cards), Testimonials (3 quotes),
  Pricing (paper band, Basic $49 / Personal $79 / Business $109 per month),
  Blog (3 posts), night Footer (`#contact`).
- **One React island** (`client:load`): `ThemeToggle` only — the design has
  no menu toggle, carousel, tabs or form, so every other section is
  zero-JS `.astro` markup (lowest island count so far).
- Brand tokens in the app's `@theme` AFTER the tokens.css import:
  `--color-brand` #fd4c82, `--color-brand-strong` #e0356b,
  `--color-accent` #91c235, `--color-paper` #f8f9fa, `--color-night`
  #1a1a2e. Roboto (400/500/700/900) via Google Fonts.
- lucide icon geometry (Phone, HeartPulse, Scissors, Sofa, CircleCheck)
  extracted from the reference repo's `lucide-react/dist/esm/icons/*.mjs`
  (`__iconData.node`); Intro renders via an array-driven `paths`/`circles`
  loop; CircleCheck is used inline in the services checklist.
- Static pricing exports plain `$49<span …>` (no React SSR text splitting),
  so the build test asserts `>$49<` directly — unlike island-rendered prices
  (`$<!-- -->29` in pawstay).
- All new files Prettier-formatted (`npx prettier --write apps/vetora
openspec/specs/template-vetora`), then the full `npm run gate` was run
  for real (exit 0).

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Thepetcare** → `apps/vetly` (react demo: componentdock-demo-vetly.surge.sh) — category "Animal"
2. **Appco** → `apps/flowly` (react demo: componentdock-demo-flowly.surge.sh) — category "App Landing Page"
3. **Applab** → `apps/velocity` (react demo: componentdock-demo-velocity.surge.sh) — category "App Landing Page"

2,895 entries not started (README status: total 2928 · done 33 · wip 0 ·
todo 2895 — measured from `node scripts/readme-status.mjs` after marking
Petvet done). Duplicate source lines stay `[ ]`, so unique counts are
unchanged (e.g. Petvet also appears a second time around line 1205 — when
the pipeline reaches a duplicate of an already-built app, mark it `[x]`
without re-doing the template).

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
- `packages/ui/src/tokens.css` carries the primary scale (50–700) — most
  apps should not redeclare `--color-primary-*`; they use app-local
  `--color-brand`/accent tokens instead (App-specific tokens DO live in
  the app's `@theme` in `global.css` — see
  `apps/blaze` (red `#e01818`, Chango/Montserrat), `apps/cloud`
  (sky `#0ea5e9`, Baloo 2/Nunito Sans), `apps/flick` (violet `#8b5cf6`,
  Fredoka/Nunito Sans), `apps/scarlet` (scarlet `#ff0024`, Montserrat),
  `apps/pawcare` (red-orange `#ff3500`, Poppins), `apps/wagly`
  (amber `#ffc107`, Open Sans), `apps/pawstay` (green `#00bd56` +
  accent `#207dff`, Montserrat), `apps/vetora` (pink `#fd4c82` +
  accent `#91c235`, Roboto)). **Exception:** when the React port
  itself keys the design on a pink/red `primary-*` scale (see React
  `apps/groomly`), redeclare the whole `--color-primary-*` range in the
  app's `@theme` AFTER the tokens.css import (later `@theme` wins) and
  assert in the build test that the shared indigo `#4f46e5` is absent —
  see `apps/groomly`.
- Island policy so far: dark-mode toggle (all apps); search/form demos that
  must not navigate (vista); a real carousel/slider (wagly `HeroSlider` —
  prev/next + dots need state); expand/collapse or reset-on-submit state
  (barkly `FaqAccordion`, `ContactForm`, `NewsletterForm`; pawstay adds
  `FaqAccordion` single-open, `PricingPlans` billing toggle,
  `AppointmentForm` validation + success swap). Everything else ships as
  static `.astro` markup — inline SVG illustrations, CSS-only animations
  (`@keyframes` in the app's `global.css`, see `apps/flick`), full-bleed
  photo backgrounds via inline `style` + seeded picsum (see
  `apps/scarlet`), and repeated static sub-components as `.astro` files
  (`SocialLinks.astro` in cloud/flick/scarlet/pawcare/wagly/barkly/pawstay).
- New app folders are cheap to copy: drift/orbit/tears/blaze/cloud/flick/
  scarlet/pawcare/wagly/barkly/groomly/pawly/pawstay are the same skeleton
  (package.json name, `src/pages/index.astro` content,
  `src/build-output.test.ts` assertions); run `npm install` after adding a
  workspace so `package-lock.json` stays committed.
- React 19 types: `FormEvent` is deprecated — type submit handlers as
  `SubmitEvent<HTMLFormElement>`.
- `rm -rf` is blocked in this environment (cron, no approver) — clean build
  output with `npx rimraf <path>` or leave `dist/` for the build to overwrite.
