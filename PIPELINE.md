# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 25 (2026-12-11). Iteration 0 = bootstrap (reference port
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
  iteration 24 = `apps/barkly`; iteration 25 = `apps/houndly`.
- **Current template:** `apps/houndly` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-11, iteration 25 — `apps/houndly`)

| Gate | Command | Result |
| ---- | ------- | ------ |
| Spec | `npx openspec validate --specs` | 26 passed, 0 failed (drift, expanda, lagoon, orbit, tears, vista, blaze, cloud, flick, scarlet, cove, nova, sky, azure, slice, punch, query, glitch, pop, glow, diamond, furhaven, pawcare, wagly, barkly, houndly) |
| Astro check | `npm run gate` step 1 (`astro check` per app; houndly = 25 files) | 0 errors, 0 warnings, 0 hints — all 26 apps clean |
| Lint | `npx eslint .` | exit 0, 0 errors, 0 warnings (empty log) |
| Tests + coverage | `npx vitest run` | 65 test files, 327/327 passed; coverage statements 100% (295/295), branches 100% (80/80), functions 100% (181/181), lines 100% (267/267) |
| Build | `npm run build` | exit 0, 0 error lines; all 26 apps built; `apps/houndly` 1 page → `dist/index.html` (47,825 B) |

Gate order: `npm run gate` = check → lint → build → test (exit 0 for the
whole chain). The build-output test builds `dist/` itself when it is
missing, so test and build can run in either order. Provenance sweep:
`grep -ri 'colorlib\|doglife' apps/houndly` = 0 hits (source name excluded
from `apps/*`, lives only in the spec/TEMPLATES.md/commits).

Iteration 25 fidelity notes:
- Four React islands (same set as barkly): `ThemeToggle` (dark-mode
  flip), `FaqAccordion` (4 lorem questions, per-question expand/collapse),
  `ContactForm` (5 controlled fields, reset on submit), `NewsletterForm`
  (email clears on submit). Everything else static `.astro`: serif
  (Vollkorn) headings, 10 green-check feature rows (`bg-mint` circles),
  3 pricing cards (Basic/Professional burgundy `#9c2c2c`, Premium dark
  `#212529`), 4 testimonials, 4 blog posts, 6 paw-icon service cards,
  burgundy footer.
- **Lesson:** Tailwind 4 tree-shakes `@theme` variables that no utility
  references — `--color-brand-muted` (#f3d9d9) is declared for design
  parity but never used in markup, so it does NOT appear in the built
  CSS. The build-output test must assert only tokens a utility actually
  consumes (barkly asserted its brand-muted because Trainers.astro uses
  `text-brand-muted`).
- React 19 types deprecate `FormEvent` — use `type SubmitEvent` from
  'react' for form submit handlers (4 `astro check` hints otherwise).
- FAQ test lesson (from iteration 24): assert the answer belonging to
  the question you actually clicked.

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Farmie** → `apps/harvest` (react demo: componentdock-demo-harvest.surge.sh) — category "Farm"
2. **Horse Club** → `apps/canter` (react demo: componentdock-demo-canter.surge.sh) — category "Animal & Pet"
3. **Leopet** → `apps/snoutly` (react demo: componentdock-demo-snoutly.surge.sh) — category "Animal & Pet"

2,902 entries not started — 1,678 unique source templates / 1,693 unique
design names across 83 categories (measured from TEMPLATES.md `grep`
counts; the older hand-written "unique source designs" figure was not
reproducible, so it was replaced with these).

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
  prev/next + dots need state); expand/collapse or reset-on-submit state
  (barkly `FaqAccordion`, `ContactForm`, `NewsletterForm`). Everything else
  ships as static `.astro` markup — inline SVG illustrations, CSS-only
  animations (`@keyframes` in the app's `global.css`, see `apps/flick`),
  full-bleed photo backgrounds via inline `style` + seeded picsum (see
  `apps/scarlet`), and repeated static sub-components as `.astro` files
  (`SocialLinks.astro` in cloud/flick/scarlet/pawcare/wagly/barkly).
- New app folders are cheap to copy: drift/orbit/tears/blaze/cloud/flick/
  scarlet/pawcare/wagly/barkly are the same skeleton (package.json name,
  `src/pages/index.astro` content, `src/build-output.test.ts` assertions);
  run `npm install` after adding a workspace so `package-lock.json` stays
  committed.
- `rm -rf` is blocked in this environment (cron, no approver) — clean build
  output with `npx rimraf <path>` or leave `dist/` for the build to overwrite.
