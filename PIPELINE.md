# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 37 (2026-12-12). Iteration 0 = bootstrap (reference port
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
  iteration 36 = `apps/knotly`; iteration 37 = `apps/rocket`;
  iteration 38 = `apps/hatch`.
- **Current template:** `apps/hatch` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-12, iteration 38 — `apps/hatch`)

| Gate             | Command                                                   | Result                                                                                                                                                                                                                                                                                                                         |
| ---------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Spec             | `npx openspec validate --specs`                           | 39 passed, 0 failed (drift, expanda, lagoon, orbit, tears, vista, blaze, cloud, flick, scarlet, cove, nova, sky, azure, slice, punch, query, glitch, pop, glow, diamond, furhaven, pawcare, wagly, barkly, houndly, harvest, canter, snoutly, groomly, pawly, pawstay, vetora, vetly, flowly, velocity, knotly, rocket, hatch) |
| Astro check      | `npm run check` (`astro check` per app; hatch = 25 files) | 0 errors, 0 warnings, 0 hints — all 39 apps clean (39 `Result` blocks)                                                                                                                                                                                                                                                         |
| Lint             | `npx eslint .`                                            | exit 0, 0 errors, 0 warnings (gate chain `GATE_EXIT=0`)                                                                                                                                                                                                                                                                        |
| Tests + coverage | `npx vitest run`                                          | 106 test files, 576/576 passed; coverage statements 100% (537/537), branches 100% (164/164), functions 100% (308/308), lines 100% (488/488)                                                                                                                                                                                    |
| Build            | `npm run build`                                           | exit 0; all 39 apps built (`Complete!` × 39); `apps/hatch` 1 page → `dist/index.html`                                                                                                                                                                                                                                          |

Gate order: `npm run gate` = check → lint → build → test (run for real
this iteration, `GATE_EXIT=0`); `SPEC_EXIT=0` afterwards. Provenance sweep:
`grep -ri 'colorlib' apps/hatch` = 0 hits (the source name and source site
are excluded from `apps/*`, live only in the spec/TEMPLATES.md/commits).

Iteration 38 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/hatch`): Navbar (transparent `bg-night/60`
  over the hero — brand "Hatch" with cyan left border + 5 anchors
  Home/Service/Features/Pricing/FAQ + icon toggle), Hero (`#home`, photo bg
  - gradient overlay, "The Best App in the Universe" + blurb + pill "Load
    More Item"), Categories (`#categories`, paper band, "Latest News from all
    categories" + 3 white shadowed cards: Maintenance (Wrench), Residental
    Service (House), Commercial Service (Briefcase)), About (`#about`, "We
    Believe that Interior beautifies the Total Architecture" + pill outline
    "see details" + rounded photo), Services (`#service`, "Some Features that
    Made us Unique" + 3 gradient-circle tiles that flip to the gradient on
    hover), Video (full-bleed photo + "Being unique is the preference" +
    round gradient play button → YouTube), Features (`#features`, same
    heading + 3 pale-square icon tiles: Cpu, ShieldCheck, Zap), Pricing
    (`#pricing`, Standard £199 / Business £399 / Ultimate £499 + 5 features
    each + pill "Purchase Plan"), FAQ (`#faq`, 3-question accordion + stats
    5962/2394/1439/933 with gradient bg-clip-text numerals), CTA
    (blue→cyan gradient band, "Download This App Today!" + store buttons),
    Footer (night `#222222` — Top Products / Newsletter / Instagram Feed × 4
  - copyright + GitHub/X/LinkedIn socials + Component Dock credit).
- **Exactly three React islands** (`client:load`): `ThemeToggle` (Moon/Sun
  icon button — aria-label swaps), `FaqAccordion` (single-open
  expand/collapse with `aria-expanded`; answers rendered in a `hidden` div
  so the SSR HTML carries them) and `NewsletterForm` (clear-on-submit
  without navigating, the same justification as barkly/rocket). Everything
  else zero-JS `.astro` markup.
- Tokens: full `--color-primary-50…900` blue scale redeclared in `@theme`
  after shared `tokens.css` (both 500 and 600 = `#3ea7ff`, matching the
  reference gradient `0deg, #3ea7ff → #42d1ff`; build test asserts shared
  `#4f46e5` absent) + cyan `#42d1ff`, night `#222222`, paper `#f9f9ff`,
  fog `#f1f1f1`, muted `#777777`; Poppins only (display + body) via Google
  Fonts. Build-test note: Tailwind minifies hex (`#222222`→`#222`,
  `#777777`→`#777`) and only emits used `@theme` vars — assert the
  minified/used values.
- `src/components/Icon.astro` (from velocity/knotly) renders 10 lucide
  geometries extracted from the reference repo: Wrench, House, Briefcase
  (path+rect), Headphones, LifeBuoy (2 circles + 4 paths), Cpu (12 paths +
  2 rects), ShieldCheck, Zap, Play (fill path in the video band), Apple +
  Smartphone (rect+path in `StoreButtons.astro`); Moon/Sun, ChevronDown
  and Send are inlined in the islands. SocialLinks = the reference's 3
  inline SVG paths (GitHub, X, LinkedIn).
- Gotcha fixed: `astro check` needs the jest-dom matcher types — a
  `src/test/setup.ts` importing `@testing-library/jest-dom/vitest` must
  ship with every app that tests with `toBeInTheDocument`/`toHaveAttribute`
  (first gate run failed with 19 ts(2339) errors without it).
- All new files Prettier-formatted (`npx prettier --write apps/hatch
openspec/specs/template-hatch`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Circles** → `apps/closeknit` (react demo: componentdock-demo-closeknit.surge.sh) — category "App Landing Page"
2. **Appson** → `apps/takeoff` (react demo: componentdock-demo-takeoff.surge.sh) — category "App Landing Page"
3. **Appy** → `apps/tandem` (react demo: componentdock-demo-tandem.surge.sh) — category "App Landing Page"

2,889 entries not started (README status: total 2928 · done 39 · wip 0 ·
todo 2889 — measured from `node scripts/readme-status.mjs` after marking
Apps done). Duplicate source lines stay `[ ]` until reached — when the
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
