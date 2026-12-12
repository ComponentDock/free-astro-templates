# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 39 (2026-12-12). Iteration 0 = bootstrap (reference port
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
  iteration 38 = `apps/hatch`; iteration 39 = `apps/closeknit`.
- **Current template:** `apps/closeknit` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-12, iteration 39 — `apps/closeknit`)

| Gate             | Command                                                       | Result                                                                                                                                      |
| ---------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec             | `npx openspec validate --specs`                               | 40 passed, 0 failed (all previous specs + `template-closeknit`)                                                                             |
| Astro check      | `npm run check` (`astro check` per app; closeknit = 43 files) | 0 errors, 0 warnings, 0 hints — all 40 apps clean (40 `Result` blocks)                                                                      |
| Lint             | `npx eslint .`                                                | exit 0, 0 errors, 0 warnings (gate chain `GATE_EXIT=0`)                                                                                     |
| Tests + coverage | `npx vitest run`                                              | 120 test files, 655/655 passed; coverage statements 100% (801/801), branches 100% (308/308), functions 100% (421/421), lines 100% (728/728) |
| Build            | `npm run build`                                               | exit 0; all 40 apps built (`Complete!` × 40); `apps/closeknit` 1 page → `dist/index.html`                                                   |

Gate order: `npm run gate` = check → lint → build → test (run for real
this iteration, `GATE_EXIT=0`); `npx openspec validate --specs` afterwards.
Provenance sweep: `grep -ri 'colorlib' apps/closeknit` = **0 hits** (the
source name and source site are excluded from `apps/*`, live only in the
spec/TEMPLATES.md/commits).

Iteration 39 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/closeknit`): page chrome (skip link + scroll
  progress + preloader + back-to-top + cookie strip in one `Chrome` island,
  static mobile action bar), sticky blurred `Navbar` (three-circle wordmark,
  eight links, `Create your circle` CTA, mobile disclosure with Escape,
  shadow past 50 px, scroll-spy `aria-current`), Hero (`#top`, sky-gradient
  ground + two float blobs, badge with ping dot, h1 "Share with the people" +
  typewriter line `you actually meant` / `who were there` / `who will care`,
  solid/outline/play-disc controls, four stats, framed figure, local demo
  modal), counter band (`9 avg` / `100%` / `0` / `31 sec`), feed
  (`#feed`, five-post `columns-1 sm:columns-2` masonry with `Photo`/`Poll`
  badges and heart/comment counts), circles (`#circles`, six cards with
  `Private`/`Invite only` pills, single link target via `after:` overlay),
  people (`#people`, four gradient-avatar cards + `Follow` toggle), privacy
  (`#privacy`, six read-only switches whose `role="img"` name mirrors the
  status line + bordered call-out), pricing (`#pricing`, `role="switch"`
  billing toggle `$0/$5/$12` ↔ `$0/$50/$120` with derived notes, featured
  `Most Popular` ring), testimonials (`#testimonials`, 3/2/1-slot carousel,
  dots widen to `w-8`, arrows hidden at `lg`, 5 s autoplay paused on hover),
  FAQ (`#faq`, five exclusive rows, `+` disc rotates 45°), closing CTA
  (`#contact`, `#0284c7→#075985` gradient + white dot grid), footer
  (`gray-900` brand/link/newsletter columns + legal bar with the Component
  Dock credit).
- **Exactly nine React islands** (all `client:load`, asserted in the
  build-output test): `Chrome`, `Navbar`, `Hero`, `CounterBand`,
  `PeopleCards`, `PricingPlans`, `Testimonials`, `FaqAccordion`,
  `NewsletterForm`. Everything else is static `.astro` (SectionHead,
  Wordmark, Icon, Feed, Circles, People/Privacy/Pricing/Faq wrappers,
  ClosingCta, Footer, MobileCta).
- **SSR gotchas fixed before the first green build** (Astro server-renders
  islands, the React reference never did):
  - `window`/`document` in a `useState` initializer or during render crashes
    `astro build` — `motion.ts` reads `globalThis.matchMedia`, `Preloader`
    starts `loaded = true` and drops the sheet from its mount effect, and
    `useSlots` starts at the desktop slot count (1024) and syncs to the real
    viewport in its mount effect (which also keeps hydration mismatch-free).
  - `CounterBand` gained a `mounted` flag: server render + hydration frame
    print the settled strings the build emitted; only after mount does the
    band fall back to `0` and wait for the viewport — no hydration warning,
    and a no-JS visitor still sees the final figures.
- Tokens: the full `--color-primary-50…800` **sky** ramp (brand
  `#0284c7`, gradient end `#38bdf8`, CTA end `#075985`) plus the fuchsia
  `accent` ramp redeclared in `@theme` after shared `tokens.css` (build test
  asserts shared indigo `#4f46e5` **absent** from the emitted CSS), radii
  `.5–1.5 rem`, `shadow-soft`/`shadow-soft-lg`, `text-gradient`
  (`linear-gradient(90deg,#0284c7,#38bdf8)` after Tailwind's compile),
  `.btn-primary`/`.btn-secondary`/`.pill-*` component classes, Manrope
  300–800 via Google Fonts. Light-only (no theme toggle — same recorded
  deviation as the React port).
- Icons: lucide geometries extracted from the reference repo — static bands
  render them through `Icon.astro` (Heart, MessageCircle, ArrowRight, Phone,
  Mail, MapPin), islands inline their own SVGs (Menu/X, ArrowUp, Plus, Star,
  ChevronLeft/Right, Play, Check, X). Wordmark = three inline circles
  (`#0284c7`/`#38bdf8`/`#c026d3`), shared by the Navbar island and
  `Footer.astro` (rendered statically there — no extra island).
- Build-test gotchas: React SSR inserts an HTML comment between adjacent
  text nodes, so the price spans ship as `$<!-- -->0`; Tailwind compiles
  `to right` to `90deg` in the minified gradient — assert what actually
  ships. `FormEvent` is deprecated in the React 19 types — the newsletter
  island types its handler `SubmitEvent<HTMLFormElement>` (2 `astro check`
  hints otherwise).
- Bookkeeping: TEMPLATES.md line 61 `[~]`→`[x]`, `node scripts/readme-status.mjs`
  → 2928 total · done 40 · wip 0 · todo 2888 (README regenerated), this file
  → iteration 39.
- All new files Prettier-formatted (`npx prettier --write apps/closeknit
openspec/specs/template-closeknit`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Appson** → `apps/takeoff` (react demo: componentdock-demo-takeoff.surge.sh) — category "App Landing Page"
2. **Appy** → `apps/tandem` (react demo: componentdock-demo-tandem.surge.sh) — category "App Landing Page"
3. **Bold** → `apps/strive` (react demo: componentdock-demo-strive.surge.sh) — category "App Landing Page"

2,888 entries not started (README status: total 2928 · done 40 · wip 0 ·
todo 2888 — measured from `node scripts/readme-status.mjs` after marking
Circles done). Duplicate source lines stay `[ ]` until reached — when the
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
- **Islands are server-rendered by `astro build`** — never read `window` /
  `document` in a `useState` initializer or during render (build crash);
  start state SSR-safe and sync from a mount effect, and keep the first
  client render identical to the emitted HTML (see `Chrome.Preloader`,
  `Testimonials.useSlots`, `CounterBand`'s `mounted` flag in
  `apps/closeknit`). React SSR also emits `<!-- -->` between adjacent text
  nodes (`$<!-- -->0`) — assert what actually ships.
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
  itself keys the design on a pink/red/orange/indigo/sky `primary-*` scale
  (see React `apps/groomly`, `apps/velocity`, `apps/knotly`,
  `apps/closeknit`), redeclare the whole `--color-primary-*` range in the
  app's `@theme` AFTER the tokens.css import (later `@theme` wins) and
  assert in the build test that the shared indigo `#4f46e5` is absent — see
  `apps/groomly`, `apps/flowly`, `apps/velocity`, `apps/knotly`,
  `apps/closeknit`.
- `src/components/Icon.astro` (velocity) is a reusable static icon
  renderer: takes `paths`/`circles`/`lines` arrays of lucide geometry —
  copy it into new apps that need several inline icons. Extract geometries
  from `/root/free-react-templates/node_modules/lucide-react/dist/esm/icons/<name>.mjs`
  (`__iconData.node`); deprecated aliases (`code-2`, `building-2`, …)
  re-export the canonical module and carry no `__iconData`.
- Island policy so far: dark-mode toggle (all apps except light-only
  designs); search/form demos that must not navigate (vista); a real
  carousel/slider (wagly `HeroSlider`, closeknit `Testimonials` — prev/next +
  dots + slots need state); expand/collapse or reset-on-submit state
  (barkly `FaqAccordion`, `ContactForm`, `NewsletterForm`; pawstay adds
  `FaqAccordion` single-open, `PricingPlans` billing toggle,
  `AppointmentForm` validation + success swap; closeknit adds exclusive FAQ,
  billing switch, `Follow` toggles, typewriter + demo modal, counters and a
  combined `Chrome` island for the four fixed surfaces). Everything else
  ships as static `.astro` markup — inline SVG illustrations, CSS-only
  animations (`@keyframes` in the app's `global.css`, see `apps/flick`),
  full-bleed photo backgrounds via inline `style` + seeded picsum (see
  `apps/scarlet`), and repeated static sub-components as `.astro` files
  (`SectionHead.astro` in closeknit, `SocialLinks.astro` in
  cloud/flick/scarlet/pawcare/wagly/barkly/pawstay/knotly).
- New app folders are cheap to copy: drift/orbit/tears/blaze/cloud/flick/
  scarlet/pawcare/wagly/barkly/groomly/pawly/pawstay/knotly/closeknit are the
  same skeleton (package.json name, `src/pages/index.astro` content,
  `src/build-output.test.ts` assertions); run `npm install` after adding a
  workspace so `package-lock.json` stays committed.
- React 19 types: `FormEvent` is deprecated — type submit handlers as
  `SubmitEvent<HTMLFormElement>`.
- `rm -rf` is blocked in this environment (cron, no approver) — clean build
  output with `npx rimraf <path>` or leave `dist/` for the build to overwrite.
- The full `npm run gate` exceeds the 420 s foreground terminal limit — run
  it as a background process and poll the log.
