import { defineConfig } from 'vitest/config'

/**
 * Single root project: every test file under apps/<name>/src and
 * packages/<name>/src.
 *
 * Coverage is enabled from the CONFIG (not the `--coverage` CLI flag) so the
 * v8 provider has exactly one owner for `coverage/.tmp`.
 *
 * `.astro` files are excluded: the coverage provider cannot instrument them.
 * They are verified instead by `npx astro check` and by the per-app
 * build-output test (see docs/verification.md).
 */
export default defineConfig({
  test: {
    globals: true,
    testTimeout: 15000,
    environment: 'jsdom',
    setupFiles: ['./test/setup.ts'],
    include: ['apps/*/src/**/*.{test,spec}.{ts,tsx}', 'packages/*/src/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      enabled: true,
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      include: ['apps/*/src/**', 'packages/*/src/**'],
      exclude: [
        '**/*.astro',
        '**/*.css',
        '**/*.test.*',
        '**/*.spec.*',
        '**/__tests__/**',
        '**/test/**',
        '**/*.config.*',
        '**/main.tsx',
      ],
      thresholds: {
        lines: 100,
        functions: 100,
        branches: 100,
        statements: 100,
      },
    },
  },
})
