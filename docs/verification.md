# Verification

## The gates (run all four before every push, for real)

```bash
npx astro check      # clean — run inside the app folder (apps/<name>)
npx eslint .         # 0 errors (repo root)
npx vitest run       # all tests pass, coverage thresholds met (root)
npm run build        # succeeds, dist/ produced (root, --workspaces)
```

`npm run gate` runs them as `check → lint → build → test`. The build-output
test builds `dist/` itself when it is missing, so `npx vitest run` is
self-contained in either order.

Paste the real counts in your report (`astro check` diagnostics, eslint
errors, test files/tests passed + coverage table, build output size). Never
claim a gate passed without running it.

## Failure policy

- **Never ignore a failing check.**
- **Never disable a check** — no `eslint-disable` to silence (except with
  written justification in a comment), no `it.skip`, no lowered coverage
  thresholds, no `ts-ignore`.
- Diagnose the root cause, fix the implementation or the configuration, and
  re-run the gates.
- If a check is wrong about valid code, fix the configuration (a rule off in
  `eslint.config.js`) — with justification, not suppression.

## Coverage semantics

- Thresholds: 100% statements, branches, functions, lines (root
  `vitest.config.ts`, v8 provider, enabled from config).
- Included: `apps/*/src/**`, `packages/*/src/**`.
- Excluded:
  - **`*.astro` files** — the coverage provider cannot instrument them.
    They are verified instead by (a) `npx astro check` and (b) the per-app
    build-output test, which asserts the exported `dist/index.html` contains
    the required sections and the Component Dock footer link. This is the
    documented substitute for line coverage on static pages.
  - test files (`*.test.*`), `test/` setup files, configs, `*.css`,
    entry points.
- React island code (`.tsx`) is fully instrumented and must be at 100%.

## Build-output test contract

Each app ships `src/build-output.test.ts` (node environment):

- builds `dist/` first if it does not exist (`node_modules/.bin/astro build`),
- reads `dist/index.html` (+ `dist/_astro/*.css`),
- asserts: the page title, the required section headings/content, the
  server-rendered island markup (`<astro-island … client="load">`), the
  Component Dock footer link (`https://www.componentdock.com/`), and that
  shared `packages/ui` classes made it into the stylesheet.

## Spec validation

```bash
npm run spec:validate   # openspec validate --specs
```

Run after creating or editing any spec. A failing spec blocks the change.

## Provenance sweep

Before every push, confirm no `colorlib` string (any case) exists under
`apps/`:

```bash
grep -ri colorlib apps/ && echo FAIL || echo clean
```

Provenance belongs in `openspec/specs/`, `TEMPLATES.md`, `docs/` and the
commit text only.

## Security checks

- No secrets in code, configs or docs (`.env*` is gitignored).
- New dependencies require justification (AGENTS rule: reuse before build).
- Out of scope for this repo: deployment, deploy workflows, Surge/CNAME
  config (no Astro deploy target has been decided — see `PIPELINE.md`).
