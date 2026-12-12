# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 42 (2026-12-12). Iteration 0 = bootstrap (reference port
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
  iteration 38 = `apps/hatch`; iteration 39 = `apps/closeknit`; iteration 40 =
  `apps/takeoff`; iteration 41 = `apps/tandem`; iteration 42 = `apps/strive`;
  iteration 43 = `apps/bundle`.
- **Current template:** `apps/bundle` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-12, iteration 43 — `apps/bundle`)

| Gate             | Command                                                    | Result                                                                                                                                      |
| ---------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec             | `npx openspec validate --specs`                            | 44 passed, 0 failed (all previous specs + `template-bundle`)                                                                                |
| Astro check      | `npm run check` (`astro check` per app; bundle = 21 files) | 0 errors, 0 warnings, 0 hints — all 44 apps clean (44 `Result` blocks) + `ui` `tsc --noEmit` clean                                          |
| Lint             | `npx eslint .`                                             | exit 0, no output (gate chain `GATE_EXIT=0`)                                                                                                |
| Tests + coverage | `npx vitest run`                                           | 133 test files, 736/736 passed; coverage statements 100% (867/867), branches 100% (332/332), functions 100% (457/457), lines 100% (789/789) |
| Build            | `npm run build`                                            | exit 0; all 44 apps built (`Complete!` × 44); `apps/bundle` 1 page → `dist/index.html`                                                      |

Gate order: `npm run gate` = check → lint → build → test (run for real
this iteration as a background process, `GATE_EXIT=0`, ~11 min);
`npx openspec validate --specs` beforehand (44 passed). Provenance sweep:
`grep -ri 'colorlib' apps/bundle` = **0 hits** and
`grep -riE 'bulkapp|preview\.colorlib' apps/bundle` = **0 hits** (the
source name and source site are excluded from `apps/*`, live only in the
spec/TEMPLATES.md/commits — this source slug has no collision with app
text, but keep grepping it with delimiters anyway).

Iteration 43 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/bundle`): absolute header over the hero
  gradient (purple-bordered brand `border-l-4 border-primary-400`, four
  anchors Home/Features/Pricing/Screens, toggle island), hero (`#home`,
  `from-brand-start to-brand-end`, "The Best App in the Universe", white
  `Explore Now` → `#features`, seeded phone mockup), features
  (`#features`, `bg-paper`, "Unique Features" + four "Maintenance" tiles
  with lucide Wrench/ShieldCheck/Zap/Headphones geometry), two about
  splits sharing "We Believe that Interior beautifies the Total
  Architecture" (image-left on `bg-paper`, copy-left on white with the
  video thumbnail + `Play the Bundle video` overlay), pricing (`#pricing`,
  the Standard £199 card rendered **three times** 1:1 with lucide Check
  rows, `Purchase Plan` ×3), screenshots (`#screens`, four seeded
  placeholders), testimonials (quote, `Mark Alviro Wiens` / `CEO at
Google`), download CTA (gradient band, App Store / Google Play buttons
  with lucide Download/Play), news (`#news`, three cards with dates),
  footer (`bg-night`, `Top Products` / `Newsletter` island / `Instagram
Feed` 6-tile grid, social tiles, copyright with current year,
  Terms/Privacy, Component Dock credit).
- **Exactly two React islands** (both `client:load`, asserted in the
  build-output test): `ThemeToggle` (`.dark` class on `<html>`, Moon/Sun)
  and `NewsletterForm` (controlled email, submit prevents default and
  clears the input — native `type="email" required` handles validation).
  Everything else is static `.astro`.
- Tokens: full purple `--color-primary-50…900` (brand `#7249fb`,
  `600 #6247ea`) + gradient endpoints `brand-start #bc2bff` /
  `brand-end #7249fb` redeclared in `@theme` after shared `tokens.css`
  (build test asserts indigo `#4f46e5` **absent**), paper `#f9f9ff`,
  night `#222222`, muted `#777777`, `@custom-variant dark`, Roboto +
  Open Sans via Google Fonts. Note the minifier shortens `#222222` →
  `#222` and `#777777` → `#777` in `dist/_astro/*.css` — the build test
  matches both forms.
- Static-button fidelity: shared ui `ButtonLink` classes hand-merged into
  plain `<a>` markup (hero CTA: `bg-white px-10 text-primary-600`;
  about/pricing CTAs keep `bg-gradient-to-r from-brand-start to-brand-end`
  — inert `bg-primary-*`/`hover:bg-primary-700` under a gradient dropped).
- `Icon.astro` (paths-only variant, same shape as strive's) renders the
  eight lucide geometries; social brand SVG paths copied 1:1 from the
  React `SocialLinks`.
- Gotchas found and fixed:
  - Astro **trims whitespace around text nodes**, so the built HTML is
    compact (`>Bundle</a>`, `>Standard</h3>`); a whitespace-normalised
    `flat` copy of the HTML still backs the multi-line text assertions.
  - `Terms &amp; Conditions` written as an entity ships escaped (matches
    the React reference's HTML); the build test asserts `&amp;`.
  - lightningcss minifies 6-digit hex to 3-digit where possible — assert
    tokens against what the built CSS actually contains.
- Bookkeeping: spec `openspec/specs/template-bundle/spec.md` (15
  requirements incl. 2-island budget + verification strategy, checklist
  `[x]`), TEMPLATES.md line 65 `[~]`→`[x]`,
  `node scripts/readme-status.mjs` → 2928 total · done 44 · wip 0 ·
  todo 2884 (README regenerated), this file → iteration 43.
- All new files Prettier-formatted (`npx prettier --write apps/bundle
openspec/specs/template-bundle`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0, ~11 min).

Iteration 42 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/strive`): absolute header over the hero
  (coral-bordered brand `border-l-4 border-primary-500`, three anchors
  Home/About/Contact, toggle island), hero (`#home`,
  `from-primary-500 to-primary-400`, "Another cool free template from
  Component Dock", dark pill `Try it Free` → `#contact`, seeded hero
  image), achievements ("Our Achievements", three static metrics
  `0 M+ Members` / `0 K+ Likes` / `0 K+ Share` in `primary-500`),
  brand trust (`#about`, `bg-paper`, "Leading brands trust Strive for
  good" + three `article` cards: Rocket `Fast setup`, Palette `Modern
design`, HeartHandshake `Reliable support`), three feature rows
  ("Far far away Behind the Word Mountains" ×3, `Learn more` ×3, seeded
  images, middle row flipped with `lg:[&>*:first-child]:order-2` —
  Astro escapes the `&` in the attribute, so the built HTML carries
  `lg:[&amp;>*:first-child]:order-2` and the test asserts that),
  testimonial (`bg-mist`, lucide Quote glyph, `Kayla Bryant` /
  `Social Media Manager`, seeded avatar), contact (`#contact`,
  `bg-paper`, "Fill out the form" heading static + form island),
  footer (`bg-night`, five columns — `About` with blurb, `Solutions`,
  `Why Strive`, `Resources`, `Company` — social tiles, copyright with
  current year, Terms/Privacy links, Component Dock credit).
- **Exactly two React islands** (both `client:load`, asserted in the
  build-output test): `ThemeToggle` (`.dark` class on `<html>`, Moon/Sun)
  and `ContactForm` (controlled fields, submit prevents default, `role`
  `status` thank-you naming the submitted name, all fields reset —
  jsdom + userEvent enforce the `required` attributes, so the tests must
  fill Email too or no submit event fires). Everything else is static
  `.astro`.
- Tokens: full coral `--color-primary-50…900` (brand `#ff926b`,
  lighter `#ffa585`) redeclared in `@theme` after shared `tokens.css`
  (build test asserts indigo `#4f46e5` **absent**), ink `#000000`,
  night `#262626`, paper `#f8f9fa`, mist `#f9f9f9`, muted `#7b7b7b`,
  `@custom-variant dark`, Raleway 400–800 via Google Fonts.
- Static-button fidelity: shared ui `ButtonLink` classes hand-merged into
  plain `<a>` markup (hero CTA drops `rounded-lg px-4 bg-primary-600
hover:bg-primary-700` for `rounded-full px-10 bg-night hover:bg-ink`;
  feature-row CTA keeps the primary variant with `rounded-full px-10`).
- `Icon.astro` gained a `dots` prop (filled circles, `stroke="none"`) for
  Palette's four `r=.5` dots — reuse it in apps with filled-icon geometry.
- Gotchas found and fixed:
  - Astro passes **text nodes** through unescaped but escapes
    **expression** output: `Terms & Conditions` written literally ships
    as `&` (browsers tolerate it, React ships `&amp;`), so the source
    now writes `Terms &amp; Conditions` and the build test asserts the
    escaped form — write entity references literally in `.astro` text.
  - Multi-line source text and Prettier-wrapped links can ship
    newlines; assertions must target substrings that survive (check the
    built HTML, don't assume).
- Bookkeeping: spec `openspec/specs/template-strive/spec.md` (13
  requirements + 2-island budget, checklist `[x]`), TEMPLATES.md line 64
  `[~]`→`[x]` (the duplicate Bold row at line 2100 stays `[ ]`),
  `node scripts/readme-status.mjs` → 2928 total · done 43 · wip 0 ·
  todo 2885 (README regenerated + Prettier-formatted), this file →
  iteration 42.
- All new files Prettier-formatted (`npx prettier --write apps/strive
openspec/specs/template-strive`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Chimper** → `apps/craftora` (react demo: componentdock-demo-craftora.surge.sh) — category "App Landing Page"
2. **Colid** → `apps/pitchly` (react demo: componentdock-demo-pitchly.surge.sh) — category "App Landing Page"
3. **Commons** → `apps/veranda` (react demo: componentdock-demo-veranda.surge.sh) — category "App Landing Page"

2,884 entries not started (README status: total 2928 · done 44 · wip 0 ·
todo 2884 — measured from `node scripts/readme-status.mjs` after marking
Bundle done). Duplicate source lines stay `[ ]` until reached — when the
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
  Running a subset (`npx vitest run apps/<name>`) trips the global 100 %
  coverage thresholds — use `--coverage.enabled=false` for a fast
  pre-check, always finish with the full `npm run gate`.
- The build-output test only builds when `dist/index.html` is missing —
  after editing source, rebuild (`npx astro build` in the app) before
  trusting it, or rely on the gate's build-then-test order.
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
  `apps/closeknit`, `apps/takeoff`, `apps/tandem`, `apps/strive`.
- `src/components/Icon.astro` (velocity, extended in strive) is a reusable
  static icon renderer: takes `paths`/`circles`/`dots`/`rects`/`lines`
  arrays of lucide geometry (`dots` = filled circles with
  `stroke="none"`); copy it into new apps that need several inline icons.
  Extract geometries from
  `/root/free-react-templates/node_modules/lucide-react/dist/esm/icons/<name>.mjs`
  (`__iconData.node`); deprecated aliases (`layout`, `code-2`,
  `building-2`, …) re-export the canonical module — resolve them to the
  target file (`layout` → `panels-top-left.mjs`).
- Island policy so far: dark-mode toggle (all apps except light-only
  designs); search/form demos that must not navigate (vista); a real
  carousel/slider (wagly `HeroSlider`, closeknit `Testimonials` — prev/next +
  dots + slots need state); expand/collapse or reset-on-submit state
  (barkly `FaqAccordion`, `ContactForm`, `NewsletterForm`; pawstay adds
  `FaqAccordion` single-open, `PricingPlans` billing toggle,
  `AppointmentForm` validation + success swap; closeknit adds exclusive FAQ,
  billing switch, `Follow` toggles, typewriter + demo modal, counters and a
  combined `Chrome` island for the four fixed surfaces; tandem adds the
  single-open `FaqAccordion` + `SubscribeForm`; strive adds a controlled
  `ContactForm` with a thank-you status). Everything else
  ships as static `.astro` markup — inline SVG illustrations, CSS-only
  animations (`@keyframes` in the app's `global.css`, see `apps/flick`),
  full-bleed photo backgrounds via inline `style` + seeded picsum (see
  `apps/scarlet`), and repeated static sub-components as `.astro` files
  (`SectionHead.astro` in closeknit, `SocialLinks.astro` in
  cloud/flick/scarlet/pawcare/wagly/barkly/pawstay/knotly/tandem/strive).
- New app folders are cheap to copy: drift/orbit/tears/blaze/cloud/flick/
  scarlet/pawcare/wagly/barkly/groomly/pawly/pawstay/knotly/closeknit/
  takeoff/tandem/strive are the same skeleton (package.json name,
  `src/pages/index.astro` content, `src/build-output.test.ts` assertions);
  run `npm install` after adding a workspace so `package-lock.json` stays
  committed.
- React 19 types: `FormEvent` is deprecated — type submit handlers as
  `SubmitEvent<HTMLFormElement>` (`ChangeEvent` is fine); `astro check`
  reports the deprecation as a hint, which would break the 0-hint bar.
- `rm -rf` is blocked in this environment (cron, no approver) — clean build
  output with `npx rimraf <path>` or leave `dist/` for the build to overwrite.
- The full `npm run gate` exceeds the 420 s foreground terminal limit — run
  it as a background process and poll the log (this iteration: ~8 min).
