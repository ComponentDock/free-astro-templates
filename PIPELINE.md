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
  iteration 36 = `apps/knotly`; iteration 37 = `apps/rocket`.
- **Current template:** `apps/rocket` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-12, iteration 37 — `apps/rocket`)

| Gate             | Command                                                   | Result                                                                                                                                                                                                                                                                                |
| ---------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec             | `npx openspec validate --specs`                           | 38 passed, 0 failed (drift, expanda, lagoon, orbit, tears, vista, blaze, cloud, flick, scarlet, cove, nova, sky, azure, slice, punch, query, glitch, pop, glow, diamond, furhaven, pawcare, wagly, barkly, houndly, harvest, canter, snoutly, groomly, pawly, pawstay, vetora, vetly, flowly, velocity, knotly, rocket) |
| Astro check      | `npm run check` (`astro check` per app; rocket = 23 files) | 0 errors, 0 warnings, 0 hints — all 38 apps clean (38 `Result` blocks)                                                                                                                                                                                                                |
| Lint             | `npx eslint .`                                            | exit 0, 0 errors, 0 warnings (gate chain `GATE_EXIT=0`)                                                                                                                                                                                                                                |
| Tests + coverage | `npx vitest run`                                          | 102 test files, 554/554 passed; coverage statements 100% (518/518), branches 100% (156/156), functions 100% (297/297), lines 100% (470/470)                                                                                                                                           |
| Build            | `npm run build`                                           | exit 0; all 38 apps built (`Complete!` × 38); `apps/rocket` 1 page → `dist/index.html`                                                                                                                                                                                               |

Gate order: `npm run gate` = check → lint → build → test (run for real
this iteration, `GATE_EXIT=0`); `SPEC_EXIT=0` afterwards. Provenance sweep:
`grep -ri 'colorlib\|appco\|appru' apps/rocket` = 0 hits (source name and
source site excluded from `apps/*`, live only in the spec/TEMPLATES.md/commits).

Iteration 37 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/rocket`): Navbar (transparent `bg-night/60`
  over the hero — brand "Rocket" with cyan left border + 6 anchors
  Home/About/Pricing/Features/Blog/Contact + icon toggle), Hero (`#home`,
  photo bg + gradient overlay, "App That Suits You Better" + blurb +
  dark App Store/Play Store boxes + phone mockup), Stats (shadowed box,
  100K+/10K+/50K+/0.02%/15K+ with cyan→blue bg-clip-text numerals),
  Features (`#features`, "Unique Features" + 3 tiles: Expert Technicians,
  Professional Service, Great Support in gradient icon squares), AboutOne
  (`#about-1`, image first + "Get Details" square gradient button),
  AboutTwo (`#about-2`, mist band, reversed + store buttons), Video
  (full-bleed photo + round gradient play button → YouTube), Testimonials
  (`#testimonials`, Quote glyph, Fanny Spencer, 5-star rating with
  sr-only label, 4 avatars), Screenshots (`#screens`, "Featured Screens"
  × 4), Pricing (`#pricing`, Standard £199 / Business £399 / Ultimate
  £499 + 5 features each + bordered "Purchase Plan"), Footer (`#contact`,
  night — Top Products / Quick Links / Features / Resources + Newsletter +
  copyright + GitHub/X/LinkedIn socials + Component Dock credit).
- **Exactly two React islands** (`client:load`): `ThemeToggle` (Moon/Sun
  icon button — aria-label swaps "Switch to dark mode"/"Switch to light
  mode") and `NewsletterForm` (clear-on-submit without navigating, the
  same justification as barkly). Everything else zero-JS `.astro` markup.
- Tokens: full `--color-primary-50…900` blue scale redeclared in `@theme`
  after shared `tokens.css` (`#204be3` at 600; build test asserts shared
  `#4f46e5` absent) + cyan `#46dbf9`, night `#04091e`, ink `#222222`,
  paper `#f9f9ff`, mist `#f8fcff`, muted `#777777`; Poppins (display) +
  Roboto (body) via Google Fonts. Build-test note: Tailwind minifies
  hex (`#222222`→`#222`, `#777777`→`#777`) and only emits used `@theme`
  vars — assert the minified/used values.
- `src/components/Icon.astro` (from velocity/knotly, extended with a
  `rects` prop for the Smartphone geometry) renders 11 lucide geometries
  extracted from the reference repo: Moon, Sun (inline in the island),
  Apple, Smartphone (rect+path), BookOpen, Wrench, Headphones, Play,
  Quote, Star, Send (inline in the island). SocialLinks = the reference's
  3 inline SVG paths (GitHub, X, LinkedIn).
- All new files Prettier-formatted (`npx prettier --write apps/rocket
  openspec/specs/template-rocket`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Apps** → `apps/hatch` (react demo: componentdock-demo-hatch.surge.sh) — category "App Landing Page"
2. **Circles** → `apps/closeknit` (react demo: componentdock-demo-closeknit.surge.sh) — category "App Landing Page"
3. **Appson** → `apps/takeoff` (react demo: componentdock-demo-takeoff.surge.sh) — category "App Landing Page"

2,890 entries not started (README status: total 2928 · done 38 · wip 0 ·
todo 2890 — measured from `node scripts/readme-status.mjs` after marking
Appru done). Duplicate source lines stay `[ ]` until reached — when the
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
