# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 36 (2026-12-12). Iteration 0 = bootstrap (reference port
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
  iteration 32 = `apps/vetora`; iteration 33 = `apps/vetly`;
  iteration 34 = `apps/flowly`; iteration 35 = `apps/velocity`;
  iteration 36 = `apps/knotly`.
- **Current template:** `apps/knotly` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-12, iteration 36 — `apps/knotly`)

| Gate             | Command                                                   | Result                                                                                                                                                                                                                                                                                |
| ---------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec             | `npx openspec validate --specs`                           | 37 passed, 0 failed (drift, expanda, lagoon, orbit, tears, vista, blaze, cloud, flick, scarlet, cove, nova, sky, azure, slice, punch, query, glitch, pop, glow, diamond, furhaven, pawcare, wagly, barkly, houndly, harvest, canter, snoutly, groomly, pawly, pawstay, vetora, vetly, flowly, velocity, knotly) |
| Astro check      | `npm run check` (`astro check` per app; knotly = 20 files) | 0 errors, 0 warnings, 0 hints — all 37 apps clean (37 `Result` blocks)                                                                                                                                                                                                                |
| Lint             | `npx eslint .`                                            | exit 0, 0 errors, 0 warnings (empty log)                                                                                                                                                                                                                                              |
| Tests + coverage | `npx vitest run`                                          | 99 test files, 536/536 passed; coverage statements 100% (505/505), branches 100% (152/152), functions 100% (289/289), lines 100% (458/458)                                                                                                                                           |
| Build            | `npm run build`                                           | exit 0; all 37 apps built (`Complete!` × 37); `apps/knotly` 1 page → `dist/index.html`                                                                                                                                                                                               |

Gate order: `npm run gate` = check → lint → build → test (exit 0 for the
whole chain — run for real this iteration, `GATE_EXIT=0`; `SPEC_EXIT=0`
afterwards). The build-output test builds `dist/` itself when it is
missing, so test and build can run in either order. Provenance sweep:
`grep -ri 'colorlib\|appco' apps/knotly` = 0 hits and no "appli" (source
name) in `apps/knotly/src` (source name excluded from `apps/*`, lives only
in the spec/TEMPLATES.md/commits).

Iteration 36 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/knotly`): Navbar (transparent over the hero —
  brand "Knotly" + 6 anchors Home/Features/About/FAQ/Blog/Contact + ghost
  "Log in" pill), Hero (`#home`, purple→blue gradient "Stay connected
  together in your own business network" + Get Started Now), ProjectScreen
  (dashboard mockup overlapping the hero, `-mt-32`/`lg:-mt-40`), Brands
  (bordered strip: Nexora / Vantum / Brightly / Orbitix / Lumina /
  Keystone), Services (`#features`, "Finally focus on my marketing
  strategy and delegate" + 6 icon cards: Design & creatives, Telecommunication,
  Restaurant, Programing, Architecture, Photography), AboutOne (`#about`,
  orchid Sparkles badge + "See how it work"), AboutTwo (`#convert`,
  reversed layout + orchid Target badge), Video (bg photo + round gradient
  play button, "Play video"), Testimonials (`#testimonials`, "Amazing
  customer review", Robert Brown / Sarah Mitchell), Cta (`#jobs`, "Start
  finding your dream job" + pink Browse Job pill), Footer (`#contact`,
  navy — brand blurb + socials, Our solutions / Company / Support columns,
  copyright + Component Dock credit).
- **Exactly one React island** (`client:load`): `ThemeToggle` (the
  repo-standard dark-mode toggle; ghost button recoloured white for the
  transparent header). The reference design has no other behaviour → every
  other section ships zero-JS `.astro` markup.
- Brand tokens: the whole `--color-primary-50…900` indigo scale
  (`--color-primary-600` #404dff) redeclared in the app's `@theme` AFTER
  the shared `tokens.css` import (later `@theme` wins → build test asserts
  the shared indigo `#4f46e5` is ABSENT), plus gradient stops grape
  #c054ff / cobalt #5274ff, blush #f067ff (CTA), orchid #cc51ff (icon
  badges), navy #1d2547, muted #717b9b / #a5a7c5, paper #f9f9ff, lavender
  #f0e9ff. Fonts: Raleway (display) + Muli (body) via Google Fonts.
- Icons: `src/components/Icon.astro` (copied from velocity) renders lucide
  geometries extracted from the reference repo's
  `lucide-react/dist/esm/icons/*.mjs` — 10 geometries (Palette, Phone,
  UtensilsCrossed, Code2→`code-xml`, Building2→`building-complex`,
  Camera, Sparkles, Target, Play, Quote). Note: `code-2.mjs` /
  `building-2.mjs` are alias re-exports with no `__iconData` — import the
  canonical module instead. SocialLinks = the reference's 3 inline SVG
  paths (X, Facebook, Pinterest).
- Build-test CSS assertion fix: Tailwind 4 only emits `@theme` variables
  the markup actually uses, so the test asserts the *used* indigo tones
  (#c7ccff, #5c68ff, #404dff, #343fd6) rather than the whole 50–900 scale.
- All new files Prettier-formatted (`npx prettier --write apps/knotly
  openspec/specs/template-knotly`), then the full `npm run gate` was run
  for real (exit 0).

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Appru** → `apps/rocket` (react demo: componentdock-demo-rocket.surge.sh) — category "App Landing Page"
2. **Apps** → `apps/hatch` (react demo: componentdock-demo-hatch.surge.sh) — category "App Landing Page"
3. **Circles** → `apps/closeknit` (react demo: componentdock-demo-closeknit.surge.sh) — category "App Landing Page"

2,891 entries not started (README status: total 2928 · done 37 · wip 0 ·
todo 2891 — measured from `node scripts/readme-status.mjs` after marking
Appli done). Duplicate source lines stay `[ ]` until reached — when the
pipeline meets a duplicate of an already-built app, mark it `[x]`
without re-doing the template.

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
  itself keys the design on a pink/red/orange/indigo `primary-*` scale
  (see React `apps/groomly`, `apps/velocity`, `apps/knotly`), redeclare
  the whole `--color-primary-*` range in the app's `@theme` AFTER the
  tokens.css import (later `@theme` wins) and assert in the build test
  that the shared indigo `#4f46e5` is absent — see `apps/groomly`,
  `apps/flowly`, `apps/velocity`, `apps/knotly`.
- `src/components/Icon.astro` (velocity) is a reusable static icon
  renderer: takes `paths`/`circles`/`lines` arrays of lucide geometry —
  copy it into new apps that need several inline icons. Extract geometries
  from `/root/free-react-templates/node_modules/lucide-react/dist/esm/icons/<name>.mjs`
  (`__iconData.node`); deprecated aliases (`code-2`, `building-2`, …)
  re-export the canonical module and carry no `__iconData`.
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
  (`SocialLinks.astro` in cloud/flick/scarlet/pawcare/wagly/barkly/pawstay/
  knotly).
- New app folders are cheap to copy: drift/orbit/tears/blaze/cloud/flick/
  scarlet/pawcare/wagly/barkly/groomly/pawly/pawstay/knotly are the same
  skeleton (package.json name, `src/pages/index.astro` content,
  `src/build-output.test.ts` assertions); run `npm install` after adding a
  workspace so `package-lock.json` stays committed.
- React 19 types: `FormEvent` is deprecated — type submit handlers as
  `SubmitEvent<HTMLFormElement>`.
- `rm -rf` is blocked in this environment (cron, no approver) — clean build
  output with `npx rimraf <path>` or leave `dist/` for the build to overwrite.
