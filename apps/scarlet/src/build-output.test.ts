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
    expect(html).toContain('<title>Scarlet — Error Page Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the navbar shell (site name + Home link)', () => {
    expect(html).toContain('>Scarlet</span>')
    expect(html).toContain('href="/"')
    expect(html).toMatch(/>Home</)
  })

  it('server-renders the photographic error section', () => {
    expect(html).toContain('role="img"')
    expect(html).toContain('aria-label="Photographic background"')
    // Seeded placeholder photo + brand-red overlay.
    expect(html).toContain('https://picsum.photos/seed/scarlet-404/1600/900')
    expect(html).toContain('bg-brand/70')
    expect(html).toMatch(/<h1[^>]*>404<\/h1>/)
    expect(html).toContain('We are sorry, but the page you requested was not found')
    expect(html).toMatch(/href="\/"[^>]*>[\s\S]*?Go Home/)
    expect(html).toContain('href="mailto:hello@example.com"')
    expect(html).toContain('Contact us')
  })

  it('ships the React island for the dark-mode toggle', () => {
    expect(html).toContain('<astro-island')
    expect(html).toContain('client="load"')
    expect(html).toContain('Dark mode')
  })

  it('contains the footer with social icon links and the Component Dock credit', () => {
    expect(html).toContain('Scarlet')
    expect(html).toContain('Even a lost page can glow — find your way back home.')
    // The social icon block renders twice (error section + footer).
    expect(html.match(/aria-label="GitHub"/g)).toHaveLength(2)
    expect(html.match(/aria-label="X \(Twitter\)"/g)).toHaveLength(2)
    expect(html.match(/aria-label="LinkedIn"/g)).toHaveLength(2)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the shared packages/ui styles and app brand tokens into the stylesheet', () => {
    expect(css).not.toBe('')
    // Button/ButtonLink classes come from packages/ui, outside this app's
    // source tree — proves the `@source` registration for shared components.
    expect(css).toContain('bg-primary-600')
    expect(css).toContain('--color-primary-400')
    // App-local tokens from this app's `@theme`: scarlet brand + Montserrat.
    expect(css).toContain('#ff0024')
    expect(css).toContain('Montserrat')
  })
})
