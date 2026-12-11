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
    expect(html).toContain('<title>Punch — Error Page Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the navbar shell (site name + Home link)', () => {
    expect(html).toContain('>Punch</span>')
    expect(html).toContain('href="/"')
    expect(html).toMatch(/>Home</)
  })

  it('server-renders the error section with the giant Oops display, pill label and orange CTA', () => {
    expect(html).toContain('Oops!')
    expect(html).toContain('text-[236px]')
    expect(html).toContain('font-extralight')
    expect(html).toContain("404 - The Page can't be found")
    expect(html).toContain('max-[767px]:text-[148px]')
    expect(html).toContain('max-[480px]:text-[86px]')
    expect(html).toContain('h-[200px]')
    expect(html).toContain('max-[480px]:h-[148px]')
    // White pill label overlapping the display block.
    expect(html).toMatch(/<h2[^>]*class="[^"]*bg-white[^"]*"[^>]*>\s*404 - The Page can't be found/)
    // Orange homepage CTA linking to the page root.
    expect(html).toMatch(/<a[^>]*href="\/"[^>]*class="[^"]*bg-brand[^"]*"[^>]*>\s*Go to homepage/)
    expect(html).toContain('hover:bg-ink')
    expect(html).toContain('hover:text-brand')
  })

  it('ships the React island for the dark-mode toggle', () => {
    expect(html).toContain('<astro-island')
    expect(html).toContain('client="load"')
    expect(html).toContain('Dark mode')
  })

  it('contains the footer social row and the footer credit', () => {
    expect(html).toContain('Punch')
    expect(html).toContain('A bold punch of clarity for lost visitors — head back home.')
    // One social row (footer only, per the reference layout).
    expect(html.match(/aria-label="GitHub"/g)).toHaveLength(1)
    expect(html.match(/aria-label="X \(Twitter\)"/g)).toHaveLength(1)
    expect(html.match(/aria-label="LinkedIn"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, Montserrat font and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: orange brand + near-black ink.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#ff6300')
    expect(css).toContain('--color-ink')
    expect(css).toContain('#211b19')
    // Original font via Google Fonts.
    expect(css).toContain('Montserrat')
    // Button classes come from packages/ui, outside this app's source tree —
    // proves the `@source` registration for shared components.
    expect(css).toContain('bg-primary-600')
    expect(css).toContain('--color-primary-400')
  })
})
