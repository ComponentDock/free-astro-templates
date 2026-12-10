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

  it('exports a static page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Vista — Error Page Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the navbar shell (site name + Home link)', () => {
    expect(html).toContain('>Vista</span>')
    expect(html).toContain('href="/"')
    expect(html).toMatch(/>Home</)
  })

  it('server-renders the error section with the scenic background', () => {
    expect(html).toMatch(/<h1[^>]*>\s*404\s*<\/h1>/)
    expect(html).toContain('Oops! Page Not Found')
    expect(html).toContain('https://picsum.photos/seed/vista-1/1920/1080')
    expect(html).toMatch(/<img[^>]*alt=""/)
    expect(html).toMatch(/href="\/"[^>]*>[\s\S]*?Back to homepage/)
    // Social icon links ship as static markup with accessible names.
    expect(html).toContain('aria-label="Facebook"')
    expect(html).toContain('aria-label="X"')
    expect(html).toContain('aria-label="Pinterest"')
    expect(html).toContain('aria-label="YouTube"')
  })

  it('ships the React islands for the dark-mode toggle and the search demo', () => {
    const islands = html.match(/<astro-island/g) ?? []
    expect(islands.length).toBe(2)
    expect(html).toContain('client="load"')
    expect(html).toContain('Dark mode')
    expect(html).toContain('role="search"')
    expect(html).toContain('placeholder="Search..."')
  })

  it('contains the footer with social links and the Component Dock credit', () => {
    expect(html).toContain('Vista')
    expect(html).toContain("A scenic view is waiting — let's get you back home.")
    expect(html).toContain('href="https://github.com"')
    expect(html).toContain('href="https://x.com"')
    expect(html).toContain('href="https://linkedin.com"')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app-local theme tokens and shared styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local brand/accent/fonts from src/styles/global.css.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#ff00b4')
    expect(css).toContain('Passion One')
    // Shared Button classes come from packages/ui (the `@source` registration).
    expect(css).toContain('bg-primary-600')
    expect(css).toContain('--color-primary-400')
  })
})
