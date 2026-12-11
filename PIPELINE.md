# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 30 (2026-12-11). Iteration 0 = bootstrap (reference port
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
  iteration 30 = `apps/pawly`.
- **Current template:** `apps/pawly` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-11, iteration 30 — `apps/pawly`)

| Gate             | Command                                                   | Result                                                                                                                                                                                                                                                        |
| ---------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec             | `npx openspec validate --specs`                           | 31 passed, 0 failed (drift, expanda, lagoon, orbit, tears, vista, blaze, cloud, flick, scarlet, cove, nova, sky, azure, slice, punch, query, glitch, pop, glow, diamond, furhaven, pawcare, wagly, barkly, houndly, harvest, canter, snoutly, groomly, pawly) |
| Astro check      | `npm run check` (`astro check` per app; pawly = 18 files) | 0 errors, 0 warnings, 0 hints — all 31 apps clean                                                                                                                                                                                                             |
| Lint             | `npx eslint .`                                            | exit 0, 0 errors, 0 warnings (empty log)                                                                                                                                                                                                                      |
| Tests + coverage | `npx vitest run`                                          | 81 test files, 423/423 passed; coverage statements 100% (395/395), branches 100% (108/108), functions 100% (236/236), lines 100% (358/358)                                                                                                                    |
| Build            | `npm run build`                                           | exit 0; all 31 apps built (`Complete!` × 31); `apps/pawly` 1 page → `dist/index.html` (26,252 B)                                                                                                                                                              |

Gate order: `npm run gate` = check → lint → build → test (exit 0 for the
whole chain — run for real this iteration, `GATE_EXIT=0`). The build-output
test builds `dist/` itself when it is missing, so test and build can run in
either order. Provenance sweep: `grep -ri 'colorlib\|petcare' apps/pawly` =
0 hits (source name excluded from `apps/*`, lives only in the
spec/TEMPLATES.md/commits).

Iteration 30 fidelity notes:

- Ten static `.astro` sections (Navbar, Hero, Services, Counters,
  Commitment, Gallery, CallCta, Team, Blog, Footer + SocialLinks) and
  exactly **one React island**: `ThemeToggle` — a ghost/text button
  labelled "Dark mode"/"Light mode" (shared `Button` from `packages/ui`)
  that owns `.dark` on `<html>`; the design has no other behaviour, so
  nothing else is hydrated.
- Brand tokens in the app's `@theme` AFTER the tokens.css import:
  `--color-brand` #ff2121, `--color-navy` #1f2b7b, `--color-heading`
  #415094 (declared but unused — Tailwind tree-shakes it from the
  emitted CSS, so the build test asserts it by NOT depending on it and
  checks the used tokens #ff2121/#1f2b7b/#f9f9ff/#f0e9ff plus
  `--color-muted`), paper #f9f9ff, lavender #f0e9ff, muted #999999
  (emitted minified as `#999`). Fonts Muli (body) + Roboto (alt) via
  Google Fonts.
- Section content: hero "We Care Your Pets." + Contact Now; three
  service cards (Pet Boarding / Pet Treatment / Vaccinations) with
  multi-color icon tints; navy counter strip 354+/435+/126+/1900+;
  commitment block; six lazy gallery photos (`pawly-gallery-1..6`);
  navy call band ("Any time you can call us!", +880 4664 216); three
  doctors (Mike Janathon / Mike J Smith / Pule W Smith); three blog
  posts; navy footer with Company/Services/Get in Touch columns,
  socials + Component Dock credit.
- lucide icon geometry (House, Stethoscope, Syringe, Phone) ported as
  inline SVG — extracted from the reference repo's
  `lucide-react/dist/esm/icons/*.mjs` (`__iconData.node`); service
  icons render via array-driven `paths`/`circles` loops in
  `Services.astro`.
- JSX whitespace gotcha: a text line ending right before an element
  (`More templates at\n<a>`) loses the separating space — the Component
  Dock credit line in `Footer.astro` keeps both on one source line.
- All new files Prettier-formatted (`npx prettier --write apps/pawly
openspec/specs/template-pawly`), then the full `npm run gate` was run
  for real (exit 0).

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Petsitting** → `apps/pawstay` (react demo: componentdock-demo-pawstay.surge.sh) — category "Animal"
2. **Petvet** → `apps/vetora` (react demo: componentdock-demo-vetora.surge.sh) — category "Animal"
3. **Thepetcare** → `apps/vetly` (react demo: componentdock-demo-vetly.surge.sh) — category "Animal"

2,897 entries not started — 1,678 unique source templates / 1,693 unique
design names across 83 categories (measured from TEMPLATES.md `grep`
counts; the older hand-written "unique source designs" figure was not
reproducible, so it was replaced with these). Duplicate source lines
(Leopet at TEMPLATES.md:440, Pawpal at 158 and 3010) stay `[ ]`, so
the unique counts did not change at iteration 30.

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
  (amber `#ffc107`, Open Sans)). **Exception:** when the React port
  itself keys the design on a pink/red `primary-*` scale (see React
  `apps/groomly`), redeclare the whole `--color-primary-*` range in the
  app's `@theme` AFTER the tokens.css import (later `@theme` wins) and
  assert in the build test that the shared indigo `#4f46e5` is absent —
  see `apps/groomly`.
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
  scarlet/pawcare/wagly/barkly/groomly are the same skeleton (package.json
  name, `src/pages/index.astro` content, `src/build-output.test.ts`
  assertions); run `npm install` after adding a workspace so
  `package-lock.json` stays committed.
- `rm -rf` is blocked in this environment (cron, no approver) — clean build
  output with `npx rimraf <path>` or leave `dist/` for the build to overwrite.
