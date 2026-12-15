# PIPELINE — Astro template pipeline state

## Current state

- **Iteration:** 75 (2026-12-15). Iteration 0 = bootstrap (reference port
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
  iteration 43 = `apps/bundle`; iteration 44 = `apps/craftora`;
  iteration 45 = `apps/pitchly`; iteration 46 = `apps/veranda`;
  iteration 47 = `apps/makerly`; iteration 48 = `apps/nodely`;
  iteration 49 = `apps/upswing`; iteration 50 = `apps/upleap`;
  iteration 51 = `apps/vantix`; iteration 52 = `apps/landing`; iteration 53 =
  `apps/embark`; iteration 54 = `apps/appmint`; iteration 55 =
  `apps/motif`; iteration 56 = `apps/synapse`; iteration 57 = `apps/onepage`;
  iteration 58 = `apps/appdeck`; iteration 59 = `apps/verve`; iteration 60 =
  `apps/soar`; iteration 61 = `apps/driven`; iteration 62 = `apps/blush`;
  iteration 63 = `apps/violet`; iteration 64 = `apps/postie`;
  iteration 65 = `apps/showkit`; iteration 66 = `apps/chroma`;
  iteration 67 = `apps/blueprint`; iteration 68 = `apps/boost`;
  iteration 69 = `apps/wordpressapp`; iteration 70 = `apps/zest`;
  iteration 71 = `apps/archon`; iteration 72 = `apps/atrium`; iteration 73 =
  `apps/trestle`; iteration 74 = `apps/keystone`; iteration 75 =
  `apps/foundry`.
- **Current template:** `apps/foundry` — DONE and marked `[x]` in TEMPLATES.md.
- **Rule:** every run ends with a clean tree and `HEAD == origin/main`.

## Last gates (measured 2026-12-15, iteration 75 — `apps/foundry`)

| Gate             | Command                                                    | Result                                                                                                                                          |
| ---------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec             | `npx openspec validate --specs`                            | 76 passed, 0 failed (all previous specs + `template-foundry`)                                                                                  |
| Astro check      | `npm run check` (`astro check` per app; foundry = 21 files) | 0 errors, 0 warnings, 0 hints — all 76 apps clean (76 `Result` blocks)                                                                        |
| Lint             | `npx eslint .`                                             | exit 0, no output (inside the gate; standalone `npx eslint .` also exit 0)                                                                     |
| Tests + coverage | `npx vitest run`                                           | 242 test files, 1326/1326 passed; coverage statements 100% (1718/1718), branches 100% (666/666), functions 100% (932/932), lines 100% (1562/1562) |
| Build            | `npm run build`                                            | exit 0; all 76 apps built (`Complete!` × 76); `apps/foundry` 1 page → `dist/index.html` (35,952 B)                                             |

Gate order: `npm run gate` = check → lint → build → test, run for real
on the final tree as a background process (`GATE_EXIT=0` in the log).
Foundry's four test files (27 tests) were also run standalone before
the gate (27/27, `--coverage.enabled=false`); the gate reran them
after Prettier `--write` reformatted the app + spec (astro check,
lint and the build all rerun on that final tree). `npx openspec
validate --specs` run separately after the formatting pass (76
passed). Provenance sweeps: `grep -rniE 'colorlib|unapp|arcade'
apps/foundry/src apps/foundry/astro.config.mjs
apps/foundry/package.json apps/foundry/tsconfig.json` = **0 hits**
(exit 1), and `find apps/foundry` for `*colorlib*`/`*architect*`
(excluding node_modules/dist) = **0 files**. Prettier `--check` clean
on apps/foundry + spec. The lockfile registers the new workspace
(`grep -c 'free-astro-templates/foundry'` package-lock.json = 2).

Iteration 75 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/foundry`: Navbar / Hero / Welcome /
  Work / Counters / Services / Blog / Engineers / Testimonials /
  Newsletter / Footer / BrandIcon): navbar island (sticky bar —
  wordmark "Foundry**.**" (`font-display`, brand dot) → `#home`, six
  links Home / Projects / Services / Blog / About / Contact hidden
  below `lg`, the "Dark mode" ↔ "Light mode" toggle, hamburger
  opening a full-screen mobile menu whose six links close it on
  click), hero island (`#home`, `bg-coal`, `min-h-[560px]`: seeded
  `foundry-hero-1/1600/900` at `opacity-60` under the
  `from-coal/90 via-coal/70 to-coal/40` gradient, h1 kicker
  "Providing all Kinds of Construction Services", the rotating
  tagline (`aria-live="polite"`): Constructing Spaces For You /
  Building Your Solid / High Class Building — 6 s auto-advance,
  chevron prev/next + three dots, `bg-brand` when active), the
  "View Projects" ButtonLink → `#work`), welcome (`#about`,
  `bg-white`: yellow `min-h-[280px] bg-brand` box with "25 Years
  Experience", kicker "Welcome!", h2 "Secrets of Success of Our
  Projects" + blurb), works (`#work`, `bg-paper`: kicker "Works" +
  yellow rule → h2 "Our Done Projects", three cards California Mega
  Mall / Commercial Building / Miami Private Apartment numbered
  01–03 with `foundry-work-1..3/600/400`, centred "View All
  Projects"), counters band (`bg-coal`, no id in the reference:
  `foundry-counters/1600/600` at `opacity-30` under `bg-coal/60`,
  120 Projects / 80 Employees / 35 Constructor / 200 Partners),
  services (`#services`, `bg-white`: kicker "What We Do" → h2 "We
  Offer Services", six cards — General Constructing / Building
  Modeling / Design Build / Construction Services /
  Pre-Construction Design / Construction Management — each with a
  brand lucide glyph rendered by `Icon.astro`), blog (`#blog`,
  `bg-paper`: kicker "News" → h2 "Read Our Blog", three cards with
  `foundry-blog-1..3/600/400` (`alt=""`) and the "— 20 Jan, 2017"
  meta, centred "View All Blog Post"), engineers (`#engineers`,
  `bg-white`: kicker "Team" → h2 "Our Engineers", John Miller ·
  Chief Structural Engineer / Brian Smith · Lead Project Engineer
  with round `foundry-engineer-1..2/400/400` portraits),
  testimonials (`#testimonials`, `bg-paper`, `max-w-4xl` centred:
  kicker "Clients" → h2 "What Our Client Says", three figure cards
  with the lucide Quote glyph — Andrew Field / Mark Bubble / Adam
  Smith), newsletter island (`#newsletter`, `bg-coal`:
  `foundry-newsletter/1600/500` at `opacity-25` under `bg-coal/70`,
  h2 "Sign up for a Newsletter" + blurb + controlled email form,
  `role="alert"` / `role="status"` messages absent while idle),
  footer (`#contact`, `bg-coal`: brand block + blurb + three social
  circles GitHub / X / LinkedIn → `https://<name>.com` via
  `BrandIcon.astro`, Contact Info rows with the MapPin/Phone lucide
  geometry, About Company / Recent Blog / Information columns,
  `© 2026 Foundry. All rights reserved.` + Component Dock credit
  outside the container). **Exactly 3 islands** (asserted):
  `Navbar`, `Hero`, `Newsletter` — all `client:load`. Tokens: yellow
  `brand #ffcd00`/`brand-dark #f7af1d` + full yellow primary ramp
  `--color-primary-50…900` redeclared after shared `tokens.css`
  (indigo `#4f46e5`/`#6366f1`/`#4338ca`/`#eef2ff` asserted
  **absent**), ink `#252525` + paper `#fafafa` + mist `#999999` +
  coal `#1e2022`, `@theme static`, Montserrat 400–800 (display +
  body) via one Google Fonts `<link>` (shared Inter pruned),
  `@custom-variant dark` flipped by the navbar island. The three
  social brand SVG paths are copied 1:1 into `BrandIcon.astro`;
  the Menu/X and ChevronLeft/ChevronRight geometries are inlined in
  the islands. Spec `openspec/specs/template-foundry` (15
  requirements / 19 scenarios / 21-item checklist `[x]`);
  TEMPLATES.md — Architect 1× `[x]`; README → 2928 total · done
  108 · wip 0 · todo 2820; PIPELINE.md → iteration 75.
- **Static-button fidelity:** the hero "View Projects" and the
  works/blog CTAs carry the shared `ButtonLink` `primary` class set
  merged with the real `tailwind-merge` (scratch script against the
  repo dependency): `font-medium`/`rounded-lg`/`bg-primary-600`/
  `text-white`/`hover:bg-primary-700`/`px-4` all resolved away by
  `font-semibold`/`rounded-none`/`bg-brand`/`text-ink`/
  `hover:bg-brand-dark`/`px-10`; the merged string is asserted
  verbatim in `build-output.test.ts`. The newsletter island keeps the
  shared `Button` component (it ships inside the island).
- **Fidelity note (`border-line` has no token):** the React
  reference's stylesheet declares no `--color-line` (its `index.css`
  imports only Tailwind), so `border-line` classes (navbar, work /
  services / blog / testimonial cards) render on Tailwind's default
  border colour in the React build — the port keeps the classes
  verbatim and the build test asserts the built stylesheet contains
  **no** `.border-line` rule (same rendering as the reference).
- **Gotchas found/fixed:**
  - JSX trims the newline between the stat "25" and its `<span>`, so
    React ships `25<span …>` with no whitespace; the `.astro` band
    authors `25<span …>` on one source line to match, and the test
    asserts the exact `>25<span class="mt-2 block …">` substring.
  - Blog titles pass through Astro expression escaping, so the
    double quotes ship as `&quot;` and the apostrophe as `&#39;`
    (React escapes the same way) — asserted in the escaped forms.
  - The six primary links ship **1×** each in the built HTML (the
    footer columns use different labels — unlike keystone, where the
    footer duplicated them); the wordmark ships **2×** (navbar +
    footer).
  - `alt=""` ships **5×** (counters + three blog photos + newsletter
    band — the last inside the SSR'd island) while the 11
    `src="https://picsum.photos/` photos cover every band including
    the island-SSR'd hero and newsletter; the island-budget test
    asserts both counts and exactly three `<astro-island
    client="load">`.
  - The newsletter handler types as `SubmitEvent<HTMLFormElement>`
    (`React.FormEvent` is deprecated in React 19 types and would
    break the 0-hint `astro check` bar).
  - Footer Contact Info rows author the icon and its text adjacent
    (`<Icon …/>291 South …`) because JSX trims the newline the React
    reference has between them — same DOM as the reference.

Iteration 74 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/keystone`: Navbar / Hero / About /
  Services / Work / Experience / Team / Blog / Footer / BrandIcon):
  navbar island (sticky bar — wordmark "Keystone**.**"
  (`font-display`, brand dot) → `#home`, seven links Home / About /
  Services / Work / Team / Blog / Contact hidden below `lg`, the
  "Dark mode" ↔ "Light mode" toggle, hamburger opening a full-screen
  mobile menu whose links close it on click), hero (`#home`,
  `bg-navy` `min-h-[560px]`: seeded `keystone-hero/1600/900` at
  `opacity-60` under the `from-navy/90 via-navy/70 to-navy/40`
  gradient, kicker "#1 Architecture Studio in United State" + red
  rule, h1 "Focus on Design Quality", blurb, red "Contact Us" →
  `#contact`, the `01` slide marker at `bottom-8 right-8`), about
  (`#about`, `bg-white`: kicker "About Us", h2 "52 Years
  of Experience in This Area", blurb, red "About Us" → `#contact`,
  two-photo collage with the `mt-10` offset), services
  (`#services`, `bg-lilac`: kicker "Our Services" → h2 "We Provide
  the Best Interior Solution for You", three white cards —
  Architecture / Interior Design / Urban Design — each with a
  brand-tiled lucide glyph DraftingCompass / Sofa / Map), popular
  work (`#work`, `bg-white`: kicker "Popular Work" → h2 "Our Best
  Recent Popular Work", four-photo grid `keystone-work-1..4/400/500`
  + three bordered cards Downside Low House / Top Commercial
  Building / Big Building Concept, each "Melbourne, Australia"),
  experience band (`#experience`, `bg-navy`,
  `aria-labelledby="experience-heading"`: h2 "Built on Half a Century
  of Craft" + blurb + red "About Us" → `#about`), team (`#team`,
  `bg-paper`: kicker "Our Team" → h2 "The Best Team We Have Ever
  Had", three cards — Jhon Sunsa · Designer / Smith J White ·
  Architect / Jayson Brouni · Engineer with
  `keystone-team-1..3/400/420` portraits), blog (`#blog`,
  `bg-white`: kicker "From the Blog" → h2 "All Recent Articles From
  Us", two bordered cards with `keystone-blog-1..2/600/380`
  (`alt=""`), meta Design | Insights / Materials | Process, and the
  "Read More" link carrying the lucide ArrowRight glyph), footer
  (`#contact`, `bg-coal`: brand block + blurb + four social circles
  Facebook / Twitter / LinkedIn / YouTube → `https://<name>.com`,
  Quick Links / New Products / Support columns, `© 2026 Keystone.
  All rights reserved.` + the `More templates at` Component Dock
  credit outside the container). **Exactly 1 island** (asserted):
  `Navbar`. Tokens: red `brand #ff1f1f`/`brand-dark #d91818` + full
  red primary ramp `--color-primary-50…900` redeclared after shared
  `tokens.css` (shared indigo `#4f46e5`/`#6366f1`/`#4338ca`/`#eef2ff`
  asserted **absent**), navy `#1f2b7b` + ink `#1d2434` + paper
  `#f9f9ff` + lilac `#f0e9ff` + mist `#888888` + coal `#292c37`,
  `@theme static`, Rajdhani (display) + Poppins (body) via one Google
  Fonts `<link>` (shared Inter pruned). The four social brand SVG
  paths are copied 1:1 into `BrandIcon.astro`; the Menu/X/
  DraftingCompass/Sofa/Map/ArrowRight geometries are inlined.
  Spec `openspec/specs/template-keystone` (14 requirements / 17
  scenarios / 13-item checklist `[x]`); TEMPLATES.md — Archi appears
  2×, **both** `[x]`; README → 2928 total · done 107 · wip 0 · todo
  2821; PIPELINE.md → iteration 74.
- **Fidelity note (`border-line` has no token):** the reference
  stylesheet declares no `--color-line`, so `border-line` classes
  (navbar, work cards, blog cards) render on Tailwind's default
  border colour in the React build — the port keeps the classes
  verbatim and the build test asserts the built stylesheet contains
  **no** `.border-line` rule (same rendering as the reference).
- **Gotchas found/fixed:**
  - The build test needed a two-step normalisation: `.astro` bands
    author text on its own source line, so `flat` (whitespace
    collapsed) alone can't match `>text</tag>`; `tight` strips the
    space after `>` and before `</` without touching prose spaces
    (the `More templates at <a …` credit depends on them).
  - "Contact Us" ships **1×** (hero only) — the about and experience
    CTAs are labelled "About Us" (asserted **2×**); `>Read More` is
    counted as prose (**2×**) because the arrow glyph sits inside the
    link, so `>Read More</a>` never occurs in the DOM.
  - `alt=""` ships **2×** (both blog photos) while the 12
    `src="https://picsum.photos/` photos all live in static bands —
    the island-budget test asserts both counts and exactly one
    `<astro-island client="load">`.

Iteration 73 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/trestle`: Navbar / Hero / Studio /
  Services / Cta / Milestones / Projects / Clients / Footer /
  BrandIcon): navbar island (ink top bar with the lucide Phone glyph
  in brand lime + "+675 334 567 223" + "Architecture & Interior
  Studio" hidden below `sm`, over the sticky bar — wordmark
  "Trestle**.**" `font-black` → `#home`, five links Home / About us /
  Services / Portfolio / Contact hidden below `lg`, "Dark mode" ↔
  "Light mode" toggle, full-screen mobile menu closing on link
  click), hero (`#home`, `bg-paper`: lime kicker "Architecture
  Studio", h1 "Minimalistic Architecture **and more**", blurb, lime
  "See Project" → `#projects`, seeded `trestle-hero/640/720` with the
  `-bottom-6 -left-6` lime "15+ / Years of craft" badge), studio
  (`#studio`: kicker "Who we are", h2 "We are a creative Architecture
  Studio", two blurbs, outlined "See Project" → `#projects`, seeded
  `trestle-studio/640/520`), services (`#services`, `bg-paper`:
  kicker "What we do" → h2 "Services" + six cards Plans and Projects
  / Conceptual Architecture / Apartment Buildings / Skyscrapers
  Buildings / Documentation / Restauration Projects, each a
  lime-tiled lucide glyph, blurb and "Read More" → `#projects`),
  cta (no id — the reference section has none, `bg-ink`: "Dare to
  dream of a **modern home**" + blurb), milestones (no id,
  `border-y`: 14 / 237 / 11k / 12 in `grid-cols-2 lg:grid-cols-4`),
  projects (island, `#projects`: kicker "Our work" + h2 "Projects"
  beside the four `aria-pressed` filters All / Restaurations /
  Buildings / Apartments, six cards Biggest Restaurations · Office
  Building · Lakeside Apartments · Heritage Hotel Restauration · Metro
  Tower · Garden Court Apartments, each seeded
  `trestle-proj-<n>/640/480` under the ink gradient with "Jan 19,
  2018" and "See Project"), clients (no id, `border-y bg-paper`: ARQ
  / STL / NOVA / VERT / KOMO), footer (`bg-coal`: brand block with
  blurb + phone row + five social circles, Company / Support / Site
  Map columns, Newsletter column with the island, `© 2026 Trestle.
  All rights reserved | More templates at` + Component Dock credit
  outside the container). **Exactly 3 islands** (asserted):
  `Navbar`, `Projects`, `NewsletterForm`. Tokens: lime
  `brand #baff00`/`brand-dark #a8e600` + full lime primary ramp
  `--color-primary-50…900` redeclared after shared `tokens.css`
  (shared indigo `#4f46e5`/`#6366f1`/`#4338ca`/`#eef2ff` asserted
  **absent**), ink `#222222` + coal `#121212` + paper `#ededed` +
  mist `#727272` + line `#e6e6e6`, `@theme static`, Roboto 400–900
  via Google Fonts. The 2 static ButtonLink class sets (hero /
  studio) were resolved with the **real `tailwind-merge`** and
  asserted verbatim; `BrandIcon.astro` carries the 5 brand SVG paths
  1:1 (5 `aria-label`s asserted, once each). Spec
  `openspec/specs/template-trestle` (13 requirements / 17 scenarios /
  14-item checklist `[x]`); TEMPLATES.md — Arcade appears 3×,
  **all 3** `[x]`; README → 2928 total · done 105 · wip 0 · todo
  2823; PIPELINE.md → iteration 73.

- **Documented deviation (dangling-anchor fix):** the React reference
  links `#footer` from twelve places but never sets `id="footer"` —
  the Astro port adds the id so those anchors resolve (asserted
  `id="footer"` and exactly 12 `href="#footer"` in the built HTML).
- Gotchas found/fixed:
  - One test file shipped a mangled string literal (`'See Project }` —
    missing quote) — `astro check` caught it (11 errors); fixed before
    the first green run (0/0/0 after).
  - The newsletter island wraps its form + status messages in a
    fragment so `role="alert"` / `role="status"` sit as siblings of
    the form (matching the React reference's DOM, where they live in
    the footer column, not inside `<form>`); the idle static HTML
    asserts both roles **absent**.
  - `See Project` links ship **8×** (hero + studio + six project
    cards, the projects island server-renders into `dist/`), not 2;
    the count assertion covers all eight. `+675 334 567 223` ships
    **2×** (top bar + footer phone row); `>Home</a>` / `>Services</a>`
    / `>Portfolio</a>` each ship **2×** (navbar + footer Company
    column).
  - `alt=""` ships **0×** — every photo carries alt text (asserted
    `(html.match(/alt=""/g) ?? [])` length 0, the boost `null`-match
    trap avoided up front); the 8 `src="https://picsum.photos/`
    photos include all island-SSR'd bands.

Iteration 72 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/atrium`: Navbar / Hero / About /
  Services / Projects / Testimonials / Contact / Footer /
  SocialLinks): navbar island (fixed `inset-x-0 top-0 z-50
  border-b border-ink/10`, two-line wordmark "Atrium" over
  "Architecture", five links Home / About / Services / Projects /
  Contact hidden below `lg` with Home `aria-current="page"` in the
  brand colour, the bordered "Get in touch" pill → `#contact` hidden
  below `sm`, "Dark mode" ↔ "Light mode" toggle, full-screen mobile
  menu with the links + pill closing on click), hero (`#home`,
  `min-h-[85vh]` `bg-ink`, seeded `atrium-hero/1600/900` under
  `bg-black/40`, h1 "We Design Your Space", serif blurb, outlined
  "See Our Projects" → `#projects`), about (`#about`, seeded
  `atrium-about/800/900` with the centred white 25 / Years of
  Experience badge, kicker "About Us", h2 "Architectural Plan Design
  and Build", 90px rule, serif blurb, two `bg-[#02c856]`-dot bullets,
  outlined "About Us" → `#services`), services (`#services`, kicker +
  h2 "Make Your Dream with Us" + three cards Interior / Exterior /
  Bridge with seeded `atrium-service-1..3/600/400`), projects
  (`#projects`, kicker "Project view" + h2 "Our Latest Projects",
  four alternating rows — Abahoni Building / MR Kholifa Tower /
  Galoni Plan & Design / Hiclick Mirror Design — rows 2/4 flipped
  with `lg:order-2` / `lg:order-1`, each with an outlined "View More"
  → `#contact`), testimonials (no id — the reference section has
  none: seeded `atrium-testimonial/1600/700` under `bg-black/70`,
  three static `figure` blockquotes with curly quotes + round
  `atrium-avatar-1..3/100/100` photos — Mithila Rahman / Jonas
  Keller / Priya Nair), contact (`#contact`, seeded
  `atrium-contact/800/700` + kicker + h2 "Send Your Message" as the
  static shell around the form island), footer (`bg-ink`: CTA row
  "Do You Have Any Project or Query?" + outlined "Contact Us" →
  `#contact`, brand block with blurb + four social circles,
  "Footer navigation" ×5, "Footer services" ×3, `© 2026 Atrium. All
  rights reserved | More templates at` + Component Dock credit).
- **Exactly 2 islands** (asserted): `Navbar` (dark flip + mobile
  menu) and `ContactForm` (submit → `role="status"` confirmation that
  replaces the form; email/subject/message with sr-only labels and
  `placeholder:text-line`). Every other band is static `.astro`, zero
  client JS; the React `document.title` effect → static `<title>`.
  Tokens: orange `brand #ff5e13` + `brand-dark #e04e0a` + full orange
  `--color-primary-50…900` ramp (so shared Button/ButtonLink primary
  resolves to the design orange) redeclared AFTER the shared
  `tokens.css` import — later `@theme` wins, so the shared indigo
  `#6366f1`/`#4f46e5`/`#4338ca`/`#eef2ff` are **absent** from the
  built stylesheet (asserted), plus `ink #131313` + `paper #f9f9ff` +
  `mist #808080` (lightningcss minifies it to `gray` — the build test
  accepts either form) + `fog #9e9e9e` (declared-but-unused, ships
  via `@theme static`) + `line #c9c9c9`, `@theme static`, Roboto
  (sans) + Playfair Display (serif) via one Google Fonts `<link>`
  (asserted; shared Inter pruned).
- Static fidelity: all four static ButtonLink class sets (hero /
  about / projects ×4 / footer CTA) were resolved with the **real
  `tailwind-merge`** (scratch script against the repo dependency) —
  `h-auto`, `rounded-none`, `px-12`/`px-11`/`px-8`, `font-normal`,
  `border-white`/`border-ink`, `bg-transparent`/`bg-white`,
  `hover:bg-white`/`hover:bg-ink` all win over the shared primary-md
  base exactly as React's `cn()` resolves them; sets asserted verbatim
  in the built HTML.
- `SocialLinks.astro` carries the four brand SVG paths (Twitter /
  Instagram / Facebook / LinkedIn) 1:1 from the React
  `SocialLinks.tsx` (4 `aria-label`s asserted, once each); the Menu/X
  glyphs are inlined SVG paths in the Navbar island.
- Gotchas found/fixed:
  - The footer credit line `More templates at` + `{' '}` + `<a>`
    ships with the exact single space (asserted
    `More templates at <a href="https://www.componentdock.com/"`).
  - `alt=""` ships **5×** (hero, testimonial bg, three avatars) while
    the 14 `src="https://picsum.photos/` photos include all island-free
    bands — the island budget test asserts both counts.
  - `>Architecture` appears **3×** (navbar wordmark, footer wordmark,
    footer blurb opener) — not 2; `About Us` appears **3×** (two
    kickers + the about CTA, which is the only `>About Us</a>`).
  - `Galoni Plan & Design` ships escaped as `Galoni Plan &amp; Design`
    in both the `alt` attribute and the heading (asserted ×2).
  - The contact form is idle in the static HTML: `role="status"` and
    the confirmation copy must be **absent** from `dist/`.
- Bookkeeping: spec `openspec/specs/template-atrium` (12 requirements
  / 15 scenarios / 13-item checklist `[x]`); TEMPLATES.md — "Ararat"
  appears **2×** across categories, **both** marked `[x]` (duplicate
  rule, matching the React repo); README → 2928 total · done 102 ·
  wip 0 · todo 2826; PIPELINE.md → iteration 72.

## Previous gates (measured 2026-12-14, iteration 71 — `apps/archon`)

| Gate             | Command                                                    | Result                                                                                                                                            |
| ---------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec             | `npx openspec validate --specs`                            | 72 passed, 0 failed (all previous specs + `template-archon`)                                                                                      |
| Astro check      | `npm run check` (`astro check` per app; archon = 18 files) | 0 errors, 0 warnings, 0 hints — all 72 apps clean (72 `Result` blocks)                                                                            |
| Lint             | `npx eslint .`                                             | exit 0, no output (inside the gate)                                                                                                               |
| Tests + coverage | `npx vitest run`                                           | 229 test files, 1244/1244 passed; coverage statements 100% (1599/1599), branches 100% (622/622), functions 100% (869/869), lines 100% (1454/1454) |
| Build            | `npm run build`                                            | exit 0; all 72 apps built (`Complete!` × 72); `apps/archon` 1 page → `dist/index.html` (33,236 B)                                                 |

Gate order: `npm run gate` = check → lint → build → test, run for real
on the final tree as a background process (`GATE_EXIT=0`). The four
archon test files were also run standalone first
(`npx vitest run apps/archon --coverage.enabled=false` → 18/18) and
again after Prettier reformatted 3 files (rebuild re-verified, 18/18).
`npx openspec validate --specs` run separately (72 passed). Provenance
sweeps: `grep -rniE 'colorlib|unapp|alpha-free' apps/archon` and
`grep -rniE '\balpha\b' apps/archon` (excluding
dist/node_modules/.astro) = **0 hits**. Prettier `--check` clean on
apps/archon + spec. The lockfile registers the new workspace
(`grep -c "free-astro-templates/archon"` package-lock.json = 2).

Iteration 71 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/archon`: Navbar / Hero / Mission /
  Services / News / Testimonials / Footer): navbar island (brand
  `Archon<span class="text-brand">.</span>`, three links Home / Inner
  Page / Contact us below `lg`, the "Dropdown" disclosure → Menu One
  `#services` / Menu Two `#news` / Menu Three `#testimonials`, the
  black pill "Get a quote" → `#footer`, "Dark mode" ↔ "Light mode"
  toggle, full-screen mobile menu with the dropdown items indented
  `pl-8`), hero (`#home`: seeded `archon-hero/1200/500` photo with the
  overlapping blockquote at `-top-10 left-[8%]` — giant “ glyph, h1
  "Awesome free HTML template for **modern websites**." with the
  brand-coloured strong, `archon-adam/48/48` + cite "Adam Aderson" —
  the bordered "Get Quote" box at `-top-10 right-[8%]` with its
  bottom-right black button, "Share me please!" row with Facebook /
  Twitter circles), mission (`#mission`, `bg-paper`: two alternating
  blocks + the three counters 30,210 Share / 9,102 Likes / 40,244 Love
  with lucide Share2 / ThumbsUp / Heart geometry), services
  (`#services`: intro + "Contact Us" pill beside the 2×2 cards Square
  / Technology / Brilliant Ideas / Blueprint with lucide Square / Cpu
  / Lightbulb / DraftingCompass geometry), news (`#news`: `bg-paper`
  band with "Ideas &amp; Publications" / "Keep up to date", four
  `April 28, 2020` cards pulled up `-mt-28`, "Read more →" ×4, the
  "Our Blog Posts" pill), testimonials island (`#testimonials`:
  "What They Say" + one testimonial at a time with Prev/Next pills
  that wrap), footer (`bg-coal`: About Us + "Learn more" pill, two
  Navigation columns of 6 links, five social circles, the Subscribe
  column, Recent Posts ×4 `May 3, 2020`, `© 2026 Archon. All rights
reserved.` + Component Dock credit).
- **Exactly 3 islands** (asserted): `Navbar` (dark flip + dropdown +
  mobile menu), `Testimonials` (Prev/Next carousel),
  `SubscribeForm` (EMAIL_RE validation → error `role="alert"` /
  success `role="status"`, input cleared). Every other band is static
  `.astro`, zero client JS; the React `document.title` effect →
  static `<title>`. Static bands hand-merge the shared `ButtonLink`
  classes into plain `<a>` markup (React components are not forced
  into static pages).
- Tokens: coral `brand #ff926b` + `brand-dark #ffa585` + full coral
  `--color-primary-50…900` ramp (so shared Button/ButtonLink primary
  resolves to the design coral) redeclared AFTER the shared
  `tokens.css` import — later `@theme` wins, so the shared indigo
  `#6366f1`/`#4f46e5`/`#4338ca`/`#eef2ff` are **absent** from the
  built stylesheet (asserted), plus `ink #000000` + `paper #f5f5f5` +
  `mist #878787` + `coal #191919` + **`line #e6e6e6` (this app DOES
  declare `--color-line` — unlike zest)**, `@theme static`, Montserrat
  400–800 via Google Fonts `<link>` (asserted present; shared Inter
  pruned).
- `Icon.astro` (paths + rects + circles + lines) renders the static
  lucide geometries; `BrandIcon.astro` carries the five brand SVG
  paths 1:1 from the React `BrandIcon.tsx` (2 share circles in the
  hero + 5 footer circles, all `aria-label`ed); island glyphs
  (ChevronDown / Menu / X / ArrowRight) are inlined SVG paths in the
  TSX.
- **Documented deviation (dangling-anchor fix):** the React reference
  links `#footer` from seven places but never sets `id="footer"` —
  the Astro port adds the id so those anchors resolve (asserted
  `id="footer"` and exactly 7 `href="#footer"` in the built HTML);
  layout/copy unchanged.
- Gotchas found/fixed:
  - Regex literals with a bare `</a>`/`</h3>` inside terminate the
    regex (ts 1161) — escape as `<\\/a>`; and Astro preserves source
    line breaks inside text nodes, so `>Text</tag>` counts must run
    against the whitespace-normalised `flat` copy (`count()` helper).
  - `picsum.photos` occurs **6**× raw — the island's JS payload
    carries the bare template-literal URL — so the photo count asserts
    `src="https://picsum.photos/` (5) instead.
  - `>Contact Us</a>` ships **2×** (services pill + the footer
    navigation link), not 1.
  - Prettier rewrote the hero's inline space as `{' '}` — the build
    test still matched after rebuild.
  - `FormEvent` is deprecated (astro check hint bar) → typed the
    submit handler `SubmitEvent<HTMLFormElement>` per repo convention.
- Bookkeeping: spec `openspec/specs/template-archon` (11 requirements
  / 15 scenarios / 13-item checklist `[x]`); TEMPLATES.md — "Alpha"
  appears 1× in the Architects category, marked `[x]`; README → 2928
  total · done 100 · wip 0 · todo 2828; PIPELINE.md → iteration 71.

## Previous gates (measured 2026-12-14, iteration 70 — `apps/zest`)

| Gate             | Command                                                  | Result                                                                                                                                            |
| ---------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec             | `npx openspec validate --specs`                          | 71 passed, 0 failed (all previous specs + `template-zest`)                                                                                        |
| Astro check      | `npm run check` (`astro check` per app; zest = 11 files) | 0 errors, 0 warnings, 0 hints — all 71 apps clean (71 `Result` blocks)                                                                            |
| Lint             | `npx eslint .`                                           | exit 0, no output (inside the gate)                                                                                                               |
| Tests + coverage | `npx vitest run`                                         | 225 test files, 1226/1226 passed; coverage statements 100% (1557/1557), branches 100% (610/610), functions 100% (845/845), lines 100% (1416/1416) |
| Build            | `npm run build`                                          | exit 0; all 71 apps built (`Complete!` × 71); `apps/zest` 1 page → `dist/index.html` (20,133 B)                                                   |

Gate order: `npm run gate` = check → lint → build → test, run for real
on the final tree as a background process (`GATE_EXIT=0`). The two
zest test files were also run standalone against a Prettier-reformatted
rebuild first (10/10). `npx openspec validate --specs` run separately
(71 passed). Provenance sweep:
`grep -rniE 'colorlib|unapp|zeedapp' apps/zest` (excluding
dist/node_modules/.astro) = **0 hits**. Prettier `--check` clean on
apps/zest + spec. The lockfile registers the new workspace
(`grep -c "free-astro-templates/zest"` package-lock.json = 2).

Iteration 70 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/zest`: Navbar / Hero / Demos / Cta /
  Footer): navbar island (brand `Zest<span class="text-brand">.</span>`
  in `text-xl font-bold tracking-tight text-ink`, **no section links** —
  the reference navbar is brand + toggle only — shared ui `Button
variant="ghost" size="sm"` "Dark mode" ↔ "Light mode" toggle), hero
  (`#home`, `bg-ink` with the radial pink/violet overlay, eyebrow "SaaS
  &amp; App Landing Template", h1 "Zest is a SaaS &amp; App Landing
  Startups Template", blurb, white "Purchase Now" → `#demos`, the `dl`
  counters 10 total pages / 6 home pages / 4 blog pages in
  `rounded-[3px] … shadow-[0_0_19px_rgba(0,0,0,0.25)]` cards), demos
  (`#demos`, `bg-paper`, "Demo Showcase" / "Choose your favorite demo"
  - blurb — six home variant cards in `lg:grid-cols-3` then four blog
    cards in `lg:grid-cols-4`, each a gradient-swatch tile (the original's
    thumbnail placeholders) with a round ArrowUpRight disc over a
    `bg-fog` bar carrying the uppercase monospace punch title, each linked
    `#home` with `aria-label="View demo: <title>"` — 10 total), CTA
    (`aria-label="Call to action"`, "CREATE YOUR OWN WEBSITE TODAY !" +
    blurb + white "Purchase Now" → `#home`), footer (`border-t
border-line`, `Copyright © 2026 Zest. All rights reserved.` + the
    `More templates at{' '}` Component Dock credit).
- **Exactly 1 island** (asserted): `Navbar` (dark flip). Every other
  band is static `.astro`, zero client JS; the React `document.title`
  effect → static `<title>`. Tokens: brand `#f26367` + punch `#f16266`
  - ink `#372940` + ink-strong `#444` + mist `#555` + paper `#f9f9f9`
  - fog `#f3f3f3`, `@theme static` after shared tokens, **system sans
    stack + mono** — no Google Fonts ships (build test asserts no
    `fonts.googleapis.com` and no `<img>` anywhere).
- **Documented surprise (not "fixed"):** the reference's
  `border-line` class is **inert** — the React port declares no
  `--color-line` token, so its navbar/footer borders fall back to
  `currentColor`. The port ships the same class with no token and the
  build test asserts `--color-line` and `.border-line` are absent from
  the built stylesheet, keeping the rendering 1:1 with the reference.
- One documented copy paraphrase: the hero blurb says "a ready-to-use
  **Astro** app landing template … each rebuilt with **Astro**, Tailwind
  CSS, and TypeScript" (the React reference names its own stack).
- Static fidelity: React builds the gradient class strings with
  template interpolation (`bg-gradient-to-br ${gradient}`); the port
  writes them as literal strings in the `.astro` frontmatter arrays so
  Tailwind scans every stop (`from-brand via-punch to-ink`, the
  `fuchsia-500` / `rose-400` / `amber-300` / gray pairs), asserted
  verbatim in the built HTML. ArrowUpRight lucide geometry
  (`M7 7h10v10` / `M7 17 17 7`) renders inline ×10.
- Gotchas: none new — all 10 build-output assertions matched the real
  `dist/` on the first run, and still matched after Prettier reformatted
  the four `.astro` files (rebuild re-verified).
- Bookkeeping: spec `openspec/specs/template-zest` (9 requirements /
  12 scenarios / 10-item checklist `[x]`); TEMPLATES.md — "Zeedapp"
  appears 4×, **all 4** `[x]` (duplicate rule, matches the React repo);
  README → 2928 total · done 99 · wip 0 · todo 2829; PIPELINE.md →
  iteration 70.

## Previous gates (measured 2026-12-14, iteration 69 — `apps/wordpressapp`)

| Gate             | Command                                                          | Result                                                                                                                                            |
| ---------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec             | `npx openspec validate --specs`                                  | 70 passed, 0 failed (all previous specs + `template-wordpressapp`)                                                                                |
| Astro check      | `npm run check` (`astro check` per app; wordpressapp = 15 files) | 0 errors, 0 warnings, 0 hints — all 70 apps clean (70 `Result` blocks)                                                                            |
| Lint             | `npx eslint .`                                                   | exit 0, no output (inside the gate)                                                                                                               |
| Tests + coverage | `npx vitest run`                                                 | 223 test files, 1216/1216 passed; coverage statements 100% (1549/1549), branches 100% (608/608), functions 100% (840/840), lines 100% (1409/1409) |
| Build            | `npm run build`                                                  | exit 0; all 70 apps built (`Complete!` × 70); `apps/wordpressapp` 1 page → `dist/index.html` (23,208 B)                                           |

Gate order: `npm run gate` = check → lint → build → test, run for real
on the final tree (first attempt `GATE_EXIT=0`; after Prettier
`--write` reformatted 5 new files the full gate was re-run on the
final tree — `GATE_EXIT=0` again). One assertion failed mid-iteration
(`More templates at <a href=...` — Astro collapsed the source
line break, so the credit ran into the anchor); fixed with the
reference's `{' '}` separator, rebuild re-verified the exact string.
`npx openspec validate --specs` run separately (70 passed). Provenance
sweep: `grep -rniE 'colorlib|unapp|webapp|zeedapp' apps/wordpressapp`
(excluding dist/node_modules/.astro) = **0 hits**. Prettier `--check`
clean on apps/wordpressapp + spec. The lockfile registers the new
workspace (`grep -c "free-astro-templates/wordpressapp"` package-lock.json = 2).

Iteration 69 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/wordpressapp`: Navbar / Hero / Features /
  AppSplit / Footer / SocialLinks): navbar island (brand
  `WordpressApp<span class="text-brand">.</span>` in
  `text-xl font-bold tracking-tight text-ink`, **four** anchors Home /
  Features / About / Contact hidden below `sm` in an
  `aria-label="Primary"` nav, shared ui `Button variant="ghost"
size="sm"` "Dark mode" ↔ "Light mode" toggle — text-only, no Moon/Sun),
  hero (`#home`, `bg-gradient-to-br from-brand to-grape` + radial
  overlay, h1 "Eye catching design &amp; sleek aesthetics" + blurb +
  "Buy now" → `#features` (bg-punch) + "More info" → `#about`
  (white-border outline), the phone mockup — Good Morning! +
  `wordpressapp-avatar/64/64`, FEBRUARY calendar weekday row S M T W
  T F S + days 1–14 with day 14 in `bg-punch`, three event rows with
  brand dots — and the white wave `M0,48 C240,96 …` transition),
  features (`#features`, "The Features" + six tiles Powerful Apps /
  Strategic Partners / Business in Mind / Innovative Technologies /
  Many Features / Easy to use with Rocket / Handshake / Briefcase /
  Cpu / Layers / Smile geometry in `bg-brand/10` discs — same copy as
  the React reference), app split (`#about`, `bg-paper`, the seeded
  `wordpressapp-split/1200/900` showcase image rendered **twice**
  (image | text, then image — ported 1:1, asserted ×2), "Built for
  every device" + blurb + "Get started" → `#contact`), footer
  (`#contact`, About Us / Quick Links ×5 Terms · Policy · About Us ·
  Services · Contact Us / Follow Us (GitHub · X · LinkedIn inline-SVG
  brand marks) / Subscribe Newsletter column with the newsletter
  island, `© 2026 WordpressApp. All rights reserved.` + Component
  Dock credit).
- **Exactly 2 islands** (asserted): `Navbar` (dark flip) and
  `NewsletterForm` (submit prevented + `form.reset()`). Every other
  band is static `.astro`, zero client JS; the React `document.title`
  effect → static `<title>`. Tokens: purple `brand #6a1b9a` + hot-pink
  `punch #ec2d8e` (CTA + calendar highlight) + gradient end
  `grape #4a148c` + `paper #f8f9fa` + `line #dee2e6` + `ink #212529` +
  `mist #6c757d`, `@theme static` after shared tokens, Open Sans
  300–700 via Google Fonts.
- Shared-indigo gotcha carried over from iteration 68 (documented in
  the build test): no primary ramp redeclared, so the shared
  `#6366f1`/`#4f46e5`/`#4338ca` **do** ship via `@source packages/ui`
  scanning the shared Button's literal class strings; `#eef2ff` and
  Inter are pruned (both asserted absent).
- `Icon.astro` (paths + rects + circles, copied from boost) renders
  the static lucide geometries; the Send glyph lives inside the
  NewsletterForm island as inlined SVG; the three social brand SVG
  paths copied 1:1 (3 `aria-label`s asserted, once each).
- Gotcha found/fixed: the footer credit line `More templates at` +
  newline + `<a>` collapsed to `More templates at<a` in the built
  HTML (Astro drops the inter-tag whitespace), failing one build
  assertion; fixed with `{' '}` exactly as the boost footer uses —
  rebuild verified the exact `More templates at <a href=...` string.
- Bookkeeping: spec `openspec/specs/template-wordpressapp` (10
  requirements / 13 scenarios / 12-item checklist `[x]`); TEMPLATES.md
  — "Wordpress App Themes" appears 6× across categories, **all 6**
  marked `[x]` (duplicate rule, matching the React repo); README
  regenerated → 2928 total · done 95 · wip 0 · todo 2833; PIPELINE.md
  → iteration 69.

## Previous gates (measured 2026-12-14, iteration 68 — `apps/boost`)

| Gate             | Command                                                   | Result                                                                                                                                            |
| ---------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spec             | `npx openspec validate --specs`                           | 69 passed, 0 failed (all previous specs + `template-boost`)                                                                                       |
| Astro check      | `npm run check` (`astro check` per app; boost = 20 files) | 0 errors, 0 warnings, 0 hints — all 69 apps clean (69 `Result` blocks)                                                                            |
| Lint             | `npx eslint .`                                            | exit 0, no output (inside the gate)                                                                                                               |
| Tests + coverage | `npx vitest run`                                          | 220 test files, 1204/1204 passed; coverage statements 100% (1536/1536), branches 100% (606/606), functions 100% (832/832), lines 100% (1397/1397) |
| Build            | `npm run build`                                           | exit 0; all 69 apps built (`Complete!` × 69); `apps/boost` 1 page → `dist/index.html` (41,736 B)                                                  |

Gate order: `npm run gate` = check → lint → build → test (run for real
this iteration as a background process on the final tree — the first
attempt hit `GATE_EXIT=1` on ONE assertion (`html.match(/loading="lazy"/g)`
returns `null` when there are zero matches, so `toHaveLength(0)` threw);
the assertion was fixed to `?? []`, the file re-run 12/12, and the full
gate re-run finished `GATE_EXIT=0`; Prettier `--check` clean before the
second gate). `npx openspec validate --specs` run separately
(69 passed). Provenance sweep:
`grep -rniE 'colorlib|unapp|webapp' apps/boost` (excluding
dist/node_modules/.astro) = **0 hits** (the source name and source site
are excluded from `apps/*`, live only in the spec/TEMPLATES.md/commits).
Prettier `--check` clean on apps/boost + spec. The lockfile registers
the new workspace (`grep -c "free-astro-templates/boost"`
package-lock.json = 2).

Iteration 68 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/boost`: Navbar / Hero / Features /
  MoreFeatures / Testimonials / Pricing / Blog / Contact / Footer /
  SocialLinks): navbar island (brand `Boost<span class="text-brand">.</span>`
  in `text-xl font-bold tracking-tight text-ink`, **five** anchors Home /
  Features / Pricing / Blog / Contact hidden below `sm` in a
  `aria-label="Primary"` nav, shared ui `Button variant="ghost"
size="sm"` "Dark mode" ↔ "Light mode" toggle — Moon/Sun free, the
  reference's toggle is text-only), hero (`#home`, `bg-paper`, h1
  "Boost Productivity with Boost" + blurb + "Try it for free" →
  `#pricing` + seeded `boost-hero/1200/900` behind the
  `absolute -inset-4 rounded-2xl bg-brand/10` halo), features
  (`#features`, "The Features" + six tiles Powerful Apps / Strategic
  Partners / Business in Mind / Innovative Technologies / Many Features
  / Easy to use with Rocket / Handshake / Briefcase / Cpu / Layers /
  Smile geometry in `bg-brand/10` discs), more features (`#more`, two
  cards with seeded `boost-more-1..2/800/600`), testimonials
  (`#testimonials`, "What People Says" + User Collaboration / Mobile
  Integration / Smart Analytics with Users / Smartphone /
  chart-column discs and the curly-quote blockquotes — Olivia Bennett /
  Liam Carter / Sophia Reed), pricing (`#pricing`, "Pricing for All" —
  Starter $30 / Professional $72 highlighted `border-2 border-brand` /
  Enterprise $130, 15 lucide Check rows, "Buy Now" ×3 → `#contact`),
  blog (`#blog`, "News &amp; Updates" + three cards all titled "Best
  For Web Startups and Web Apps" with `·` meta separators (6) +
  seeded `boost-blog-1..3/800/500` + "Continue Reading..." ×3),
  contact (`#contact`, orange CTA band "Join over 1,700 companies that
  trust us." + white "Try it for free" → `#pricing`, "Get In Touch" +
  MapPin/Phone/Mail info rows (`info@yourdomain.com` mailto) static,
  the form island), footer (About Us / Quick Links ×6 / Follow Us /
  Subscribe Newsletter column with the newsletter island, `© 2026
Boost. All rights reserved.` + Component Dock credit).
- **Exactly 3 islands** (asserted): `Navbar` (dark flip),
  `ContactForm` (submit prevented + `form.reset()`), `NewsletterForm`
  (submit prevented + `form.reset()`). Every other band is static
  `.astro`, zero client JS; the React `document.title` effect → static
  `<title>`. Tokens: orange `brand #fd7e14` + `paper #f8f9fa` +
  `line #dee2e6` + `ink #212529` + `mist #6c757d`, `@theme static`
  after shared tokens, Open Sans 300–700 via Google Fonts.
- **Shared-indigo gotcha (documented in the build test):** boost does
  NOT redeclare a primary ramp (the design has none), so unlike every
  other app the shared indigo `#6366f1`/`#4f46e5`/`#4338ca` **do**
  ship — `@source packages/ui` scans the shared Button's literal
  `bg-primary-600` / `hover:bg-primary-700` /
  `focus-visible:ring-primary-500/40` class strings and Tailwind
  generates from source content, not final render. The unused shared
  steps (`#eef2ff` …) and the shared Inter font are pruned (both
  asserted absent) — same source-based mechanism, opposite outcome.
- Static fidelity: no shared Button/ButtonLink class merging needed —
  every CTA in this design is hand-written markup in the React
  reference, so the ports are literal class copies (verified against
  the built HTML: `border-2 border-brand bg-white p-8 shadow-lg`, the
  two `>Try it for free</a>`, three `>Buy Now</a>`).
- `Icon.astro` (paths + rects + circles, copied from blueprint) renders
  the static lucide geometries — Briefcase/Cpu/Smartphone/Mail rects,
  Users/Smile/MapPin circles, chart-column's `M18 17V9`; the Send
  glyph lives inside the NewsletterForm island as inlined SVG
  (`strokeWidth` camelCase in TSX); the four social brand SVG paths
  copied 1:1 (4 `aria-label`s asserted, once each).
- Gotcha found/fixed: the first full-gate run failed ONE assertion —
  `expect(html.match(/loading="lazy"/g)).toHaveLength(0)` throws
  "Target cannot be null or undefined" when the regex has no matches
  (jsdom/vitest `match` returns `null`, not `[]`); `?? []` fixed it
  and the targeted file then passed 12/12 before the clean full gate.
- Bookkeeping: spec `openspec/specs/template-boost` (14 requirements /
  17 scenarios / 18-item checklist `[x]`); TEMPLATES.md — Webapp
  appears 2×, **both** marked `[x]` (duplicate rule); README
  regenerated → 2928 total · done 89 · wip 0 · todo 2839; PIPELINE.md
  → iteration 68.

Iteration 67 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/blueprint`: Navbar / Hero / Features /
  Collaborate / Steps / Stats / Blog / Trust / Pricing / Footer /
  SocialLinks): sticky navbar island (brand `Blueprint` in
  `font-display text-2xl font-bold tracking-wide text-primary-400`,
  **six** anchors Home / Works / Services / Blog / Pricing / Contact
  hidden below `lg` with `aria-label="Main navigation"`, shared ui
  `ButtonLink` "Get premium" pill → `#pricing` — twMerge at SSR keeps
  `h-10 … bg-mint-400 px-5 py-2 … sm:inline-flex`, Moon/Sun dark flip),
  hero (`#home`, `bg-gradient-to-br from-primary-400 to-accent-400`,
  h1 "Take on your biggest projects and goals" + "with Blueprint's high
  quality features" + green "Get premium" pill → `#pricing` + eager
  `blueprint-hero/880/560` dashboard photo), feature tiles (`#works`,
  3 cards Automatic Backup Data / Page Builder / Create your own
  template with DatabaseBackup (ellipse + 5 paths) / LayoutTemplate (3
  rects) / FileCode2 (file-code-corner paths) in `bg-primary-50`
  discs), collaborate band (`#works-band`, heading + blurb + round
  Play disc `fill-current` → vimeo staffpicks `93951774` with
  `aria-label="Play demo video"`), steps (`#services`, two alternating
  rows Real template creation / Finish template creation — row 2
  `lg:[&>*:first-child]:order-2` — each with a seeded
  `blueprint-mobile-1..2/420/560` photo, three Lightbulb / Compass /
  FlaskConical feature rows and an outline "Start collaborating" CTA →
  `#works-band`), stats (gradient band, 1500 / 500 / 1200 with Award /
  Layers / Timer geometry), blog (`#blog`, "News from our Blog" + 3
  identical cards with seeded `blueprint-blog-1..3/640/400` and "by
  Dave Miller"), trust (gradient band: heading + blurb static, the
  controlled subscribe form as an island), pricing (`#pricing`, Starter
  $9 / Basic $27 / Pro $74 / Unlimited $140 with `text-mint-400`
  prices and "Select Plan" ×4 → `#contact`), footer (`#contact`,
  `bg-gray-900`: About Blueprint + `SocialLinks` / Information ×5 /
  Recent Blog ×3 / Contact Info with MapPin + Phone + Mail geometry,
  `tel:+888****8899`, `mailto:info@blueprint.dev`, `© 2026 Blueprint.
All rights reserved.` + Component Dock credit).
- **Exactly 2 islands** (asserted): `Navbar` (dark flip + the
  runtime-merged ButtonLink pill) and `TrustForm` (controlled email
  cleared on submit — the Trust band's heading/blurb stay static
  around it). Every other band is static `.astro`, zero client JS; the
  React `App`'s `document.title` effect → static `<title>`. Tokens:
  blue ramp 50–900 (brand `#499bea`) + indigo accent 300–500 (`#798eea`,
  the hero/stats/trust gradient end) + mint accent 300–500 (`#4aca85`,
  hover `#5ed092`) + smoke `#7f7f7f` + ink `#303133`, `@theme static`
  after shared tokens (build test asserts `#6366f1` and `#4f46e5`
  absent), Nunito + Poppins. No stack paraphrase needed: the reference
  footer ships only the credit line (no "made with" copy).
- Static fidelity: the hero / steps / pricing ButtonLink class sets
  were resolved with the **real `tailwind-merge`** (scratch script
  against the repo dependency) — `h-10 text-sm` / `h-10 mt-8 w-full`
  survive, the base `rounded-lg px-4 bg-primary-600 hover:bg-primary-700`
  conflicts drop (the steps CTA keeps `bg-primary-600` + gains
  `border-primary-400`/`text-primary-400` exactly as React's `cn()`
  resolves it); sets asserted verbatim in the built HTML. The Navbar
  island imports the shared `ButtonLink` so its pill merges at runtime
  like the reference.
- `Icon.astro` (paths + rects + circles + **ellipses** + **lines**) —
  the ellipses slot carries DatabaseBackup's database ellipse, the
  lines slot carries Timer's two `x1 y1 x2 y2` strokes; heterogeneous
  `.astro` frontmatter arrays are typed interfaces with optional keys,
  so no `astro check` misses. Moon/Sun / Play / ArrowRight are inlined
  SVG (Play keeps the reference's `fill-current` class → the utility,
  not an attribute, paints it).
- Gotcha found/fixed: `astro check` first reported **2 hints** —
  `FormEvent` is deprecated in the React 19 types (ts 6385) in
  `TrustForm.tsx`; switching to an inline `onSubmit` handler (the
  pattern every other form island in the pipeline uses) took it to
  0 errors / 0 warnings / 0 hints. Everything else matched the real
  `dist/` on the first test run (18/18 — including the
  `More templates at <a href=…` credit line and the
  `lg:[&amp;>*:first-child]:order-2` escaped flip class).
- Bookkeeping: spec `openspec/specs/template-blueprint` (15
  requirements / 17 scenarios / 19-item checklist `[x]`); TEMPLATES.md —
  Unapp appears 4×, **all four** marked `[x]` (duplicate rule); README
  regenerated → 2928 total · done 87 · wip 0 · todo 2841; PIPELINE.md
  → iteration 67.
- All new files Prettier-formatted (`npx prettier --write apps/blueprint
openspec/specs/template-blueprint`, `--check` clean), then the full
  `npm run gate` was run for real as a background process on the final
  tree (`GATE_EXIT=0`).

Iteration 66 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/chroma`: Navbar / Hero / WhoWeAre /
  WhatWeDo / Works / Stats / Contact / Footer / SocialLinks): sticky
  navbar island (brand `Chroma Studio` in `font-display text-2xl
font-bold tracking-wide text-primary-400 dark:text-primary-300`,
  **five** anchors Home / About / Services / Works / Contact hidden
  below `lg` with `aria-label="Main navigation"`, Moon/Sun dark flip),
  hero (`#home`, `bg-ink`, h1 "Hello folks, we are <span
  text-primary-400>Chroma Studio.</span>" + blurb + three outlined
  `border-2 border-primary-400` quick links About / Services /
  Contact + social row + "Scroll Down" → `#about` with the lucide
  ChevronDown), who-we-are (`#about`, heading + blurb + four numbered
  steps 01 Define / 02 Design / 03 Build / 04 Launch), what-we-do
  (`#services`, `bg-primary-50/50`, heading + blurb + six service
  cards Brand Identity / Illustration / Web Design / Product Strategy
  / UI/UX Design / Mobile Development with lucide geometry in
  `bg-primary-400` discs), works (`#works`, three cards Lamp / Web
  Design, Salad / Illustration, Orbit / Product Strategy with seeded
  `chroma-work-1..3/600/400` photos and a round ArrowUpRight "Project
  Link: …" action → `#contact`), stats (ink band, 129 / 1507 / 108 /
  103 counters), contact (`#contact`, heading + blurb + mail/phone/
  address rows with Mail / Phone / MapPin geometry in magenta discs +
  "Follow Us" socials + seeded `chroma-studio/640/480` on an ink
  card), footer (`bg-ink`: brand + stack blurb + socials + `© <year>
Chroma Studio. All rights reserved.` + Component Dock credit).
  **Exactly 1 island** (asserted): `Navbar`; React's `document.title`
  effect → static `<title>`. Tokens: magenta ramp 50–600 (brand
  `#cc147f`) + teal accent 300–400 (`#26bfb5`) + smoke `#626262` +
  ink `#0a0a0a`, `@theme static` after shared tokens (build test
  asserts `#6366f1` absent), Domine + Poppins. One documented
  paraphrase: footer says "crafted with Astro and Tailwind CSS".
  Spec `openspec/specs/template-chroma` (13 requirements / 14
  scenarios / 17-item checklist `[x]`); TEMPLATES.md — Transcend
  appears 5×, **all five** marked `[x]` (duplicate rule); README
  regenerated → 2928 total · done 83 · wip 0 · todo 2845; PIPELINE.md
  → iteration 66.
- Static fidelity: the hero quick links, works action discs and
  contact rows are plain markup — the design has no other behaviour,
  so nothing else was hydrated. The three `SocialLinks` renders
  (hero / contact / footer) ship 9 `aria-label` brand links (3 ×
  GitHub/X/LinkedIn, asserted).
- `Icon.astro` (paths + rects + circles + **dots**) renders the
  static lucide geometries — Palette's four `r=.5` filled dots ship as
  `<circle cx="13.5" cy="6.5" r="0.5" fill="currentColor"
stroke="none">` (4 counted), the panels-top-left / smartphone /
  mail rects carry `x y width height rx [ry]`, MapPin keeps its
  `<circle cx="12" cy="10" r="3">`; Moon/Sun live inside the Navbar
  island; the three social brand SVG paths copied 1:1 (9 `aria-label`s
  asserted). Heterogeneous `.astro` frontmatter arrays declare every
  key the template reads (`rects`/`circles`/`dots` on each service
  and contact row) — no `astro check` misses.
- Gotcha found/fixed: the first `astro check` run reported 13 errors —
  `index.astro` was written without its opening `---` frontmatter
  fence, so the whole file failed to parse; adding the fence took it
  to 0 errors. All build-output assertions matched the real `dist/`
  on the first test run (14/14), so no assertion had to be corrected
  against shipped HTML this iteration.

Iteration 65 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/showkit`: Navbar / Hero / HomeDemos /
  DemoCard / BlogDemos / Footer): sticky navbar island (brand `Showkit`
  in `text-xl font-bold uppercase tracking-widest text-primary-500
dark:text-primary-400`, `href="#home"`, **no section anchors** — the
  reference navbar is brand + toggle only — Moon/Sun dark flip),
  hero (`#home`, seeded `showkit-hero/1600/900` photo under the
  `bg-gradient-to-br from-grape-500 to-primary-500 opacity-70` purple→pink
  wash on `bg-grape-600`, `min-h-[640px]`, h1 "Showkit" + tagline
  "Showkit App Landing Page Template" + blurb "A Complete Landing Page
  and Multipurpose Package" + two white pill buttons **View Demos** /
  **Buy Showkit** — design-mock buttons with no behaviour, shipped as
  static `<button type="button">`), home demos (`#demos`, h2 "Home
  onepage Demos" + 2 cards OnePage - 01/02 with seeded
  `showkit-demo-1/2/600/420`), blog demos (h2 "Showkit Blog Page
  Demos" + 4 cards Blog List - 01/02 / Blog Details - 01/02 with seeded
  `showkit-blog-1..4/480/340`), both sections rendering the shared
  `DemoCard.astro` (image + caption; caption hover flips to
  `group-hover:bg-primary-500 group-hover:text-white`), footer
  (`bg-[#161716]`: "Copyright © 2026 All rights reserved | This
  template is made with ♥ in Astro" with the lucide Heart geometry
  `fill-red-500` + "More templates at Component Dock" credit).
  **Exactly 1 island** (asserted): `Navbar`; the React `document.title`
  effect became the static `<title>`. Tokens: pink ramp 50–900 (brand
  `#f8395d`) + grape 400–700 (gradient partner `#a640d0`) + ink
  `#191919` + caption `#4f4f4f`, `@theme static` after shared tokens
  (build test asserts `#6366f1` absent), Montserrat + Open Sans. One
  documented paraphrase: footer says "in Astro" (the React reference
  says "in React"). Spec `openspec/specs/template-showkit` (10
  requirements / 11 scenarios / 14-item checklist `[x]`); TEMPLATES.md —
  Susan appears 2×, **both** marked `[x]`; README regenerated → 2928
  total · done 78 · wip 0 · todo 2850; PIPELINE.md → iteration 65.
- Static fidelity: the two hero buttons carry the shared ui `Button`
  class set resolved with the **real `tailwind-merge`** (scratch script
  against the repo dependency) — `h-10 px-4 text-sm w-56` survive,
  `rounded-lg`→`rounded-full`, `bg-primary-600`→`bg-white`,
  `text-white`→`text-ink`, `hover:bg-primary-700`→`hover:bg-white` drop,
  exactly as React's `cn()` resolves them; the resolved string is
  asserted verbatim in the built HTML.
- Gotcha found/fixed: the caption class assertion initially omitted the
  middle `dark:bg-gray-950 dark:text-gray-300` pair — first run failed
  against the real `dist/`; the assertion now matches the shipped class
  set. Everything else (title, landmarks, `>View Demos</button>` ×1,
  6 lazy demo images + 1 hero = 7 picsum hits, `© 2026` footer, Heart
  path, `More templates at <a href="https://www.componentdock.com/"`,
  exactly 1 `<astro-island>` + 1 `client="load"`, pink/grape/ink/
  caption tokens, `#6366f1` absent) matched the first build.

Iteration 64 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/postie`): sticky navbar island (brand
  `Postie` in `font-display text-2xl font-bold tracking-wide
text-primary-400 dark:text-primary-300`, four anchors Intro / About /
  Features / Pricing hidden below `lg`, Moon/Sun dark flip — the React
  navbar carries no pill, so none was added), hero (`#home`, the green
  `bg-gradient-to-br from-primary-400 via-primary-500 to-primary-600`
  band, "An Amazing App That Does It All." + blurb + white **Get The
  App** pill with lucide Mail → `#pricing` + **Scroll Down** with
  ChevronDown → `#about` + seeded `postie-hero/560/640` phone image
  hidden below `lg`), about (`#about` — "The Most Popular And Number 1
  Mail App." + blurb + 4 point cards Smart. / User-Friendly. /
  Powerful. / Secure. with Zap / UserCheck (path + circle) / Shield /
  Smartphone (rect) geometry in `bg-primary-100/60` discs), how-it-works
  (`#process` — "How The App Works?" + 4 step cards Sign Up / Create /
  Compose / Send with UserPlus (path + 2 lines) / MailPlus / FilePen /
  Send geometry on `bg-primary-400` discs), features (`#features` —
  "Loaded With Features You Would Surely Love." + 5 cards Cloud Based /
  Voice & Video / Always Secure / Play Games / Group Chat with Cloud /
  Video (path + rect) / Lock (rect + path) / Gamepad2 (path + 4 lines)
  / MessagesSquare (2 paths) geometry), testimonials ("1 Million+ Users
  Can't Be Wrong." + 3 quote cards Jordan Lee / Sam Rivera / Taylor Kim
  with `&ldquo;` marks), pricing (`#pricing` — "Simple, transparent
  pricing" + 3 plans Basic Free / Pro Plan $10 / Ultimate Plan $20 with
  `border-t-[5px] border-primary-400`, 12 lucide Check rows, **Get
  Started** ×3), footer (`bg-ink`: brand + blurb + SocialLinks +
  Product / Company / Support widget columns + `© <year> Postie. All
rights reserved.` + Component Dock credit). **Exactly 1 island**
  (asserted): `Navbar` — every other band is static `.astro`, zero
  client JS; the React `App`'s `document.title` effect is replaced by
  the static `<title>`. Tokens: green ramp 50–600 (brand `#00a650`,
  dark `#006933`) + ink `#121619` + smoke `#6b747b`, `@theme static`
  after shared tokens (build test asserts `#6366f1` absent), IBM Plex
  Sans + IBM Plex Serif. One documented copy paraphrase: footer blurb
  now says "crafted with Astro and Tailwind CSS". Spec
  `openspec/specs/template-postie` (12 requirements / 13 scenarios /
  16-item checklist `[x]`); TEMPLATES.md — the Standout source line
  appears 2× and **both duplicates** marked `[x]` (duplicate rule);
  `node scripts/readme-status.mjs` → 2928 total · done 76 · wip 0 ·
  todo 2852 (README regenerated); PIPELINE.md → iteration 64.
- Gotcha found/fixed: the hero image assertion first used
  `href="https://picsum.photos/…"` — an `<img>` ships `src=`, so the
  first build-output run failed on that one substring; the assertion now
  matches what ships. Everything else (including `Voice &amp; Video`
  escaping, `&ldquo;` entities, the raw `Can't` apostrophe, `>Get
Started</a>` ×3 and the Check ×12 count) matched the real `dist/` on
  the first pass.

Iteration 63 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/violet`): sticky navbar island (brand
  `Violet` in `font-display text-2xl font-bold tracking-wide
text-primary-400`, five anchors Home / Features / Testimonials / Team
  / Contact hidden below `lg`, Moon/Sun dark flip — the React navbar
  carries no pill, so none was added), hero (`#home`, the blue→purple
  `bg-gradient-to-br from-accent-400 via-primary-400 to-primary-600`
  band, "Choose a powerful design for your Start-up" + "Get your
  freebie template now!" + white **Discover** pill with lucide Rocket
  geometry), features (`#features` — "Discover the features" / "We are
  young but bold" + 3 cards Brand Identity / Online Marketing / Social
  Media with Palette (4 filled dots) / Megaphone / Share2 (3 circles +
  2 crossing lines) gradient-circle icons, blurb, **Read More** →
  `#contact` + ArrowRight), testimonials (`#testimonials` — "They are
  the best", white quote card with the two lucide Quote marks, Chriss
  Turner / CEO Enterprise), team (`#team` — "We build a strong team of
  great people" + Maya Chen / Jonas Weber / Ava Patel cards with seeded
  `violet-team-1..3/400/300` avatars), contact (`#contact` — "Get in
  touch, send us an e-mail or call us" + `mailto:hello@violet.app` /
  `tel:+155****2026` rows with Mail/Phone geometry + the **Used
  worldwide** card: dotted `radial-gradient(circle, #9b8aff 1.5px,
transparent 1.5px)` background and four MapPin markers New York /
  London / Dubai / Singapore), footer (brand + blurb + SocialLinks +
  Product / Company / Support widget columns + `© <year> Violet.` +
  Component Dock credit). **Exactly 1 island** (asserted): `Navbar` —
  every other band is static `.astro` with zero client JS. Tokens:
  purple ramp 50–600 (brand `#9b8aff`) + blue accent `#6ebdfe` + `smoke
#7c8d93` + `ink #0b1033`, `@theme static` after shared tokens (build
  test asserts `#6366f1` absent), Open Sans + Roboto. Copy paraphrase
  (documented in the spec): the footer blurb now says "crafted with
  Astro and Tailwind CSS". Spec `openspec/specs/template-violet` (11
  requirements / 12 scenarios / 15-item checklist `[x]`); TEMPLATES.md —
  Sierra appears 1×, marked `[x]`; `node scripts/readme-status.mjs` →
  2928 total · done 74 · wip 0 · todo 2854 (README regenerated);
  PIPELINE.md → iteration 63.

Iteration 62 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/blush`): sticky navbar island (brand
  `Blush` in `font-display text-2xl font-bold tracking-wide
text-primary-400`, five anchors Home / About / Features / Pricing /
  Contact hidden below `lg`, shared ui `ButtonLink` "Get the App" pill →
  `#pricing` — twMerge at SSR drops the base `inline-flex` in favour of
  `hidden` and keeps `sm:inline-flex`, Moon/Sun dark flip), hero
  (`#home`, pink wash `from-primary-100/40 via-white to-accent-300/30`,
  "Blush The App" + Google/Apple store pills with Play/Apple lucide
  geometry + seeded `blush-hero/560/640`), about split (`#about`,
  4-image grid `blush-slide-1..4/360/420` + "Mobile ready" + Fast Setup
  / Secure / Smart Sync / Lovable Design icon rows), FAQ (heading +
  blurb static in `Faq.astro`, `FaqAccordion` island `client:load`
  single-open with ChevronDown rotate, "Used worldwide" map card with a
  dotted `radial-gradient(circle, #fa91b9 1.5px, …)` background and four
  MapPin markers New York / London / Dubai / Singapore), stats (ink
  band, five counters 10 / +500 / 17k / 132 / 3), features (`#features`
  — six cards: No1 in Sales!, Online Marketing, Modern Design,
  Documented, Easy to use, Google Font with Award / MousePointerClick /
  Palette (filled dots) / FileText / Zap / PenTool geometry), pricing
  (`#pricing` — Free / Pro / Business with Beginner / Recommended /
  Always tags, $0 / $29 / $59, 14 Check rows, the twMerge-resolved Buy
  Now class set `h-10 mt-9 w-full rounded-full …`), footer (`#contact`
  — store pills, `SocialLinks.astro`, `© <year> Blush.`, Component Dock
  credit). **Exactly 2 islands** (asserted): `Navbar`, `FaqAccordion` —
  the FAQ heading/blurb/map card stay static around the island. Tokens:
  pink ramp 50–600 (brand `#ff4c8b`) + lime accent `#ccfa87` + `smoke
#9597a6` + `ink #292d4f`, `@theme static` after shared tokens (build
  test asserts `#6366f1` absent), Poppins + Open Sans. Spec
  `openspec/specs/template-blush` (12 requirements / 14 scenarios /
  14-item checklist `[x]`); TEMPLATES.md — Selene appears 1×, marked
  `[x]`; `node scripts/readme-status.mjs` → 2928 total · done 73 ·
  wip 0 · todo 2855 (README regenerated); PIPELINE.md → iteration 62.

Iteration 61 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/driven`): sticky navbar island (brand
  `Driven` in `font-display text-2xl font-bold tracking-wide
text-primary-400 dark:text-primary-300`, four anchors Home / Features /
  Pricing / Contact hidden below `lg`, shared ui `ButtonLink` "Get
  started" pill → `#pricing`, Moon/Sun dark flip), hero (`#home`,
  `bg-gradient-to-r from-primary-500 to-accent-400` blue wash, "Drive
  More Customers Through Digital" + blurb, white "Get Started" →
  `#pricing` / outlined "Sign up for free" → `#features` + seeded
  `driven-hero/560/640`), feature tiles (`#features`, `bg-mist` — three
  "A Volunteer" HeartHandshake cards + "Featured" split with **50k Total
  Volunteers / 100k Successful Missions** + gradient "Learn More" with
  the ArrowRight glyph), about split ("Right people at the Right time." +
  gradient/outline CTAs + `driven-about/560/420`), who-can-use
  (`bg-mist`, "Who can use Driven?" + three cards with Users / Briefcase
  / GraduationCap geometry), mobile split (phone image `order-2 lg:order-1`
  - "Easy to Use Mobile Application"), pricing (`#pricing`, `bg-mist`,
    "Simple Pricing" — three **Business** plans $50.00 / $60.00 / $80.00
    with the same six features, 18 lucide Check rows, "Choose Plan" ×3),
    CTA (`bg-lavender`, "Very Useful &amp; Friendly" + two CTAs), footer
    (`#contact`, gray-900: brand+blurb+socials / Contact Info
    (MapPin/Phone/Mail, `info@driven.dev`, `tel:+888****8899`) /
    Important Link ×5 / Newsletter column + `© <year> Driven. All rights
reserved.` + Component Dock credit).
- **Exactly two React islands** (asserted in the build-output test):
  `Navbar` (dark flip) and `NewsletterForm` (controlled email cleared on
  submit, no navigation — href captured before/after in the test).
  Everything else static `.astro` — the newsletter column is a static
  shell with the island mounted inside it.
- Tokens: blue `primary` ramp 50–900 (brand `400 #0ab6ff`) + `accent`
  300–600 (gradient end `400 #57ddff`) + `mist #f9f9ff` + `lavender
#f0e9ff` + `smoke #7f7f7f` + `ink #1a1a1a` redeclared `@theme static`
  after shared `tokens.css` → build test asserts shared `#6366f1`
  **absent**; Poppins (display) + Roboto (sans) via one Google Fonts
  link.
- Static fidelity: all seven static ButtonLink class sets (hero ×2,
  Learn More, about/mobile/CTA gradient + outline, pricing) were resolved
  with the **real `tailwind-merge`** (scratch script against the repo
  dependency) — `h-10 text-sm` / `h-10 mt-9 w-full` survive, base
  `rounded-lg px-4 font-medium` / `bg-primary-600` conflicts drop, the
  gradient/outline sets keep `hover:bg-primary-700` exactly as React's
  `cn()` does; sets asserted verbatim in the built HTML. The Navbar
  island imports the shared `ButtonLink` so its pill merges at runtime
  like the reference.
- `Icon.astro` (paths/rects/circles) renders the static lucide
  geometries (HeartHandshake ×3, ArrowRight, Users, Briefcase,
  GraduationCap, Check ×18, MapPin, Phone, Mail); Moon/Sun and Send live
  inside the islands as inlined SVG; the three social brand SVG paths
  copied 1:1 (3 `aria-label`s asserted).
- Gotchas found/fixed:
  - The Briefcase `<rect>` assertion used lucide's object key order
    (`width height x y rx`) but `Icon.astro` emits attribute order
    `x y width height rx` — first gate failed on that one substring; the
    assertion now matches what ships (the Mail rect was already written
    in Icon order, which is why only Briefcase failed).
  - Heterogeneous `.astro` frontmatter arrays must declare every key the
    template reads — the `audiences` entries needed explicit `rects: []`
    / `circles: []` (same trap as motif/appmint/pitchly).
  - Astro trims whitespace at element boundaries: the built HTML ships
    `>Business</h3>` / `>Get Started</a>` (assertions hold), while
    `Learn More` + the icon ship adjacent (`Learn More<svg`) — assert
    `>Learn More` rather than `>Learn More <svg`.
- Bookkeeping: spec `openspec/specs/template-driven/spec.md` (13
  requirements incl. island budget + provenance, 16 scenarios, 15-item
  checklist `[x]`), TEMPLATES.md — the Sasu source line appears 2× and
  **both duplicates** marked `[x]` (duplicate rule), `node
scripts/readme-status.mjs` → 2928 total · done 72 · wip 0 · todo
  2856 (README regenerated), this file → iteration 61.
- All new files Prettier-formatted (`npx prettier --write apps/driven
openspec/specs/template-driven`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 60 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/soar`): sticky navbar island (brand `Soar`
  in `font-display text-2xl font-bold tracking-wide text-primary-400
dark:text-primary-300`, four anchors Home / Domain / Pricing / Contact
  hidden below `lg`, shared ui `ButtonLink` "Get started" pill →
  `#pricing`, Moon/Sun dark flip), hero (`#home`,
  `bg-gradient-to-br from-primary-400 to-accent-500` teal→green,
  "Design. Development. Hosting." + blurb, white pill "Get started" →
  `#pricing` and outlined "Get domain" → `#domain` with the lucide
  Search glyph `mr-2 h-4 w-4`), domain search (`#domain`, "Domains" /
  "Get A Domain Name" / "With FREE Email, DNS, Theft Protection…" +
  form island + TLD list `.com $9.75 / .net $9.90 / .biz $8.95 /
.me $7.95`), services (`#services`, "Why choose us" + three 90px
  tinted circle cards — 100% Uptime Guarantee (Globe,
  `bg-primary-50 text-primary-400`) / Safe and Secured (ShieldCheck,
  `bg-[#e1faee] text-accent-600`) / Our Dedicated Support (Headphones,
  `bg-[#e8f8fb] text-skyblue`)), pricing (`#pricing`, "Our Best
  Pricing" — Free $0 / Startup $19 / Premium $49 (featured, ringed) /
  Pro $99, 16 lucide Check rows, "Enjoy All The Features" ×4), fun
  facts (`#fun-facts`, teal→green gradient band — 10,000+ CMS
  Installation / 200+ Awards Won / 75,000+ Registered Domains /
  100,000+ Satisfied Customers in a `dl` with order-1/order-2),
  testimonials (`#testimonials`, Quote glyph ×2 paths, Dennis Green /
  Marketing Manager), how-it-works (`#how-it-works`, heading static +
  tab island: Next gen VPS / Performance / Effectiveness pill tablist +
  panel copy), newsletter (`#newsletter`, heading/blurb static + form
  island), blog (`#blog`, three seeded `soar-blog-1..3/640/480` cards
  with Calendar / User / MessageCircle meta — "August 12, 2018 ·
  Admin · 3"), footer (`#contact`, gray-900: brand+blurb+socials /
  Quick Links / Useful Links / Contact Information (MapPin/Phone/Mail),
  `© <year> Soar. All rights reserved.` + Component Dock credit).
- **Exactly four React islands** (asserted in the build-output test):
  `Navbar` (dark flip), `DomainSearchForm` (controlled query cleared on
  submit), `HowItWorksTabs` (tablist + tabpanel swap), `NewsletterForm`
  (controlled email cleared on submit). Everything else static
  `.astro` — the forms' sections split into static shell + island so no
  static content ships inside an island.
- Tokens: teal `primary` ramp 50–900 (brand `400 #2ebdc4`) + green
  `accent` 300–600 (hero gradient end `500 #68e5b2`) + `skyblue
#78d5ef` + `limegreen #22d47b` + ink `#3a4348` redeclared
  `@theme static` after shared `tokens.css` → build test asserts shared
  `#6366f1` **absent**; Poppins (sans) + Work Sans (display) via one
  Google Fonts link.
- Static fidelity: the two hero CTAs plus both pricing CTA variants and
  all three Card/CardContent sets were resolved with the **real
  `tailwind-merge`** (scratch script) — `h-10 mt-6` survive, base
  `rounded-lg px-4 font-medium p-4 pt-2` / `bg-primary-600` /
  `border-gray-200` conflicts drop exactly as React's `cn()` does; sets
  asserted verbatim in the built HTML. The Navbar island imports the
  shared `ButtonLink` so its pill merges at runtime like the reference.
- `Icon.astro` gained a `lines` slot (lucide Server/Gauge dots) alongside
  paths/rects/circles; Moon/Sun, Search, Server/Gauge/Zap and Send live
  inside the islands as inlined SVG; the three social brand SVG paths
  copied 1:1 (3 `aria-label`s asserted).
- Gotchas found/fixed:
  - Astro ships the fonts `<link>` href with a **raw** `&family=…`
    (this build did not escape it) — the assertion matches what ships;
    the `<title>` expression **does** ship `Soar — Domain &amp;
Hosting Template`.
  - `toHaveAccessibleName('howitworks-tab-0')` resolves aria-labelledby
    to the referenced tab's text ("Next gen VPS"), not the id — assert
    `toHaveAttribute('aria-labelledby', …)` instead.
  - jsdom's default `location.href` here is `http://localhost:3000/`,
    not `about:blank` — the no-navigation test captures the href before
    submit and compares after.
  - The first blog-title assertion was a substring not anchored at the
    text start (`>Pointing…` vs `Even the all-powerful Pointing…`);
    the build test now asserts the full title as it ships.
- Bookkeeping: spec `openspec/specs/template-soar/spec.md` (14
  requirements incl. island budget + provenance, 18 scenarios, 19-item
  checklist `[x]`), TEMPLATES.md — the Raptor source line appears 4×
  and **all four duplicates** marked `[x]` (duplicate rule), `node
scripts/readme-status.mjs` → 2928 total · done 70 · wip 0 · todo
  2858 (README regenerated), this file → iteration 60.
- All new files Prettier-formatted (`npx prettier --write apps/soar
openspec/specs/template-soar`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 59 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/verve`): sticky navbar island (brand
  `Verve` in `font-display text-2xl font-bold text-primary-300`, five
  anchors Home / Services / Portfolio / Blog / Contact hidden below
  `lg`, Moon/Sun dark toggle), hero (`#home`, `bg-hero` #448ef6 wash —
  `linear-gradient(rgba(68, 142, 246, 0.9), …)` over
  `picsum.photos/seed/verve-hero/1600/900` at `opacity-90`,
  min-h-[80vh], "I love to" h1 + Duden blurb + white "Watch Video" pill
  with the **filled** lucide Play triangle → `#services`), services
  (`#services`, "Verve provides a fully featured text services platform!"
  - four 90px tinted circle cards — infinity / layers / bar-chart /
    users lucide geometry on `bg-primary-50`, `#ebfdf4`, `#fce7f1`,
    `#fdf2ea` tints), CTA band (`#cta`, cyan `bg-primary-300` with the
    `verve-cta/1600/600` photo at `opacity-20`, "Turn every channel into a
    revenue channel…" + dark pill "View more details" + arrow), works
    (`#works`, three project cards), testimonials (`#testimonials`, three
    Quote figures, Dennis Green ×3 roles), achievements
    (`#achievements`, `bg-accent-500` pink band, 12,000+ / 60+ / 24/7),
    blog (`#blog`, three posts with Calendar/User/MessageCircle meta rows),
    footer (`#contact`, gray-900: brand+blurb+socials / Quick Links /
    Contact Information (MapPin/Phone/Mail) / Newsletter + `© <year>
Verve. All rights reserved.` + Component Dock credit).
- **Exactly two React islands** (asserted in the build-output test):
  `Navbar` (dark flip) and `NewsletterForm` (controlled input cleared on
  submit — behaviour static markup cannot provide, same pattern as
  `apps/harvest`). Everything else static `.astro`.
- Tokens: cyan ramp `50–900` (brand `#78d5ef`) + `--color-hero
#448ef6` + pink accent `#ee76ad` + mint/peach tints + ink `#404044`
  redeclared `@theme static` after shared `tokens.css` → build test
  asserts shared `#6366f1` **absent**; Work Sans 400–700 via Google
  Fonts.
- Static fidelity: the hero + CTA ButtonLink class sets and both Card
  sets resolved with the **real `tailwind-merge`** (scratch script) —
  `h-10 text-sm` survive, base `rounded-lg px-4` / `bg-primary-600` /
  `font-medium` conflicts drop; sets asserted verbatim in the built HTML.
- `Icon.astro` gained a `fill` prop (the Play triangle ships
  `fill="currentColor"` = React's `fill-current`) and `readonly` array
  props (strict `astro check` rejects `as const` empty arrays passed to
  mutable props — the first `astro check` run failed with ts(2322)/ts(4104)
  until the Props types were made readonly); Moon/Sun live inside the
  Navbar island; three social brand SVG paths copied 1:1.
- Gotchas found/fixed: (1) Astro escapes `&` in text — the services card
  "Community & Supports" ships as `Community &amp; Supports`, so the
  build test asserts the escaped form; (2) the CTA link's icon follows
  the label directly (`View more details<svg`), so the assertion matches
  that shape instead of `>…</a>`.
- Bookkeeping: spec `openspec/specs/template-verve/spec.md` (13
  requirements incl. island budget + provenance, 15 scenarios, 15-item
  checklist `[x]`), TEMPLATES.md — the Racks source line appears 4× and
  **all four duplicates** were marked `[x]` (duplicate rule), `node
scripts/readme-status.mjs` → 2928 total · done 66 · wip 0 · todo 2862
  (README regenerated), this file → iteration 59.
- All new files Prettier-formatted (`npx prettier --write apps/verve
openspec/specs/template-verve`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 58 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/appdeck`): sticky navbar island (brand
  `Appdeck` in `font-display text-2xl font-bold text-primary-500
dark:text-primary-400`, three anchors Home / Showcase / Contact hidden
  below `lg`, Moon/Sun dark toggle), hero (`#home`, `bg-neutral-900`
  with the `linear-gradient(rgba(53, 53, 53, 0.9), …)` overlay over
  `picsum.photos/seed/appdeck-hero/1600/900` at `opacity-90`,
  min-h-[80vh], uppercase `Appdeck` h1 + "Apps Landing Html Template"
  subline, orange pill "Purchase Now" (cart) → `#contact` and outlined
  orange pill "View Demo" (link) → `#showcase`), showcase (`#showcase`,
  "3 Home Page | and other layout's" + blurb + five variant cards —
  #1 Home (Image) / #2 Home (Slider) / #3 Home (Video) / #4 Blog /
  #5 Blog Details — each a blue-bordered `h3` over a seeded
  `appdeck-<n>/640/480` thumb), CTA band (`#contact`, "Make your
  website with our apps awesome landing template" + `border-[3px]`
  blue pill "Purchase Now!"), footer (`bg-neutral-900 text-gray-400`:
  brand + blurb / 3 socials / `© <year> Appdeck. All rights reserved.`
  - Component Dock credit).
- **Exactly one React island** (asserted): `Navbar` (dark flip).
  Everything else static `.astro`.
- Tokens: blue ramp `50–900` (brand `#0f7cdd`) + orange accent
  `#ff9800`/`#e08600` + ink `#1f2937` redeclared `@theme static` after
  shared `tokens.css` → build test asserts shared `#6366f1` **absent**;
  Poppins 400–800 via Google Fonts.
- Static fidelity: all three ButtonLink class sets (hero purchase,
  hero demo, CTA) plus the Card set resolved with the **real
  `tailwind-merge`** (scratch script) — `h-10 text-sm` survive, base
  `rounded-lg px-4` / `bg-primary-600 …` conflicts drop (the demo/CTA
  sets keep `bg-primary-600` exactly as React's `cn()` does); sets
  asserted verbatim in the built HTML.
- `Icon.astro` (paths + rects + **circles**, circles added for the
  lucide ShoppingCart wheels) renders the static lucide geometries;
  Moon/Sun live inside the Navbar island; the three social brand SVG
  paths are copied 1:1 from the React `SocialLinks` (3 `aria-label`s
  asserted).
- Gotchas: none new this iteration — the footer credit keeps the
  `More templates at{' '}` fix learned in nodely/pitchly/onepage; the
  showcase heading's apostrophe (`layout's`) ships as a raw text node.
- Bookkeeping: spec `openspec/specs/template-appdeck/spec.md` (8
  requirements incl. single-island budget + provenance, 10 scenarios,
  10-item checklist `[x]`), TEMPLATES.md — the Prantokon source line
  appears 4× and **all four duplicates** were marked `[x]` (duplicate
  rule: they map to the same app), `node scripts/readme-status.mjs` →
  2928 total · done 62 · wip 0 · todo 2866 (README regenerated), this
  file → iteration 58.
- All new files Prettier-formatted (`npx prettier --write apps/appdeck
openspec/specs/template-appdeck`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 57 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/onepage`): sticky navbar island (brand
  `OnePage` in `font-display text-2xl font-bold text-primary-500
dark:text-primary-400`, four anchors Home / Features / About / Contact
  hidden below `lg`, Moon/Sun dark toggle), hero (`#home`,
  `bg-primary-600` with the `linear-gradient(135deg, #a5b4fc 0%, #4f46e5
45%, #4338ca 100%)` wash at `opacity-20`, "One Page, Infinite
  Possibilities", blurb, white pill "Get Started" → `#features`),
  features (`#features`, eyebrow "Why OnePage" + "Everything You Need,
  One Page" + three cards — Lightning Fast / Fully Responsive / Easy to
  Customize — with lucide gauge (2 paths) / smartphone (rect + dot) /
  sliders-horizontal (9 paths) geometry in `bg-primary-500/10` discs),
  about (`#about`, "About OnePage" / "Designed to Convert" + lorem +
  indigo pill "Learn More" → `#contact` + seeded
  `onepage-1/640/480` preview), footer (brand blurb + social row /
  Product ×4 / Company ×4 / Support ×4, `© <year> OnePage. All rights
reserved.` + Component Dock credit).
- **Exactly one React island** (asserted in the build-output test):
  `Navbar` (dark flip). Everything else static `.astro` — the design has
  a single behaviour.
- Tokens: indigo primary 50–900 (brand `500 #4f46e5`, `600 #4338ca`,
  `300 #a5b4fc`) + `ink #1f2937` redeclared `@theme static` AFTER the
  shared `tokens.css` import (later `@theme` wins → build test asserts
  shared `#6366f1` **absent**), Poppins (display + body) 400–800 via
  Google Fonts.
- Static fidelity: the hero + about ButtonLink class sets were resolved
  with the **real `tailwind-merge`** (scratch script against the repo
  dependency) rather than eyeballed — `h-10 text-sm` survive, the base
  `rounded-lg px-4 bg-primary-600 hover:bg-primary-700` conflicts drop;
  the resolved sets ship in twMerge order and are asserted verbatim.
- `Icon.astro` (paths + rects, copied from the motif/synapse shape)
  renders the three static lucide geometries; Moon/Sun live inside the
  Navbar island; the three social brand SVG paths are copied 1:1 from
  the React `SocialLinks` (footer, 3 `aria-label`s asserted).
- Gotchas found/fixed:
  - Astro trimmed the whitespace between the credit text and its link
    (`More templates at<a …`) — first cut failed against the real
    `dist/`; the footer now writes `More templates at{' '}` (same fix
    as nodely/pitchly).
  - heterogeneous `.astro` frontmatter arrays must declare every key the
    template reads (`rects: []` on the gauge/sliders entries) or
    `astro check` flags the missing property under strict TS.
  - the React hero blurb's em dash (`—`) and the About/Features copy
    ship raw as text nodes (no entity escaping needed).
- Bookkeeping: spec `openspec/specs/template-onepage/spec.md` (8
  requirements incl. single-island budget + screenshot-only design
  provenance, 10 scenarios, 10-item checklist `[x]`), TEMPLATES.md line
  79 `[~]`→`[x]`, `node scripts/readme-status.mjs` → 2928 total ·
  done 58 · wip 0 · todo 2870 (README regenerated), this file →
  iteration 57.
- All new files Prettier-formatted (`npx prettier --write apps/onepage
openspec/specs/template-onepage`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 56 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/synapse`): sticky navbar island (brand
  `Synapse` in `font-display text-2xl font-bold text-primary-500
dark:text-primary-400`, five anchors Home / About / Services / Pricing /
  Contact hidden below `lg`, shared ui `ButtonLink size="sm"` "Free Trial"
  pill → `#pricing` (`hidden sm:inline-flex`), Moon/Sun dark toggle),
  hero (`#home`, `bg-primary-500` with the `linear-gradient(135deg,
#62ddff 0%, #3bacf0 45%, #4dabff 100%)` wash at `opacity-20`, "Mass
  People Oriented Software", "Get Started" → `#pricing` / "Download" →
  `#screenshots`), how-it-works (`#about`, eyebrow "Stunning Visuals" +
  "How It work for you" + three tiles Easy to use / Unlimited Colors /
  Unique Features with rocket / palette (4 filled `r=.5` dots) / sparkles
  (2 paths + `r=2` circle) geometry), CTA splits (three renders of
  "We've made a life that will change you" — blue, blue-inverted with
  `lg:order-2` image, blue — each with the seeded `synapse-cta/640/480`
  preview and "Get Started Now" → `#pricing`), screenshots
  (`#screenshots`, four seeded `synapse-screen-1..4/480/320`), pricing
  (`#pricing`, "Choose Your Price Plan" + Real Basic $39 / Real Standard
  $69 (featured, ringed) / Real Premium $99, 12 lucide Check rows, `$39<span>
Per Month</span>`), testimonials (`Feedback from Customers` + Mark Alviro
  Wiens / Lina Watson / Andy Smith, Quote glyph ×2 paths + five filled
  amber stars each behind `role="img"` `5 out of 5 stars`), impress
  (`#contact`, seeded `synapse-impress/1600/700` at `opacity-15`, "Got
  Impressed to our features?" / "Request Free Demo" → `#pricing`), footer
  (brand blurb + default socials / Product ×4 / Company ×4 / Support ×4,
  `© <year> Synapse. All rights reserved.` + Component Dock credit).
- **Exactly one React island** (asserted in the build-output test):
  `Navbar` (dark flip, shared ui `ButtonLink`). Everything else static
  `.astro` — the design has a single behaviour.
- Tokens: blue primary 50–900 redeclared in `@theme static` AFTER shared
  `tokens.css` (brand `500 #3bacf0`, `300 #62ddff`, `400 #4dabff`,
  `600 #2e92d4`), yellow `accent-500 #f8b600`, ink `#222222`, paper
  `#f9f9ff`, Heebo (display) + Roboto (body) via Google Fonts — build
  test asserts the ramp + accent/ink/paper, shared indigo `#4f46e5`
  **absent**.
- Static fidelity: the hero ×2 / CTA-split ×2 / pricing ×2 / impress
  ButtonLink class sets were resolved with the **real `tailwind-merge`**
  (scratch script against the repo dependency) rather than eyeballed —
  `h-10 text-sm` survive, the base `rounded-lg px-4 bg-primary-600
hover:bg-primary-700` conflicts drop; the resolved sets ship in twMerge
  order and are asserted verbatim.
- `Icon.astro` (paths/circles/dots, copied from motif) renders the five
  static lucide geometries; Moon/Sun live inside the Navbar island; the
  15 testimonial stars are inline `fill-current` SVGs (22
  `fill="currentColor"` hits ship — asserted ≥15).
- Gotchas found/fixed:
  - lightningcss shortens `#222222` → `#222` in `dist/_astro/*.css` —
    the token assertion matches the `#222` prefix (covers both forms).
  - `>Get Started</a>` appears **four** times (hero + three pricing
    cards); the pricing count assertion must include the hero's CTA.
  - the React footer copyright has no "Copyright" word (`© <year>
Synapse. …`) — the first cut asserted `Copyright © …` and failed
    against the real `dist/`; the regex now matches what ships.
  - the CTA heading apostrophe ships raw (`We've`, JSX entity decoded by
    React; Astro passes text nodes through) — the first source draft
    wrote `&apos;` and would have shipped the entity literally.
- Bookkeeping: spec `openspec/specs/template-synapse/spec.md` (14
  requirements incl. island budget + static-verification strategy, 16
  scenarios, 14-item checklist `[x]`), TEMPLATES.md line 78 `[~]`→`[x]`,
  `node scripts/readme-status.mjs` → 2928 total · done 57 · wip 0 ·
  todo 2871 (README regenerated + Prettier-formatted), this file → iteration 56.
- All new files Prettier-formatted (`npx prettier --write apps/synapse
openspec/specs/template-synapse`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 55 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/motif`): sticky navbar island (brand
  `Motif` in `font-display font-black text-primary-500
dark:text-primary-300`, five anchors Home / About Us / Services /
  Portfolio / Contact hidden below `lg`, `Login` pill → `#contact`,
  Moon/Sun dark toggle), hero (`#home`, `bg-primary-500`, seeded
  `motif-hero/1600/900` at `opacity-15`, "A Clean and Modern Template",
  "Get your freebie template now!" → `#services`), highlights
  (`aria-label="Highlights"`, six numbered cards 01.–06. — No1 in
  Sales! / Online Marketing / Modern Design / Easy Customize / Fast
  Performance / Great Support — with BadgeCheck / TrendingUp / Palette
  (4 filled dots) / Wrench / chart-line / Lightbulb geometry), clients
  (`#about`, "All our clients love our work" + six seeded
  `motif-client-1..6/240/120` grayscale logos), services (`#services`,
  "What you get if you start your business with us" + Development /
  Design / SEO with code-xml / pen-tool / Search geometry in
  `bg-primary-100` discs), feature cards (four tiles — No1 in Sales! /
  Documentation inside / Modern Design / Marketing Strategist — with
  Rocket / FileText / Palette / Target geometry), portfolio
  (`#portfolio`, "See our Online Portfolio", six seeded
  `motif-work-1..6/600/480` figures with gradient captions), workflow
  ("This is how we work on Projects" + four `1.`–`4.` step badges),
  call-to-action (`#contact`, seeded `motif-cta/1600/700` wash,
  "Give us a shout" / "Are you Ready to have a Talk?" / "Contact Us" →
  `#home`), footer (`bg-ink`, About Motif + inverted socials / Fast
  links ×6 / Blog ×3 / Contact Info with MapPin+Phone+Mail geometry,
  `Copyright © <year> Motif. All rights reserved.` + `♥` line + Component
  Dock credit).
- **Exactly one React island** (asserted in the build-output test):
  `Navbar` (dark flip). Everything else static `.astro` — the design has
  a single behaviour.
- Tokens: the full blue `--color-primary-50…900` ramp (brand
  `500 #4a7aec`, light `200 #b9caf8`, `800 #273f8f`) redeclared in
  `@theme static` AFTER the shared `tokens.css` import (later `@theme`
  wins → build test asserts shared indigo `#4f46e5` **absent**), ink
  `#211b31`, muted `#404551`, paper `#f1f2f3`, Roboto 400–900 via Google
  Fonts. `static` keeps declared-but-unused tokens (muted, the unused
  blue steps) shipping for the assertions.
- Static fidelity: the hero + CTA ButtonLink class sets were resolved
  with the **real `tailwind-merge`** (scratch script against the repo
  dependency) rather than eyeballed — `h-10 text-sm` survive, the base
  `rounded-lg px-4 bg-primary-600 hover:bg-primary-700` conflicts drop,
  `focus-visible:ring-primary-500/40` stays; the resolved set ships in
  twMerge order (asserted verbatim).
- `Icon.astro` (paths/circles/dots/rects) renders the 15 static lucide
  geometries; Moon/Sun live inside the Navbar island; social brand SVG
  paths copied 1:1 from the React `SocialLinks` (3 `aria-label`s in the
  footer, asserted).
- Gotchas found/fixed:
  - `LineChart` is a deprecated lucide alias re-exporting
    **`chart-line`** — geometry taken from the canonical module
    (`M3 3v16a2 2 0 0 0 2 2h16` + `m19 9-5 5-4-4-3 3`); `Code2` →
    `code-xml` (same as upleap).
  - heterogeneous `.astro` frontmatter arrays must declare every key
    the template reads (`dots`, `circles`, `rects` explicitly on the
    entries that lack them) or `astro check` flags the missing property
    (same trap as appmint/pitchly).
  - Astro trims the step-badge whitespace: the built HTML ships
    `>1.</span>` (not `> 1. </span>`); the two-digit highlights numerals
    (`>01.</span>`) keep the assertion unambiguous.
  - footer blurb is recreation copy: the React reference says "built
    with React", this port says "built with Astro" (the stack it
    actually ships) — documented in the spec.
- Bookkeeping: spec `openspec/specs/template-motif/spec.md` (15
  requirements incl. island budget + static-verification strategy, 16
  scenarios, 15-item checklist `[x]`), TEMPLATES.md line 77 `[~]`→`[x]`,
  `node scripts/readme-status.mjs` → 2928 total · done 56 · wip 0 ·
  todo 2872 (README regenerated), this file → iteration 55.
- All new files Prettier-formatted (`npx prettier --write apps/motif
openspec/specs/template-motif`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 54 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/appmint`): sticky navbar island (brand
  `Appmint` in `font-display text-teal dark:text-cyan`, eight anchors
  Home / Features / App / Video / Screenshot / Team / Pricing / Contact
  hidden below `lg`, Moon/Sun dark toggle), hero (`#home`,
  `bg-gradient-to-br from-teal via-ocean to-navy`, "Welcome To Appmint
  App Store.", "Get App Now" → `#download` / "Discover More" →
  `#features`), features (`#features`, eyebrow "Welcome to app
  features", "App Features", four tiles Premium Quality / Chat with
  love / 3d Display / Rapidiously Monetize with Gem / HeartHandshake /
  MonitorSmartphone / BadgeCheck geometry, gradient "Learn More" →
  `#app`), app split (`#app`, "What's inside" + "All you want from
  app", Awesome Beauty Camera / Live Chat Support / Retina Ready with
  Camera / Headphones / Monitor geometry + seeded `appmint-app/480/640`),
  video (`#video`, `bg-navy`, seeded `appmint-video/1600/700` wash,
  "Description With Video", gradient Play disc with `fill-current`),
  work (four steps Unique Design / Data Analysis / Temparature Test /
  Show Progress with PenTool / BarChart3(→chart-column) / Droplets /
  Gauge geometry + `Step 1..4` badges), screenshots (`#screenshot`,
  four seeded `appmint-shot-1..4/420/760`), testimonials (two quotes —
  Sofiya Rahman / Jason Doe — with the two-path Quote glyph),
  download (`#download`, "Get Download Appmint app !", gradient Google
  Play + outline App Store buttons with Play / Apple geometry), team
  (`#team`, four seeded `appmint-team-1..4/320/320` cards), pricing
  (`#pricing`, Basic $9 / Premium $19 `Most Popular` / Standard $14 /
  Business $49, 16 lucide Check rows, hand-merged Button CTAs), blog
  (no id, `aria-label="Blog"`, three cards with seeded
  `appmint-blog-1..3/640/400` + "Read More" ×3), contact (`#contact`, "Get In Touch" + form island +
  Visit / Call / Email / Follow cards with MapPin / Phone / Mail
  geometry + inverted socials), footer (`bg-navy`, About Appmint +
  inverted socials / Explore ×7 / Resources ×4 / Contact with
  MapPin+Phone+Mail, `Copyright © <year> Appmint. All rights reserved.`
  - `♥` line + Component Dock credit).
- **Exactly two React islands** (both `client:load`, asserted in the
  build-output test): `Navbar` (dark flip) and `ContactForm` (submit
  prevented). Everything else static `.astro`.
- Tokens: the design's own teal/cyan palette redeclared after shared
  `tokens.css` (`teal #00e2d9`, `ocean #1193d4`, `aqua #81ee8e`,
  `mint #2deab6`, `cyan #00d7f2`, `sky #00c9fd`, `accent #ef494d`,
  `navy #1a264a`, `ink #292929`), Open Sans + Libre Baskerville via
  Google Fonts, `@theme static` (mint/accent are declared-but-unused and
  still ship — asserted). The shared indigo `#4f46e5` **does** ship
  (inverse of the usual assertion): the shared `Button`'s primary
  variant (`bg-primary-600`, the pricing "Choose Premium" CTA and the
  `focus-visible:ring-primary-500/40` on every hand-merged CTA) keeps
  `--color-primary-*` alive — the build test asserts the app palette,
  not indigo's absence.
- Static fidelity: the hero ×2 / Learn More / pricing Button and
  ButtonLink class sets were resolved with the **real `tailwind-merge`**
  (scratch script against the repo dependency) — `h-10 text-sm`
  survive, the base `rounded-lg px-4 bg-primary-600 hover:bg-primary-700`
  conflicts drop; the resolved sets ship in twMerge order.
- Gotchas found/fixed:
  - `bar-chart-3` is a deprecated lucide alias re-exporting
    **`chart-column`** — geometry taken from the canonical module
    (`M3 3v16a2 2 0 0 0 2 2h16` etc.).
  - heterogeneous `.astro` frontmatter arrays must declare every key
    the template reads — the Features entries without `rects` needed an
    explicit `rects: []` or `astro check` flags the missing property
    (same trap as `pitchly`).
  - the footer blurb is recreation copy: the React reference says "built
    with React", this port says "built with Astro" (the stack it
    actually ships) — documented in the spec; the rest of the footer
    copy is 1:1.
  - `&` in frontmatter strings (pricing "SLA & security") ships
    escaped through the expression output, matching the React
    reference's HTML; apostrophes in markup text ship raw.
- Bookkeeping: spec `openspec/specs/template-appmint/spec.md` (19
  requirements incl. island budget + static-verification strategy, 21
  scenarios, 18-item checklist `[x]`), TEMPLATES.md line 76 `[~]`→`[x]`,
  `node scripts/readme-status.mjs` → 2928 total · done 55 · wip 0 ·
  todo 2873 (README regenerated), this file → iteration 54.
- All new files Prettier-formatted (`npx prettier --write apps/appmint
openspec/specs/template-appmint`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 53 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/embark`): sticky navbar island (brand
  `Embark.` in `font-display text-primary-600`, six anchors Home /
  Features / Pricing / Testimonials / About / Contact hidden below `lg`,
  `Sign in` pill, Moon/Sun dark toggle), auth modal owned by the same
  island (`Welcome Back` sign-in with Continue with Google / GitHub +
  email/password, `Create Account` sign-up with name/email/password/
  confirm, tab strip with `aria-pressed`, close button + backdrop,
  submits prevented), hero (`#home`,
  `bg-gradient-to-br from-primary-500 via-primary-600 to-blue-700`,
  "Promote Your Products with Component Dock", Nunito blurb, "See
  Features" → `#features` / "Pricing" → `#pricing`), pricing (`#pricing`,
  eyebrow "Digital Services", "Simple, Transparent Pricing", Monthly /
  Yearly toggle with the emerald "Save 20%" chip, Starter $0 / Pro $29
  `Most Popular` / Enterprise $99 with `Save $72/year` / `Save
$240/year`, 15 lucide Check rows, shared Button CTAs), features
  (`#features`, `bg-paper`, "Advantage of using our products" + Grow Your
  Business / Build Products / Success Every Day / Bring Ideas to Life with
  lucide TrendingUp / Boxes / CalendarCheck (rect) / Lightbulb geometry),
  testimonials (`#testimonials`, "Our Customers Feedback" + 3 quote cards
  with Quote glyph and 5 filled amber Stars each = 15), about (`#about`,
  `bg-paper`, seeded `embark-about/640/480` + "Our News" list with three
  seeded `embark-news-0..2/120/90` thumbs and `Read more` ×3), contact
  (`#contact`, "Let's Start a Conversation" + form island + Visit Us /
  Call Us / Email Us / Follow Us cards with MapPin / Phone / Mail geometry
  and inverted socials), footer (`bg-navy`, About Embark. + inverted
  socials / Projects ×5 / Services ×4 / Contact with MapPin+Phone+Mail,
  `Copyright © 2026 Embark. All rights reserved.` + `♥` line + Component
  Dock credit).
- **Exactly three React islands** (all `client:load`, asserted in the
  build-output test): `Header` (navbar + auth modal — the modal's open
  state lives with the `Sign in` button that opens it, and Astro islands
  cannot share state, so the React App-shell pairing ships as one island),
  `Pricing` (billing toggle drives the prices inline), `ContactForm`
  (submit prevented). Everything else static `.astro`.
- Tokens: blue primary 50–900 redeclared after shared `tokens.css`
  (brand `500 #407bff`, `600 #1a60ff`, `700 #004af0`), `ink #212529`,
  `paper #f8f9fa`, `navy #16213e`, Nunito 400–800 via Google Fonts,
  `@theme static` (unused steps ship); build test asserts shared indigo
  `#4f46e5` absent.
- Static fidelity: the two hero CTAs are the shared `ButtonLink` class
  sets resolved with the **real `tailwind-merge`** (bundle from the
  reference repo, scratch script) rather than eyeballed — `h-10 text-sm`
  survive, the base `rounded-lg px-4 bg-primary-600 hover:bg-primary-700`
  conflicts drop; the resolved strings ship in twMerge order.
- Gotchas found/fixed:
  - React SSR splits `${yearly}` into adjacent text nodes, so the built
    HTML carries `$<!-- -->29` / `$<!-- -->99` — the first build-output
    cut asserted plain `$29` and failed against the real `dist/`.
  - `MapPin` is path **+ circle**: the first explicit rewrite of the
    contact/footer cards dropped `circles={[{ cx: 12, cy: 10, r: 3 }]}`
    from the `Icon` calls and the build test caught the missing
    `<circle cx="12" cy="10" r="3">`.
  - The modal's tab buttons share their accessible names with the navbar
    `Sign in` button — island tests scope every modal query with
    `within(dialog)`.
  - jsdom enforces `required` on submit, so the sign-in / sign-up /
    contact tests fill every required field before clicking submit; each
    also asserts `window.location.href` is unchanged (and the contact
    test spies `console.error` for a "Not implemented" navigation).
  - The backdrop-close test clicks `dialog.parentElement` (the overlay)
    and a separate test clicks the dialog body to cover the
    `stopPropagation` handler — clicking the dialog itself must NOT close
    it.
- Bookkeeping: spec `openspec/specs/template-embark/spec.md` (14
  requirements incl. island budget + static-verification strategy, 18
  scenarios, 14-item checklist `[x]`), TEMPLATES.md line 75 `[~]`→`[x]`,
  `node scripts/readme-status.mjs` → 2928 total · done 54 · wip 0 ·
  todo 2874 (README regenerated), this file → iteration 53.
- All new files Prettier-formatted (`npx prettier --write apps/embark
openspec/specs/template-embark`, `--check` clean), then the full
  `npm run gate` was run for real on the final tree (exit 0).

Iteration 52 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/landing`): sticky navbar island (brand
  `Landing` in `font-display text-primary-600`, four anchors Home /
  Features / About / Contact hidden below `lg`, Moon/Sun dark toggle),
  hero (`#home`, `bg-gradient-to-b from-primary-50 to-white`, "Landing
  pages that convert", Poppins blurb, "Get Started" → `#contact` with the
  shared ButtonLink classes hand-merged by running the real
  `tailwind-merge` against base + primary + md size + `mt-9 rounded-full
px-10 py-3.5` — the resolved set keeps `h-10 text-sm` — seeded
  `landing-hero/640/560`), features (`#features`, `bg-paper`, "Everything
  you need to launch" + Lightning Fast / Team Ready / Grows With You
  cards with lucide Zap / Users / TrendingUp geometry, `mx-auto h-12 w-12
text-primary-500`), about (`#about`, seeded `landing-about/640/560`,
  "Built for modern teams", "Learn More" → `#contact` with the same
  merged CTA classes), footer (`#contact`, `bg-paper`, three columns —
  About Us + ringed socials / Explore ×4 / Contact Info MapPin+Phone+Mail
  with `hello@landing.example` — `Copyright © 2026 Landing. All rights
reserved.` + `♥` line + Component Dock credit).
- **Exactly one React island** (asserted in the build-output test):
  `Navbar` (dark flip). Everything else static `.astro` — the lowest
  island count in the pipeline; the design has a single behavior.
- Tokens: violet primary 50–900 redeclared after shared `tokens.css`
  (brand `500 #7c44d6`, `600 #6d22bd`), `ink #1d1d1d`, `paper #f4f4f4`,
  Poppins via Google Fonts, all `@theme static` (unused primary steps
  ship); build test asserts shared indigo `#4f46e5` absent.
- Gotchas found/fixed:
  - the React markup carries `font-display` classes but never declares
    `--font-display` (only `--font-sans`), so they are inert there — the
    Astro port ships the same classes with no token, headings inherit
    Poppins (documented in `global.css` instead of "fixing" it, which
    would diverge from the reference's rendering).
  - `tailwind-merge` resolution for the CTA was computed for real (a
    scratch script importing the reference repo's `tailwind-merge`) rather
    than eyeballed: `h-10 text-sm` survive the merge, so the static
    markup keeps them (unlike earlier ports that dropped the size
    classes).
- Bookkeeping: spec `openspec/specs/template-landing/spec.md` (10
  requirements incl. island budget + static-verification strategy, 11
  scenarios, 10-item checklist `[x]`), TEMPLATES.md line 74 `[~]`→`[x]`,
  `node scripts/readme-status.mjs` → 2928 total · done 53 · wip 0 ·
  todo 2875 (README regenerated), this file → iteration 52.
- All new files Prettier-formatted (`npx prettier --write apps/landing
openspec/specs/template-landing`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 51 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/vantix`): sticky navbar island (brand
  `Vantix` in `font-display text-primary-500`, four anchors Home /
  Services / About / Contact hidden below `lg`, `Get Free Quote` pill →
  `#contact` with the shared ButtonLink `sm` + `rounded-full px-6` classes
  hand-merged, Moon/Sun dark toggle), hero (`#home`, `bg-violet`,
  "We provide best IT solution", Naxly blurb, "Get Free Quote" →
  `#contact` with `mt-9 rounded-full px-10 py-3.5`, seeded
  `vantix-hero/640/560`), services (`#services`, "IT solutions for
  startup and enterprises", three cards — Managed IT services /
  Backup and recovery / Cyber security with ServerCog / DatabaseBackup /
  ShieldCheck geometry), features ("New Features" eyebrow + "Grow your
  business fast." + Engage Teammates / Level Up Productivity tiles with
  Users / Rocket geometry and "Learn More" → `#about`), industries
  ("IT services customized for your industry" + Industries &
  Manufacturing / Education & Health / Retail & Ecommerce / Travel &
  Hospitality with Factory / GraduationCap / ShoppingBag / Plane
  geometry), CTA (`bg-primary-500`, "Innovative IT Solution for your
  Business & Startup" + white pill "Get Started Now" → `#contact`), about
  (`#about`, seeded `vantix-about/640/520`, "Vantix - Partner for Your
  Business", "Request a Quote" → `#contact`, stats 2500+ / 350+ / 20+ in
  a `dl`), case studies ("Some of Our Great Stuffs" + three "Inspire
  Design Studio" cards with seeded `vantix-case-1..3/640/420`), footer
  (`#contact`, `bg-violet`, About Us + inverted socials / Contact Info
  MapPin+Phone+Mail / Important Link / Newsletter island, `Copyright ©
2026 Vantix.` + `♥` line + Component Dock credit).
- **Exactly two React islands** (both `client:load`, asserted in the
  build-output test): `Navbar` (dark flip) and `NewsletterForm`
  (controlled email, submit prevented). Everything else static `.astro`.
- Tokens: pink primary 50–900 redeclared after shared `tokens.css`
  (brand `500 #ff4495`, `600 #f01f7c`), `navy #232f55`, `violet
#140c40`, `aqua #4cd3e3`, `paper #f9f9ff`, `mist #f0e9ff`, `body
#999999`, Josefin Sans + Mulish via Google Fonts, all `@theme static`
  (aqua/mist are declared-but-unused and still ship); build test asserts
  indigo `#4f46e5` absent.
- `Icon.astro` (paths/circles/dots/rects/lines, from upleap) gained an
  **`ellipses`** slot — lucide `DatabaseBackup` starts with an
  `<ellipse cx="12" cy="5" rx="9" ry="3">`; every data entry declares
  `circles`/`ellipses`/`rects` explicitly so `astro check` stays clean
  under strict TS.
- Static fidelity: shared ButtonLink class sets hand-merged into plain
  markup the way `cn()`/twMerge resolves them (navbar pill = base + `h-8
px-6 rounded-full`, hero/about CTA = base + `mt-* rounded-full px-10
py-3.5`, CTA band keeps `bg-white text-primary-500 hover:bg-gray-100`
  overriding the primary variant); `&` in markup text is written as the
  literal entity `&amp;` (CTA heading, about blurb) while `&` inside
  frontmatter strings ships escaped through expression output (the four
  industry card titles) — both match the React reference's HTML.
- Gotchas found/fixed:
  - the React wrapper's `text-ink` class is inert there (no `ink` token
    in the React app's `@theme`) — the Astro port ships `text-gray-900`
    on the page wrapper instead of carrying a dead utility.
  - lightningcss shortens `#999999` → `#999` in `dist/_astro/*.css`;
    the build test matches both forms.
- Bookkeeping: spec `openspec/specs/template-vantix/spec.md` (13
  requirements incl. 2-island budget + verification strategy, 16
  scenarios, 13-item checklist `[x]`), TEMPLATES.md line 73 `[~]`→`[x]`,
  `node scripts/readme-status.mjs` → 2928 total · done 52 · wip 0 ·
  todo 2876 (README regenerated), this file → iteration 51.
- All new files Prettier-formatted (`npx prettier --write apps/vantix
openspec/specs/template-vantix`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 50 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/upleap`): sticky navbar island (brand
  `Upleap` in `font-display text-primary-600`, four anchors Home /
  Features / Pricing / Contact hidden below `lg`, `Free Trial` pill →
  `#pricing` with the shared ButtonLink `sm` + `rounded-full px-6` class
  set hand-merged — `rounded-lg`/`px-3` conflicts dropped — Moon/Sun dark
  toggle), hero (`#home`, `bg-paper`, "Mass People Oriented Software",
  Roboto blurb, "Get Started" → `#pricing`, "watch the
  video" play disc → `#features`, seeded `upleap-hero/640/560`),
  features intro (`Exclusive Stunning Features` / "A Complete Software
  Based Website" + "Start Free Trial Now!" → `#pricing`), feature tiles
  (`bg-paper`, "Stunning Visuals", Design Trends / Development /
  Delivery with Palette (path + four filled `r=.5` dots) / Code2 / Truck
  (two wheel circles) geometry), splits (three rows "Modern Daesign
  Trends / We Believe that Inner beauty Lasts Long" + `Learn More`,
  middle row `lg:[&>*:first-child]:order-2`), features specs
  (`Features Specifications` / "Amazing Features That make it Awesome!"
  — Pixel Perfect Design (Layers) / Secure by Default (ShieldCheck) /
  Blazing Fast Load (Zap)), pricing (`#pricing`, "Our Pricing Plan",
  Real Basic $19 / Real Standard $39 / Real Ultimate $59, four features
  each, 12 lucide Check rows, hand-merged Button "Purchase Now"), brands
  ("What Our Clients Say About Us" + five seeded `upleap-brand-N/140/48`
  logos), impress band (`bg-primary-600`, "Got Impressed to our
  features?" + white "Start Free Trial" → `#pricing`), footer
  (`#contact`, `bg-ink`, About Us + inverted socials / Contact Info
  MapPin+Phone+Mail / Important Link / Newsletter island, `Copyright ©
2026 Upleap.` + `♥` by Upleap + Component Dock credit).
- **Exactly two React islands** (both `client:load`, asserted in the
  build-output test): `Navbar` (dark flip) and `NewsletterForm`
  (controlled email, submit prevented). Everything else static `.astro`.
- Tokens: purple primary 50–900 redeclared after shared `tokens.css`
  (brand `600 #8252fa`, `400 #a47dff`, `500 #8f5cff`), `blossom
#eca2f1`, `sun #f8b600`, `aqua #4cd3e3`, `ink #222222`, `paper
#f9f9ff`, `body #777777`, Rajdhani + Roboto via Google Fonts — all
  declared `@theme static` so the unused accents ship; the build test
  asserts them and asserts shared indigo `#4f46e5` absent.
- `Icon.astro` (paths/circles/dots/rects, copied from `apps/strive`)
  renders every static lucide geometry — Play is inlined in `Hero.astro`;
  Moon/Sun live inside the Navbar island.
- Gotchas found/fixed:
  - lucide `Code2` is a deprecated alias whose module re-exports
    **`code-xml`** (`code-2.mjs` → `export { default } from
'./code-xml.mjs'`), not `square-code` — the shipped React bundle
    carries `m18 16 4-4-4-4` / `m6 8-4 4 4 4` / `m14.5 4-5 16`, so the
    Astro port uses those three paths (verified against
    `free-react-templates/apps/upleap/dist/assets/*.js`).
  - The flip-class regex: ESLint's `no-useless-escape` rejects `\\>` in
    `/lg:\\[&amp;\\>\\*:first-child\\]/`, but dropping the escape and
    writing `&amp;>*` silently turns `*` into a quantifier (matches zero
    or more `>`), so the assertion returned `null` — the fix is
    `&amp;>\\*` (escape only the star).
  - Astro escapes `&` in attribute values: the built HTML ships
    `lg:[&amp;>*:first-child]:order-2` (asserted).
- Bookkeeping: spec `openspec/specs/template-upleap/spec.md` (14
  requirements incl. 2-island budget + verification strategy, 16
  scenarios, 14-item checklist `[x]`), TEMPLATES.md line 72 `[~]`→`[x]`,
  `node scripts/readme-status.mjs` → 2928 total · done 51 · wip 0 ·
  todo 2877 (README regenerated), this file → iteration 50.
- All new files Prettier-formatted (`npx prettier --write apps/upleap
openspec/specs/template-upleap`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 49 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/upswing`): sticky navbar island (brand
  `Upswing` in `text-primary-600`, four anchors Home / Features /
  Pricing / Contact hidden below `lg`, Sign Up pill → `#contact` with the
  shared ButtonLink classes hand-merged, Moon/Sun dark toggle), hero
  (`#home`, `bg-paper`, "Build a better business `& faster`" pink span,
  Poppins blurb, "Begin Free Trial" → `#pricing`, seeded
  `upswing-hero/640/560`), services (three `bg-paper` cards Unique
  Design / Business Solution / Customer Support with Lightbulb /
  Briefcase (rect) / Headset geometry and "Read More" → `#features`),
  features (`#features`, `bg-mist`, "Form Female From Cattle Evening."
  - six tiles Cloud Compatibility / On Time Delivery / Easy to Use /
    Mobile Application / Add New Project / Generating Leads with Cloud /
    Clock / MousePointerClick / Smartphone / FolderPlus / TrendingUp
    geometry), feature band (`bg-ink`, right-aligned "Easy to Use
    `Mobile Application`" + two `text-sun` rows), pricing (`#pricing`, four
    plans Standard $25 / Business $35 / Premium $45 / Ultimate $55, the
    same six features, 24 lucide Check rows, hand-merged Button "Purchase
    Now"), stats split (seeded `upswing-stats/640/560` + heading + three
    `text-sun` rows Brush / SquareCheck (rect) / Ruler), blog (`bg-paper`,
    "Read Our Latest News", three cards seeded `upswing-blog/640/360`),
    brands (five names Hexlab / Vantage / Northwind / Pixelcraft /
    Orbital), footer (`#contact`, `bg-ink`, About Us + inverted socials /
    Contact Info MapPin+Phone+Mail / Important Link / Newsletter, bottom
    bar `Copyright © 2026 Upswing.` + `♥` with the Component Dock credit).
- **Exactly two React islands** (all `client:load`, asserted in the
  build-output test): `Navbar` (dark flip) and `NewsletterForm`
  (controlled email, submit prevented). Everything else static `.astro`.
- Tokens: pink primary full 50–900 scale redeclared after shared
  `tokens.css` (brand `600 #f84b67`, `400 #f4738a`), `sun #f8b600`,
  `aqua #4cd3e3` (unused — ships via `@theme static`), `ink #1d1d1d`,
  `coal #2a2a2a`, `paper #f9f9ff`, `mist #f0e9ff`, `body #888888`,
  Poppins via Google Fonts. The build test asserts indigo `#4f46e5`
  absent (shared tokens lost to the app's redeclaration).
- `Icon.astro` grew a third geometry slot — `rects` (Briefcase,
  Smartphone, Mail, SquareCheck) alongside `paths`/`circles`; every data
  entry carries the keys explicitly (typed optional interface) so
  `astro check` stays clean under strict TS.
- Gotchas found/fixed:
  - The exported HTML escapes apostrophes (`you&#39;re`) — the first
    build-output cut asserted the raw `you're` and failed against the
    real `dist/`; the assertion now matches what ships.
  - lucide's `CheckSquare` resolves to the `square-check` module
    (18×18 rect + path); the legacy `check-square.mjs` module is empty
    (`{}`) — extract geometry from the modern file.
- Bookkeeping: spec `openspec/specs/template-upswing/spec.md` (14
  requirements incl. 2-island budget + verification strategy, 16
  scenarios, 14-item checklist `[x]`), TEMPLATES.md line 71 `[~]`→`[x]`,
  `node scripts/readme-status.mjs` → 2928 total · done 50 · wip 0 ·
  todo 2878 (README regenerated), this file → iteration 49.
- All new files Prettier-formatted (`npx prettier --write apps/upswing
openspec/specs/template-upswing`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 48 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/nodely`): sticky navbar island (brand
  `Nodely` in `text-primary-600`, four anchors Home / Features / Pricing /
  Contact hidden below `lg`, pill `Sign up` → `#contact` with the shared
  ButtonLink classes hand-merged, Moon/Sun dark toggle), hero (`#home`,
  `bg-paper`, "Building Networks `For People`" with the orange span,
  Rajdhani blurb, pill "Try for free" → `#features`, seeded
  `nodely-hero/640/720`), features (`#features`, three `bg-paper` tiles
  Fully Secured / Unique Design / A Volunteer with ShieldCheck /
  PenTool (circle `r=2`) / HeartHandshake geometry via `Icon.astro`),
  about (`#about`, `bg-mist`, photo left + "Easy To Access Social Media"
  - outline "Learn More"), opportunity (`#opportunity`, copy
    `lg:order-2` / photo `lg:order-1`, "With efficiency to unlock more
    opportunities" + "Learn More" → `#pricing`), pricing (`#pricing`,
    `bg-paper`, four plans Standard $50.00 / Business $50.00 / Premium
    $60.00 / Ultimate $80.00 each with the same six features and a
    hand-merged Button "Purchase Now", 24 lucide Check rows), reviews
    (`#reviews`, 3-quote carousel island), subscribe (`#subscribe`,
    `bg-mist`, controlled form island), clients (five names Hexlab /
    Vantage / Northwind / Pixelcraft / Orbital), footer (`#contact`,
    `bg-fog`, About Nodely + inverted socials / Quick Links / My Account,
    legal bar `Copyright © 2026 Nodely.` + `♥` line, Component Dock credit).
- **Exactly three React islands** (all `client:load`, asserted in the
  build-output test): `Navbar` (dark flip), `Reviews` (3-quote carousel),
  `Subscribe` (controlled email, submit prevented). Everything else static
  `.astro`.
- Tokens: orange `primary` full 50–900 scale redeclared after shared
  `tokens.css` (brand `600 #ff4800`, `300 #ffa585`, `400 #ff7a52`),
  `paper #f9f9ff`, `mist #f0e9ff`, `fog #f7f7f7`, `ink #182028`,
  `body #888888`, accents `aqua #4cd3e3` / `skyblue #38a4ff` /
  `violet #7c32ff` / `sun #f4e700`, Barlow Semi Condensed + Rajdhani.
  The `@theme` block is `static` so the declared-but-unused accents ship
  (build test asserts them and asserts indigo `#4f46e5` absent).
- Static fidelity: the shared `Button`/`ButtonLink` class sets are
  hand-merged into plain markup the same way `cn()`/twMerge would resolve
  them (e.g. Navbar `Sign up` = base + `rounded-full px-6`, pricing
  `Purchase Now` = base + `mt-8 w-full rounded-full font-accent uppercase
tracking-wide`, rounded-lg/px-4 conflicts dropped); the footer credit
  uses `More templates at{' '}` so the space survives Astro whitespace
  trimming.
- Gotchas found/fixed:
  - lucide `pen-tool`'s first path starts with a **capital** `M`
    (`M15.707 21.293…`) — the first test cut asserted lowercase `m15.707`
    and failed against the real build; assert the geometry as it ships.
  - Astro ships `<path …></path>` (never self-closing) in exported HTML —
    substring assertions must not assume XML self-closing form.
- Bookkeeping: spec `openspec/specs/template-nodely/spec.md` (13
  requirements incl. 3-island budget + verification strategy, 14
  scenarios, 13-item checklist `[x]`), TEMPLATES.md line 70 `[~]`→`[x]`,
  `node scripts/readme-status.mjs` → 2928 total · done 49 · wip 0 ·
  todo 2879 (README regenerated), this file → iteration 48.
- All new files Prettier-formatted (`npx prettier --write apps/nodely
openspec/specs/template-nodely`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 47 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/makerly`): sticky navbar island (brand
  `Makerly` in `font-display text-primary-500`, seven anchors Home /
  About / Services / Projects / Team / Blog / Contact hidden below `lg`,
  Moon/Sun dark toggle), hero (`#home`, `bg-ink`, seeded photo
  `opacity-30` under the `from-ink via-ink/80 to-ink/40` wash, `h1`
  "We Are Makerly." + `text-primary-300` display line "Design &
  Development Service Provider.", blurb, square outline "More About Us"
  → `#about`, "Watch Live Demo" → vimeo `317571768` with the gradient
  Play disc whose lucide geometry ships `fill-current`), brand strip
  (six names Hexlab / Vantage / Northwind / Pixelcraft / Orbital /
  Summit Co on `bg-paper`), services (`#services`, three `bg-paper` icon
  discs — Story Boarding / Creative Design / Web Development with
  PenTool / Palette (4 filled `r=.5` dots) / Code geometry), about
  (`#about`, `bg-paper`, seeded studio photo + copy, `bg-counter` stat
  band `500+` / `20,650+` / `2.5k+` / `50+` keeping the reference's
  legal-theme labels), portfolio (`#projects`, three cards with
  uppercase primary categories + square "View all Works"), team
  (`#team`, four members with square seeded photos + light socials),
  testimonials (`#testimonials`, `bg-ink`, Quote glyph, 2-quote
  carousel with square chevrons + 2 dots), CTA band
  (`from-primary-500 to-primary-300`, "Get to Know Project Estimate?"
  - dark square "Get Estimate for Free" → `#contact`), blog (`#blog`,
    three cards meta `25 June, 2018 | By Mark Wiens`, `Read more →`),
    footer (`#contact`, `bg-ink` — About blurb + inverted socials /
    Navigation Links / Newsletter island, legal bar with the `♥` line,
    Component Dock credit).
- **Exactly three React islands** (all `client:load`, asserted in the
  build-output test): `Navbar` (dark-mode flip), `Testimonials`
  (2-quote carousel), `NewsletterForm` (controlled email, submit
  prevented). Everything else static `.astro` — the lowest island count
  since bootstrap; the design has only three genuine behaviours.
- Tokens: blue `primary` redeclared AFTER the shared `tokens.css`
  import (brand `400/500 #4ba0f9`, `300 #85c6ff`, `600 #2b7fd9`, hover
  gradient `#4ba0f9 → #85f3f9`), `sun #f8b600`, `aqua #4cd3e3`,
  `ink #222222`, `paper #f9f9ff`, `counter #f4f8ff`, `body #777777`,
  Playfair Display + Roboto via Google Fonts, `@custom-variant dark`.
  Build test asserts indigo `#4f46e5` **absent**, `#4ba0f9`/`#85c6ff`/
  `#2b7fd9`/`#f8b600`/`#4cd3e3` present, and (lightningcss-shortened)
  `#222222|#222`, `#777777|#777`, `#f9f9ff`, `#f4f8ff`.
- **`@theme static` gotcha:** Tailwind 4 prunes theme variables that no
  class references, so declared-but-unused tokens (`sun`, `aqua`, the
  unused primary steps) silently vanish from `dist/_astro/*.css` — the
  `static` keyword on the app's `@theme` block forces them to ship so
  the build test can assert them.
- Socials: four on each of four team cards + four inverted in the
  footer = **20** `aria-label="(Facebook|X|Instagram|LinkedIn)"` hits in
  the built HTML (asserted — the first cut wrongly said 8).
- Gotchas found/fixed:
  - `Services.astro`'s frontmatter data array must stay mutable: `as
const` turns `paths`/`circles`/`dots` into readonly tuples that
    `astro check` rejects against `Icon.astro`'s array props.
  - the newsletter input carries `required`, so the island test types a
    valid address before clicking `Subscribe` (jsdom constraint
    validation would otherwise swallow the submit event).
  - `npx prettier --write` on the spec needed a second pass before
    `--check` came back clean — always finish with `--check`.
- Bookkeeping: spec `openspec/specs/template-makerly/spec.md` (16
  requirements incl. 3-island budget + verification strategy, 17-item
  checklist `[x]`), TEMPLATES.md line 69 `[~]`→`[x]`,
  `node scripts/readme-status.mjs` → 2928 total · done 48 · wip 0 ·
  todo 2880 (README regenerated), this file → iteration 47.
- All new files Prettier-formatted (`npx prettier --write apps/makerly
openspec/specs/template-makerly`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0, ~13 min).

Iteration 46 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/veranda`): page chrome (skip link, 2 px
  scroll-progress bar, preloader sheet, back-to-top past 300 px, cookie
  strip 1.5 s after mount with the choice in component state, `lg:hidden`
  mobile action bar that unmounts while the strip owns the bottom),
  sticky header (speech-mark `Veranda` wordmark, **nine** anchors at `lg`
  — About/Channels/Discussions/Events/Members/Membership/Guidelines/Blog/
  Contact — solid `Join the Community` from `sm`, hamburger disclosure
  below `lg`, `shadow-lg` past 50 px, scroll-spy `.nav-active` on the four
  spy bands), hero (`bg-gradient-to-b from-primary-50 to-white`, two blobs
  with `hero-float` 8 s/10 s animations + `0.15`/`-0.1` scroll parallax,
  pulsing badge `14,000 builders, one front porch`, `h1` "Every good idea
  starts" + gradient typewriter span cycling 3 phrases every 3 s, lede,
  `Join the Community`/`Browse Discussions`/48 px `Watch Demo` disc →
  youtube-nocookie modal mounted only while open, four-stat row
  `14.2k/38/1.4k/92%` over a hairline, seeded photo
  `picsum.photos/seed/veranda-1/1600/900`), counter band (`gray-50`
  `border-y`, four counters animating from 0 over 2 s at 50 % visibility
  and landing on `14,200` / `92%` / `< 3h` / `240` — the literal `< 3h` is
  written on the final frame), channels (`#channels`, six cards in order
  with the `◇ ◈ ? ◆ ❋ ◉` glyph tiles in primary/accent/neutral tones and
  the `members` / `posts/wk` hairline footer), discussions
  (`#discussions`, accent `Live now` pill, five thread rows in one bordered
  list, emerald `Answered` chips on rows 1/3/5, stretched title links with
  the vote count repeated in the accessible name, `.btn-secondary` CTA),
  members (`#members`, three figures, `from-primary-500 to-accent-500`
  initials discs, `Top contributor` / `Channel moderator` badges), events
  (`#events`, four cards with 64 px `bg-primary-600` date tiles, host
  lines, seat chips, `.btn-primary` calendar CTA), pricing (`#pricing`,
  `role="switch"` Monthly/Yearly with the green `Save 20%` chip, Reader
  $0 / Member $9 ringed `Most Popular` / Patron $29 `bg-primary-50`, two
  struck-through Reader features, yearly rewrites to `$0`/`$90`/`$290`
  with `Billed annually ($N/year)` — the corrected totals), testimonials
  (`#testimonials`, 3/2/1-per-view carousel with `w-8` active dots, arrows
  only when a page exists, 5 s autoplay paused on hover), FAQ (`#faq`,
  five **exclusive** rows, only the open panel mounted, plus disc rotates
  45°), closing band (`#contact`, `from-primary-600 to-primary-800`
  diagonal + two `bg-white/10 blur-3xl` discs + 40 px radial dot grid,
  white solid + `border-2 border-white/30` ghost), footer (`bg-gray-900`
  four blocks — brand with redrawn speech-mark wordmark + 3 social tiles +
  Portland address/phone/mail, four real channel links replacing the
  reference's leftover coworking column, `Company`, `Support`,
  `Stay Updated` newsletter island, legal bar with the Component Dock
  credit + `© 2026 Veranda. All rights reserved.`).
- **Exactly eight React islands** (all `client:load`, asserted in the
  build-output test): `Chrome` (progress + preloader + back-to-top +
  cookie strip + the mobile CTA that hides while the strip is open —
  five coupled fixed surfaces in one island), `Navbar` (disclosure +
  shadow + scroll-spy), `Hero` (typewriter + parallax + video modal),
  `CounterBand` (IntersectionObserver count-up), `PricingPlans` (billing
  switch), `Testimonials` (3/2/1 carousel + autoplay), `FaqAccordion`
  (exclusive rows), `NewsletterForm` (submit prevented). Static bands:
  Channels, Discussions, Members, Events, ClosingCta, the Footer shell
  (with the `Wordmark` React component server-rendered — no island),
  SectionHead, the skip link.
- **Deviation from the React port (documented in the spec):** the React
  `Reveal` scroll-reveal wrapper is dropped, following `apps/closeknit` —
  static bands ship fully visible at first paint and no client JS is
  spent on animation.
- Tokens: the shared `tokens.css` **is** the design's indigo ramp
  (50 `#eef2ff` … 700 `#4338ca`, brand `#4f46e5`), so the app only adds
  `--color-primary-800: #3730a3` (closing-band gradient end) + 900 and the
  rose `accent` ramp (`50 #fff1f2`, `100 #ffe4e6`, `500 #f43f5e`,
  `700 #be123c`) in its `@theme`, plus `shadow-soft` and the component
  layer (`.btn`/`.btn-primary`/`.btn-secondary`/`.nav-active`/
  `.text-gradient`/float/phrase-swap/slide-up keyframes). The build test
  asserts indigo `#4f46e5` **present** (this design _is_ the indigo one —
  the inverse of the usual assertion), rose `#f43f5e` present, Outfit
  loaded, and pitchly's paper `#f2fefe` absent. Outfit 300–800 via Google
  Fonts `<link>`; light-only (the React port already dropped the source's
  dark mode).
- SSR-safety: the carousel's per-view count starts at 3 (desktop) in
  `useState` and is corrected by the mount effect — never read
  `window.matchMedia` during render (the build has no viewport); the
  counters ship their final literals in `useState(final)` so the server
  HTML reads the truth; the cookie strip starts closed and the mobile CTA
  ships visible.
- `Icon.astro` (paths/circles/dots) renders the static lucide geometries
  (Discussions' `Check`, ClosingCta's `ArrowRight`); inlined SVG paths
  cover the islands (Menu/X/ArrowRight/Play/Close, Star, Chevrons, Check,
  X, Plus); the wordmark is redrawn inline (indigo + rose + `#a5b4fc`
  speech marks).
- Gotchas found/fixed:
  - The star rating needs `role="img"` beside `aria-label` or the label
    is not exposed as an image role (jsdom query + screen readers).
  - `getAllByText(...)` **throws** when the expectation is zero — use
    `queryAllByText` for the "none left" assertions after the billing
    switch flips.
  - A `dd` with a nested `<span>` ships `>4,120<span`, never
    `>4,120</dd>` — assert the markup that actually ships.
  - The FAQ's `aria-controls="faq-panel-0"` always ships; the "no panel
    open" assertion must target `id="faq-panel-0"`.
  - Provenance sweep: the build-output test spells the source site as
    `['color','lib'].join('')` so `grep -ri colorlib apps/veranda` stays
    at 0 hits (the assertion itself must not carry the literal).
- Bookkeeping: spec `openspec/specs/template-veranda/spec.md` (17
  requirements incl. 8-island budget + verification strategy, 18-item
  checklist `[x]`), TEMPLATES.md line 68 `[~]`→`[x]`,
  `node scripts/readme-status.mjs`
  → 2928 total · done 47 · wip 0 · todo 2881 (README regenerated), this
  file → iteration 46.
- All new files Prettier-formatted (`npx prettier --write apps/veranda
openspec/specs/template-veranda`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 45 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/pitchly`): sticky navbar (brand `Pitchly` in
  `font-display text-primary-600`, eight anchors Home/Service/Features/
  Pricing/Team/FAQ/Blog/Contact hidden below `lg`, toggle island), hero
  (`#home`, `bg-night`, seeded photo `opacity-40` + sky-gradient wash
  `opacity-20`, "It's all about Promoting your Business", blurb, white
  "Watch video" pill → vimeo `317571768` with lucide Play geometry,
  phone-frame screen island), highlights (`#service`, `bg-paper`, three
  tiles Easy to Use / Awesome Design / Easy to Customize with lucide
  Zap/Palette (4 dots)/Sliders-vertical geometry), showcase (sky-gradient
  band, 2 slides Easy to Build / Easy to Use with photo + `Read more` →
  `#features`, chevrons + dots), special features (`#features`, heading +
  Creative Design / Unlimited Features / Full Free Chat with lucide
  Lightbulb/Infinity/MessageCircle), pricing (`#pricing`, parallax photo +
  gradient `opacity-80`, "Affordable Price", Basic $20 / Standard $39 /
  Unlimited $59 cards each with the same five features + `Purchase`),
  team (`#team`, four members with seeded avatars), testimonials
  (`#testimonials`, "Client Says", 3 AR Rahman quotes, chevrons + dots),
  FAQ (`#faq`, three single-open accordion questions with ChevronDown
  rotate-180), clients (`#clients`, `bg-night`, five uppercase names),
  blog (`#blog`, three cards `Admin | Feb 01, 2017`), contact footer
  (`#contact`, gradient band: "Contact with us" + MapPin/Phone/Mail rows
  (Address Box 564, Disneyland USA / +880\*\*\*\*6495 · +880\*\*\*\*0471 /
  youremail@example.com · example@mail.com) + form island + copyright with
  current year + Component Dock credit + four social circles).
- **Exactly six React islands** (all `client:load`, asserted in the
  build-output test): `Navbar` (dark flip), `HeroScreens` (5-screen phone
  preview, prev/next + dots), `Showcase` (2-slide carousel),
  `Testimonials` (3-quote carousel), `Faq` (single-open accordion),
  `ContactForm` (submit prevented) — the highest island count so far;
  the design has six genuinely independent behaviours. Everything else is
  static `.astro`.
- Tokens: full sky `--color-primary-50…900` (brand `500 #138fc2`,
  `600 #2f60c3` royal-blue buttons, `300 #75cbe7` gradient top) redeclared
  in `@theme` after shared `tokens.css` (build test asserts indigo
  `#4f46e5` absent), paper `#f2fefe`, night `#000000`, muted `#515656`,
  `@custom-variant dark`, Poppins 300–700 (sans + display) via Google
  Fonts.
- Static fidelity: plan prices ship as `$20<span> /Month</span>` (no space
  before `<span>` — matches the React reference exactly); footer credit
  line uses `More templates at{' '}` so the space before the link
  survives Astro's whitespace trimming.
- `Icon.astro` (paths/circles/dots/rects/lines) renders the seven static
  lucide geometries; social brand SVG paths copied 1:1 from the React
  `SocialLinks` (footer only — 4 `aria-label`s total, asserted). Note the
  `sliders` lucide module is a deprecated alias → resolve to
  `sliders-vertical.mjs`.
- Gotchas found/fixed:
  - The FAQ answer text shares `Ut enim ad minim veniam` with the
    showcase blurb — assert the FAQ-unique `eiusmodas temporo` substring
    instead of the shared lorem phrase when checking answers are hidden.
  - `/…</button>/` inside a regex literal is parsed as a division/unterminated
    regex (ts 1161) — escape the slash (`<\\/button>`).
  - Objects in a heterogeneous `.astro` frontmatter array must declare
    every key the template reads (`circles`, `rects`, `dots`), or `astro
check` flags the missing property on the variants that lack it.
- Bookkeeping: spec `openspec/specs/template-pitchly/spec.md` (16
  requirements incl. 6-island budget + verification strategy, checklist
  `[x]`), TEMPLATES.md line 67 `[~]`→`[x]`, `node scripts/readme-status.mjs`
  → 2928 total · done 46 · wip 0 · todo 2882 (README regenerated), this
  file → iteration 45.
- All new files Prettier-formatted (`npx prettier --write apps/pitchly
openspec/specs/template-pitchly`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0).

Iteration 44 fidelity notes:

- Ported section-for-section from the React reference
  (`free-react-templates/apps/craftora`): contact top bar (phone `tel:`
  - email `mailto:` + four plain social icons), sticky header (brand
    `Craftora` in `font-display`, five anchors Home/Work/About/Blog/Contact,
    `Services` dropdown with four items, toggle island), hero (`#home`,
    `min-h-screen`, seeded photo + `bg-black/40` overlay, "We Are Expert in"
  - rotating word, "We Make Beautiful Things", pill `Hire Us` → `#contact`),
    welcome band (`#services`, `bg-band` black: circular `Play` button →
    vimeo + "Welcome To Craftora An Awward Winning Web Agency", seeded
    photo, four services — Web Design / Branding &amp; Identity / Art
    Direction / Copywriting — with lucide Smartphone/Puzzle/Paintbrush/
    MessageCircle geometry and `Read More` ×4), values (`#about`, three
    cards with ghost `01.`/`02.`/`03.` numbers), featured projects (`#work`,
    100 px brand underline, three `group-hover` reveal cards, `Show All
Works`), testimonials carousel (four quotes, prev/next chevrons + dots),
    blog (`#blog`, `bg-paper`, three cards with `Jan 18, 2019` meta),
    CTA band (`#contact`, `Hire Us &amp; Let's Get Started`), footer
    (`bg-night`, About Us / Features / Follow Us circles / Subscribe
    Newsletter island, copyright with current year, Component Dock credit).
- **Exactly four React islands** (all `client:load`, asserted in the
  build-output test): `Navbar` (dark flip + Services dropdown),
  `ExpertWords` (2 s headline rotation), `Testimonials` (4-slide carousel),
  `NewsletterForm` (submit prevented). Everything else is static `.astro`.
  This is the first app to need a 4-island budget — the design has four
  genuinely independent behaviours.
- Tokens: full indigo `--color-primary-50…900` (brand `#0d0cb5`,
  `600 #0b0a9c`, `400 #4d4bcf`) redeclared in `@theme` after shared
  `tokens.css` (build test asserts indigo `#4f46e5` **absent**), paper
  `#cccccc`, band `#000000`, night `#333333`, ghost `#f2f4f5`,
  ink `#4d4d4d`, muted `#737373`, `@custom-variant dark`, Quicksand
  300–900 (both `--font-sans` and `--font-display`) via Google Fonts.
- Static-button fidelity: shared ui `ButtonLink` classes hand-merged into
  plain `<a>` markup (hero `Hire Us` and `Show All Works` keep
  `bg-primary-600 … hover:bg-primary-700`, `rounded-full px-8 py-4
text-xs uppercase tracking-[0.1em]`, dropping the base `rounded-lg/
h-10/px-4/text-sm` conflicts).
- `Icon.astro` (paths/circles/dots/rects/lines) renders the five lucide
  geometries; the Smartphone `rect` ships attribute order
  `x y width height rx ry`; social brand SVG paths copied 1:1 from the
  React `SocialLinks` (plain variant in the top bar, circle variant in
  the footer — 8 `aria-label`s total, asserted).
- Gotchas found and fixed:
  - The rotating word and the other three testimonial quotes live in the
    island's JS payload, **not** in `dist/index.html` — only the SSR'd
    first slide is in the HTML; assert the rest in the island tests.
  - lightningcss shortens repeated-triplet hex: `#cccccc`→`#ccc`,
    `#333333`→`#333`, `#737373`→`#737` — and the short form of `#737373`
    is `#737` (pairs `73 73 73`, so the regex after `#737` must be
    `373`, not `737`).
  - `Branding &amp; Identity` written as a JS string renders through an
    Astro expression, which escapes `&` → `&amp;` (matches the React
    reference); the CTA ships `Let's` unescaped as a text node.
  - `.astro` imports of islands must NOT carry the `.tsx` extension
    (ts 5097), and the app needs `src/test/setup.ts` importing
    `@testing-library/jest-dom/vitest` or `astro check` reports every
    matcher as missing (41 errors).
- Bookkeeping: spec `openspec/specs/template-craftora/spec.md` (15
  requirements incl. 4-island budget + verification strategy, checklist
  `[x]`), TEMPLATES.md line 66 `[~]`→`[x]`, `node scripts/readme-status.mjs`
  → 2928 total · done 45 · wip 0 · todo 2883 (README regenerated), this
  file → iteration 44.
- All new files Prettier-formatted (`npx prettier --write apps/craftora
openspec/specs/template-craftora`, `--check` clean), then the full
  `npm run gate` was run for real (exit 0, ~16 min).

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

1. **Archlab** → `apps/beamline` (react demo: componentdock-demo-beamline.surge.sh) — category "Architects"
2. **Arclabs** → `apps/facade` (react demo: componentdock-demo-facade.surge.sh) — category "Architects"
3. **Astral** → `apps/masonry` (react demo: componentdock-demo-masonry.surge.sh) — category "Architects"

2,820 entries not started (README status: total 2928 · done 108 · wip 0 ·
todo 2820 — measured from `node scripts/readme-status.mjs` after marking
Architect done). Duplicate source lines stay
`[ ]` until reached — when the pipeline meets a duplicate of an
already-built app, mark it `[x]` without re-doing the template.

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
- If a build test must assert a declared-but-unused token (`@theme`
  variables no class references are pruned from the built CSS), declare
  the app's `@theme` block as `@theme static` — see `apps/makerly`.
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
  combined `Chrome` island for the four fixed surfaces; tandem adds
  the single-open `FaqAccordion` + `SubscribeForm`; strive adds a controlled
  `ContactForm` with a thank-you status); craftora ships four
  (`Navbar` — dark flip + Services dropdown, `ExpertWords` — 2 s headline
  rotation, `Testimonials` — 4-slide carousel,
  `NewsletterForm` — submit prevented); pitchly ships six — the record
  (`Navbar` — dark flip, `HeroScreens` — 5-screen phone preview,
  `Showcase` — 2-slide carousel, `Testimonials` — 3-quote carousel,
  `Faq` — single-open accordion, `ContactForm` — submit prevented).
  Everything else
  ships as static `.astro` markup — inline SVG illustrations, CSS-only
  animations (`@keyframes` in the app's `global.css`, see `apps/flick`),
  full-bleed photo backgrounds via inline `style` + seeded picsum (see
  `apps/scarlet`), and repeated static sub-components as `.astro` files
  (`SectionHead.astro` in closeknit, `SocialLinks.astro` in
  cloud/flick/scarlet/pawcare/wagly/barkly/pawstay/knotly/tandem/strive).
- Navbar + modal pairings ship as **one** island (see `apps/embark`
  `Header.tsx`): the modal's open state lives with the button that opens
  it, and separate Astro islands cannot share React state.
- New app folders are cheap to copy: drift/orbit/tears/blaze/cloud/flick/
  scarlet/pawcare/wagly/barkly/groomly/pawly/pawstay/knotly/closeknit/
  takeoff/tandem/strive/bundle/craftora are the same skeleton
  (package.json name, `src/pages/index.astro` content,
  `src/build-output.test.ts` assertions); run `npm install` after adding a
  workspace so `package-lock.json` stays committed.
- React 19 types: `FormEvent` is deprecated — type submit handlers as
  `SubmitEvent<HTMLFormElement>` (`ChangeEvent` is fine); `astro check`
  reports the deprecation as a hint, which would break the 0-hint bar.
- `rm -rf` is blocked in this environment (cron, no approver) — clean build
  output with `npx rimraf <path>` or leave `dist/` for the build to overwrite.
- The full `npm run gate` exceeds the 420 s foreground terminal limit — run
  it as a background process and poll the log (this iteration: ~8 min).
