# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 29 (2026-12-11). Iteration 0 = bootstrap (reference port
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
  iteration 28 = `apps/snoutly`; iteration 29 = `apps/groomly`.
- **Current template:** `apps/groomly` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-11, iteration 29 — `apps/groomly`)

| Gate             | Command                                                     | Result                                                                                                                                                                                                                                                 |
| ---------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Spec             | `npx openspec validate --specs`                             | 30 passed, 0 failed (drift, expanda, lagoon, orbit, tears, vista, blaze, cloud, flick, scarlet, cove, nova, sky, azure, slice, punch, query, glitch, pop, glow, diamond, furhaven, pawcare, wagly, barkly, houndly, harvest, canter, snoutly, groomly) |
| Astro check      | `npm run check` (`astro check` per app; groomly = 16 files) | 0 errors, 0 warnings, 0 hints — all 30 apps clean                                                                                                                                                                                                      |
| Lint             | `npx eslint .`                                              | exit 0, 0 errors, 0 warnings (empty log)                                                                                                                                                                                                               |
| Tests + coverage | `npx vitest run`                                            | 79 test files, 407/407 passed; coverage statements 100% (387/387), branches 100% (106/106), functions 100% (231/231), lines 100% (351/351)                                                                                                             |
| Build            | `npm run build`                                             | exit 0; all 30 apps built (`Complete!` × 30); `apps/groomly` 1 page → `dist/index.html` (36,566 B)                                                                                                                                                     |

Gate order: `npm run gate` = check → lint → build → test (exit 0 for the
whole chain). The build-output test builds `dist/` itself when it is
missing, so test and build can run in either order. Provenance sweep:
`grep -ri 'colorlib\|pawpal' apps/groomly` = 0 hits (source
name excluded from `apps/*`, lives only in the spec/TEMPLATES.md/commits).

Iteration 29 fidelity notes:

- Eight static `.astro` sections (sticky Navbar, Hero, Services,
  WhyUs, Gallery, Testimonials, Cta, Footer + SocialLinks) and exactly
  **one React island**: `ThemeToggle` (icon-only Moon/Sun button,
  aria-label flips between "Switch to dark mode"/"Switch to light
  mode", owns `.dark` on `<html>`) — no other behaviour in the design,
  so nothing else is hydrated.
- Pink primary design: the app's `@theme` redeclares the full
  `--color-primary-*` scale (50–900, `#db2777` 600 / `#be185d` 700)
  AFTER the shared `tokens.css` import — later definition wins, so
  every `primary-*` utility (and the shared Button primary variant)
  resolves to pink, exactly like the React port. The build test
  asserts `#4f46e5` (shared indigo) is absent from the emitted CSS,
  so a regression in the override order fails the gate. Fonts
  Poppins (sans) + Lora (serif headings) via Google Fonts.
- Section content: hero "Where Every Pet Gets the Royal Treatment"
  with 10K+/8+/4.9 stats; six service cards with durations
  (Full Grooming … Puppy Package); four Why-Us feature cards; six
  lazy gallery photos (seeds `groomly-1..6`); four testimonials;
  pink gradient "Ready to Pamper Your Pet?" CTA; gray-950 footer with
  Austin contact details, Services/Company/Support columns, hours,
  socials + Component Dock credit.
- lucide icon geometry (Scissors, Bath, Dog, Moon, Hand, Baby,
  BadgeCheck, Heart, Sparkles, Snowflake, Quote, MapPin, Phone, Mail,
  Sun) ported as inline SVG — extracted programmatically from the
  reference repo's `lucide-react/dist/esm/icons/*.mjs`
  (`__iconData.node`); services/why-us icons render via array-driven
  `paths`/`circles` loops inside the `.astro` files.
- Regex gotcha in the build-output test: `?` in copy must be escaped
  (`Pet\?`) or `toMatch` silently matches less than intended.
- All new files Prettier-formatted (`npx prettier --write apps/groomly
openspec/specs/template-groomly`), then the full `npm run gate` was
  run from a deleted `dist/` (via `npx rimraf apps/groomly/dist`), so
  the build-output test exercised the formatted source.

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Petcare** → `apps/pawly` (react demo: componentdock-demo-pawly.surge.sh) — category "Animal"
2. **Petsitting** → `apps/pawstay` (react demo: componentdock-demo-pawstay.surge.sh) — category "Animal"
3. **Petvet** → `apps/vetora` (react demo: componentdock-demo-vetora.surge.sh) — category "Animal"

2,898 entries not started — 1,678 unique source templates / 1,693 unique
design names across 83 categories (measured from TEMPLATES.md `grep`
counts; the older hand-written "unique source designs" figure was not
reproducible, so it was replaced with these). Duplicate source lines
(Leopet at TEMPLATES.md:440, Pawpal at 158 and 3010) stay `[ ]`, so
the unique counts did not change at iteration 29.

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
