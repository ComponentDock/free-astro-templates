# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 34 (2026-12-12). Iteration 0 = bootstrap (reference port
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
  iteration 34 = `apps/flowly`.
- **Current template:** `apps/flowly` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-12, iteration 34 — `apps/flowly`)

| Gate             | Command                                                   | Result                                                                                                                                                                                                                                                                                |
| ---------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec             | `npx openspec validate --specs`                           | 35 passed, 0 failed (drift, expanda, lagoon, orbit, tears, vista, blaze, cloud, flick, scarlet, cove, nova, sky, azure, slice, punch, query, glitch, pop, glow, diamond, furhaven, pawcare, wagly, barkly, houndly, harvest, canter, snoutly, groomly, pawly, pawstay, vetora, vetly, flowly) |
| Astro check      | `npm run check` (`astro check` per app; flowly = 24 files) | 0 errors, 0 warnings, 0 hints — all 35 apps clean (35 `Result` blocks)                                                                                                                                                                                                                |
| Lint             | `npx eslint .`                                            | exit 0, 0 errors, 0 warnings (empty log)                                                                                                                                                                                                                                              |
| Tests + coverage | `npx vitest run`                                          | 95 test files, 506/506 passed; coverage statements 100% (489/489), branches 100% (148/148), functions 100% (279/279), lines 100% (444/444)                                                                                                                                           |
| Build            | `npm run build`                                           | exit 0; all 35 apps built (`Complete!` × 35); `apps/flowly` 1 page → `dist/index.html`                                                                                                                                                                                               |

Gate order: `npm run gate` = check → lint → build → test (exit 0 for the
whole chain — run for real this iteration, `GATE_EXIT=0`; `SPEC_EXIT=0`
afterwards). The build-output test builds `dist/` itself when it is
missing, so test and build can run in either order. Provenance sweep:
`grep -ri 'colorlib\|appco' apps/flowly` = 0 hits (source name excluded
from `apps/*`, lives only in the spec/TEMPLATES.md/commits).

Iteration 34 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/flowly`): Navbar (brand "Flowly" + 5
  anchors + Download pill), Hero (`#home`, "Get things done with Flowly" +
  Download/Watch Demo + App Store badge), Features (paper band, 4 cards:
  Easy to Costomize / Extreme Security / Customer Support / Creative
  Design), Services (lavender band, 3 blocks: Easily Manage / Get Payments
  Easily / Quick Messaging), VideoDemo (`#video` "See Flowly in Action" +
  labelled play button + 3 seeded shots), Pricing (paper band, $9/$29/$99,
  Pro featured purple), Testimonials (4 figures, Quote glyph + 5 stars
  each), FAQ (`#faq` 6 questions), DownloadCta (purple→pink gradient),
  Integrations (6 tool chips), Metrics (lavender band, 50K+/250K+/4.9/120+),
  Footer (`#contact`, Quick Links/Support/Newsletter columns).
- **Three React islands** (`client:load`): `ThemeToggle` (repo-standard
  dark-mode toggle), `FaqAccordion` (single-open expand/collapse across six
  questions — `aria-expanded` + `hidden` answer, re-click collapses) and
  `NewsletterForm` (footer's controlled signup, clears on submit). The
  Video play button has no behaviour in the design, so it stays static;
  every other section ships zero-JS `.astro` markup.
- Brand tokens in the app's `@theme` AFTER the shared tokens.css import:
  the whole `--color-primary-50…900` purple scale (`--color-primary-600`
  #8f1bdc — same-name redeclaration recolors the shared Button primary
  variant; build test asserts the shared indigo `#4f46e5` is ABSENT), plus
  `--color-accent` #f9218d, ink #222222, navy #415094, muted #999999,
  mist #828bb2, paper #f9f9ff, lavender #f0e9ff. Fonts: Nunito (display) +
  Poppins (body) via Google Fonts.
- lucide icon geometry extracted from the reference repo's
  `lucide-react/dist/esm/icons/*.mjs` (`__iconData.node`): Apple, Play,
  Sliders (sliders-vertical), ShieldCheck, Headset, Palette (path + 4
  filled circles), Workflow/CreditCard (rect/line-based — rendered via an
  extra `shapes` array beside the `paths` loop), MessageSquare, Quote,
  Star, ChevronDown (in the island TSX), Send (inlined in the
  NewsletterForm island). Social links are the reference's 3 inline SVG
  paths (GitHub, X, LinkedIn).
- Lesson (again): SVG markup inside `.astro` files needs kebab-case HTML
  attributes (`stroke-width`, `stroke-linecap`, `stroke-linejoin`) —
  React-style camelCase fails `astro check` with `ts(2322)` on
  `SVGAttributes`. Build-test rect/line assertions must match Astro's
  rendered attribute ORDER (`x= y= width= height=`), not the React
  reference's order.
- All new files Prettier-formatted (`npx prettier --write apps/flowly
  openspec/specs/template-flowly`), then the full `npm run gate` was run
  for real (exit 0).

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Applab** → `apps/velocity` (react demo: componentdock-demo-velocity.surge.sh) — category "App Landing Page"
2. **Appli** → `apps/knotly` (react demo: componentdock-demo-knotly.surge.sh) — category "App Landing Page"
3. **Appru** → `apps/rocket` (react demo: componentdock-demo-rocket.surge.sh) — category "App Landing Page"

2,893 entries not started (README status: total 2928 · done 35 · wip 0 ·
todo 2893 — measured from `node scripts/readme-status.mjs` after marking
Appco done). Duplicate source lines stay `[ ]` until reached — when the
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
