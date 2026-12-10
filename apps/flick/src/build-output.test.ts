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
    expect(html).toContain('<title>Flick — Error Page Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the navbar shell (site name + Home link)', () => {
    expect(html).toContain('>Flick</span>')
    expect(html).toContain('href="/"')
    expect(html).toMatch(/>Home</)
  })

  it('server-renders the error section with the animated spark illustration', () => {
    expect(html).toContain('role="img"')
    expect(html).toContain('aria-label="Spark illustration"')
    expect(html).toContain('class="animate-flicker')
    expect(html).toMatch(/<h1[^>]*>404<\/h1>/)
    expect(html).toContain('Page not found')
    expect(html).toContain(
      'The page you are looking for might have been moved, deleted, or never existed.',
    )
    expect(html).toContain("Don&apos;t worry — even a flicker can light the way home.")
    expect(html).toMatch(/href="\/"[^>]*>[\s\S]*?Back to home/)
  })

  it('ships the React island for the dark-mode toggle', () => {
    expect(html).toContain('<astro-island')
    expect(html).toContain('client="load"')
    expect(html).toContain('Dark mode')
  })

  it('contains the footer with social icon links and the Component Dock credit', () => {
    expect(html).toContain('Flick')
    expect(html).toContain("Don&apos;t let a wrong turn dim your spark — find your way back home.")
    // The social icon block renders twice (error section + footer).
    expect(html.match(/aria-label="GitHub"/g)).toHaveLength(2)
    expect(html.match(/aria-label="X \(Twitter\)"/g)).toHaveLength(2)
    expect(html.match(/aria-label="LinkedIn"/g)).toHaveLength(2)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the shared packages/ui styles, brand tokens and flicker keyframes', () => {
    expect(css).not.toBe('')
    // Button/ButtonLink classes come from packages/ui, outside this app's
    // source tree — proves the `@source` registration for shared components.
    expect(css).toContain('bg-primary-600')
    expect(css).toContain('--color-primary-400')
    // App-local tokens from this app's `@theme`: violet brand + display font.
    expect(css).toContain('#8b5cf6')
    expect(css).toContain('Fredoka')
    // Pure-CSS twinkle animation (no JavaScript).
    expect(css).toContain('@keyframes flicker')
  })
})
