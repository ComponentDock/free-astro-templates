// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Build-output test: `.astro` files cannot be instrumented by the coverage
 * provider, so the static page is verified where it actually ships — in
 * `dist/` (see docs/verification.md). If the build has not run yet, this test
 * runs it first, so `npx vitest run` is self-contained.
 */
const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const repoRoot = path.resolve(appDir, '../..')
const distHtml = path.join(appDir, 'dist', 'index.html')

function buildOnce() {
  if (existsSync(distHtml)) return
  execFileSync(path.join(repoRoot, 'node_modules', '.bin', 'astro'), ['build'], {
    cwd: appDir,
    stdio: 'inherit',
    timeout: 180_000,
  })
}

describe('build output (dist/index.html)', () => {
  let html = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Expanda')
    expect(html).toContain('Dashboard')
    expect(html).toContain('Accordion</title>')
    expect(html).toContain('>Expanda</h1>')
  })

  it('contains the static header shell (title + subtitle)', () => {
    expect(html).toContain('Interactive Management')
    expect(html).toContain('Settings Dashboard')
  })

  it('server-renders the accordion sections in their initial state', () => {
    expect(html).toContain('Manage')
    expect(html).toContain('Location')
    expect(html).toContain('Hobbies')
    // Manage starts open, so its sub-items ship in the static HTML…
    expect(html).toContain('01 Account')
    expect(html).toContain('02 Settings')
    expect(html).toContain('03 Profile')
    // …while collapsed sections ship only their header.
    expect(html).not.toContain('Regional Headquarters')
    expect(html).not.toContain('Exploring wilderness')
  })

  it('ships the React island for the accordion', () => {
    expect(html).toContain('<astro-island')
    expect(html).toContain('client="load"')
  })

  it('links the Component Dock footer', () => {
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // Badge pill styles come from packages/ui, outside this app's source tree —
    // proves the `@source` registration for shared components works.
    expect(css).toContain('rounded-full')
    expect(css).toContain('bg-indigo-50')
  })
})
