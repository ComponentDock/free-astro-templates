# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 28 (2026-12-11). Iteration 0 = bootstrap (reference port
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
  iteration 28 = `apps/snoutly`.
- **Current template:** `apps/snoutly` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-11, iteration 28 — `apps/snoutly`)

| Gate             | Command                                                     | Result                                                                                                                                                                                                                                        |
| ---------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec             | `npx openspec validate --specs`                             | 29 passed, 0 failed (drift, expanda, lagoon, orbit, tears, vista, blaze, cloud, flick, scarlet, cove, nova, sky, azure, slice, punch, query, glitch, pop, glow, diamond, furhaven, pawcare, wagly, barkly, houndly, harvest, canter, snoutly) |
| Astro check      | `npm run check` (`astro check` per app; snoutly = 17 files) | 0 errors, 0 warnings, 0 hints — all 29 apps clean                                                                                                                                                                                             |
| Lint             | `npx eslint .`                                              | exit 0, 0 errors, 0 warnings (empty log)                                                                                                                                                                                                      |
| Tests + coverage | `npx vitest run`                                            | 77 test files, 393/393 passed; coverage statements 100% (379/379), branches 100% (102/102), functions 100% (226/226), lines 100% (344/344)                                                                                                    |
| Build            | `npm run build`                                             | exit 0; all 29 apps built (`Complete!` × 29); `apps/snoutly` 1 page → `dist/index.html` (23,572 B)                                                                                                                                            |

Gate order: `npm run gate` = check → lint → build → test (exit 0 for the
whole chain). The build-output test builds `dist/` itself when it is
missing, so test and build can run in either order. Provenance sweep:
`grep -ri 'colorlib\|leopet' apps/snoutly` = 0 hits (source
name excluded from `apps/*`, lives only in the spec/TEMPLATES.md/commits).

Iteration 28 fidelity notes:

- Seven static `.astro` sections (Navbar with phone link, Hero, About,
  Services, Adoption, Testimonials, Footer + SocialLinks) and exactly
  **two React islands**: `ThemeToggle` (dark-mode flip on `<html>`) and
  `NewsletterForm` (controlled email, clears on submit, HTML5
  `required` — no validation library, matching the React port).
- Teal `#53c9bb` brand design: top nav with `tel:+02213256365` phone,
  six section anchors (Home/About/Services/Adopt/Reviews/Contact), a
  "Become a Volunteer" pill (hidden below `md`); Quicksand
  hero eyebrow "Welcome to Snoutly" + h1 "Give your pet Best Care";
  3 service cards (Pet Surgeries / Pet Adoption / Pet Care) on the
  `#f2f8f8` band; adoption stats 590+/300+ with red `#ff5b5b` "Browse
  Now"; night `#2c3563` testimonials (3 quotes) and footer with the
  white newsletter card + Menu/Contact/Address/Opening Hour columns.
- lucide icon geometry (Phone, Mail, MapPin, Stethoscope, PawPrint,
  HeartHandshake) ported as inline SVG — extracted programmatically
  from the reference repo's `lucide-react/dist/esm/icons/*.mjs`
  (`__iconData.node`); services icons render via an array-driven
  `paths`/`circles` loop inside `Services.astro`.
- React 19 types: `FormEvent` is deprecated — use
  `type SubmitEvent<HTMLFormElement>` for `onSubmit` handlers (2
  `astro check` hints caused, fixed at the root).
- Copyright year is computed at build time in `Footer.astro`
  (`new Date().getFullYear()` frontmatter), so the static page stays
  correct without hydration.
- All new files Prettier-formatted (`npx prettier --write apps/snoutly
openspec/specs/template-snoutly`), then gates re-run from a deleted
  `dist/` so the build-output test exercised the formatted source.

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Pawpal** → `apps/groomly` (react demo: componentdock-demo-groomly.surge.sh) — category "Animal"
2. **Petcare** → `apps/pawly` (react demo: componentdock-demo-pawly.surge.sh) — category "Animal"
3. **Petsitting** → `apps/pawstay` (react demo: componentdock-demo-pawstay.surge.sh) — category "Animal"

2,899 entries not started — 1,678 unique source templates / 1,693 unique
design names across 83 categories (measured from TEMPLATES.md `grep`
counts; the older hand-written "unique source designs" figure was not
reproducible, so it was replaced with these). Leopet's duplicate
line at TEMPLATES.md:440 is still `[ ]`, so the unique counts did not
change at iteration 28.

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
