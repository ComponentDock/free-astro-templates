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
    expect(html).toContain('<title>Blaze — Error Page Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the navbar shell (site name + Home link)', () => {
    expect(html).toContain('>Blaze</span>')
    expect(html).toContain('href="/"')
    expect(html).toMatch(/>Home</)
  })

  it('server-renders the error section with the exclamation block', () => {
    expect(html).toContain('role="img"')
    expect(html).toContain('aria-label="Exclamation mark icon"')
    expect(html).toMatch(/<h1[^>]*>[\s\S]*?Error[\s\S]*?404[\s\S]*?<\/h1>/)
    expect(html).toContain(
      'The page you are looking for might have been removed had its name changed or is temporarily unavailable.',
    )
    expect(html).toMatch(/href="\/"[^>]*>[\s\S]*?Back to homepage/)
  })

  it('ships the React island for the dark-mode toggle', () => {
    expect(html).toContain('<astro-island')
    expect(html).toContain('client="load"')
    expect(html).toContain('Dark mode')
  })

  it('contains the footer with social links and the Component Dock credit', () => {
    expect(html).toContain('Blaze')
    expect(html).toContain("Don&apos;t get lost — blaze a trail back to where you belong.")
    expect(html).toContain('href="https://github.com"')
    expect(html).toContain('href="https://x.com"')
    expect(html).toContain('href="https://linkedin.com"')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the shared packages/ui styles and app brand tokens into the stylesheet', () => {
    expect(css).not.toBe('')
    // Button/ButtonLink classes come from packages/ui, outside this app's
    // source tree — proves the `@source` registration for shared components.
    expect(css).toContain('bg-primary-600')
    expect(css).toContain('--color-primary-400')
    // App-local tokens from this app's `@theme`: brand red + display font.
    expect(css).toContain('#e01818')
    expect(css).toContain('Chango')
  })
})
