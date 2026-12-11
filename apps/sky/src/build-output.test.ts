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
    expect(html).toContain('<title>Sky — Error Page Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the navbar shell (site name + Home link)', () => {
    expect(html).toContain('>Sky</span>')
    expect(html).toContain('href="/"')
    expect(html).toMatch(/>Home</)
  })

  it('server-renders the error section with the blue-zero 404 display', () => {
    // Giant 404 with the middle "0" wrapped in a brand-colored span.
    expect(html).toMatch(/<h1[^>]*>4<span[^>]*class="[^"]*text-brand[^"]*"[^>]*>0<\/span>4<\/h1>/)
    expect(html).toContain('the page you requested could not found')
    expect(html).toContain('text-[165px]')
    expect(html).toContain('max-[480px]:text-[141px]')
  })

  it('contains the static search form with an accessible submit button', () => {
    expect(html).toContain('<form role="search"')
    expect(html).toContain('action="https://www.google.com/search"')
    expect(html).toContain('id="sky-search"')
    expect(html).toContain('placeholder="Search..."')
    expect(html).toContain('aria-label="Search"')
    expect(html).toContain('<circle cx="11" cy="11" r="8">')
  })

  it('ships the React island for the dark-mode toggle', () => {
    expect(html).toContain('<astro-island')
    expect(html).toContain('client="load"')
    expect(html).toContain('Dark mode')
  })

  it('contains the footer social row and the footer credit', () => {
    expect(html).toContain('Sky')
    expect(html).toContain('Lost in the blue? Search your way back home.')
    // One social row (footer only, per the reference layout).
    expect(html.match(/aria-label="GitHub"/g)).toHaveLength(1)
    expect(html.match(/aria-label="X \(Twitter\)"/g)).toHaveLength(1)
    expect(html.match(/aria-label="LinkedIn"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the shared packages/ui styles and app brand tokens into the stylesheet', () => {
    expect(css).not.toBe('')
    // Button classes come from packages/ui, outside this app's source tree —
    // proves the `@source` registration for shared components.
    expect(css).toContain('bg-primary-600')
    expect(css).toContain('--color-primary-400')
    // App-local tokens from this app's `@theme`: sky brand blue + Roboto.
    expect(css).toContain('#00b7ff')
    expect(css).toContain('Roboto')
  })
})
