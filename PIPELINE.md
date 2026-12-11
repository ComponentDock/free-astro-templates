# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 26 (2026-12-11). Iteration 0 = bootstrap (reference port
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
  iteration 26 = `apps/harvest`.
- **Current template:** `apps/harvest` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-11, iteration 26 — `apps/harvest`)

| Gate | Command | Result |
| ---- | ------- | ------ |
| Spec | `npx openspec validate --specs` | 27 passed, 0 failed (drift, expanda, lagoon, orbit, tears, vista, blaze, cloud, flick, scarlet, cove, nova, sky, azure, slice, punch, query, glitch, pop, glow, diamond, furhaven, pawcare, wagly, barkly, houndly, harvest) |
| Astro check | `npm run check` (`astro check` per app; harvest = 26 files) | 0 errors, 0 warnings, 0 hints — all 27 apps clean |
| Lint | `npx eslint .` | exit 0, 0 errors, 0 warnings (empty log) |
| Tests + coverage | `npx vitest run` | 69 test files, 351/351 passed; coverage statements 100% (319/319), branches 100% (82/82), functions 100% (197/197), lines 100% (289/289) |
| Build | `npm run build` | exit 0; all 27 apps built; `apps/harvest` 1 page → `dist/index.html` (56,679 B) |

Gate order: `npm run gate` = check → lint → build → test (exit 0 for the
whole chain). The build-output test builds `dist/` itself when it is
missing, so test and build can run in either order. Provenance sweep:
`grep -ri 'colorlib\|farmie' apps/harvest` = 0 hits (source name excluded
from `apps/*`, lives only in the spec/TEMPLATES.md/commits).

Iteration 26 fidelity notes:
- Three React islands: `ThemeToggle` (dark-mode flip),
  `NewsletterForm` (email clears on submit), `ContactForm` (4
  controlled fields — Your Name / Your Email / Subject / Message —
  reset on submit). Everything else static `.astro`: Karla (Google
  Fonts) headings, 14 sections in reference order, 4 benefit icon
  blocks, 4 numbered farm-to-table steps, 4 produce category cards,
  4 product cards (one Sale badge with struck-through $29.99),
  brand-green `#77b122` newsletter band, 6 practice cards with
  overlaid icon circles, 3 testimonials, 4 news posts, 5 certification
  badges, night `#303030` footer with address block.
- lucide icon geometry (ShoppingCart, Award, Tractor, Leaf, Sprout,
  Apple, Beef, Milk, Wheat, Flame, Send, MapPin, Phone, Mail,
  CalendarDays, BadgeCheck, Recycle) ported as inline SVG — extracted
  from the reference repo's `lucide-react/dist/esm/icons/*.mjs`
  (`__iconData.node`) instead of hand-tracing paths.
- Same `brand-muted` tree-shake rule as iteration 25: `#e8f5d5` is
  declared but unused in markup, so the build test asserts only the
  tokens utilities consume (`#77b122`, `#5c8a1a`, `#f8f9fa`,
  `#303030`).
- Carried lessons: React 19 types deprecate `FormEvent` — use
  `type SubmitEvent` from 'react' for form submit handlers; FAQ-style
  tests must assert the answer belonging to the question clicked.

## Backlog (top of TEMPLATES.md — first three `- [ ]`)

1. **Horse Club** → `apps/canter` (react demo: componentdock-demo-canter.surge.sh) — category "Animal & Pet"
2. **Leopet** → `apps/snoutly` (react demo: componentdock-demo-snoutly.surge.sh) — category "Animal & Pet"
3. **Pawpal** → `apps/groomly` (react demo: componentdock-demo-groomly.surge.sh) — category "Animal & Pet"

2,901 entries not started — 1,678 unique source templates / 1,693 unique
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
